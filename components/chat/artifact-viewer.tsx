/**
 * @file artifact-viewer.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Side-panel artifact preview component with sandboxed iframe and console log inspector.
 *
 * @description
 * Renders HTML/CSS/JS artifacts inside an isolated sandboxed iframe, intercepts console logs and errors,
 * provides code vs preview tabs, and supports live canvas refreshes.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { useState, useEffect } from "react"
import { X, Code, Play, RefreshCw, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"

// ---------- INTERFACES
interface ArtifactViewerProps {
  code: string
  language: string
  onClose: () => void
}

// ---------- COMPONENT: ArtifactViewer
export function ArtifactViewer({
  code,
  language,
  onClose,
}: ArtifactViewerProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview")
  const [consoleLogs, setConsoleLogs] = useState<
    { type: "log" | "error"; message: string }[]
  >([])
  const [showConsole, setShowConsole] = useState(false)
  const [key, setKey] = useState(0) // for forcing iframe refresh

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === "ARTIFACT_LOG") {
        setConsoleLogs((prev) => [
          ...prev,
          { type: "log", message: e.data.payload },
        ])
      } else if (e.data?.type === "ARTIFACT_ERROR") {
        setConsoleLogs((prev) => [
          ...prev,
          { type: "error", message: e.data.payload },
        ])
        setShowConsole(true)
      }
    }
    window.addEventListener("message", handleMessage)
    return () => window.removeEventListener("message", handleMessage)
  }, [])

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
    const originalLog = console.log;
    console.log = function(...args) {
      window.parent.postMessage({ type: 'ARTIFACT_LOG', payload: args.map(String).join(' ') }, '*');
      originalLog.apply(console, args);
    };
    window.onerror = function(msg, url, line, col, error) {
      window.parent.postMessage({ type: 'ARTIFACT_ERROR', payload: msg + ' (Line ' + line + ')' }, '*');
      return false;
    };
  </script>
</head>
<body>
  ${bodyContent}
</body>
</html>`
  }

  const handleRefresh = () => {
    setConsoleLogs([])
    setKey((prev) => prev + 1)
  }

  return (
    <div className="flex h-full flex-col border-l border-zinc-800 bg-zinc-950 text-zinc-100">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-lg border border-zinc-700 bg-zinc-800 p-0.5">
            <button
              onClick={() => setActiveTab("preview")}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs transition-all ${
                activeTab === "preview"
                  ? "bg-emerald-600 font-medium text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Preview</span>
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs transition-all ${
                activeTab === "code"
                  ? "bg-zinc-700 font-medium text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Code className="h-3.5 w-3.5" />
              <span>Code</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            className="h-8 w-8 rounded-lg text-zinc-400 hover:text-zinc-200"
            title="Refresh Preview"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8 rounded-lg text-zinc-400 hover:text-zinc-200"
            title="Close Side Panel"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative flex-1 overflow-hidden bg-slate-950">
        {activeTab === "preview" ? (
          <iframe
            key={key}
            title="Artifact Canvas Preview"
            srcDoc={getHtmlDoc()}
            sandbox="allow-scripts allow-modals allow-popups allow-forms"
            className="h-full w-full border-0"
          />
        ) : (
          <div className="h-full overflow-auto bg-zinc-950 p-6">
            <pre className="font-mono text-sm leading-relaxed text-zinc-300">
              <code>{code}</code>
            </pre>
          </div>
        )}

        {/* Console Overlay */}
        {activeTab === "preview" && (
          <div className="absolute right-4 bottom-4 z-10 w-80">
            {showConsole ? (
              <div className="flex max-h-64 flex-col rounded-lg border border-zinc-800 bg-zinc-900/95 shadow-2xl backdrop-blur-sm">
                <div className="flex shrink-0 items-center justify-between border-b border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Console</span>
                    {consoleLogs.length > 0 && (
                      <span className="rounded-full bg-zinc-800 px-1.5 py-0.5 text-[10px]">
                        {consoleLogs.length}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setConsoleLogs([])}
                      className="text-[10px] tracking-wider text-zinc-500 uppercase hover:text-zinc-300"
                    >
                      Clear
                    </button>
                    <button
                      onClick={() => setShowConsole(false)}
                      className="ml-2 text-zinc-500 hover:text-zinc-300"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 font-mono text-[11px] leading-relaxed">
                  {consoleLogs.length === 0 ? (
                    <div className="py-2 text-center text-zinc-600">
                      No logs
                    </div>
                  ) : (
                    consoleLogs.map((log, i) => (
                      <div
                        key={i}
                        className={`mb-1 rounded px-2 py-1 wrap-break-word ${
                          log.type === "error"
                            ? "border border-red-500/20 bg-red-500/10 text-red-400"
                            : "text-zinc-300"
                        }`}
                      >
                        {log.message}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="flex justify-end">
                <Button
                  onClick={() => setShowConsole(true)}
                  className={`h-8 gap-2 rounded-full border shadow-lg ${
                    consoleLogs.some((l) => l.type === "error")
                      ? "border-red-500/50 bg-red-500/20 text-red-200 hover:bg-red-500/30"
                      : "border-zinc-700 bg-zinc-800/80 text-zinc-300 backdrop-blur-sm hover:bg-zinc-700"
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span className="text-xs font-semibold">
                    Console{" "}
                    {consoleLogs.length > 0 && `(${consoleLogs.length})`}
                  </span>
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
