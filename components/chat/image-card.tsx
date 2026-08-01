/**
 * @file image-card.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary AI-generated image display card component with download and lightbox zoom controls.
 *
 * @description
 * Renders generated images with provider badges, prompt captions, fullscreen zoom overlays,
 * and direct PNG image download helpers.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import { useState } from "react"
import { Download, Sparkles, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"

// ---------- INTERFACES
interface ImageCardProps {
  imageUrl: string
  prompt: string
  provider?: string
}

// ---------- COMPONENT: ImageCard
export function ImageCard({
  imageUrl,
  prompt,
  provider = "Puter txt2img",
}: ImageCardProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  const handleDownload = () => {
    const a = document.createElement("a")
    a.href = imageUrl
    a.download = `freechatium-generated-${Date.now()}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="my-3 max-w-md overflow-hidden rounded-2xl border border-emerald-500/30 bg-zinc-900/90 shadow-xl">
      {/* Header Badge */}
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs">
        <div className="flex items-center gap-1.5 font-medium text-emerald-400">
          <Sparkles className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
          <span>Generated via {provider}</span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="h-7 w-7 text-zinc-400 hover:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDownload}
            className="h-7 w-7 text-zinc-400 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Image Render */}
      <div className="group relative overflow-hidden bg-black/40">
        {}
        <img
          src={imageUrl}
          alt={prompt}
          className="max-h-96 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Footer Prompt Details */}
      <div className="border-t border-zinc-800/80 bg-zinc-900/70 p-3 text-xs text-zinc-300">
        <p className="line-clamp-2 text-zinc-300 italic">
          &quot;{prompt}&quot;
        </p>
      </div>

      {/* Fullscreen Overlay */}
      {isFullscreen && (
        <div
          onClick={() => setIsFullscreen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          {}
          <img
            src={imageUrl}
            alt={prompt}
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  )
}
