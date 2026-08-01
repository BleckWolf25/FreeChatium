/**
 * @file manifest.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary PWA Web App Manifest generator for FreeChatium.
 *
 * @description
 * Configures Progressive Web App installation options, icon sources, theme colors,
 * display modes, and app shortcuts.
 *
 * @since 01/08/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { type MetadataRoute } from "next"

// ---------- CONFIGURATION
export const dynamic = "force-static"

// ---------- FUNCTION: manifest
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FreeChatium - Unified AI Workspace",
    short_name: "FreeChatium",
    description:
      "Serverless Edge AI Workspace with Puter.js zero-key client engine, OpenRouter 100+ models, multi-modal vision, live sandboxed code execution, and cloud storage.",
    start_url: "/",
    display: "standalone",
    background_color: "#090d16",
    theme_color: "#10b981",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/FreeChatium.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/FreeChatium.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}
