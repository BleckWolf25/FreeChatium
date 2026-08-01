/**
 * @file use-threads.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Custom React hook for conversation thread management and storage syncing.
 *
 * @description
 * Handles creating, switching, updating, deleting, and bulk deleting chat conversation threads,
 * maintaining active selection states, generating unique IDs, and persisting data to storage.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { useState, useEffect, useCallback } from "react"
import { loadThreads, saveThreads, type Thread } from "@/lib/storage"
import { type ProviderType } from "@/lib/models"

// ---------- HELPER FUNCTION: generateUniqueId
function generateUniqueId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID()
  }
  return `thread-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

// ---------- HOOK: useThreads
export function useThreads(
  currentProvider: ProviderType,
  selectedModelId: string
) {
  // ---------- STATE
  const [threads, setThreads] = useState<Thread[]>([])
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  // ---------- EFFECTS (THREAD INITIALIZATION)
  useEffect(() => {
    async function init() {
      const loadedThreads = await loadThreads()
      const firstThread = loadedThreads[0]
      if (loadedThreads.length > 0 && firstThread) {
        setThreads(loadedThreads)
        setActiveThreadId(firstThread.id)
      } else {
        const newThread: Thread = {
          id: generateUniqueId(),
          title: "New Conversation",
          createdAt: Date.now(),
          updatedAt: Date.now(),
          messages: [],
          provider: currentProvider,
          modelId: selectedModelId,
        }
        setThreads([newThread])
        setActiveThreadId(newThread.id)
        saveThreads([newThread])
      }
      setIsInitialized(true)
    }
    void init()
  }, [currentProvider, selectedModelId])

  // ---------- HANDLERS: NEW THREAD
  const handleNewThread = useCallback(() => {
    setThreads((prevThreads) => {
      const existingEmptyThread = prevThreads.find(
        (t) => t.messages.length === 0
      )
      if (existingEmptyThread) {
        setActiveThreadId(existingEmptyThread.id)
        return prevThreads
      }

      const newThread: Thread = {
        id: generateUniqueId(),
        title: "New Conversation",
        createdAt: Date.now(),
        updatedAt: Date.now(),
        messages: [],
        provider: currentProvider,
        modelId: selectedModelId,
      }

      const updated = [newThread, ...prevThreads]
      setActiveThreadId(newThread.id)
      saveThreads(updated)
      return updated
    })
  }, [currentProvider, selectedModelId])

  // ---------- HANDLERS: SELECT THREAD
  const handleSelectThread = useCallback((id: string) => {
    setActiveThreadId(id)
  }, [])

  // ---------- HANDLERS: DELETE THREAD
  const handleDeleteThread = useCallback(
    (id: string) => {
      setThreads((prevThreads) => {
        const updated = prevThreads.filter((t) => t.id !== id)
        saveThreads(updated)

        setActiveThreadId((prevActiveId) => {
          if (prevActiveId === id) {
            const firstRemaining = updated[0]
            return firstRemaining ? firstRemaining.id : null
          }
          return prevActiveId
        })

        if (updated.length === 0) {
          const newThread: Thread = {
            id: generateUniqueId(),
            title: "New Conversation",
            createdAt: Date.now(),
            updatedAt: Date.now(),
            messages: [],
            provider: currentProvider,
            modelId: selectedModelId,
          }
          saveThreads([newThread])
          return [newThread]
        }

        return updated
      })
    },
    [currentProvider, selectedModelId]
  )

  // ---------- HANDLERS: BULK DELETE THREADS
  const handleBulkDeleteThreads = useCallback(
    (idsToDelete: string[]) => {
      const deleteSet = new Set(idsToDelete)
      setThreads((prevThreads) => {
        const updated = prevThreads.filter((t) => !deleteSet.has(t.id))
        saveThreads(updated)

        setActiveThreadId((prevActiveId) => {
          if (prevActiveId && deleteSet.has(prevActiveId)) {
            const firstRemaining = updated[0]
            return firstRemaining ? firstRemaining.id : null
          }
          return prevActiveId
        })

        if (updated.length === 0) {
          const newThread: Thread = {
            id: generateUniqueId(),
            title: "New Conversation",
            createdAt: Date.now(),
            updatedAt: Date.now(),
            messages: [],
            provider: currentProvider,
            modelId: selectedModelId,
          }
          saveThreads([newThread])
          return [newThread]
        }

        return updated
      })
    },
    [currentProvider, selectedModelId]
  )

  // ---------- HANDLERS: UPDATE THREAD
  const handleUpdateThread = useCallback((updatedThread: Thread) => {
    setThreads((prevThreads) => {
      const updated = prevThreads.map((t) =>
        t.id === updatedThread.id ? updatedThread : t
      )
      saveThreads(updated)
      return updated
    })
  }, [])

  // ---------- DERIVED STATE
  const activeThread = threads.find((t) => t.id === activeThreadId) ?? null

  return {
    threads,
    activeThreadId,
    activeThread,
    isInitialized,
    handleNewThread,
    handleSelectThread,
    handleDeleteThread,
    handleBulkDeleteThreads,
    handleUpdateThread,
  }
}
