'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Package,
  Flag,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Eye,
  ChevronDown,
  Filter,
  RefreshCw,
  ExternalLink,
  Loader2,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useAdminPusher, useAdminEvent } from '@/components/admin/AdminPusherProvider'
import { DIALOG_ACTIONS, Dialog } from '@/components/projects/Dialog'
import { REPORT_NOTE_MAX, reportOutcome, reportedThing, reporterNotice } from '@/lib/projects/reports'

interface ModerationItem {
  id: string
  type: 'product' | 'report' | 'comment'
  title: string
  description: string
  image: string | null
  author: {
    id: string
    name: string | null
    email: string
    image: string | null
  }
  createdAt: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  status?: string
  metadata?: Record<string, any>
}

interface Counts {
  products: number
  reports: number
  total: number
}

const priorityColors = {
  LOW: 'bg-gray-100 text-gray-700 border-gray-300',
  MEDIUM: 'bg-blue-100 text-blue-700 border-blue-300',
  HIGH: 'bg-orange-100 text-orange-700 border-orange-300',
  CRITICAL: 'bg-red-100 text-red-700 border-red-300',
}

const priorityIcons = {
  LOW: null,
  MEDIUM: null,
  HIGH: <AlertTriangle className="w-3 h-3" />,
  CRITICAL: <AlertTriangle className="w-3 h-3 animate-pulse" />,
}

export default function ModerationPage() {
  const { data: session } = useSession()
  const { isConnected } = useAdminPusher()
  const [items, setItems] = useState<ModerationItem[]>([])
  const [counts, setCounts] = useState<Counts>({ products: 0, reports: 0, total: 0 })
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [typeFilter, setTypeFilter] = useState<'all' | 'products' | 'reports'>('all')
  const [showFilters, setShowFilters] = useState(false)

  // Action modals
  const [selectedItem, setSelectedItem] = useState<ModerationItem | null>(null)
  const [showProductModal, setShowProductModal] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)
  const [affiliateLink, setAffiliateLink] = useState('')
  const [rejectionReason, setRejectionReason] = useState('')
  const [resolutionNote, setResolutionNote] = useState('')
  const [removeComment, setRemoveComment] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)

  const fetchQueue = useCallback(async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true)
    try {
      const res = await fetch(`/api/admin/moderation?type=${typeFilter}`)
      if (res.ok) {
        const data = await res.json()
        setItems(data.items)
        setCounts(data.counts)
      }
    } catch (error) {
      console.error('Failed to fetch moderation queue:', error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [typeFilter])

  useEffect(() => {
    fetchQueue()
  }, [fetchQueue])

  // Listen for real-time updates
  useAdminEvent('new-product', () => {
    fetchQueue()
  }, [fetchQueue])

  useAdminEvent('new-report', () => {
    fetchQueue()
  }, [fetchQueue])

  useAdminEvent('product-approved', () => {
    fetchQueue()
  }, [fetchQueue])

  useAdminEvent('product-rejected', () => {
    fetchQueue()
  }, [fetchQueue])

  useAdminEvent('report-resolved', () => {
    fetchQueue()
  }, [fetchQueue])

  const handleProductAction = async (action: 'approve' | 'reject') => {
    if (!selectedItem) return
    if (action === 'approve' && !affiliateLink.trim()) {
      alert('Please enter an affiliate link')
      return
    }
    if (action === 'reject' && !rejectionReason.trim()) {
      alert('Please enter a rejection reason')
      return
    }

    setActionLoading(true)
    try {
      const res = await fetch('/api/admin/products/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedItem.id,
          action,
          affiliateLink: action === 'approve' ? affiliateLink.trim() : undefined,
          reason: action === 'reject' ? rejectionReason.trim() : undefined,
        })
      })

      if (res.ok) {
        setShowProductModal(false)
        setSelectedItem(null)
        setAffiliateLink('')
        setRejectionReason('')
        fetchQueue()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to process product')
      }
    } catch (error) {
      console.error('Product action error:', error)
      alert('Failed to process product')
    } finally {
      setActionLoading(false)
    }
  }

  const handleReportAction = async (action: 'resolve' | 'dismiss') => {
    if (!selectedItem) return

    setActionLoading(true)
    try {
      const res = await fetch(`/api/admin/reports/${selectedItem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: action === 'resolve' ? 'RESOLVED' : 'DISMISSED',
          resolutionNote: resolutionNote.trim() || undefined,
          removeContent: action === 'resolve' && removing ? true : undefined,
        })
      })

      if (res.ok) {
        closeReport()
        fetchQueue()
      } else {
        const data = await res.json().catch(() => ({}))
        alert(data.error || 'Failed to update report')
        // Someone else decided it first: close it and show the queue as it is now
        if (res.status === 409) {
          closeReport()
          fetchQueue()
        }
      }
    } catch (error) {
      console.error('Report action error:', error)
      alert('Failed to update report')
    } finally {
      setActionLoading(false)
    }
  }

  const closeProduct = () => {
    setShowProductModal(false)
    setSelectedItem(null)
    setAffiliateLink('')
    setRejectionReason('')
  }

  const closeReport = () => {
    setShowReportModal(false)
    setSelectedItem(null)
    setResolutionNote('')
    setRemoveComment(false)
  }

  // What the open report is about, and what the person who sent it will hear for each decision
  const initiative = selectedItem?.metadata?.initiative as { name: string; slug: string } | null | undefined
  const aboutInitiative = !!selectedItem?.metadata?.contentType?.startsWith('initiative')
  const stillThere = selectedItem?.metadata?.stillThere !== false
  const replies: number = selectedItem?.metadata?.replies ?? 0
  const removing = removeComment && stillThere
  const told = (decision: 'RESOLVED' | 'DISMISSED') =>
    reporterNotice(reportOutcome({ decision, removed: removing && decision === 'RESOLVED', stillThere }), reportedThing(selectedItem?.metadata?.contentType ?? '', initiative?.name)).message

  const openActionModal = (item: ModerationItem) => {
    setSelectedItem(item)
    if (item.type === 'product') {
      setShowProductModal(true)
    } else if (item.type === 'report') {
      setShowReportModal(true)
    }
  }

  const formatDate = (date: string) => {
    const d = new Date(date)
    const now = new Date()
    const diffMs = now.getTime() - d.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffHours < 1) return 'Just now'
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return d.toLocaleDateString()
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'product':
        return <Package className="w-4 h-4" />
      case 'report':
        return <Flag className="w-4 h-4" />
      case 'comment':
        return <MessageSquare className="w-4 h-4" />
      default:
        return null
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'product':
        return 'bg-purple-100 text-purple-700'
      case 'report':
        return 'bg-red-100 text-red-700'
      case 'comment':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-theme-primary animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-theme-primary">Moderation Queue</h1>
          <p className="text-theme-muted mt-1">
            {counts.total} items need review
            {isConnected && (
              <span className="inline-flex items-center ml-2 text-green-600 text-xs">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 animate-pulse" />
                Live
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4 mr-1" />
            Filter
            <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchQueue(true)}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[var(--card-bg)] border-[var(--card-border)]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-theme-muted">Pending Products</p>
                <p className="text-2xl font-bold text-theme-primary">{counts.products}</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[var(--card-bg)] border-[var(--card-border)]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-theme-muted">Open Reports</p>
                <p className="text-2xl font-bold text-theme-primary">{counts.reports}</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Flag className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[var(--card-bg)] border-[var(--card-border)]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-theme-muted">Total Queue</p>
                <p className="text-2xl font-bold text-theme-primary">{counts.total}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter dropdown */}
      {showFilters && (
        <Card className="bg-[var(--card-bg)] border-[var(--card-border)]">
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-theme-muted mr-2">Type:</span>
              {(['all', 'products', 'reports'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    typeFilter === type
                      ? 'bg-theme-primary text-white'
                      : 'bg-[var(--muted)] text-theme-secondary hover:bg-[var(--accent)]'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Queue Items */}
      {items.length === 0 ? (
        <Card className="bg-[var(--card-bg)] border-[var(--card-border)]">
          <CardContent className="p-12 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-theme-primary mb-2">All caught up!</h3>
            <p className="text-theme-muted">No items need moderation right now.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card
              key={`${item.type}-${item.id}`}
              className="bg-[var(--card-bg)] border-[var(--card-border)] hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Image or Icon */}
                  <div className="flex-shrink-0">
                    {item.image ? (
                      <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-[var(--muted)]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${getTypeColor(item.type)}`}>
                        {getTypeIcon(item.type)}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full ${getTypeColor(item.type)}`}>
                            {getTypeIcon(item.type)}
                            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full border ${priorityColors[item.priority]}`}>
                            {priorityIcons[item.priority]}
                            {item.priority}
                          </span>
                          {item.status === 'REVIEWING' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
                              <Eye className="w-3 h-3" />
                              Reviewing
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-theme-primary truncate">{item.title}</h3>
                        <p className="text-sm text-theme-muted line-clamp-2 mt-1">{item.description}</p>
                      </div>
                      <div className="flex-shrink-0 flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openActionModal(item)}
                        >
                          Review
                        </Button>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center gap-4 mt-3 text-xs text-theme-muted">
                      <div className="flex items-center gap-1">
                        {item.author.image ? (
                          <Image
                            src={item.author.image}
                            alt={item.author.name || ''}
                            width={16}
                            height={16}
                            className="rounded-full"
                          />
                        ) : (
                          <User className="w-4 h-4" />
                        )}
                        <span>{item.author.name || item.author.email}</span>
                      </div>
                      <span>{formatDate(item.createdAt)}</span>
                      {item.metadata?.contentType && (
                        <span className="text-theme-muted">
                          Re: {String(item.metadata.contentType).replace('_', ' ')}
                        </span>
                      )}
                      {item.metadata?.price && (
                        <span className="font-medium text-green-600">
                          ${item.metadata.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Product Review Modal */}
      {showProductModal && selectedItem && (
        <Dialog title="Review product" onClose={closeProduct}>
          <div>
            <h4 className="font-semibold text-theme-primary">{selectedItem.title}</h4>
            <p className="text-sm text-theme-muted mt-1 whitespace-pre-line">{selectedItem.description}</p>
          </div>

          {selectedItem.image && (
            <div className="relative w-full h-48 rounded-lg overflow-hidden bg-[var(--muted)]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-contain"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-theme-secondary mb-1">
              Affiliate Link (required for approval)
            </label>
            <input
              type="url"
              value={affiliateLink}
              onChange={(e) => setAffiliateLink(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg text-theme-primary focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-theme-secondary mb-1">
              Rejection Reason (required for rejection)
            </label>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Explain why this product is being rejected..."
              rows={3}
              className="w-full px-3 py-2 bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg text-theme-primary focus:outline-none focus:ring-2 focus:ring-theme-primary resize-none"
            />
          </div>

          <div className={DIALOG_ACTIONS}>
            <Button
              variant="outline"
              onClick={closeProduct}
              disabled={actionLoading}
            >
              Cancel
            </Button>
            <Button
              variant="outline"
              onClick={() => handleProductAction('reject')}
              disabled={actionLoading}
              className="border-red-500 text-red-500 hover:bg-red-50"
            >
              {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4 mr-1" />}
              Reject
            </Button>
            <Button
              onClick={() => handleProductAction('approve')}
              disabled={actionLoading}
            >
              {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-1" />}
              Approve
            </Button>
          </div>
        </Dialog>
      )}

      {/* Report Review Modal */}
      {showReportModal && selectedItem && (
        <Dialog title="Review report" onClose={closeReport}>
          <div>
            <h4 className="font-semibold text-theme-primary">{selectedItem.title}</h4>
            <p className="mt-1 whitespace-pre-line break-words text-sm text-theme-muted">{selectedItem.description}</p>
          </div>

          {initiative && (
            <Link href={`/initiatives/${encodeURIComponent(initiative.slug)}`} target="_blank" className="inline-flex items-center gap-1 text-sm font-medium text-theme-primary hover:underline">
              Open {initiative.name}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}

          {aboutInitiative && (
            <div className="space-y-2 rounded-lg border border-[var(--border)] p-3 text-sm text-[var(--foreground)]">
              {stillThere ? (
                <>
                  <p>
                    Act only on conduct (threats, illegal content, harassment, scams, copyright, spam). Criticism and
                    disagreement are allowed. If the report is only about an opinion, dismiss it.
                  </p>
                  {selectedItem.metadata?.contentType === 'initiative_comment' && (
                    <label className="flex items-start gap-2 font-medium text-theme-primary">
                      <input type="checkbox" className="mt-1" checked={removeComment} onChange={(e) => setRemoveComment(e.target.checked)} />
                      <span>
                        Remove this comment when I resolve
                        {replies > 0 && ` (also removes its ${replies} ${replies === 1 ? 'reply' : 'replies'})`}
                      </span>
                    </label>
                  )}
                </>
              ) : (
                <p>This is already gone, so there is nothing left to remove. Either button closes the report.</p>
              )}
            </div>
          )}

          {selectedItem.metadata?.contentType && !aboutInitiative && (
            <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] p-3">
              <span className="text-sm text-theme-secondary">Reported content:</span>
              <Link
                href={`/admin/${selectedItem.metadata.contentType}s/${selectedItem.metadata.contentId}`}
                className="flex items-center gap-1 text-sm text-theme-primary hover:underline"
              >
                View {selectedItem.metadata.contentType}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          )}

          <div>
            <label htmlFor="report-note" className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              Private note {removing ? '(required to remove a comment)' : '(optional)'}
            </label>
            <textarea
              id="report-note"
              value={resolutionNote}
              onChange={(e) => setResolutionNote(e.target.value)}
              maxLength={REPORT_NOTE_MAX}
              placeholder="Why you decided this. Only moderators see it."
              rows={3}
              className="w-full resize-none rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-theme-primary focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>

          <div className="space-y-1 text-sm text-theme-muted">
            <p className="font-medium text-[var(--foreground)]">The person who reported it will be told:</p>
            {stillThere ? (
              <>
                {!removing && <p><strong>Dismiss:</strong> {told('DISMISSED')}</p>}
                <p><strong>Resolve:</strong> {told('RESOLVED')}</p>
              </>
            ) : (
              <p>{told('RESOLVED')}</p>
            )}
          </div>

          <div className={DIALOG_ACTIONS}>
            <Button variant="outline" onClick={closeReport} disabled={actionLoading}>
              Cancel
            </Button>
            <Button
              variant="outline"
              onClick={() => handleReportAction('dismiss')}
              disabled={actionLoading || removing}
              title={removing ? 'Untick "Remove this comment" to dismiss the report' : undefined}
            >
              {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4 mr-1" />}
              Dismiss
            </Button>
            <Button onClick={() => handleReportAction('resolve')} disabled={actionLoading || (removing && !resolutionNote.trim())}>
              {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-1" />}
              {removing ? 'Remove and resolve' : 'Resolve'}
            </Button>
          </div>
        </Dialog>
      )}
    </div>
  )
}
