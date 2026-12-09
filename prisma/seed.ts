import { PrismaClient } from '@prisma/client'
import * as crypto from 'crypto'
import * as bcrypt from 'bcrypt'
import { seedAffiliateProducts } from './seed-affiliate-products'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Project Exodus database...')

  // Generate secure random password for admin
  const adminPassword = crypto.randomBytes(16).toString('hex')
  const hashedPassword = await bcrypt.hash(adminPassword, 12)

  // Create Admin User
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@projectexodus.com' },
    update: {},
    create: {
      email: 'admin@projectexodus.com',
      name: 'Project Exodus Team',
      password: hashedPassword,
      role: 'ADMIN',
      bio: 'Building sustainable infrastructure for Food, Water, and Energy',
    },
  })

  // Display admin credentials prominently
  console.log('\n================================================')
  console.log('ADMIN CREDENTIALS GENERATED')
  console.log('Email: admin@projectexodus.com')
  console.log(`Password: ${adminPassword}`)
  console.log('================================================\n')

  console.log('✓ Created admin user')

  // Create Categories
  const renewableEnergy = await prisma.category.upsert({
    where: { slug: 'renewable-energy' },
    update: {},
    create: {
      name: 'Renewable Energy',
      slug: 'renewable-energy',
      description: 'Solar panels, wind turbines, and clean energy solutions for homes and businesses',
      icon: 'zap',
    },
  })

  const waterSystems = await prisma.category.upsert({
    where: { slug: 'water-systems' },
    update: {},
    create: {
      name: 'Water Systems',
      slug: 'water-systems',
      description: 'Filtration, conservation, and rainwater harvesting solutions',
      icon: 'droplet',
    },
  })

  const sustainableMaterials = await prisma.category.upsert({
    where: { slug: 'sustainable-materials' },
    update: {},
    create: {
      name: 'Sustainable Materials',
      slug: 'sustainable-materials',
      description: 'Eco-friendly building and crafting materials',
      icon: 'recycle',
    },
  })

  const organicProducts = await prisma.category.upsert({
    where: { slug: 'organic-products' },
    update: {},
    create: {
      name: 'Organic Products',
      slug: 'organic-products',
      description: 'Natural, chemical-free everyday items',
      icon: 'leaf',
    },
  })

  console.log('✓ Created categories')

  // Create Vendors
  const goalZero = await prisma.vendor.upsert({
    where: { slug: 'goal-zero' },
    update: {},
    create: {
      name: 'Goal Zero',
      slug: 'goal-zero',
      description: 'Portable power solutions and solar panels for off-grid living',
      website: 'https://www.goalzero.com',
    },
  })

  const berkey = await prisma.vendor.upsert({
    where: { slug: 'berkey' },
    update: {},
    create: {
      name: 'Berkey Filters',
      slug: 'berkey',
      description: 'World-renowned gravity-fed water filtration systems',
      website: 'https://www.berkeyfilters.com',
    },
  })

  console.log('✓ Created vendors')

  // Create Tags
  const solarTag = await prisma.tag.upsert({
    where: { slug: 'solar' },
    update: {},
    create: { name: 'Solar', slug: 'solar' },
  })

  const offGridTag = await prisma.tag.upsert({
    where: { slug: 'off-grid' },
    update: {},
    create: { name: 'Off-Grid', slug: 'off-grid' },
  })

  const waterTag = await prisma.tag.upsert({
    where: { slug: 'water-filtration' },
    update: {},
    create: { name: 'Water Filtration', slug: 'water-filtration' },
  })

  console.log('✓ Created tags')

  // Create Real Products
  const product1 = await prisma.product.upsert({
    where: { slug: 'goal-zero-yeti-1500x' },
    update: {},
    create: {
      name: 'Goal Zero Yeti 1500X Portable Power Station',
      slug: 'goal-zero-yeti-1500x',
      description: 'High-capacity portable power station with 1516Wh lithium battery. Perfect for off-grid living, emergency backup, or outdoor adventures. Can power refrigerators, power tools, and medical devices.',
      specifications: {
        capacity: '1516Wh (1.5kWh)',
        weight: '45.64 lbs (20.7 kg)',
        dimensions: '15.3 x 10.1 x 10.5 inches',
        outputs: '2x AC outlets, 4x USB-A, 2x USB-C, 12V car port',
        chargingTime: '25 hours (wall), 18-36 hours (solar)',
        lifespan: '500 cycles to 80% capacity',
      },
      price: 1999.95,
      purchaseLink: 'https://www.goalzero.com/products/yeti-1500x-portable-power-station',
      status: 'PUBLISHED',
      featured: true,
      publishedAt: new Date(),
      categoryId: renewableEnergy.id,
      vendorId: goalZero.id,
    },
  })

  await prisma.sustainabilityMetric.upsert({
    where: { productId: product1.id },
    update: {},
    create: {
      productId: product1.id,
      carbonFootprint: 45.2,
      carbonSavings: 2500.0,
      recycledContent: 15,
      recyclable: true,
      biodegradable: false,
      renewableEnergy: true,
      lifespanYears: 10,
      repairability: 6,
      sustainabilityScore: 82,
      materialsBreakdown: {
        lithium: '35%',
        aluminum: '25%',
        plastic: '20%',
        copper: '15%',
        other: '5%',
      },
    },
  })

  // Create ProductTags (skip if already exist)
  await prisma.productTag.createMany({
    data: [
      { productId: product1.id, tagId: solarTag.id },
      { productId: product1.id, tagId: offGridTag.id },
    ],
    skipDuplicates: true,
  })

  console.log('✓ Created Goal Zero Yeti 1500X')

  const product2 = await prisma.product.upsert({
    where: { slug: 'berkey-big-water-filter' },
    update: {},
    create: {
      name: 'Big Berkey Water Filtration System',
      slug: 'berkey-big-water-filter',
      description: 'Gravity-fed water purification system that removes 99.999% of viruses and 99.9999% of bacteria. No electricity required. Perfect for home use, camping, or emergency preparedness.',
      specifications: {
        capacity: '2.25 gallons',
        flowRate: '3.5 gallons per hour',
        filterLife: '6000 gallons (per pair of filters)',
        dimensions: '8.5" diameter x 19.25" height',
        materials: 'High-grade stainless steel',
        filters: '2x Black Berkey purification elements',
      },
      price: 359.00,
      purchaseLink: 'https://www.berkeyfilters.com/products/big-berkey',
      status: 'PUBLISHED',
      featured: true,
      publishedAt: new Date(),
      categoryId: waterSystems.id,
      vendorId: berkey.id,
    },
  })

  await prisma.sustainabilityMetric.upsert({
    where: { productId: product2.id },
    update: {},
    create: {
      productId: product2.id,
      carbonFootprint: 8.5,
      carbonSavings: 450.0,
      waterSavings: 50000.0,
      recycledContent: 40,
      recyclable: true,
      biodegradable: false,
      renewableEnergy: false,
      lifespanYears: 20,
      repairability: 9,
      sustainabilityScore: 91,
      materialsBreakdown: {
        'stainless-steel': '70%',
        'ceramic': '20%',
        'rubber': '5%',
        'other': '5%',
      },
    },
  })

  // Create ProductTags (skip if already exist)
  await prisma.productTag.createMany({
    data: [
      { productId: product2.id, tagId: waterTag.id },
      { productId: product2.id, tagId: offGridTag.id },
    ],
    skipDuplicates: true,
  })

  console.log('✓ Created Big Berkey Water Filter')

  // Create Article Categories - matching bookshelf filter categories
  const articleCategories = [
    { name: 'Sustainability', slug: 'sustainability', description: 'General sustainability practices and eco-friendly living', icon: 'leaf' },
    { name: 'Water', slug: 'water', description: 'Water conservation, filtration, and management', icon: 'droplets' },
    { name: 'Energy', slug: 'energy', description: 'Renewable energy and sustainable power solutions', icon: 'zap' },
    { name: 'Waste', slug: 'waste', description: 'Waste reduction, recycling, and composting', icon: 'recycle' },
    { name: 'Nature', slug: 'nature', description: 'Biodiversity, ecosystems, and natural conservation', icon: 'tree-pine' },
    { name: 'Building', slug: 'building', description: 'Sustainable architecture and green building practices', icon: 'home' },
    { name: 'Food', slug: 'food', description: 'Sustainable food systems, nutrition, and agriculture', icon: 'heart' },
    { name: 'Community', slug: 'community', description: 'Community initiatives and social sustainability', icon: 'user' },
  ]

  const createdCategories: Record<string, { id: string }> = {}
  for (const cat of articleCategories) {
    const category = await prisma.articleCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, icon: cat.icon },
      create: cat,
    })
    createdCategories[cat.slug] = category
  }

  // Keep reference for backward compatibility
  const energyCategory = createdCategories['energy']

  console.log('✓ Created article categories (8 categories matching bookshelf filters)')

  // Create Sample Article
  const article1 = await prisma.article.create({
    data: {
      title: 'Solar Power for Beginners: A Complete Guide',
      slug: 'solar-power-beginners-guide',
      excerpt: 'Everything you need to know to start your solar journey, from understanding panels to calculating your energy needs.',
      content: `
# Solar Power for Beginners: A Complete Guide

Switching to solar power is one of the most impactful decisions you can make for both the environment and your wallet. This comprehensive guide will walk you through everything you need to know to get started.

## Understanding Solar Energy

Solar panels convert sunlight into electricity through photovoltaic (PV) cells. When photons from sunlight hit these cells, they knock electrons free, creating an electrical current. It's clean, renewable, and increasingly affordable.

## Types of Solar Systems

### 1. Grid-Tied Systems
Connected to the utility grid. Excess energy goes back to the grid, and you draw from it when needed.

### 2. Off-Grid Systems
Completely independent from the utility grid. Requires battery storage for nighttime use.

### 3. Hybrid Systems
Combines both grid connection and battery backup for maximum flexibility.

## Calculating Your Energy Needs

1. Check your electricity bills for average monthly usage (in kWh)
2. Divide by 30 to get daily usage
3. Account for peak sun hours in your location
4. Add 25% buffer for efficiency losses

## Getting Started

Start small with portable solar panels or a basic kit. Learn the system, understand your usage patterns, and scale up from there.

The sun is the most abundant energy source we have. Let's use it wisely.
      `,
      coverImage: null,
      readTime: 8,
      status: 'PUBLISHED',
      featured: true,
      publishedAt: new Date(),
      categoryId: energyCategory.id,
      authorId: adminUser.id,
      seoTitle: 'Solar Power for Beginners: Complete 2025 Guide',
      seoDescription: 'Learn everything about solar power from basics to installation. Perfect guide for beginners looking to switch to renewable energy.',
    },
  })

  // Create ArticleTags (skip if already exist)
  await prisma.articleTag.createMany({
    data: [
      { articleId: article1.id, tagId: solarTag.id },
    ],
    skipDuplicates: true,
  })

  console.log('✓ Created sample article')

  // Create Badges
  const earlyAdopterBadge = await prisma.badge.upsert({
    where: { slug: 'early-adopter' },
    update: {},
    create: {
      name: 'Early Adopter',
      slug: 'early-adopter',
      description: 'Joined the community in its early days',
      icon: '🌱',
      criteria: { type: 'manual' },
    },
  })

  const helpfulBadge = await prisma.badge.upsert({
    where: { slug: 'helpful-contributor' },
    update: {},
    create: {
      name: 'Helpful Contributor',
      slug: 'helpful-contributor',
      description: 'Provided valuable insights and help to the community',
      icon: '🤝',
      criteria: { replies: 10 },
    },
  })

  console.log('✓ Created badges')

  // Award badge to admin user
  await prisma.userBadge.create({
    data: {
      userId: adminUser.id,
      badgeId: earlyAdopterBadge.id,
    },
  })

  // Seed affiliate products and vendors
  await seedAffiliateProducts()

  console.log('\n✅ Seeding complete!')
  console.log(`   - ${await prisma.category.count()} product categories`)
  console.log(`   - ${await prisma.vendor.count()} vendors`)
  console.log(`   - ${await prisma.product.count()} products`)
  console.log(`   - ${await prisma.article.count()} articles`)
  console.log(`   - ${await prisma.tag.count()} tags`)
  console.log(`   - ${await prisma.badge.count()} badges`)
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
