import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { revalidateArticle } from '@/lib/articles/revalidate'
import { PRIVATE_NO_STORE, publicCache } from '@/lib/http/cache'
import { auth } from '@/auth'
import { incrementStockScore, STOCK_POINTS } from '@/lib/stockScore'
import {
  validateArticleContent,
  sanitizeHtml,
  escapeHtml,
  isValidUrl,
  CONTENT_LIMITS,
} from '@/lib/article/contentSecurity'

/** Strip HTML tags from plain-text fields to prevent stored XSS */
function stripHtml(text: string): string {
  // Only real tags: a "<" followed by a letter, "/" or "!". Prose such as
  // "rents rose <5% while costs rose >20%" must survive intact.
  return text.replace(/<\/?[a-zA-Z!][^>]*>/g, '').trim()
}

/** Sanitize a URL to only allow safe protocols, returns empty string for dangerous ones */
function sanitizeUrl(url: string): string {
  return isValidUrl(url) ? url : ''
}

// Type for article query results
interface ArticleQueryResult {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  coverImage: string | null
  readTime: number | null
  views: number
  featured: boolean
  status: string
  publishedAt: Date | null
  createdAt: Date
  updatedAt: Date
  authorId: string
  categoryId: string
  category: {
    id: string
    name: string
    slug: string
  }
  author: {
    id: string
    name: string | null
    image: string | null
    guardianArchetype: string | null
  }
  tags: Array<{
    tag: {
      id: string
      name: string
      slug: string
    }
  }>
  _count: {
    comments: number
    readBy: number
  }
}

// Helper to add timeout to promises
function withTimeout<T>(promise: Promise<T>, ms: number, name: string): Promise<T> {
  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error(`${name} timed out after ${ms}ms`)), ms)
  )
  return Promise.race([promise, timeout])
}

// GET /api/articles - List all articles with filters
export async function GET(request: NextRequest) {
  const startTime = Date.now()
  try {
    const searchParams = request.nextUrl.searchParams
    // Only the "Studied" list (sort=read) depends on who is asking. Every other list is
    // the same for everyone, so it skips the session and Vercel's CDN can serve it.
    const personal = searchParams.get('sort') === 'read'
    let session = null
    if (personal) {
      try {
        session = await withTimeout(auth(), 5000, 'Auth')
      } catch (authError) {
        console.error('[API /articles] Auth error (continuing without auth):', authError)
      }
    }

    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const limit = Math.min(parseInt(searchParams.get('limit') || '50') || 50, 100)
    const offset = parseInt(searchParams.get('offset') || '0')
    const sort = searchParams.get('sort') || 'newest' // newest, oldest, most_read, read
    const search = searchParams.get('search') || ''
    const authorId = searchParams.get('authorId')

    const where: any = {
      status: 'PUBLISHED',
    }

    if (category) {
      where.category = {
        slug: category,
      }
    }

    if (featured === 'true') {
      where.featured = true
    }

    if (authorId) {
      where.authorId = authorId
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ]
    }

    // Determine ordering based on sort parameter
    let orderBy: any = { publishedAt: 'desc' }
    if (sort === 'oldest') {
      orderBy = { publishedAt: 'asc' }
    } else if (sort === 'most_read') {
      orderBy = { views: 'desc' }
    }

    // For "read" filter, we need to filter articles the current user has read
    if (sort === 'read' && session?.user?.id) {
      const readArticleIds = await prisma.articleRead.findMany({
        where: { userId: session.user.id },
        select: { articleId: true },
      })
      where.id = { in: readArticleIds.map((r: { articleId: string }) => r.articleId) }
      orderBy = { publishedAt: 'desc' }
    }

    const [articles, total] = await withTimeout(
      Promise.all([
        prisma.article.findMany({
          where,
          // Omit heavy content fields from listing — only needed on detail page
          omit: {
            content: true,
            contentUrl: true,
            contentPublicId: true,
            // Lesson tabs and quizzes are read by the Learn routes, never from this list
            moduleTabs: true,
            quizQuestions: true,
          },
          include: {
            category: true,
            author: {
              select: {
                id: true,
                name: true,
                image: true,
                guardianArchetype: true,
              },
            },
            tags: {
              include: {
                tag: true,
              },
            },
            _count: {
              select: {
                comments: true,
                readBy: true,
              },
            },
          },
          take: limit,
          skip: offset,
          orderBy,
        }) as Promise<ArticleQueryResult[]>,
        prisma.article.count({ where }),
      ]),
      10000,
      'Database query'
    )
    // If user is logged in, mark which articles they've read
    let readArticleIds: string[] = []
    if (session?.user?.id) {
      const reads = await prisma.articleRead.findMany({
        where: {
          userId: session.user.id,
          articleId: { in: articles.map((a: { id: string }) => a.id) },
        },
        select: { articleId: true },
      })
      readArticleIds = reads.map((r: { articleId: string }) => r.articleId)
    }

    const articlesWithReadStatus = articles.map((article: ArticleQueryResult) => ({
      ...article,
      hasRead: readArticleIds.includes(article.id),
    }))

    return NextResponse.json({
      success: true,
      data: articlesWithReadStatus,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    }, { headers: personal ? PRIVATE_NO_STORE : publicCache(60, 600) })
  } catch (error) {
    console.error('Error fetching articles:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch articles' },
      { status: 500 }
    )
  }
}

// POST /api/articles - Create new article (any logged-in user can create)
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()

    // ============================================
    // SERVER-SIDE SECURITY VALIDATION
    // ============================================

    // Validate required fields
    if (!body.title || typeof body.title !== 'string' || body.title.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Title is required' },
        { status: 400 }
      )
    }

    if (body.title.length > CONTENT_LIMITS.MAX_TITLE_LENGTH) {
      return NextResponse.json(
        { success: false, error: `Title must be under ${CONTENT_LIMITS.MAX_TITLE_LENGTH} characters` },
        { status: 400 }
      )
    }

    if (!body.content || typeof body.content !== 'string' || body.content.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Content is required' },
        { status: 400 }
      )
    }

    // Validate status enum if provided
    if (body.status && !['DRAFT', 'PUBLISHED'].includes(body.status)) {
      return NextResponse.json(
        { success: false, error: 'Status must be DRAFT or PUBLISHED' },
        { status: 400 }
      )
    }

    // Validate categoryId is a string if provided
    if (body.categoryId && typeof body.categoryId !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Invalid category' },
        { status: 400 }
      )
    }

    // Enforce length limits and strip HTML from plain-text fields
    const title = stripHtml(body.title.slice(0, CONTENT_LIMITS.MAX_TITLE_LENGTH))
    const excerpt = stripHtml((body.excerpt || '').slice(0, CONTENT_LIMITS.MAX_EXCERPT_LENGTH))
    // Never cut an article silently: say it is too long instead.
    if (body.content.length > CONTENT_LIMITS.MAX_CONTENT_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          error: `This article is too long to save (${body.content.length.toLocaleString()} characters, the limit is ${CONTENT_LIMITS.MAX_CONTENT_LENGTH.toLocaleString()}). Try removing images or splitting it into parts.`,
        },
        { status: 413 }
      )
    }
    const content = body.content

    // Full content validation
    const validation = validateArticleContent({
      title,
      excerpt,
      content,
      references: body.references?.slice(0, CONTENT_LIMITS.MAX_REFERENCES),
    })

    // Block if security violations detected
    const securityErrors = validation.errors.filter(e => e.includes('Security') || e.includes('Dangerous'))
    if (securityErrors.length > 0) {
      console.error('[API /articles] Security violation blocked:', securityErrors)
      return NextResponse.json(
        { success: false, error: 'Content validation failed due to security concerns' },
        { status: 400 }
      )
    }

    // For publishing, enforce minimum word count (no maximum - accept papers of any length)
    const isPublishing = body.status !== 'DRAFT'
    if (isPublishing && validation.stats.wordCount < CONTENT_LIMITS.MIN_WORDS) {
      return NextResponse.json(
        { success: false, error: `Article must have at least ${CONTENT_LIMITS.MIN_WORDS} words to publish` },
        { status: 400 }
      )
    }

    // Sanitize HTML content
    const sanitizedContent = sanitizeHtml(content)

    // ============================================
    // END SECURITY VALIDATION
    // ============================================

    // Generate slug from title if not provided
    const slug = (body.slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 100) + '-' + Date.now()

    // Use validated word count
    const readTime = body.readTime || Math.max(1, Math.ceil(validation.stats.wordCount / 200))

    // Find the category the writer picked. Only admins may create a new category; anyone else
    // naming a category that doesn't exist gets the General category instead.
    let categoryId: string | null = null
    const requestedCategory = typeof body.categoryId === 'string' ? body.categoryId.trim() : ''

    // The frontend sends category slug (like 'sustainability'), not the database ID
    // We need to look up the actual category by slug
    if (requestedCategory) {
      const existingCategory = await prisma.articleCategory.findFirst({
        where: {
          OR: [
            { id: requestedCategory },
            { slug: requestedCategory },
            { name: { equals: requestedCategory, mode: 'insensitive' } },
          ]
        },
        select: { id: true },
      })
      if (existingCategory) {
        categoryId = existingCategory.id
      } else {
        // The role comes from the database, never from the session token
        const writer = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } })
        const isAdmin = writer?.role === 'ADMIN' || writer?.role === 'SUPER_ADMIN'
        const safeCategoryName = stripHtml(requestedCategory).slice(0, 100).trim()
        const safeSlug = safeCategoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        if (isAdmin && safeSlug) {
          const newCategory = await prisma.articleCategory.upsert({
            where: { slug: safeSlug },
            update: {},
            create: {
              name: safeCategoryName.charAt(0).toUpperCase() + safeCategoryName.slice(1),
              slug: safeSlug,
              description: `Articles about ${safeCategoryName}`,
            },
            select: { id: true },
          })
          categoryId = newCategory.id
        }
      }
    }
    if (!categoryId) {
      // Find or create "General" category
      const generalCategory = await prisma.articleCategory.upsert({
        where: { slug: 'general' },
        update: {},
        create: {
          name: 'General',
          slug: 'general',
          description: 'General articles from the community',
        },
        select: { id: true },
      })
      categoryId = generalCategory.id
    }

    // Build references data if provided
    const referencesData = Array.isArray(body.references)
      ? body.references.slice(0, CONTENT_LIMITS.MAX_REFERENCES).map((ref: any, index: number) => ({
          title: stripHtml(String(ref.title || 'Untitled')).slice(0, CONTENT_LIMITS.MAX_REFERENCE_TITLE),
          authors: ref.authors ? stripHtml(String(ref.authors)).slice(0, 500) : null,
          year: ref.year ? String(ref.year).replace(/[^0-9\-\/\s]/g, '').slice(0, 10) : null,
          url: ref.url ? sanitizeUrl(String(ref.url).slice(0, CONTENT_LIMITS.MAX_REFERENCE_URL)) || null : null,
          publisher: ref.publisher ? stripHtml(String(ref.publisher)).slice(0, 300) : null,
          format: ref.format ? stripHtml(String(ref.format)).slice(0, 20) : null,
          order: index,
        }))
      : []

    // Process tags - find or create Tag records
    const tagNames: string[] = Array.isArray(body.tags)
      ? body.tags.filter((t: any) => typeof t === 'string' && t.trim()).slice(0, 20)
      : []

    const tagConnections: { articleId: string; tagId: string }[] = []

    if (tagNames.length > 0) {
      for (const tagName of tagNames) {
        const trimmed = stripHtml(tagName.trim()).slice(0, 50)
        if (!trimmed) continue

        const tagSlug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

        // Upsert: find existing tag or create new one
        const tag = await prisma.tag.upsert({
          where: { slug: tagSlug },
          update: {},
          create: {
            name: trimmed,
            slug: tagSlug,
          },
        })

        tagConnections.push({ articleId: '', tagId: tag.id }) // articleId filled after create
      }
    }

    // The full article always lives in the database. It used to go to
    // Cloudinary with only the first 500 characters kept here, so any
    // article whose cloud copy went missing showed up cut off.
    const dbContent = sanitizedContent

    const article = await prisma.article.create({
      data: {
        title,
        slug,
        excerpt: excerpt || sanitizedContent.replace(/<[^>]*>/g, '').substring(0, 200) + '...',
        content: dbContent,
        coverImage: body.coverImage ? sanitizeUrl(String(body.coverImage)) || null : null,
        readTime,
        status: body.status || 'PUBLISHED',
        featured: false, // Only admins can feature articles
        publishedAt: body.status === 'DRAFT' ? null : new Date(),
        categoryId,
        authorId: session.user.id,
        seoTitle: stripHtml(String(body.seoTitle || title)).slice(0, CONTENT_LIMITS.MAX_TITLE_LENGTH),
        seoDescription: stripHtml(String(body.seoDescription || excerpt)).slice(0, CONTENT_LIMITS.MAX_EXCERPT_LENGTH),
        ...(body.correctionsNote
          ? {
              correctionsNote: stripHtml(String(body.correctionsNote)).slice(0, 1500),
              correctionsNoteAt: new Date(),
            }
          : {}),
        references: referencesData.length > 0 ? {
          create: referencesData,
        } : undefined,
        tags: tagConnections.length > 0 ? {
          create: tagConnections.map(tc => ({ tagId: tc.tagId })),
        } : undefined,
      },
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            image: true,
            guardianArchetype: true,
          },
        },
        references: true,
        tags: {
          include: { tag: true },
        },
      },
    })
    // A page cached as "not found" under this slug must not linger once the article exists
    revalidateArticle(article.slug)

    // Award stock points for published articles
    if (article.status === 'PUBLISHED') {
      incrementStockScore(session.user.id, STOCK_POINTS.ARTICLE).catch(() => {})
    }

    return NextResponse.json({
      success: true,
      data: article,
    })
  } catch (error) {
    console.error('Error creating article:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create article' },
      { status: 500 }
    )
  }
}
