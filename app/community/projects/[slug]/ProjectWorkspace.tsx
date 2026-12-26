'use client'

import { BackButton } from '@/components/navigation/BackButton'
import { InitiativeShare } from '@/components/projects/InitiativeShare'
import { useState, useEffect, useRef, use, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { TeamWidget } from '@/components/projects/people/TeamWidget'
import { DeleteConfirmationModal } from '@/components/ui/DeleteConfirmationModal'
import { EditModeContext, EditModeSwitch } from '@/components/projects/EditMode'
import { ChangeLog, Decisions } from '@/components/projects/transparency/Transparency'
import { Involvement } from '@/components/projects/involvement/Involvement'
import { StandingChip } from '@/components/projects/involvement/StandingChip'
import { UpcomingMeetings } from '@/components/projects/meetings/UpcomingMeetings'
import { PeoplePanel } from '@/components/projects/people/PeoplePanel'
import { InitiativeEmailPanel } from '@/components/projects/people/EmailChoices'
import { MemberBadges, BadgeGrid } from '@/components/projects/members/MemberBadges'
import ProjectSage from '@/components/projects/ai/ProjectSage'
import {
  Users,
  Target,
  Calendar,
  MessageSquare,
  Send,
  Settings as SettingsIcon,
  Shield,
  Crown,
  User,
  Network,
  Pencil,
  Trash2,
  X,
  Save,
  BookOpen,
  FlaskConical,
  Award,
  Layers,
  ClipboardList,
  Share2,
  Megaphone,
  CalendarRange,
  Bell,
  ChevronRight,
  CheckCircle,
  Clock,
  FileText,
  Plus,
  Loader2,
  Sparkles,
  TrendingUp,
  Lock,
  Unlock,
  File,
  ChevronLeft,
  Minimize2,
  Edit,
  Zap,
  ArrowRight,
} from 'lucide-react'
import { getPusherClient } from '@/lib/pusher-client'
import Link from 'next/link'
import { FilePreviews, InitiativeStory } from '@/components/projects/PublicInitiativeOverview'
import { initiativeThemeProps } from '@/lib/projects/initiative-theme'
import { readSocialLinks, type SocialLinks } from '@/lib/projects/social-links'
import { Hint } from '@/components/ui/Hint'
import { QuickTips } from '@/components/projects/QuickTips'
import { SocialLinkRow } from '@/components/projects/SocialLinks'
import { SocialLinksEditor } from '@/components/projects/SocialLinksEditor'
import { RiverknollGalleryViewer, RiverknollCoverTrigger } from '@/components/projects/RiverknollCoverSlideshow'
import { riverknollGallerySlides, riverknollGroupSlides } from '@/components/projects/RiverknollConceptRenders'
import type { PreviewItem } from '@/lib/projects/public-previews'
import { LiveTableInserter } from '@/components/projects/LiveTableInserter'
import { InitiativeParticipation } from '@/components/projects/InitiativeParticipation'
import { ResearchComposer } from '@/components/projects/ResearchComposer'
import { MessageEditor } from '@/components/projects/MessageEditor'
import { RemoveContribution } from '@/components/projects/RemoveContribution'
import { DocumentTemplateSelector } from '@/components/documents/DocumentTemplateSelector'
import type { DocumentTemplate } from '@/data/document-templates'
import { ProjectFiles } from '@/components/projects/workspace/ProjectFiles'
import { ProjectSurveys } from '@/components/projects/surveys/ProjectSurveys'
import { ProjectTimeline } from '@/components/projects/timeline/ProjectTimeline'
import { LinkedText } from '@/components/projects/LinkedText'
import { ParticipationBar } from '@/components/projects/team/ParticipationBar'
import { TeamInvitesPanel } from '@/components/projects/team/TeamInvitesPanel'
import { ProjectShared } from '@/components/projects/team/ProjectShared'
import { ProjectUpdates } from '@/components/projects/updates/ProjectUpdates'
import { FILE_SECTIONS, SECTION_INFO, type FileSection } from '@/lib/projects/files'
import { WorkspaceHeader, type MenuItem } from '@/components/projects/home/WorkspaceHeader'
import { roleLabel } from '@/lib/projects/roles'
import { coverThumb, initiativeCoverImage } from '@/lib/projects/cover'
import { HomeDashboard } from '@/components/projects/home/HomeDashboard'
import { SettingsPage } from '@/components/projects/home/SettingsPage'
import { AboutPage } from '@/components/projects/home/AboutPage'
import { scrollToAnchor } from '@/components/projects/home/scroll-to-anchor'
import { isReturning } from '@/lib/hooks/useScrollPosition'
import { goHref, messageTime, wasEdited, type Go, type HomeData } from '@/lib/projects/home'
import { firstPage, isAboutAnchor, type WorkspaceRole } from '@/lib/projects/workspace-nav'
import { VENTURE_TYPES, VENTURE_TYPE_LABEL, ventureTypeLabel } from '@/lib/projects/ventureType'

type TabType = 'home' | 'overview' | 'updates' | 'shared' | 'workspace' | 'timeline' | 'surveys' | 'learning' | 'research' | 'discussions' | 'members' | 'documents' | 'settings'

const STATUS_WORD: Record<string, string> = { ACTIVE: 'Active', PLANNING: 'Planning', COMPLETED: 'Completed' }

interface LearningModule {
  id: string
  title: string
  description: string
  order: number
  contentType: string
  userProgress?: {
    completedAt: Date | null
    progress: number
  } | null
}

interface ResearchPost {
  id: string
  heading: string
  summary: string
  fullContent?: string | null
  sourceUrl?: string | null
  sourceTitle?: string | null
  tags: string[]
  isPinned: boolean
  viewCount: number
  author: {
    id: string
    name: string
    image?: string
  }
  _count: {
    comments: number
  }
  createdAt: string
}

interface Subgroup {
  id: string
  name: string
  description: string
  memberLimit: number | null
  isPrivate?: boolean
  _count: {
    members: number
  }
  userMembership?: {
    role: string
  } | null
}

interface MemberWithBadges {
  id: string
  userId: string
  role: string
  contributionScore: number | null
  user: {
    id: string
    name: string
    image?: string
  }
  recognitions: Array<{ badge: string }>
}

export default function ProjectPage({ params, publicPreviews = [], newWorkspace = false, initialProject = null, initialHome = null }: {
  params: Promise<{ slug: string }>
  publicPreviews?: PreviewItem[]
  /** The dashboard, grouped tabs and compact header (lib/projects/workspace-release.ts decides). */
  newWorkspace?: boolean
  /** Read with the page itself, so opening it needs no further requests. */
  initialProject?: any
  initialHome?: HomeData | null
}) {
  const { slug } = use(params)
  const { data: session } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  // A notice about a comment links straight to its file or timeline item (?tab=shared&item=...)
  const focusItemId = searchParams.get('item') ?? undefined
  const [project, setProject] = useState<any>(initialProject)
  const [messages, setMessages] = useState<any[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [isLoading, setIsLoading] = useState(!initialProject)
  const [isSending, setIsSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [hasInteractedWithChat, setHasInteractedWithChat] = useState(false)

  // Tab state
  const [activeTab, setActiveTab] = useState<TabType>(() => (newWorkspace ? firstPage(searchParams.get('tab'), initialHome || (initialProject && (initialProject.viewerRole || initialProject.viewerIsCreator)) ? 'team' : 'visitor') : 'overview'))
  const [home, setHome] = useState<HomeData | null>(initialHome)
  const [workspaceSection, setWorkspaceSection] = useState<FileSection | 'ALL'>('ALL')

  // New feature states
  const [learningModules, setLearningModules] = useState<LearningModule[]>([])
  const [researchPosts, setResearchPosts] = useState<ResearchPost[]>([])
  const [showResearchComposer, setShowResearchComposer] = useState(false)
  const [editingResearch, setEditingResearch] = useState<ResearchPost | null>(null)
  const [subgroups, setSubgroups] = useState<Subgroup[]>([])
  const [joiningSubgroup, setJoiningSubgroup] = useState<string | null>(null)
  const [membersWithBadges, setMembersWithBadges] = useState<MemberWithBadges[]>([])
  const [documents, setDocuments] = useState<any[]>([])
  const [loadingModules, setLoadingModules] = useState(false)
  const [loadingResearch, setLoadingResearch] = useState(false)
  const [loadingSubgroups, setLoadingSubgroups] = useState(false)
  const [loadingMembers, setLoadingMembers] = useState(false)
  const [loadingDocuments, setLoadingDocuments] = useState(false)
  const [showTemplateSelector, setShowTemplateSelector] = useState(false)

  // Sage visibility
  const [showSage, setShowSage] = useState(false)

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false)
  const [editMode, setEditModeState] = useState(true)
  useEffect(() => { try { if (project?.id && localStorage.getItem(`initiative-edit-mode:${project.id}`) === 'off') setEditModeState(false) } catch {} }, [project?.id])
  const setEditMode = (next: boolean) => { setEditModeState(next); try { localStorage.setItem(`initiative-edit-mode:${project.id}`, next ? 'on' : 'off') } catch {} }
  const [editedName, setEditedName] = useState('')
  const [editedDescription, setEditedDescription] = useState('')
  const [editedGoal, setEditedGoal] = useState('')
  const [editedStatus, setEditedStatus] = useState('')
  const [editedPublicView, setEditedPublicView] = useState(false)
  const [editedVentureType, setEditedVentureType] = useState('')
  const [editedVentureTypeOther, setEditedVentureTypeOther] = useState('')
  const [editedPublicStory, setEditedPublicStory] = useState('')
  const storyRef = useRef<HTMLTextAreaElement>(null)
  const [editedSurveyUrl, setEditedSurveyUrl] = useState('')
  const [editedDonateUrl, setEditedDonateUrl] = useState('')
  const [editedApprovals, setEditedApprovals] = useState('0')
  const [changeReason, setChangeReason] = useState('')
  const [editedSocialLinks, setEditedSocialLinks] = useState<SocialLinks>({})
  const [editedTagline, setEditedTagline] = useState('')
  const [editedMission, setEditedMission] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  // Tabs: keep the chosen tab visible in the scrolling row, and on phones bring
  // the tab's content up (the header can be taller than the screen)
  const tabBarRef = useRef<HTMLElement>(null)
  // The new workspace: every page has its own address, so Back, new tabs and copied links all work.
  // The address changes in place, without asking the server for the page again.
  const go = useCallback((to: Go) => {
    window.history.pushState(null, '', window.location.pathname + goHref(to))
    setActiveTab(to.page)
    if (to.section && FILE_SECTIONS.includes(to.section as FileSection)) setWorkspaceSection(to.section as FileSection)
    else if (to.page === 'workspace') setWorkspaceSection('ALL')
    if (to.anchor) scrollToAnchor(to.anchor)
    else window.scrollTo({ top: 0 })
  }, [])
  const selectTab = (id: TabType) => {
    if (newWorkspace) { go({ page: id }); return }
    setActiveTab(id)
    const bar = tabBarRef.current
    if (!bar) return
    const btn = bar.querySelector<HTMLElement>(`[data-tab="${id}"]`)
    const row = btn?.parentElement
    if (btn && row) row.scrollTo({ left: btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' })
    const top = bar.getBoundingClientRect().top
    if (top > 0) window.scrollTo({ top: window.scrollY + top, behavior: 'smooth' })
  }
  const [editingSection, setEditingSection] = useState<string | null>(null)

  // Delete modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const scrollToBottom = () => {
    // Only the message box moves: scrollIntoView also dragged the whole page down, past the header.
    const box = messagesEndRef.current?.parentElement
    box?.scrollTo({ top: box.scrollHeight, behavior: 'smooth' })
  }

  const fetchProject = useCallback(async () => {
    try {
      const res = await fetch(`/api/projects?slug=${encodeURIComponent(slug)}`)
      const data = await res.json()
      if (data.success) {
        const proj = data.data.find((p: any) => p.slug === slug)
        setProject(proj)
      }
    } catch (error) {
      console.error('Error fetching project:', error)
    } finally {
      setIsLoading(false)
    }
  }, [slug])

  // The viewer's standing: collaborators (team) vs followers
  const viewerIsTeam = !!project && (project.viewerIsCreator || project.creatorId === session?.user?.id || (!!project.viewerRole && project.viewerRole !== 'VIEWER'))
  const viewerFollows = !!project && !viewerIsTeam && project.viewerRole === 'VIEWER'
  // Discussion channels: PUBLIC (followers + team) and TEAM (collaborators only)
  const [chatChannel, setChatChannel] = useState<'PUBLIC' | 'TEAM'>(viewerIsTeam ? 'TEAM' : 'PUBLIC')
  const chatChannelChosen = useRef(false)
  useEffect(() => {
    if (viewerIsTeam && !chatChannelChosen.current) {
      chatChannelChosen.current = true
      setChatChannel('TEAM')
    }
  }, [viewerIsTeam])

  // Only the newest request may fill the chat, so a slow answer for one channel can't show up in the other
  const messagesAsked = useRef(0)
  const fetchMessages = useCallback(async () => {
    if (!project?.id) return
    const asked = ++messagesAsked.current
    try {
      const res = await fetch(`/api/projects/${project.id}/messages?channel=${chatChannel}`)
      const data = await res.json()
      if (data.success && asked === messagesAsked.current) {
        setMessages(data.data)
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }, [project?.id, chatChannel])

  const fetchLearningModules = useCallback(async () => {
    if (!project?.id) return
    setLoadingModules(true)
    try {
      const res = await fetch(`/api/projects/${project.id}/learning`)
      const data = await res.json()
      if (data.success) {
        setLearningModules(data.data)
      }
    } catch (error) {
      console.error('Error fetching learning modules:', error)
    } finally {
      setLoadingModules(false)
    }
  }, [project?.id])

  const fetchResearchPosts = useCallback(async () => {
    if (!project?.id) return
    setLoadingResearch(true)
    try {
      const res = await fetch(`/api/projects/${project.id}/research`)
      const data = await res.json()
      if (data.success) {
        setResearchPosts(Array.isArray(data.data) ? data.data : data.data.posts || [])
      }
    } catch (error) {
      console.error('Error fetching research:', error)
    } finally {
      setLoadingResearch(false)
    }
  }, [project?.id])

  const fetchSubgroups = useCallback(async () => {
    if (!project?.id) return
    setLoadingSubgroups(true)
    try {
      const res = await fetch(`/api/projects/${project.id}/subgroups`)
      const data = await res.json()
      if (data.success) {
        setSubgroups(data.data)
      }
    } catch (error) {
      console.error('Error fetching subgroups:', error)
    } finally {
      setLoadingSubgroups(false)
    }
  }, [project?.id])

  const fetchMembersWithBadges = useCallback(async () => {
    if (!project?.id) return
    setLoadingMembers(true)
    try {
      const res = await fetch(`/api/projects/${project.id}/members?include=badges`)
      const data = await res.json()
      if (data.success) {
        setMembersWithBadges(Array.isArray(data.data) ? data.data : data.data?.members ?? [])
      }
    } catch (error) {
      console.error('Error fetching members:', error)
    } finally {
      setLoadingMembers(false)
    }
  }, [project?.id])


  // Share a document with followers (read + comment) or make it team-only again
  const toggleDocumentSharing = useCallback(async (doc: any) => {
    const shared = doc.isPublic && doc.status === 'PUBLISHED'
    if (!shared && !window.confirm(`Share "${doc.title}" with followers? They'll be able to read it and leave comments, but not edit.`)) return
    const res = await fetch(`/api/documents/${doc.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shared ? { isPublic: false } : { isPublic: true, status: 'PUBLISHED', allowComments: true }),
    })
    if (res.ok) {
      setDocuments((prev: any[]) => prev.map(d => (d.id === doc.id ? { ...d, isPublic: !shared, status: shared ? d.status : 'PUBLISHED', allowComments: shared ? d.allowComments : true } : d)))
    } else {
      const data = await res.json().catch(() => ({}))
      alert(data.error || 'Could not change sharing')
    }
  }, [])

  const fetchDocuments = useCallback(async () => {
    if (!project?.id) return
    setLoadingDocuments(true)
    try {
      const res = await fetch(`/api/documents?projectId=${project.id}`)
      const data = await res.json()
      if (data.success) {
        setDocuments(data.data)
      }
    } catch (error) {
      console.error('Error fetching documents:', error)
    } finally {
      setLoadingDocuments(false)
    }
  }, [project?.id])

  const handleCreateDocument = useCallback(async (template: DocumentTemplate, customTitle?: string) => {
    if (!project?.id) return

    try {
      const res = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: project.id,
          title: customTitle || template.name,
          description: template.description,
          content: template.content,
          type: template.type,
          status: 'DRAFT',
        }),
      })

      const data = await res.json()
      if (data.success) {
        // Refresh documents list
        await fetchDocuments()
        // Navigate to the new document
        router.push(`/community/projects/${slug}/documents/${data.data.id}`)
      } else {
        throw new Error(data.error || 'Failed to create document')
      }
    } catch (error) {
      console.error('Error creating document:', error)
      alert('Failed to create document. Please try again.')
      throw error
    }
  }, [project?.id, slug, router, fetchDocuments])

  useEffect(() => {
    if (!initialProject) fetchProject()
  }, [fetchProject, initialProject])

  // The new workspace opens on the dashboard, or on whatever the link asked for.
  const viewerRole: WorkspaceRole = viewerIsTeam ? 'team' : viewerFollows ? 'follower' : 'visitor'
  const projectId: string | undefined = project?.id
  useEffect(() => {
    if (!newWorkspace || !projectId) return
    const tab = searchParams.get('tab')
    // Emails and notices link to a heading on the story page (#decisions). Back and reload go to where they were instead.
    const anchor = window.location.hash.slice(1)
    if (anchor && (!tab || tab === 'overview') && isAboutAnchor(anchor)) { setActiveTab('overview'); if (!isReturning()) scrollToAnchor(anchor) }
    else setActiveTab(firstPage(tab, viewerRole))
  }, [newWorkspace, projectId, searchParams, viewerRole])

  // The dashboard comes with the page. It loads again only when someone returns to it after a while.
  const homeAt = home?.loadedAt
  useEffect(() => {
    if (!newWorkspace || !projectId || activeTab !== 'home' || viewerRole === 'visitor') return
    let gone = false
    const refresh = async (olderThan: number) => {
      if (document.hidden || (homeAt && Date.now() - new Date(homeAt).getTime() < olderThan)) return
      const res = await fetch(`/api/projects/${projectId}/home`).then(r => r.json()).catch(() => null)
      if (res?.success && !gone) setHome(res.data)
    }
    void refresh(60000)
    const back = () => { void refresh(300000) }
    document.addEventListener('visibilitychange', back)
    return () => { gone = true; document.removeEventListener('visibilitychange', back) }
  }, [newWorkspace, projectId, activeTab, viewerRole, homeAt])

  useEffect(() => {
    const rawTab = searchParams.get('tab')
    // Old links to the mind map tab now open the workspace.
    const tab = rawTab === 'mindmaps' ? 'workspace' : rawTab
    if (!newWorkspace && tab && ['overview', 'updates', 'shared', 'workspace', 'timeline', 'surveys', 'learning', 'research', 'discussions', 'members', 'documents', 'settings'].includes(tab)) {
      setActiveTab(tab as TabType)
    }
    const section = searchParams.get('section')?.toUpperCase()
    if (section && FILE_SECTIONS.includes(section as FileSection)) setWorkspaceSection(section as FileSection)
  }, [searchParams, newWorkspace])

  // Replace polling with Pusher real-time updates
  // The new workspace only loads the chat, and only stays connected to it, while it is open.
  const chatOpen = !newWorkspace || activeTab === 'discussions'
  useEffect(() => {
    if (!project?.id || !(viewerIsTeam || viewerFollows) || !chatOpen) return

    // Initial fetch
    setMessages([])
    fetchMessages()

    // Subscribe to Pusher for real-time updates
    const pusher = getPusherClient()
    if (!pusher) {
      console.warn('Pusher client not available, falling back to polling')
      const interval = setInterval(() => { if (!document.hidden) fetchMessages() }, 20000)   // only while the tab is on screen
      return () => clearInterval(interval)
    }

    const channel = pusher.subscribe(chatChannel === 'PUBLIC' ? `private-project-public-${project.id}` : `private-project-${project.id}`)

    // Listen for new messages
    channel.bind('message-created', (data: any) => {
      setMessages((prev) => [...prev, data.message])
    })

    // Listen for message updates/deletes
    channel.bind('message-updated', (data: any) => {
      setMessages((prev) => prev.map((msg) => msg.id === data.message.id ? data.message : msg))
    })

    channel.bind('message-deleted', (data: any) => {
      setMessages((prev) => prev.filter((msg) => msg.id !== data.messageId))
    })

    return () => {
      channel.unbind_all()
      channel.unsubscribe()
    }
  }, [project?.id, fetchMessages, viewerIsTeam, viewerFollows, chatChannel, chatOpen])

  // Load tab-specific data
  useEffect(() => {
    if (!project?.id) return
    // Followers don't load team-only data
    if (!viewerIsTeam) {
      if (activeTab === 'members') fetchMembersWithBadges()
      return
    }

    if (activeTab === 'learning') {
      fetchLearningModules()
    } else if (activeTab === 'research') {
      fetchResearchPosts()
    } else if (activeTab === 'members') {
      fetchMembersWithBadges()
      fetchSubgroups()
    } else if (activeTab === 'documents') {
      fetchDocuments()
    } else if (activeTab === 'overview' && !newWorkspace) {
      // Load summary data for overview
      fetchSubgroups()
      fetchLearningModules()
    }
  }, [activeTab, project?.id, viewerIsTeam, newWorkspace, fetchLearningModules, fetchResearchPosts, fetchSubgroups, fetchMembersWithBadges, fetchDocuments])

  useEffect(() => {
    // The new workspace opens on the newest message; the old one waits until someone uses the chat
    if (hasInteractedWithChat || (newWorkspace && activeTab === 'discussions')) {
      scrollToBottom()
    }
  }, [messages, hasInteractedWithChat, newWorkspace, activeTab])

  // Check for edit mode from URL and initialize edit values
  useEffect(() => {
    if (project && session?.user?.id === project.creatorId) {
      const editParam = searchParams.get('edit')
      if (editParam === 'true') {
        setIsEditing(true)
        setEditedName(project.name || '')
        setEditedDescription(project.description || '')
        setEditedGoal(project.goal || '')
        setEditedStatus(project.status || 'PLANNING')
      }
    }
  }, [project, session?.user?.id, searchParams])

  const startEditing = () => {
    if (project) {
      setEditedName(project.name || '')
      setEditedDescription(project.description || '')
      setEditedGoal(project.goal || '')
      setEditedStatus(project.status || 'PLANNING')
      setEditedPublicView(project.layoutConfig?.hideFromPublic !== true)
      setEditedVentureType(project.layoutConfig?.ventureType || '')
      setEditedVentureTypeOther(project.layoutConfig?.ventureTypeOther || '')
      setEditedPublicStory(project.layoutConfig?.publicStory || '')
      setEditedSurveyUrl(project.layoutConfig?.surveyUrl || '')
      setEditedDonateUrl(project.layoutConfig?.donateUrl || '')
      setEditedApprovals(String(project.layoutConfig?.approvalsNeeded ?? 0))
      setChangeReason('')
      setEditedSocialLinks(readSocialLinks(project.layoutConfig))
      setEditedTagline(project.layoutConfig?.tagline || '')
      setEditedMission(project.layoutConfig?.mission || '')
      setIsEditing(true)
    }
  }

  const closeEditing = () => {
    setIsEditing(false)
    if (newWorkspace) {
      // Back to the page they came from, without loading everything again
      const url = new URL(window.location.href)
      url.searchParams.delete('edit')
      window.history.replaceState(null, '', url)
      window.scrollTo({ top: 0 })
    } else router.replace(`/community/projects/${slug}?view=workspace`)
  }

  const saveChanges = async () => {
    if (!project?.id) return
    setIsSaving(true)
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editedName,
          description: editedDescription,
          goal: editedGoal,
          status: editedStatus,
          hideFromPublic: !editedPublicView,
          publicStory: editedPublicStory,
          surveyUrl: editedSurveyUrl,
          donateUrl: editedDonateUrl,
          approvalsNeeded: Number(editedApprovals) || 0,
          changeReason,
          socialLinks: editedSocialLinks,
          tagline: editedTagline,
          mission: editedMission,
          ventureType: editedVentureType || null,
          ventureTypeOther: editedVentureTypeOther,
        }),
      })

      const data = await res.json()
      if (data.success) {
        setProject((prev: any) => ({
          ...prev,
          name: editedName,
          description: editedDescription,
          goal: editedGoal,
          status: editedStatus,
          layoutConfig: data.data.layoutConfig,
        }))
        closeEditing()
      } else {
        alert(data.error || 'Failed to save changes')
      }
    } catch (error) {
      console.error('Error saving project:', error)
      alert('Failed to save changes')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!project?.id) return
    setIsDeleting(true)
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: 'DELETE',
      })

      const data = await res.json()
      if (data.success) {
        router.push('/community/projects')
      } else {
        alert(data.error || 'Failed to delete project')
      }
    } catch (error) {
      console.error('Error deleting project:', error)
      alert('Failed to delete project')
    } finally {
      setIsDeleting(false)
      setShowDeleteModal(false)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || isSending) return

    setHasInteractedWithChat(true)
    setIsSending(true)
    try {
      const res = await fetch(`/api/projects/${project.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newMessage, channel: chatChannel }),
      })

      const data = await res.json()
      if (data.success) {
        setNewMessage(now => (now === newMessage ? '' : now))
        fetchMessages()
      } else {
        alert(data.error || 'Failed to send message')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Failed to send message')
    } finally {
      setIsSending(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-theme-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-lg font-bold text-theme-muted">Loading project...</p>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="border-4 border-theme-secondary">
          <CardContent className="p-6 sm:p-12 text-center">
            <h2 className="text-3xl font-black mb-4 text-theme-muted">Project not found</h2>
            <p className="text-lg font-semibold mb-8 text-theme-muted">
              This project doesn't exist or has been removed.
            </p>
            <BackButton label="Back" fallbackUrl="/initiatives" className="mx-auto" />
          </CardContent>
        </Card>
      </div>
    )
  }

  const statusColors = {
    ACTIVE: { bg: 'bg-[color-mix(in_srgb,var(--primary)_20%,var(--background))]', text: 'text-theme-primary' },
    COMPLETED: { bg: 'bg-[color-mix(in_srgb,var(--accent)_20%,var(--background))]', text: 'text-theme-accent' },
    PLANNING: { bg: 'bg-[color-mix(in_srgb,var(--secondary)_20%,var(--background))]', text: 'text-theme-secondary' },
  }

  const colors = statusColors[project.status as keyof typeof statusColors] || statusColors.PLANNING
  const isCreator = !!project.viewerIsCreator || project.creatorId === session?.user?.id
  // The members list holds only the first few people, so the viewer's own role comes separately
  const userMembership = project.viewerRole ? { role: project.viewerRole } : null
  // Collaborators ("team") are invited or approved; followers can only view what's shared
  const isTeam = viewerIsTeam
  const isFollowing = viewerFollows
  const isMember = isTeam || isFollowing
  const managesPeople = isCreator || userMembership?.role === 'ADMIN' || userMembership?.role === 'OWNER'

  const getRoleBadge = (member: any) => {
    if (member.userId === project.creatorId) {
      return (
        <div className="inline-flex w-fit items-center gap-1 px-2 py-1 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] text-[var(--primary-foreground)] text-xs font-black">
          <Crown className="w-3 h-3" />
          Owner
        </div>
      )
    }
    if (member.role === 'ADMIN') {
      return (
        <div className="inline-flex w-fit items-center gap-1 px-2 py-1 rounded-full bg-[color-mix(in_srgb,var(--primary)_80%,var(--background))] text-[var(--primary-foreground)] text-xs font-black">
          <Shield className="w-3 h-3" />
          Admin
        </div>
      )
    }
    if (member.role === 'MODERATOR') {
      return (
        <div className="inline-flex w-fit items-center gap-1 px-2 py-1 rounded-full bg-[color-mix(in_srgb,var(--secondary)_60%,var(--background))] text-[var(--foreground)] text-xs font-black">
          <Shield className="w-3 h-3" />
          Mod
        </div>
      )
    }
    if (newWorkspace) return <span className="text-xs text-theme-muted">{roleLabel(member.role)}</span>
    return null
  }

  const tabs: { id: TabType; label: string; icon: typeof Users; memberOnly?: boolean; teamOnly?: boolean }[] = [
    { id: 'overview', label: 'Overview', icon: Target },
    { id: 'updates', label: 'Updates', icon: Megaphone },
    { id: 'shared', label: 'Shared', icon: Share2, memberOnly: true },
    { id: 'discussions', label: 'Discussion', icon: MessageSquare, memberOnly: true },
    { id: 'surveys', label: 'Surveys', icon: ClipboardList, memberOnly: true },
    { id: 'workspace', label: 'Workspace', icon: Layers, teamOnly: true },
    { id: 'timeline', label: 'Calendar', icon: CalendarRange, teamOnly: true },
    { id: 'documents', label: 'Documents', icon: File, teamOnly: true },
    { id: 'learning', label: 'Learning', icon: BookOpen, teamOnly: true },
    { id: 'research', label: 'Research', icon: FlaskConical, teamOnly: true },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon, teamOnly: true },
  ]

  const completedModules = learningModules.filter((m: LearningModule) => m.userProgress?.completedAt).length
  const totalModules = learningModules.length
  const coverImage = initiativeCoverImage(slug, project.coverImage)

  const riverknollSlides = slug === 'riverknoll-renewal' ? riverknollGallerySlides(coverImage) : []

  const updateHome = (update: (now: HomeData) => HomeData) => setHome(now => (now ? update(now) : now))
  const publicHref = slug === 'riverknoll-renewal' ? `/initiatives/${slug}` : `/initiatives/${encodeURIComponent(slug)}?preview=public`
  const manageMenu: MenuItem[] = !isTeam ? [] : [
    ...(isCreator ? [
      { label: 'Edit details', hint: 'Name, story, links and who can see it', onSelect: startEditing },
      { label: 'Edit mode', hint: 'Show or hide pencils and add buttons', checked: editMode, onSelect: () => setEditMode(!editMode) },
    ] : []),
    ...(project.visibility === 'PUBLIC' && project.layoutConfig?.hideFromPublic !== true ? [{ label: 'Public page', hint: 'See what visitors see', href: publicHref }] : []),
    { label: 'Ask Sage', hint: 'The AI assistant for this initiative', onSelect: () => setShowSage(true) },
    ...(isCreator ? [{ label: 'Delete initiative', danger: true, onSelect: () => setShowDeleteModal(true) }] : []),
  ]

  const workspace = (
    <div className="initiative-scope min-h-screen bg-[var(--background)]" {...initiativeThemeProps(slug)}>
      {newWorkspace && !isEditing && <WorkspaceHeader backHref={project.visibility === 'PUBLIC' && project.layoutConfig?.hideFromPublic !== true ? `/initiatives/${encodeURIComponent(slug)}` : '/initiatives'} name={project.name} cover={coverThumb(coverImage)} role={viewerRole} page={activeTab} lessons={activeTab === 'learning' || (project._count?.learningModules ?? 0) > 0} onGo={go} menu={manageMenu}
        facts={[STATUS_WORD[project.status] ?? project.status, ventureTypeLabel(project.layoutConfig), isCreator ? 'You own this' : isTeam ? `You’re ${userMembership?.role === 'ADMIN' ? 'a manager' : userMembership?.role === 'MODERATOR' ? 'a moderator' : userMembership?.role === 'OWNER' ? 'an owner' : 'on the team'}` : null].filter((fact): fact is string => !!fact)}
        side={!isTeam ? <ParticipationBar projectId={project.id} projectName={project.name} isCreator={isCreator} isTeam={isTeam} isFollowing={isFollowing} onChanged={() => { setHome(null); fetchProject() }} /> : undefined} />}
      {/* Header */}
      {(!newWorkspace || isEditing) && <section className="initiative-scope py-4 sm:py-8 bg-gradient-to-b from-[var(--init-tint)] to-[var(--init-bg)]" {...initiativeThemeProps(slug)}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={newWorkspace ? 'hidden' : 'mb-2 sm:mb-4'}>
            <BackButton label="Back" fallbackUrl={`/initiatives/${encodeURIComponent(slug)}`} className="!h-8 !px-3 !text-xs sm:!h-10 sm:!px-4 sm:!text-sm" />
          </div>
          <div className="max-w-6xl mx-auto">
            <div className={newWorkspace ? '' : 'grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-3 sm:gap-6 lg:gap-8'}>
              {/* Project Info */}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-3 mb-2 sm:mb-3 flex-wrap">
                  {isEditing ? (
                    <select
                      value={editedStatus}
                      onChange={(e) => setEditedStatus(e.target.value)}
                      className="px-4 py-2 rounded-full font-black text-sm uppercase bg-[var(--background)] border-2 border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:border-theme-primary"
                    >
                      <option value="PLANNING">Planning</option>
                      <option value="ACTIVE">Active</option>
                      <option value="COMPLETED">Completed</option>
                    </select>
                  ) : (
                    <div className="px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-[var(--init-pill)] text-[var(--init-accink)] font-black text-[10px] sm:text-sm uppercase">
                      {project.status}
                    </div>
                  )}
                  {isEditing ? (
                    <div className="flex flex-wrap gap-2">
                      <select
                        value={editedVentureType}
                        onChange={(e) => setEditedVentureType(e.target.value)}
                        aria-label="Initiative type"
                        className="px-4 py-2 rounded-full font-bold text-sm bg-[var(--background)] border-2 border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:border-theme-primary"
                      >
                        <option value="">No type</option>
                        {VENTURE_TYPES.map(t => <option key={t} value={t}>{VENTURE_TYPE_LABEL[t]}</option>)}
                      </select>
                      {editedVentureType === 'OTHER' && (
                        <input
                          value={editedVentureTypeOther}
                          onChange={(e) => setEditedVentureTypeOther(e.target.value)}
                          maxLength={60}
                          placeholder="Your type"
                          aria-label="Your initiative type"
                          className="px-4 py-2 rounded-full text-sm bg-[var(--background)] border-2 border-[var(--border)] focus:outline-none focus:border-theme-primary"
                        />
                      )}
                    </div>
                  ) : ventureTypeLabel(project.layoutConfig) && (
                    <div className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border-2 border-theme-primary text-theme-primary font-black text-xs sm:text-sm uppercase">
                      {ventureTypeLabel(project.layoutConfig)}
                    </div>
                  )}
                  {isCreator && !isEditing && (
                    <div className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] text-[var(--primary-foreground)] font-black text-[10px] sm:text-xs uppercase flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      YOUR PROJECT
                    </div>
                  )}
                  {isEditing && (
                    <div className="flex items-center gap-2 w-full sm:w-auto sm:ml-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={closeEditing}
                        disabled={isSaving}
                        className="font-bold"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={saveChanges}
                        disabled={isSaving}
                        className="font-bold"
                      >
                        <Save className="w-4 h-4 mr-1" />
                        {isSaving ? 'Saving…' : 'Save'}
                      </Button>
                    </div>
                  )}
                </div>

                {isCreator && !isEditing && (
                  <div className="mb-3 sm:mb-4 flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-xl border border-dashed border-[var(--init-line)] p-1.5 sm:p-2 [&_button:not([aria-label])]:!h-7 [&_button:not([aria-label])]:!px-2.5 [&_button:not([aria-label])]:!text-[11px] sm:[&_button:not([aria-label])]:!h-9 sm:[&_button:not([aria-label])]:!px-3 sm:[&_button:not([aria-label])]:!text-sm" role="toolbar" aria-label="Owner tools">
                    <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--init-mut)]">Manage</span>
                    <EditModeSwitch on={editMode} onChange={setEditMode} slug={project.slug} />
                    <Hint label="Change the name, story, links and privacy"><Button variant="outline" size="sm" onClick={startEditing} className="font-bold min-w-0 px-2 sm:px-3">
                      <Pencil className="w-4 h-4 mr-1 shrink-0" />EDIT
                    </Button></Hint>
                    <Hint label="Manage access and settings"><Button variant="outline" size="sm" onClick={() => selectTab('settings')} className="font-bold min-w-0 px-2 sm:px-3">
                      <SettingsIcon className="w-4 h-4 mr-1 shrink-0" />SETTINGS
                    </Button></Hint>
                    <Hint label="Ask the AI assistant for help"><Button variant="outline" size="sm" onClick={() => setShowSage(true)} className="font-bold min-w-0 px-2 sm:px-3 border-green-500/40">
                      <Sparkles className="w-4 h-4 mr-1 shrink-0" />SAGE
                    </Button></Hint>
                    <Hint label="Delete this initiative (asks you to confirm)"><Button variant="outline" size="sm" onClick={() => setShowDeleteModal(true)} className="font-bold min-w-0 px-2 sm:px-3 text-red-500 border-red-500/40 hover:bg-red-500/10">
                      <Trash2 className="w-4 h-4 mr-1 shrink-0" />DELETE
                    </Button></Hint>
                    <QuickTips storageSuffix={project.id} />
                  </div>
                )}

                {isEditing ? (
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="text-2xl sm:text-4xl font-black mb-3 text-[var(--foreground)] bg-transparent border-b-4 border-theme-primary focus:outline-none w-full"
                    placeholder="Project Name"
                  />
                ) : (
                  <h1 className="text-2xl leading-tight sm:text-4xl font-black mb-2 sm:mb-3 text-[var(--foreground)] break-words">
                    {project.name}
                  </h1>
                )}

                {isEditing ? (
                  <textarea
                    value={editedDescription}
                    onChange={(e) => setEditedDescription(e.target.value)}
                    className="text-lg font-semibold text-theme-muted mb-4 bg-transparent border-2 border-[var(--border)] rounded-lg p-3 focus:outline-none focus:border-theme-primary w-full resize-none"
                    placeholder="Project description..."
                    rows={2}
                  />
                ) : (
                  <p className="text-sm sm:text-lg font-semibold text-theme-muted mb-3 sm:mb-4 break-words">
                    <LinkedText text={project.description || ''} linkClassName="text-theme-primary underline underline-offset-4 break-all" />
                  </p>
                )}

                {isEditing && (
                  <div className="mb-5 space-y-4 rounded-xl border border-[var(--border)] p-4">
                    <label className="flex items-start gap-3"><input type="checkbox" checked={editedPublicView} disabled={project.visibility !== 'PUBLIC'} onChange={event => setEditedPublicView(event.target.checked)} className="mt-1 h-4 w-4" /><span><strong>Show the overview to everyone</strong><span className="block text-sm text-theme-muted">On by default: anyone with the link, account or not, can read your overview, story and updates and take your survey. Turn off to show it only to people who are signed in. Team tools always need you to sign in.</span></span></label>
                    <label htmlFor="edit-tagline" className="block font-bold">Tagline (optional)</label>
                    <input id="edit-tagline" type="text" value={editedTagline} onChange={event => setEditedTagline(event.target.value)} maxLength={200} className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm" />
                    {newWorkspace && <>
                      <label htmlFor="edit-goal" className="block font-bold">Goal (optional)</label>
                      <textarea id="edit-goal" value={editedGoal} onChange={event => setEditedGoal(event.target.value)} maxLength={2000} rows={3} className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] p-3 focus:border-theme-primary focus:outline-none" />
                    </>}
                    <label htmlFor="edit-mission" className="block font-bold">Initiative and invitation (optional)</label>
                    <textarea id="edit-mission" value={editedMission} onChange={event => setEditedMission(event.target.value)} maxLength={2000} rows={4} className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] p-3 text-sm leading-6" />
                    <label htmlFor="edit-survey-url" className="block font-bold">Survey link (optional)</label>
                    <input id="edit-survey-url" type="url" inputMode="url" value={editedSurveyUrl} onChange={event => setEditedSurveyUrl(event.target.value)} maxLength={500} placeholder="https://forms.gle/…" className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm" />
                    <p className="-mt-2 text-xs text-theme-muted">Shows a “Take the survey” button next to Follow on the initiative and its public page.</p>
                    <label htmlFor="edit-donate-url" className="block font-bold">Donate link (optional)</label>
                    <input id="edit-donate-url" type="url" inputMode="url" value={editedDonateUrl} onChange={event => setEditedDonateUrl(event.target.value)} maxLength={500} placeholder="https://…" className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm" />
                    <p className="-mt-2 text-xs text-theme-muted">Adds a Donate button that opens your own page. Project Exodus never touches the money. After someone gives, confirm them in People and roles and they become a Stakeholder.</p>
                    <SocialLinksEditor value={editedSocialLinks} onChange={setEditedSocialLinks} />
                    <label htmlFor="edit-approvals" className="block font-bold">Approvals needed before a file goes Public</label>
                    <input id="edit-approvals" type="number" min={0} max={10} value={editedApprovals} onChange={event => setEditedApprovals(event.target.value)} className="w-24 rounded-lg border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm" />
                    <p className="-mt-2 text-xs text-theme-muted">0 means you can publish on your own. With 1 or more, teammates (other than whoever added the file) must approve it first.</p>
                    <label htmlFor="edit-public-story" className="block font-bold">Public story</label>
                    <textarea ref={storyRef} id="edit-public-story" value={editedPublicStory} onChange={event => setEditedPublicStory(event.target.value)} maxLength={40000} rows={12} className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] p-3 leading-7" />
                    <details className="-mt-1 text-xs text-theme-muted">
                      <summary className="cursor-pointer">Add a flip-through timeline</summary>
                      <p className="mt-1">Write it as one block with no blank lines inside. Each card starts with “Card:”. Asked, Replied and Status lines show at the top of the card, and any other “Label: text” line becomes a labeled part. Text that starts with a quote mark shows as a quote.</p>
                      <pre className="mt-1 overflow-x-auto whitespace-pre rounded-md bg-[var(--muted)] p-2">{':::timeline\nCard: Who we asked\nAsked: December 7\nReplied: December 8\nStatus: Replied\nWhat we asked: For a meeting.\nWhat they said: "Their reply, word for word."\n:::'}</pre>
                    </details>
                    <LiveTableInserter projectId={project.id} onInsert={(token) => {
                      // Put the table on its own line at the cursor (or at the end)
                      const el = storyRef.current
                      const at = el ? el.selectionStart : editedPublicStory.length
                      const before = editedPublicStory.slice(0, at).replace(/\s*$/, '')
                      const after = editedPublicStory.slice(at).replace(/^\s*/, '')
                      setEditedPublicStory(`${before}${before ? '\n\n' : ''}${token}${after ? '\n\n' : ''}${after}`)
                    }} />
                    <p className="text-xs text-theme-muted">A line like {'{{table:…}}'} is a live table. Delete the line to remove it from the overview.</p>
                    <label htmlFor="edit-change-reason" className="block font-bold">Why are you changing things? (optional)</label>
                    <input id="edit-change-reason" value={changeReason} onChange={event => setChangeReason(event.target.value)} maxLength={500} placeholder="One line for the public change log, for example: updated the budget after the new quote" className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm" />
                    <p className="-mt-2 text-xs text-theme-muted">When the public story changes, the change log keeps the old text, the new text and this reason.</p>
                  </div>
                )}
                {!isEditing && project.visibility === 'PUBLIC' && project.layoutConfig?.hideFromPublic !== true && <p className="mb-3 sm:mb-4 text-xs sm:text-sm font-semibold text-theme-primary">Public web overview enabled · this initiative can be shared without anyone signing in.</p>}
                {!isEditing && project.layoutConfig?.surveyUrl && (
                  <a href={project.layoutConfig.surveyUrl} target="_blank" rel="noreferrer" className="mb-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-bold text-[var(--primary-foreground)]">
                    <ClipboardList className="h-4 w-4" /> TAKE THE SURVEY
                  </a>
                )}
                {!isEditing && <SocialLinkRow links={readSocialLinks(project.layoutConfig)} className="mb-3" />}
                {!isEditing && !!session?.user?.id && <div className="mb-3"><StandingChip projectId={project.id} /></div>}
                {!isEditing && !isCreator && <div className="mb-5"><InitiativeParticipation projectId={project.id} role={userMembership?.role || (isCreator ? 'OWNER' : null)} /></div>}

                {!newWorkspace && project.layoutConfig?.tagline && (
                  <p className="mb-3 text-sm sm:text-base font-bold text-theme-primary">
                    {project.layoutConfig.tagline}
                  </p>
                )}
                {!newWorkspace && project.layoutConfig?.mission && (
                  <Card className="mb-3 sm:mb-5 border border-theme-primary/30 bg-[var(--card)]/70">
                    <CardContent className="p-3 sm:p-5">
                      <p className="mb-1 sm:mb-2 text-[10px] sm:text-xs font-black uppercase tracking-widest text-theme-primary">Initiative &amp; invitation</p>
                      <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed text-theme-muted">{project.layoutConfig.mission}</p>
                    </CardContent>
                  </Card>
                )}

                <div className={newWorkspace ? 'hidden' : 'flex flex-wrap gap-x-3 gap-y-1 sm:gap-4 text-[11px] sm:text-sm font-bold text-theme-muted [&_svg]:!w-3.5 [&_svg]:!h-3.5 sm:[&_svg]:!w-4 sm:[&_svg]:!h-4'}>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{project._count?.members || 0} {(project._count?.members || 0) === 1 ? 'member' : 'members'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>{subgroups.length} subgroups</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>{totalModules} learning modules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {!isCreator && (
                  <div className="mt-4">
                    <ParticipationBar projectId={project.id} projectName={project.name} isCreator={isCreator} isTeam={isTeam} isFollowing={isFollowing} onChanged={fetchProject} />
                  </div>
                )}
              </div>

              {/* Cover image: it's what people recognize the initiative by */}
              {!newWorkspace && coverImage && (
                <figure className="min-w-0 lg:order-none lg:self-center">
                  {slug === 'riverknoll-renewal' ? (
                    <RiverknollCoverTrigger coverImage={coverImage} count={riverknollSlides.length} />
                  ) : (
                    <img src={coverImage} alt={`${project.name} initiative cover`} className="aspect-[3/2] w-full rounded-2xl object-cover shadow-[0_24px_50px_-28px_rgba(0,0,0,0.5)]" />
                  )}
                </figure>
              )}

              {/* Quick Actions Card */}
              {!newWorkspace && <Card className="min-w-0 lg:col-span-2 border border-[var(--init-line)] bg-[var(--init-bg)] shadow-none h-fit">
                <CardContent className="p-2 sm:p-4">
                  <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3 [&_button]:!h-8 [&_button]:!px-2 [&_button]:!py-0 [&_button]:!text-xs sm:[&_button]:!h-10 sm:[&_button]:!px-4 sm:[&_button]:!text-sm [&>*:only-child]:col-span-2">
                    {publicPreviews.filter(d => d.current).map(d => (
                      <Link key={d.id} href={`/community/projects/${encodeURIComponent(slug)}/preview/${encodeURIComponent(d.id)}`} className="col-span-2 flex items-center justify-between gap-2 rounded-lg border border-[var(--init-line)] bg-[var(--init-bg)] px-3 py-2 text-[var(--init-ink)] transition hover:border-[var(--init-acc)] lg:col-span-1">
                        <span className="min-w-0"><span className="block text-xs text-[var(--init-mut)]">Latest {d.group.replace(/s$/i, '').toLowerCase()}</span><span className="block truncate text-sm font-semibold">{d.title.replace(/\s*\(.*?\)/g, '').replace(/:.*$/, '')}</span></span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[var(--init-accink)]" aria-hidden="true" />
                      </Link>
                    ))}
                    {project.visibility === 'PUBLIC' && project.layoutConfig?.hideFromPublic !== true && <InitiativeShare slug={project.slug} name={project.name} block />}
                    {isTeam && !isCreator && (
                      <Button
                        onClick={() => setShowSage(true)}
                        className="w-full font-bold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        ASK SAGE AI
                      </Button>
                    )}
                    {isMember && (
                      <Button
                        variant="outline"
                        onClick={() => selectTab('discussions')}
                        className="w-full font-bold"
                      >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        JOIN DISCUSSION
                      </Button>
                    )}
                    {isTeam && totalModules > 0 && (
                      <div className="col-span-2 lg:col-span-1 p-3 bg-[var(--muted)] rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold">Learning Progress</span>
                          <span className="text-sm font-black text-theme-primary">
                            {completedModules}/{totalModules}
                          </span>
                        </div>
                        <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] transition-all"
                            style={{ width: `${totalModules > 0 ? (completedModules / totalModules) * 100 : 0}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>}
            </div>
          </div>
        </div>
      </section>}

      {/* Tab Navigation */}
      {!newWorkspace && <section ref={tabBarRef} className="initiative-scope border-b border-[var(--init-line)] sticky top-0 z-10" {...initiativeThemeProps(slug)}>
        <div className="container mx-auto px-0 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto relative">
            <div role="tablist" aria-label="Initiative sections" className="flex gap-1 overflow-x-auto py-2 px-4 sm:px-0 scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isDisabled = (tab.memberOnly && !isMember) || (tab.teamOnly && !isTeam)
                const isActive = activeTab === tab.id

                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    data-tab={tab.id}
                    onClick={() => !isDisabled && selectTab(tab.id)}
                    disabled={isDisabled}
                    className={`flex shrink-0 items-center gap-2 px-3 sm:px-4 py-2.5 rounded-lg font-bold text-sm whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-[var(--init-acc)] text-[var(--init-on-acc)]'
                        : isDisabled
                        ? 'text-[var(--init-mut)] opacity-50 cursor-not-allowed'
                        : 'text-[var(--init-mut)] hover:bg-[var(--init-tint)] hover:text-[var(--init-ink)]'
                    }`}
                  >
                    {isDisabled ? <Lock className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                    {tab.label}
                  </button>
                )
              })}
            </div>
            {/* Hint that the tab row scrolls sideways on narrow screens */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--background)] to-transparent sm:hidden" />
          </div>
        </div>
      </section>}

      {/* Tab Content */}
      {!(newWorkspace && isEditing) && <section className={newWorkspace ? `workspace-soft min-h-[60vh] py-4 sm:py-6 ${activeTab === 'home' ? 'bg-[color-mix(in_srgb,var(--init-tint)_45%,var(--init-bg))]' : ''}` : 'py-5 sm:py-8'}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={newWorkspace ? 'mx-auto !max-w-6xl' : 'max-w-6xl mx-auto'}>
            {newWorkspace && activeTab === 'home' && (home
              ? <HomeDashboard projectId={project.id} home={home} onHome={updateHome} onGo={go} />
              : <p className="flex items-center justify-center gap-2 py-16 text-sm text-[var(--init-mut)]"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Loading your dashboard</p>)}
            {newWorkspace && activeTab === 'overview' && <AboutPage project={project} slug={slug} cover={coverImage ?? null} slides={riverknollSlides.length} previews={publicPreviews} isMember={isMember} onEdit={isCreator && editMode ? startEditing : undefined} />}

            {/* Overview Tab - Newspaper Style with Collapsible Sidebar */}
            {!newWorkspace && activeTab === 'overview' && (
              <div className="space-y-6"><UpcomingMeetings projectId={project.id} className="initiative-scope" />
              <Involvement projectId={project.id} className="initiative-scope" />
              <Decisions projectId={project.id} className="initiative-scope" />
              <ChangeLog projectId={project.id} className="initiative-scope" />
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Collapsible Sidebar - Team Graph */}
                {isMember && (
                  <div className={`order-last lg:order-first w-full min-w-0 lg:w-80 lg:flex-shrink-0`}>
                    <div className="lg:sticky lg:top-20 h-fit">
                      <TeamWidget
                        projectId={project.id}
                        members={project.members || []}
                        creatorId={project.creatorId}
                        viewer={{ userId: session?.user?.id ?? null, isCreator, role: userMembership?.role ?? null }}
                        canEdit={isCreator || userMembership?.role === 'ADMIN' || userMembership?.role === 'OWNER'}
                        onOpenSettings={isCreator ? () => setActiveTab('settings') : undefined}
                      />
                    </div>
                  </div>
                )}

                {/* Main Content Area - Newspaper Style */}
                <div className="flex-1 min-w-0 space-y-6">
                  {project.layoutConfig?.publicStory && <section aria-label="Initiative story" className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 sm:p-6"><InitiativeStory text={project.layoutConfig.publicStory} projectId={project.id} canRefresh={isMember} slug={slug} layout="chapters" compact commentsProjectId={project.id} /></section>}
                  {publicPreviews.length > 0 && <FilePreviews slug={slug} items={publicPreviews} />}
                  {/* Goal Section - Editable */}
                  {(project.goal || isCreator) && (
                    <Card className="border-2 border-theme-accent">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-[color-mix(in_srgb,var(--accent)_20%,var(--background))]">
                            <Target className="w-6 h-6 text-theme-accent" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-black text-lg">PROJECT GOAL</h3>
                              {isCreator && editMode && editingSection !== 'goal' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setEditingSection('goal')}
                                  className="p-1 h-8"
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                            {editingSection === 'goal' ? (
                              <div className="space-y-2">
                                <textarea
                                  value={editedGoal}
                                  onChange={(e) => setEditedGoal(e.target.value)}
                                  className="w-full p-3 border-2 border-[var(--border)] rounded-lg bg-[var(--background)] text-[var(--foreground)] font-semibold focus:border-theme-primary focus:outline-none resize-none"
                                  rows={3}
                                  placeholder="Enter project goal..."
                                />
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    onClick={async () => {
                                      await saveChanges()
                                      setEditingSection(null)
                                    }}
                                    disabled={isSaving}
                                  >
                                    <Save className="w-3 h-3 mr-1" />
                                    Save
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                      setEditedGoal(project.goal || '')
                                      setEditingSection(null)
                                    }}
                                  >
                                    <X className="w-3 h-3 mr-1" />
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <p className="text-[var(--foreground)] font-semibold">
                                {project.goal || 'Click edit to add a project goal'}
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Live Stats Bar with Real-time Indicator */}
                  <div className="grid grid-cols-4 gap-2 sm:gap-4 [&_.p-4]:!p-2 sm:[&_.p-4]:!p-4 [&_svg]:!w-5 [&_svg]:!h-5 [&_svg]:!mb-1 sm:[&_svg]:!w-8 sm:[&_svg]:!h-8 sm:[&_svg]:!mb-2 [&_.text-3xl]:!text-lg sm:[&_.text-3xl]:!text-3xl [&_.text-sm]:!text-[10px] sm:[&_.text-sm]:!text-sm">
                    <Card className="border-2 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full m-2 animate-pulse"></div>
                      <CardContent className="p-4 text-center">
                        <Users className="w-8 h-8 mx-auto mb-2 text-theme-primary" />
                        <div className="text-3xl font-black">{project._count?.members || 0}</div>
                        <div className="text-sm font-bold text-theme-muted">Members</div>
                      </CardContent>
                    </Card>
                    <Card className="border-2">
                      <CardContent className="p-4 text-center">
                        <Layers className="w-8 h-8 mx-auto mb-2 text-theme-accent" />
                        <div className="text-3xl font-black">{subgroups.length}</div>
                        <div className="text-sm font-bold text-theme-muted">Subgroups</div>
                      </CardContent>
                    </Card>
                    <Card className="border-2">
                      <CardContent className="p-4 text-center">
                        <BookOpen className="w-8 h-8 mx-auto mb-2 text-theme-secondary" />
                        <div className="text-3xl font-black">{totalModules}</div>
                        <div className="text-sm font-bold text-theme-muted">Modules</div>
                      </CardContent>
                    </Card>
                    <Card className="border-2 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full m-2 animate-pulse"></div>
                      <CardContent className="p-4 text-center">
                        <MessageSquare className="w-8 h-8 mx-auto mb-2 text-green-500" />
                        <div className="text-3xl font-black">{messages.length}</div>
                        <div className="text-sm font-bold text-theme-muted flex items-center justify-center gap-1">
                          <Zap className="w-3 h-3" />
                          Live
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Workspace shortcuts */}
                  {isTeam && (
                    <Card className="border-2 border-theme-primary/40">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg font-black flex items-center gap-2">
                          <Layers className="w-5 h-5 text-theme-primary" />
                          Team files
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-wrap gap-2">
                        {FILE_SECTIONS.map(section => (
                          <Button
                            key={section}
                            size="sm"
                            variant="outline"
                            className="font-bold"
                            onClick={() => { setWorkspaceSection(section); selectTab('workspace') }}
                          >
                            {SECTION_INFO[section].label}
                          </Button>
                        ))}
                      </CardContent>
                    </Card>
                  )}

                  {/* Subgroups Section - Editable Title */}
                  {subgroups.length > 0 && (
                    <Card className="border-2">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-black flex items-center gap-2">
                          <Layers className="w-5 h-5" />
                          Subgroups
                        </CardTitle>
                        {isMember && (
                          <Button variant="ghost" size="sm" onClick={() => selectTab('members')}>
                            View All <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        )}
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {subgroups.slice(0, 4).map((sg: Subgroup) => (
                            <div key={sg.id} className="p-4 bg-[var(--muted)] rounded-lg hover:bg-[color-mix(in_srgb,var(--primary)_10%,var(--muted))] transition-colors">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-black">{sg.name}</h4>
                                <span className="text-sm font-bold text-theme-muted">
                                  {sg._count.members}{sg.memberLimit ? `/${sg.memberLimit}` : ''} {sg._count.members === 1 && !sg.memberLimit ? 'member' : 'members'}
                                </span>
                              </div>
                              <p className="text-sm text-theme-muted line-clamp-2">{sg.description}</p>
                              {sg.userMembership && (
                                <span className="inline-block mt-2 px-2 py-0.5 bg-[var(--primary)]/10 text-theme-primary text-xs font-bold rounded">
                                  Joined as {sg.userMembership.role}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Recent Activity / Messages Preview */}
                  {isMember && messages.length > 0 && (
                    <Card className="border-2">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-black flex items-center gap-2">
                          <MessageSquare className="w-5 h-5" />
                          RECENT ACTIVITY
                          <span className="ml-2 px-2 py-0.5 bg-green-500/10 text-green-500 text-xs font-bold rounded-full flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            LIVE
                          </span>
                        </CardTitle>
                        <Button variant="ghost" size="sm" onClick={() => selectTab('discussions')}>
                          Join Discussion <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {messages.slice(-5).reverse().map((msg: any) => (
                            <div key={msg.id} className="flex gap-3 p-3 bg-[var(--muted)] rounded-lg hover:bg-[color-mix(in_srgb,var(--primary)_10%,var(--muted))] transition-colors">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center flex-shrink-0">
                                {msg.user.image ? (
                                  <img
                                    src={msg.user.image}
                                    alt={msg.user.name}
                                    className="w-full h-full rounded-full object-cover"
                                  />
                                ) : (
                                  <User className="w-4 h-4 text-[var(--primary-foreground)]" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-black text-xs">{msg.user.name || 'Anonymous'}</span>
                                  <span className="text-xs text-theme-muted">
                                    {new Date(msg.createdAt).toLocaleTimeString()}
                                  </span>
                                </div>
                                <p className="text-sm font-semibold line-clamp-2">{msg.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
              </div>
            )}

            {/* Learning Tab */}
            {activeTab === 'learning' && isTeam && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl sm:text-2xl font-black">Lessons</h2>
                  {totalModules > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-bold text-theme-muted">
                        {completedModules} of {totalModules} completed
                      </div>
                      <div className="w-32 h-2 bg-[var(--muted)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"
                          style={{ width: `${(completedModules / totalModules) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {loadingModules ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-theme-primary" />
                  </div>
                ) : learningModules.length === 0 ? (
                  <Card className="border-2 border-dashed">
                    <CardContent className="p-6 sm:p-12 text-center">
                      <BookOpen className="w-16 h-16 mx-auto mb-4 text-theme-muted opacity-50" />
                      <h3 className="text-xl font-black mb-2 text-theme-muted">No lessons yet</h3>
                      <p className="text-theme-muted">This initiative hasn’t added any lessons yet.</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {learningModules.map((module: LearningModule, index: number) => {
                      const isCompleted = module.userProgress?.completedAt
                      const progress = module.userProgress?.progress || 0

                      return (
                        <Card key={module.id} className={`border-2 ${isCompleted ? 'border-green-500/50' : 'border-[var(--border)]'}`}>
                          <CardContent className="p-4 sm:p-6">
                            <div className="flex items-start gap-4">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg ${
                                isCompleted
                                  ? 'bg-green-500/20 text-green-500'
                                  : 'bg-[var(--muted)] text-theme-muted'
                              }`}>
                                {isCompleted ? <CheckCircle className="w-6 h-6" /> : index + 1}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h3 className="font-black text-lg">{module.title}</h3>
                                    <p className="text-theme-muted mt-1">{module.description}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {isCompleted ? (
                                      <span className="px-3 py-1 bg-green-500/10 text-green-500 font-bold text-sm rounded-full">
                                        Completed
                                      </span>
                                    ) : progress > 0 ? (
                                      <span className="px-3 py-1 bg-[var(--primary)]/10 text-theme-primary font-bold text-sm rounded-full">
                                        {progress}% Complete
                                      </span>
                                    ) : (
                                      <span className="px-3 py-1 bg-[var(--muted)] text-theme-muted font-bold text-sm rounded-full">
                                        Not started
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center gap-4 mt-3 text-sm text-theme-muted">
                                  <span className="flex items-center gap-1">
                                    <FileText className="w-4 h-4" />
                                    {module.contentType}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Research Tab */}
            {activeTab === 'research' && isTeam && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl sm:text-2xl font-black">Research</h2>
                  <Button className="font-bold" onClick={() => setShowResearchComposer(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add research
                  </Button>
                </div>

                {showResearchComposer && <ResearchComposer projectId={project.id} onCancel={() => setShowResearchComposer(false)} onSaved={() => { setShowResearchComposer(false); fetchResearchPosts() }} />}
                {editingResearch && <ResearchComposer key={editingResearch.id} projectId={project.id} initialPost={editingResearch} onCancel={() => setEditingResearch(null)} onSaved={() => { setEditingResearch(null); fetchResearchPosts() }} />}
                {loadingResearch ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-theme-primary" />
                  </div>
                ) : researchPosts.length === 0 ? (
                  <Card className="border-2 border-dashed">
                    <CardContent className="p-6 sm:p-12 text-center">
                      <FlaskConical className="w-16 h-16 mx-auto mb-4 text-theme-muted opacity-50" />
                      <h3 className="text-xl font-black mb-2 text-theme-muted">No research posts yet</h3>
                      <p className="text-theme-muted mb-4">Share research, articles, and resources with your team.</p>
                      <Button className="font-bold" onClick={() => setShowResearchComposer(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add first post
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {researchPosts.map((post: ResearchPost) => (
                      <Card key={post.id} className={`border-2 ${post.isPinned ? 'border-amber-500/50' : ''}`}>
                        <CardContent className="p-4 sm:p-6">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {post.isPinned && (
                                  <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 text-xs font-bold rounded">
                                    PINNED
                                  </span>
                                )}
                                {post.tags.map((tag: string) => (
                                  <span key={tag} className="px-2 py-0.5 bg-[var(--muted)] text-theme-muted text-xs font-medium rounded">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                              <h3 className="font-black text-lg mb-2">{post.heading}</h3>
                              {(isCreator || post.author.id === session?.user?.id) && <Button variant="outline" size="sm" className="mb-3" onClick={() => { setShowResearchComposer(false); setEditingResearch(post) }}>Edit research note: {post.heading}</Button>}
                              {isCreator && <RemoveContribution endpoint={`/api/projects/${project.id}/research/${post.id}`} label="Remove research note" onRemoved={fetchResearchPosts} />}
                              <p className="text-theme-muted line-clamp-2">{post.summary}</p>
                              <details className="mt-4"><summary className="cursor-pointer font-bold text-theme-primary">Read research note</summary><div className="mt-4">{post.fullContent && <InitiativeStory text={post.fullContent} />}{post.sourceUrl && /^https?:\/\//i.test(post.sourceUrl) && <a href={post.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block font-semibold underline">{post.sourceTitle || 'Open source'} ↗</a>}</div></details>
                              <div className="flex items-center gap-4 mt-4 text-sm text-theme-muted">
                                <span className="flex items-center gap-1">
                                  <User className="w-4 h-4" />
                                  {post.author.name}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {new Date(post.createdAt).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MessageSquare className="w-4 h-4" />
                                  {post._count.comments} comments
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Mind Maps Tab */}
            {activeTab === 'workspace' && isTeam && (
              <EditModeContext.Provider value={!isCreator || editMode}><ProjectFiles projectId={project.id} initialSection={workspaceSection} focusItemId={focusItemId} /></EditModeContext.Provider>
            )}

            {activeTab === 'updates' && (
              <ProjectUpdates projectId={project.id} projectName={project.name} />
            )}

            {activeTab === 'shared' && isMember && (
              <ProjectShared projectId={project.id} slug={slug} previews={newWorkspace ? publicPreviews : []} isTeam={isTeam} focusItemId={focusItemId} />
            )}

            {activeTab === 'timeline' && isTeam && (
              <ProjectTimeline key={focusItemId ?? 'calendar'} projectId={project.id} focusItemId={focusItemId} focusDate={searchParams.get('on') ?? undefined} startNew={({ task: 'TASK', event: 'EVENT', milestone: 'MILESTONE' } as const)[searchParams.get('add') as 'task']} />
            )}

            {activeTab === 'surveys' && isMember && (
              <ProjectSurveys
                projectId={project.id}
                projectSlug={project.slug}
                featuredUrl={project.layoutConfig?.surveyUrl || null}
                onFeature={async (url) => {
                  const res = await fetch(`/api/projects/${project.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ surveyUrl: url ?? '' }) }).catch(() => null)
                  const data = await res?.json().catch(() => null)
                  if (!data?.success) return false
                  setProject((prev: any) => ({ ...prev, layoutConfig: { ...(prev?.layoutConfig || {}), surveyUrl: url ?? '' } }))
                  setEditedSurveyUrl(url ?? '')
                  return true
                }}
              />
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && isTeam && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl sm:text-2xl font-black">Documents</h2>
                  <Button className="font-bold" onClick={() => setShowTemplateSelector(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    New document
                  </Button>
                </div>

                {loadingDocuments ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-theme-primary" />
                  </div>
                ) : documents.length === 0 ? (
                  <Card className="border-2 border-dashed">
                    <CardContent className="p-6 sm:p-12 text-center">
                      <FileText className="w-16 h-16 mx-auto mb-4 text-theme-muted opacity-50" />
                      <h3 className="text-xl font-black mb-2 text-theme-muted">No documents yet</h3>
                      <p className="text-theme-muted mb-4">Create collaborative documents for meeting notes, proposals, reports, and more.</p>
                      <Button className="font-bold" onClick={() => setShowTemplateSelector(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Create first document
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {documents.map((doc: any) => (
                      <Link key={doc.id} href={`/community/projects/${slug}/documents/${doc.id}`}>
                        <Card className="border-2 hover:border-theme-primary transition-colors cursor-pointer h-full">
                          <CardContent className="p-5">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="p-2 rounded-lg bg-[var(--primary)]/10">
                                <FileText className="w-5 h-5 text-theme-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-black text-lg mb-1 truncate">{doc.title}</h3>
                                <p className="text-xs text-theme-muted">
                                  {new Date(doc.updatedAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            {doc.description && (
                              <p className="text-sm text-theme-muted line-clamp-2 mb-3">{doc.description}</p>
                            )}
                            <div className="flex items-center justify-between text-xs">
                              <span className="px-2 py-1 bg-[var(--muted)] rounded text-theme-muted">
                                {doc.type}
                              </span>
                              <span className={`px-2 py-1 rounded font-bold ${
                                doc.status === 'PUBLISHED'
                                  ? 'bg-green-500/10 text-green-500'
                                  : doc.status === 'DRAFT'
                                  ? 'bg-[var(--muted)] text-theme-muted'
                                  : 'bg-[var(--primary)]/10 text-theme-primary'
                              }`}>
                                {doc.status}
                              </span>
                            </div>
                            <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center gap-3 text-xs text-theme-muted">
                              {(isCreator || doc.creatorId === session?.user?.id) ? (
                                <button
                                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleDocumentSharing(doc) }}
                                  className={`rounded px-2 py-0.5 font-bold ${doc.isPublic && doc.status === 'PUBLISHED' ? 'bg-green-500/15 text-green-600' : 'bg-[var(--muted)] hover:text-theme-primary'}`}
                                  title={doc.isPublic && doc.status === 'PUBLISHED' ? 'Followers can read and comment. Click to make team only.' : 'Share with followers so they can read and comment'}
                                >
                                  {doc.isPublic && doc.status === 'PUBLISHED' ? 'Shared with followers' : 'Team only · Share'}
                                </button>
                              ) : doc.isPublic && doc.status === 'PUBLISHED' && (
                                <span className="rounded bg-green-500/15 px-2 py-0.5 font-bold text-green-600">Shared with followers</span>
                              )}
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {doc._count?.collaborators || 0}
                              </span>
                              <span className="flex items-center gap-1">
                                <MessageSquare className="w-3 h-3" />
                                {doc._count?.comments || 0}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                v{doc.version || 1}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Discussions Tab */}
            {activeTab === 'discussions' && isMember && (
              <div className="space-y-6">
                <Card className="border-2 border-theme-primary">
                  <CardHeader>
                    <CardTitle className="text-2xl font-black flex items-center gap-2">
                      <MessageSquare className="w-6 h-6" />
                      Discussion
                    </CardTitle>
                    {isTeam ? (
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <div className="flex rounded-lg border-2 border-[var(--border)] overflow-hidden" role="tablist" aria-label="Discussion channel">
                          {(['TEAM', 'PUBLIC'] as const).map(c => (
                            <button
                              key={c}
                              role="tab"
                              aria-selected={chatChannel === c}
                              onClick={() => setChatChannel(c)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-bold ${chatChannel === c ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'hover:bg-[var(--muted)]'}`}
                            >
                              {c === 'TEAM' ? <Lock className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
                              {c === 'TEAM' ? 'Team only' : 'Public'}
                            </button>
                          ))}
                        </div>
                        <p className="text-xs text-theme-muted">
                          {chatChannel === 'TEAM' ? 'Only collaborators see this channel.' : 'Followers can read and post here.'}
                        </p>
                      </div>
                    ) : (
                      <p className="mt-1 text-sm text-theme-muted">The public discussion: talk with the team and other followers.</p>
                    )}
                  </CardHeader>
                  <CardContent>
                    {/* Messages */}
                    <div className={`overflow-y-auto bg-[var(--muted)] rounded-lg space-y-4 ${newWorkspace ? `mb-3 p-3 sm:mb-4 sm:p-4 ${messages.length === 0 ? 'h-52 sm:h-64' : 'h-[min(26rem,56dvh)]'}` : 'mb-6 h-96 p-4'}`}>
                      {messages.length === 0 ? (
                        <div className="text-center py-12">
                          <MessageSquare className="w-16 h-16 text-theme-muted mx-auto mb-4 opacity-50" />
                          <p className="text-lg font-bold text-theme-muted">No messages yet</p>
                          <p className="text-sm font-medium text-theme-muted mt-2">
                            Be the first to start the conversation!
                          </p>
                        </div>
                      ) : (
                        messages.map((msg: any, index: number) => {
                          // A run of messages by one person shows their name once
                          const before = newWorkspace ? messages[index - 1] : undefined
                          const sameRun = !!before && before.userId === msg.userId && new Date(msg.createdAt).getTime() - new Date(before.createdAt).getTime() < 600000
                          const isOwnMessage = msg.userId === session?.user?.id
                          const memberData = project.members?.find((m: any) => m.userId === msg.userId)

                          return (
                            <div
                              key={msg.id}
                              className={`flex ${newWorkspace ? `gap-2 sm:gap-3 ${sameRun ? '!mt-1.5' : ''}` : 'gap-3'} ${isOwnMessage ? 'flex-row-reverse' : ''}`}
                            >
                              <div className={`${newWorkspace ? 'h-8 w-8 sm:h-9 sm:w-9' : 'w-10 h-10'} ${sameRun ? 'invisible !h-0' : ''} rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center flex-shrink-0`}>
                                {msg.user.image ? (
                                  <img
                                    src={msg.user.image}
                                    alt={msg.user.name}
                                    className="w-full h-full rounded-full object-cover"
                                  />
                                ) : (
                                  <User className="w-5 h-5 text-[var(--primary-foreground)]" />
                                )}
                              </div>
                              <div className={`flex-1 ${isOwnMessage ? 'text-right' : ''}`}>
                                <div className={`${sameRun ? 'hidden' : 'flex'} items-center gap-2 mb-1 ${newWorkspace && isOwnMessage ? 'justify-end' : ''}`}>
                                  {!isOwnMessage && (
                                    <>
                                      <span className="font-black text-sm text-[var(--foreground)]">
                                        {msg.user.name || 'Anonymous'}
                                      </span>
                                      {memberData && getRoleBadge(memberData)}
                                    </>
                                  )}
                                  {isOwnMessage && (
                                    <>
                                      {memberData && getRoleBadge(memberData)}
                                      <span className="font-black text-sm text-[var(--foreground)]">
                                        {msg.user.name || 'Anonymous'}
                                      </span>
                                    </>
                                  )}
                                </div>
                                <div
                                  className={`inline-block rounded-lg ${newWorkspace ? 'px-3 py-2 text-sm leading-5' : 'p-3'} ${
                                    isOwnMessage
                                      ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                                      : 'bg-[var(--background)] text-[var(--foreground)]'
                                  } font-semibold whitespace-pre-wrap text-left`}
                                >
                                  {msg.content}
                                </div>
                                <div className={`mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-theme-muted ${isOwnMessage ? 'justify-end' : ''}`}>
                                  <time dateTime={new Date(msg.createdAt).toISOString()}>{messageTime(msg.createdAt)}</time>
                                  {wasEdited(msg) && <span>Edited</span>}
                                  {(isOwnMessage || isCreator) && <MessageEditor projectId={project.id} message={msg} onSaved={fetchMessages} />}
                                  {isCreator && <RemoveContribution compact endpoint={`/api/projects/${project.id}/messages`} messageId={msg.id} label="Remove" onRemoved={fetchMessages} />}
                                </div>
                              </div>
                            </div>
                          )
                        })
                      )}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Message Input */}
                    <form onSubmit={handleSendMessage} className={newWorkspace ? 'flex items-end gap-2' : 'flex gap-3'}>
                      <textarea
                        rows={newWorkspace ? Math.min(6, Math.max(2, newMessage.split('\n').length)) : 3}
                        maxLength={10000}
                        aria-label="Message"
                        onKeyDown={(e) => {
                          // Enter sends when there is a real keyboard; on a phone it starts a new line, and Send sends.
                          if (!newWorkspace || e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || !window.matchMedia('(pointer: fine)').matches) return
                          e.preventDefault()
                          e.currentTarget.form?.requestSubmit()
                        }}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onFocus={() => setHasInteractedWithChat(true)}
                        placeholder={chatChannel === 'TEAM' ? 'Message the team...' : 'Message everyone following...'}
                        // Stays usable while sending, so the cursor doesn't jump out of the box
                        disabled={isSending && !newWorkspace}
                        className="min-w-0 flex-1 px-4 py-3 rounded-lg border-2 border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] font-semibold focus:border-theme-primary focus:outline-none transition-colors disabled:opacity-50"
                      />
                      <Button
                        type="submit"
                        disabled={isSending || !newMessage.trim()}
                        aria-label="Send"
                        className={newWorkspace ? '!h-11 shrink-0 !px-3.5 font-bold sm:!px-5' : 'font-bold px-6'}
                      >
                        <Send className={newWorkspace ? 'h-5 w-5 sm:mr-2' : 'w-5 h-5 mr-2'} />
                        <span className={newWorkspace ? 'max-sm:sr-only' : ''}>Send</span>
                      </Button>
                    </form>
                    {newWorkspace && <p className="mt-1.5 hidden text-xs text-theme-muted sm:block">Enter sends. Shift and Enter starts a new line.</p>}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Members Tab */}
            {activeTab === 'members' && (
              <div className="space-y-8">
                {isTeam && <TeamInvitesPanel projectId={project.id} onChanged={() => { fetchProject(); fetchMembersWithBadges() }} />}
                {/* Subgroups Section */}
                {subgroups.length > 0 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black mb-4 flex items-center gap-2">
                      <Layers className="w-6 h-6" />
                      Subgroups
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {subgroups.map((sg: Subgroup) => (
                        <Card key={sg.id} className="border-2 hover:border-theme-primary transition-colors">
                          <CardContent className="p-5">
                            <div className="flex items-start justify-between mb-3">
                              <h3 className="font-black text-lg">{sg.name}</h3>
                              {sg.userMembership && (
                                <span className="px-2 py-1 bg-[var(--primary)]/10 text-theme-primary text-xs font-bold rounded">
                                  {sg.userMembership.role}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-theme-muted mb-4 line-clamp-2">{sg.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-theme-muted">
                                <Users className="w-4 h-4 inline mr-1" />
                                {sg._count.members}{sg.memberLimit ? `/${sg.memberLimit}` : ''} {sg._count.members === 1 && !sg.memberLimit ? 'member' : 'members'}
                              </span>
                              {isTeam && !sg.userMembership && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="font-bold"
                                  disabled={joiningSubgroup === sg.id}
                                  onClick={async () => {
                                    setJoiningSubgroup(sg.id)
                                    try {
                                      const res = await fetch(`/api/projects/${project.id}/subgroups/${sg.id}/join-requests`, {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({}),
                                      })
                                      const data = await res.json().catch(() => ({}))
                                      if (!res.ok || !data.success) window.alert(data.error || 'Could not join this subgroup.')
                                      else if (sg.isPrivate) window.alert('Request sent. A subgroup leader will review it.')
                                      fetchSubgroups()
                                    } finally {
                                      setJoiningSubgroup(null)
                                    }
                                  }}
                                >
                                  {sg.isPrivate ? 'Ask to join' : 'Join'}
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {managesPeople && <PeoplePanel projectId={project.id} creatorId={project.creatorId} viewer={{ userId: session?.user?.id ?? null, isCreator, role: userMembership?.role ?? null }} />}

                {/* Members List. Owners and admins already have everyone in the panel above. */}
                {!(newWorkspace && managesPeople) && <div>
                  <h2 className="text-xl sm:text-2xl font-black mb-4 flex items-center gap-2">
                    <Users className="w-6 h-6" />
                    {newWorkspace ? 'Everyone' : 'All members'} ({project._count?.members ?? project.members?.length ?? 0})
                  </h2>

                  {loadingMembers ? (
                    <div className="flex items-center justify-center py-12">
                      <Loader2 className="w-8 h-8 animate-spin text-theme-primary" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {(membersWithBadges.length > 0 ? membersWithBadges : project.members || []).map((member: any) => (
                        <Link key={member.id} href={`/profile/${member.userId}`} className={newWorkspace ? '!text-[var(--init-ink)]' : ''}>
                          <Card className="border-2 hover:border-theme-primary transition-colors cursor-pointer">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center flex-shrink-0">
                                  {member.user?.image ? (
                                    <img
                                      src={member.user.image}
                                      alt={member.user.name}
                                      className="w-full h-full rounded-full object-cover"
                                    />
                                  ) : (
                                    <User className="w-6 h-6 text-[var(--primary-foreground)]" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-black truncate">
                                    {member.user?.name || 'Anonymous'}
                                  </p>
                                  <div className="mt-1">
                                    {getRoleBadge(member)}
                                  </div>
                                  {member.recognitions && member.recognitions.length > 0 && (
                                    <MemberBadges
                                      badges={member.recognitions.map((r: { badge: string }) => r.badge)}
                                      size="sm"
                                      maxDisplay={4}
                                      className="mt-2"
                                    />
                                  )}
                                  {(member.contributionScore ?? 0) > 0 && (
                                    <div className="flex items-center gap-1 mt-2 text-xs text-theme-muted">
                                      <TrendingUp className="w-3 h-3" />
                                      <span>{member.contributionScore} contribution score</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>}

                {/* Badge Legend */}
                {isMember && !newWorkspace && (
                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-xl font-black flex items-center gap-2">
                        <Award className="w-5 h-5" />
                        Recognition badges
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-theme-muted mb-4">
                        Earn badges by contributing to the project. Here are all available badges:
                      </p>
                      <BadgeGrid badges={[]} earnedBadges={[]} />
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {newWorkspace && activeTab === 'settings' && isMember && <SettingsPage projectId={project.id} isCreator={isCreator} onEdit={startEditing} onDelete={() => setShowDeleteModal(true)} onGo={go} />}
            {!newWorkspace && activeTab === 'settings' && isTeam && (
              <div className="space-y-6">
                <h2 className="text-xl sm:text-2xl font-black">Settings</h2>

                {isCreator ? (
                  <div className="space-y-6">
                    <Card className="border-2">
                      <CardHeader>
                        <CardTitle className="font-black flex items-center gap-2">
                          <Bell className="w-5 h-5" />
                          Notification preferences
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-theme-muted">
                          Choose which emails you get from this initiative. All your initiatives are also in{' '}
                          <Link href="/settings" prefetch={false} className="underline">Settings</Link>.
                        </p>
                        <InitiativeEmailPanel projectId={project.id} />
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-red-500/30">
                      <CardHeader>
                        <CardTitle className="font-black text-red-500 flex items-center gap-2">
                          <Trash2 className="w-5 h-5" />
                          Danger zone
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-theme-muted mb-4">
                          Permanently delete this project and all its data. This action cannot be undone.
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => setShowDeleteModal(true)}
                          className="font-bold text-red-500 border-red-500 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete project
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <Card className="border-2">
                    <CardContent className="p-8 text-center">
                      <Shield className="w-12 h-12 mx-auto mb-4 text-theme-muted" />
                      <h3 className="text-xl font-black mb-2">Member settings</h3>
                      <p className="text-theme-muted">
                        Contact the project owner for administrative changes.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* Not a Member Message for restricted tabs */}
            {((!isMember && ['shared', 'surveys', 'discussions'].includes(activeTab)) ||
              (!isTeam && ['workspace', 'timeline', 'learning', 'research', 'documents'].includes(activeTab)) || (activeTab === 'settings' && !(newWorkspace ? isMember : isTeam))) && (
              <Card className="border-4 border-theme-secondary">
                <CardContent className="p-6 sm:p-12 text-center">
                  <Lock className="w-16 h-16 text-theme-secondary mx-auto mb-4 opacity-50" />
                  <h3 className="text-2xl font-black mb-4 text-theme-muted">
                    {isMember ? 'For the team' : 'Follow to see more'}
                  </h3>
                  <p className="text-lg font-semibold mb-6 text-theme-muted">
                    {isMember
                      ? `This part is for the initiative’s collaborators. Ask to collaborate, or check ${newWorkspace ? 'Files' : 'the Shared tab'} for what the team has shared.`
                      : 'Follow this initiative to join the public discussion and see what the team shares.'}
                  </p>
                  <div className="flex justify-center">
                    <ParticipationBar projectId={project.id} projectName={project.name} isCreator={isCreator} isTeam={isTeam} isFollowing={isFollowing} onChanged={fetchProject} />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>}

      {/* Project Sage AI Modal */}
      {showSage && isTeam && (
        <ProjectSage
          projectId={project.id}
          projectName={project.name}
          isOpen={showSage}
          onClose={() => setShowSage(false)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete initiative"
        description={`Are you sure you want to delete "${project.name}"? This removes it and everything in it for good: files, messages, calendar and followers.`}
        isLoading={isDeleting}
      />

      {/* Document Template Selector */}
      {project && (
        <DocumentTemplateSelector
          isOpen={showTemplateSelector}
          onClose={() => setShowTemplateSelector(false)}
          onSelect={handleCreateDocument}
          projectId={project.id}
        />
      )}
    </div>
  )

  return riverknollSlides.length ? (
    <RiverknollGalleryViewer slides={riverknollSlides} groupSlides={riverknollGroupSlides()}>{workspace}</RiverknollGalleryViewer>
  ) : workspace
}
