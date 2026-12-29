// 审阅界面的反馈（2026-12-27）：只在原地淡入淡出，不移动。改了哪里看得见，右栏换了什么看得见。
// 只管画面，不碰审查结果、正文和存储。系统设了减少动态效果、标签页在后台时，直接给结果。
// 颜色沿用报告页的约定：黄是正在看的，绿是改好的，橙是观点。
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const off = () => calm.matches || document.hidden;
  const byId = id => document.getElementById(id);
  const px = values => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v + 'px']));

  // 换出来的内容在原地淡出来
  function appear(el, duration = 160) {
    if (el && !off()) el.animate([{opacity:0}, {opacity:1}], {duration, easing:'ease-out'});
  }
  // 落点亮一下
  function flash(el, color = 'var(--rw-success-soft)') {
    if (el && !off()) el.animate([{backgroundColor:color}, {backgroundColor:color, offset:.4}, {}], {duration:1200, easing:'ease-out'});
  }
  // 右栏、目录打开：正文直接让到位，栏在原地淡出来；收起时直接收
  function panes(change) {
    const sides = [byId('report-inspector'), byId('toc')], hidden = sides.map(el => el.hidden);
    change();
    sides.forEach((el, i) => { if (hidden[i] && !el.hidden) appear(el); });
  }

  /* 审查列表重画前后各看一眼。how：open 展开收起，fix 改好了，ignore 忽略或恢复，filter 换筛选，result 审完 */
  function list(panel, how) {
    if (!how || off() || !panel.offsetParent) return null;
    const opened = () => [...panel.querySelectorAll('.au-body > article:not(.au-compact)')];
    const figures = () => [...panel.querySelectorAll('.au-total-score strong, .au-part-head b, .au-tabs b')];
    const before = new Set(opened().map(el => el.dataset.key)), texts = figures().map(el => el.textContent);
    return () => {
      if (how === 'filter' || how === 'result') {
        if (how === 'result') appear(panel.querySelector('.au-scorecard'));
        return appear(panel.querySelector('.au-body'));
      }
      // 新打开的那条，内容淡出来；变了的数字淡一下
      for (const el of opened()) if (!before.has(el.dataset.key)) for (const part of [...el.children].slice(1)) appear(part, 180);
      const now = figures();
      if (now.length === texts.length) now.forEach((el, i) => { if (el.textContent !== texts[i]) appear(el, 260); });
    };
  }

  // 正文改了：改动的那几个字铺一层绿，停一下再淡掉。改在看不见的地方，就让目录里那一节亮一下
  let clear = null;
  function changed(ranges) {
    clear?.();
    const list = ranges.filter(range => range?.getClientRects().length), frame = byId('reader').getBoundingClientRect();
    if (!list.length || document.hidden) return;
    const seen = list.filter(range => { const r = range.getBoundingClientRect(); return r.bottom > frame.top + 4 && r.top < frame.bottom - 4; });
    if (!seen.length) {
      const at = list[0].startContainer, block = (at.nodeType === 1 ? at : at.parentElement).closest('#editor > *');
      if (block) window.dispatchEvent(new CustomEvent('report-text-changed', {detail:block}));
      return;
    }
    const editor = byId('editor'), ink = document.createElement('div');
    ink.className = 'review-ink rm-changed';
    ink.setAttribute('aria-hidden', 'true');
    editor.after(ink);
    const sheet = ink.getBoundingClientRect(), spans = [];
    for (const range of seen) for (const r of range.getClientRects()) {
      if (!r.width || !r.height) continue;
      const line = document.createElement('span');
      Object.assign(line.style, px({left:r.left - sheet.left, top:r.top - sheet.top, width:r.width, height:r.height}));
      spans.push(line);
    }
    ink.append(...spans);
    const size = new ResizeObserver(() => { if (Math.abs(ink.getBoundingClientRect().width - sheet.width) > 1) clear?.(); });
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

  window.ReviewMotion = {appear, flash, panes, list, changed, span};
})();
