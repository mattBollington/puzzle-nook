// Offline support for the web version. Bump VERSION whenever you ship changes.
// The full-size photographs are cached the first time each puzzle is played.
const VERSION = 'puzzlenook-20261213083055';
const ASSETS = [
  './', 'index.html', 'art.js', 'cornwall.js', 'engine.js', 'colour.js', 'core.js', 'ui.js',
  'fonts/fonts.css', 'fonts/fredoka-500.woff2', 'fonts/fredoka-600.woff2', 'fonts/nunito-400.woff2',
  'fonts/nunito-600.woff2', 'fonts/nunito-700.woff2', 'fonts/nunito-800.woff2', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'photos/thumbs/autumn-lane.jpg', 'photos/thumbs/fruit-stall.jpg', 'photos/thumbs/harbour.jpg',
  'photos/thumbs/lake-louise.jpg', 'photos/thumbs/mirror-lake.jpg', 'photos/thumbs/reef.jpg',
  'photos/thumbs/tulips.jpg', 'photos/thumbs/umbrellas.jpg', 'photos/cornwall/thumbs/bedruthan.jpg',
  'photos/cornwall/thumbs/boscastle.jpg', 'photos/cornwall/thumbs/cream-tea.jpg',
  'photos/cornwall/thumbs/fowey.jpg', 'photos/cornwall/thumbs/kynance.jpg',
  'photos/cornwall/thumbs/lands-end.jpg', 'photos/cornwall/thumbs/lizard.jpg',
  'photos/cornwall/thumbs/mevagissey.jpg', 'photos/cornwall/thumbs/mousehole.jpg',
  'photos/cornwall/thumbs/pentire.jpg', 'photos/cornwall/thumbs/porthcurno.jpg',
  'photos/cornwall/thumbs/st-ives.jpg', 'photos/cornwall/thumbs/st-michaels-mount.jpg',
  'photos/cornwall/thumbs/tintagel.jpg',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve from cache straight away, refresh the cache in the background.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(
    caches.open(VERSION).then(cache =>
      cache.match(event.request, { ignoreSearch: true }).then(hit => {
        const fresh = fetch(event.request)
          .then(res => { if (res.ok) cache.put(event.request, res.clone()); return res; })
          .catch(() => hit);
        return hit || fresh;
      })
    )
  );
});
