/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * @file puter.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary SDK wrapper and client logic for Puter.js serverless AI services.
 *
 * @description
 * Manages Puter AI streaming chat requests, image generation (txt2img), text-to-speech (txt2speech),
 * dynamic model list fetching, authentication status, and error message formatting.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- TYPES & GLOBAL DECLARATIONS
declare global {
  interface Window {
    puter?: {
      quiet?: boolean
      ai: {
        chat: (
          prompt: string | Array<any>,
          options?: { model?: string; stream?: boolean }
        ) => Promise<any>
        txt2img: (
          prompt: string,
          optionsOrModel?: any
        ) => Promise<HTMLImageElement | string>
        listModels?: () => Promise<string[]>
      }
      auth: {
        isSignedIn: () => boolean
        getUser: () => Promise<any>
        signIn: () => Promise<any>
        signOut: () => void
      }
      kv: {
        get: (key: string) => Promise<string | null>
        set: (key: string, value: string) => Promise<void>
        del: (key: string) => Promise<void>
        list: () => Promise<string[]>
      }
      fs: {
        write: (path: string, content: string | Blob) => Promise<any>
        read: (path: string) => Promise<any>
      }
    }
  }
}

// ---------- FUNCTION: isPuterAvailable
export function isPuterAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.puter !== "undefined"
}

// ---------- FUNCTION: formatErrorMessage
export function formatErrorMessage(err: unknown): string {
  if (!err) return "An unknown error occurred."
  if (typeof err === "string") return err

  if (err instanceof Error) {
    if (err.message && typeof err.message === "string") {
      if (err.message === "Unauthorized") {
        return "Unauthorized (401): Please sign in to Puter using the button in the top bar to access Puter models."
      }
      return err.message
    }
    return err.name || "Error"
  }

  if (typeof err === "object") {
    const obj = err as Record<string, unknown>
    if (obj.status === 401 || obj.message === "Unauthorized") {
      return "Unauthorized (401): Please sign in to Puter using the button in the top bar to access Puter models."
    }
    if (typeof obj.message === "string") return obj.message
    if (typeof obj.error === "string") return obj.error
    if (typeof obj.error === "object" && obj.error !== null) {
      return formatErrorMessage(obj.error)
    }
    if (typeof obj.detail === "string") return obj.detail
    try {
      return JSON.stringify(err)
    } catch {
      return "An unparseable error object was thrown."
    }
  }
  return String(err)
}

// ---------- FUNCTION: puterChatStream
export async function puterChatStream(
  messages: Array<{ role: string; content: string | any[] }>,
  model: string,
  onChunk: (chunkText: string) => void
): Promise<string> {
  // ---------- GUARD: PUTER SDK AVAILABILITY
  if (!isPuterAvailable() || !window.puter) {
    throw new Error(
      "Puter SDK is not loaded. Please wait for Puter SDK script to load."
    )
  }

  try {
    let targetModel = model || "gpt-4o"
    if (targetModel === "claude-3-5-sonnet") {
      targetModel = "claude-3.5-sonnet"
    }

    let response: any
    try {
      response = await window.puter.ai.chat(messages, {
        model: targetModel,
        stream: true,
      })
    } catch (modelErr: any) {
      const errStr = formatErrorMessage(modelErr)
      if (errStr.includes("Model not found")) {
        response = await window.puter.ai.chat(messages, {
          model: "gpt-4o",
          stream: true,
        })
      } else {
        throw modelErr
      }
    }

    let fullText = ""
    if (response && typeof response[Symbol.asyncIterator] === "function") {
      for await (const chunk of response) {
        if (chunk?.type === "error") {
          throw new Error(chunk.message || "Puter AI stream error")
        }
        const text =
          chunk?.text ||
          (chunk?.type === "text" ? chunk.text : "") ||
          chunk?.message?.content ||
          (typeof chunk === "string" ? chunk : "")

        if (text) {
          fullText += text
          onChunk(text)
        }
      }
    } else if (typeof response === "string") {
      fullText = response
      onChunk(response)
    } else if (response?.text) {
      fullText = response.text
      onChunk(response.text)
    } else if (response?.message?.content) {
      const textStr =
        typeof response.message.content === "string"
          ? response.message.content
          : JSON.stringify(response.message.content)
      fullText = textStr
      onChunk(textStr)
    }

    return fullText
  } catch (err: unknown) {
    console.error("Puter AI error:", err)
    throw new Error(formatErrorMessage(err))
  }
}

// ---------- FUNCTION: fetchPuterModels
export async function fetchPuterModels(): Promise<
  Array<{ id: string; name: string; contextWindow?: number }>
> {
  if (isPuterAvailable() && (window.puter?.ai as any)?.listModels) {
    try {
      const models = await (window.puter?.ai as any).listModels()
      if (Array.isArray(models) && models.length > 0) {
        return models.map((m: any) => ({
          id: m.id || m.name,
          name: m.name || m.id,
          contextWindow: m.context || m.max_tokens || 128000,
        }))
      }
    } catch {
      // Fall through to REST API endpoint on Puter SDK error
    }
  }

  try {
    const res = await fetch("https://api.puter.com/puterai/chat/models/details")
    if (res.ok) {
      const rawData = await res.json()
      const data = Array.isArray(rawData) ? rawData : rawData.models

      if (Array.isArray(data) && data.length > 0) {
        return data.map((m: any) => ({
          id: m.id || m.name,
          name: m.name || m.id,
          contextWindow: m.context || m.max_tokens || 128000,
        }))
      }
    }
  } catch {
    // Return empty array on network failure
  }

  return []
}

// ---------- FUNCTION: puterGenerateImage
export async function puterGenerateImage(prompt: string): Promise<string> {
  // ---------- GUARD: PUTER SDK AVAILABILITY
  if (!isPuterAvailable() || !window.puter) {
    throw new Error("Puter SDK is not loaded.")
  }

  try {
    let result: HTMLImageElement | string
    try {
      result = await window.puter.ai.txt2img(prompt, { model: "flux-schnell" })
    } catch {
      try {
        result = await window.puter.ai.txt2img(prompt, { model: "flux" })
      } catch {
        result = await window.puter.ai.txt2img(prompt)
      }
    }

    if (typeof result === "string") {
      return result
    }
    if (result && (result as HTMLImageElement).src) {
      return (result as HTMLImageElement).src
    }
    throw new Error("Invalid image result returned from Puter AI txt2img.")
  } catch (err: unknown) {
    console.error("Puter txt2img error:", err)
    throw new Error(formatErrorMessage(err))
  }
}

// ---------- FUNCTION: puterTextToSpeech
export async function puterTextToSpeech(
  text: string
): Promise<HTMLAudioElement> {
  // ---------- GUARD: PUTER TTS AVAILABILITY
  if (
    !isPuterAvailable() ||
    !window.puter ||
    !(window.puter.ai as any).txt2speech
  ) {
    throw new Error("Puter TTS is not available.")
  }

  try {
    const audio = await (window.puter.ai as any).txt2speech(text)
    return audio as HTMLAudioElement
  } catch (err: unknown) {
    console.error("Puter txt2speech error:", err)
    throw new Error(formatErrorMessage(err))
  }
}

// ---------- FUNCTION: getPuterUser
export async function getPuterUser(): Promise<any | null> {
  // ---------- GUARD: PUTER SDK AVAILABILITY
  if (!isPuterAvailable() || !window.puter) return null
  try {
    if (window.puter.auth.isSignedIn()) {
      return await window.puter.auth.getUser().catch(() => null)
    }
  } catch (e) {
    console.warn("Failed to fetch Puter user:", e)
  }
  return null
}

// ---------- FUNCTION: puterSignIn
export async function puterSignIn(): Promise<any | null> {
  // ---------- GUARD: PUTER SDK AVAILABILITY
  if (!isPuterAvailable() || !window.puter) return null
  try {
    return await window.puter.auth.signIn()
  } catch (e) {
    console.error("Puter sign in error:", e)
    throw new Error(formatErrorMessage(e))
  }
}

// ---------- FUNCTION: puterSignOut
export function puterSignOut(): void {
  // ---------- GUARD: PUTER SDK AVAILABILITY
  if (!isPuterAvailable() || !window.puter) return
  try {
    window.puter.auth.signOut()
  } catch (e) {
    console.warn("Puter sign out error:", e)
  }
}
