/**
 * @file chat-header.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Sub-header bar component for active persona selection, model status, and conversation tree tools.
 *
 * @description
 * Renders active persona dropdown menus, model info badges, estimated context token counters,
 * branch tree visualizer modals, and system prompt preview dialogs.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { User, Sparkles, Gauge, GitBranch } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ModelLogo } from "@/components/ui/model-logo"
import { PERSONAS, type Persona } from "@/lib/personas"
import { type ModelInfo } from "@/lib/models"
import { type UserSettings, type Thread } from "@/lib/storage"
import { BranchTreeVisualizer } from "./branch-tree-visualizer"

// ---------- INTERFACES
interface ChatHeaderProps {
  activePersona: Persona | undefined
  handleSelectPersona: (id: string) => void
  selectedModel: ModelInfo
  onModelSelect?: (model: ModelInfo) => void
  showSystemPromptModal: boolean
  setShowSystemPromptModal: (show: boolean) => void
  settings: UserSettings
  estimatedTokens: number
  maxContextTokens: number
  contextPercentage: number
  currentThread: Thread | null
  handleBranchSelect: (id: string) => void
  availableModels: ModelInfo[]
}

export function ChatHeader({
  activePersona,
  handleSelectPersona,
  selectedModel,
  onModelSelect,
  showSystemPromptModal,
  setShowSystemPromptModal,
  settings,
  estimatedTokens,
  maxContextTokens,
  contextPercentage,
  currentThread,
  handleBranchSelect,
  availableModels,
}: ChatHeaderProps) {
  return (
    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px]">
      {/* Left: Persona Badge & System Prompt Indicator */}
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 font-medium transition-colors hover:bg-muted ${activePersona ? activePersona.color : "border-border/60 bg-muted/30 text-muted-foreground"}`}
            >
              <User className="h-3 w-3" />
              <span>
                Persona: {activePersona ? activePersona.name : "Default"}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="max-h-80 w-64 overflow-y-auto"
          >
            <div className="px-2 py-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Select Persona
            </div>
            {PERSONAS.map((p) => (
              <DropdownMenuItem
                key={p.id}
                onSelect={() => handleSelectPersona(p.id)}
                className="flex cursor-pointer items-center gap-2"
              >
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${p.color}`}
                >
                  <Sparkles className="h-3 w-3" />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{p.name}</span>
                  <span className="truncate text-[10px] text-muted-foreground">
                    {p.tagline}
                  </span>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-muted/30 px-2 py-0.5 font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              <ModelLogo modelId={selectedModel.id} size="sm" />
              <span className="max-w-30 truncate">{selectedModel.name}</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="max-h-80 w-72 overflow-y-auto"
          >
            <div className="px-2 py-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Select Model
            </div>
            {availableModels.map((m) => (
              <DropdownMenuItem
                key={m.id}
                onSelect={() => onModelSelect?.(m)}
                className="flex cursor-pointer items-center gap-2"
              >
                <ModelLogo modelId={m.id} size="sm" />
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{m.name}</span>
                  <span className="truncate text-[10px] text-muted-foreground">
                    {m.provider}
                  </span>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Dialog
          open={showSystemPromptModal}
          onOpenChange={setShowSystemPromptModal}
        >
          <DialogTrigger asChild>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-muted/30 px-2 py-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              title="View Active System Instructions"
            >
              <Sparkles className="h-3 w-3 text-cyan-400" />
              <span>System Prompt</span>
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                Active System Instructions
              </DialogTitle>
              <DialogDescription>
                The current system prompt guiding the AI&apos;s behavior.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-60 overflow-y-auto rounded-lg border border-border/40 bg-muted/40 p-3 font-mono text-xs text-muted-foreground">
              {activePersona && activePersona.id !== "default"
                ? activePersona.systemPrompt
                : settings.systemPrompt}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Right: Branch Tree & Token Usage */}
      <div className="flex items-center gap-2 text-muted-foreground">
        {currentThread && currentThread.messages.length > 0 && (
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-muted/30 px-2 py-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                title="View Branch Tree"
              >
                <GitBranch className="h-3 w-3 text-blue-400" />
                <span>Tree</span>
              </button>
            </DialogTrigger>
            <DialogContent className="flex max-h-[80vh] flex-col sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-blue-400" />
                  Branch Tree
                </DialogTitle>
                <DialogDescription>
                  Explore different conversation branches.
                </DialogDescription>
              </DialogHeader>
              <div className="min-h-0 flex-1 overflow-y-auto pr-2">
                <BranchTreeVisualizer
                  messages={currentThread.messages}
                  currentMessageId={currentThread.currentMessageId}
                  onSelect={handleBranchSelect}
                />
              </div>
            </DialogContent>
          </Dialog>
        )}

        <div
          className="flex items-center gap-1"
          title={`Estimated tokens: ~${estimatedTokens} / ${maxContextTokens}`}
        >
          <Gauge className="h-3 w-3 text-emerald-400" />
          <span className="font-mono text-[10px]">
            ~
            {estimatedTokens >= 1000
              ? `${(estimatedTokens / 1000).toFixed(1)}k`
              : estimatedTokens}{" "}
            /{" "}
            {maxContextTokens >= 1000
              ? `${(maxContextTokens / 1000).toFixed(0)}k`
              : maxContextTokens}{" "}
            ({contextPercentage}%)
          </span>
        </div>
        <div className="h-1.5 w-12 overflow-hidden rounded-full border border-border/40 bg-muted">
          <div
            className={`h-full transition-all duration-300 ${
              contextPercentage > 85
                ? "bg-red-500"
                : contextPercentage > 60
                  ? "bg-amber-500"
                  : "bg-emerald-500"
            }`}
            style={{ width: `${Math.max(contextPercentage, 4)}%` }}
          />
        </div>
      </div>
    </div>
  )
}
