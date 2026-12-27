// Service worker för Spelsamlingen: gör att appen fungerar utan nät.
// Sidor hämtas från nätet först (så att ändringar syns direkt) och från minnet om nätet saknas.
// Typsnitt och bilder (png, jpg, svg) tas från minnet först. Höj VERSION när listan nedan ändras.
var VERSION = 'spelsamling-14';
var GRUND = [
  './',
  'css/samling.css?v=1',
  'js/samling.js?v=1',
  'js/wikispeedruns.js?v=1',
  'manifest.webmanifest',
  'ikoner/ikon-192.png',
  'ikoner/apple-touch-icon.png',
  'spel/2048/',
  'spel/snake/',
  'spel/memory/',
  'spel/sudoku/',
  'spel/femton/',
  'spel/over-taken/'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(GRUND.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (nycklar) {
    return Promise.all(nycklar.filter(function (k) { return k.indexOf('spelsamling-') === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;   // kodlåsets fråga till arket går alltid direkt till nätet
  var url = new URL(req.url);
  var typsnitt = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  var egen = url.origin === location.origin && url.pathname.indexOf(new URL('./', location.href).pathname) === 0;
  if (!egen && !typsnitt) return;

  var forstMinnet = typsnitt || /\.(png|jpe?g|svg|woff2?)$/.test(url.pathname);
  if (forstMinnet) {
    e.respondWith(caches.match(req).then(function (svar) {
      return svar || fetch(req).then(function (ny) {
        var kopia = ny.clone();
        caches.open(VERSION).then(function (c) { c.put(req, kopia); });
        return ny;
      });
    }));
    return;
  }
  // Sidor hämtas med cache: 'no-cache', så att webbläsarens egen cache (GitHub Pages sparar sidor i 10 min)
  // alltid frågar servern om det finns en nyare version. Annars kunde en gammal spelsida visas efter en ändring.
  var farsk = egen ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req);
  e.respondWith(farsk.then(function (ny) {
    if (ny.ok) { var kopia = ny.clone(); caches.open(VERSION).then(function (c) { c.put(req, kopia); }); }
    return ny;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: false }).then(function (svar) { return svar || caches.match(req, { ignoreSearch: true }); });
  }));
});
