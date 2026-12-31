/* 三国象棋 · 本地资源缓存（运行时缓存，版本 2026-12-31-2）
   1) 不做 install 预缓存 —— 首次进站只下被请求到的文件，流量不翻倍。
   2) 缓存优先：第二次进站 index.data / index.wasm 直接读本地，秒开。
   3) 只接管 4 个纯静态大件；页面与接口走网络。
   4) 路径无关：放在 /sanguo-chess-3d-web/ 这类子路径下也能命中。 */
var VER = '2026-12-31-2';
var CACHE = 'sanguo-' + VER;
var ASSETS = ['index.js', 'index.wasm', 'index.data', 'build.json'];

self.addEventListener('install', function () { self.skipWaiting(); });

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function isAsset(path) {
  for (var i = 0; i < ASSETS.length; i++) {
    if (path.slice(-ASSETS[i].length) === ASSETS[i]) return true;
  }
  return false;
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u;
  try { u = new URL(req.url); } catch (x) { return; }
  if (u.origin !== location.origin) return;
  if (!isAsset(u.pathname)) return;
  e.respondWith(
    caches.open(CACHE).then(function (c) {
      return c.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (r) {
          if (r && r.ok) c.put(req, r.clone());
          return r;
        });
      });
    }).catch(function () { return fetch(req); })
  );
});

self.addEventListener('message', function (e) {
  if (e.data === 'purge') {
    e.waitUntil(caches.keys().then(function (ks) {
      return Promise.all(ks.map(function (k) { return caches.delete(k); }));
    }));
  }
});
