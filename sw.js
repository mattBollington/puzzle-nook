// Offline support for the web version. Bump VERSION whenever you ship changes, and keep its puzzlebox- beginning:
// other games share this web address, so this one only ever clears its own old copies (puzzlenook- is its first name).
// The full-size photographs are cached the first time each puzzle is played.
const VERSION = 'puzzlebox-20261215200534';
const ASSETS = [
  './', 'index.html', 'art.js', 'cornwall.js', 'colour.js', 'map.js', 'postcards.js', 'engine.js', 'core.js',
  'ui.js', 'manifest.webmanifest', 'fonts/fonts.css', 'fonts/fredoka-500.woff2', 'fonts/fredoka-600.woff2',
  'fonts/nunito-400.woff2', 'fonts/nunito-600.woff2', 'fonts/nunito-700.woff2', 'fonts/nunito-800.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'photos/cornwall/thumbs/across-bay.jpg', 'photos/cornwall/thumbs/bedruthan.jpg',
  'photos/cornwall/thumbs/boscastle.jpg', 'photos/cornwall/thumbs/breadwinners.jpg',
  'photos/cornwall/thumbs/bude.jpg', 'photos/cornwall/thumbs/cream-tea.jpg',
  'photos/cornwall/thumbs/cutty-sark.jpg', 'photos/cornwall/thumbs/falmouth.jpg',
  'photos/cornwall/thumbs/fish-sale.jpg', 'photos/cornwall/thumbs/fowey.jpg',
  'photos/cornwall/thumbs/gurnards-head.jpg', 'photos/cornwall/thumbs/heligan.jpg',
  'photos/cornwall/thumbs/kynance.jpg', 'photos/cornwall/thumbs/lands-end.jpg',
  'photos/cornwall/thumbs/lizard.jpg', 'photos/cornwall/thumbs/logan-rock.jpg',
  'photos/cornwall/thumbs/mevagissey.jpg', 'photos/cornwall/thumbs/mousehole.jpg',
  'photos/cornwall/thumbs/newlyn.jpg', 'photos/cornwall/thumbs/newquay.jpg',
  'photos/cornwall/thumbs/padstow.jpg', 'photos/cornwall/thumbs/pentire.jpg',
  'photos/cornwall/thumbs/port-isaac.jpg', 'photos/cornwall/thumbs/porthcurno.jpg',
  'photos/cornwall/thumbs/rain.jpg', 'photos/cornwall/thumbs/st-ives.jpg',
  'photos/cornwall/thumbs/st-mawes.jpg', 'photos/cornwall/thumbs/st-michaels-mount.jpg',
  'photos/cornwall/thumbs/tintagel.jpg', 'photos/cornwall/thumbs/tresco.jpg',
  'photos/cornwall/thumbs/truro.jpg', 'photos/things/thumbs/chough.jpg', 'photos/things/thumbs/flag.jpg',
  'photos/things/thumbs/lobster-pots.jpg', 'photos/things/thumbs/spiller.jpg',
];

// 'reload' skips the browser's own cache, so a new version never stores yesterday's files
self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => /^(puzzlebox|puzzlenook|puzzle-nook)-\d/.test(k) && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The game's code (page, scripts, styles) comes fresh from the network whenever there is one,
// so updates show up on the next load; the saved copy is only used offline.
// Pictures and fonts never change, so they come from the saved copy first.
const CODE = /(\/|\.html|\.js|\.css|\.webmanifest)$/;
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const code = req.mode === 'navigate' || CODE.test(url.pathname);
  event.respondWith(caches.open(VERSION).then(cache => {
    const fresh = fetch(code ? new Request(url.href, { cache: 'no-cache' }) : req)
      .then(res => { if (res.ok) cache.put(req, res.clone()); return res; });
    if (code) return fresh.catch(() => cache.match(req, { ignoreSearch: true }).then(hit => hit || cache.match('index.html')));
    return cache.match(req, { ignoreSearch: true }).then(hit => hit || fresh);
  }));
});
