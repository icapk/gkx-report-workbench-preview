/* 会话页的衔接动效（2026-12-26）：
   fly：一粒光从图上的点飞到右边卡片里的某个位置，落下时叫一声（大纲逐章出现、成稿交到报告卡片）；
   ghost：确认大纲以后，整张卡片收拢成「已确认报告大纲」那一行；
   resize：一块东西的高度突然变了，补一段过渡，下面的不跟着跳。
   只管画面，不碰流程状态。系统设了减少动态效果、标签页在后台时，直接给结果。 */
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var layer = null, ctx = null, list = [], raf = 0, W = 0, H = 0, D = 1;
  function off() { return calm.matches || document.hidden; }
  function host() { return document.getElementById('task'); }
  function ease(v) { return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }

  function open() {
    var box = host(), w = box.clientWidth, h = box.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
    if (!layer) {
      layer = document.createElement('canvas'); layer.className = 'motion-layer'; layer.setAttribute('aria-hidden', 'true');
      ctx = layer.getContext('2d');
    }
    if (!layer.isConnected) box.appendChild(layer);
    if (w !== W || h !== H || d !== D) { W = w; H = h; D = d; layer.width = Math.round(w * d); layer.height = Math.round(h * d); }
  }
  function dot(x, y, r, a) { ctx.fillStyle = 'rgba(32,105,255,' + a + ')'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
  function halo(x, y, r, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(22,93,255,' + a + ')'); g.addColorStop(.4, 'rgba(22,93,255,' + a * .34 + ')'); g.addColorStop(1, 'rgba(22,93,255,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  /* 和图上的信号一个画法：亮的一粒，后面拖一小段尾；路往上拱一点，看得出是从那个点出来的 */
  function frame(now) {
    raf = 0; ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H);
    list = list.filter(function (f) {
      var u = Math.min(1, (now - f.t0) / f.dur), b = f.to() || f.b, c = [(f.a[0] + b[0]) / 2, (f.a[1] + b[1]) / 2 - f.bend], i, q, k, x, y, w;
      f.b = b;
      for (i = 7; i >= 0; i--) {
        q = ease(u) - i * .022; if (q < 0) continue;
        k = 1 - q; w = 1 - i / 8;
        x = k * k * f.a[0] + 2 * k * q * c[0] + q * q * b[0]; y = k * k * f.a[1] + 2 * k * q * c[1] + q * q * b[1];
        if (!i) halo(x, y, 13, .5);
        dot(x, y, .8 + 1.7 * w, .85 * w * w);
      }
      if (u < 1) return true;
      f.land(); return false;
    });
    if (list.length) { if (!raf) raf = requestAnimationFrame(frame); } else layer.remove();
  }
  function fly(o) {      /* from、to 返回内容区里的 [x, y]；to 每一帧都问一次，落点在动也接得住；量不到就不飞，直接落下 */
    var a = off() ? null : o.from(), b = a && o.to();
    if (!b) { o.land(); return; }
    open();
    list.push({ a: a, b: b, to: o.to, land: o.land, dur: o.dur || 320, bend: o.bend == null ? 50 : o.bend, t0: performance.now() });
    if (!raf) raf = requestAnimationFrame(frame);
  }

  /* 给看得见的那一截卡片做一个替身，替身缩成目标那一行；真的那一行在快收完时亮出来 */
  function ghost(el, clip) {
    var o = host().getBoundingClientRect(), r = el.getBoundingClientRect(), c = clip.getBoundingClientRect();
    var top = Math.max(r.top, c.top), low = Math.min(r.bottom, c.bottom);
    if (off() || low - top < 60 || r.width < 60) return null;
    var box = document.createElement('div'), copy = el.cloneNode(true), typed = el.querySelectorAll('input,textarea');
    copy.querySelectorAll('input,textarea').forEach(function (n, i) { n.value = typed[i].value; });
    copy.removeAttribute('id'); copy.querySelectorAll('[id]').forEach(function (n) { n.removeAttribute('id'); });
    copy.style.cssText = 'position:absolute;left:-1px;top:' + (r.top - top - 1) + 'px;width:' + r.width + 'px;margin:0;animation:none;border-color:transparent;background:none';
    box.className = 'motion-ghost'; box.inert = true; box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'left:' + (r.left - o.left) + 'px;top:' + (top - o.top) + 'px;width:' + r.width + 'px;height:' + (low - top) + 'px';
    box.appendChild(copy); host().appendChild(box);
    return function (find) {
      var waited = 0;
      function gone() { box.remove(); }
      (function look() {
        var row = find(), t = row && row.getBoundingClientRect();
        if (!t || !t.height) { if (++waited > 12) gone(); else requestAnimationFrame(look); return; }
        /* 卡片的内容先淡出，那一行的内容在框里接着淡进来；框收到位时，和下面真的那一行正好重合 */
        var head = row.cloneNode(true);
        head.removeAttribute('id');
        head.style.cssText = 'position:absolute;left:-1px;top:-1px;width:' + t.width + 'px;margin:0;border-color:transparent;background:none';
        box.appendChild(head);
        copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'forwards' });
        head.animate([{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: 230, fill: 'both' });
        box.animate([{ backgroundColor: '#fff', borderRadius: '12px' },
          { left: t.left - o.left + 'px', top: t.top - o.top + 'px', width: t.width + 'px', height: t.height + 'px', backgroundColor: '#f7f8fa', borderRadius: '10px' }],
        { duration: 260, easing: 'cubic-bezier(.2,0,0,1)', fill: 'forwards' }).finished
          .then(function () { return box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 80, fill: 'forwards' }).finished; })
          .then(gone, gone);
      })();
    };
  }

  function resize(el, from) {
    var to = el.offsetHeight, old = el.style.alignContent;
    if (off() || !from || Math.abs(to - from) < 5) return;
    el.style.alignContent = 'start';
    el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 260, easing: 'cubic-bezier(.2,0,0,1)' })
      .finished.finally(function () { el.style.alignContent = old; });
  }

  window.VizMotion = { fly: fly, ghost: ghost, resize: resize, off: off };
})();
