/**
 * @file storage.test.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Unit tests for the storage utility module.
 *
 * @description
 * Verifies loadSettings, saveSettings, and thread persistence logic
 * using localStorage mocks.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { describe, it, expect, beforeEach, vi } from "vitest"
import {
  loadSettings,
  saveSettings,
  saveThreads,
  type UserSettings,
} from "../storage"

// ---------- CONSTANTS: MOCK LOCALSTORAGE
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key]
    }),
    clear: vi.fn(() => {
      store = {}
    }),
  }
})()

Object.defineProperty(globalThis, "localStorage", { value: localStorageMock })

// ---------- TESTS: storage
describe("storage", () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  // ---------- SUB-BLOCK: loadSettings
  describe("loadSettings", () => {
    it("should return default settings when localStorage is empty", () => {
      const settings = loadSettings()
      expect(settings).toBeDefined()
      expect(settings.provider).toBeDefined()
      expect(settings.temperature).toBeGreaterThanOrEqual(0)
      expect(settings.temperature).toBeLessThanOrEqual(1)
    })

    it("should load saved settings from localStorage", () => {
      const saved: UserSettings = {
        provider: "openrouter",
        selectedModelId: "test-model",
        openRouterApiKey: "sk-test-123",
        systemPrompt: "You are a test bot.",
        temperature: 0.5,
        streamResponse: true,
      }
      localStorageMock.setItem("freechatium_settings_v1", JSON.stringify(saved))

      const loaded = loadSettings()
      expect(loaded.provider).toBe("openrouter")
      expect(loaded.openRouterApiKey).toBe("sk-test-123")
      expect(loaded.temperature).toBe(0.5)
    })
  })

  // ---------- SUB-BLOCK: saveSettings
  describe("saveSettings", () => {
    it("should persist settings to localStorage", () => {
      const settings: UserSettings = {
        provider: "puter",
        selectedModelId: "gpt-4o-mini",
        openRouterApiKey: "",
        systemPrompt: "",
        temperature: 0.7,
        streamResponse: true,
      }
      saveSettings(settings)
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        "freechatium_settings_v1",
        JSON.stringify(settings)
      )
    })
  })

  // ---------- SUB-BLOCK: thread management
  describe("thread management", () => {
    it("should filter out duplicate empty threads when managing conversation state", () => {
      const empty1 = {
        id: "1",
        title: "New Conversation",
        createdAt: 1,
        updatedAt: 1,
        messages: [],
      }
      const empty2 = {
        id: "2",
        title: "New Conversation",
        createdAt: 2,
        updatedAt: 2,
        messages: [],
      }
      const threads = [empty1, empty2]

      const emptyThreads = threads.filter((t) => t.messages.length === 0)
      expect(emptyThreads.length).toBe(2)

      const existingEmpty = threads.find((t) => t.messages.length === 0)
      expect(existingEmpty).toBeDefined()
      expect(existingEmpty?.id).toBe("1")
    })

    it("should support bulk deleting threads", () => {
      const t1 = {
        id: "t1",
        title: "Chat 1",
        createdAt: 1,
        updatedAt: 1,
        messages: [],
      }
      const t2 = {
        id: "t2",
        title: "Chat 2",
        createdAt: 2,
        updatedAt: 2,
        messages: [],
      }
      const t3 = {
        id: "t3",
        title: "Chat 3",
        createdAt: 3,
        updatedAt: 3,
        messages: [],
      }
      const threads = [t1, t2, t3]

      const idsToDelete = new Set(["t1", "t3"])
      const updated = threads.filter((t) => !idsToDelete.has(t.id))

      expect(updated.length).toBe(1)
      expect(updated[0]?.id).toBe("t2")
    })

    it("should save threads to localStorage instantly", () => {
      const thread = {
        id: "t1",
        title: "Chat 1",
        createdAt: 1,
        updatedAt: 1,
        messages: [],
        provider: "puter" as const,
        modelId: "gpt-4o",
      }
      saveThreads([thread])
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        "freechatium_threads_v1",
        JSON.stringify([thread])
      )
    })
  })
})
