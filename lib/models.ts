/**
 * @file models.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Model registry and dynamic fetcher utilities for Puter and OpenRouter AI models.
 *
 * @description
 * Defines provider categories, model metadata structures, static registries for Puter and OpenRouter models,
 * and handles dynamic model discovery, modality classification, and pricing normalization.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- TYPES & INTERFACES
export type ProviderType = "puter" | "openrouter"

export type ModelCategory =
  | "all"
  | "reasoning"
  | "vision"
  | "code"
  | "fast"
  | "free"
  | "image_gen"
  | "agentic"
  | "open_weights"
  | "long_context"

export interface ModelInfo {
  id: string
  name: string
  provider: ProviderType
  description: string
  contextWindow?: number
  category: ModelCategory[]
  isFree?: boolean
  recommended?: boolean
  toolCall?: boolean
  openWeights?: boolean
}

// ---------- CONSTANTS: PUTER MODEL REGISTRY
export const PUTER_MODELS: ModelInfo[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o (Puter Zero-Key)",
    provider: "puter",
    description:
      "Flagship high-intelligence multi-modal model via Puter client gateway.",
    contextWindow: 128000,
    category: ["vision", "reasoning", "code", "all"],
    isFree: true,
    recommended: true,
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini (Puter)",
    provider: "puter",
    description:
      "Fast, lightweight multi-modal model for high-throughput task automation.",
    contextWindow: 128000,
    category: ["fast", "vision", "free", "all"],
    isFree: true,
  },
  {
    id: "claude-3.5-sonnet",
    name: "Claude 3.5 Sonnet (Puter)",
    provider: "puter",
    description:
      "Industry-leading model for complex reasoning, coding, and document analysis.",
    contextWindow: 200000,
    category: ["reasoning", "code", "vision", "all"],
    isFree: true,
    recommended: true,
  },
  {
    id: "deepseek-chat",
    name: "DeepSeek V3 (Puter)",
    provider: "puter",
    description:
      "State-of-the-art open model with exceptional math, logic, and coding power.",
    contextWindow: 64000,
    category: ["code", "reasoning", "fast", "free", "all"],
    isFree: true,
    recommended: true,
  },
  {
    id: "deepseek-reasoner",
    name: "DeepSeek R1 (Puter)",
    provider: "puter",
    description:
      "Advanced chain-of-thought reasoning model with full step-by-step logic trace.",
    contextWindow: 64000,
    category: ["reasoning", "code", "free", "all"],
    isFree: true,
    recommended: true,
  },
  {
    id: "llama-3.3-70b-instruct",
    name: "Llama 3.3 70B (Puter)",
    provider: "puter",
    description:
      "Meta's premier open weight model for general conversation and instructions.",
    contextWindow: 128000,
    category: ["fast", "free", "all"],
    isFree: true,
  },
  {
    id: "mistral-large-latest",
    name: "Mistral Large (Puter)",
    provider: "puter",
    description:
      "Mistral's top tier reasoning model with strong multi-lingual support.",
    contextWindow: 128000,
    category: ["reasoning", "all"],
    isFree: true,
  },
  {
    id: "puter-txt2img",
    name: "Puter Image Generator (FLUX / SD)",
    provider: "puter",
    description: "Direct client-side text-to-image generation engine.",
    category: ["image_gen", "free", "all"],
    isFree: true,
    recommended: true,
  },
]

// ---------- CONSTANTS: OPENROUTER MODEL REGISTRY
export const OPENROUTER_MODELS: ModelInfo[] = [
  {
    id: "deepseek/deepseek-r1",
    name: "DeepSeek R1 (OpenRouter)",
    provider: "openrouter",
    description:
      "Full open-weights reasoning model with chain-of-thought benchmark dominance.",
    contextWindow: 164000,
    category: ["reasoning", "code", "all"],
    recommended: true,
  },
  {
    id: "anthropic/claude-3.5-sonnet",
    name: "Claude 3.5 Sonnet (OpenRouter)",
    provider: "openrouter",
    description:
      "Anthropic's top model for advanced coding, vision, and precise instruction following.",
    contextWindow: 200000,
    category: ["reasoning", "code", "vision", "all"],
    recommended: true,
  },
  {
    id: "openai/gpt-4o-2024-11-20",
    name: "GPT-4o (OpenRouter)",
    provider: "openrouter",
    description: "OpenAI's flagship multi-modal conversational model.",
    contextWindow: 128000,
    category: ["vision", "code", "all"],
  },
  {
    id: "openai/o3-mini",
    name: "OpenAI o3-mini (OpenRouter)",
    provider: "openrouter",
    description:
      "High-speed reasoning model optimized for STEM and software architecture.",
    contextWindow: 200000,
    category: ["reasoning", "code", "all"],
    recommended: true,
  },
  {
    id: "qwen/qwen-2.5-coder-32b-instruct",
    name: "Qwen 2.5 Coder 32B (OpenRouter)",
    provider: "openrouter",
    description:
      "Specialized code generation engine trained on multi-lingual codebases.",
    contextWindow: 128000,
    category: ["code", "all"],
  },
  {
    id: "meta-llama/llama-3.3-70b-instruct",
    name: "Llama 3.3 70B (OpenRouter)",
    provider: "openrouter",
    description: "Open-weights flagship model with high token throughput.",
    contextWindow: 128000,
    category: ["fast", "all"],
  },
  {
    id: "google/gemini-2.0-flash-001",
    name: "Gemini 2.0 Flash (OpenRouter)",
    provider: "openrouter",
    description:
      "Ultra-fast multi-modal model with huge context window support.",
    contextWindow: 1000000,
    category: ["fast", "vision", "all"],
  },
  {
    id: "black-forest-labs/flux-1-schnell",
    name: "FLUX.1 Schnell (OpenRouter Image)",
    provider: "openrouter",
    description: "State of the art real-time text to image generator.",
    category: ["image_gen", "all"],
  },
  {
    id: "deepseek/deepseek-chat",
    name: "DeepSeek V3 (OpenRouter)",
    provider: "openrouter",
    description:
      "DeepSeek V3 non-thinking mode for high speed conversational responses.",
    contextWindow: 64000,
    category: ["code", "fast", "all"],
  },
  {
    id: "mistralai/mistral-small-24b-instruct-2501",
    name: "Mistral Small 24B (OpenRouter)",
    provider: "openrouter",
    description:
      "Compact instruction tuned model for rapid code and text processing.",
    contextWindow: 32000,
    category: ["fast", "all"],
  },
]

// ---------- CONSTANTS: COMBINED REGISTRY & DEFAULTS
export const ALL_MODELS: ModelInfo[] = [...PUTER_MODELS, ...OPENROUTER_MODELS]

export const DEFAULT_PUTER_MODEL: ModelInfo = PUTER_MODELS[0]!
export const DEFAULT_OPENROUTER_MODEL: ModelInfo = OPENROUTER_MODELS[0]!

// ---------- FUNCTION: loadDynamicPuterModels
export async function loadDynamicPuterModels(): Promise<ModelInfo[]> {
  try {
    const res = await fetch("https://api.puter.com/puterai/chat/models/details")
    if (res.ok) {
      const rawData = await res.json()
      const rawModels = Array.isArray(rawData) ? rawData : rawData.models

      if (Array.isArray(rawModels) && rawModels.length > 0) {
        const dynamicModels: ModelInfo[] = rawModels.map(
          (
            m: any /* eslint-disable-line @typescript-eslint/no-explicit-any */
          ) => {
            const id = String(m.id || m.name || "")
            const lowerId = id.toLowerCase()
            const categories: ModelCategory[] = ["all", "free"]

            const inputMods: string[] = Array.isArray(m.modalities?.input)
              ? m.modalities.input
              : []
            const outputMods: string[] = Array.isArray(m.modalities?.output)
              ? m.modalities.output
              : []

            // 1. Image Generation
            const isImageGen =
              outputMods.includes("image") ||
              lowerId.includes("txt2img") ||
              lowerId.includes("flux") ||
              lowerId.includes("sdxl") ||
              lowerId.includes("dall-e") ||
              lowerId.includes("midjourney") ||
              lowerId.includes("stable-diffusion") ||
              lowerId.includes("image-preview") ||
              lowerId.includes("image-gen")
            if (isImageGen) {
              categories.push("image_gen")
            }

            // 2. Vision (Precise modality check + visual keywords)
            const hasVision =
              inputMods.includes("image") ||
              inputMods.includes("video") ||
              inputMods.includes("pdf") ||
              lowerId.includes("vision") ||
              lowerId.includes("vl") ||
              lowerId.includes("qvq") ||
              lowerId.includes("omni") ||
              lowerId.includes("ocr") ||
              lowerId.includes("pixtral") ||
              lowerId.includes("cliptagger")
            if (hasVision && !categories.includes("vision")) {
              categories.push("vision")
            }

            // 3. Code (Precise coding-tuned model detection)
            const isCode =
              lowerId.includes("code") ||
              lowerId.includes("coder") ||
              lowerId.includes("codestral") ||
              lowerId.includes("codex") ||
              lowerId.includes("starcoder") ||
              lowerId.includes("kat-coder") ||
              lowerId.includes("seed-2.0-code") ||
              lowerId.includes("qwen3-coder") ||
              lowerId.includes("qwen2.5-coder") ||
              lowerId.includes("deepseek-v4") ||
              lowerId.includes("deepseek-chat") ||
              lowerId.includes("claude-sonnet") ||
              lowerId.includes("gpt-4o") ||
              lowerId.includes("gpt-5")
            if (isCode && !categories.includes("code")) {
              categories.push("code")
            }

            // 4. Fast (Precise fast/lite/flash model detection)
            const isFast =
              lowerId.includes("flash") ||
              lowerId.includes("lite") ||
              lowerId.includes("mini") ||
              lowerId.includes("fast") ||
              lowerId.includes("nano") ||
              lowerId.includes("haiku") ||
              lowerId.includes("turbo") ||
              lowerId.includes("0.6b") ||
              lowerId.includes("1.7b") ||
              lowerId.includes("3b") ||
              lowerId.includes("4b") ||
              lowerId.includes("7b") ||
              lowerId.includes("8b") ||
              lowerId.includes("11b") ||
              lowerId.includes("12b") ||
              lowerId.includes("14b")
            if (isFast && !categories.includes("fast")) {
              categories.push("fast")
            }

            // 5. Reasoning (Precise reasoning/thinking detection, excluding non-reasoning variants)
            const isExplicitNonReasoning =
              lowerId.includes("non-reasoning") || lowerId.includes("non-think")
            const isReasoning =
              !isExplicitNonReasoning &&
              (lowerId.includes("reason") ||
                lowerId.includes("r1") ||
                lowerId.includes("o1") ||
                lowerId.includes("o3") ||
                lowerId.includes("thinking") ||
                lowerId.includes("thinker") ||
                lowerId.includes("qvq") ||
                lowerId.includes("qwq") ||
                lowerId.includes("claude-3.5") ||
                lowerId.includes("claude-3.7") ||
                lowerId.includes("claude-4") ||
                lowerId.includes("claude-5") ||
                lowerId.includes("gpt-4o") ||
                lowerId.includes("gpt-5") ||
                lowerId.includes("deepresearch") ||
                lowerId.includes("gemini-2.5-pro") ||
                lowerId.includes("gemini-3.1-pro") ||
                lowerId.includes("mirothinker"))
            if (isReasoning && !categories.includes("reasoning")) {
              categories.push("reasoning")
            }

            // 6. Agentic (Tool use / function calling)
            const isAgentic =
              m.tool_call === true ||
              lowerId.includes("tool") ||
              lowerId.includes("agent")
            if (isAgentic) {
              categories.push("agentic")
            }

            // 7. Open Weights (Open source weights)
            const isOpenWeights =
              m.open_weights === true ||
              lowerId.includes("llama") ||
              lowerId.includes("qwen") ||
              lowerId.includes("mistral") ||
              lowerId.includes("deepseek") ||
              lowerId.includes("gemma") ||
              lowerId.includes("free")
            if (isOpenWeights) {
              categories.push("open_weights")
            }

            // 8. Long Context (>= 128k context window)
            const ctxWindow = m.context || m.max_tokens || 128000
            if (ctxWindow >= 128000) {
              categories.push("long_context")
            }

            const providerName = m.provider
              ? String(m.provider).toUpperCase()
              : "AI"

            const isRecommended =
              lowerId.includes("gpt-4o") ||
              lowerId.includes("gpt-5") ||
              lowerId.includes("claude-sonnet") ||
              lowerId.includes("claude-3.5") ||
              lowerId.includes("deepseek-v4") ||
              lowerId.includes("gemini-2.5-flash") ||
              lowerId.includes("gemini-3") ||
              lowerId.includes("qwen3.5-plus") ||
              lowerId.includes("grok-4")

            return {
              id,
              name: m.name || id,
              provider: "puter" as const,
              description: `Via Puter Zero-Key Gateway (${providerName}).`,
              contextWindow: ctxWindow,
              category: categories,
              isFree: true,
              recommended: isRecommended,
              toolCall: m.tool_call === true,
              openWeights: m.open_weights === true,
            }
          }
        )

        // Add Puter image generator if not present
        if (!dynamicModels.some((m) => m.id === "puter-txt2img")) {
          dynamicModels.push({
            id: "puter-txt2img",
            name: "Puter Image Generator (FLUX / SD)",
            provider: "puter",
            description: "Direct client-side text-to-image generation engine.",
            category: ["image_gen", "free", "all"],
            isFree: true,
            recommended: true,
          })
        }

        return dynamicModels
      }
    }
  } catch (err) {
    console.warn(
      "Failed to load dynamic Puter models, using default registry:",
      err
    )
  }
  return PUTER_MODELS
}

// ---------- FUNCTION: loadDynamicOpenRouterModels
export async function loadDynamicOpenRouterModels(): Promise<ModelInfo[]> {
  try {
    const res = await fetch("https://openrouter.ai/api/v1/models")
    if (res.ok) {
      const rawData = await res.json()
      const rawModels = rawData.data

      if (Array.isArray(rawModels) && rawModels.length > 0) {
        const dynamicModels: ModelInfo[] = rawModels.map(
          (
            m: any /* eslint-disable-line @typescript-eslint/no-explicit-any */
          ) => {
            const id = String(m.id || "")
            const lowerId = id.toLowerCase()
            const categories: ModelCategory[] = ["all"]

            // Check pricing to see if free
            const isFree =
              m.pricing?.prompt === "0" && m.pricing?.completion === "0"
            if (isFree) {
              categories.push("free")
            }

            const inputMods: string[] = Array.isArray(
              m.architecture?.input_modalities
            )
              ? m.architecture.input_modalities
              : []
            const outputMods: string[] = Array.isArray(
              m.architecture?.output_modalities
            )
              ? m.architecture.output_modalities
              : []

            // 1. Image Generation
            const isImageGen =
              outputMods.includes("image") ||
              lowerId.includes("txt2img") ||
              lowerId.includes("flux") ||
              lowerId.includes("sdxl") ||
              lowerId.includes("dall-e") ||
              lowerId.includes("midjourney") ||
              lowerId.includes("stable-diffusion") ||
              lowerId.includes("image-preview") ||
              lowerId.includes("image-gen")
            if (isImageGen) {
              categories.push("image_gen")
            }

            // 2. Vision
            const hasVision =
              inputMods.includes("image") ||
              inputMods.includes("video") ||
              inputMods.includes("pdf") ||
              lowerId.includes("vision") ||
              lowerId.includes("vl") ||
              lowerId.includes("qvq") ||
              lowerId.includes("omni") ||
              lowerId.includes("ocr") ||
              lowerId.includes("pixtral") ||
              lowerId.includes("cliptagger")
            if (hasVision && !categories.includes("vision")) {
              categories.push("vision")
            }

            // 3. Code
            const isCode =
              lowerId.includes("code") ||
              lowerId.includes("coder") ||
              lowerId.includes("codestral") ||
              lowerId.includes("codex") ||
              lowerId.includes("starcoder") ||
              lowerId.includes("kat-coder") ||
              lowerId.includes("seed-2.0-code") ||
              lowerId.includes("qwen3-coder") ||
              lowerId.includes("qwen2.5-coder") ||
              lowerId.includes("deepseek-v4") ||
              lowerId.includes("deepseek-chat") ||
              lowerId.includes("claude-sonnet") ||
              lowerId.includes("gpt-4o") ||
              lowerId.includes("gpt-5")
            if (isCode && !categories.includes("code")) {
              categories.push("code")
            }

            // 4. Fast
            const isFast =
              lowerId.includes("flash") ||
              lowerId.includes("lite") ||
              lowerId.includes("mini") ||
              lowerId.includes("fast") ||
              lowerId.includes("nano") ||
              lowerId.includes("haiku") ||
              lowerId.includes("turbo") ||
              lowerId.includes("0.6b") ||
              lowerId.includes("1.7b") ||
              lowerId.includes("3b") ||
              lowerId.includes("4b") ||
              lowerId.includes("7b") ||
              lowerId.includes("8b") ||
              lowerId.includes("11b") ||
              lowerId.includes("12b") ||
              lowerId.includes("14b")
            if (isFast && !categories.includes("fast")) {
              categories.push("fast")
            }

            // 5. Reasoning
            const isExplicitNonReasoning =
              lowerId.includes("non-reasoning") || lowerId.includes("non-think")
            const isReasoning =
              !isExplicitNonReasoning &&
              (lowerId.includes("reason") ||
                lowerId.includes("r1") ||
                lowerId.includes("o1") ||
                lowerId.includes("o3") ||
                lowerId.includes("thinking") ||
                lowerId.includes("thinker") ||
                lowerId.includes("qvq") ||
                lowerId.includes("qwq") ||
                lowerId.includes("claude-3.5") ||
                lowerId.includes("claude-3.7") ||
                lowerId.includes("claude-4") ||
                lowerId.includes("claude-5") ||
                lowerId.includes("gpt-4o") ||
                lowerId.includes("gpt-5") ||
                lowerId.includes("deepresearch") ||
                lowerId.includes("gemini-2.5-pro") ||
                lowerId.includes("gemini-3.1-pro") ||
                lowerId.includes("mirothinker") ||
                m.architecture?.instruct_type === "reasoning" ||
                m.supported_parameters?.includes("reasoning_effort"))
            if (isReasoning && !categories.includes("reasoning")) {
              categories.push("reasoning")
            }

            // 6. Agentic
            const isAgentic =
              m.architecture?.instruct_type === "agent" ||
              lowerId.includes("tool") ||
              lowerId.includes("agent") ||
              m.supported_parameters?.includes("tools")
            if (isAgentic) {
              categories.push("agentic")
            }

            // 7. Open Weights
            const isOpenWeights =
              lowerId.includes("llama") ||
              lowerId.includes("qwen") ||
              lowerId.includes("mistral") ||
              lowerId.includes("deepseek") ||
              lowerId.includes("gemma")
            if (isOpenWeights) {
              categories.push("open_weights")
            }

            // 8. Long Context
            const ctxWindow = m.context_length || 128000
            if (ctxWindow >= 128000) {
              categories.push("long_context")
            }

            const isRecommended =
              lowerId.includes("gpt-4o") ||
              lowerId.includes("gpt-5") ||
              lowerId.includes("claude-sonnet") ||
              lowerId.includes("claude-3.5") ||
              lowerId.includes("deepseek-v4") ||
              lowerId.includes("deepseek-r1") ||
              lowerId.includes("gemini-2.5-flash") ||
              lowerId.includes("gemini-3") ||
              lowerId.includes("qwen3.5-plus") ||
              lowerId.includes("grok-4")

            return {
              id,
              name: m.name || id,
              provider: "openrouter" as const,
              description:
                m.description || "Fetched dynamically from OpenRouter.",
              contextWindow: ctxWindow,
              category: categories,
              isFree: isFree,
              recommended: isRecommended,
              toolCall: isAgentic,
              openWeights: isOpenWeights,
            }
          }
        )

        return dynamicModels
      }
    }
  } catch (err) {
    console.warn(
      "Failed to load dynamic OpenRouter models, using default registry:",
      err
    )
  }
  return OPENROUTER_MODELS
}
