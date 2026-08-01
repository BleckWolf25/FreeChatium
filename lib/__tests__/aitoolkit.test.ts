/**
 * @file aitoolkit.test.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Unit tests for AIToolkit pure JS/TS engine module.
 *
 * @description
 * Verifies that the pure engine entry point exports personas, model registries,
 * Puter wrappers, and document parsers correctly.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { describe, it, expect } from "vitest"
import * as AIToolkit from "../aitoolkit"

// ---------- TESTS: AIToolkit Engine Module
describe("AIToolkit Engine Module", () => {
  it("should export all core model registries", () => {
    expect(AIToolkit.ALL_MODELS).toBeDefined()
    expect(AIToolkit.ALL_MODELS.length).toBeGreaterThan(0)
  })

  it("should export pre-configured personas", () => {
    expect(AIToolkit.PERSONAS).toBeDefined()
    expect(AIToolkit.PERSONAS.length).toBeGreaterThan(0)
    expect(AIToolkit.getPersonaById("coder")).toBeDefined()
  })

  it("should export document parsing utilities", () => {
    expect(AIToolkit.parseFile).toBeDefined()
  })
})
