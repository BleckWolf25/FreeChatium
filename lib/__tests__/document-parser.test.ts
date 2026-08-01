/**
 * @file document-parser.test.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Unit tests for document parser module.
 *
 * @description
 * Verifies file parsing logic for images, JSON files, text files, and CSV files.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { describe, it, expect } from "vitest"
import { parseFile } from "../document-parser"

// ---------- TESTS: parseFile
describe("parseFile", () => {
  it("should parse plain text files", async () => {
    const file = new File(["Hello World"], "test.txt", { type: "text/plain" })
    const parsed = await parseFile(file)

    expect(parsed.name).toBe("test.txt")
    expect(parsed.type).toBe("text")
    expect(parsed.content).toBe("Hello World")
    expect(parsed.size).toBe(11)
  })

  it("should parse and format JSON files", async () => {
    const rawJson = '{"key":"value"}'
    const file = new File([rawJson], "data.json", { type: "application/json" })
    const parsed = await parseFile(file)

    expect(parsed.name).toBe("data.json")
    expect(parsed.type).toBe("json")
    expect(parsed.content).toContain('{\n  "key": "value"\n}')
  })

  it("should identify CSV file types by extension", async () => {
    const csvContent = "a,b,c\n1,2,3"
    const file = new File([csvContent], "dataset.csv", { type: "text/csv" })
    const parsed = await parseFile(file)

    expect(parsed.name).toBe("dataset.csv")
    expect(parsed.type).toBe("csv")
    expect(parsed.content).toBe(csvContent)
  })
})
