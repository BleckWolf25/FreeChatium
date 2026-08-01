/**
 * @file document-parser.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Browser-side document and file content extraction utility.
 *
 * @description
 * Reads uploaded files (images, CSV, JSON, PDF, plain text) asynchronously via FileReader,
 * generates content snippets, formats structured JSON strings, and returns parsed document objects.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- INTERFACES
export interface ParsedDocument {
  name: string
  type: string
  size: number
  content: string
  previewSnippet: string
}

// ---------- FUNCTION: parseFile
export async function parseFile(file: File): Promise<ParsedDocument> {
  const name = file.name
  const size = file.size
  const ext = name.split(".").pop()?.toLowerCase() || ""

  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    // ---------- IMAGE FILE HANDLING
    if (file.type.startsWith("image/")) {
      reader.onload = () => {
        const dataUrl = reader.result as string
        resolve({
          name,
          type: "image",
          size,
          content: dataUrl,
          previewSnippet: `Image file: ${name} (${(size / 1024).toFixed(1)} KB)`,
        })
      }
      reader.onerror = () => reject(new Error("Failed to read image file."))
      reader.readAsDataURL(file)
      return
    }

    // ---------- TEXT & DOCUMENT FILE HANDLING
    reader.onload = () => {
      let text = reader.result as string

      if (ext === "json") {
        try {
          const parsed = JSON.parse(text)
          text = JSON.stringify(parsed, null, 2)
        } catch {
          // Keep raw unformatted text on parse failure
        }
      }

      const preview = text.slice(0, 300) + (text.length > 300 ? "..." : "")

      resolve({
        name,
        type:
          ext === "csv"
            ? "csv"
            : ext === "json"
              ? "json"
              : ext === "pdf"
                ? "pdf"
                : "text",
        size,
        content: text,
        previewSnippet: preview,
      })
    }

    reader.onerror = () => reject(new Error(`Failed to read file: ${name}`))
    reader.readAsText(file)
  })
}
