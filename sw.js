const CACHE = "erudites-v4";

const SHELL = [
  "index.html",
  "login.html",
  "dashboard.html",
  "subjects.html",
  "mocks.html",
  "mock-take.html",
  "past-questions.html",
  "tutorials.html",
  "admin.html",
  "style.css",
  "app.js",
  "auth-check.js",
  "logo.png",
  "favicon.ico",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(SHELL.map((url) => cache.add(url).catch(() => null)))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function remember(request, response) {
  if (response && response.ok) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
}

function isPageFile(request, url) {
  return request.mode === "navigate" || /\.(html|css|js|json)$/.test(url.pathname) || url.pathname === "/";
}

function networkFirst(request) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      caches.match(request).then((hit) => {
        if (hit) {
          resolve(hit);
        }
      });
    }, 4000);

    fetch(request)
      .then((response) => {
        clearTimeout(timer);
        resolve(remember(request, response));
      })
      .catch(() => {
        clearTimeout(timer);
        caches
          .match(request)
          .then((hit) => hit || caches.match("index.html"))
          .then((hit) => resolve(hit || Response.error()));
      });
  });
}

function cacheFirst(request) {
  return caches.match(request).then((hit) => hit || fetch(request).then((response) => remember(request, response)));
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(isPageFile(request, url) ? networkFirst(request) : cacheFirst(request));
});
