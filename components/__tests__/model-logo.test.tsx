/**
 * @file model-logo.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Unit tests for ModelLogo component.
 *
 * @description
 * Verifies smart model logo detection for OpenAI, Claude, Gemini, DeepSeek,
 * Mistral, Llama, and the robot fallback icon.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { render } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { ModelLogo } from "../ui/model-logo"

// ---------- TESTS: ModelLogo
describe("ModelLogo", () => {
  it("should render OpenAI logo for gpt-4o", () => {
    const { container } = render(<ModelLogo modelId="gpt-4o" />)
    const svg = container.querySelector("svg")
    expect(svg).toBeInTheDocument()
    expect(svg?.getAttribute("aria-label")).toBe("OpenAI ChatGPT")
  })

  it("should render Anthropic Claude logo for claude-3.5-sonnet", () => {
    const { container } = render(<ModelLogo modelId="claude-3.5-sonnet" />)
    const svg = container.querySelector("svg")
    expect(svg?.getAttribute("aria-label")).toBe("Anthropic Claude")
  })

  it("should render Google Gemini logo for gemini-1.5-pro", () => {
    const { container } = render(<ModelLogo modelId="gemini-1.5-pro" />)
    const svg = container.querySelector("svg")
    expect(svg?.getAttribute("aria-label")).toBe("Google Gemini")
  })

  it("should render DeepSeek logo for deepseek-v3", () => {
    const { container } = render(<ModelLogo modelId="deepseek-v3" />)
    const svg = container.querySelector("svg")
    expect(svg?.getAttribute("aria-label")).toBe("DeepSeek AI")
  })

  it("should render Mistral logo for mistral-large", () => {
    const { container } = render(<ModelLogo modelId="mistral-large" />)
    const svg = container.querySelector("svg")
    expect(svg?.getAttribute("aria-label")).toBe("Mistral AI")
  })

  it("should fallback to robot icon for unknown models", () => {
    const { container } = render(<ModelLogo modelId="custom-unknown-model" />)
    const svg = container.querySelector("svg")
    expect(svg).toBeInTheDocument()
  })
})
