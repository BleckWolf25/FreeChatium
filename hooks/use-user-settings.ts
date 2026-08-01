/**
 * @file use-user-settings.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary React custom hook for client-side user settings state and persistence management.
 *
 * @description
 * Manages provider selections, model choices, dynamic model catalog loading, API keys,
 * system prompt configurations, and syncs updates to LocalStorage/Puter KV storage.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { useState, useEffect } from "react"
import {
  ALL_MODELS,
  DEFAULT_OPENROUTER_MODEL,
  DEFAULT_PUTER_MODEL,
  PUTER_MODELS,
  OPENROUTER_MODELS,
  loadDynamicPuterModels,
  loadDynamicOpenRouterModels,
  type ModelInfo,
  type ProviderType,
} from "@/lib/models"
import { loadSettings, saveSettings, type UserSettings } from "@/lib/storage"

// ---------- CONSTANTS
const INITIAL_DEFAULT_SETTINGS: UserSettings = {
  provider: "puter",
  selectedModelId: "gpt-4o",
  openRouterApiKey: "",
  systemPrompt:
    "You are FreeChatium AI, an expert multi-modal assistant. Respond accurately, clearly, and concisely.",
  temperature: 0.7,
  streamResponse: true,
  avatarUrl: "",
  userName: "You",
}

// ---------- HOOK: useUserSettings
export function useUserSettings() {
  // ---------- STATE
  const [settings, setSettings] = useState<UserSettings>(
    INITIAL_DEFAULT_SETTINGS
  )
  const [currentProvider, setCurrentProvider] = useState<ProviderType>("puter")
  const [selectedModel, setSelectedModel] =
    useState<ModelInfo>(DEFAULT_PUTER_MODEL)
  const [puterModels, setPuterModels] = useState<ModelInfo[]>(PUTER_MODELS)
  const [openRouterModels, setOpenRouterModels] =
    useState<ModelInfo[]>(OPENROUTER_MODELS)
  const [isLoaded, setIsLoaded] = useState(false)

  // ---------- EFFECTS (SETTINGS INITIALIZATION & DYNAMIC CATALOG LOADING)
  useEffect(() => {
    const loaded = loadSettings()
    setSettings(loaded)
    setCurrentProvider(loaded.provider)

    const initialFound = ALL_MODELS.find(
      (m) => m.id === loaded.selectedModelId && m.provider === loaded.provider
    )
    setSelectedModel(
      initialFound ??
        (loaded.provider === "puter"
          ? DEFAULT_PUTER_MODEL
          : DEFAULT_OPENROUTER_MODEL)
    )
    setIsLoaded(true)

    loadDynamicPuterModels().then((models) => {
      if (models && models.length > 0) {
        setPuterModels(models)
        const dynamicFound = models.find((m) => m.id === loaded.selectedModelId)
        if (dynamicFound && loaded.provider === "puter") {
          setSelectedModel(dynamicFound)
        }
      }
    })

    loadDynamicOpenRouterModels().then((models) => {
      if (models && models.length > 0) {
        setOpenRouterModels(models)
        const dynamicFound = models.find((m) => m.id === loaded.selectedModelId)
        if (dynamicFound && loaded.provider === "openrouter") {
          setSelectedModel(dynamicFound)
        }
      }
    })
  }, [])

  // ---------- HANDLERS
  const handleProviderChange = (newProvider: ProviderType) => {
    setCurrentProvider(newProvider)
    const newDefault =
      newProvider === "puter" ? DEFAULT_PUTER_MODEL : DEFAULT_OPENROUTER_MODEL
    setSelectedModel(newDefault)

    setSettings((prev) => {
      const updated: UserSettings = {
        ...prev,
        provider: newProvider,
        selectedModelId: newDefault.id,
      }
      saveSettings(updated)
      return updated
    })
  }

  const handleModelSelect = (model: ModelInfo) => {
    setSelectedModel(model)
    setCurrentProvider(model.provider)

    setSettings((prev) => {
      const updated: UserSettings = {
        ...prev,
        provider: model.provider,
        selectedModelId: model.id,
      }
      saveSettings(updated)
      return updated
    })
  }

  const handleSaveSettings = (newSettings: UserSettings) => {
    setSettings(newSettings)
    saveSettings(newSettings)
  }

  return {
    settings,
    currentProvider,
    selectedModel,
    puterModels,
    openRouterModels,
    isLoaded,
    handleProviderChange,
    handleModelSelect,
    handleSaveSettings,
  }
}
