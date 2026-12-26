// 审阅界面的动效（2026-12-26）。只管三件事：改了哪里看得见，右栏和正文对得上，开合切换以后知道东西去了哪。
// 只管画面，不碰审查结果、正文和存储。系统设了减少动态效果、标签页在后台时，直接给结果。
// 颜色沿用报告页的约定：黄是正在看的，绿是改好的，橙是观点。
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const off = () => calm.matches || document.hidden;
  const EASE = 'cubic-bezier(.23,1,.32,1)';
  const byId = id => document.getElementById(id);
  const box = el => el.getBoundingClientRect();
  const move = (el, frames, duration, more) => el.animate(frames, {duration, easing:EASE, ...more});
  const reader = () => byId('reader');
  const paper = () => reader().querySelector('.paper');
  const px = values => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v + 'px']));
  function layer(cls, tag = 'div') {
    const el = document.createElement(tag);
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  /* ---------- 开合与切换 ---------- */
  // 收起的那一栏先留个影子，正文让开以后它再退出去
  function shadowOf(el) {
    const r = box(el), copy = el.cloneNode(true), scrolls = '.au-body,.rd-scroll,.ri-scroll,#toc-items';
    const from = [...el.querySelectorAll(scrolls)];
    copy.inert = true;
    copy.setAttribute('aria-hidden', 'true');
    Object.assign(copy.style, {position:'fixed', margin:0, zIndex:11, ...px({left:r.left, top:r.top, width:r.width, height:r.height})});
    return () => {
      const tops = from.map(node => node.scrollTop);
      return {copy, show() {
        document.body.append(copy);
        copy.querySelectorAll(scrolls).forEach((node, i) => { node.scrollTop = tops[i] || 0; });
      }};
    };
  }
  // 右栏、目录开合：正文从原来的位置滑到新位置，栏从自己那一边进来，收起更快
  function panes(change, closing) {
    if (off()) return change();
    const sheet = paper(), view = reader(), sides = [[byId('report-inspector'), 20], [byId('toc'), -16]];
    const was = box(sheet), hidden = sides.map(([el]) => el.hidden);
    const shadow = closing && !closing.hidden ? shadowOf(closing)() : null;
    change();
    const now = box(sheet);
    if (was.width && now.width && Math.abs(was.left - now.left) > 1) {
      view.style.overflowX = 'hidden';
      move(sheet, [{transform:`translateX(${was.left - now.left}px)`}, {transform:'none'}], 240).finished
        .finally(() => { view.style.overflowX = ''; });
    }
    sides.forEach(([el, side], i) => {
      if (hidden[i] && !el.hidden) move(el, [{transform:`translateX(${side}px)`, opacity:0}, {transform:'none', opacity:1}], 220);
      if (shadow && el === closing && el.hidden) {
        shadow.show();
        move(shadow.copy, [{transform:'none', opacity:1}, {transform:`translateX(${side}px)`, opacity:0}], 140).finished.finally(() => shadow.copy.remove());
      }
    });
  }
  // 右栏里换一种审阅方式、进出二级内容：往哪边走就从哪边进来
  function tab(panel, dir) {
    if (!off() && panel) move(panel, [{opacity:0, transform:`translateX(${dir * 14}px)`}, {opacity:1, transform:'none'}], 180);
  }
  // 正文、简报、网页之间切换：名称下面那条线滑过去，内容跟着换
  function view(from, to, content) {
    if (off() || !to || !content) return;
    const a = from && box(from), b = box(to), dir = a && a.left > b.left ? -1 : 1;
    if (a?.width && b.width && from !== to) {
      to.animate([{transform:`translateX(${a.left - b.left}px) scaleX(${(a.width - 20) / (b.width - 20)})`}, {transform:'none'}],
        {duration:240, easing:EASE, pseudoElement:'::after'});
    }
    move(content, [{opacity:0, transform:`translateX(${dir * 14}px)`}, {opacity:1, transform:'none'}], 200);
  }
  // 弹窗里进出下一级
  function push(dialog, dir) {
    if (off()) return;
    for (const el of dialog.querySelectorAll(':scope > .au-modal-body, :scope > header h2')) {
      move(el, [{opacity:0, transform:`translateX(${dir * 12}px)`}, {opacity:1, transform:'none'}], 180);
    }
  }
  // 开关重画以后，从原来那一边滑过来
  function toggle(el) {
    if (off()) return;
    const on = el.getAttribute('aria-checked');
    el.setAttribute('aria-checked', String(on !== 'true'));
    void el.offsetWidth;
    el.setAttribute('aria-checked', on);
  }
  // 上面少了一条提示：正文滑上去，不跳
  function shift(change) {
    if (off()) return change();
    const sheet = paper(), top = box(sheet).top;
    change();
    const gap = top - box(sheet).top;
    if (Math.abs(gap) > 1) move(sheet, [{transform:`translateY(${gap}px)`}, {transform:'none'}], 200);
  }
  // 目录里展开、收起一章：留下的滑到新位置，新出来的淡进来
  function rows(host, selector) {
    if (off() || !host.offsetParent) return () => {};
    const shown = () => [...host.querySelectorAll(selector)].filter(el => !el.hidden);
    const before = new Map(shown().map(el => [el, box(el).top]));
    return () => {
      const list = shown();
      for (const el of list) for (const run of el.getAnimations()) if (run.id === 'rm-row') run.cancel();
      for (const [el, top] of list.map(el => [el, box(el).top])) {
        const old = before.get(el);
        if (old == null) move(el, [{opacity:0, transform:'translateY(-4px)'}, {opacity:1, transform:'none'}], 180, {id:'rm-row'});
        else if (Math.abs(old - top) > 1) move(el, [{transform:`translateY(${old - top}px)`}, {transform:'none'}], 200, {id:'rm-row'});
      }
    };
  }

  /* ---------- 审查列表 ---------- */
  function tick() {
    const mark = layer('rm-tick', 'span');
    mark.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="m5 12.5 4.5 4.5L19 7"/></svg>';
    return mark;
  }
  function draw(path, delay = 0) {
    path.setAttribute('pathLength', '1');
    move(path, [{strokeDasharray:'1 1', strokeDashoffset:1}, {strokeDasharray:'1 1', strokeDashoffset:0}], 280, {delay, fill:'backwards', easing:'cubic-bezier(.3,0,.2,1)'});
  }
  function roll(el, from, to) {
    const text = el.firstChild, t0 = performance.now(), tint = to > from ? 'var(--rw-success)' : 'var(--rw-error)';
    (function step() {
      if (!el.isConnected) return;
      const u = Math.min(1, (performance.now() - t0) / 460);
      text.nodeValue = Math.round(from + (to - from) * (1 - Math.pow(1 - u, 3)));
      if (u < 1) requestAnimationFrame(step);
    })();
    el.animate([{color:tint}, {color:tint, offset:.55}, {}], {duration:1200});
  }
  const kept = new WeakMap();      // 每个面板上一次看到的评分，重新审查时从那里接着变
  function figures(panel) {
    const score = panel.querySelector('.au-score strong');
    return {score, value:score ? parseInt(score.firstChild?.nodeValue, 10) : NaN, counts:[...panel.querySelectorAll('.au-total strong, .au-tabs b')]};
  }
  function entries(panel) {
    return [...panel.querySelectorAll('.au-body:not(.rm-ghosts) > article')].map(el => {
      const r = box(el), name = el.querySelector('.review-copy strong');
      return {el, key:el.dataset.key || el.textContent, top:r.top, height:r.height, left:r.left, width:r.width, head:name ? box(name).top - r.top : 0};
    });
  }
  /* 列表重画前后各量一次。how：open 展开收起，fix 改好了，ignore 忽略或恢复，filter 换筛选，result 审完，其余不动 */
  function list(panel, how) {
    if (!how || off() || !panel.offsetParent) return null;
    const before = entries(panel), old = figures(panel), texts = old.counts.map(el => el.textContent);
    if (Number.isFinite(old.value)) kept.set(panel, old.value);
    return () => {
      const body = panel.querySelector('.au-body');
      if (!body) return;
      const now = figures(panel), after = entries(panel);
      if (how !== 'open' && how !== 'filter') {
        const from = Number.isFinite(old.value) ? old.value : kept.get(panel);
        if (Number.isFinite(from) && Number.isFinite(now.value) && from !== now.value) roll(now.score, from, now.value);
        if (texts.length === now.counts.length) now.counts.forEach((el, i) => { if (el.textContent !== texts[i]) pop(el); });
      }
      if (how === 'filter') return void move(body, [{opacity:.2}, {opacity:1}], 140);
      if (how === 'result') {
        const stats = panel.querySelector('.au-stats');
        if (stats) move(stats, [{opacity:0}, {opacity:1}], 160);
        [...body.children].slice(0, 9).forEach((el, i) => move(el, [{opacity:0, transform:'translateY(6px)'}, {opacity:1, transform:'none'}], 220, {delay:40 + i * 32, fill:'backwards'}));
        finish(body);
        return;
      }
      const names = new Set(after.map(row => row.key)), was = new Map(before.map(row => [row.key, row]));
      const frame = box(body), gone = before.filter(row => !names.has(row.key) && row.top < frame.bottom && row.top + row.height > frame.top).slice(0, 12);
      const wait = how === 'fix' && gone.length ? 160 : 0, timing = {delay:wait, fill:'backwards'}, folded = [];
      for (const row of after) {
        const o = was.get(row.key);
        if (!o) { move(row.el, [{opacity:0}, {opacity:1}], 180, timing); continue; }
        // 展开和收起时标题离上沿的距离不一样，按标题对齐，标题才不会跳一下
        const dy = o.top - row.top, grow = row.height - o.height, d = row.head - o.head;
        if (grow > 4) {
          move(row.el, [{transform:`translateY(${dy - d}px)`, clipPath:`inset(0 -9px ${Math.max(0, grow - d)}px)`}, {transform:'none', clipPath:'inset(0 -9px 0px)'}], 240, timing);
          continue;
        }
        if (Math.abs(dy) > 1) move(row.el, [{transform:`translateY(${dy}px)`}, {transform:'none'}], 240, timing);
        if (grow < -4) folded.push({...o, to:row, dy, d});
      }
      // 处理掉的那条往它后面那一条的新位置收，上面有别的在收起时也跟得住
      const place = new Map(after.map(row => [row.key, row]));
      for (const row of gone) {
        const at = before.indexOf(row), next = before.slice(at + 1).find(r => place.has(r.key)), prev = before.slice(0, at).reverse().find(r => place.has(r.key));
        const end = next ? place.get(next.key).top : prev ? place.get(prev.key).top + place.get(prev.key).height : row.top;
        row.dy = end - row.top;
      }
      if (gone.length || folded.length) leave(panel, frame, gone, folded, how, wait);
      if (!after.length) finish(body, wait);
    };
  }
  const pop = el => move(el, [{opacity:0, transform:'translateY(5px)'}, {opacity:1, transform:'none'}], 200);
  // 旧的那几条拿来当替身。处理掉的：改好的先打勾，再收起，忽略的直接收起；展开着的那条收起来时，内容跟着一起收
  function leave(panel, frame, gone, folded, how, wait) {
    const host = panel.querySelector('.au-body'), ghosts = layer('au-body rm-ghosts'), base = box(panel);
    Object.assign(ghosts.style, px({left:frame.left - base.left, top:frame.top - base.top, width:host.clientWidth, height:frame.height}));
    panel.append(ghosts);
    const stand = (row, top) => {
      Object.assign(row.el.style, px({left:row.left - frame.left, top:top - frame.top, width:row.width}));
      ghosts.append(row.el);
      return row.el;
    };
    const runs = gone.map(row => {
      const el = stand(row, row.top);
      if (how === 'fix') {
        const line = el.querySelector('.review-row'), mark = tick();
        line?.querySelectorAll('.au-quick,.review-toggle').forEach(button => button.remove());
        line?.append(mark);
        draw(mark.querySelector('path'));
      }
      return move(el, [{height:row.height + 'px', transform:'none', opacity:1}, {height:'0px', transform:`translateY(${row.dy}px)`, opacity:0}], 240, {delay:wait, fill:'both'}).finished;
    }).concat(folded.map(row => move(stand(row, row.to.top), [
      {height:row.height + 'px', transform:`translateY(${row.dy}px)`, opacity:1},
      {opacity:1, offset:.9},
      {height:row.to.height - row.d + 'px', transform:`translateY(${row.d}px)`, opacity:0}
    ], 240, {delay:wait, fill:'both'}).finished));
    Promise.allSettled(runs).then(() => ghosts.remove());
  }
  // 都处理完了、没发现问题：那个勾现画出来
  function finish(body, delay = 0) {
    const done = body.querySelector('.au-done path');
    if (done) draw(done, delay + 80);
  }

  /* ---------- 审查中 ---------- */
  let stopScan = null;
  function scan(kind, ms) {
    stopScan?.();
    const sheet = paper(), host = reader().parentElement;
    if (off() || !sheet || byId('editor').hidden) return;
    // 全文观点审查：一条一条点亮，看得出正在审哪一条
    if (kind === 'd') {
      const groups = new Map();
      for (const stroke of sheet.querySelectorAll('.rw-kp-stroke')) groups.set(stroke.point, [...(groups.get(stroke.point) || []), stroke]);
      if (groups.size) {
        const beat = ms / groups.size, runs = [...groups.values()].flatMap((group, i) => group.map(el =>
          el.animate([{}, {transform:'skewX(-6deg) scaleY(.96)', backgroundColor:'var(--rw-key-current)', offset:.35}, {}], {duration:beat + 260, delay:i * beat, easing:'ease-in-out'})));
        stopScan = () => { stopScan = null; runs.forEach(run => run.cancel()); };
        return;
      }
    }
    // 质量审查：一道淡黄的光从上往下走一遍，看得出正在读这份稿子
    const base = box(host), frame = box(reader()), page = box(sheet), band = layer('rm-scan'), light = layer('', 'i');
    const left = Math.max(page.left, frame.left), right = Math.min(page.right, frame.right);
    Object.assign(band.style, px({left:left - base.left, top:frame.top - base.top, width:right - left, height:frame.height}));
    band.append(light);
    host.append(band);
    light.animate([{transform:'translateY(-150px)'}, {transform:`translateY(${frame.height}px)`}], {duration:ms, easing:'cubic-bezier(.45,.05,.55,.95)', iterations:Infinity});
    stopScan = () => {
      stopScan = null;
      band.animate([{opacity:1}, {opacity:0}], {duration:140, fill:'forwards'}).finished.finally(() => band.remove());
    };
  }

  /* ---------- 正文和右栏对得上 ---------- */
  let clear = null;
  // 正文改了：改动的那几个字从左到右铺一层绿，停一下再退掉。改在看不见的地方，就让目录里那一节亮一下
  function changed(ranges) {
    clear?.();
    const list = ranges.filter(range => range?.getClientRects().length), frame = box(reader());
    if (!list.length || document.hidden) return;
    const seen = list.filter(range => { const r = box(range); return r.bottom > frame.top + 4 && r.top < frame.bottom - 4; });
    if (!seen.length) {
      const at = list[0].startContainer, block = (at.nodeType === 1 ? at : at.parentElement).closest('#editor > *');
      if (block) window.dispatchEvent(new CustomEvent('report-text-changed', {detail:block}));
      return;
    }
    const editor = byId('editor'), ink = layer('review-ink rm-changed');
    editor.after(ink);
    const sheet = box(ink), spans = [];
    for (const range of seen) for (const r of range.getClientRects()) {
      if (!r.width || !r.height) continue;
      const line = document.createElement('span');
      Object.assign(line.style, px({left:r.left - sheet.left, top:r.top - sheet.top, width:r.width, height:r.height}));
      line.style.setProperty('--i', Math.min(spans.length, 8));
      spans.push(line);
    }
    ink.append(...spans);
    const width = sheet.width, size = new ResizeObserver(() => { if (Math.abs(box(ink).width - width) > 1) clear?.(); });
    const timer = setTimeout(() => clear?.(), 2600);
    clear = () => { clear = null; clearTimeout(timer); size.disconnect(); editor.removeEventListener('input', clear); ink.remove(); };
    size.observe(ink);
    editor.addEventListener('input', clear);
  }
  // 整句换掉时，只标真正变了的那一段；词和短语整个标，一两个字的绿太小看不见
  function span(before, after) {
    const size = Math.min(before.length, after.length);
    let head = 0, tail = 0;
    if (after.length > 12) {
      while (head < size && after[head] === before[head]) head++;
      while (tail < size - head && after.at(-1 - tail) === before.at(-1 - tail)) tail++;
    }
    return [head, after.length - tail];
  }
  // 落点亮一下
  function flash(el, color = 'var(--rw-success-soft)') {
    if (el && !off()) el.animate([{backgroundColor:color}, {backgroundColor:color, offset:.4}, {}], {duration:1200, easing:'ease-out'});
  }
  // 点正文里的观点：一点橙光从那句话飞到右栏，落下时那条意见亮一下
  function spark(from, find) {
    if (off() || !from?.width) return;
    const target = find(), aim = target && box(target);
    if (!aim?.width) return;
    const start = [from.right, from.top + from.height / 2], end = [aim.left + 20, aim.top + Math.min(24, aim.height / 2)];
    const bend = Math.min(90, Math.abs(end[0] - start[0]) * .16), host = layer('rm-sparks');
    document.body.append(host);
    const path = Array.from({length:13}, (_, i) => {
      const u = i / 12, k = 1 - u, cx = (start[0] + end[0]) / 2, cy = Math.min(start[1], end[1]) - bend;
      return {transform:`translate(${k * k * start[0] + 2 * k * u * cx + u * u * end[0]}px,${k * k * start[1] + 2 * k * u * cy + u * u * end[1]}px)`};
    });
    const dots = [16, 13, 11, 10, 9, 8, 7, 6].map((size, i) => {
      const dot = document.createElement('i');
      Object.assign(dot.style, px({left:-size / 2, top:-size / 2, width:size, height:size}), {opacity:1 - i * .11});
      host.append(dot);
      return dot.animate(path, {duration:340, delay:i * 6, easing:'cubic-bezier(.4,0,.3,1)', fill:'both'}).finished;
    });
    dots[0].then(() => {
      const el = find();
      if (el) el.animate([{backgroundColor:'#fff3e0', boxShadow:'0 0 0 9px #fff3e0'}, {offset:.35, backgroundColor:'#fff3e0', boxShadow:'0 0 0 9px #fff3e0'},
        {backgroundColor:'rgb(255 243 224 / 0%)', boxShadow:'0 0 0 9px rgb(255 243 224 / 0%)'}], {duration:1100, easing:'ease-out'});
    }, () => {});
    Promise.allSettled(dots).then(() => host.remove());
  }

  window.ReviewMotion = {panes, tab, view, push, toggle, shift, rows, list, scan, stopScan:() => stopScan?.(), changed, span, flash, spark, pop:el => { if (el && !off()) pop(el); }, calm:off};
})();
