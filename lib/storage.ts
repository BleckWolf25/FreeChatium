/**
 * @file storage.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Persistence layer for managing LocalStorage and Puter Cloud KV data.
 *
 * @description
 * Handles storage operations for threads, active conversation trees, attachments, and settings.
 * Includes debounced Puter KV sync logic and linear active thread tree resolution.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { isPuterAvailable } from "./puter"

// ---------- INTERFACES & TYPES
export interface Attachment {
  id: string
  name: string
  type: "image" | "document" | "code"
  url?: string
  content?: string
  size?: number
}

export interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp: number
  modelId?: string
  provider?: string
  attachments?: Attachment[]
  imageUrl?: string
  codeBlocks?: Array<{ language: string; code: string }>
  parentId?: string
  childrenIds?: string[]
}

export interface Thread {
  id: string
  title: string
  createdAt: number
  updatedAt: number
  messages: Message[]
  provider: "puter" | "openrouter"
  modelId: string
  customTitle?: boolean
  isPinned?: boolean
  tags?: string[]
  folderId?: string
  currentMessageId?: string
  activePersonaId?: string
  personaVariables?: Record<string, string>
}

export interface UserSettings {
  provider: "puter" | "openrouter"
  selectedModelId: string
  openRouterApiKey: string
  systemPrompt: string
  temperature: number
  streamResponse: boolean
  avatarUrl?: string
  userName?: string
  activePersonaId?: string
}

// ---------- CONSTANTS
const DEFAULT_SETTINGS: UserSettings = {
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

const STORAGE_KEYS = {
  THREADS: "freechatium_threads_v1",
  ACTIVE_THREAD: "freechatium_active_thread_v1",
  SETTINGS: "freechatium_settings_v1",
}

// ---------- STATE (DEBOUNCE TIMER & PENDING DATA)
let puterKvDebounceTimer: ReturnType<typeof setTimeout> | null = null
let pendingThreadsJsonForPuter: string | null = null

// ---------- FUNCTION: getActiveMessages
export function getActiveMessages(thread: Thread): Message[] {
  if (!thread.messages || thread.messages.length === 0) return []
  if (!thread.currentMessageId) return thread.messages

  const msgMap = new Map<string, Message>()
  for (const m of thread.messages) {
    msgMap.set(m.id, m)
  }

  const active: Message[] = []
  let currId: string | undefined = thread.currentMessageId
  while (currId && msgMap.has(currId)) {
    const msg: Message = msgMap.get(currId)!
    active.unshift(msg)
    currId = msg.parentId
  }
  return active
}

// ---------- FUNCTION: flushPuterKvSave
async function flushPuterKvSave() {
  if (!pendingThreadsJsonForPuter || !isPuterAvailable() || !window.puter) {
    return
  }
  if (!window.puter.auth || !window.puter.auth.isSignedIn()) return

  const jsonToSave = pendingThreadsJsonForPuter
  pendingThreadsJsonForPuter = null
  try {
    await window.puter.kv.set(STORAGE_KEYS.THREADS, jsonToSave)
  } catch {
    // Silently suppress Puter KV errors
  }
}

// ---------- FUNCTION: saveThreads
export function saveThreads(threads: Thread[]): void {
  const jsonStr = JSON.stringify(threads)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.THREADS, jsonStr)
  }

  if (
    isPuterAvailable() &&
    window.puter &&
    window.puter.auth &&
    window.puter.auth.isSignedIn()
  ) {
    pendingThreadsJsonForPuter = jsonStr
    if (puterKvDebounceTimer) {
      clearTimeout(puterKvDebounceTimer)
    }
    puterKvDebounceTimer = setTimeout(() => {
      void flushPuterKvSave()
    }, 2000)
  }
}

// ---------- FUNCTION: loadThreads
export async function loadThreads(): Promise<Thread[]> {
  if (
    isPuterAvailable() &&
    window.puter &&
    window.puter.auth &&
    window.puter.auth.isSignedIn()
  ) {
    try {
      const puterData = await window.puter.kv.get(STORAGE_KEYS.THREADS)
      if (puterData) {
        return JSON.parse(puterData)
      }
    } catch {
      // Fallback to localStorage if Puter KV read fails
    }
  }

  if (typeof window !== "undefined") {
    const localData = localStorage.getItem(STORAGE_KEYS.THREADS)
    if (localData) {
      try {
        return JSON.parse(localData)
      } catch {
        return []
      }
    }
  }

  return []
}

// ---------- FUNCTION: saveSettings
export function saveSettings(settings: UserSettings): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
  }
  if (
    isPuterAvailable() &&
    window.puter &&
    window.puter.auth &&
    window.puter.auth.isSignedIn()
  ) {
    window.puter.kv
      .set(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
      .catch(() => {})
  }
}

// ---------- FUNCTION: loadSettings
export function loadSettings(): UserSettings {
  if (typeof window !== "undefined") {
    const localData = localStorage.getItem(STORAGE_KEYS.SETTINGS)
    if (localData) {
      try {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(localData) }
      } catch {
        return DEFAULT_SETTINGS
      }
    }
  }
  return DEFAULT_SETTINGS
}
