// Minimal service worker — enables "Add to Home Screen" / standalone install.
// No offline caching: every request still goes to the network as normal,
// so the shop always shows the latest products.
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { self.clients.claim(); });
self.addEventListener("fetch", (e) => { /* network passthrough */ });
