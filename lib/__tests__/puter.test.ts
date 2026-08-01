/**
 * @file puter.test.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Unit tests for Puter helpers and error message formatter.
 *
 * @description
 * Tests formatErrorMessage under all edge cases: standard Error, string,
 * nested error objects, HTTP status objects, null/undefined, and circular structures.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { describe, it, expect } from "vitest"
import { formatErrorMessage, isPuterAvailable } from "../puter"

// ---------- TESTS: formatErrorMessage
describe("formatErrorMessage", () => {
  it("should handle null and undefined safely", () => {
    expect(formatErrorMessage(null)).toBe("An unknown error occurred.")
    expect(formatErrorMessage(undefined)).toBe("An unknown error occurred.")
  })

  it("should return plain string error directly", () => {
    expect(formatErrorMessage("Custom error message")).toBe(
      "Custom error message"
    )
  })

  it("should extract message from standard Error instance", () => {
    const err = new Error("Network timeout")
    expect(formatErrorMessage(err)).toBe("Network timeout")
  })

  it("should extract message from object with message property", () => {
    const err = { message: "Invalid request" }
    expect(formatErrorMessage(err)).toBe("Invalid request")
  })

  it("should format 401 Unauthorized object as helpful login prompt", () => {
    const err = { status: 401, message: "Unauthorized" }
    expect(formatErrorMessage(err)).toContain("Unauthorized (401)")
  })

  it("should extract message from object with error property", () => {
    const err = { error: "Rate limit exceeded" }
    expect(formatErrorMessage(err)).toBe("Rate limit exceeded")
  })

  it("should extract message from nested error object", () => {
    const err = { error: { message: "Nested payload error" } }
    expect(formatErrorMessage(err)).toBe("Nested payload error")
  })

  it("should stringify generic object without message field", () => {
    const err = { code: 404, detail: "Not found" }
    expect(formatErrorMessage(err)).toBe("Not found")
  })

  it("should fallback gracefully for circular objects", () => {
    const circularObj: Record<string, unknown> = {}
    circularObj.self = circularObj
    expect(formatErrorMessage(circularObj)).toBe(
      "An unparseable error object was thrown."
    )
  })
})

// ---------- TESTS: isPuterAvailable
describe("isPuterAvailable", () => {
  it("should return false in node test environment when window.puter is undefined", () => {
    expect(isPuterAvailable()).toBe(false)
  })
})

// ---------- TESTS: fetchPuterModels
describe("fetchPuterModels", () => {
  it("should return empty array or fallback gracefully when offline", async () => {
    const { fetchPuterModels } = await import("../puter")
    const models = await fetchPuterModels()
    expect(Array.isArray(models)).toBe(true)
  })
})
