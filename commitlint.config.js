/**
 * @file commitlint.config.js
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Commitlint configuration for conventional commits.
 *
 * @description
 * Enforces conventional commit message format (feat, fix, docs, etc.)
 * to maintain consistent and meaningful commit history.
 *
 * @since 05/07/2026
 * @updated 01/08/2026
 */
// ---------- CONFIGURATION
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],
    "type-case": [2, "always", "lower-case"],
    "type-empty": [2, "never"],
    "scope-case": [2, "always", "lower-case"],
    "subject-case": [0],
    "subject-empty": [2, "never"],
    "subject-full-stop": [2, "never", "."],
    "header-max-length": [2, "always", 100],
  },
}

// ---------- EXPORTS
export default config
