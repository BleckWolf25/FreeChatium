/**
 * @file sw.js
 *
 * @version 1.1.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Service Worker for FreeChatium Progressive Web Application (PWA).
 *
 * @description
 * Handles offline caching of static shell assets, fonts, icons, and network request fallback.
 *
 * @since 01/08/2026
 * @updated 16/12/2026
 */

// ---------- CONSTANTS
const CACHE_NAME = "freechatium-v1.1.0"
const PRECACHE_ASSETS = [
  "/",
  "/logo.svg",
  "/FreeChatium.png",
  "/site.webmanifest",
  "/favicon.ico",
]

// ---------- EVENT: install
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  )
})

// ---------- EVENT: activate
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  )
})

// ---------- EVENT: fetch
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, networkResponse)
              })
            }
          })
          .catch(() => {})
        return cachedResponse
      }
      return fetch(event.request).catch(() => {
        if (event.request.headers.get("accept")?.includes("text/html")) {
          return caches.match("/")
        }
      })
    })
  )
})
