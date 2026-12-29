// 读本地文件：补充材料窗口用。文字在这里读出来，只留摘录和正文前一段，不上传、不存盘。
(() => {
  'use strict';
  const clean = value => typeof value === 'string' ? value.trim() : '';
  const key = (...parts) => parts.map(part => encodeURIComponent(part)).join(':');
  function dateOf(f) {
    const value = f.date || f.added || f.uploadedAt || f.lastModified;
    if (!value) return '';
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    return date.toLocaleDateString('sv-SE', {timeZone:'Asia/Shanghai'});
  }
  function excerptOf(value) {
    const sample = clean(value).slice(0, 1200);
    if (/[\u0000\ufffd]/.test(sample)) return '';
    const text = sample.replace(/^#{1,6}\s+[^\n]+\n+/gm, '').replace(/\s+/g, ' ').trim();
    const chars = Array.from(text);
    return chars.length > 180 ? chars.slice(0, 180).join('') + '…' : text;
  }

  // Files the reader adds from this computer. Same formats, size limit and wording as the former supplement dialog
  // in the report's quality panel. Nothing is uploaded: text is read here and only the excerpt is kept.
  const localFormats = /\.(docx|xlsx|txt|md|csv|json)$/i;
  const localLimit = {bytes:50 * 1024 * 1024, files:10};
  async function readFiles(inputs, existing = []) {
    const kb = await import('../assets/knowledge-library.js?v=05026efb5704');
    const rows = [], skipped = [], known = new Set(existing.map(row => row.id));
    for (const file of inputs) {
      const id = key('local', file.name, file.lastModified, file.size);
      if (known.has(id)) { skipped.push('「' + file.name + '」已经加过了'); continue; }
      if (/\.pdf$/i.test(file.name)) { skipped.push('「' + file.name + '」是 PDF，暂时读不了，请先另存为 Word 或 TXT'); continue; }
      if (!localFormats.test(file.name)) { skipped.push('「' + file.name + '」格式不支持'); continue; }
      if (file.size > localLimit.bytes) { skipped.push('「' + file.name + '」超过 50 MB'); continue; }
      if (known.size >= localLimit.files) { skipped.push('最多 10 个文件，后面的没有加'); break; }
      const record = await kb.readLocal({name:file.name, blob:file, size:file.size});
      const text = clean(record.text);
      if (!kb.getKnowledgeFileState(record).ready || !text) { skipped.push('「' + file.name + '」没有读到文字'); continue; }
      known.add(id);
      rows.push({id, kind:'local', title:file.name, source:'本地上传', date:dateOf({added:Date.now()}), size:file.size,
        excerpt:excerptOf(text), text:text.slice(0, 60000), available:true, description:'已读取正文'});
    }
    return {rows, skipped};
  }

  window.CounterLibrary = {readFiles, localFormats:'.docx,.xlsx,.txt,.md,.csv,.json'};
})();
