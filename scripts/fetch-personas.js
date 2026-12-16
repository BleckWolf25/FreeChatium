/* eslint-disable no-console */
/**
 * @file fetch-personas.js
 *
 * @version 1.1.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Build utility script to fetch and generate static persona definitions.
 *
 * @description
 * Queries GitHub API for persona skill templates from AIToolkit, parses Markdown metadata,
 * formats category mappings and color styles, and outputs the generated lib/personas.ts file.
 *
 * @since 05/07/2026
 * @updated 16/12/2026
 */
// ---------- IMPORTS
import https from "https"
import fs from "fs"
import path from "path"

// ---------- CONSTANTS
const API_URL =
  "https://api.github.com/repos/BleckWolf25/AIToolkit/contents/skills"
const RAW_URL_BASE =
  "https://raw.githubusercontent.com/BleckWolf25/AIToolkit/main/skills"
const OUT_FILE = path.join(process.cwd(), "lib", "personas.ts")
const HEADERS = {
  "User-Agent": "NodeJS-Persona-Fetcher",
}

// ---------- FUNCTION: fetchJson
function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: HEADERS }, (res) => {
        let data = ""
        res.on("data", (chunk) => (data += chunk))
        res.on("end", () => {
          try {
            resolve(JSON.parse(data))
          } catch (e) {
            reject(e)
          }
        })
      })
      .on("error", reject)
  })
}

// ---------- FUNCTION: fetchText
function fetchText(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: HEADERS }, (res) => {
        if (res.statusCode !== 200) {
          return reject(new Error(`Failed to fetch ${url}: ${res.statusCode}`))
        }
        let data = ""
        res.on("data", (chunk) => (data += chunk))
        res.on("end", () => resolve(data))
      })
      .on("error", reject)
  })
}

// ---------- FUNCTION: run
async function run() {
  console.log("Fetching skills list from AIToolkit...")
  const items = await fetchJson(API_URL)
  const personas = []

  for (const item of items) {
    if (item.type === "dir" && !item.name.startsWith("_")) {
      const skillId = item.name
      console.log(`Fetching ${skillId}...`)
      try {
        const md = await fetchText(`${RAW_URL_BASE}/${skillId}/SKILL.md`)

        let name = skillId
        const nameMatch = md.match(/^#\s+(.+?)(?:\s+\(|$)/m)
        if (nameMatch) name = nameMatch[1].trim()

        let tagline = ""
        const taglineMatch = md.match(/## Persona\s*\n+([^\n]+)/)
        if (taglineMatch) tagline = taglineMatch[1].trim()

        let systemPrompt = ""
        const promptMatch = md.match(
          /## System Instructions\s*\n+```(?:markdown|text)?\n([\s\S]*?)\n```/
        )
        if (promptMatch) {
          systemPrompt = promptMatch[1].trim()
        } else {
          const promptMatch2 = md.match(/## System Instructions\s*\n+([\s\S]*)/)
          if (promptMatch2) systemPrompt = promptMatch2[1].trim()
        }

        // Values are interpolated into the generated file via JSON.stringify,
        // which escapes backslashes, quotes, and control characters safely.
        // Manual quote-only escaping here was incomplete (CodeQL: incomplete
        // string escaping) — a literal backslash before a quote broke output.

        const icons = [
          "Sparkles",
          "Code",
          "Database",
          "Wrench",
          "ShieldCheck",
          "Cpu",
          "Terminal",
          "BrainCircuit",
          "Lightbulb",
          "FileText",
        ]
        const colors = [
          "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
          "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
          "text-rose-400 border-rose-500/30 bg-rose-500/10",
          "text-purple-400 border-purple-500/30 bg-purple-500/10",
          "text-amber-400 border-amber-500/30 bg-amber-500/10",
          "text-blue-400 border-blue-500/30 bg-blue-500/10",
          "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
        ]

        const iconName = icons[Math.floor(Math.random() * icons.length)]
        const color = colors[Math.floor(Math.random() * colors.length)]

        let category = "general"
        if (
          skillId.includes("code") ||
          skillId.includes("architect") ||
          skillId.includes("compiler")
        ) {
          category = "coding"
        } else if (skillId.includes("security") || skillId.includes("warden")) {
          category = "security"
        } else if (skillId.includes("data") || skillId.includes("sql")) {
          category = "data"
        }

        personas.push({
          id: skillId === "general-assistant" ? "default" : skillId,
          name,
          tagline,
          category,
          systemPrompt,
          iconName,
          color,
        })
      } catch (err) {
        console.error(`Error fetching ${skillId}:`, err.message)
      }
    }
  }

  personas.sort((a, b) => {
    if (a.id === "default") return -1
    if (b.id === "default") return 1
    return a.name.localeCompare(b.name)
  })

  const tsContent = `export interface Persona {
  id: string;
  name: string;
  tagline: string;
  category: 'general' | 'coding' | 'security' | 'data' | 'design' | 'product' | 'writing' | 'learning';
  systemPrompt: string;
  iconName: string;
  color: string;
}

export const PERSONAS: Persona[] = [
${personas
  .map(
    (p) => `  {
    id: ${JSON.stringify(p.id)},
    name: ${JSON.stringify(p.name)},
    tagline: ${JSON.stringify(p.tagline)},
    category: '${p.category}',
    systemPrompt: ${JSON.stringify(p.systemPrompt)},
    iconName: '${p.iconName}',
    color: '${p.color}'
  }`
  )
  .join(",\n")}
];

export const DEFAULT_PERSONA = PERSONAS[0]!;

export function getPersonaById(id?: string): Persona {
  return PERSONAS.find((p) => p.id === id) || DEFAULT_PERSONA;
}
`

  fs.writeFileSync(OUT_FILE, tsContent, "utf-8")
  console.log(
    `Successfully generated lib/personas.ts with ${personas.length} personas!`
  )
}

// ---------- EXECUTION
run().catch(console.error)
