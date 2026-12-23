'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import { Table } from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import Highlight from '@tiptap/extension-highlight'
import Typography from '@tiptap/extension-typography'
import CharacterCount from '@tiptap/extension-character-count'
import Color from '@tiptap/extension-color'
import { TextStyle } from '@tiptap/extension-text-style'
import Collaboration from '@tiptap/extension-collaboration'
import CollaborationCursor from '@tiptap/extension-collaboration-cursor'
import { SlashCommands } from './editor/SlashCommands'
import { useCallback, useEffect, useState, useRef } from 'react'
import { collaborationConfig, getDocumentName, getUserAwarenessInfo } from '@/lib/collaboration'
import {
  Bold, Italic, Underline, Strikethrough, Code, Heading1, Heading2, Heading3,
  List, ListOrdered, ListChecks, Quote, Link2, Image as ImageIcon, Table as TableIcon,
  Undo, Redo, Save, Eye, Clock, Users, MessageSquare, Sparkles,
  ChevronDown, Type, Palette, AlignLeft, AlignCenter, AlignRight,
  MoreHorizontal, Wifi, WifiOff
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export type CollaborationStatus = 'off' | 'connecting' | 'live' | 'fallback'

// How long to wait for the live-editing server before falling back to normal saving.
const COLLAB_CONNECT_TIMEOUT_MS = 10000

interface CollaborativeEditorProps {
  documentId?: string
  initialContent?: string
  onSave?: (content: string) => Promise<void>
  onUpdate?: (content: string) => void
  readOnly?: boolean
  autoSave?: boolean
  autoSaveInterval?: number
  showToolbar?: boolean
  showStats?: boolean
  placeholder?: string
  // Collaboration options
  enableCollaboration?: boolean
  collaborationType?: 'document' | 'mindmap'
  /** Reports whether live editing is off, connecting, live, or fell back to normal saving. */
  onCollaborationStatusChange?: (status: CollaborationStatus) => void
  currentUser?: {
    id: string
    name: string | null
    image?: string | null
  } | null
}

export function CollaborativeEditor({
  documentId,
  initialContent = '',
  onSave,
  onUpdate,
  readOnly = false,
  autoSave = true,
  autoSaveInterval = 30000,
  showToolbar = true,
  showStats = true,
  placeholder = 'Start writing your document...',
  enableCollaboration = false,
  collaborationType = 'document',
  currentUser = null,
  onCollaborationStatusChange,
}: CollaborativeEditorProps) {
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected')
  const [activeUsers, setActiveUsers] = useState<any[]>([])
  const [isSynced, setIsSynced] = useState(false)

  const providerRef = useRef<any>(null)
  const ydocRef = useRef<any>(null)
  const [collaborationReady, setCollaborationReady] = useState(false)
  // Set when the live-editing server can't be reached; the editor then loads the
  // saved content and saves normally instead of showing an empty live document.
  const [collabFailed, setCollabFailed] = useState(false)

  // Check if collaboration is available
  // Viewers read the saved content directly; live editing is for people who can edit.
  const canUseCollaboration = !!(enableCollaboration && documentId && currentUser && collaborationConfig.isAvailable && !readOnly && !collabFailed)
  const waitingForCollaboration = canUseCollaboration && !collaborationReady

  // The page passes a new currentUser object on every render; key effects on the
  // user's id and name so the live connection isn't torn down and rebuilt each time.
  const currentUserRef = useRef(currentUser)
  currentUserRef.current = currentUser
  const currentUserId = currentUser?.id
  const currentUserName = currentUser?.name

  useEffect(() => {
    onCollaborationStatusChange?.(
      collabFailed ? 'fallback' : !canUseCollaboration ? 'off' : collaborationReady ? 'live' : 'connecting'
    )
  }, [onCollaborationStatusChange, collabFailed, canUseCollaboration, collaborationReady])

  // Initialize Y.js and PartyKit provider for collaboration
  useEffect(() => {
    if (!canUseCollaboration) {
      setCollaborationReady(false)
      return
    }

    let provider: any = null
    let ydoc: any = null
    let cancelled = false
    const fallBack = (reason: unknown) => {
      if (cancelled) return
      console.warn('Live editing unavailable, falling back to normal saving:', reason)
      setConnectionStatus('error')
      setCollaborationReady(false)
      setCollabFailed(true)
    }
    const connectTimeout = setTimeout(() => fallBack('timed out waiting for sync'), COLLAB_CONNECT_TIMEOUT_MS)

    const initCollaboration = async () => {
      try {
        setConnectionStatus('connecting')

        // Dynamically import Y.js and the collaboration provider
        const { Doc } = await import('yjs')

        // The provider talks to our Cloudflare collaboration server (see cloudflare/worker.ts)
        let YProvider: any
        try {
          const mod = await import('y-partyserver/provider')
          YProvider = mod.default
        } catch (e) {
          fallBack('collaboration provider not installed')
          return
        }

        // Create Y.js document
        ydoc = new Doc()
        ydocRef.current = ydoc

        // Get room name
        const roomName = getDocumentName(collaborationType, documentId!)

        // Create the provider. The server requires a short-lived signed
        // token; `params` is re-evaluated on every (re)connect so a fresh token
        // is fetched each time.
        provider = new YProvider(
          collaborationConfig.host!,
          roomName,
          ydoc,
          {
            party: 'document',
            connect: true,
            params: async () => {
              const res = await fetch(`/api/documents/${documentId}/collab-token`, {
                cache: 'no-store',
              })
              if (!res.ok) {
                fallBack(`collaboration token request failed (${res.status})`)
                throw new Error(`Collaboration token request failed (${res.status})`)
              }
              const data = await res.json()
              return { token: data.token as string }
            },
          }
        )

        providerRef.current = provider

        // Handle connection status
        provider.on('status', ({ status }: { status: string }) => {
          if (status === 'connected') {
            setConnectionStatus('connected')
          } else if (status === 'disconnected') {
            setConnectionStatus('disconnected')
          }
        })

        // Only switch the editor to live mode after the first sync with the
        // server, so it never shows (or saves) an empty document by mistake.
        // y-websocket based providers emit 'sync' with a boolean.
        provider.on('sync', (arg: boolean | { synced: boolean }) => {
          const synced = typeof arg === 'boolean' ? arg : !!arg?.synced
          setIsSynced(synced)
          if (synced && !cancelled) {
            clearTimeout(connectTimeout)
            setCollaborationReady(true)
          }
        })

        // Handle awareness (other users' cursors)
        provider.awareness.on('change', () => {
          const states = Array.from(provider.awareness.getStates().values())
          const otherUsers = states
            .map((state: any) => state.user)
            .filter((user: any) => user && user.id !== currentUserRef.current?.id)
          setActiveUsers(otherUsers)
        })

        // Set current user awareness
        provider.awareness.setLocalStateField('user', getUserAwarenessInfo(currentUserRef.current!).user)

      } catch (error) {
        fallBack(error)
      }
    }

    initCollaboration()

    return () => {
      cancelled = true
      clearTimeout(connectTimeout)
      setCollaborationReady(false)
      if (provider) {
        provider.destroy()
      }
      if (ydoc) {
        ydoc.destroy()
      }
      providerRef.current = null
      ydocRef.current = null
    }
  }, [canUseCollaboration, documentId, currentUserId, collaborationType])

  // Build extensions array
  const extensions = useCallback(() => {
    // Configure StarterKit - disable history when collaboration is enabled
    // Also disable link since we configure it separately with custom options
    const starterKitOptions: any = {
      link: false, // We add Link extension separately with custom config
    }

    if (canUseCollaboration && collaborationReady) {
      starterKitOptions.history = false
    }

    const baseExtensions: any[] = [
      StarterKit.configure(starterKitOptions),
      Placeholder.configure({
        placeholder,
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Link.configure({
        openOnClick: !readOnly,
        linkOnPaste: true,
      }),
      Image.configure({
        inline: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Highlight.configure({
        multicolor: true,
      }),
      Typography,
      CharacterCount,
      Color,
      TextStyle,
      // Slash commands for Notion-style block insertion
      SlashCommands,
    ]

    // Add collaboration extensions only when ready
    if (canUseCollaboration && collaborationReady && ydocRef.current && providerRef.current) {
      baseExtensions.push(
        Collaboration.configure({
          document: ydocRef.current,
        }),
        CollaborationCursor.configure({
          provider: providerRef.current,
          user: currentUserRef.current ? getUserAwarenessInfo(currentUserRef.current).user : undefined,
        })
      )
    }

    return baseExtensions
  }, [canUseCollaboration, collaborationReady, readOnly, placeholder, currentUserId, currentUserName])

  const editor = useEditor({
    extensions: extensions(),
    content: (canUseCollaboration && collaborationReady) ? undefined : initialContent,
    // Locked while connecting so nothing typed is lost when live mode starts.
    editable: !readOnly && !waitingForCollaboration,
    onUpdate: ({ editor }) => {
      setHasUnsavedChanges(true)
      onUpdate?.(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none focus:outline-none min-h-[500px] p-6 prose-headings:text-[var(--foreground)] prose-p:text-[var(--foreground)] prose-strong:text-[var(--foreground)] prose-a:text-[var(--primary)] prose-code:text-[var(--foreground)] prose-pre:bg-[var(--secondary)] prose-blockquote:border-[var(--primary)] prose-blockquote:text-[var(--muted-foreground)] text-[var(--foreground)]',
      },
    },
  }, [extensions, initialContent, readOnly, canUseCollaboration, collaborationReady, waitingForCollaboration])

  // A live document starts empty the first time it is opened. Load the saved
  // content into it once, so existing documents never appear blank.
  useEffect(() => {
    if (!editor || !canUseCollaboration || !collaborationReady || !ydocRef.current) return
    const meta = ydocRef.current.getMap('exodus-meta')
    if (meta.get('seeded')) return
    if (editor.isEmpty && initialContent.trim()) {
      editor.commands.setContent(initialContent)
    }
    meta.set('seeded', true)
  }, [editor, canUseCollaboration, collaborationReady, initialContent])

  // Auto-save functionality
  useEffect(() => {
    if (!autoSave || !onSave || !hasUnsavedChanges || !editor || waitingForCollaboration) return

    const timer = setTimeout(async () => {
      await handleSave()
    }, autoSaveInterval)

    return () => clearTimeout(timer)
  }, [autoSave, hasUnsavedChanges, editor, autoSaveInterval, waitingForCollaboration])

  const handleSave = async () => {
    if (!editor || !onSave) return

    setIsSaving(true)
    try {
      await onSave(editor.getHTML())
      setHasUnsavedChanges(false)
      setLastSaved(new Date())
    } catch (error) {
      console.error('Failed to save document:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const setLink = useCallback(() => {
    if (!editor) return

    const previousUrl = editor.getAttributes('link').href
    const url = window.prompt('URL', previousUrl)

    if (url === null) return

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }, [editor])

  const addImage = useCallback(() => {
    if (!editor) return

    const url = window.prompt('Image URL')

    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }, [editor])

  const addTable = useCallback(() => {
    if (!editor) return

    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
  }, [editor])

  if (!editor) {
    return <div className="flex items-center justify-center h-64">
      <div className="text-sm text-theme-muted">Loading editor...</div>
    </div>
  }

  const wordCount = editor.storage.characterCount.words()
  const charCount = editor.storage.characterCount.characters()

  return (
    <div className="relative w-full">
      {/* Toolbar */}
      {showToolbar && !readOnly && (
        <div className="sticky top-0 z-10 bg-[var(--background)] border-b border-[var(--border)] shadow-sm">
          <div className="flex items-center gap-1 p-2 flex-wrap">
            {/* Text formatting */}
            <div className="flex items-center gap-0.5 border-r pr-2">
              <Button
                size="sm"
                variant={editor.isActive('bold') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleBold().run()}
                title="Bold (Ctrl+B)"
              >
                <Bold className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('italic') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleItalic().run()}
                title="Italic (Ctrl+I)"
              >
                <Italic className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('strike') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleStrike().run()}
                title="Strikethrough"
              >
                <Strikethrough className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('code') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleCode().run()}
                title="Inline Code"
              >
                <Code className="w-4 h-4"/>
              </Button>
            </div>

            {/* Headings */}
            <div className="flex items-center gap-0.5 border-r pr-2">
              <Button
                size="sm"
                variant={editor.isActive('heading', { level: 1 }) ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                title="Heading 1"
              >
                <Heading1 className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('heading', { level: 2 }) ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                title="Heading 2"
              >
                <Heading2 className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('heading', { level: 3 }) ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                title="Heading 3"
              >
                <Heading3 className="w-4 h-4"/>
              </Button>
            </div>

            {/* Lists */}
            <div className="flex items-center gap-0.5 border-r pr-2">
              <Button
                size="sm"
                variant={editor.isActive('bulletList') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                title="Bullet List"
              >
                <List className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('orderedList') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                title="Numbered List"
              >
                <ListOrdered className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('taskList') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleTaskList().run()}
                title="Task List"
              >
                <ListChecks className="w-4 h-4"/>
              </Button>
            </div>

            {/* Blocks */}
            <div className="flex items-center gap-0.5 border-r pr-2">
              <Button
                size="sm"
                variant={editor.isActive('blockquote') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                title="Quote"
              >
                <Quote className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant={editor.isActive('codeBlock') ? 'primary' : 'ghost'}
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                title="Code Block"
              >
                <Code className="w-4 h-4"/>
              </Button>
            </div>

            {/* Insert */}
            <div className="flex items-center gap-0.5 border-r pr-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={setLink}
                title="Insert Link"
              >
                <Link2 className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={addImage}
                title="Insert Image"
              >
                <ImageIcon className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={addTable}
                title="Insert Table"
              >
                <TableIcon className="w-4 h-4"/>
              </Button>
            </div>

            {/* History */}
            <div className="flex items-center gap-0.5 border-r pr-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
                title="Undo (Ctrl+Z)"
              >
                <Undo className="w-4 h-4"/>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().redo()}
                title="Redo (Ctrl+Y)"
              >
                <Redo className="w-4 h-4"/>
              </Button>
            </div>

            {/* Save / Sync Status */}
            <div className="flex items-center gap-2 ml-auto">
              {canUseCollaboration ? (
                // Collaboration mode: show subtle sync status, no save button
                <span className="text-xs text-theme-muted flex items-center gap-1.5">
                  {isSaving ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                      Syncing...
                    </>
                  ) : lastSaved ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      Saved
                    </>
                  ) : null}
                </span>
              ) : (
                // Non-collaboration mode: show save button
                <>
                  {autoSave && lastSaved && (
                    <span className="text-xs text-theme-muted">
                      {hasUnsavedChanges ? 'Saving...' : `Saved ${lastSaved.toLocaleTimeString()}`}
                    </span>
                  )}
                  <Button
                    size="sm"
                    variant={hasUnsavedChanges ? 'primary' : 'ghost'}
                    onClick={handleSave}
                    disabled={isSaving || !hasUnsavedChanges}
                    title="Save (Ctrl+S)"
                  >
                    <Save className="w-4 h-4 mr-1"/>
                    {isSaving ? 'Saving...' : hasUnsavedChanges ? 'Save' : 'Saved'}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Editor content */}
      <div className="relative bg-[var(--background)]">
        {waitingForCollaboration && (
          <p className="px-6 pt-4 text-xs text-theme-muted" role="status">Connecting to live editing…</p>
        )}
        {collabFailed && enableCollaboration && !readOnly && (
          <p className="px-6 pt-4 text-xs text-yellow-600" role="status">
            Live coediting is unavailable right now. Your changes still save normally.
          </p>
        )}
        <EditorContent editor={editor} />
      </div>

      {/* Stats bar */}
      {showStats && (
        <div className="sticky bottom-0 bg-[var(--background)] border-t border-[var(--border)] px-4 py-2">
          <div className="flex items-center justify-between text-xs text-theme-muted">
            <div className="flex items-center gap-4">
              <span>{wordCount} words</span>
              <span>{charCount} characters</span>
              {canUseCollaboration && (
                <>
                  <span className="text-xs">•</span>
                  <div className="flex items-center gap-2">
                    {connectionStatus === 'connected' && (
                      <span className="flex items-center gap-1 text-green-500">
                        <Wifi className="w-3 h-3" />
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        Connected
                        {isSynced && <span className="text-[10px]">(synced)</span>}
                      </span>
                    )}
                    {connectionStatus === 'connecting' && (
                      <span className="flex items-center gap-1 text-yellow-500">
                        <Wifi className="w-3 h-3 animate-pulse" />
                        Connecting...
                      </span>
                    )}
                    {connectionStatus === 'disconnected' && (
                      <span className="flex items-center gap-1 text-theme-muted">
                        <WifiOff className="w-3 h-3" />
                        Offline
                      </span>
                    )}
                    {connectionStatus === 'error' && (
                      <span className="flex items-center gap-1 text-red-500">
                        <WifiOff className="w-3 h-3" />
                        Connection Error
                      </span>
                    )}
                  </div>
                  {activeUsers.length > 0 && (
                    <>
                      <span className="text-xs">•</span>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{activeUsers.length + 1} editing</span>
                        <div className="flex -space-x-2 ml-1">
                          {activeUsers.slice(0, 3).map((user: any, index: number) => (
                            <div
                              key={index}
                              className="w-5 h-5 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] font-bold text-white"
                              style={{ backgroundColor: user.color }}
                              title={user.name}
                            >
                              {user.name?.[0]?.toUpperCase() || '?'}
                            </div>
                          ))}
                          {activeUsers.length > 3 && (
                            <div className="w-5 h-5 rounded-full border-2 border-white dark:border-slate-900 bg-gray-500 flex items-center justify-center text-[10px] font-bold text-white">
                              +{activeUsers.length - 3}
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
            {readOnly && (
              <Badge size="sm" variant="outline">
                <Eye className="w-3 h-3 mr-1"/>
                Read only
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default CollaborativeEditor
