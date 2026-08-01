/**
 * @file message-list.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Message bubble list component rendering user queries, assistant responses, and attachments.
 *
 * @description
 * Displays chat history bubbles, copy/edit/speak text action bars, multi-branch navigation controls (< 1/3 >),
 * file attachment cards, and Puter text-to-speech audio playback.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import React from "react"
import {
  Sparkles,
  Copy,
  PenTool,
  Square,
  Volume2,
  Image as ImageIcon,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { ModelLogo } from "@/components/ui/model-logo"
import { ImageCard } from "./image-card"
import { MarkdownRenderer } from "./markdown-renderer"
import { type Message, type Thread, type UserSettings } from "@/lib/storage"
import { type ModelInfo } from "@/lib/models"
import { EmptyState } from "./empty-state"

// ---------- INTERFACES
function BranchSelector({
  siblings,
  currentId,
  onNavigate,
  onSelect,
}: {
  siblings: Message[]
  currentId: string
  onNavigate: (dir: -1 | 1) => void
  onSelect: (id: string) => void
}) {
  const currIdx = siblings.findIndex((m) => m.id === currentId)

  return (
    <div className="relative mr-1 flex items-center gap-1 border-r border-border/50 px-1 font-mono text-[10px] text-muted-foreground">
      <Button
        variant="ghost"
        size="icon"
        className="h-5 w-5 rounded p-0 text-muted-foreground hover:text-foreground disabled:opacity-30"
        disabled={currIdx <= 0}
        onClick={() => onNavigate(-1)}
      >
        <ChevronLeft className="h-3 w-3" />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <span className="cursor-pointer px-1 select-none hover:text-foreground">
            {currIdx + 1} / {siblings.length}
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="max-h-80 w-64 overflow-y-auto"
        >
          {siblings.map((sibling, i) => {
            const isSelected = i === currIdx
            return (
              <DropdownMenuItem
                key={sibling.id}
                onSelect={() => onSelect(sibling.id)}
                className="flex items-start gap-2 p-2"
              >
                <div
                  className={`min-h-6 w-1 shrink-0 rounded-full ${isSelected ? "bg-blue-500" : "bg-muted-foreground/30"}`}
                />
                <div className="flex w-full flex-col gap-1 overflow-hidden">
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      Branch {i + 1}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(sibling.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p className="line-clamp-2 truncate text-xs wrap-break-word whitespace-normal text-muted-foreground">
                    {sibling.content}
                  </p>
                </div>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
      <Button
        variant="ghost"
        size="icon"
        className="h-5 w-5 rounded p-0 text-muted-foreground hover:text-foreground disabled:opacity-30"
        disabled={currIdx >= siblings.length - 1}
        onClick={() => onNavigate(1)}
      >
        <ChevronRight className="h-3 w-3" />
      </Button>
    </div>
  )
}

interface MessageListProps {
  messages: Message[]
  currentThread: Thread | null
  settings: UserSettings
  selectedModel: ModelInfo
  isGenerating: boolean
  inputPrompt: string // for determining the loading text
  messagesEndRef: React.RefObject<HTMLDivElement | null>
  setUserHasScrolledUp: (val: boolean) => void
  handleBranchNavigate: (messageId: string, direction: -1 | 1) => void
  handleBranchSelect: (siblingId: string) => void
  handleCopyMessage: (content: string) => void
  editingMessageId: string | null
  setEditingMessageId: (id: string | null) => void
  editContent: string
  setEditContent: (content: string) => void
  handleEditSubmit: (id: string, content: string) => void
  handleTTS: (id: string, content: string) => void
  speakingId: string | null
  setActiveArtifact: (
    artifact: { code: string; language: string } | null
  ) => void
  setInputPrompt: (prompt: string) => void
  onUploadClick: () => void
}

export function MessageList({
  messages,
  currentThread,
  settings,
  selectedModel,
  isGenerating,
  inputPrompt,
  messagesEndRef,
  setUserHasScrolledUp,
  handleBranchNavigate,
  handleBranchSelect,
  handleCopyMessage,
  editingMessageId,
  setEditingMessageId,
  editContent,
  setEditContent,
  handleEditSubmit,
  handleTTS,
  speakingId,
  setActiveArtifact,
  setInputPrompt,
  onUploadClick,
}: MessageListProps) {
  const lastMessageId = messages[messages.length - 1]?.id

  return (
    <div
      className="flex-1 overflow-y-auto"
      onScroll={(e) => {
        const target = e.target as HTMLDivElement
        const isAtBottom =
          target.scrollHeight - target.scrollTop - target.clientHeight < 10
        setUserHasScrolledUp(!isAtBottom)
      }}
    >
      <div className="mx-auto max-w-3xl space-y-1 px-4 py-6 md:px-6">
        {messages.length === 0 ? (
          <EmptyState
            setInputPrompt={setInputPrompt}
            onUploadClick={onUploadClick}
          />
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`flex gap-3 py-4`}>
              {/* Avatar */}
              <div className="shrink-0 pt-0.5">
                {message.role === "assistant" ? (
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 bg-muted">
                    <ModelLogo
                      modelId={message.modelId || selectedModel.id}
                      size="sm"
                    />
                  </div>
                ) : settings.avatarUrl ? (
                  <img
                    src={settings.avatarUrl}
                    alt="User Avatar"
                    className="h-7 w-7 rounded-lg border border-emerald-500/30 object-cover"
                  />
                ) : (
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/20 text-xs font-bold text-emerald-400">
                    {(settings.userName || "Y").charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="group relative min-w-0 flex-1">
                {/* Role label & Actions */}
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <p className="text-xs font-semibold text-foreground">
                      {message.role === "assistant"
                        ? "FreeChatium"
                        : settings.userName || "You"}
                    </p>

                    {(() => {
                      const siblings = (currentThread?.messages || []).filter(
                        (m) => m.parentId === message.parentId
                      )
                      return (
                        <BranchSelector
                          siblings={siblings}
                          currentId={message.id}
                          onNavigate={(dir) =>
                            handleBranchNavigate(message.id, dir)
                          }
                          onSelect={handleBranchSelect}
                        />
                      )
                    })()}
                  </div>

                  {/* Hover Toolbar */}
                  <div className="flex items-center gap-1 rounded-md border border-border bg-background/80 p-0.5 opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 rounded text-muted-foreground hover:text-foreground"
                          onClick={() => handleCopyMessage(message.content)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Copy Raw Text</TooltipContent>
                    </Tooltip>

                    {message.role === "user" && !isGenerating && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 rounded text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              setEditingMessageId(message.id)
                              setEditContent(message.content || "")
                            }}
                          >
                            <PenTool className="h-3 w-3" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Edit Message</TooltipContent>
                      </Tooltip>
                    )}

                    {message.role === "assistant" && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 rounded text-muted-foreground hover:text-foreground"
                            onClick={() =>
                              handleTTS(message.id, message.content)
                            }
                          >
                            {speakingId === message.id ? (
                              <Square className="h-3 w-3 fill-current text-red-500" />
                            ) : (
                              <Volume2 className="h-3 w-3" />
                            )}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          {speakingId === message.id
                            ? "Stop Reading"
                            : "Read Aloud"}
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                </div>

                {/* Attachments */}
                {message.attachments && message.attachments.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {message.attachments.map((att) => (
                      <span
                        key={att.id}
                        className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                      >
                        {att.type === "image" ? (
                          <ImageIcon className="h-3 w-3" />
                        ) : (
                          <FileText className="h-3 w-3" />
                        )}
                        {att.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Body */}
                <div className="w-full text-sm text-foreground">
                  {editingMessageId === message.id ? (
                    <div className="mt-1 flex flex-col gap-2">
                      <textarea
                        className="min-h-25 w-full rounded-md border border-border bg-background p-2 text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault()
                            handleEditSubmit(message.id, editContent)
                          } else if (e.key === "Escape") {
                            setEditingMessageId(null)
                          }
                        }}
                      />
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingMessageId(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          className="bg-emerald-500 text-white hover:bg-emerald-600"
                          onClick={() =>
                            handleEditSubmit(message.id, editContent)
                          }
                        >
                          Save & Submit
                        </Button>
                      </div>
                    </div>
                  ) : message.content ? (
                    <MarkdownRenderer
                      content={message.content}
                      onOpenArtifact={(c, l) =>
                        setActiveArtifact({ code: c, language: l })
                      }
                    />
                  ) : null}

                  {/* Streaming Loader / "Cooking up..." status */}
                  {isGenerating &&
                    message.id === lastMessageId &&
                    message.role === "assistant" && (
                      <div className="mt-2 flex items-center gap-2 text-xs font-medium text-emerald-400">
                        <div className="flex h-5 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5">
                          <Sparkles className="h-3 w-3 animate-spin text-emerald-400" />
                          <span>
                            {(() => {
                              const promptLower = inputPrompt.toLowerCase()
                              if (
                                promptLower.includes("code") ||
                                promptLower.includes("html") ||
                                promptLower.includes("widget") ||
                                promptLower.includes("app")
                              ) {
                                return "⚙️ Architecting code solution..."
                              } else if (
                                promptLower.includes("image") ||
                                promptLower.includes("draw") ||
                                promptLower.includes("art")
                              ) {
                                return "🎨 Generating AI artwork..."
                              } else if (
                                promptLower.includes("math") ||
                                promptLower.includes("calculate") ||
                                promptLower.includes("explain")
                              ) {
                                return "🧠 Reasoning & breaking down logic..."
                              } else if (
                                promptLower.includes("translate") ||
                                promptLower.includes("write")
                              ) {
                                return "✍️ Writing & translating content..."
                              }
                              return "✨ Cooking up response..."
                            })()}
                          </span>
                        </div>
                      </div>
                    )}
                </div>

                {/* Image */}
                {message.imageUrl && (
                  <ImageCard
                    imageUrl={message.imageUrl}
                    prompt={message.content || ""}
                  />
                )}

                {/* Model badge */}
                {message.role === "assistant" && message.modelId && (
                  <p className="mt-2 text-[10px] text-muted-foreground/60">
                    {message.modelId}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}
