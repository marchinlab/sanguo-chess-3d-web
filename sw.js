/* 三国象棋 · 静态资源缓存（版本 2026-12-29-0836） */
var VER = '2026-12-29-0836';
var CACHE = 'sanguo-' + VER;
var ASSETS = ['index.js', 'index.wasm', 'index.data', 'build.json'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }).catch(function () {}));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin) return;
  var name = u.pathname.replace(/^\//, '');
  if (ASSETS.indexOf(name) < 0) return;                 // 页面/接口一律走网络
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) { if (r && r.ok) c.put(req, r.clone()); return r; });
    });
  }).catch(function () { return fetch(req); }));
});
