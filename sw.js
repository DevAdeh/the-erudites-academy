const CACHE = "erudites-v2";
const ASSETS = [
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
  "founder.jpg",
  "og-image.png",
  "favicon.ico",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "tutor-moryam.jpg",
  "tutor-victor.jpg",
  "tutor-pelumi.jpg",
  "tutor-isaac.jpg",
  "tutor-godsword.jpg",
  "tutor-david.jpg",
  "tutor-joshua.jpg",
  "tutor-damilare.jpg",
  "tutor-zainab.jpg",
  "tutor-temidayo.jpg"
];

self.addEventListener("install", e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)))
);

self.addEventListener("activate", e =>
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  )
);

self.addEventListener("fetch", e =>
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)))
);
