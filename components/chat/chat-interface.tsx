/**
 * @file chat-interface.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Main conversation workspace container managing messages, streaming responses, and branching.
 *
 * @description
 * Handles message submissions, AI model request routing (Puter / OpenRouter), streaming buffer state,
 * image generation triggers, file attachment processing, message editing, branch switching, and artifact panel toggles.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import React, { useState, useRef, useEffect } from "react"
import {
  type Attachment,
  type Message,
  type Thread,
  type UserSettings,
  getActiveMessages,
} from "@/lib/storage"
import { type ModelInfo } from "@/lib/models"
import { getPersonaById } from "@/lib/personas"
import {
  formatErrorMessage,
  puterChatStream,
  puterGenerateImage,
} from "@/lib/puter"
import { parseFile } from "@/lib/document-parser"
import { usePuter } from "../providers/puter-provider"
import { ArtifactViewer } from "./artifact-viewer"
import { ChatHeader } from "./chat-header"
import { MessageList } from "./message-list"
import { Composer } from "./composer"
import {
  PersonaConfigModal,
  extractPersonaVariables,
} from "./persona-config-modal"

// ---------- INTERFACES
interface ChatInterfaceProps {
  currentThread: Thread | null
  selectedModel: ModelInfo
  availableModels: ModelInfo[]
  onModelSelect?: (model: ModelInfo) => void
  settings: UserSettings
  onUpdateThread: (updatedThread: Thread) => void
}

export function ChatInterface({
  currentThread,
  selectedModel,
  availableModels,
  onModelSelect,
  settings,
  onUpdateThread,
}: ChatInterfaceProps) {
  const { loadPuter } = usePuter()
  const [inputPrompt, setInputPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [activeArtifact, setActiveArtifact] = useState<{
    code: string
    language: string
  } | null>(null)
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState("")
  const [speakingId, setSpeakingId] = useState<string | null>(null)

  // Persona State
  const [activePersonaId, setActivePersonaId] = useState<string>(
    currentThread?.activePersonaId || settings.activePersonaId || "default"
  )

  useEffect(() => {
    if (currentThread?.activePersonaId) {
      setActivePersonaId(currentThread.activePersonaId)
    }
  }, [currentThread?.id, currentThread?.activePersonaId])

  const activePersona = getPersonaById(activePersonaId)

  // Persona Configuration State
  const [pendingPersonaConfig, setPendingPersonaConfig] = useState<
    string | null
  >(null)

  const [showSystemPromptModal, setShowSystemPromptModal] = useState(false)

  // Scroll Management State
  const [userHasScrolledUp, setUserHasScrolledUp] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const abortControllerRef = useRef<AbortController | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const messages = currentThread ? getActiveMessages(currentThread) : []
  const messagesLength = messages.length
  const lastMessageContent = messages[messagesLength - 1]?.content || ""
  const lastMessageId = messages[messagesLength - 1]?.id

  // Smooth scroll ONLY if user hasn't manually scrolled up
  useEffect(() => {
    if (!userHasScrolledUp) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }
  }, [messagesLength, lastMessageContent, isGenerating, userHasScrolledUp])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 160) + "px"
    }
  }, [inputPrompt])

  const handleSelectPersona = (personaId: string) => {
    const persona = getPersonaById(personaId)
    const variables = extractPersonaVariables(persona.systemPrompt)

    if (variables.length > 0) {
      setPendingPersonaConfig(personaId)
    } else {
      setActivePersonaId(personaId)
      if (currentThread) {
        onUpdateThread({
          ...currentThread,
          activePersonaId: personaId,
          personaVariables: {}, // Reset variables for zero-variable personas
          updatedAt: Date.now(),
        })
      }
    }
  }

  const handleSavePersonaConfig = (variables: Record<string, string>) => {
    if (pendingPersonaConfig) {
      setActivePersonaId(pendingPersonaConfig)
      if (currentThread) {
        onUpdateThread({
          ...currentThread,
          activePersonaId: pendingPersonaConfig,
          personaVariables: variables,
          updatedAt: Date.now(),
        })
      }
    }
    setPendingPersonaConfig(null)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return

    const files = Array.from(e.target.files)
    for (const file of files) {
      try {
        const parsed = await parseFile(file)
        const newAttachment: Attachment = {
          id: `att-${Date.now()}-${Math.random()}`,
          name: parsed.name,
          type: parsed.type === "image" ? "image" : "document",
          url: parsed.type === "image" ? parsed.content : undefined,
          content: parsed.type !== "image" ? parsed.content : undefined,
          size: parsed.size,
        }
        setAttachments((prev) => [...prev, newAttachment])
      } catch (err) {
        console.error("File parsing error:", err)
      }
    }
  }

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id))
  }

  const handleBranchNavigate = (messageId: string, direction: -1 | 1) => {
    if (!currentThread) return

    const msg = currentThread.messages.find((m) => m.id === messageId)
    if (!msg) return

    const siblings = currentThread.messages.filter(
      (m) => m.parentId === msg.parentId
    )
    const currentIndex = siblings.findIndex((m) => m.id === msg.id)
    if (currentIndex === -1) return

    const nextIndex = currentIndex + direction
    if (nextIndex >= 0 && nextIndex < siblings.length) {
      const sibling = siblings[nextIndex]
      if (!sibling) return

      let leafId = sibling.id
      let current = sibling
      while (current && current.childrenIds && current.childrenIds.length > 0) {
        leafId = current.childrenIds[current.childrenIds.length - 1]!
        current = currentThread.messages.find((m) => m.id === leafId) as Message
      }

      onUpdateThread({
        ...currentThread,
        currentMessageId: leafId,
        updatedAt: Date.now(),
      })
    }
  }

  const handleBranchSelect = (siblingId: string) => {
    if (!currentThread) return
    const sibling = currentThread.messages.find((m) => m.id === siblingId)
    if (!sibling) return

    let leafId = sibling.id
    let current = sibling
    while (current && current.childrenIds && current.childrenIds.length > 0) {
      leafId = current.childrenIds[current.childrenIds.length - 1]!
      current = currentThread.messages.find((m) => m.id === leafId) as Message
    }

    onUpdateThread({
      ...currentThread,
      currentMessageId: leafId,
      updatedAt: Date.now(),
    })
  }

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  const handleTTS = (messageId: string, content: string) => {
    if ("speechSynthesis" in window) {
      if (speakingId === messageId && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel()
        setSpeakingId(null)
      } else {
        window.speechSynthesis.cancel()
        const speechMsg = new SpeechSynthesisUtterance(content)
        speechMsg.onend = () => setSpeakingId(null)
        speechMsg.onerror = () => setSpeakingId(null)
        window.speechSynthesis.speak(speechMsg)
        setSpeakingId(messageId)
      }
    }
  }

  const handleSendPrompt = async () => {
    const trimmed = inputPrompt.trim()
    if (
      (!trimmed && attachments.length === 0) ||
      isGenerating ||
      !currentThread
    ) {
      return
    }

    setInputPrompt("")
    const currentAttachments = [...attachments]
    setAttachments([])

    // Puter Image generation command
    if (
      selectedModel.provider === "puter" &&
      (trimmed.startsWith("/image ") ||
        selectedModel.category?.includes("image_gen"))
    ) {
      const imgPrompt = trimmed.startsWith("/image ")
        ? trimmed.replace("/image ", "").trim()
        : trimmed
      const userMsg: Message = {
        id: `msg-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
        parentId: lastMessageId,
        childrenIds: [],
      }

      const botMsgId = `msg-${Date.now() + 1}`
      userMsg.childrenIds = [botMsgId]

      const botMsg: Message = {
        id: botMsgId,
        role: "assistant",
        content: `Here is your generated image for: "${imgPrompt}"`,
        timestamp: Date.now(),
        parentId: userMsg.id,
        childrenIds: [],
      }

      let updatedRawMessages = [...currentThread.messages]
      if (lastMessageId) {
        updatedRawMessages = updatedRawMessages.map((m) =>
          m.id === lastMessageId
            ? { ...m, childrenIds: [...(m.childrenIds || []), userMsg.id] }
            : m
        )
      }
      updatedRawMessages.push(userMsg)

      onUpdateThread({
        ...currentThread,
        messages: updatedRawMessages,
        currentMessageId: userMsg.id,
        updatedAt: Date.now(),
      })

      setIsGenerating(true)
      try {
        loadPuter()
        const generatedUrl = await puterGenerateImage(imgPrompt)
        botMsg.imageUrl = generatedUrl

        updatedRawMessages.push(botMsg)
        onUpdateThread({
          ...currentThread,
          messages: updatedRawMessages,
          currentMessageId: botMsg.id,
          updatedAt: Date.now(),
        })
      } catch (err: unknown) {
        const errorText = formatErrorMessage(err)
        botMsg.content = `Image generation failed: ${errorText}`
        updatedRawMessages.push(botMsg)
        onUpdateThread({
          ...currentThread,
          messages: updatedRawMessages,
          currentMessageId: botMsg.id,
          updatedAt: Date.now(),
        })
      } finally {
        setIsGenerating(false)
      }
      return
    }

    // Standard chat completion
    let promptWithDocs = trimmed
    const documentAttachments = currentAttachments.filter(
      (a) => a.type === "document"
    )
    if (documentAttachments.length > 0) {
      promptWithDocs += "\n\n--- Attached Documents ---\n"
      documentAttachments.forEach((doc) => {
        promptWithDocs += `\n[Document: ${doc.name}]\n${doc.content}\n`
      })
    }

    const botMsgId = `msg-${Date.now() + 1}`

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: promptWithDocs,
      timestamp: Date.now(),
      attachments: currentAttachments,
      parentId: lastMessageId,
      childrenIds: [botMsgId],
    }

    const initialBotMessage: Message = {
      id: botMsgId,
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      modelId: selectedModel.id,
      provider: selectedModel.provider,
      parentId: userMessage.id,
      childrenIds: [],
    }

    let updatedRawMessages = [...currentThread.messages]
    if (lastMessageId) {
      updatedRawMessages = updatedRawMessages.map((m) =>
        m.id === lastMessageId
          ? { ...m, childrenIds: [...(m.childrenIds || []), userMessage.id] }
          : m
      )
    }
    updatedRawMessages.push(userMessage, initialBotMessage)

    const isFirstMessage =
      messages.length === 0 || currentThread.title === "New Conversation"
    const shouldUpdateTitle = !currentThread.customTitle && isFirstMessage
    const finalTitle = shouldUpdateTitle
      ? trimmed.slice(0, 40) || "New Conversation"
      : currentThread.title

    onUpdateThread({
      ...currentThread,
      messages: updatedRawMessages,
      currentMessageId: initialBotMessage.id,
      title: finalTitle,
      customTitle: shouldUpdateTitle ? true : currentThread.customTitle,
      updatedAt: Date.now(),
    })

    setIsGenerating(true)

    const updateAssistantContent = (chunk: string) => {
      initialBotMessage.content += chunk
      updatedRawMessages = updatedRawMessages.map((m) =>
        m.id === initialBotMessage.id ? { ...initialBotMessage } : m
      )
      onUpdateThread({
        ...currentThread,
        messages: updatedRawMessages,
        currentMessageId: initialBotMessage.id,
        title: finalTitle,
        customTitle: shouldUpdateTitle ? true : currentThread.customTitle,
        updatedAt: Date.now(),
      })
    }

    try {
      const activeBranchMessages = getActiveMessages({
        ...currentThread,
        messages: updatedRawMessages,
        currentMessageId: initialBotMessage.id,
      })

      let effectiveSystemPrompt = settings.systemPrompt
      if (activePersona && activePersona.id !== "default") {
        effectiveSystemPrompt = activePersona.systemPrompt
        if (currentThread.personaVariables) {
          for (const [key, value] of Object.entries(
            currentThread.personaVariables
          )) {
            effectiveSystemPrompt = effectiveSystemPrompt.replace(
              new RegExp(`{{${key}}}`, "g"),
              value || `{{${key}}}`
            )
          }
        }
      }

      const formattedHistory: Array<{
        role: "user" | "assistant" | "system"
        content: string
      }> = []
      if (effectiveSystemPrompt) {
        formattedHistory.push({
          role: "system",
          content: effectiveSystemPrompt,
        })
      }
      formattedHistory.push(
        ...activeBranchMessages
          .slice(0, -1)
          .map((m) => ({ role: m.role, content: m.content }))
      )

      if (selectedModel.provider === "puter") {
        // Load Puter SDK on-demand when using Puter features
        loadPuter()
        await puterChatStream(
          formattedHistory,
          selectedModel.id,
          updateAssistantContent
        )
      } else {
        abortControllerRef.current = new AbortController()
        const res = await fetch("/api/chat/openrouter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: abortControllerRef.current.signal,
          body: JSON.stringify({
            model: selectedModel.id,
            messages: formattedHistory,
            apiKey: settings.openRouterApiKey,
            temperature: settings.temperature,
            systemPrompt: effectiveSystemPrompt,
          }),
        })

        if (!res.ok) {
          const errJson = await res.json().catch(() => ({}))
          const message =
            typeof errJson === "object" &&
            errJson !== null &&
            "error" in errJson
              ? formatErrorMessage(errJson.error)
              : `HTTP ${res.status}: Failed to stream from OpenRouter.`
          throw new Error(message)
        }

        const reader = res.body?.getReader()
        const decoder = new TextDecoder()
        if (reader) {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            const chunk = decoder.decode(value, { stream: true })
            const lines = chunk.split("\n")
            for (const line of lines) {
              if (line.startsWith("data: ")) {
                try {
                  const data = JSON.parse(line.slice(6))
                  if (data.text) {
                    updateAssistantContent(data.text)
                  }
                } catch {
                  // ignore
                }
              }
            }
          }
        }
      }
    } catch (err: unknown) {
      const error = err as Error
      if (error.name !== "AbortError") {
        const formattedErr = formatErrorMessage(err)
        updateAssistantContent(`\n\nError: ${formattedErr}`)
      }
    } finally {
      setIsGenerating(false)
      abortControllerRef.current = null
    }
  }

  const handleStopStream = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    setIsGenerating(false)
  }

  const handleEditSubmit = async (messageId: string, newContent: string) => {
    if (!currentThread) return
    const msgToEdit = currentThread.messages.find((m) => m.id === messageId)
    if (!msgToEdit || newContent.trim() === "") {
      setEditingMessageId(null)
      return
    }

    setEditingMessageId(null)

    const newUserMsgId = `msg-${Date.now()}`
    const botMsgId = `msg-${Date.now() + 1}`

    const newUserMsg: Message = {
      ...msgToEdit,
      id: newUserMsgId,
      content: newContent,
      timestamp: Date.now(),
      childrenIds: [botMsgId],
    }

    const initialBotMessage: Message = {
      id: botMsgId,
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      modelId: selectedModel.id,
      provider: selectedModel.provider,
      parentId: newUserMsg.id,
      childrenIds: [],
    }

    let updatedRawMessages = [
      ...currentThread.messages,
      newUserMsg,
      initialBotMessage,
    ]
    if (newUserMsg.parentId) {
      updatedRawMessages = updatedRawMessages.map((m) =>
        m.id === newUserMsg.parentId
          ? { ...m, childrenIds: [...(m.childrenIds || []), newUserMsg.id] }
          : m
      )
    }

    onUpdateThread({
      ...currentThread,
      messages: updatedRawMessages,
      currentMessageId: initialBotMessage.id,
      updatedAt: Date.now(),
    })

    setIsGenerating(true)

    const updateAssistantContent = (chunk: string) => {
      initialBotMessage.content += chunk
      updatedRawMessages = updatedRawMessages.map((m) =>
        m.id === initialBotMessage.id ? { ...initialBotMessage } : m
      )
      onUpdateThread({
        ...currentThread,
        messages: updatedRawMessages,
        currentMessageId: initialBotMessage.id,
        updatedAt: Date.now(),
      })
    }

    try {
      const activeBranchMessages = getActiveMessages({
        ...currentThread,
        messages: updatedRawMessages,
        currentMessageId: initialBotMessage.id,
      })

      let effectiveSystemPrompt = settings.systemPrompt
      if (activePersona && activePersona.id !== "default") {
        effectiveSystemPrompt = activePersona.systemPrompt
        if (currentThread.personaVariables) {
          for (const [key, value] of Object.entries(
            currentThread.personaVariables
          )) {
            effectiveSystemPrompt = effectiveSystemPrompt.replace(
              new RegExp(`{{${key}}}`, "g"),
              value || `{{${key}}}`
            )
          }
        }
      }

      const formattedHistory: Array<{
        role: "user" | "assistant" | "system"
        content: string
      }> = []
      if (effectiveSystemPrompt) {
        formattedHistory.push({
          role: "system",
          content: effectiveSystemPrompt,
        })
      }
      formattedHistory.push(
        ...activeBranchMessages
          .slice(0, -1)
          .map((m) => ({ role: m.role, content: m.content }))
      )

      if (selectedModel.provider === "puter") {
        loadPuter()
        await puterChatStream(
          formattedHistory,
          selectedModel.id,
          updateAssistantContent
        )
      } else {
        abortControllerRef.current = new AbortController()
        const res = await fetch("/api/chat/openrouter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: abortControllerRef.current.signal,
          body: JSON.stringify({
            model: selectedModel.id,
            messages: formattedHistory,
            apiKey: settings.openRouterApiKey,
            temperature: settings.temperature,
            systemPrompt: effectiveSystemPrompt,
          }),
        })

        if (!res.ok) {
          const errJson = await res.json().catch(() => ({}))
          const message =
            typeof errJson === "object" &&
            errJson !== null &&
            "error" in errJson
              ? formatErrorMessage(errJson.error)
              : `HTTP ${res.status}: Failed to stream from OpenRouter.`
          throw new Error(message)
        }

        const reader = res.body?.getReader()
        const decoder = new TextDecoder()
        if (reader) {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            const chunk = decoder.decode(value, { stream: true })
            const lines = chunk.split("\n")
            for (const line of lines) {
              if (line.startsWith("data: ")) {
                try {
                  const data = JSON.parse(line.slice(6))
                  if (data.text) {
                    updateAssistantContent(data.text)
                  }
                } catch {
                  // ignore
                }
              }
            }
          }
        }
      }
    } catch (err: unknown) {
      const error = err as Error
      if (error.name !== "AbortError") {
        const formattedErr = formatErrorMessage(err)
        updateAssistantContent(`\n\nError: ${formattedErr}`)
      }
    } finally {
      setIsGenerating(false)
      abortControllerRef.current = null
    }
  }

  const handleClearThread = () => {
    if (currentThread) {
      onUpdateThread({
        ...currentThread,
        messages: [],
        updatedAt: Date.now(),
      })
    }
  }

  const totalChars =
    messages.reduce((acc, m) => acc + (m.content ? m.content.length : 0), 0) +
    inputPrompt.length
  const estimatedTokens = Math.ceil(totalChars / 4)
  const maxContextTokens = selectedModel.contextWindow || 128000
  const contextPercentage = Math.min(
    Math.round((estimatedTokens / maxContextTokens) * 100),
    100
  )

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* Left Area: Chat */}
      <div
        className={`flex h-full flex-col transition-all duration-300 ${activeArtifact ? "w-1/2 border-r border-border" : "w-full"}`}
      >
        {/* Messages */}
        <MessageList
          messages={messages}
          currentThread={currentThread}
          settings={settings}
          selectedModel={selectedModel}
          isGenerating={isGenerating}
          inputPrompt={inputPrompt}
          messagesEndRef={messagesEndRef}
          setUserHasScrolledUp={setUserHasScrolledUp}
          handleBranchNavigate={handleBranchNavigate}
          handleBranchSelect={handleBranchSelect}
          handleCopyMessage={handleCopyMessage}
          editingMessageId={editingMessageId}
          setEditingMessageId={setEditingMessageId}
          editContent={editContent}
          setEditContent={setEditContent}
          handleEditSubmit={handleEditSubmit}
          handleTTS={handleTTS}
          speakingId={speakingId}
          setActiveArtifact={setActiveArtifact}
          setInputPrompt={setInputPrompt}
          onUploadClick={() => fileInputRef.current?.click()}
        />

        {/* Composer */}
        <div className="relative border-t border-border bg-background px-4 py-3">
          <div className="mx-auto max-w-3xl">
            <ChatHeader
              activePersona={activePersona}
              handleSelectPersona={handleSelectPersona}
              selectedModel={selectedModel}
              onModelSelect={onModelSelect}
              showSystemPromptModal={showSystemPromptModal}
              setShowSystemPromptModal={setShowSystemPromptModal}
              settings={settings}
              estimatedTokens={estimatedTokens}
              maxContextTokens={maxContextTokens}
              contextPercentage={contextPercentage}
              currentThread={currentThread}
              handleBranchSelect={handleBranchSelect}
              availableModels={availableModels}
            />

            <Composer
              inputPrompt={inputPrompt}
              setInputPrompt={setInputPrompt}
              isGenerating={isGenerating}
              attachments={attachments}
              availableModels={availableModels}
              handleFileUpload={handleFileUpload}
              removeAttachment={removeAttachment}
              handleSendPrompt={handleSendPrompt}
              handleStopStream={handleStopStream}
              onModelSelect={onModelSelect}
              handleSelectPersona={handleSelectPersona}
              onClearThread={handleClearThread}
              fileInputRef={fileInputRef}
              textareaRef={textareaRef}
            />

            <p className="mt-1.5 text-center text-[10px] text-muted-foreground/50">
              FreeChatium may produce inaccurate responses. Verify important
              information.
            </p>
          </div>
        </div>
      </div>

      {/* Right Area: Artifact Viewer */}
      {activeArtifact && (
        <div className="flex h-full w-1/2 flex-col">
          <ArtifactViewer
            code={activeArtifact.code}
            language={activeArtifact.language}
            onClose={() => setActiveArtifact(null)}
          />
        </div>
      )}

      {/* Modals */}
      {pendingPersonaConfig && (
        <PersonaConfigModal
          persona={getPersonaById(pendingPersonaConfig)}
          initialVariables={currentThread?.personaVariables}
          onSave={handleSavePersonaConfig}
          onCancel={() => setPendingPersonaConfig(null)}
        />
      )}
    </div>
  )
}
