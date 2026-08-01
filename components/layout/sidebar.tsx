/**
 * @file sidebar.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Navigation sidebar component for thread management and conversation history.
 *
 * @description
 * Renders thread history lists, search filtering, pinning, inline title editing, batch selection and deletion,
 * export functionality, and mobile drawer toggles.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { useState, useMemo } from "react"
import {
  Plus,
  MessageSquare,
  Trash2,
  Search,
  PanelLeftClose,
  Hash,
  ListChecks,
  CheckSquare,
  Square,
  MoreHorizontal,
  Pin,
  Edit2,
  Download,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { type Thread } from "@/lib/storage"

// ---------- INTERFACES
interface SidebarProps {
  threads: Thread[]
  activeThreadId: string | null
  onSelectThread: (id: string) => void
  onNewThread: () => void
  onDeleteThread: (id: string) => void
  onBulkDeleteThreads?: (ids: string[]) => void
  onUpdateThread?: (thread: Thread) => void
  isOpen: boolean
  onToggleOpen: () => void
}

// ---------- COMPONENT: Sidebar
export function Sidebar({
  threads,
  activeThreadId,
  onSelectThread,
  onNewThread,
  onDeleteThread,
  onBulkDeleteThreads,
  onUpdateThread,
  isOpen,
  onToggleOpen,
}: SidebarProps) {
  const [search, setSearch] = useState("")
  const [editingThreadId, setEditingThreadId] = useState<string | null>(null)
  const [editTitleText, setEditTitleText] = useState("")
  const [isSelectMode, setIsSelectMode] = useState(false)
  const [selectedThreadIds, setSelectedThreadIds] = useState<Set<string>>(
    new Set()
  )
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null)

  const filteredThreads = threads.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.messages.some((m) =>
        m.content.toLowerCase().includes(search.toLowerCase())
      )
  )

  // Group threads by date
  const { pinnedThreads, todayThreads, yesterdayThreads, olderThreads } =
    useMemo(() => {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const todayMs = today.getTime()
      const yesterdayMs = todayMs - 86400000

      return {
        pinnedThreads: filteredThreads.filter((t) => t.isPinned),
        todayThreads: filteredThreads.filter(
          (t) => !t.isPinned && t.updatedAt >= todayMs
        ),
        yesterdayThreads: filteredThreads.filter(
          (t) =>
            !t.isPinned && t.updatedAt >= yesterdayMs && t.updatedAt < todayMs
        ),
        olderThreads: filteredThreads.filter(
          (t) => !t.isPinned && t.updatedAt < yesterdayMs
        ),
      }
    }, [filteredThreads])

  const handleStartRename = (e: React.MouseEvent, thread: Thread) => {
    e.stopPropagation()
    setEditingThreadId(thread.id)
    setEditTitleText(thread.title)
  }

  const handleSaveRename = (thread: Thread) => {
    if (editTitleText.trim() && onUpdateThread) {
      onUpdateThread({
        ...thread,
        title: editTitleText.trim(),
        customTitle: true,
        updatedAt: Date.now(),
      })
    }
    setEditingThreadId(null)
  }

  const handleExportThread = (e: React.MouseEvent, thread: Thread) => {
    e.stopPropagation()
    let mdContent = `# ${thread.title}\n\n`
    mdContent += `*Exported from FreeChatium AI Workspace on ${new Date(thread.createdAt).toLocaleString()}*\n\n---\n\n`

    thread.messages.forEach((m) => {
      const sender = m.role === "user" ? "User" : "FreeChatium AI"
      mdContent += `### **${sender}** (${new Date(m.timestamp).toLocaleTimeString()})\n\n${m.content}\n\n`
    })

    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${thread.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}-export.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleToggleSelectThread = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    setSelectedThreadIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleSelectAll = () => {
    if (selectedThreadIds.size === filteredThreads.length) {
      setSelectedThreadIds(new Set())
    } else {
      setSelectedThreadIds(new Set(filteredThreads.map((t) => t.id)))
    }
  }

  const handleConfirmBulkDelete = () => {
    if (selectedThreadIds.size === 0) return
    if (onBulkDeleteThreads) {
      onBulkDeleteThreads(Array.from(selectedThreadIds))
    } else {
      selectedThreadIds.forEach((id) => onDeleteThread(id))
    }
    setSelectedThreadIds(new Set())
    setIsSelectMode(false)
  }

  const renderGroup = (label: string, groupThreads: Thread[]) => {
    if (groupThreads.length === 0) return null
    return (
      <div className="space-y-0.5">
        <p className="px-3 pt-4 pb-1.5 text-[10px] font-semibold tracking-widest text-muted-foreground/70 uppercase">
          {label}
        </p>
        {groupThreads.map((thread) => {
          const isActive = thread.id === activeThreadId
          const isEditing = editingThreadId === thread.id
          const isSelected = selectedThreadIds.has(thread.id)

          if (isEditing) {
            return (
              <div
                key={thread.id}
                className="flex items-center gap-1 px-2 py-1"
              >
                <input
                  type="text"
                  value={editTitleText}
                  onChange={(e) => setEditTitleText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveRename(thread)
                    if (e.key === "Escape") setEditingThreadId(null)
                  }}
                  autoFocus
                  className="w-full rounded-md border border-emerald-500/50 bg-muted px-2 py-1 text-xs text-foreground focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleSaveRename(thread)}
                  className="p-1 text-emerald-400 hover:text-emerald-300"
                >
                  ✓
                </button>
              </div>
            )
          }

          return (
            <div
              key={thread.id}
              onClick={() => {
                if (isSelectMode) {
                  handleToggleSelectThread(thread.id)
                } else {
                  onSelectThread(thread.id)
                }
              }}
              className={`group relative flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-all duration-150 ${
                isSelected
                  ? "border border-emerald-500/30 bg-emerald-500/20 font-medium text-foreground"
                  : isActive
                    ? "bg-emerald-500/15 font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              {isSelectMode ? (
                <button
                  type="button"
                  onClick={(e) => handleToggleSelectThread(thread.id, e)}
                  className="shrink-0 text-emerald-400"
                >
                  {isSelected ? (
                    <CheckSquare className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Square className="h-4 w-4 text-muted-foreground/40 hover:text-emerald-400" />
                  )}
                </button>
              ) : (
                <Hash
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? "text-emerald-400" : "text-muted-foreground/50"
                  }`}
                />
              )}

              <span className="flex-1 truncate pr-12">
                {thread.title || "Untitled"}
              </span>

              {!isSelectMode && (
                <div className="absolute right-2 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setMenuOpenId(menuOpenId === thread.id ? null : thread.id)
                    }}
                    className="rounded p-1 text-muted-foreground/70 hover:text-emerald-400"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>

                  {menuOpenId === thread.id && (
                    <div
                      className="absolute top-full right-0 z-50 mt-1 w-36 overflow-hidden rounded-md border border-border bg-popover shadow-md"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {onUpdateThread && (
                        <button
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs hover:bg-muted"
                          onClick={() => {
                            setMenuOpenId(null)
                            onUpdateThread({
                              ...thread,
                              isPinned: !thread.isPinned,
                              updatedAt: Date.now(),
                            })
                          }}
                        >
                          <Pin className="h-3 w-3" />
                          {thread.isPinned ? "Unpin" : "Pin"}
                        </button>
                      )}
                      {onUpdateThread && (
                        <button
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs hover:bg-muted"
                          onClick={(e) => {
                            setMenuOpenId(null)
                            handleStartRename(e, thread)
                          }}
                        >
                          <Edit2 className="h-3 w-3" />
                          Rename
                        </button>
                      )}
                      <button
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs hover:bg-muted"
                        onClick={(e) => {
                          setMenuOpenId(null)
                          handleExportThread(e, thread)
                        }}
                      >
                        <Download className="h-3 w-3" />
                        Export
                      </button>
                      <button
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-red-500 hover:bg-red-500/10"
                        onClick={() => {
                          setMenuOpenId(null)
                          onDeleteThread(thread.id)
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onToggleOpen}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-border bg-sidebar-background transition-all duration-200 ease-in-out md:static ${
          isOpen
            ? "w-70 translate-x-0 border-r opacity-100"
            : "pointer-events-none w-0 -translate-x-full overflow-hidden border-r-0 opacity-0"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-2 p-3 pb-2">
          <Button
            onClick={onNewThread}
            size="sm"
            className="flex-1 gap-2 rounded-lg bg-emerald-500 font-semibold text-white shadow-sm shadow-emerald-500/25 transition-all duration-200 hover:bg-emerald-400 hover:shadow-md hover:shadow-emerald-500/30"
          >
            <Plus className="h-4 w-4" />
            <span>New Chat</span>
          </Button>

          <Button
            variant={isSelectMode ? "secondary" : "ghost"}
            size="icon"
            onClick={() => {
              setIsSelectMode(!isSelectMode)
              setSelectedThreadIds(new Set())
            }}
            className={`h-8 w-8 shrink-0 rounded-lg ${isSelectMode ? "bg-emerald-500/20 text-emerald-400" : ""}`}
            title={isSelectMode ? "Cancel Bulk Select" : "Bulk Select Threads"}
          >
            <ListChecks className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleOpen}
            className="h-8 w-8 shrink-0 rounded-lg md:hidden"
          >
            <PanelLeftClose className="h-4 w-4" />
          </Button>
        </div>

        {/* Bulk Action Bar when select mode is active */}
        {isSelectMode && (
          <div className="mx-3 mb-2 flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-xs">
            <button
              type="button"
              onClick={handleSelectAll}
              className="flex items-center gap-1.5 font-medium text-emerald-400 hover:underline"
            >
              {selectedThreadIds.size === filteredThreads.length ? (
                <CheckSquare className="h-3.5 w-3.5" />
              ) : (
                <Square className="h-3.5 w-3.5" />
              )}
              <span>
                {selectedThreadIds.size === filteredThreads.length
                  ? "Deselect All"
                  : "Select All"}
              </span>
            </button>

            <div className="flex items-center gap-1">
              <Button
                variant="destructive"
                size="sm"
                disabled={selectedThreadIds.size === 0}
                onClick={handleConfirmBulkDelete}
                className="h-6 px-2 text-[11px]"
              >
                <Trash2 className="mr-1 h-3 w-3" />
                Delete ({selectedThreadIds.size})
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setIsSelectMode(false)
                  setSelectedThreadIds(new Set())
                }}
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        )}

        {/* Search */}
        <div className="px-3 pb-1">
          <div className="relative">
            <Search className="absolute top-2 left-2.5 h-3.5 w-3.5 text-muted-foreground/60" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-muted/40 py-1.5 pr-3 pl-8 text-xs text-foreground transition-colors placeholder:text-muted-foreground/50 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25 focus:outline-none"
            />
          </div>
        </div>

        {/* Thread List */}
        <div className="flex-1 overflow-y-auto px-2 pb-3">
          {filteredThreads.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
              <MessageSquare className="h-8 w-8 text-muted-foreground/30" />
              <p className="text-xs text-muted-foreground/60">
                No conversations yet
              </p>
            </div>
          ) : (
            <>
              {renderGroup("Pinned", pinnedThreads)}
              {renderGroup("Today", todayThreads)}
              {renderGroup("Yesterday", yesterdayThreads)}
              {renderGroup("Previous", olderThreads)}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border px-3 py-2.5">
          <div className="flex items-center justify-center gap-1.5 text-[10px] font-medium text-muted-foreground/60">
            <img
              src="/FreeChatium.png"
              alt="FreeChatium"
              className="h-3.5 w-3.5 object-contain"
            />
            <span>FreeChatium v0.1</span>
          </div>
        </div>
      </aside>
    </>
  )
}
