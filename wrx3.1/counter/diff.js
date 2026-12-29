/* Before/after comparison for rewrites, shared by the debate panel and the inline AI rewrite card.
   Chinese text is compared word by word. When most of the text changed, the two versions are
   shown whole, because scattered single-character marks are harder to read than a plain contrast. */
(() => {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let seg = null;
  try { seg = new Intl.Segmenter('zh', {granularity: 'word'}); } catch {}
  const words = s => seg ? Array.from(seg.segment(s), x => x.segment) : Array.from(s);
  function lcs(A, B) {
    const m = Array.from({length: A.length + 1}, () => new Uint16Array(B.length + 1));
    for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++)
      m[i][j] = A[i - 1] === B[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]);
    let i = A.length, j = B.length;
    const keepA = new Set(), keepB = new Set();
    while (i && j) {
      if (A[i - 1] === B[j - 1]) { keepA.add(--i); keepB.add(--j); }
      else if (m[i - 1][j] >= m[i][j - 1]) i--;
      else j--;
    }
    return [keepA, keepB];
  }
  const mark = (arr, keep, tag) => arr.map((w, k) => keep.has(k) || !w.trim() ? esc(w) : '<' + tag + '>' + esc(w) + '</' + tag + '>')
    .join('').replaceAll('</' + tag + '><' + tag + '>', '');
  function compare(a, b) {
    a = String(a ?? ''); b = String(b ?? '');
    if (!a || !b || a === b) return {mode: 'same', before: esc(a), after: esc(b), kept: a === b ? 1 : 0};
    const A = words(a), B = words(b);
    if (A.length * B.length > 120000) return {mode: 'whole', before: esc(a), after: esc(b), kept: 0};
    const [keepA, keepB] = lcs(A, B);
    let kept = 0;
    for (const i of keepA) kept += A[i].length;
    kept /= Math.max(a.length, b.length);
    if (kept < 0.5) return {mode: 'whole', before: esc(a), after: esc(b), kept};
    return {mode: 'inline', before: mark(A, keepA, 'del'), after: mark(B, keepB, 'ins'), kept};
  }
  function html(a, b) {
    const d = compare(a, b);
    return '<div class="ar-diff" data-mode="' + d.mode + '">' +
      '<div class="ar-diff-row is-before"><span>原来</span><p>' + d.before + '</p></div>' +
      '<div class="ar-diff-row is-after"><span>改成</span><p>' + d.after + '</p></div>' +
      (d.mode === 'whole' ? '<small class="ar-diff-note">改动较多，直接对照整段</small>' : '') + '</div>';
  }
  window.ReviewDiff = {compare, html};
})();
