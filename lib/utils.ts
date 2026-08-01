/**
 * @file utils.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Utility functions for class name composition and Tailwind CSS merging.
 *
 * @description
 * Provides helper utilities leveraging clsx and tailwind-merge for conditional, clean,
 * and conflict-free CSS class name generation.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// ---------- FUNCTION: cn
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
