/**
 * @file model-logo.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Dynamic AI model provider SVG logo rendering component.
 *
 * @description
 * Inspects model ID strings and renders corresponding brand SVG vector logos (OpenAI, Anthropic Claude,
 * Google Gemini, DeepSeek, Qwen, xAI Grok, Mistral, Meta Llama, etc.) with size and color options.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { Bot } from "lucide-react"

// ---------- INTERFACES
interface ModelLogoProps {
  modelId?: string
  className?: string
  size?: "sm" | "md" | "lg"
}

// ---------- COMPONENT: ModelLogo
export function ModelLogo({
  modelId = "",
  className = "",
  size = "md",
}: ModelLogoProps) {
  const id = modelId.toLowerCase()

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  }[size]

  // ---------- OPENAI / CHATGPT LOGO
  if (
    id.includes("gpt") ||
    id.includes("openai") ||
    id.includes("o1") ||
    id.includes("o3")
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-emerald-400 ${className}`}
        aria-label="OpenAI ChatGPT"
      >
        <title>OpenAI ChatGPT</title>
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7466-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7968.7968 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4707 4.4707 0 0 1-.5355-3.0137l.142.0852 4.783 2.7582a.7968.7968 0 0 0 .791 0l5.8338-3.3684v2.3324a.0758.0758 0 0 1-.0332.0616l-4.8351 2.7914a4.504 4.504 0 0 1-6.146-1.6467zm-1.2282-10.452a4.4755 4.4755 0 0 1 2.341-1.9729l-.0047.1611v5.5163a.7968.7968 0 0 0 .3927.6813l5.8338 3.3684-2.02 1.1686a.0758.0758 0 0 1-.0711 0l-4.8351-2.7914a4.504 4.504 0 0 1-1.6366-6.1313zm16.5965 2.732-5.8338-3.3684 2.02-1.1685a.0758.0758 0 0 1 .0711 0l4.8351 2.7913a4.5088 4.5088 0 0 1-.6066 8.1042v-5.6775a.792.792 0 0 0-.4858-.6812zm2.0674-3.5684l-.1419-.0852-4.783-2.7582a.7968.7968 0 0 0-.791 0l-5.8338 3.3684V5.4373a.0758.0758 0 0 1 .0332-.0616l4.8351-2.7914a4.504 4.504 0 0 1 6.6815 4.6613zM8.3061 12.863l-2.02-1.1638a.0758.0758 0 0 1-.038-.052V6.0645a4.504 4.504 0 0 1 7.3709-3.4537l-.1419.0804-4.7783 2.7582a.7968.7968 0 0 0-.3927.6813v6.7322zm1.6114-2.128 2.8717-1.6586 2.8717 1.6586v3.3172l-2.8717 1.6586-2.8717-1.6586v-3.3172z" />
      </svg>
    )
  }

  // ---------- ANTHROPIC CLAUDE LOGO
  if (
    id.includes("claude") ||
    id.includes("anthropic") ||
    id.includes("fable")
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-amber-500 ${className}`}
        aria-label="Anthropic Claude"
      >
        <title>Anthropic Claude</title>
        <path d="M17.472 4.417h-3.447l6.634 15.166h3.447L17.472 4.417zm-10.944 0L.007 19.583h3.447l1.391-3.18h6.702l1.39 3.18h3.448L9.975 4.417H6.528zm.39 3.518l2.25 5.143H5.666l2.252-5.143z" />
      </svg>
    )
  }

  // ---------- GOOGLE GEMINI LOGO
  if (id.includes("gemini") || id.includes("google") || id.includes("gemma")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-cyan-400 ${className}`}
        aria-label="Google Gemini"
      >
        <title>Google Gemini</title>
        <path d="M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12z" />
      </svg>
    )
  }

  // ---------- DEEPSEEK AI LOGO
  if (id.includes("deepseek") || id.includes("doctor-shotgun")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-blue-400 ${className}`}
        aria-label="DeepSeek AI"
      >
        <title>DeepSeek AI</title>
        <path
          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    )
  }

  // ---------- QWEN / ALIBABA LOGO
  if (
    id.includes("qwen") ||
    id.includes("qwq") ||
    id.includes("qvq") ||
    id.includes("alibaba")
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-fuchsia-400 ${className}`}
        aria-label="Alibaba Qwen"
      >
        <title>Alibaba Qwen</title>
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 16a6 6 0 1 1 6-6 6 6 0 0 1-6 6z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  }

  // ---------- XAI GROK LOGO
  if (id.includes("grok") || id.includes("x-ai") || id.includes("xai")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-slate-200 ${className}`}
        aria-label="xAI Grok"
      >
        <title>xAI Grok</title>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  }

  // ---------- MISTRAL AI LOGO
  if (
    id.includes("mistral") ||
    id.includes("mixtral") ||
    id.includes("codestral") ||
    id.includes("pixtral")
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-orange-500 ${className}`}
        aria-label="Mistral AI"
      >
        <title>Mistral AI</title>
        <path d="M3 3h4v4H3V3zm7 0h4v4h-4V3zm7 0h4v4h-4V3zM3 10h4v4H3v-4zm7 0h4v4h-4v-4zm7 0h4v4h-4v-4zM3 17h4v4H3v-4zm7 0h4v4h-4v-4zm7 0h4v4h-4v-4z" />
      </svg>
    )
  }

  // ---------- META LLAMA LOGO
  if (id.includes("llama") || id.includes("meta")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-indigo-400 ${className}`}
        aria-label="Meta Llama"
      >
        <title>Meta Llama</title>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-13h4v2h-4zm0 4h4v6h-4z" />
      </svg>
    )
  }

  // ---------- IMAGE GENERATOR LOGO
  if (
    id.includes("txt2img") ||
    id.includes("flux") ||
    id.includes("sdxl") ||
    id.includes("stable-diffusion") ||
    id.includes("image") ||
    id.includes("midjourney") ||
    id.includes("dall-e")
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${sizeClasses} text-rose-400 ${className}`}
        aria-label="Image Generator"
      >
        <title>Image Generator</title>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    )
  }

  // ---------- BYTEDANCE LOGO
  if (
    id.includes("bytedance") ||
    id.includes("seed") ||
    id.includes("skylark")
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-pink-500 ${className}`}
        aria-label="ByteDance Seed"
      >
        <title>ByteDance Seed</title>
        <path d="M12 2L2 19h20L12 2zm0 4l6.5 11h-13L12 6z" />
      </svg>
    )
  }

  // ---------- MOONSHOT KIMI LOGO
  if (id.includes("kimi") || id.includes("moonshot")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-violet-400 ${className}`}
        aria-label="Moonshot Kimi"
      >
        <title>Moonshot Kimi</title>
        <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a7 7 0 1 1-7.54-7.54C12.92 3.04 12.46 3 12 3z" />
      </svg>
    )
  }

  // ---------- COHERE LOGO
  if (id.includes("cohere") || id.includes("command")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-teal-400 ${className}`}
        aria-label="Cohere"
      >
        <title>Cohere</title>
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  }

  // ---------- NVIDIA LOGO
  if (id.includes("nvidia") || id.includes("nemotron")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-lime-400 ${className}`}
        aria-label="NVIDIA Nemotron"
      >
        <title>NVIDIA Nemotron</title>
        <path d="M4 4h16v16H4V4zm4 4v8l8-4-8-4z" />
      </svg>
    )
  }

  // ---------- MICROSOFT PHI LOGO
  if (id.includes("phi") || id.includes("microsoft")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses} text-sky-400 ${className}`}
        aria-label="Microsoft Phi"
      >
        <title>Microsoft Phi</title>
        <path d="M2 2h9v9H2V2zm11 0h9v9h-9V2zM2 13h9v9H2v-9zm11 0h9v9h-9v-9z" />
      </svg>
    )
  }

  // ---------- DEFAULT BOT FALLBACK
  return <Bot className={`${sizeClasses} text-emerald-400 ${className}`} />
}
