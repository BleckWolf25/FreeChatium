/**
 * @file lint-staged.config.js
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Lint-staged configuration for pre-commit verification hooks.
 *
 * @description
 * Configures pre-commit hook commands to format, lint, and validate staged files
 * prior to git commit operations.
 *
 * @since 05/07/2026
 * @updated 01/08/2026
 */
// ---------- CONFIGURATION
const config = {
  "*.{ts,tsx,js,jsx,mjs}": ["eslint --fix", "prettier --write"],
  "*.{json,md,yml,yaml}": ["prettier --write"],
  "*.{css,scss}": ["prettier --write"],
}

// ---------- EXPORTS
export default config
