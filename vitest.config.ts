/**
 * @file vitest.config.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Vitest configuration for FreeChatium app with Next.js 16.
 *
 * @since 2025-10-24
 * @updated 2025-10-24
 *
 * @see {@link https://vitest.dev/config | Vitest Configuration Documentation}
 */
// ---------- IMPORTS
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

// ---------- CONFIGURATION
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './vitest.setup.ts',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
