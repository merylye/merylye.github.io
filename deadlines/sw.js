// Offline support for the deadlines app.
// Pages and CSV data: try the network first so deadlines stay current, and fall
// back to the saved copy when offline. Styles, fonts and libraries: use the saved
// copy right away and refresh it in the background.
const CACHE = "deadlines-v2";
const PAGES = ["/deadlines/", "/deadlines/calendar/", "/deadlines/past/"];
const DATA = ["/deadlines/conference-deadlines.csv", "/deadlines/conferences.csv", "/deadlines/radar.csv"];
const STATIC = [
  "/assets/css/main.css",
  "/assets/css/deadlines.css",
  "/assets/fonts/atkinson-hyperlegible-next-latin-400-normal.woff2",
  "/assets/fonts/atkinson-hyperlegible-next-latin-600-normal.woff2",
  "/assets/img/logo.png",
  "/assets/img/favicon.png",
  "/deadlines/icon-192.png",
  "https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => Promise.all([...PAGES, ...DATA, ...STATIC].map((u) => cache.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("deadlines-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function cacheKey(request) {
  // Ignore query strings (cache busting, analytics) when matching saved copies.
  const url = new URL(request.url);
  url.search = "";
  return url.toString();
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: "no-cache" });
    if (fresh.ok) cache.put(cacheKey(request), fresh.clone());
    return fresh;
  } catch (err) {
    const saved = await cache.match(cacheKey(request));
    if (saved) return saved;
    throw err;
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(cacheKey(request));
  const refresh = fetch(request)
    .then((res) => {
      if (res.ok) cache.put(cacheKey(request), res.clone());
      return res;
    })
    .catch(() => null);
  return saved || (await refresh) || Response.error();
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameSite = url.origin === self.location.origin;
  if (sameSite && (req.mode === "navigate" || url.pathname.endsWith(".csv"))) {
    if (url.pathname.startsWith("/deadlines/")) event.respondWith(networkFirst(req));
    return;
  }
  if ((sameSite && url.pathname.startsWith("/assets/")) || url.href.startsWith("https://cdn.jsdelivr.net/npm/d3@")) {
    event.respondWith(staleWhileRevalidate(req));
  }
});
