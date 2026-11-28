const CACHE_PREFIX = "gounavi-upgrade-rehearsal-v2-";
const CACHE_NAME = "gounavi-upgrade-rehearsal-v2-1";
const ART_MANIFEST = "./assets/v2/asset-manifest.json";
const ASSETS = [
  "./index.html", "./home.html", "./diagnostic.html", "./study.html", "./mock.html", "./adventure.html",
  "./assets/adventurer-cat.png", "./assets/adventure-night.png", ART_MANIFEST, "./assets/v2/icons/ui.svg",
  "./js/v2-home.js", "./js/core/v2-game.js",
  "./css/adventure.css", "./js/adventure.js", "./js/v2-shell.js", "./js/v2-art.js",
  "./css/style.css", "./manifest.webmanifest", "./icons/app-icon.svg", "./icons/app-icon-192.png", "./icons/app-icon-512.png",
  "./js/main.js", "./js/home.js", "./js/diagnostic.js", "./js/study.js", "./js/mock.js", "./js/pwa.js", "./js/questions.js",
  "./js/analysis/weakness.js",
  "./js/core/content-quality.js", "./js/core/diagrams.js", "./js/core/grading.js", "./js/core/mock-exam.js",
  "./js/core/review.js", "./js/core/storage.js",
  "./js/data/biology.js", "./js/data/english.js", "./js/data/english-review.js", "./js/data/foundation.js",
  "./js/data/geography.js", "./js/data/history.js", "./js/data/learning-order.js", "./js/data/math.js",
  "./js/data/math-review.js", "./js/data/public.js", "./js/data/science.js", "./js/data/science-biology-review.js",
  "./js/data/social-lessons.js", "./js/data/subjects.js", "./js/data/supplemental.js",
  "./js/scheduler/daily-plan.js", "./js/scheduler/question-selector.js", "./js/scheduler/study-plan.js",
  "./js/scheduler/topic-selector.js", "./js/utils/date.js", "./js/utils/storage.js"
];
const scope = self.registration.scope;
if (new URL(scope).pathname !== "/study-app-v2-preview/upgrade-check/") throw new Error("Unexpected rehearsal worker scope");

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const manifest = await fetch(new URL(ART_MANIFEST, scope), { cache: "reload" });
    if (!manifest.ok) throw new Error("Asset manifest unavailable");
    const { files } = await manifest.json();
    const art = Object.keys(files).map(path => {
      if (!/^(backgrounds|worlds|maps|badges|collections)\/[a-z0-9-]+\.webp$/.test(path)) throw new Error("Invalid app asset");
      return `./assets/v2/${path}`;
    });
    await cache.addAll([...ASSETS, ...art].map(path => new Request(new URL(path, scope), { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || !url.href.startsWith(scope)) return;
  const relative = url.pathname.slice(new URL(scope).pathname.length);
  if (relative === "") url.pathname += "index.html";
  url.search = "";
  if (!ASSETS.includes("./" + (relative || "index.html")) && !relative.startsWith("assets/v2/")) return;
  event.respondWith((async () => {
    const cached = await caches.match(url.href, { cacheName: CACHE_NAME });
    if (cached) return cached;
    return self.navigator.onLine === false ? Response.error() : fetch(event.request);
  })());
});
