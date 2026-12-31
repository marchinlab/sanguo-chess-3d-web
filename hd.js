/* 高清渲染补丁：把布局视口按设备像素比放大，让引擎按物理像素出图（字/卡面不再糊成一团）
   可用 ?k=1 关闭，?k=1.5 折中 */
(function () {
  var q = location.search || '';
  var ov = /[?&]k=([0-9.]+)/.exec(q);
  var k = ov ? parseFloat(ov[1]) : Math.min(window.devicePixelRatio || 1, 2);
  if (!(k >= 1.2)) return;
  window.__SG_K = k;
  var m = document.querySelector('meta[name=viewport]');
  if (!m) return;
  var w = Math.round(window.innerWidth * k);
  m.setAttribute('content', 'width=' + w + ', initial-scale=' + (1 / k) + ', minimum-scale=' + (1 / k) +
    ', maximum-scale=' + (1 / k) + ', user-scalable=no, viewport-fit=cover');
  var s = document.createElement('style');
  s.textContent =
    '#rot{top:auto!important;bottom:' + (66 * k) + 'px!important;font-size:' + (12 * k) + 'px!important;background:rgba(8,10,14,.72);padding:' + (6 * k) + 'px ' + (14 * k) + 'px;border-radius:' + (4 * k) + 'px}'
  + '#hud{font-size:' + (11 * k) + 'px!important;gap:' + (14 * k) + 'px!important;padding:' + (6 * k) + 'px ' + (10 * k) + 'px ' + (8 * k) + 'px!important}'
  + '#fs{width:' + (34 * k) + 'px!important;height:' + (34 * k) + 'px!important;line-height:' + (32 * k) + 'px!important;font-size:' + (15 * k) + 'px!important;top:' + (10 * k) + 'px!important;right:' + (12 * k) + 'px!important}'
  + '#endturn{font-size:' + (12 * k) + 'px!important;padding:' + (9 * k) + 'px ' + (14 * k) + 'px!important;right:' + (12 * k) + 'px!important;bottom:' + (96 * k) + 'px!important}'
  + '#boottip{font-size:' + (11 * k) + 'px!important;max-width:' + (80 * k) + 'vw!important}'
  + '#boot h1{font-size:clamp(' + (20 * k) + 'px,' + (5 * k) + 'vmin,' + (34 * k) + 'px)!important}'
  + '#boot .sub{font-size:clamp(' + (11 * k) + 'px,' + (2.6 * k) + 'vmin,' + (14 * k) + 'px)!important}'
  + '#enter{font-size:clamp(' + (14 * k) + 'px,' + (3.4 * k) + 'vmin,' + (17 * k) + 'px)!important;padding:' + (13 * k) + 'px ' + (40 * k) + 'px!important}'
  + '#bar{width:' + Math.round(340 * k) + 'px!important;height:' + (3 * k) + 'px!important}';
  (document.head || document.documentElement).appendChild(s);
})();
