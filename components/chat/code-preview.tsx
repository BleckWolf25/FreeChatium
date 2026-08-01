/**
 * @file code-preview.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Inline code block preview card component with live iframe and pop-out controls.
 *
 * @description
 * Renders embedded code blocks with copy-to-clipboard, live iframe preview toggles, pop-out window generation,
 * and artifact side-panel trigger buttons.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { useState } from "react"
import { Play, Code, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

// ---------- INTERFACES
interface CodePreviewProps {
  language: string
  code: string
  onOpenArtifact?: (code: string, language: string) => void
}

// ---------- COMPONENT: CodePreview
export function CodePreview({
  language,
  code,
  onOpenArtifact,
}: CodePreviewProps) {
  const [activeTab, setActiveTab] = useState<"code" | "preview">("code")
  const [copied, setCopied] = useState(false)

  const canPreview = [
    "html",
    "svg",
    "xml",
    "css",
    "javascript",
    "js",
    "jsx",
  ].includes(language.toLowerCase())

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getHtmlDoc = () => {
    const lang = language.toLowerCase()
    if (lang === "svg") {
      return `<!DOCTYPE html><html><body style="margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#0f172a;">${code}</body></html>`
    }

    if (
      code.trim().startsWith("<!DOCTYPE") ||
      code.trim().startsWith("<html")
    ) {
      return code
    }

    let bodyContent = code
    if (lang === "js" || lang === "javascript" || lang === "ts") {
      bodyContent = `<script>${code}</script>`
    } else if (lang === "css") {
      bodyContent = `<style>${code}</style><div className="preview-placeholder"><h1>CSS Preview</h1><p>Styles applied successfully.</p></div>`
    }

    return `<!DOCTYPE html>
              <html>
                <head>
                  <meta charset="utf-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                  <script src="https://cdn.tailwindcss.com"></script>
                  <style>
                    body { font-family: system-ui, -apple-system, sans-serif; padding: 16px; background-color: #090d16; color: #f8fafc; margin: 0; }
                  </style>
                  <script>
                    // Intercept console.log and errors for Artifact Canvas
                    const originalConsoleLog = console.log;
                    console.log = function(...args) {
                      window.parent.postMessage({ type: 'ARTIFACT_LOG', payload: args.map(String).join(' ') }, '*');
                      originalConsoleLog.apply(console, args);
                    };
                    window.onerror = function(message, source, lineno, colno, error) {
                      window.parent.postMessage({ type: 'ARTIFACT_ERROR', payload: message }, '*');
                      return false;
                    };
                  </script>
                </head>
                <body>
                  ${bodyContent}
                </body>
              </html>`
  }

  const handlePopOut = () => {
    const htmlContent = getHtmlDoc()
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const newWindow = window.open(url, "_blank")
    if (newWindow) {
      newWindow.addEventListener("unload", () => URL.revokeObjectURL(url))
    }
  }

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-border/60 bg-zinc-950/80 shadow-md">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between border-b border-border/40 bg-zinc-900/90 px-4 py-2 text-xs text-zinc-300">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold tracking-wider text-emerald-400 uppercase">
            {language}
          </span>
          {canPreview && (
            <div className="ml-2 flex items-center rounded-lg border border-zinc-700 bg-zinc-800 p-0.5">
              <button
                onClick={() => setActiveTab("code")}
                className={`flex items-center gap-1.5 rounded-md px-2 py-1 transition-all ${
                  activeTab === "code"
                    ? "bg-zinc-700 font-medium text-white shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Code className="h-3.5 w-3.5" />
                <span>Code</span>
              </button>
              <button
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1.5 rounded-md px-2 py-1 transition-all ${
                  activeTab === "preview"
                    ? "bg-emerald-600 font-medium text-white shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Live Preview</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          {canPreview && onOpenArtifact && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenArtifact(code, language)}
              className="h-7 px-2 text-[10px] font-semibold tracking-widest text-cyan-400 uppercase hover:bg-zinc-800 hover:text-cyan-300"
            >
              Open in Panel
            </Button>
          )}
          {canPreview && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePopOut}
              className="h-7 px-2 text-[10px] font-semibold tracking-widest text-purple-400 uppercase hover:bg-zinc-800 hover:text-purple-300"
            >
              Pop Out
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-7 px-2 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="mr-1 h-3.5 w-3.5 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="mr-1 h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Code Content vs Live Preview Tab */}
      {activeTab === "code" ? (
        <pre className="max-h-96 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-100">
          <code>{code}</code>
        </pre>
      ) : (
        <div className="relative h-96 w-full bg-slate-950">
          <iframe
            title="Live Code Preview"
            srcDoc={getHtmlDoc()}
            sandbox="allow-scripts allow-modals allow-popups allow-forms"
            className="h-full w-full border-0"
          />
        </div>
      )}
    </div>
  )
}
