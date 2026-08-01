/**
 * @file route.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Next.js Edge API Route handler for OpenRouter chat streaming proxy.
 *
 * @description
 * Handles POST requests to proxy conversation messages to OpenRouter API, normalizes role order,
 * injects system prompts, validates API credentials, and streams Server-Sent Events back to the client.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { type NextRequest, NextResponse } from "next/server"

// ---------- CONFIGURATION
export const runtime = "edge"

// ---------- FUNCTION: POST (Route Handler)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      messages,
      model,
      apiKey: clientApiKey,
      temperature = 0.7,
      systemPrompt,
    } = body

    const apiKey = clientApiKey || process.env.OPENROUTER_API_KEY

    // ---------- GUARD: MISSING API KEY
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "OpenRouter API key is missing. Please provide an API key in settings or configure OPENROUTER_API_KEY on Vercel.",
        },
        { status: 401 }
      )
    }

    // ---------- MESSAGE FORMATTING AND SYSTEM PROMPT INJECTION
    let formattedMessages = [...messages]
    if (systemPrompt && typeof systemPrompt === "string") {
      if (
        formattedMessages.length === 0 ||
        formattedMessages[0].role !== "system"
      ) {
        formattedMessages.unshift({ role: "system", content: systemPrompt })
      }
    }

    // ---------- ROLE NORMALIZATION (CONSECUTIVE ROLE CONCATENATION)
    const normalizedMessages: Array<{ role: string; content: string }> = []
    for (const msg of formattedMessages) {
      const lastMsg = normalizedMessages[normalizedMessages.length - 1]
      if (lastMsg && lastMsg.role === msg.role) {
        lastMsg.content += "\n\n" + msg.content
      } else {
        normalizedMessages.push({ role: msg.role, content: msg.content })
      }
    }
    formattedMessages = normalizedMessages

    // ---------- OPENROUTER API REQUEST
    const openRouterRes = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer":
            req.headers.get("origin") || "https://freechatium.vercel.app",
          "X-Title": "FreeChatium Unified AI Workspace",
        },
        body: JSON.stringify({
          model: model || "deepseek/deepseek-r1",
          messages: formattedMessages,
          stream: true,
          temperature,
        }),
      }
    )

    // ---------- GUARD: OPENROUTER API ERROR RESPONSE
    if (!openRouterRes.ok) {
      const errText = await openRouterRes.text()
      return NextResponse.json(
        { error: `OpenRouter API Error (${openRouterRes.status}): ${errText}` },
        { status: openRouterRes.status }
      )
    }

    // ---------- RESPONSE STREAM TRANSFORMER
    const stream = new ReadableStream({
      async start(controller) {
        if (!openRouterRes.body) {
          controller.close()
          return
        }

        const reader = openRouterRes.body.getReader()
        const encoder = new TextEncoder()
        const decoder = new TextDecoder()

        try {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break

            const chunk = decoder.decode(value, { stream: true })
            const lines = chunk.split("\n")

            for (const line of lines) {
              const trimmed = line.trim()
              if (!trimmed || trimmed.startsWith(":")) continue
              if (trimmed === "data: [DONE]") {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"))
                break
              }

              if (trimmed.startsWith("data: ")) {
                try {
                  const dataJson = JSON.parse(trimmed.slice(6))
                  const deltaText = dataJson.choices?.[0]?.delta?.content || ""
                  if (deltaText) {
                    controller.enqueue(
                      encoder.encode(
                        `data: ${JSON.stringify({ text: deltaText })}\n\n`
                      )
                    )
                  }
                } catch {
                  controller.enqueue(encoder.encode(`${trimmed}\n\n`))
                }
              }
            }
          }
        } catch (err) {
          console.error("Streaming error:", err)
          controller.error(err)
        } finally {
          controller.close()
        }
      },
    })

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error: unknown) {
    const err = error as Error
    return NextResponse.json(
      {
        error:
          err?.message || "Internal Server Error in OpenRouter route handler.",
      },
      { status: 500 }
    )
  }
}
