/**
 * @file .lintstagedrc.js
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Lint-staged configuration for Next.js 16 with TypeScript and Prettier.
 * Runs ESLint with --fix --max-warnings=0 and Prettier on staged files.
 *
 * @since 2025-10-24
 * @updated 2025-10-26
 *
 * @see {@link https://github.com/okonet/lint-staged | Lint-staged docs}
 * @see {@link eslint.config.mjs}
 * @see {@link .prettierrc}
 */
// ---------- CONFIGURATION
const config = {
  '*.{ts,tsx,js,jsx,mjs}': (filenames) => {
    const filtered = filenames.filter(
      (filename) => !filename.includes('next-env.d.ts')
    );
    if (filtered.length === 0) {
      return [];
    }

    return [
      'tsc --noEmit',
      `eslint --fix --max-warnings=0 ${filtered.join(' ')}`,
      `prettier --write ${filtered.join(' ')}`,
    ];
  },
  '*.{json,md,yml,yaml,css}': ['prettier --write'],
};

export default config;
