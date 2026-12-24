/* Simpan paparan sahaja supaya app dibuka cepat. Data sentiasa diambil terus dari Google Sheet. */
var SIMPAN = 'masarif-5', FAIL = ['./', 'sambungan.js', 'manifest.webmanifest', 'nurwani-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(SIMPAN).then(function (c) { return c.addAll(FAIL.map(function (f) { return new Request(f, { cache: 'reload' }); })); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('masarif-') === 0 && n !== SIMPAN; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(SIMPAN).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (ada) {
      var baru = fetch(u.href, { cache: 'no-cache' }).then(function (r) { if (r.ok) c.put(e.request, r.clone()); return r; });
      if (ada) { e.waitUntil(baru.catch(function () {})); return ada; }
      return baru;
    });
  }));
});
