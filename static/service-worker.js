// This site no longer uses a service worker.
// Any browser that still has the old one installed picks up this version,
// clears its saved copies and removes itself.
self.addEventListener("install", () => self.skipWaiting())

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      await self.registration.unregister()
    })()
  )
})
