/**
 * @file next.config.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Next.js 16 configuration optimized for development and production.
 * Includes security headers, performance optimizations, and strict type checking.
 *
 * @since 2025-10-24
 * @updated 2025-10-24
 *
 * @see {@link https://nextjs.org/docs/app/api-reference/next-config-js | Next.js Configuration Documentation}
 */
// ---------- IMPORTS
import type { NextConfig } from 'next';

// ---------- CONSTANTS
/**
 * Boolean indicating whether the app is in development mode.
 */
const isDev = process.env.NODE_ENV === 'development';

// ---------- CONFIGURATION
/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  // Strict mode for better error detection
  reactStrictMode: true,

  turbopack: {
    // Silence warnings about workspace root
    root: __dirname,
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },

  // Compiler optimizations
  compiler: {
    removeConsole: !isDev && {
      exclude: ['error', 'warn'],
    },
  },

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },

  // TypeScript strict mode
  typescript: {
    ignoreBuildErrors: false,
  },

  // Logging
  logging: {
    fetches: {
      fullUrl: isDev,
    },
  },
};

// ---------- EXPORTS
export default nextConfig;
