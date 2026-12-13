/* ==========================================================================
   English Upgrade — service worker
   Makes the app installable and usable offline:
   - the app shell (page, CSS, engine, index and the speaking data) is
     precached on install;
   - lesson data loads on demand and is cached as it is used;
   - recorded Reading audio loads on demand and is cached after its first play;
   - navigation is network-first, so a new deployment appears immediately;
   - every data file is network-first with an offline cache fallback;
   - CSS, JS, icons and local fonts are stale-while-revalidate.

   Bump VERSION whenever a shell file changes, so old caches are replaced.
   ========================================================================== */
"use strict";

var VERSION = "2026-12-13.10";
var PREFIX = "english-upgrade-";
var SHELL_CACHE = PREFIX + "shell-" + VERSION;
var DATA_CACHE = PREFIX + "data-" + VERSION;
var AUDIO_CACHE = PREFIX + "audio-" + VERSION;
var CURRENT_CACHES = [SHELL_CACHE, DATA_CACHE, AUDIO_CACHE];
var INDEX_URL = new URL("index.html", self.location.href).href;

var PRECACHE = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/core.js",
  "./js/audio.js",
  "./js/quiz.js",
  "./js/reading.js",
  "./js/writing.js",
  "./js/grammar.js",
  "./js/tabs.js",
  "./js/pwa.js",
  "./js/init.js",
  "./js/data/index.json",
  "./js/data/reading/speaking.json",
  "./manifest.webmanifest",
  "./fonts/lexend-latin.woff2",
  "./fonts/lexend-latin-ext.woff2",
  "./fonts/lexend-vietnamese.woff2",
  "./fonts/manrope-latin.woff2",
  "./fonts/manrope-latin-ext.woff2",
  "./fonts/manrope-cyrillic.woff2",
  "./fonts/manrope-cyrillic-ext.woff2",
  "./fonts/manrope-greek.woff2",
  "./fonts/manrope-vietnamese.woff2",
  "./fonts/notosansarabic-arabic.woff2",
  "./fonts/notosansarabic-latin.woff2",
  "./fonts/notosansarabic-latin-ext.woff2",
  "./fonts/notosansarabic-math.woff2",
  "./fonts/notosansarabic-symbols.woff2",
  "./icons/icon-192.png?v=2026-12-13.10",
  "./icons/icon-512.png?v=2026-12-13.10",
  "./icons/icon-maskable-192.png?v=2026-12-13.10",
  "./icons/icon-maskable-512.png?v=2026-12-13.10",
  "./icons/apple-touch-icon.png?v=2026-12-13.10",
  "./icons/favicon-32.png?v=2026-12-13.10",
  "./icons/favicon-16.png?v=2026-12-13.10"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key.indexOf(PREFIX) === 0 && CURRENT_CACHES.indexOf(key) === -1) {
            return caches.delete(key);
          }
          return null;
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

function offlineResponse() {
  return new Response("Offline — this page has not been saved yet.", {
    status: 504,
    statusText: "Offline",
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

function matchAny(cacheNames, request) {
  var index = 0;
  function next() {
    if (index >= cacheNames.length) return Promise.resolve(null);
    return caches.open(cacheNames[index++]).then(function (cache) {
      return cache.match(request);
    }).then(function (hit) {
      return hit || next();
    });
  }
  return next();
}

function networkFirst(request, cacheNames, fallbackUrl) {
  if (typeof cacheNames === "string") cacheNames = [cacheNames];
  var cachePromise = caches.open(cacheNames[0]);
  return fetch(request, { cache: "no-cache" }).then(function (response) {
    if (response && response.ok) {
      var copy = response.clone();
      cachePromise
        .then(function (cache) { return cache.put(request, copy); })
        .catch(function () { /* a full or unavailable cache must not break the page */ });
    }
    return response;
  }).catch(function () {
    return matchAny(cacheNames, request).then(function (cached) {
      if (cached) return cached;
      if (fallbackUrl) return caches.match(fallbackUrl);
      return null;
    }).then(function (found) {
      return found || offlineResponse();
    });
  });
}

function staleWhileRevalidate(request, cacheName) {
  return caches.open(cacheName).then(function (cache) {
    return cache.match(request).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          cache.put(request, copy).catch(function () { /* keep the cached copy */ });
        }
        return response;
      }).catch(function () {
        return cached || offlineResponse();
      });
      return cached || network;
    });
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url;
  try {
    url = new URL(request.url);
  } catch (err) {
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, SHELL_CACHE, INDEX_URL));
    return;
  }

  if (/\.json$/i.test(url.pathname)) {
    /* index.json and speaking.json are precached in the shell; lesson data is
       cached here as it is used. Check both, so the app also starts offline. */
    event.respondWith(networkFirst(request, [DATA_CACHE, SHELL_CACHE]));
    return;
  }

  if (/\.mp3$/i.test(url.pathname)) {
    /* Recorded Reading audio: fetched on demand and cached after the first
       play, so it works offline. Range requests (seeking and streaming)
       bypass the cache: a 206 partial response must never be stored. */
    if (request.headers.has("range")) {
      event.respondWith(fetch(request).catch(function () { return offlineResponse(); }));
      return;
    }
    event.respondWith(networkFirst(request, [AUDIO_CACHE]));
    return;
  }

  event.respondWith(staleWhileRevalidate(request, SHELL_CACHE));
});
