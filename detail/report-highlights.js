(() => {
  'use strict';

  // 和原型稿一致，结合报告题目、提问和正文中的判断词给段落、句子打分。
  function queryKeywords(report) {
    const raw = [report.title, report.draft?.prompt].join(' ');
    const stop = /的|和|与|及|或|在|对|从|是|一个|进行|分析|研究|报告|如何|什么|哪些|请|帮我|写|生成|需要|关于|根据|以及|并|等|为|以|中|上|下|内|外/g;
    const counts = new Map();
    const add = word => counts.set(word, (counts.get(word) || 0) + 1);
    for (const part of raw.replace(stop, ' ').match(/[\u4e00-\u9fa5]{2,8}|[A-Za-z]{3,}/g) || []) {
      if (/^[\u4e00-\u9fa5]{5,}$/.test(part)) {
        for (let i = 0; i < part.length - 1; i++) add(part.slice(i, i + 2));
      } else add(part);
    }
    return [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a)).slice(0, 14);
  }

  function score(text, keywords, heading) {
    const signals = text.match(/建议|应|优先|结论|判断|综上|因此|表明|意味着|更合适|关键在于|可以进入|不宜|总体上|由此/g) || [];
    const matches = keywords.filter(word => text.includes(word)).length * 0.4;
    if (heading === undefined) return signals.length * 0.7 + matches;
    const judgments = signals.length + (text.match(/说明/g) || []).length;
    return Math.min(judgments * 0.7, 2.8) + Math.min(matches, 1.6)
      + (/结论|建议|决策|发现|判断|路径|提请/.test(heading) ? 1.5 : 0)
      + (text.length >= 40 && text.length <= 160 ? 0.3 : 0);
  }

  function detectKeyPoints(editor, keywords) {
    const blocks = [...editor.children];
    const chapterTag = ['H2', 'H3', 'H4'].find(tag => blocks.some(el => el.tagName === tag));
    const rows = [];
    let heading = '', chapter = '';
    for (const el of blocks) {
      if (/^H[1-4]$/.test(el.tagName)) {
        heading = el.textContent.trim();
        if (el.tagName === chapterTag) chapter = heading;
      } else if (el.tagName === 'P') {
        const text = el.textContent.trim();
        if (text.length >= 20) rows.push({ el, text, heading, chapter });
      }
    }
    const limit = Math.max(3, Math.min(8, Math.round(rows.length * 0.1)));
    const conclusions = rows.filter(row => /结论|建议|总结|结语|下一步|提请|决策/.test(row.chapter.split(/[（(]/)[0]));
    // 有结论章节就只从该章节选。没有时才从全文选，每个小节最多两段。
    const candidates = conclusions.length ? conclusions : rows;
    for (const row of candidates) row.score = score(row.text, keywords, conclusions.length ? row.chapter : row.heading);
    const picked = new Set(), perSection = new Map();
    for (const row of candidates.sort((a, b) => b.score - a.score)) {
      if (!conclusions.length) {
        const section = row.heading.split(/[（(]/)[0];
        const count = perSection.get(section) || 0;
        if (row.score < 1.4 || count >= 2) continue;
        perSection.set(section, count + 1);
      }
      picked.add(row.el);
      if (picked.size === limit) break;
    }
    return picked;
  }

  // 只给正文文字着色。引文编号参与偏移计算，但保留自己的颜色和点击区域。
  // Range 不拆分可编辑节点，划词、改写、撤销和审查快照仍使用原有正文。
  function sentenceRanges(p, keywords) {
    const text = p.textContent;
    const sentences = [];
    if (text.length >= 40) {
      for (const match of text.matchAll(/[^。！？；]+[。！？；]?/g)) {
        const value = match[0].trim();
        if (value.length < 8) continue;
        const weight = score(value, keywords);
        if (weight > 0) sentences.push({ start: match.index, end: match.index + match[0].length, weight });
      }
    }
    const best = sentences.sort((a, b) => b.weight - a.weight).slice(0, 2).sort((a, b) => a.start - b.start);
    // 短段落或没有独立判断句时仍标整段，但跳过文中的引用按钮。
    if (!best.length) best.push({start: 0, end: text.length});
    const ranges = [];
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let offset = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const start = offset;
      offset += node.length;
      if (node.parentElement.closest('[data-source],button,[contenteditable="false"]')) continue;
      for (const sentence of best) {
        const from = Math.max(start, sentence.start), to = Math.min(offset, sentence.end);
        if (from >= to || !node.data.slice(from - start, to - start).trim()) continue;
        const range = document.createRange();
        range.setStart(node, from - start);
        range.setEnd(node, to - start);
        ranges.push(range);
      }
    }
    return ranges;
  }

  function init({ editor, reader, report, sessionId, revision }) {
    const workspace = editor.closest('.workspace');
    const toggle = document.getElementById('rw-toggle-highlights');
    const tools = workspace.querySelector('.rw-kp-tools');
    const single = tools.querySelector('#rw-kp-locate');
    const back = document.getElementById('rw-kp-return');
    const count = tools.querySelector('.rw-kp-count');
    const nav = tools.querySelector('.rw-kp-nav');
    const prev = nav.querySelector('[data-step="-1"]');
    const next = nav.querySelector('[data-step="1"]');
    prev.innerHTML = window.ReadingIcons.ChevronLeft;
    next.innerHTML = window.ReadingIcons.ChevronRight;

    const key = 'rw-points:v2:' + JSON.stringify([sessionId, revision]);
    const keywords = queryKeywords(report);
    let on = true;
    try { on = localStorage.getItem(key + ':on') !== '0'; } catch {}
    let points = [], current = null, origin = null, flashTimer = 0;
    let activeMark = null;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    // 编辑区外留出独立标记层。选取、复制和保存时只有原文进入文档。
    const ink = document.createElement('div');
    ink.className = 'rw-kp-ink';
    ink.setAttribute('aria-hidden', 'true');
    const runs = new Map();
    const strokes = [];
    let activeLine, pendingCue;

    function layoutInk() {
      if (!ink.isConnected) return;
      const area = ink.getBoundingClientRect();
      if (!area.width) return;
      const lines = [];
      for (const [p, ranges] of runs) {
        for (const range of ranges) {
          for (const rect of range.getClientRects()) {
            if (!rect.width || !rect.height) continue;
            const last = lines.at(-1);
            // 加粗或链接可能拆开同一行的文字。只拼接相邻区间，保留引文编号的空隙。
            if (last?.p === p && Math.abs(last.y - rect.top) < 2 && Math.abs(last.end - rect.left) < 1.5) {
              last.end = rect.right;
              continue;
            }
            lines.push({p, x: rect.left, end: rect.right, y: rect.top, h: rect.height});
          }
        }
      }
      // 先测量、再写入。切换当前观点时复用笔迹，正文布局保持不变。
      while (strokes.length > lines.length) strokes.pop().remove();
      for (const [i, line] of lines.entries()) {
        if (!strokes[i]) {
          const mark = document.createElement('span');
          mark.className = 'rw-kp-stroke';
          strokes.push(mark);
          ink.append(mark);
        }
        const mark = strokes[i];
        mark.point = line.p;
        mark.classList.toggle('is-hot',line.p===hoverPoint);
        mark.style.left = Math.round(line.x - area.left) - 1 + 'px';
        mark.style.top = Math.round(line.y - area.top) + 'px';
        mark.style.width = Math.round(line.end - line.x) + 2 + 'px';
        mark.style.height = Math.round(line.h) + 'px';
        mark.classList.toggle('is-current', line.p === current);
      }
    }

    function paint() {
      activeLine = null;
      runs.clear();
      const registry = window.CSS?.highlights;
      registry?.delete('rw-kp-mark');
      registry?.delete('rw-kp-current');
      if (editor.hidden || !points.length || (!on && !flashTimer)) {
        ink.remove();
        return;
      }
      if (!ink.isConnected) editor.before(ink);
      for (const p of editor.querySelectorAll(':scope > p.rw-key-point')) {
        if (!on && p !== current) continue;
        const ranges = sentenceRanges(p, keywords);
        if (!ranges.length) continue;
        if (p === current) activeLine = ranges[0];
        runs.set(p, ranges);
      }
      // 系统强制颜色模式仍用原生高亮，优先级低于审查和论证定位。
      if (registry && window.Highlight) {
        const base = new Highlight(), active = new Highlight();
        for (const [p, ranges] of runs) {
          for (const range of ranges) (p === current ? active : base).add(range);
        }
        base.priority = -2;
        active.priority = -1;
        registry.set('rw-kp-mark', base);
        registry.set('rw-kp-current', active);
      }
      layoutInk();
    }

    function updateTools() {
      const n = points.length;
      const i = points.indexOf(current);
      workspace.dataset.highlights = !editor.hidden && on && n ? 'on' : 'off';
      tools.hidden = editor.hidden || !n;
      const selected = !tools.hidden && on ? current : null;
      if (selected !== activeMark) {
        activeMark = selected;
        window.dispatchEvent(new CustomEvent('report-point-active', { detail: activeMark }));
      }
      toggle.setAttribute('aria-pressed', String(on));
      toggle.dataset.tip = (on ? '隐藏' : '显示') + '正文高亮';
      back.hidden = tools.hidden || n < 2 || origin === null;
      single.hidden = n !== 1;
      single.textContent = origin === null ? '定位' : '返回';
      single.setAttribute('aria-label', origin === null ? '定位到观点原文' : '回到原阅读位置');
      single.dataset.tip = origin === null ? '定位到观点原文' : back.dataset.tip;
      nav.hidden = n < 2;
      const label = i < 0 ? n + ' 条' : (i + 1) + ' / ' + n;
      if (count.getAttribute('aria-label') !== label) {
        count.setAttribute('aria-label', label);
        if (i < 0) count.textContent = label;
        else {
          const ordinal = document.createElement('strong');
          ordinal.textContent = String(i + 1);
          const slash = document.createElement('span');
          slash.textContent = '/';
          count.replaceChildren(ordinal, slash, String(n));
        }
      }
      const hint = origin === null ? '' : ' · Esc 返回原处';
      prev.dataset.tip = '上一条观点' + hint;
      next.dataset.tip = '下一条观点' + hint;
    }

    function visiblePoint() {
      if (points.length < 2 || editor.hidden) return null;
      const box = reader.getBoundingClientRect();
      const visible = p => {
        const rect = p.getBoundingClientRect();
        return rect.height && rect.bottom > box.top + 18 && rect.top < box.bottom - 24;
      };
      if (current && visible(current)) return current;
      return points.find(visible) || null;
    }

    function followReading() {
      if (editor.hidden || !points.length || flashTimer) return;
      if (origin && Math.abs(reader.scrollTop - returnTop()) < 2) {
        origin = null;
        updateTools();
      }
      if (points.length < 2) return;
      const visible = visiblePoint();
      if (visible === current) return;
      current = visible;
      updateTools();
      paint();
    }

    function refresh() {
      const picked = detectKeyPoints(editor, keywords);
      for (const p of editor.querySelectorAll(':scope > .rw-key-point')) {
        if (picked.has(p)) continue;
        p.classList.remove('rw-key-point');
      }
      for (const p of picked) p.classList.add('rw-key-point');
      const next = [...editor.querySelectorAll(':scope > p.rw-key-point')];
      const changed = next.length !== points.length || next.some((p, i) => points[i] !== p);
      points = next;
      resetNavigation();
      current = visiblePoint();
      updateTools();
      paint();
      if (changed) window.dispatchEvent(new Event('report-points-change'));
    }

    function resetNavigation() {
      clearTimeout(flashTimer);
      flashTimer = 0;
      origin = null;
      current = null;
      pendingCue = null;
    }

    // 已在视口的观点也给出一次定位反馈。跨章时等滚动结束，再加深笔迹。
    function cuePoint() {
      const point = pendingCue;
      pendingCue = null;
      if (!point || point !== current || reduced.matches || !ink.isConnected) return;
      for (const line of ink.querySelectorAll('.is-current')) {
        line.animate([{ backgroundColor: '#ffc368' }, { backgroundColor: 'var(--rw-key-current)' }],
          { duration: 580, easing: 'ease-out' });
      }
    }
    const clampTop = top => Math.max(0, Math.min(reader.scrollHeight - reader.clientHeight, top));
    function scrollToLine(top, point) {
      pendingCue = point;
      window.dispatchEvent(new CustomEvent('report-point-locate', { detail: { point, top } }));
      if (Math.abs(reader.scrollTop - top) < 1 || !('onscrollend' in reader)) cuePoint();
      reader.scrollTo({ top, behavior: reduced.matches ? 'instant' : 'smooth' });
    }

    // 记住最上方可见段落。定位后开合目录或审阅栏，换行也不会改变返回段落。
    function rememberOrigin(frame, point) {
      const top = reader.scrollTop;
      const block = top ? Array.from(editor.children).find(el => el.getBoundingClientRect().bottom > frame.top) : null;
      const offset = block ? block.getBoundingClientRect().top - frame.top : 0;
      return { top, block, offset, point };
    }

    function returnTop() {
      if (!origin?.block?.isConnected) return origin?.top ?? 0;
      return clampTop(reader.scrollTop + origin.block.getBoundingClientRect().top - reader.getBoundingClientRect().top - origin.offset);
    }

    function jump(i) {
      if (!points.length) return;
      const previous = current;
      current = points[(i + points.length) % points.length];
      clearTimeout(flashTimer);
      // 关闭常驻高亮仍可定位，短暂提示后恢复阅读状态。
      flashTimer = on ? 0 : setTimeout(() => {
        flashTimer = 0;
        if (points.length > 1) current = visiblePoint();
        updateTools();
        paint();
      }, 2000);
      paint();
      const box = reader.getBoundingClientRect();
      const line = activeLine?.getClientRects()[0] || current.getBoundingClientRect();
      const y = line.top - box.top;
      let top = reader.scrollTop;
      if (y < 32 || y + line.height > box.height * .74 || current.getBoundingClientRect().bottom > box.bottom - 20) {
        top = clampTop(reader.scrollTop + y - box.height * .32);
        if (top < 32) top = 0;
        if (Math.abs(reader.scrollTop - top) > 40 && !origin) origin = rememberOrigin(box, previous);
      }
      scrollToLine(top, current);
      updateTools();
    }

    function goBack() {
      if (!origin) return;
      const top = returnTop(), previous = origin.point;
      if (document.activeElement === back) toggle.focus({ preventScroll: true });
      resetNavigation();
      if (points.length > 1) current = previous;
      updateTools();
      paint();
      scrollToLine(top);
    }

    function step(delta) {
      if (current) return jump(points.indexOf(current) + delta);
      // 两处观点之间，按阅读方向找最近的一条。末尾与开头循环。
      const top = reader.getBoundingClientRect().top;
      const below = points.findIndex(p => p.getBoundingClientRect().bottom > top + 18);
      jump((below < 0 ? points.length : below) + (delta > 0 ? 0 : -1));
    }

    // 只命中笔迹实际覆盖的文字。阅读层不在可编辑正文中插入按钮或链接。
    let hoverPoint=null, press=null, clickTimer;
    function hit(event) {
      if(!on||editor.hidden||event.target.closest('a,button,[data-source],[contenteditable="false"]'))return;
      const el=event.target.closest('p.rw-key-point');
      for(const range of runs.get(el)||[]) {
        for(const rect of range.getClientRects()){
          if(event.clientX>=rect.left && event.clientX<=rect.right && event.clientY>=rect.top-1 && event.clientY<=rect.bottom+1)
            return {el,range};
        }
      }
    }
    function hover(el=null) {
      if(el===hoverPoint)return;
      hoverPoint=el;
      editor.classList.toggle('rw-kp-hover',!!el);
      if(el)editor.dataset.tip='点击审查这条观点 · Alt + Enter';
      else delete editor.dataset.tip;
      for(const stroke of strokes)stroke.classList.toggle('is-hot',!!el&&stroke.point===el);
    }
    function reviewPoint({el,range}){
      if(!on||editor.hidden||!el.isConnected||!el.contains(range.startContainer))return;
      const prefix=document.createRange();
      prefix.selectNodeContents(el);
      prefix.setEnd(range.startContainer,range.startOffset);
      current=el;
      hover();updateTools();paint();
      editor.dispatchEvent(new CustomEvent('report-review-point',{detail:{el,offset:prefix.toString().length}}));
    }
    editor.addEventListener('pointermove',e=>{
      if(e.buttons){
        if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>5)press=null;
        hover();
      } else if(e.pointerType!=='touch')hover(hit(e)?.el);
    });
    editor.addEventListener('pointerleave',()=>hover());
    editor.addEventListener('pointerdown',e=>{
      clearTimeout(clickTimer);
      const point=hit(e);
      press=point&&{...point,x:e.clientX,y:e.clientY};
    });
    editor.addEventListener('pointercancel',()=>{press=null;hover();});
    editor.addEventListener('click',e=>{
      const point=press;
      press=null;
      if(!point||e.detail!==1||e.button!==0||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey||
         !getSelection()?.isCollapsed||point.el!==hit(e)?.el)return;
      // 双击选词、拖选及输入仍交给正文编辑器。
      clickTimer=setTimeout(()=>{
        if(getSelection()?.isCollapsed && document.activeElement===editor)reviewPoint(point);
      },200);
    });
    editor.addEventListener('keydown',e=>{
      clearTimeout(clickTimer);
      if(!on||e.isComposing||e.key!=='Enter'||!e.altKey)return;
      const s=getSelection();
      if(!s?.isCollapsed||!s.anchorNode)return;
      for(const [el,ranges] of runs){
        const range=ranges.find(r=>r.isPointInRange(s.anchorNode,s.anchorOffset));
        if(range){e.preventDefault();reviewPoint({el,range});break;}
      }
    });
    reader.addEventListener('scroll',()=>hover(),{passive:true});

    toggle.addEventListener('click', () => {
      hover();
      on = !on;
      clearTimeout(flashTimer);
      flashTimer = 0;
      try { localStorage.setItem(key + ':on', on ? '1' : '0'); } catch {}
      updateTools();
      // 像荧光笔一样划过去：打开时一笔一笔划上，关掉时划走再收（12-26）
      const swipe = !reduced.matches && !document.hidden;
      if (on || !swipe || !strokes.length) paint();
      if (!swipe) return;
      const full = 'inset(-3px -3px -3px -3px)', none = on ? 'inset(-3px 100% -3px -3px)' : 'inset(-3px -3px -3px 100%)';
      const turn = strokes.map((stroke, i) => {
        stroke.getAnimations().forEach(run => run.cancel());
        return stroke.animate([{ clipPath: on ? none : full }, { clipPath: on ? full : none }],
          { duration: on ? 260 : 180, delay: Math.min(i, 8) * (on ? 45 : 20), easing: 'cubic-bezier(.3,0,.2,1)', fill: 'both' }).finished;
      });
      const now = on;
      Promise.all(turn).then(() => {
        for (const stroke of strokes) stroke.getAnimations().forEach(run => run.cancel());
        if (on === now) paint();
      }, () => {});
    });
    single.addEventListener('click', () => origin === null ? jump(0) : goBack());
    back.addEventListener('click', goBack);
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    // 按键仅限工具本身，正文编辑和审查面板沿用原来的快捷键。
    document.addEventListener('keydown', event => {
      if (event.isComposing || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === 'Escape' && origin && (tools.contains(event.target) || event.target === back || event.target.closest('.toc-point'))) goBack();
      else if (nav.contains(event.target) && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) step(event.key === 'ArrowRight' ? 1 : -1);
      else return;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
    window.addEventListener('report-view-change', () => {
      hover();
      resetNavigation();
      current = visiblePoint();
      updateTools();
      paint();
    });
    // Two opinions can be visible at once. Keep the counter on the one chosen in review.
    window.addEventListener('review-locate',({detail})=>{
      if(!detail?.block || !points.includes(detail.block))return;
      resetNavigation();
      current=detail.block;
      updateTools();
      paint();
    });
    reader.addEventListener('scrollend', () => {
      followReading();
      cuePoint();
    });
    editor.addEventListener('input', event => { if (!event.isComposing) refresh(); });
    editor.addEventListener('compositionend', () => refresh());
    const observeInk = new ResizeObserver(layoutInk);
    observeInk.observe(editor.closest('.paper'));
    observeInk.observe(editor);
    document.fonts?.ready.then(layoutInk);
    refresh();
    requestAnimationFrame(followReading);
    return {
      locate(point) {
        const index = points.indexOf(point);
        if (index >= 0 && !editor.hidden) jump(index);
      }
    };
  }

  window.ReportHighlights = {
    init,
    // 材料读取自动识别的原句，显示开关只控制阅读层。
    ranges(p, report) {
      return sentenceRanges(p, queryKeywords(report));
    },
    excerpt(p, report) {
      return sentenceRanges(p, queryKeywords(report)).map(range => range.toString()).join('').trim();
    }
  };
})();
