/* Milo - minimal service worker.
   Chrome only offers "Install app" when a service worker is registered, so this
   one exists for that. It caches nothing on purpose: every request goes to the
   network, so a change to the app or to the Sheet shows up on the next reload. */

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  if (event.request.url.indexOf('http') !== 0) return;
  event.respondWith(fetch(event.request));
});
