/* First visit only: clicking or selecting a highlighted point offers review; selecting text offers rewriting and formatting.
   It disappears after the first selection or "知道了", and is remembered in this browser. */
(() => {
  'use strict';
  // 「返回图谱」和报告共用一个页面，图谱里用不到这些
  if (new URLSearchParams(location.search).get('view') === 'graph') return;
  const KEY = 'wrx3.1:gkx-reading-hint-v1';
  document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    const paper = editor?.closest('.paper');
    if (!editor || !paper) return;
    try { if (localStorage.getItem(KEY) === '1') return; } catch {}
    let hint = null, observer = null;
    function done() {
      try { localStorage.setItem(KEY, '1'); } catch {}
      hint?.remove(); hint = null;
      observer?.disconnect();
      editor.removeEventListener('report-review-point', done);
      editor.removeEventListener('report-point-offer', done);
      document.removeEventListener('selectionchange', onSelect);
      window.removeEventListener('resize', place);
    }
    function onSelect() {
      const s = getSelection();
      if (s && !s.isCollapsed && editor.contains(s.anchorNode) && s.toString().trim()) done();
    }
    function place() {
      if (!hint) return;
      const target = editor.querySelector(':scope > p.rw-key-point') || editor.querySelector(':scope > p');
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
      const text = document.createElement('span');
      text.textContent = editor.closest('[data-highlights="on"]') && editor.querySelector('p.rw-key-point')
        ? '点击或划选高亮观点可审查，选中文字可改写或排版'
        : '正文可直接编辑，选中文字可改写或排版';
      const ok = document.createElement('button');
      ok.type = 'button';
      ok.textContent = '知道了';
      ok.addEventListener('click', done);
      hint.append(text, ok);
      paper.append(hint);
      place();
      editor.addEventListener('report-review-point', done, {once: true});
      editor.addEventListener('report-point-offer', done, {once: true});
      document.addEventListener('selectionchange', onSelect);
      window.addEventListener('resize', place);
      observer = new ResizeObserver(place);
      observer.observe(editor);
      new MutationObserver(place).observe(editor, {attributes: true, attributeFilter: ['hidden', 'contenteditable']});
    }, 900);
  });
})();
