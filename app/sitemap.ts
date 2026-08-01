/**
 * @file sitemap.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Dynamic XML sitemap generator for search engine indexing.
 *
 * @description
 * Generates canonical sitemap entry for FreeChatium root URL with priority and change frequency metadata.
 *
 * @since 01/08/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { type MetadataRoute } from "next"

// ---------- CONFIGURATION
export const dynamic = "force-static"

// ---------- FUNCTION: sitemap
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://freechatium.com",
      lastModified: new Date("2026-08-01"),
      changeFrequency: "daily",
      priority: 1.0,
    },
  ]
}
