/* StudiumGo — service worker: offline cache, netwerk-first voor pagina's. */
var CACHE = "studiumgo-v13";
var ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  "./js/data.js",
  "./js/storage.js",
  "./js/accounts.js",
  "./js/audio.js",
  "./js/app.js",
  "./assets/icons/studium.svg",
  "./assets/icons/studium-maskable.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/og-image.png",
  "./assets/screenshots/home-1280x720.png",
  "./assets/screenshots/flashcard-750x1334.png",
  "./favicon.ico"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf("studiumgo-") === 0 && k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "skip-waiting") self.skipWaiting();
});

function putInCache(req, res) {
  if (!res || res.status !== 200 || res.type !== "basic") return Promise.resolve(res);
  var copy = res.clone();
  return caches.open(CACHE).then(function (cache) {
    return cache.put(req, copy);
  }).then(function () { return res; });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  // Pagina's: eerst netwerk, zodat nieuwe versies direct zichtbaar zijn.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        return putInCache(req, res);
      }).catch(function () {
        return caches.match("./index.html");
      })
    );
    return;
  }

  // Bestanden: direct uit cache tonen en op de achtergrond verversen.
  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        return putInCache(req, res);
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
