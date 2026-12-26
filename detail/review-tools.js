// Review actions share the report's citation viewer and guarded replacement.
(() => {
  'use strict';

  function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function button(label, onClick, style = 'rd-link') {
    const el = node('button', 'rd-button ' + style, label);
    el.type = 'button';
    el.onclick = onClick;
    return el;
  }

  function init({editor, entries, host, show, locate, notify, stamp, getContext}) {
    let checkCurrent;
    editor.addEventListener('input', () => checkCurrent?.());

    function open(_action, target) {
      if (!target?.selection || !target.text) return notify('请在同一段正文中选取文字。');
      const {text, selection, title} = target;
      const paragraph = editor.querySelectorAll(':scope > p')[selection.paragraph];
      if (editor.hidden || !paragraph || paragraph.textContent.slice(selection.start, selection.end) !== text) {
        return notify('请回到全文，重新选取要审阅的内容。');
      }
      const initial = stamp();
      const scroll = node('div', 'ri-scroll report-scrollbar');
      const foot = node('footer', 'ri-foot');
      const warning = node('p', 'ri-hint rt-warning');
      warning.setAttribute('role', 'alert');
      warning.hidden = true;
      const anchor = node('div', 'ar-quote');
      const line = node('div', 'ar-quote-top');
      const jump = button('定位原文', () => {
        if (stamp() !== initial || !locate(selection, text)) return notify('请在当前全文中重新选取原文。');
        host.dispatchEvent(new CustomEvent('review-locate', {bubbles:true}));
      }, 'rd-link ar-locate');
      jump.insertAdjacentHTML('afterbegin', window.ReadingIcons.ScanText);
      const section = node('span', '', title);
      section.title = title;
      const excerpt = node('blockquote', '', text);
      if (text.length > 100) excerpt.tabIndex = 0;
      line.append(section, jump);
      anchor.append(line, excerpt);
      scroll.append(anchor, warning);
      host.replaceChildren(scroll, foot);
      show('查看依据');
      locate(selection, text, false);

      let stale = false;
      function fail(message) {
        warning.textContent = message;
        warning.hidden = false;
        if (!host.hidden) warning.scrollIntoView?.({block:'nearest'});
      }
      function validate() {
        if (!stale && stamp() === initial && !editor.hidden) return true;
        fail('原文或视图已变化。请在当前全文中重新选取文字。');
        return false;
      }
      checkCurrent = () => {
        if (!stale && stamp() !== initial) {
          stale = true;
          fail('报告已有修改，请在当前全文中重新选取文字。');
          jump.disabled = true;
          foot.querySelectorAll('button').forEach(b => b.disabled = true);
        }
      };

      const focusSourceId = target.focusSourceId ? String(target.focusSourceId) : '';
      // A paragraph citation may cover another sentence. Never infer support from topical similarity.
      const ids = new Set([...paragraph.querySelectorAll('[data-source]')].map(el => el.dataset.source));
      for (const match of paragraph.textContent.matchAll(/\[(\d{1,5})\]/g)) ids.add(match[1]);
      if (focusSourceId) ids.add(focusSourceId);
      scroll.append(node('strong', '', ids.size ? '本段引用（' + ids.size + '）' : '本段未标注来源依据'));
      const kind = window.ReportClaims.passage(text).kind;
      scroll.append(node('p', 'ri-note', ids.size
        ? kind === 'fact' ? '对照下面的出处，看时间、数字和说法对不对得上。' : '引用标在这一段上，请核对它是不是直接支持你选的这句。'
        : kind === 'claim' ? '可对照上下文和补充材料核实这句话。' : kind === 'fact' ? '用这句之前，先找到原始材料核对。' : '这句是说明，不需要出处。'));
      let activeCard = null;
      for (const id of ids) {
        const entry = entries.find(item => item?.id != null && String(item.id) === id) || entries[Number(id)-1];
        if (!entry) {
          scroll.append(node('p', 'ri-note', '[' + id + '] 未找到对应材料。'));
          continue;
        }
        const name = typeof entry === 'string' ? entry : entry.title || entry.name || '引用材料';
        const card = node('div', 'rt-ref-card' + (focusSourceId === String(id) ? ' is-active' : ''));
        card.append(node('div', 'rt-ref-title', '[' + id + '] ' + name));
        if (typeof entry === 'object') {
          const loc = entry.location || entry.source;
          const desc = entry.excerpt || entry.text || entry.summary;
          if (loc) card.append(node('small', 'rt-meta', loc));
          if (desc) card.append(node('p', 'rt-excerpt', desc));
        }
        if (focusSourceId === String(id)) activeCard = card;
        scroll.append(card);
      }
      if (activeCard) requestAnimationFrame(() => activeCard.scrollIntoView?.({block:'nearest'}));
      const next = paragraph.nextElementSibling;
      if (!ids.size && next?.tagName === 'P') {
        const context = node('div', 'rt-context');
        const passage = next.cloneNode(true);
        passage.querySelectorAll('[data-source],button').forEach(el => el.remove());
        context.append(node('small', '', '下文摘录'), node('p', '', passage.textContent.trim()));
        scroll.append(context);
      }
      foot.hidden = kind !== 'claim';
      if (foot.hidden) return;
      let attachments=[];
      const fileList=node('div','rt-local-references');
      scroll.append(fileList);
      foot.append(button('补充材料', () => {
        if(!validate())return;
        window.CounterEvidence.upload({parent:host,ctx:getContext(),sources:attachments,referenceOnly:true,
          onReturn:files=>{
            if(!files||!host.contains(scroll))return;
            attachments=files;
            fileList.replaceChildren();
            for(const file of files){
              const card=node('div','rt-ref-card');
              card.append(node('div','rt-ref-title',file.title));
              if(file.excerpt)card.append(node('p','rt-excerpt',file.excerpt));
              fileList.append(card);
            }
            if(files.length)fileList.scrollIntoView({block:'nearest'});
          }});
      },'rd-ghost'));
    }
    function openSource(sourceId) {
      const id = String(sourceId || '');
      const entry = entries.find(item => item?.id != null && String(item.id) === id) || entries[Number(id) - 1];
      const scroll = node('div', 'ri-scroll report-scrollbar');
      const foot = node('footer', 'ri-foot');
      scroll.append(node('strong', '', '引用材料详情'));
      if (!entry) {
        scroll.append(node('p', 'ri-note', '未找到编号 [' + id + '] 对应的来源记录。'));
      } else {
        const name = typeof entry === 'string' ? entry : entry.title || entry.name || '引用材料';
        const card = node('div', 'rt-ref-card is-active');
        card.append(node('div', 'rt-ref-title', '[' + id + '] ' + name));
        if (typeof entry === 'object') {
          const loc = entry.location || entry.source;
          const desc = entry.excerpt || entry.text || entry.summary;
          if (loc) card.append(node('small', 'rt-meta', loc));
          if (desc) card.append(node('p', 'rt-excerpt', desc));
        }
        scroll.append(card);
      }
      host.replaceChildren(scroll, foot);
      foot.hidden = true;
      show('查看依据');
    }
    return {open, openSource};
  }

  window.ReportReviewTools = {init};
})();
