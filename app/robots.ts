/**
 * @file robots.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Dynamic robots.txt configuration for search engine indexing.
 *
 * @description
 * Sets crawler permissions for all user-agents and points to the XML sitemap.
 *
 * @since 01/08/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { type MetadataRoute } from "next"

// ---------- CONFIGURATION
export const dynamic = "force-static"

// ---------- FUNCTION: robots
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://freechatium.com/sitemap.xml",
  }
}
