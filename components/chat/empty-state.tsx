/**
 * @file empty-state.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Welcome placeholder component for fresh conversation workspace states.
 *
 * @description
 * Displays brand logo graphics, suggested prompt starter cards (code generation, image creation, data analysis),
 * and quick file upload triggers.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import {
  Sparkles,
  Image as ImageIcon,
  Zap,
  Bot,
  FileText,
  ArrowRight,
} from "lucide-react"

// ---------- INTERFACES
interface EmptyStateProps {
  setInputPrompt: (prompt: string) => void
  onUploadClick: () => void
}

// ---------- COMPONENT: EmptyState
export function EmptyState({ setInputPrompt, onUploadClick }: EmptyStateProps) {
  return (
    <div className="flex min-h-[65vh] animate-in flex-col items-center justify-center px-4 text-center duration-500 zoom-in-95 fade-in slide-in-from-bottom-4">
      <div className="relative mb-8">
        {/* Glow effect behind the logo */}
        <div className="absolute -inset-4 animate-pulse rounded-full bg-emerald-500/20 blur-2xl transition-all duration-1000" />

        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-400 to-teal-600 shadow-xl ring-1 shadow-emerald-500/20 ring-white/10 transition-transform duration-300 hover:scale-105">
          <Sparkles className="h-7 w-7 text-white" />
        </div>
      </div>

      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        How can I help you today?
      </h1>
      <p className="mt-3 max-w-112.5 text-sm leading-relaxed text-balance text-muted-foreground sm:text-base">
        Chat with 100+ AI models, generate images, analyze documents, and run
        live code all in one workspace.
      </p>

      {/* Starter Suggestions */}
      <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          onClick={() =>
            setInputPrompt(
              "/image a cyberpunk futuristic hacker workspace, 8k render"
            )
          }
          className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:bg-emerald-500/5 hover:shadow-lg hover:shadow-emerald-500/5"
        >
          <div className="flex w-full items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-500/20">
              <ImageIcon className="h-4 w-4" />
            </div>
            <ArrowRight className="h-4 w-4 -translate-x-2 text-emerald-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
          <span className="mt-4 text-sm font-semibold text-foreground">
            Generate Image
          </span>
          <span className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
            Create stunning AI artwork directly with the /image command
          </span>
        </button>

        <button
          onClick={() =>
            setInputPrompt(
              "Create an interactive HTML/CSS dashboard widget with live preview tab."
            )
          }
          className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/30 hover:bg-cyan-500/5 hover:shadow-lg hover:shadow-cyan-500/5"
        >
          <div className="flex w-full items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20">
              <Zap className="h-4 w-4" />
            </div>
            <ArrowRight className="h-4 w-4 -translate-x-2 text-cyan-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
          <span className="mt-4 text-sm font-semibold text-foreground">
            Live Code
          </span>
          <span className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
            Generate functional UI with sandboxed iframe preview
          </span>
        </button>

        <button
          onClick={() =>
            setInputPrompt("Explain how transformers work in deep learning")
          }
          className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500/30 hover:bg-purple-500/5 hover:shadow-lg hover:shadow-purple-500/5"
        >
          <div className="flex w-full items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-purple-500/20">
              <Bot className="h-4 w-4" />
            </div>
            <ArrowRight className="h-4 w-4 -translate-x-2 text-purple-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
          <span className="mt-4 text-sm font-semibold text-foreground">
            Learn
          </span>
          <span className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
            Ask any question across our 100+ top-tier models
          </span>
        </button>

        <button
          onClick={onUploadClick}
          className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/30 hover:bg-amber-500/5 hover:shadow-lg hover:shadow-amber-500/5"
        >
          <div className="flex w-full items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-amber-500/20">
              <FileText className="h-4 w-4" />
            </div>
            <ArrowRight className="h-4 w-4 -translate-x-2 text-amber-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
          <span className="mt-4 text-sm font-semibold text-foreground">
            Analyze File
          </span>
          <span className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
            Upload CSVs, JSON, or text documents for deep analysis
          </span>
        </button>
      </div>
    </div>
  )
}
