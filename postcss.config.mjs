/**
 * @file postcss.config.mjs
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary PostCSS configuration for styling transformations.
 *
 * @description
 * Sets up PostCSS plugins including Tailwind CSS v4 processing for styling and layout assets.
 *
 * @since 05/07/2026
 * @updated 01/08/2026
 */

// ---------- CONFIGURATION
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}

// ---------- EXPORTS
export default config
