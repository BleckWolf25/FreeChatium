/**
 * @file vitest.config.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Vitest configuration for unit and integration testing.
 *
 * @description
 * Configures Vitest with jsdom environment for React component testing,
 * path aliases matching tsconfig, and coverage reporting via v8.
 *
 * @since 24/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"

// ---------- CONFIGURATION
const config = defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["**/*.{test,spec}.{ts,tsx}"],
    exclude: ["node_modules", ".next", "e2e"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov", "html"],
      include: ["app/**", "components/**", "lib/**", "hooks/**"],
      exclude: ["**/*.d.ts", "**/*.test.*", "**/*.spec.*"],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
})

// ---------- EXPORTS
export default config
