/**
 * @file app.spec.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary End-to-end test suite for the FreeChatium application.
 *
 * @description
 * Tests core user workflows including page loading, starter cards,
 * textarea interactions, and model selector modal navigation.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { test, expect } from "@playwright/test"

// ---------- TESTS: FreeChatium App
test.describe("FreeChatium App", () => {
  test("should load the home page and display the brand", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("FreeChatium", { exact: true })).toBeVisible()
  })

  test("should display the empty state greeting", async ({ page }) => {
    await page.goto("/")
    await expect(
      page.getByRole("heading", { name: "How can I help you today?" })
    ).toBeVisible()
  })

  test("should show starter suggestion cards", async ({ page }) => {
    await page.goto("/")
    await expect(
      page.getByRole("button", { name: /Generate Image/i })
    ).toBeVisible()
    await expect(page.getByRole("button", { name: /Live Code/i })).toBeVisible()
    await expect(page.getByRole("button", { name: /Learn/i })).toBeVisible()
    await expect(
      page.getByRole("button", { name: /Analyze File/i })
    ).toBeVisible()
  })

  test("should populate input when clicking a starter card", async ({
    page,
  }) => {
    await page.goto("/")
    await page.getByRole("button", { name: /Generate Image/i }).click()
    const textarea = page.locator("textarea")
    await expect(textarea).toHaveValue(/\/image/)
  })

  test("should open the model picker modal", async ({ page }) => {
    await page.goto("/")
    // Click the model selection button in header
    const modelButton = page
      .locator("header button")
      .filter({ hasText: /GPT|Claude|Gemini|Llama|DeepSeek|Mistral/i })
      .first()
    await expect(modelButton).toBeVisible()
    await modelButton.click()
    await expect(
      page.getByRole("heading", { name: "Select Model" })
    ).toBeVisible()
  })
})
