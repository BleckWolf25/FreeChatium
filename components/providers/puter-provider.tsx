/**
 * @file puter-provider.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary React context provider and script loader for Puter.js SDK.
 *
 * @description
 * Loads Puter SDK v2 dynamically, exposes auth state, user info, sign-in/out handlers,
 * and suppresses unhandled background rejections for unauthenticated SDK operations.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */

"use client"

// ---------- IMPORTS
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import Script from "next/script"
import {
  getPuterUser,
  isPuterAvailable,
  puterSignIn,
  puterSignOut,
} from "@/lib/puter"

// ---------- TYPES & INTERFACES
export interface PuterUser {
  username?: string
  uuid?: string
  email?: string
}

interface PuterContextType {
  isLoaded: boolean
  user: PuterUser | null
  signIn: () => Promise<void>
  signOut: () => void
  loadPuter: () => void
}

// ---------- CONTEXT & HOOK
const PuterContext = createContext<PuterContextType>({
  isLoaded: false,
  user: null,
  signIn: async () => {},
  signOut: () => {},
  loadPuter: () => {},
})

export const usePuter = () => useContext(PuterContext)

// ---------- COMPONENT: PuterProvider
export function PuterProvider({ children }: { children: ReactNode }) {
  // ---------- STATE
  const [isLoaded, setIsLoaded] = useState(false)
  const [user, setUser] = useState<PuterUser | null>(null)

  // ---------- HANDLERS: USER CHECK
  const checkUser = useCallback(async () => {
    if (isPuterAvailable()) {
      try {
        const u = await getPuterUser()
        setUser(u as PuterUser | null)
      } catch {
        setUser(null)
      }
    }
  }, [])

  // ---------- EFFECTS: UNHANDLED REJECTION INTERCEPTOR
  useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason
      if (!reason) return

      let reasonStr = ""
      try {
        reasonStr =
          typeof reason === "string"
            ? reason
            : typeof reason === "object"
              ? `${JSON.stringify(reason)} ${reason.message || ""} ${reason.status || ""}`
              : String(reason)
      } catch {
        reasonStr = String(reason)
      }

      const isUnauthorized =
        reasonStr.toLowerCase().includes("unauthorized") ||
        reasonStr.includes("401") ||
        reason?.status === 401 ||
        reason?.code === "AUTH_ERROR"

      if (isUnauthorized) {
        event.preventDefault()
        if (typeof event.stopImmediatePropagation === "function") {
          event.stopImmediatePropagation()
        }
      }
    }

    window.addEventListener("unhandledrejection", handleUnhandledRejection)
    return () => {
      window.removeEventListener("unhandledrejection", handleUnhandledRejection)
    }
  }, [])

  // ---------- EFFECTS: INITIAL LOAD CHECK
  useEffect(() => {
    if (typeof window !== "undefined" && window.puter) {
      window.puter.quiet = true
      setIsLoaded(true)
      void checkUser()
    }
  }, [checkUser])

  // ---------- HANDLERS: SCRIPT LOAD
  const handleScriptLoad = () => {
    if (typeof window !== "undefined" && window.puter) {
      window.puter.quiet = true
    }
    setIsLoaded(true)
    void checkUser()
  }

  const loadPuter = () => {
    setIsLoaded(true)
    void checkUser()
  }

  const handleSignIn = async () => {
    try {
      if (typeof window !== "undefined" && window.puter) {
        const u = await puterSignIn()
        if (u) {
          setUser(u as PuterUser)
        } else {
          await checkUser()
        }
      }
    } catch (err) {
      console.error("Sign in error:", err)
    }
  }

  const handleSignOut = () => {
    puterSignOut()
    setUser(null)
  }

  // ---------- RENDER PROVIDER
  return (
    <PuterContext.Provider
      value={{
        isLoaded,
        user,
        signIn: handleSignIn,
        signOut: handleSignOut,
        loadPuter,
      }}
    >
      <Script
        src="https://js.puter.com/v2/"
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />
      {children}
    </PuterContext.Provider>
  )
}
