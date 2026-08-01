/**
 * @file page.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Main single-page interface component for FreeChatium AI workspace.
 *
 * @description
 * Integrates application navigation sidebar, top navigation bar, model controls, thread hooks,
 * settings state, and chat interface container into a responsive desktop and mobile layout.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { useState } from "react"
import { TopBar } from "@/components/layout/top-bar"
import { Sidebar } from "@/components/layout/sidebar"
import { ChatInterface } from "@/components/chat/chat-interface"
import { useUserSettings } from "@/hooks/use-user-settings"
import { useThreads } from "@/hooks/use-threads"

// ---------- COMPONENT: Page
export default function Page() {
  // ---------- HOOKS: USER SETTINGS
  const {
    settings,
    currentProvider,
    selectedModel,
    puterModels,
    openRouterModels,
    isLoaded: isSettingsLoaded,
    handleProviderChange,
    handleModelSelect,
    handleSaveSettings,
  } = useUserSettings()

  // ---------- HOOKS: THREAD MANAGEMENT
  const {
    threads,
    activeThreadId,
    activeThread,
    isInitialized: isThreadsInitialized,
    handleNewThread,
    handleSelectThread,
    handleDeleteThread,
    handleBulkDeleteThreads,
    handleUpdateThread,
  } = useThreads(currentProvider, selectedModel.id)

  // ---------- STATE: SIDEBAR VISIBILITY
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // ---------- GUARD: INITIALIZATION SPINNER
  if (!isSettingsLoaded || !isThreadsInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-xs text-muted-foreground">
        Initializing FreeChatium Workspace...
      </div>
    )
  }

  // ---------- RENDER WORKSPACE
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      <Sidebar
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={handleSelectThread}
        onNewThread={handleNewThread}
        onDeleteThread={handleDeleteThread}
        onBulkDeleteThreads={handleBulkDeleteThreads}
        onUpdateThread={handleUpdateThread}
        isOpen={isSidebarOpen}
        onToggleOpen={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar
          currentProvider={currentProvider}
          onProviderChange={handleProviderChange}
          selectedModel={selectedModel}
          onModelSelect={handleModelSelect}
          settings={settings}
          onSaveSettings={handleSaveSettings}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <ChatInterface
          currentThread={activeThread}
          selectedModel={selectedModel}
          availableModels={
            currentProvider === "puter" ? puterModels : openRouterModels
          }
          onModelSelect={handleModelSelect}
          settings={settings}
          onUpdateThread={handleUpdateThread}
        />
      </div>
    </div>
  )
}
