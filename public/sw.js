// Minimal service worker to satisfy requests to /sw.js (avoids 404).
// No caching or offline behavior; replace or remove if you add a real PWA later.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", () => self.clients.claim());
