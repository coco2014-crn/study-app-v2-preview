const CACHE_PREFIX = "gounavi-upgrade-rehearsal-v1-";
const CACHE_NAME = "gounavi-upgrade-rehearsal-v1-1";
const ASSETS = [
  "./index.html", "./home.html", "./diagnostic.html", "./study.html", "./mock.html",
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
    await cache.addAll(ASSETS.map(path => new Request(new URL(path, scope), { cache: "reload" })));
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
  if (!ASSETS.includes("./" + (relative || "index.html"))) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    return await cache.match(url.href) || fetch(event.request);
  })());
});
