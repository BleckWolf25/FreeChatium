/**
 * @file composer.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Chat input composer component with slash commands, file attachments, and persona mentions.
 *
 * @description
 * Implements interactive prompt entry textareas with auto-growth, slash command completion popups (/image, /clear, etc.),
 * persona mentions (@coding, @security, etc.), drag-and-drop file upload previews, and send/stop execution controls.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import React, { useState } from "react"
import {
  X,
  Image as ImageIcon,
  FileText,
  Paperclip,
  Zap,
  User,
  Sparkles,
  Square,
  ArrowUp,
  HelpCircle,
  Code,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ModelLogo } from "@/components/ui/model-logo"
import { type Attachment } from "@/lib/storage"
import { type ModelInfo, type ModelCategory } from "@/lib/models"
import { PERSONAS, type Persona } from "@/lib/personas"

// ---------- INTERFACES
interface ComposerProps {
  inputPrompt: string
  setInputPrompt: React.Dispatch<React.SetStateAction<string>>
  isGenerating: boolean
  attachments: Attachment[]
  availableModels: ModelInfo[]
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>
  removeAttachment: (id: string) => void
  handleSendPrompt: () => void
  handleStopStream: () => void
  onModelSelect?: (model: ModelInfo) => void
  handleSelectPersona: (id: string) => void
  onClearThread: () => void
  fileInputRef: React.RefObject<HTMLInputElement | null>
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
}

export function Composer({
  inputPrompt,
  setInputPrompt,
  isGenerating,
  attachments,
  availableModels,
  handleFileUpload,
  removeAttachment,
  handleSendPrompt,
  handleStopStream,
  onModelSelect,
  handleSelectPersona,
  onClearThread,
  fileInputRef,
  textareaRef,
}: ComposerProps) {
  // Local state for popovers and menus
  const [showPersonaMenu, setShowPersonaMenu] = useState(false)
  const [showModelMenu, setShowModelMenu] = useState(false)
  const [showSlashMenu, setShowSlashMenu] = useState(false)
  const [slashQuery, setSlashQuery] = useState("")
  const [showMentionMenu, setShowMentionMenu] = useState(false)
  const [mentionQuery, setMentionQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)

  const closeAllMenus = () => {
    setShowSlashMenu(false)
    setShowPersonaMenu(false)
    setShowModelMenu(false)
    setShowMentionMenu(false)
    setSelectedIndex(0)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value
    setInputPrompt(val)
    setSelectedIndex(0)

    const lower = val.toLowerCase().trim()

    if (lower.startsWith("/persona")) {
      const q = lower.replace(/^\/personas?\s*/, "")
      setSlashQuery(q)
      setShowPersonaMenu(true)
      setShowModelMenu(false)
      setShowSlashMenu(false)
      setShowMentionMenu(false)
      return
    } else {
      setShowPersonaMenu(false)
    }

    if (lower.startsWith("/model")) {
      const q = lower.replace(/^\/models?\s*/, "")
      setSlashQuery(q)
      setShowModelMenu(true)
      setShowPersonaMenu(false)
      setShowSlashMenu(false)
      setShowMentionMenu(false)
      return
    } else {
      setShowModelMenu(false)
    }

    if (val.startsWith("/")) {
      setSlashQuery(val.slice(1).toLowerCase())
      setShowSlashMenu(true)
      setShowMentionMenu(false)
      return
    } else {
      setShowSlashMenu(false)
    }

    const cursorPosition = e.target.selectionStart || val.length
    const textBeforeCursor = val.slice(0, cursorPosition)
    const words = textBeforeCursor.split(/\s+/)
    const lastWord = words[words.length - 1] || ""

    if (lastWord.startsWith("@")) {
      setMentionQuery(lastWord.slice(1).toLowerCase())
      setShowMentionMenu(true)
    } else {
      setShowMentionMenu(false)
    }
  }

  const handleSlashSelect = (cmd: string) => {
    closeAllMenus()
    if (cmd === "/image") {
      setInputPrompt("/image ")
    } else if (cmd === "/persona") {
      setInputPrompt("/persona ")
      setShowPersonaMenu(true)
    } else if (cmd === "/model") {
      setInputPrompt("/model ")
      setShowModelMenu(true)
    } else if (cmd === "/system") {
      setInputPrompt("/system ")
    } else if (cmd === "/summarize") {
      setInputPrompt(
        "Please summarize our entire conversation so far into clear, key takeaways."
      )
    } else if (cmd === "/explain") {
      setInputPrompt("Explain in detail with step-by-step examples: ")
    } else if (cmd === "/code") {
      setInputPrompt("Create clean, modular code with live preview for ")
    } else if (cmd === "/clear") {
      onClearThread()
      setInputPrompt("")
    }
  }

  const handleMentionSelect = (
    type: "persona" | "model" | "attachment",
    item: any // eslint-disable-line @typescript-eslint/no-explicit-any
  ) => {
    closeAllMenus()
    const words = inputPrompt.split(/\s+/)
    words.pop()
    const prefix = words.join(" ")

    if (type === "persona") {
      handleSelectPersona(item.id)
      setInputPrompt(prefix ? prefix + " " : "")
    } else if (type === "model") {
      if (onModelSelect) onModelSelect(item)
      setInputPrompt(prefix ? prefix + " " : "")
    } else if (type === "attachment") {
      setInputPrompt((prefix ? prefix + " " : "") + `[File: ${item.name}] `)
    }
  }

  // Computed Arrays for Popups
  // 1. Personas
  const personaCategories = [
    "general",
    "coding",
    "security",
    "data",
    "design",
    "product",
    "writing",
    "learning",
  ]
  const personaLabels: Record<string, string> = {
    general: "⚡ General Assistants",
    coding: "⚙️ Coding & Architecture",
    security: "🛡️ Security & Compliance",
    data: "📊 Data & Databases",
    design: "🎨 Design & Frontend",
    product: "🚀 Product & DevOps",
    writing: "✍️ Writing & Copyediting",
    learning: "🧠 Learning & Reasoning",
  }
  const visiblePersonas: {
    id: string
    persona: Persona
    categoryKey: string
  }[] = []
  if (showPersonaMenu) {
    personaCategories.forEach((catKey) => {
      PERSONAS.filter(
        (p) =>
          p.category === catKey &&
          (p.name.toLowerCase().includes(slashQuery) ||
            p.tagline.toLowerCase().includes(slashQuery) ||
            p.id.includes(slashQuery))
      ).forEach((p) =>
        visiblePersonas.push({ id: p.id, persona: p, categoryKey: catKey })
      )
    })
  }

  // 2. Models
  const modelCategories = ["reasoning", "code", "vision", "fast", "all"]
  const modelLabels: Record<string, string> = {
    reasoning: "🧠 Reasoning & Logic",
    code: "💻 Coding & Development",
    vision: "👁️ Vision & Multimodal",
    fast: "⚡ Fast & Everyday Tasks",
    all: "🌐 Other Models",
  }
  const visibleModels: { id: string; model: ModelInfo; categoryKey: string }[] =
    []
  if (showModelMenu) {
    const matchingModels = availableModels.filter(
      (m) =>
        m.name.toLowerCase().includes(slashQuery) ||
        m.id.toLowerCase().includes(slashQuery)
    )
    const assigned = new Set<string>()
    modelCategories.forEach((catKey) => {
      matchingModels.forEach((m) => {
        if (
          !assigned.has(m.id) &&
          m.category.includes(catKey as ModelCategory)
        ) {
          visibleModels.push({ id: m.id, model: m, categoryKey: catKey })
          assigned.add(m.id)
        }
      })
    })
  }

  // 3. Slash Commands
  const slashCmdsDef = [
    {
      id: "/image",
      name: "/image <prompt>",
      desc: "Generate AI image artwork",
      icon: ImageIcon,
      color: "text-emerald-400",
    },
    {
      id: "/persona",
      name: "/persona",
      desc: "Switch AI Persona / System Prompt",
      icon: User,
      color: "text-purple-400",
    },
    {
      id: "/model",
      name: "/model",
      desc: "Quick switch active AI model",
      icon: Zap,
      color: "text-amber-400",
    },
    {
      id: "/system",
      name: "/system <prompt>",
      desc: "Set custom system prompt override",
      icon: Sparkles,
      color: "text-cyan-400",
    },
    {
      id: "/summarize",
      name: "/summarize",
      desc: "Summarize conversation thread",
      icon: FileText,
      color: "text-blue-400",
    },
    {
      id: "/explain",
      name: "/explain <concept>",
      desc: "Detailed step-by-step breakdown",
      icon: HelpCircle,
      color: "text-rose-400",
    },
    {
      id: "/code",
      name: "/code <lang>",
      desc: "Generate UI / clean code block",
      icon: Code,
      color: "text-indigo-400",
    },
    {
      id: "/clear",
      name: "/clear",
      desc: "Clear conversation thread history",
      icon: Square,
      color: "text-red-400",
    },
  ]
  const visibleSlashCmds = showSlashMenu
    ? slashCmdsDef.filter(
        (c) =>
          c.id.includes(slashQuery) || c.desc.toLowerCase().includes(slashQuery)
      )
    : []

  const activeCount = showPersonaMenu
    ? visiblePersonas.length
    : showModelMenu
      ? visibleModels.length
      : showSlashMenu
        ? visibleSlashCmds.length
        : 0

  return (
    <div className="w-full">
      {/* Attachment pills */}
      {attachments.length > 0 && (
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 overflow-x-auto px-4 pb-2">
          {attachments.map((att) => (
            <div
              key={att.id}
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] shadow-xs"
            >
              {att.type === "image" ? (
                <ImageIcon className="h-3 w-3 text-emerald-500" />
              ) : (
                <FileText className="h-3 w-3 text-cyan-500" />
              )}
              <span className="max-w-25 truncate font-medium">{att.name}</span>
              <button
                onClick={() => removeAttachment(att.id)}
                className="text-muted-foreground hover:text-red-400"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Dedicated /persona Popover */}
      {showPersonaMenu && (
        <div className="absolute bottom-full z-50 mb-2 max-h-80 w-84 divide-y divide-border/30 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-2xl">
          <div className="flex items-center justify-between px-2 pt-1 pb-1 text-[11px] font-semibold tracking-wider text-purple-400 uppercase">
            <span className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" /> AI Personas ({PERSONAS.length})
            </span>
          </div>

          {personaCategories.map((catKey) => {
            const catItems = visiblePersonas.filter(
              (vp) => vp.categoryKey === catKey
            )
            if (catItems.length === 0) return null
            return (
              <div key={catKey} className="py-1">
                <p className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-muted-foreground/80 uppercase">
                  {personaLabels[catKey] || catKey}
                </p>
                {catItems.map((vp) => {
                  const globalIndex = visiblePersonas.indexOf(vp)
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => {
                        handleSelectPersona(vp.id)
                        setInputPrompt("")
                        closeAllMenus()
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-foreground transition-colors ${
                        selectedIndex === globalIndex
                          ? "border border-purple-500/40 bg-purple-500/20 text-purple-700 dark:text-purple-200"
                          : "hover:bg-muted"
                      }`}
                    >
                      <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${vp.persona.color}`}
                      >
                        <Sparkles className="h-3 w-3" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">
                          {vp.persona.name}
                        </div>
                        <div
                          className={`truncate text-[10px] ${selectedIndex === globalIndex ? "text-purple-700/70 dark:text-purple-200/70" : "text-muted-foreground"}`}
                        >
                          {vp.persona.tagline.replace(
                            /\{\{([^}]+)\}\}/g,
                            "[$1]"
                          )}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      )}

      {/* Dedicated /model Popover */}
      {showModelMenu && (
        <div className="absolute bottom-full z-50 mb-2 max-h-80 w-80 divide-y divide-border/30 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-2xl">
          <p className="flex items-center gap-1 px-2 py-1 text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
            <Zap className="h-3 w-3" /> Select AI Model
          </p>

          {modelCategories.map((catKey) => {
            const catItems = visibleModels.filter(
              (vm) => vm.categoryKey === catKey
            )
            if (catItems.length === 0) return null
            return (
              <div key={catKey} className="py-1">
                <p className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-muted-foreground/80 uppercase">
                  {modelLabels[catKey] || catKey}
                </p>
                {catItems.map((vm) => {
                  const globalIndex = visibleModels.indexOf(vm)
                  return (
                    <button
                      key={vm.id}
                      type="button"
                      onClick={() => {
                        if (onModelSelect) onModelSelect(vm.model)
                        setInputPrompt("")
                        closeAllMenus()
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-foreground transition-colors ${
                        selectedIndex === globalIndex
                          ? "border border-emerald-500/40 bg-emerald-500/20 text-emerald-700 dark:text-emerald-200"
                          : "hover:bg-muted"
                      }`}
                    >
                      <ModelLogo modelId={vm.id} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">
                          {vm.model.name}
                        </div>
                        <div
                          className={`truncate text-[10px] ${selectedIndex === globalIndex ? "text-emerald-700/70 dark:text-emerald-200/70" : "text-muted-foreground"}`}
                        >
                          {vm.model.provider}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      )}

      {/* Slash Commands Menu */}
      {showSlashMenu && (
        <div className="absolute bottom-full z-50 mb-2 max-h-64 w-72 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-2xl">
          <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground/70 uppercase">
            Slash Commands
          </p>
          {visibleSlashCmds.map((cmd, idx) => {
            const Icon = cmd.icon
            return (
              <button
                key={cmd.id}
                type="button"
                onClick={() => handleSlashSelect(cmd.id)}
                className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-foreground transition-colors ${
                  selectedIndex === idx
                    ? "bg-muted font-medium ring-1 ring-emerald-500/40"
                    : "hover:bg-muted"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${cmd.color}`} />
                <div className="min-w-0 text-left">
                  <div className="truncate font-semibold">{cmd.name}</div>
                  <div
                    className={`truncate text-[10px] ${selectedIndex === idx ? "text-emerald-700/70 dark:text-emerald-500/70" : "text-muted-foreground"}`}
                  >
                    {cmd.desc}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* @ Mentions Menu */}
      {showMentionMenu && (
        <div className="absolute bottom-full z-50 mb-2 max-h-72 w-80 divide-y divide-border/40 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-2xl">
          {/* Personas */}
          {PERSONAS.filter(
            (p) =>
              p.name.toLowerCase().includes(mentionQuery) ||
              p.tagline.toLowerCase().includes(mentionQuery) ||
              p.id.includes(mentionQuery)
          ).length > 0 && (
            <div className="pb-1">
              <p className="flex items-center gap-1 px-2 py-1 text-[10px] font-semibold tracking-wider text-purple-400 uppercase">
                <User className="h-3 w-3" /> AI Personas
              </p>
              {PERSONAS.filter(
                (p) =>
                  p.name.toLowerCase().includes(mentionQuery) ||
                  p.tagline.toLowerCase().includes(mentionQuery) ||
                  p.id.includes(mentionQuery)
              ).map((persona) => (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => handleMentionSelect("persona", persona)}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-foreground transition-colors hover:bg-muted"
                >
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${persona.color}`}
                  >
                    <Sparkles className="h-3 w-3" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{persona.name}</div>
                    <div className="truncate text-[10px] text-muted-foreground">
                      {persona.tagline}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Models */}
          {availableModels.filter(
            (m) =>
              m.name.toLowerCase().includes(mentionQuery) ||
              m.id.toLowerCase().includes(mentionQuery)
          ).length > 0 && (
            <div className="py-1">
              <p className="flex items-center gap-1 px-2 py-1 text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
                <Zap className="h-3 w-3" /> AI Models
              </p>
              {availableModels
                .filter(
                  (m) =>
                    m.name.toLowerCase().includes(mentionQuery) ||
                    m.id.toLowerCase().includes(mentionQuery)
                )
                .slice(0, 5)
                .map((model) => (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => handleMentionSelect("model", model)}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-foreground transition-colors hover:bg-muted"
                  >
                    <ModelLogo modelId={model.id} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">{model.name}</div>
                      <div className="truncate text-[10px] text-muted-foreground">
                        {model.provider}
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          )}

          {/* Files */}
          {attachments.filter((f) =>
            f.name.toLowerCase().includes(mentionQuery)
          ).length > 0 && (
            <div className="pt-1">
              <p className="flex items-center gap-1 px-2 py-1 text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
                <FileText className="h-3 w-3" /> Uploaded Files
              </p>
              {attachments
                .filter((f) => f.name.toLowerCase().includes(mentionQuery))
                .map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => handleMentionSelect("attachment", file)}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-foreground transition-colors hover:bg-muted"
                  >
                    <Paperclip className="h-3.5 w-3.5 text-cyan-400" />
                    <span className="truncate">{file.name}</span>
                  </button>
                ))}
            </div>
          )}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSendPrompt()
        }}
        className="relative flex items-end gap-2 rounded-xl border border-border bg-card p-2 shadow-sm transition-all focus-within:border-emerald-500/50 focus-within:ring-2 focus-within:ring-emerald-500/10"
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          multiple
          className="hidden"
          accept="image/*,.txt,.md,.csv,.json,.pdf,.ts,.js,.tsx,.py"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground hover:text-foreground"
          title="Attach file"
        >
          <Paperclip className="h-4 w-4" />
        </Button>

        <textarea
          ref={textareaRef}
          placeholder="Message FreeChatium..."
          value={inputPrompt}
          onChange={handleInputChange}
          onKeyDown={(e) => {
            if (activeCount > 0) {
              if (e.key === "ArrowDown") {
                e.preventDefault()
                setSelectedIndex((prev) => (prev + 1) % activeCount)
                return
              }
              if (e.key === "ArrowUp") {
                e.preventDefault()
                setSelectedIndex(
                  (prev) => (prev - 1 + activeCount) % activeCount
                )
                return
              }
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                if (showPersonaMenu) {
                  const item = visiblePersonas[selectedIndex]
                  if (item) {
                    handleSelectPersona(item.id)
                    setInputPrompt("")
                    closeAllMenus()
                  }
                } else if (showModelMenu) {
                  const item = visibleModels[selectedIndex]
                  if (item) {
                    if (onModelSelect) onModelSelect(item.model)
                    setInputPrompt("")
                    closeAllMenus()
                  }
                } else if (showSlashMenu) {
                  const cmd = visibleSlashCmds[selectedIndex]
                  if (cmd) handleSlashSelect(cmd.id)
                }
                return
              }
              if (e.key === "Escape") {
                e.preventDefault()
                closeAllMenus()
                return
              }
            }

            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSendPrompt()
            }
          }}
          disabled={isGenerating}
          rows={1}
          className="max-h-40 min-h-9 flex-1 resize-none bg-transparent py-2 text-sm leading-snug text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
        />

        {isGenerating ? (
          <Button
            type="button"
            variant="destructive"
            size="icon"
            onClick={handleStopStream}
            className="h-8 w-8 shrink-0 rounded-lg"
          >
            <Square className="h-3.5 w-3.5 fill-current" />
          </Button>
        ) : (
          <Button
            type="submit"
            disabled={!inputPrompt.trim() && attachments.length === 0}
            size="icon"
            className="h-8 w-8 shrink-0 rounded-lg bg-emerald-500 text-white shadow-sm shadow-emerald-500/25 hover:bg-emerald-400 disabled:opacity-40 disabled:shadow-none"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        )}
      </form>
    </div>
  )
}
