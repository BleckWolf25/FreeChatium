/**
 * @file tailwind.config.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Tailwind CSS v4 minimal configuration.
 * Theme colors are defined in globals.css using @theme directive.
 *
 * @since 2025-10-24
 * @updated 2025-10-26
 *
 * @see {@link https://tailwindcss.com/docs/ | Tailwind CSS Documentation}
 */
// ---------- IMPORTS
import type { Config } from 'tailwindcss';

// ---------- CONFIGURATION
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
};

// ---------- EXPORTS
export default config;
