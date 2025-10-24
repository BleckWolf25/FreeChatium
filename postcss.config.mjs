/**
 * @file postcss.config.mjs
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * PostCSS configuration for Tailwind CSS v4.
 * Uses the new @tailwindcss/postcss plugin which includes autoprefixing.
 *
 * @since 2025-10-24
 * @updated 2025-10-24
 *
 * @see {@link https://tailwindcss.com/docs/v4-beta | Tailwind CSS v4 Documentation}
 * @see {@link https://postcss.org/docs/ | PostCSS Documentation}
 */
// ---------- CONFIGURATION
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

// ---------- EXPORTS
export default config;
