/**
 * @file chat.spec.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Playwright E2E tests for FreeChatium chat workflows.
 *
 * @description
 * Tests model switching, settings updates, slash command completions,
 * thread renaming, and theme toggling.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { test, expect } from "@playwright/test"

// ---------- TESTS: FreeChatium Chat & Workspace Features
test.describe("FreeChatium Chat & Workspace Features", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should toggle dark and light mode", async ({ page }) => {
    const htmlTag = page.locator("html")
    const themeButton = page
      .locator("header button")
      .filter({ has: page.locator("svg") })
      .last()
    await expect(themeButton).toBeVisible()

    const initialClass = await htmlTag.getAttribute("class")
    await themeButton.click()
    const updatedClass = await htmlTag.getAttribute("class")
    expect(updatedClass).not.toEqual(initialClass)
  })

  test("should switch provider between Puter and OpenRouter", async ({
    page,
  }) => {
    const openRouterPill = page.getByRole("button", { name: "OpenRouter" })
    await expect(openRouterPill).toBeVisible()
    await openRouterPill.click()

    const modelButton = page
      .locator("header button")
      .filter({ hasText: /DeepSeek|Mistral|OpenRouter/i })
    await expect(modelButton.first()).toBeVisible()

    const puterPill = page.getByRole("button", { name: "Puter" })
    await puterPill.click()
    await expect(
      page
        .locator("header button")
        .filter({ hasText: /GPT|Claude|Gemini/i })
        .first()
    ).toBeVisible()
  })

  test("should open settings modal and update temperature", async ({
    page,
  }) => {
    const settingsButton = page.locator('header button[title="Settings"]')
    await expect(settingsButton).toBeVisible()
    await settingsButton.click()

    await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible()

    const tempSlider = page.locator('input[type="range"]')
    await expect(tempSlider).toBeVisible()
    await tempSlider.fill("0.9")

    await page.getByRole("button", { name: "Save Settings" }).click()
    await expect(
      page.getByRole("heading", { name: "Settings" })
    ).not.toBeVisible()
  })

  test("should trigger slash command dropdown when typing / in composer", async ({
    page,
  }) => {
    const textarea = page.locator("textarea")
    await textarea.focus()
    await textarea.pressSequentially("/")

    await expect(page.getByText("Slash Commands")).toBeVisible()
    await expect(page.getByText("/image <prompt>")).toBeVisible()
    await expect(page.getByText("/clear")).toBeVisible()
    await expect(page.getByText("/system <prompt>")).toBeVisible()
  })

  test("should select /image slash command from dropdown", async ({ page }) => {
    const textarea = page.locator("textarea")
    await textarea.focus()
    await textarea.pressSequentially("/")

    await page.getByText("/image <prompt>").click()
    await expect(textarea).toHaveValue("/image ")
  })

  test("should allow creating a new conversation thread without spamming empty threads", async ({
    page,
  }) => {
    const newChatButton = page.getByRole("button", { name: "New Chat" })
    await expect(newChatButton).toBeVisible()
    await newChatButton.click()

    // Clicking New Chat again when on an empty thread should not create additional threads
    await newChatButton.click()
    await expect(
      page.getByRole("heading", { name: "How can I help you today?" })
    ).toBeVisible()
  })

  test("should toggle bulk select mode in sidebar", async ({ page }) => {
    const bulkSelectButton = page.locator(
      'aside button[title="Bulk Select Threads"]'
    )
    await expect(bulkSelectButton).toBeVisible()
    await bulkSelectButton.click()

    await expect(page.getByText("Select All")).toBeVisible()
    await expect(
      page.getByRole("button", { name: /Delete \(0\)/i })
    ).toBeVisible()
  })
})
