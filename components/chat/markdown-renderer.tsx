/**
 * @file markdown-renderer.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Markdown content renderer component supporting GFM, KaTeX math, thinking accordions, and code blocks.
 *
 * @description
 * Parses assistant message Markdown syntax, renders KaTeX math expressions ($...$), collapsable deep-thinking accordions,
 * syntax-highlighted code blocks, and suppresses harmless KaTeX font warning noise.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { useState } from "react"
import { ChevronDown, ChevronRight, Brain } from "lucide-react"
import { CodePreview } from "./code-preview"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import "katex/dist/katex.min.css"

// ---------- SUPPRESS KATEX FONT WARNING NOISE
if (typeof console !== "undefined") {
  const originalWarn = console.warn
  console.warn = (...args) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("No character metrics for")
    ) {
      return
    }
    originalWarn.apply(console, args)
  }
}

// ---------- INTERFACES
interface MarkdownRendererProps {
  content: string
  onOpenArtifact?: (code: string, language: string) => void
}

// ---------- COMPONENT: ThinkingAccordion
function ThinkingAccordion({ text }: { text: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="my-2 overflow-hidden rounded-xl border border-purple-500/30 bg-purple-950/20 text-xs transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-3 py-2 text-purple-300 transition-colors hover:bg-purple-500/10"
      >
        <div className="flex items-center gap-2 font-medium">
          <Brain className="h-3.5 w-3.5 animate-pulse text-purple-400" />
          <span>Thought Process</span>
          <span className="font-mono text-[10px] text-purple-400/60">
            ({text.length} chars)
          </span>
        </div>
        {isOpen ? (
          <ChevronDown className="h-3.5 w-3.5" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-purple-500/20 bg-black/40 p-3 font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-purple-200/80">
          {text.trim()}
        </div>
      )}
    </div>
  )
}

// ---------- COMPONENT: MarkdownRenderer
export function MarkdownRenderer({
  content,
  onOpenArtifact,
}: MarkdownRendererProps) {
  if (!content) return null

  // 1. Separate <think>...</think> blocks first to preserve the custom reasoning accordion
  const thinkRegex = /<think>([\s\S]*?)(?:<\/think>|$)/g
  const blocks: Array<{ type: "think" | "markdown"; text: string }> = []

  let lastIndex = 0
  let thinkMatch: RegExpExecArray | null

  while ((thinkMatch = thinkRegex.exec(content)) !== null) {
    if (thinkMatch.index > lastIndex) {
      blocks.push({
        type: "markdown",
        text: content.slice(lastIndex, thinkMatch.index),
      })
    }
    blocks.push({ type: "think", text: thinkMatch[1] || "" })
    lastIndex = thinkMatch.index + thinkMatch[0].length
  }

  if (lastIndex < content.length) {
    blocks.push({ type: "markdown", text: content.slice(lastIndex) })
  }

  return (
    <div className="space-y-3 text-sm leading-relaxed text-foreground">
      {blocks.map((block, idx) => {
        if (block.type === "think") {
          return <ThinkingAccordion key={idx} text={block.text} />
        }

        // Render standard markdown via robust AST parser
        const processedText = block.text
          .replace(/\\\[/g, "$$")
          .replace(/\\\]/g, "$$")
          .replace(/\\\(/g, "$")
          .replace(/\\\)/g, "$")
          // Fix horizontal rules not parsing without blank lines
          .replace(/^(---| \*\*\*)$/gm, "\n---\n")
          // Fix callouts
          .replace(
            /^> \s*\[!(NOTE|WARNING|TIP|IMPORTANT|CAUTION)\]/gim,
            (_match, p1) => {
              return `> **${p1.charAt(0).toUpperCase() + p1.slice(1).toLowerCase()}:**`
            }
          )

        return (
          <div
            key={idx}
            className="prose prose-sm dark:prose-invert max-w-none space-y-4"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm, remarkMath]}
              rehypePlugins={[[rehypeKatex, { strict: "ignore" }]]}
              components={{
                // Custom Link handling
                a({ node: _node, className: _className, children, ...props }) {
                  return (
                    <a
                      className="font-medium text-emerald-400 underline decoration-emerald-400/30 underline-offset-4 transition-colors hover:decoration-emerald-400/80"
                      target="_blank"
                      rel="noopener noreferrer"
                      {...props}
                    >
                      {children}
                    </a>
                  )
                },
                // Code Block handling
                code({ node: _node, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "")
                  const isInline = !match && !String(children).includes("\n")

                  if (!isInline) {
                    return (
                      <div className="my-3">
                        <CodePreview
                          language={match ? match[1]! : "text"}
                          code={String(children).replace(/\n$/, "")}
                          onOpenArtifact={onOpenArtifact}
                        />
                      </div>
                    )
                  }

                  return (
                    <code
                      className="rounded border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-[11px] text-emerald-400"
                      {...props}
                    >
                      {children}
                    </code>
                  )
                },
                // Override paragraph spacing if needed
                p({ children }) {
                  return (
                    <p className="leading-relaxed whitespace-pre-wrap">
                      {children}
                    </p>
                  )
                },
                // Styled lists
                ul({ children }) {
                  return (
                    <ul className="my-2.5 list-disc space-y-1 pl-6">
                      {children}
                    </ul>
                  )
                },
                ol({ children }) {
                  return (
                    <ol className="my-2.5 list-decimal space-y-1 pl-6">
                      {children}
                    </ol>
                  )
                },
                // Styled tables
                table({ children }) {
                  return (
                    <div className="my-3 overflow-x-auto rounded-lg border border-border bg-card">
                      <table className="w-full text-left text-xs">
                        {children}
                      </table>
                    </div>
                  )
                },
                thead({ children }) {
                  return (
                    <thead className="border-b border-border bg-muted/50 font-semibold text-foreground">
                      {children}
                    </thead>
                  )
                },
                tbody({ children }) {
                  return (
                    <tbody className="divide-y divide-border/50 text-muted-foreground">
                      {children}
                    </tbody>
                  )
                },
                tr({ children }) {
                  return (
                    <tr className="transition-colors hover:bg-muted/30">
                      {children}
                    </tr>
                  )
                },
                th({ children }) {
                  return <th className="px-3 py-2">{children}</th>
                },
                td({ children }) {
                  return (
                    <td className="px-3 py-2 font-mono text-[11px] text-foreground">
                      {children}
                    </td>
                  )
                },
              }}
            >
              {processedText}
            </ReactMarkdown>
          </div>
        )
      })}
    </div>
  )
}
