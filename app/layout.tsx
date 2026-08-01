/**
 * @file layout.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Root layout component for FreeChatium Next.js application.
 *
 * @description
 * Sets up global metadata, OpenGraph tags, PWA metadata, service worker registration,
 * JSON-LD structured data schemas, theme providers, Puter.js SDK wrapper, and Vercel Analytics integration.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { type Metadata, type Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { PuterProvider } from "@/components/providers/puter-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { Analytics } from "@vercel/analytics/react"

// ---------- CONSTANTS & FONTS
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

// ---------- CONFIGURATION: VIEWPORT
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#10b981" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

// ---------- CONFIGURATION: METADATA
export const metadata: Metadata = {
  metadataBase: new URL("https://freechatium.com"),
  title: {
    default: "FreeChatium",
    template: "%s | FreeChatium",
  },
  description:
    "Serverless Edge AI Workspace with Puter.js zero-key client engine, OpenRouter 100+ models, multi-modal vision, live sandboxed code execution, and cloud storage.",
  keywords: [
    "FreeChatium",
    "AI Workspace",
    "Puter.js",
    "OpenRouter",
    "LLM Chat",
    "Zero Key AI",
    "Multi-modal AI",
    "Claude 3.5",
    "GPT-4o",
    "DeepSeek V3",
    "Mistral Large",
    "Free AI Chat",
    "PWA AI Application",
  ],
  authors: [{ name: "BleckWolf25" }, { name: "FreeChatium Team" }],
  creator: "BleckWolf25",
  publisher: "FreeChatium",
  applicationName: "FreeChatium",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/logo.svg",
        color: "#10b981",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "FreeChatium",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "FreeChatium - Unified AI Workspace",
    description:
      "Serverless Edge AI Workspace with Puter.js zero-key client engine, OpenRouter 100+ models, multi-modal vision, and sandboxed code execution.",
    url: "https://freechatium.com",
    siteName: "FreeChatium",
    images: [
      {
        url: "/FreeChatium.png",
        width: 1200,
        height: 630,
        alt: "FreeChatium Unified AI Workspace Logo and Interface",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeChatium - Unified AI Workspace",
    description:
      "Serverless Edge AI Workspace with Puter.js zero-key client engine, OpenRouter 100+ models, and live code sandbox.",
    images: ["/FreeChatium.png"],
    creator: "@BleckWolf25",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://freechatium.com",
  },
}

// ---------- COMPONENT: RootLayout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FreeChatium",
    operatingSystem: "All",
    applicationCategory: "DeveloperApplication, ProductivityApplication",
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
    },
    description:
      "Serverless Edge AI Workspace with Puter.js zero-key client engine, OpenRouter 100+ models, multi-modal vision, live sandboxed code execution, and cloud storage.",
    image: "https://freechatium.com/FreeChatium.png",
    url: "https://freechatium.com",
    author: {
      "@type": "Person",
      name: "BleckWolf25",
    },
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" />
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Register PWA Service Worker
                if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
                  window.addEventListener('load', function() {
                    navigator.serviceWorker.register('/sw.js').catch(function() {});
                  });
                }

                // Intercept Puter Auth Rejections
                function interceptPuterRejections(event) {
                  var reason = event.reason;
                  if (!reason) return;
                  var rStr = '';
                  try {
                    rStr = typeof reason === 'string'
                      ? reason
                      : JSON.stringify(reason) + ' ' + (reason.message || '') + ' ' + (reason.status || '');
                  } catch(e) {
                    rStr = String(reason);
                  }
                  var isUnauthorized = rStr.toLowerCase().indexOf('unauthorized') !== -1 ||
                    rStr.indexOf('401') !== -1 ||
                    (reason && reason.status === 401) ||
                    (reason && reason.code === 'AUTH_ERROR');

                  if (isUnauthorized) {
                    event.preventDefault();
                    if (typeof event.stopImmediatePropagation === 'function') {
                      event.stopImmediatePropagation();
                    }
                  }
                }
                window.addEventListener('unhandledrejection', interceptPuterRejections, true);
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground selection:bg-emerald-500/30 selection:text-emerald-300">
        <PuterProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <TooltipProvider>{children}</TooltipProvider>
          </ThemeProvider>
        </PuterProvider>
        <Analytics />
      </body>
    </html>
  )
}
