/**
 * @file persona-config-modal.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Modal dialog component for customizing template variables in persona system prompts.
 *
 * @description
 * Extracts template placeholders (`{{VARIABLE}}`) from persona prompt templates and provides a form dialog
 * for users to configure custom parameters before activating a persona.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import React, { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { X, Sparkles, Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { type Persona } from "@/lib/personas"

// ---------- INTERFACES
interface PersonaConfigModalProps {
  persona: Persona
  initialVariables?: Record<string, string>
  onSave: (variables: Record<string, string>) => void
  onCancel: () => void
}

// ---------- HELPER FUNCTION: extractPersonaVariables
export function extractPersonaVariables(prompt: string): string[] {
  const regex = /\{\{([^}]+)\}\}/g
  const matches = new Set<string>()
  let match
  while ((match = regex.exec(prompt)) !== null) {
    if (match[1]) matches.add(match[1])
  }
  return Array.from(matches)
}

export function PersonaConfigModal({
  persona,
  initialVariables = {},
  onSave,
  onCancel,
}: PersonaConfigModalProps) {
  const [mounted, setMounted] = useState(false)
  const [variableKeys] = useState<string[]>(() =>
    extractPersonaVariables(persona.systemPrompt)
  )
  const [variables, setVariables] = useState<Record<string, string>>(() => {
    const keys = extractPersonaVariables(persona.systemPrompt)
    const initial: Record<string, string> = {}
    keys.forEach((key) => {
      initial[key] = (initialVariables && initialVariables[key]) || ""
    })
    return initial
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(variables)
  }

  return createPortal(
    <div
      onClick={onCancel}
      className="fixed inset-0 z-9999 flex animate-in items-center justify-center bg-black/80 p-4 backdrop-blur-md duration-200 fade-in-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-md animate-in flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-black/50 duration-200 fade-in-0 zoom-in-95"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border bg-card px-4 py-3">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg border ${persona.color}`}
            >
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Configure Persona</h2>
              <p className="text-[11px] text-muted-foreground">
                {persona.name}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onCancel}
            className="h-7 w-7 rounded-lg hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            <div className="rounded-xl border border-border bg-muted/20 p-3 text-xs text-muted-foreground">
              This persona requires additional configuration. Please fill in the
              variables below to customize its behavior.
            </div>

            <div className="space-y-4">
              {variableKeys.map((key) => (
                <div key={key} className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Settings2 className="h-3.5 w-3.5 text-emerald-400" />
                    {key.replace(/_/g, " ")}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={`Enter ${key.toLowerCase().replace(/_/g, " ")}...`}
                    value={variables[key] || ""}
                    onChange={(e) =>
                      setVariables((prev) => ({
                        ...prev,
                        [key]: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-foreground/50 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="shrink-0 border-t border-border bg-muted/10 p-4">
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={onCancel}
                className="text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-emerald-500 text-xs text-white shadow-sm hover:bg-emerald-600"
              >
                Save & Apply
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
