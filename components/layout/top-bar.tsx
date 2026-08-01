/**
 * @file top-bar.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Top navigation bar component for provider selection, model catalog picker, and settings modal.
 *
 * @description
 * Manages provider switching (Puter/OpenRouter), model selector dropdowns with category filtering,
 * Puter authentication controls, dark/light theme toggle, and settings configuration dialog.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import {
  Sparkles,
  Zap,
  Key,
  SlidersHorizontal,
  UserCheck,
  LogIn,
  LogOut,
  Moon,
  Sun,
  ChevronDown,
  Search,
  Check,
  Brain,
  Eye,
  Code,
  Flame,
  Image as ImageIcon,
  ShieldCheck,
  X,
  Cpu,
  Unlock,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { usePuter } from "@/components/providers/puter-provider"
import {
  PUTER_MODELS,
  OPENROUTER_MODELS,
  loadDynamicPuterModels,
  loadDynamicOpenRouterModels,
  type ModelCategory,
  type ModelInfo,
  type ProviderType,
} from "@/lib/models"
import { type UserSettings } from "@/lib/storage"
import { ModelLogo } from "@/components/ui/model-logo"

// ---------- INTERFACES
interface TopBarProps {
  currentProvider: ProviderType
  onProviderChange: (provider: ProviderType) => void
  selectedModel: ModelInfo
  onModelSelect: (model: ModelInfo) => void
  settings: UserSettings
  onSaveSettings: (settings: UserSettings) => void
  onToggleSidebar: () => void
}

// ---------- COMPONENT: TopBar
export function TopBar({
  currentProvider,
  onProviderChange,
  selectedModel,
  onModelSelect,
  settings,
  onSaveSettings,
  onToggleSidebar,
}: TopBarProps) {
  const { theme, setTheme } = useTheme()
  const { user, signIn, signOut } = usePuter()

  const [mounted, setMounted] = useState(false)
  const [isModelModalOpen, setIsModelModalOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [modelSearch, setModelSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<ModelCategory>("all")
  const [puterModels, setPuterModels] = useState<ModelInfo[]>(PUTER_MODELS)
  const [openRouterModels, setOpenRouterModels] =
    useState<ModelInfo[]>(OPENROUTER_MODELS)

  useEffect(() => {
    setMounted(true)
    // Dynamically fetch all 500+ Puter AI models
    loadDynamicPuterModels().then((models) => {
      if (models && models.length > 0) {
        setPuterModels(models)
      }
    })
    // Dynamically fetch OpenRouter models
    loadDynamicOpenRouterModels().then((models) => {
      if (models && models.length > 0) {
        setOpenRouterModels(models)
      }
    })
  }, [])

  const [localApiKey, setLocalApiKey] = useState(settings.openRouterApiKey)
  const [localSystemPrompt, setLocalSystemPrompt] = useState(
    settings.systemPrompt
  )
  const [localTemp, setLocalTemp] = useState(settings.temperature)
  const [localAvatarUrl, setLocalAvatarUrl] = useState(settings.avatarUrl || "")
  const [localUserName, setLocalUserName] = useState(settings.userName || "You")

  const currentModelsList = (
    currentProvider === "puter" ? puterModels : openRouterModels
  ).filter((m) => m.provider === currentProvider)

  const filteredModels = currentModelsList.filter((m) => {
    const matchesCategory =
      selectedCategory === "all" || m.category.includes(selectedCategory)

    const matchesSearch =
      m.name.toLowerCase().includes(modelSearch.toLowerCase()) ||
      m.description.toLowerCase().includes(modelSearch.toLowerCase()) ||
      m.id.toLowerCase().includes(modelSearch.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const handleSaveSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSaveSettings({
      ...settings,
      openRouterApiKey: localApiKey.trim(),
      systemPrompt: localSystemPrompt.trim(),
      temperature: localTemp,
      avatarUrl: localAvatarUrl,
      userName: localUserName.trim() || "You",
    })
    setIsSettingsOpen(false)
  }

  const categoryFilters = [
    { id: "all" as ModelCategory, label: "All", icon: Sparkles },
    { id: "reasoning" as ModelCategory, label: "Reasoning", icon: Brain },
    { id: "vision" as ModelCategory, label: "Vision", icon: Eye },
    { id: "code" as ModelCategory, label: "Code", icon: Code },
    { id: "fast" as ModelCategory, label: "Fast", icon: Flame },
    { id: "image_gen" as ModelCategory, label: "Image", icon: ImageIcon },
    { id: "agentic" as ModelCategory, label: "Agents", icon: Cpu },
    { id: "open_weights" as ModelCategory, label: "Open", icon: Unlock },
    { id: "long_context" as ModelCategory, label: "100k+ Ctx", icon: FileText },
    { id: "free" as ModelCategory, label: "Free", icon: ShieldCheck },
  ]

  return (
    <header className="flex h-12 w-full shrink-0 items-center justify-between border-b border-border bg-background px-3 md:px-4">
      {/* Left: Sidebar Toggle + Brand + Provider Toggle */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Brand mark with FreeChatium.png logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-0.5">
            <img
              src="/FreeChatium.png"
              alt="FreeChatium"
              className="h-6 w-6 object-contain"
            />
          </div>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline-block">
            FreeChatium
          </span>
        </div>

        {/* Provider Toggle Pill */}
        <div className="hidden items-center rounded-lg bg-muted p-0.5 sm:flex">
          <button
            onClick={() => onProviderChange("puter")}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-all duration-150 ${
              currentProvider === "puter"
                ? "bg-background text-emerald-500 shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            <span>Puter</span>
          </button>
          <button
            onClick={() => onProviderChange("openrouter")}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-all duration-150 ${
              currentProvider === "openrouter"
                ? "bg-background text-cyan-500 shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Zap className="h-3 w-3" />
            <span>OpenRouter</span>
          </button>
        </div>
      </div>

      {/* Right: Model Picker + Actions */}
      <div className="flex items-center gap-1.5">
        {/* Model Picker Button with Smart Model Logo */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsModelModalOpen(true)}
          className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-medium text-foreground hover:bg-muted"
        >
          <ModelLogo modelId={selectedModel.id} size="sm" />
          <span className="max-w-40 truncate">{selectedModel.name}</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </Button>

        {/* Settings */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsSettingsOpen(true)}
          className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
          title="Settings"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </Button>

        {/* Puter Auth */}
        {currentProvider === "puter" && (
          <>
            {user ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={signOut}
                className="h-8 gap-1.5 rounded-lg px-2 text-[11px] text-muted-foreground hover:text-red-400"
              >
                <UserCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span className="hidden sm:inline">
                  {user.username || "User"}
                </span>
                <LogOut className="h-3 w-3" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={signIn}
                className="h-8 gap-1.5 rounded-lg px-2 text-[11px] text-emerald-500 hover:bg-emerald-500/10"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Login</span>
              </Button>
            )}
          </>
        )}

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* ====== Model Picker Modal ====== */}
      {mounted &&
        isModelModalOpen &&
        createPortal(
          <div
            onClick={() => setIsModelModalOpen(false)}
            className="fixed inset-0 z-9999 flex animate-in items-center justify-center bg-black/80 p-4 backdrop-blur-md duration-200 fade-in-0"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[80vh] w-full max-w-xl animate-in flex-col overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-2xl shadow-black/50 duration-200 fade-in-0 zoom-in-95"
            >
              {/* Modal Header */}
              <div className="flex shrink-0 items-center justify-between border-b border-border bg-card px-4 py-3">
                <div>
                  <h2 className="text-sm font-semibold">Select Model</h2>
                  <p className="text-[11px] text-muted-foreground">
                    {currentProvider === "puter"
                      ? "Puter.js Zero-Key Engine"
                      : "OpenRouter API"}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsModelModalOpen(false)}
                  className="h-7 w-7 rounded-lg"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Search + Filters */}
              <div className="shrink-0 space-y-2.5 border-b border-border bg-muted/30 px-4 py-3">
                <div className="relative">
                  <Search className="absolute top-2 left-2.5 h-3.5 w-3.5 text-muted-foreground/60" />
                  <input
                    type="text"
                    placeholder="Search models..."
                    value={modelSearch}
                    onChange={(e) => setModelSearch(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background py-1.5 pr-3 pl-8 text-xs text-foreground transition-colors placeholder:text-muted-foreground/50 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1">
                  {categoryFilters.map((cat) => {
                    const Icon = cat.icon
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-all ${
                          selectedCategory === cat.id
                            ? "bg-emerald-500/15 text-emerald-500"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        <span>{cat.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Model List */}
              <div className="min-h-0 flex-1 overflow-y-auto bg-background p-2">
                {filteredModels.length === 0 ? (
                  <div className="py-10 text-center text-xs text-muted-foreground">
                    No models match your search.
                  </div>
                ) : (
                  <div className="space-y-0.5">
                    {filteredModels.map((model) => {
                      const isSelected = selectedModel.id === model.id
                      return (
                        <button
                          key={model.id}
                          onClick={() => {
                            onModelSelect(model)
                            setIsModelModalOpen(false)
                          }}
                          className={`flex w-full items-start justify-between rounded-lg p-2.5 text-left transition-all duration-100 ${
                            isSelected
                              ? "bg-emerald-500/10"
                              : "hover:bg-muted/60"
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5 pr-3">
                            <div className="shrink-0 pt-0.5">
                              <ModelLogo modelId={model.id} size="sm" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`text-[12px] font-medium ${
                                    isSelected
                                      ? "text-emerald-500"
                                      : "text-foreground"
                                  }`}
                                >
                                  {model.name}
                                </span>
                                {model.contextWindow && (
                                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                                    {Math.round(model.contextWindow / 1000)}k
                                    ctx
                                  </span>
                                )}
                                {model.recommended && (
                                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-500">
                                    REC
                                  </span>
                                )}
                                {model.toolCall && (
                                  <span className="rounded bg-purple-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-purple-400">
                                    TOOLS
                                  </span>
                                )}
                                {model.openWeights && (
                                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-amber-400">
                                    OPEN
                                  </span>
                                )}
                                {model.isFree && (
                                  <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-cyan-500">
                                    FREE
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                                {model.description}
                              </p>
                            </div>
                          </div>
                          {isSelected && (
                            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                              <Check className="h-3 w-3 stroke-3" />
                            </div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ====== Settings Modal ====== */}
      {mounted &&
        isSettingsOpen &&
        createPortal(
          <div
            onClick={() => setIsSettingsOpen(false)}
            className="fixed inset-0 z-9999 flex animate-in items-center justify-center bg-black/80 p-4 backdrop-blur-md duration-200 fade-in-0"
          >
            <form
              onSubmit={handleSaveSettingsSubmit}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-md animate-in space-y-4 overflow-y-auto rounded-2xl border border-border bg-background p-6 text-foreground shadow-2xl shadow-black/50 duration-200 fade-in-0 zoom-in-95"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="flex items-center gap-2 text-sm font-semibold">
                  <SlidersHorizontal className="h-4 w-4 text-emerald-400" />
                  Settings
                </h2>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSettingsOpen(false)}
                  className="h-7 w-7 rounded-lg"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Profile Picture & Display Name */}
              <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-3">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <UserCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Profile Picture & Display Name
                </label>
                <div className="flex items-center gap-3">
                  {localAvatarUrl ? (
                    <img
                      src={localAvatarUrl}
                      alt="Profile Avatar"
                      className="h-11 w-11 shrink-0 rounded-full border border-emerald-500/40 object-cover shadow-sm"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/20 text-base font-bold text-emerald-400">
                      {localUserName.charAt(0).toUpperCase() || "Y"}
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <input
                      type="text"
                      placeholder="Display Name (e.g. Alex)..."
                      value={localUserName}
                      onChange={(e) => setLocalUserName(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-2.5 py-1 text-xs text-foreground placeholder:text-muted-foreground/50 focus:border-emerald-500/50 focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            const reader = new FileReader()
                            reader.onload = (evt) => {
                              if (evt.target?.result) {
                                setLocalAvatarUrl(evt.target.result as string)
                              }
                            }
                            reader.readAsDataURL(file)
                          }
                        }}
                        className="w-full text-[10px] text-muted-foreground file:mr-2 file:rounded-md file:border-0 file:bg-emerald-500/15 file:px-2 file:py-0.5 file:text-xs file:font-semibold file:text-emerald-400 hover:file:bg-emerald-500/25"
                      />
                      {localAvatarUrl && (
                        <button
                          type="button"
                          onClick={() => setLocalAvatarUrl("")}
                          className="shrink-0 text-[10px] text-red-400 hover:underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-medium">
                  <Key className="h-3.5 w-3.5 text-cyan-400" />
                  OpenRouter API Key
                </label>
                <input
                  type="password"
                  placeholder="sk-or-v1-..."
                  value={localApiKey}
                  onChange={(e) => setLocalApiKey(e.target.value)}
                  className="w-full rounded-lg border border-border bg-muted/40 p-2 text-xs transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25 focus:outline-none"
                />
                <p className="text-[10px] text-muted-foreground">
                  Optional. Required only for OpenRouter models.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">System Prompt</label>
                <textarea
                  rows={3}
                  value={localSystemPrompt}
                  onChange={(e) => setLocalSystemPrompt(e.target.value)}
                  className="w-full resize-none rounded-lg border border-border bg-muted/40 p-2 text-xs transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>Temperature</span>
                  <span className="text-emerald-500 tabular-nums">
                    {localTemp.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={localTemp}
                  onChange={(e) => setLocalTemp(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-lg bg-emerald-500 font-semibold text-white shadow-sm shadow-emerald-500/25 hover:bg-emerald-400"
              >
                Save Settings
              </Button>
            </form>
          </div>,
          document.body
        )}
    </header>
  )
}
