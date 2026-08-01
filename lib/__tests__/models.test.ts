/**
 * @file models.test.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Unit tests for the models module.
 *
 * @description
 * Validates ALL_MODELS registry integrity, provider separation,
 * category classifications, and default model constants.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { describe, it, expect } from "vitest"
import {
  ALL_MODELS,
  PUTER_MODELS,
  OPENROUTER_MODELS,
  DEFAULT_PUTER_MODEL,
  DEFAULT_OPENROUTER_MODEL,
  type ModelInfo,
} from "../models"

// ---------- TESTS: models registry
describe("models registry", () => {
  it("should export non-empty model lists", () => {
    expect(PUTER_MODELS.length).toBeGreaterThan(0)
    expect(OPENROUTER_MODELS.length).toBeGreaterThan(0)
    expect(ALL_MODELS.length).toEqual(
      PUTER_MODELS.length + OPENROUTER_MODELS.length
    )
  })

  it("should have valid DEFAULT_PUTER_MODEL and DEFAULT_OPENROUTER_MODEL", () => {
    expect(DEFAULT_PUTER_MODEL).toBeDefined()
    expect(DEFAULT_PUTER_MODEL.provider).toBe("puter")
    expect(DEFAULT_OPENROUTER_MODEL).toBeDefined()
    expect(DEFAULT_OPENROUTER_MODEL.provider).toBe("openrouter")
  })

  it("should ensure every model has required fields", () => {
    ALL_MODELS.forEach((model: ModelInfo) => {
      expect(model.id).toBeTruthy()
      expect(model.name).toBeTruthy()
      expect(["puter", "openrouter"]).toContain(model.provider)
      expect(model.description).toBeTruthy()
      expect(Array.isArray(model.category)).toBe(true)
      expect(model.category.length).toBeGreaterThan(0)
      expect(model.category).toContain("all")
    })
  })

  it("should ensure model IDs are unique across registry", () => {
    const ids = ALL_MODELS.map((m) => m.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it("should ensure all Puter models are marked free", () => {
    PUTER_MODELS.forEach((m) => {
      expect(m.isFree).toBe(true)
    })
  })

  it("should load dynamic Puter models asynchronously", async () => {
    const { loadDynamicPuterModels } = await import("../models")
    const dynamicModels = await loadDynamicPuterModels()
    expect(Array.isArray(dynamicModels)).toBe(true)
    expect(dynamicModels.length).toBeGreaterThan(0)
  })
})
