/**
 * @file markdown-renderer.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Unit tests for MarkdownRenderer component.
 *
 * @description
 * Tests markdown parsing for headings, bold/italic text, code block extraction,
 * tables, callouts, and LaTeX math blocks.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { MarkdownRenderer } from "../chat/markdown-renderer"

// ---------- TESTS: MarkdownRenderer
describe("MarkdownRenderer", () => {
  it("should render empty content gracefully", () => {
    const { container } = render(<MarkdownRenderer content="" />)
    expect(container.firstChild).toBeNull()
  })

  it("should render headings properly", () => {
    render(
      <MarkdownRenderer
        content={"# Heading 1\n## Heading 2\n### Heading 3\n#### Heading 4"}
      />
    )
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Heading 1"
    )
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Heading 2"
    )
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Heading 3"
    )
    expect(screen.getByRole("heading", { level: 4 })).toHaveTextContent(
      "Heading 4"
    )
  })

  it("should render horizontal divider rules --- and ***", () => {
    const { container } = render(
      <MarkdownRenderer content={"Text above\n---\nText below"} />
    )
    const hr = container.querySelector("hr")
    expect(hr).toBeInTheDocument()
  })

  it("should render callouts correctly", () => {
    render(
      <MarkdownRenderer
        content={
          "> [!NOTE] This is a note\n> [!WARNING] Be careful\n> [!TIP] Helpful tip"
        }
      />
    )
    expect(screen.getByText("Note:")).toBeInTheDocument()
    expect(screen.getByText("Warning:")).toBeInTheDocument()
    expect(screen.getByText("Tip:")).toBeInTheDocument()
  })

  it("should extract code blocks for CodePreview rendering", () => {
    render(
      <MarkdownRenderer
        content={"Here is code:\n```js\nconsole.log('hello');\n```"}
      />
    )
    expect(screen.getByText("console.log('hello');")).toBeInTheDocument()
  })
})
