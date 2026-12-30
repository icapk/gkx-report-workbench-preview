/* First visit only: distinguish reviewing a highlighted point from editing a selection.
   It disappears after the first selection or "知道了", and is remembered in this browser. */
(() => {
  'use strict';
  // 「返回图谱」和报告共用一个页面，图谱里用不到这些
  if (new URLSearchParams(location.search).get('view') === 'graph') return;
  const KEY = 'gkx-reading-hint-v1';
  document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    const paper = editor?.closest('.paper');
    if (!editor || !paper) return;
    try { if (localStorage.getItem(KEY) === '1') return; } catch {}
    let hint = null, observer = null, text = null;
    function done() {
      try { localStorage.setItem(KEY, '1'); } catch {}
      hint?.remove(); hint = null;
      observer?.disconnect();
      editor.removeEventListener('report-point-offer', done);
      editor.removeEventListener('report-review-point', done);
      document.removeEventListener('selectionchange', onSelect);
      window.removeEventListener('resize', place);
    }
    function onSelect() {
      const s = getSelection();
      if (s && !s.isCollapsed && editor.contains(s.anchorNode) && s.toString().trim()) done();
    }
    function place() {
      if (!hint) return;
      // 高亮开着才提高亮观点，中途开关也跟着变
      const point = editor.closest('[data-highlights="on"]') && editor.querySelector(':scope > p.rw-key-point');
      const words = (point ? '点击或划选高亮观点可审查' : '正文可直接编辑') + '，选中文字可改写或排版';
      if (text.textContent !== words) text.textContent = words;
      const target = point || editor.querySelector(':scope > p');
      const usable = target && !editor.hidden && target.offsetParent;
      hint.hidden = !usable;
      if (!usable) return;
      const p = target.getBoundingClientRect(), base = paper.getBoundingClientRect();
      const top = p.top - base.top - hint.offsetHeight - 8;
      const rightAligned = p.right - base.left - hint.offsetWidth;
      hint.style.left = Math.max(0, rightAligned) + 'px';
      hint.style.top = Math.max(4, top) + 'px';
    }
    setTimeout(() => {
      if (editor.hidden || !editor.querySelector(':scope > p')) return;
      if (getComputedStyle(paper).position === 'static') paper.style.position = 'relative';
      hint = document.createElement('div');
      hint.className = 'rw-first-hint';
      hint.setAttribute('role', 'note');
      text = document.createElement('span');
      const ok = document.createElement('button');
      ok.type = 'button';
      ok.textContent = '知道了';
      ok.addEventListener('click', done);
      hint.append(text, ok);
      paper.append(hint);
      place();
      editor.addEventListener('report-point-offer', done, {once: true});
      editor.addEventListener('report-review-point', done, {once: true});
      document.addEventListener('selectionchange', onSelect);
      window.addEventListener('resize', place);
      observer = new ResizeObserver(place);
      observer.observe(editor);
      const watch = new MutationObserver(place);
      watch.observe(editor, {attributes: true, attributeFilter: ['hidden', 'contenteditable']});
      watch.observe(editor.closest('.workspace'), {attributes: true, attributeFilter: ['data-highlights']});
    }, 900);
  });
})();
