/* eslint-disable no-console */
/**
 * @file generate-icons.js
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Build utility script to fetch and generate static icon files.
 *
 * @description
 * Resizes the main FreeChatium.png image to various dimensions and generates
 * the required favicon and touch icon files for web compatibility.
 *
 * @since 31/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import fs from "fs"
import path from "path"
import sharp from "sharp"
import { fileURLToPath } from "url"

// ---------- CONSTANTS
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const inputImage = path.join(__dirname, "../public/FreeChatium.png")
const publicDir = path.join(__dirname, "../public")
const appDir = path.join(__dirname, "../app")

// ---------- FUNCTION: generateIcons
async function generateIcons() {
  console.log("Generating static icons from FreeChatium.png...")

  if (!fs.existsSync(inputImage)) {
    console.error("Error: public/FreeChatium.png not found!")
    process.exit(1)
  }

  // Generate standard favicons
  await sharp(inputImage)
    .resize(16, 16)
    .png()
    .toFile(path.join(publicDir, "favicon-16x16.png"))
  await sharp(inputImage)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, "favicon-32x32.png"))

  // Create a 32x32 ico file
  fs.copyFileSync(
    path.join(publicDir, "favicon-32x32.png"),
    path.join(publicDir, "favicon.ico")
  )

  // Apple touch icon
  await sharp(inputImage)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, "apple-touch-icon.png"))

  // Android Chrome PWA icons
  await sharp(inputImage)
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, "android-chrome-192x192.png"))
  await sharp(inputImage)
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, "android-chrome-512x512.png"))

  console.log("✅ All icons generated successfully in the public/ folder!")

  // Cleanup Next.js dynamic runtime icons since we're using static ones now
  const dynamicIcon = path.join(appDir, "icon.tsx")
  const dynamicAppleIcon = path.join(appDir, "apple-icon.tsx")

  if (fs.existsSync(dynamicIcon)) {
    fs.unlinkSync(dynamicIcon)
    console.log("🗑️ Removed dynamic app/icon.tsx")
  }

  if (fs.existsSync(dynamicAppleIcon)) {
    fs.unlinkSync(dynamicAppleIcon)
    console.log("🗑️ Removed dynamic app/apple-icon.tsx")
  }
}

// ---------- EXECUTION
generateIcons().catch(console.error)
