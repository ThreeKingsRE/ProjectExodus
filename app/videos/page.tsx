'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Play, Clock, Search, Filter, ChevronRight,
  Leaf, Droplet, Sun, Recycle, Utensils, Shirt, Bookmark,
  ThumbsUp, Share2, ExternalLink
} from 'lucide-react'
import Link from 'next/link'

type VideoCategory = 'all' | 'climate' | 'water' | 'energy' | 'waste' | 'food' | 'fashion'

interface Video {
  id: string
  title: string
  description: string
  thumbnail: string
  duration: string
  category: VideoCategory
  youtubeId: string
  featured?: boolean
  source: string
  sourceUrl: string
}

const videos: Video[] = [
  {
    id: '1',
    title: 'Climate Change Explained in 6 Minutes',
    description: 'A short introduction to what causes climate change and what it does.',
    thumbnail: '/images/videos/climate-explained.jpg',
    duration: '6:12',
    category: 'climate',
    youtubeId: 'oJAbATJCugs',
    featured: true,
    source: 'National Geographic',
    sourceUrl: 'https://www.youtube.com/watch?v=oJAbATJCugs'
  },
  {
    id: '2',
    title: 'How Your Carbon Footprint Is Calculated',
    description: 'How a personal carbon footprint is estimated and which parts of daily life count for the most.',
    thumbnail: '/images/videos/carbon-footprint.jpg',
    duration: '8:45',
    category: 'climate',
    youtubeId: 'JvGy_JkErZE',
    source: 'TED-Ed',
    sourceUrl: 'https://www.youtube.com/watch?v=JvGy_JkErZE'
  },
  {
    id: '3',
    title: 'The Water Crisis Explained',
    description: 'Why many people lack safe drinking water and what is being done about it.',
    thumbnail: '/images/videos/water-crisis.jpg',
    duration: '10:22',
    category: 'water',
    youtubeId: 'C65iqOSCZOY',
    featured: true,
    source: 'Kurzgesagt',
    sourceUrl: 'https://www.youtube.com/watch?v=C65iqOSCZOY'
  },
  {
    id: '4',
    title: 'Home Water Conservation Tips',
    description: 'Simple ways to use less water at home.',
    thumbnail: '/images/videos/home-water.jpg',
    duration: '5:30',
    category: 'water',
    youtubeId: 'SqYmTnFMOzA',
    source: 'EPA WaterSense',
    sourceUrl: 'https://www.youtube.com/watch?v=SqYmTnFMOzA'
  },
  {
    id: '5',
    title: 'Solar Energy: How It Works',
    description: 'How solar panels turn sunlight into electricity.',
    thumbnail: '/images/videos/solar-how.jpg',
    duration: '7:18',
    category: 'energy',
    youtubeId: 'xKxrkht7CpY',
    featured: true,
    source: 'TED-Ed',
    sourceUrl: 'https://www.youtube.com/watch?v=xKxrkht7CpY'
  },
  {
    id: '6',
    title: 'Is Solar Right for Your Home?',
    description: 'How to judge whether solar panels make sense for a home, including costs.',
    thumbnail: '/images/videos/solar-home.jpg',
    duration: '12:45',
    category: 'energy',
    youtubeId: 'xrh6J9jlhJk',
    source: 'EnergySage',
    sourceUrl: 'https://www.youtube.com/watch?v=xrh6J9jlhJk'
  },
  {
    id: '7',
    title: 'Composting 101: Getting Started',
    description: 'How to start composting at home, from picking a bin to fixing common problems.',
    thumbnail: '/images/videos/composting-101.jpg',
    duration: '9:33',
    category: 'waste',
    youtubeId: 'egyNJ7xPyoQ',
    featured: true,
    source: 'Epic Gardening',
    sourceUrl: 'https://www.youtube.com/watch?v=egyNJ7xPyoQ'
  },
  {
    id: '8',
    title: 'Zero Waste Living for Beginners',
    description: 'Practical first steps for throwing away less.',
    thumbnail: '/images/videos/zero-waste.jpg',
    duration: '11:20',
    category: 'waste',
    youtubeId: 'sYKIOkVBQ8c',
    source: 'Sustainable Duo',
    sourceUrl: 'https://www.youtube.com/watch?v=sYKIOkVBQ8c'
  },
  {
    id: '9',
    title: 'The True Cost of Fast Fashion',
    description: 'A documentary on the environmental and human costs of fast fashion.',
    thumbnail: '/images/videos/fast-fashion.jpg',
    duration: '15:40',
    category: 'fashion',
    youtubeId: 'tLfNUD0-8ts',
    featured: true,
    source: 'Fashion Revolution',
    sourceUrl: 'https://www.youtube.com/watch?v=tLfNUD0-8ts'
  },
  {
    id: '10',
    title: 'Building a Capsule Wardrobe',
    description: 'How to build a small wardrobe of clothes you wear often.',
    thumbnail: '/images/videos/capsule-wardrobe.jpg',
    duration: '8:15',
    category: 'fashion',
    youtubeId: 'V0f6YNKqr0E',
    source: 'The Anna Edit',
    sourceUrl: 'https://www.youtube.com/watch?v=V0f6YNKqr0E'
  },
  {
    id: '11',
    title: 'What is Regenerative Agriculture?',
    description: 'What regenerative farming is and how it aims to rebuild soil.',
    thumbnail: '/images/videos/regen-ag.jpg',
    duration: '13:22',
    category: 'food',
    youtubeId: 'fSEtiixgRJI',
    source: 'Rodale Institute',
    sourceUrl: 'https://www.youtube.com/watch?v=fSEtiixgRJI'
  },
  {
    id: '12',
    title: 'How to Eat Sustainably',
    description: 'How food choices, shopping and cooking affect your environmental footprint.',
    thumbnail: '/images/videos/sustainable-eating.jpg',
    duration: '7:55',
    category: 'food',
    youtubeId: 'nUnJQWO4YJY',
    source: 'Vox',
    sourceUrl: 'https://www.youtube.com/watch?v=nUnJQWO4YJY'
  }
]

const categories = [
  { id: 'all', label: 'All Videos', icon: Play, color: 'moss' },
  { id: 'climate', label: 'Climate', icon: Leaf, color: 'moss' },
  { id: 'water', label: 'Water', icon: Droplet, color: 'ocean' },
  { id: 'energy', label: 'Energy', icon: Sun, color: 'terra' },
  { id: 'waste', label: 'Zero Waste', icon: Recycle, color: 'moss' },
  { id: 'food', label: 'Food', icon: Utensils, color: 'terra' },
  { id: 'fashion', label: 'Fashion', icon: Shirt, color: 'ocean' }
]

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredVideos = videos.filter(video => {
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.source.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredVideos = videos.filter(v => v.featured)

  return (
    <div className="min-h-screen bg-sand-50 dark:bg-earth-900">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-terra-500 via-moss-500 to-ocean-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <Play className="w-6 h-6" />
              <span className="font-bold">VIDEO LIBRARY</span>
            </div>
            <h1 className="text-5xl font-black mb-4">Videos</h1>
            <p className="text-xl font-medium opacity-90 mb-8">
              A short list of videos on YouTube about climate, water, energy, waste, food and clothing. They are made by other channels, not by us.
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-400" />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-earth-800 text-earth-900 dark:text-sand-100 font-medium border-0 shadow-lg focus:ring-4 focus:ring-white/30"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Videos */}
        <section className="mb-16">
          <h2 className="text-3xl font-black mb-6 text-earth-900 dark:text-sand-100">Featured Videos</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVideos.map((video) => (
              <a
                key={video.id}
                href={video.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="border-4 border-moss-300 dark:border-moss-700 hover:border-moss-500 dark:hover:border-moss-500 transition-all hover:shadow-xl overflow-hidden">
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-earth-200 dark:bg-earth-700">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-moss-600 to-ocean-600">
                      <Play className="w-16 h-16 text-white opacity-90 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-moss-600 dark:text-moss-400">{video.source}</span>
                      <ExternalLink className="w-3 h-3 text-moss-600 dark:text-moss-400" />
                    </div>
                    <h3 className="font-black text-earth-900 dark:text-sand-100 mb-2 line-clamp-2 group-hover:text-moss-600 dark:group-hover:text-moss-400 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-sm text-earth-600 dark:text-sand-400 line-clamp-2 mb-3">
                      {video.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-earth-500 dark:text-sand-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {video.duration}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </section>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as VideoCategory)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-moss-500 text-white shadow-lg'
                  : 'bg-white dark:bg-earth-800 text-earth-600 dark:text-sand-400 hover:bg-sand-100 dark:hover:bg-earth-700'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* All Videos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVideos.map((video) => (
            <a
              key={video.id}
              href={video.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="border-2 border-sand-200 dark:border-earth-700 hover:border-moss-400 dark:hover:border-moss-600 transition-all overflow-hidden h-full">
                {/* Thumbnail */}
                <div className="relative aspect-video bg-earth-200 dark:bg-earth-700">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-earth-600 to-earth-800">
                    <Play className="w-12 h-12 text-white opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-earth-500 dark:text-sand-500 uppercase">
                      {video.category}
                    </span>
                    <span className="text-xs text-earth-400">•</span>
                    <span className="text-xs font-medium text-earth-400 dark:text-sand-600">{video.source}</span>
                  </div>
                  <h3 className="font-bold text-earth-900 dark:text-sand-100 mb-2 line-clamp-2 group-hover:text-moss-600 dark:group-hover:text-moss-400 transition-colors">
                    {video.title}
                  </h3>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl font-bold text-earth-600 dark:text-sand-400">No videos found matching your criteria</p>
            <Button onClick={() => { setSelectedCategory('all'); setSearchQuery('') }} className="mt-4">
              Clear Filters
            </Button>
          </div>
        )}

        {/* Curated Content Notice */}
        <div className="mt-16 text-center">
          <Card className="inline-block bg-moss-50 dark:bg-earth-800 border-2 border-moss-200 dark:border-moss-800">
            <CardContent className="p-6">
              <h3 className="text-lg font-black text-earth-900 dark:text-sand-100 mb-2">
                About these links
              </h3>
              <p className="text-earth-600 dark:text-sand-400 max-w-xl">
                Each card opens the video on YouTube. The channel names and run times are what we noted
                when we added each link. If a link is broken or a channel name is wrong, please let us know.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
