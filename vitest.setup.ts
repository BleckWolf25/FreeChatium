/**
 * @file vitest.setup.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Setup file for Vitest test environment initialization.
 *
 * @description
 * Extends Vitest with jest-dom matchers (toBeInTheDocument, toHaveClass, etc.)
 * for ergonomic React component assertions.
 *
 * @since 24/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import "@testing-library/jest-dom/vitest"
