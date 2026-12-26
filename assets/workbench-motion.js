/* 外壳的衔接动效（2026-12-26）：
   一、发送需求 → 会话：首页的星星收成图谱中间那一点光，输入的那句话变成对话里的第一个气泡；
   二、报告卡片 → 报告页：卡片上的小报告放大成整页；
   三、技能、专家 → 输入框：名字从卡片飞进输入框，落下变成标签。
   只管画面，不碰数据和路由。系统设了减少动态效果、标签页在后台、位置量不到时，一律直接给结果。 */
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const off = () => calm.matches || document.hidden;
  const $ = selector => document.querySelector(selector);
  const clamp = v => Math.min(1, Math.max(0, v));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const mix = (a, b, v) => a + (b - a) * v;
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const TAU = Math.PI * 2;
  function node(cls, text) {
    const el = document.createElement('div');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    if (text != null) el.textContent = text;
    return el;
  }

  /* ---------- 一、发送需求 → 会话 ----------
     会话页第一次打开要占住主线程半秒左右，所以这一段只动位移、缩放、透明度，由浏览器合成，页面再忙也不停顿 */
  let trip = null;      // 正在进行的那一次
  // 会话页还没画好之前，按它的版面算气泡和光点会落在哪：卡片宽 420、离边 16，气泡最宽是对话列的 85%。画好以后它会给准确的位置，差多少再补
  const SEAT = {right:37, top:108, width:321.3, side:452, rise:32};
  const SOFT = 'cubic-bezier(.65,0,.35,1)';

  // 一片星星，画一次就不再重画；分三片，收拢的快慢和转的角度各不一样
  function stars(w, h, ratio, part) {
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
    ctx.scale(ratio, ratio);
    for (let i = part; i < 150; i += 3) {
      const r = Math.sqrt(rnd(i + 1)) * .49, a = rnd(i + 2.5) * TAU, tint = rnd(i + 6.6);
      ctx.fillStyle = `rgba(${tint < .3 ? '64,190,255' : tint < .36 ? '150,120,235' : '70,125,255'},${.3 + .6 * rnd(i + 5.9)})`;
      ctx.beginPath(); ctx.arc(w / 2 + r * w * Math.cos(a), h / 2 + r * h * Math.sin(a), .8 + 1.3 * rnd(i + 4.4), 0, TAU); ctx.fill();
    }
    return canvas;
  }
  // 图谱中间那一点光：一圈细光芒，中间发白
  function spark(ratio) {
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d'), c = 90;
    canvas.className = 'wm-core';
    canvas.width = canvas.height = c * 2 * ratio;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = .8;
    for (let i = 0; i < 34; i++) {
      const a = i / 34 * TAU + .05 * Math.sin(i), l = 22 + 56 * rnd(i + 21);
      ctx.strokeStyle = `rgba(48,118,255,${.36 * (.45 + .55 * rnd(i + 33))})`;
      ctx.beginPath(); ctx.moveTo(c + 9 * Math.cos(a), c + 9 * Math.sin(a)); ctx.lineTo(c + l * Math.cos(a), c + l * Math.sin(a)); ctx.stroke();
    }
    const g = ctx.createRadialGradient(c, c, 0, c, c, 58);
    for (const [at, k] of [[0, .5], [.18, .33], [.36, .18], [.56, .075], [.78, .02], [1, 0]]) g.addColorStop(at, `rgba(40,115,255,${k})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, c * 2, c * 2);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(c, c, 5, 0, TAU); ctx.fill();
    return canvas;
  }
  const put = (el, x, y, w, h) => Object.assign(el.style, {left:x + 'px', top:y + 'px', width:w + 'px', height:h + 'px'});

  function send(text) {
    const box = $('[data-node-id="7:25"]'), pane = $('[data-node-id="1:69"]');
    const home = pane?.querySelector('.writing-scroll-content');
    const from = box?.getBoundingClientRect(), view = pane?.getBoundingClientRect();
    if (off() || trip || !home || !from?.width || from.top < view.top || from.bottom > view.bottom + 2) return null;

    const layer = node('wm-layer'), sky = node('wm-sky'), letter = node('wm-letter');
    const paper = node('wm-paper'), bubble = node('wm-bubble'), was = node('wm-was'), now = node('wm-now');
    const words = text.length > 600 ? text.slice(0, 600) : text, ratio = Math.min(2, devicePixelRatio || 1);
    paper.append(document.createElement('i'));
    was.append(node('', words)); now.append(node('', words));
    letter.append(paper, bubble, was, now);
    layer.append(sky, letter);
    document.body.append(layer);
    const long = text.length > 96 || (text.match(/\n/g) || []).length >= 3;      // 和会话页折叠长需求的条件一样
    now.toggleAttribute('data-long', long);
    const w = Math.min(SEAT.width, now.offsetWidth), h = long ? 129 : now.offsetHeight;

    /* 落点 */
    const goal = r => ({x:r.right - SEAT.right - w, y:r.top + SEAT.top, cx:r.left + Math.max(179, (r.width - SEAT.side) / 2), cy:r.top + r.height / 2 - SEAT.rise});
    const to = goal(view), t0 = performance.now(), age = () => performance.now() - t0;

    /* 输入框 → 气泡：白底的框缩过去，半路换成气泡的底色；字不缩放，前后两份一出一进 */
    const dx = to.x - from.left, dy = to.y - from.top, fly = {duration:420, delay:30, easing:SOFT, fill:'both'};
    const here = `translate(${-dx}px,${-dy}px)`, there = `translate(${dx}px,${dy}px)`;
    put(paper, from.left, from.top, from.width, from.height); put(bubble, to.x, to.y, w, h); put(now, to.x, to.y, w, h);
    paper.firstChild.animate([{opacity:0}, {opacity:1}], {duration:90, easing:'ease-out'});      // 框里的按钮和标签跟着淡掉
    paper.animate([{transform:'none', opacity:1}, {opacity:1, offset:.6}, {opacity:0, offset:.62}, {transform:`${there} scale(${w / from.width},${h / from.height})`, opacity:0}], fly);
    const landing = bubble.animate([{transform:`${here} scale(${from.width / w},${from.height / h})`, opacity:0}, {opacity:0, offset:.14}, {opacity:1, offset:.58}, {transform:'none', opacity:1}], fly);
    now.animate([{transform:here, opacity:0}, {opacity:0, offset:.36}, {opacity:1, offset:.76}, {transform:'none', opacity:1}], fly);
    const writer = box.querySelector('textarea.prompt-input'), at = writer?.getBoundingClientRect();
    if (at) {
      const s = getComputedStyle(writer);
      put(was, at.left, at.top, at.width, at.height);
      Object.assign(was.style, {padding:s.padding, fontSize:s.fontSize, lineHeight:s.lineHeight, letterSpacing:s.letterSpacing});
      was.firstChild.style.marginTop = -writer.scrollTop + 'px';
      was.animate([{transform:'none', opacity:1}, {opacity:0, offset:.26}, {transform:there, opacity:0}], fly);
    }

    /* 首页的淡光和星星 → 图谱中间那一点光 */
    const back = (home.querySelector('.galaxy-backdrop') || pane).getBoundingClientRect();
    const hx = back.left + back.width / 2, hy = back.top + back.height * .38, run = `translate(${to.cx - hx}px,${to.cy - hy}px)`;
    const draw = {duration:520, easing:SOFT, fill:'both'};
    const glow = node('wm-glow'), haze = node('wm-haze'), core = spark(ratio);
    put(glow, hx - 330, hy - 330, 660, 660); put(haze, hx - 270, hy - 270, 540, 540); put(core, to.cx - 90, to.cy - 90, 180, 180);
    sky.append(glow, haze);
    glow.animate([{transform:'translate(-80px,-40px)', opacity:0}, {opacity:.6, offset:.06}, {transform:run + ' scale(.52)', opacity:1}], draw);
    haze.animate([{transform:'translate(120px,-24px)', opacity:0}, {opacity:1, offset:.06}, {transform:run + ' scale(.44)', opacity:0}], draw);
    for (const [i, [turn, size]] of [[46, .44], [74, .35], [104, .27]].entries()) {
      const part = stars(back.width * .96, back.height * .76, ratio, i);
      put(part, hx - back.width * .48, hy - back.height * .38, back.width * .96, back.height * .76);
      sky.append(part);
      part.animate([{transform:'none', opacity:0}, {opacity:1, offset:.05}, {transform:`${run} rotate(${turn}deg) scale(${size})`, opacity:1}], {...draw, duration:480, delay:i * 32});
    }
    sky.append(core);
    core.animate([{transform:'scale(.2)', opacity:0}, {transform:'none', opacity:1}], {duration:420, delay:240, easing:'cubic-bezier(.22,1,.36,1)', fill:'both'});
    core.animate([{scale:1}, {scale:1.07}], {duration:900, delay:660, iterations:Infinity, direction:'alternate', easing:'ease-in-out'});      // 网慢时在这儿等着
    home.dataset.leaving = '';

    const me = trip = {page:null, arrive, cancel};
    let hash = null, spot = to;
    requestAnimationFrame(watch);

    /* 落点和算的差一点：两层各自补过去 */
    function settle(next) {
      const move = (el, x, y, ox, oy) => {
        if (Math.abs(x - ox) + Math.abs(y - oy) < .4) return;
        el.animate([{translate:getComputedStyle(el).translate.replace('none', '0px 0px')}, {translate:`${x}px ${y}px`}], {duration:Math.max(140, 430 - age()), easing:'ease-out', fill:'forwards'});
      };
      move(letter, next.x - to.x, next.y - to.y, spot.x - to.x, spot.y - to.y);
      move(sky, next.cx - to.cx, next.cy - to.cy, spot.cx - to.cx, spot.cy - to.cy);
      spot = next;
    }
    function watch() {
      if (trip !== me) return;
      const frame = $('.workbench-agent-visualization');
      if (frame && hash === null) { hash = location.hash; if (!me.page) settle(goal(frame.getBoundingClientRect())); }
      // 中途点了别的会话、或者网络太慢：收掉，页面自己会出来
      if (age() > 5200 || (hash !== null && location.hash !== hash)) return cancel();
      requestAnimationFrame(watch);
    }
    function arrive(page) {
      const r = $('.workbench-agent-visualization').getBoundingClientRect();
      me.page = page;
      settle({x:r.left + page.bubble.left, y:r.top + page.bubble.top, cx:r.left + page.core[0], cy:r.top + page.core[1]});
      // 会话页自己的光已经亮在下面，这一层退掉；气泡等飞到、页面也淡进来了，再换成真的
      sky.animate([{opacity:1}, {opacity:0}], {duration:280, delay:Math.max(0, 300 - age()), easing:'ease-out', fill:'forwards'});
      Promise.all([landing.finished, new Promise(done => setTimeout(done, 240))]).then(land, cancel);
    }
    function land() {
      if (trip !== me) return;
      trip = null;
      delete home.dataset.leaving;
      me.page.begin();
      letter.remove();
      setTimeout(() => layer.remove(), 400);
    }
    function cancel() {
      if (trip !== me) return;
      trip = null;
      delete home.dataset.leaving;
      me.page?.begin();
      layer.animate([{opacity:1}, {opacity:0}], {duration:160, fill:'forwards'}).finished.finally(() => layer.remove());
    }
    return {out:new Promise(done => setTimeout(done, 110)), cancel};
  }

  /* 会话页画好第一帧时来问一声：是不是正从首页过来。是的话交出气泡和光点的准确位置，等气泡落下再开始 */
  function entering() {
    if (!trip || trip.page) return null;
    return page => trip ? trip.arrive(page) : page.begin();
  }

  /* ---------- 二、报告卡片 → 报告页 ---------- */
  let opening = false;
  function toReport(from, go) {
    const area = ($('[data-node-id="1:67"]') || $('[data-node-id="1:69"]'))?.getBoundingClientRect();
    if (off() || opening || !area?.width || !from?.width) return go();
    opening = true;
    const sheet = node('wm-sheet');
    sheet.style.cssText = `left:${area.left}px;top:${area.top}px;width:${area.width}px;height:${area.height}px`;
    sheet.innerHTML = '<i class="t"></i><i class="b"></i><i class="n"></i><i class="n"></i><i class="n"></i><i class="n"></i><i class="r"></i><i class="r"></i><i class="r"></i><b><i class="h"></i><i></i><i></i><i></i><i class="s"></i><i></i><i></i></b>';
    document.body.append(sheet);
    const small = `translate(${from.left - area.left}px,${from.top - area.top}px) scale(${from.width / area.width},${from.height / area.height})`;
    const grown = sheet.animate([{transform:small, opacity:.4}, {opacity:1, offset:.25}, {transform:'none', opacity:1}], {duration:320, easing:'cubic-bezier(.3,0,.1,1)', fill:'both'}).finished;
    // 快铺满时就去开报告页，剩下那一截和加载同时走；页面画好了再淡掉
    setTimeout(() => {
      const refused = go() === false, t0 = performance.now();
      grown.finally(function wait() {
        const frame = $('.workbench-report-frame');
        if (refused || frame?.hasAttribute('data-ready') || performance.now() - t0 > 5000) return finish();
        requestAnimationFrame(wait);
      });
    }, 220);
    function finish() {
      opening = false;
      sheet.animate([{opacity:1}, {opacity:0}], {duration:180, easing:'ease-out', fill:'forwards'}).finished.finally(() => sheet.remove());
    }
  }

  /* ---------- 三、技能、专家 → 输入框 ---------- */
  // 照着落点那个标签画一个一样的，从卡片上的名字飞过去；真标签等它落下再露出来
  function likeness(chip) {
    const name = chip.querySelector('.composer-token-label, .expert-chip-name > span:last-child');
    const icon = chip.querySelector('.composer-skill-symbol, .expert-avatar, svg');
    if (!name) return null;
    const c = chip.getBoundingClientRect(), n = name.getBoundingClientRect(), i = icon?.getBoundingClientRect();
    const look = getComputedStyle(chip), words = getComputedStyle(name), copy = node('wm-chip');
    Object.assign(copy.style, {
      width:c.width + 'px', height:c.height + 'px', borderRadius:look.borderRadius, color:words.color, backgroundColor:look.backgroundColor,
      fontSize:words.fontSize, fontWeight:words.fontWeight, fontFamily:words.fontFamily,
      paddingLeft:(i ? i.left : n.left) - c.left + 'px', gap:(i ? n.left - i.right : 0) + 'px'
    });
    if (icon) {
      const mark = icon.cloneNode(true);
      Object.assign(mark.style, {width:i.width + 'px', height:i.height + 'px', flex:'none', margin:'0'});
      copy.append(mark);
    }
    copy.append(name.textContent);
    return copy;
  }
  function toComposer(source, find) {
    const a = source?.getBoundingClientRect();
    if (off() || !a?.width) return;
    let chip = null, copy = null, t0 = 0, waited = 0;
    function frame(clock) {
      if (!chip) {
        const found = find();
        if (!found?.getBoundingClientRect().width) {
          if (++waited < 90) requestAnimationFrame(frame);
          return;
        }
        copy = likeness(found);
        if (!copy) return;
        chip = found;
        chip.style.visibility = 'hidden';
        document.body.append(copy);
        t0 = clock;
      }
      const u = span(clock - t0, 0, 560), v = 1 - Math.pow(1 - u, 4), b = chip.getBoundingClientRect();
      const x = mix(a.left, b.left, v), y = mix(a.top + (a.height - b.height) / 2, b.top, v) - 16 * Math.sin(Math.PI * v);
      copy.style.transform = `translate(${x}px,${y}px)`;
      if (u < 1 && chip.isConnected) return requestAnimationFrame(frame);
      chip.style.visibility = '';
      copy.remove();
      chip.animate([{backgroundColor:'#d6e4ff'}, {}], {duration:700, easing:'ease-out'});
    }
    requestAnimationFrame(frame);
  }

  window.WorkbenchMotion = {send, entering, toReport, toComposer, cancel:() => trip?.cancel()};
})();
