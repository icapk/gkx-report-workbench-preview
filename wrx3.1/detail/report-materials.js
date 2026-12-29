// 报告正文、自动识别的观点与汇报材料共用一个阅读工作区。
(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  };
  function button(text, run, cls = '') {
    const el = node('button', cls, text);
    el.type = 'button';
    el.addEventListener('click', run);
    return el;
  }

  const icon = paths => `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  const icons = {
    refresh: icon('<path d="M3 12a9 9 0 0 1 9-9 9.8 9.8 0 0 1 6.7 2.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.8 9.8 0 0 1-6.7-2.7L3 16M8 16H3v5"/>')
  };
  const kinds = {
    brief: { label: '决策简报', tip: '从正文提炼核心结论、行动建议和风险等 8 个模块。可在简报中查看对应原文。' },
    html: { label: 'HTML 网页', tip: '生成可离线使用的交互网页，支持查看决策要点、核对证据和搜索完整章节。' }
  };
  const ids = Object.keys(kinds);
  const materialName = id => (id === 'html' ? ' ' : '') + kinds[id].label;

  function init({ editor, reader, report, entries, cycle, sessionId, revision, onTocRefresh, prepare, setMode }) {
    const workspace = editor.closest('.workspace');
    const actions = window.reportActions, engine = window.ReportPerspectives;
    const list = get('mat-list'), home = get('rw-source-back');
    const originNote = get('rw-material-version');
    const origin = node('span');
    const regenerate = button('重新生成', () => {
      if (hasEdits(view) && !pending.has(view) && prepare()) generate(view, true);
    }, 'mat-regenerate');
    regenerate.insertAdjacentHTML('afterbegin', icons.refresh);
    originNote.append(origin, regenerate);
    // 正文正好是某一版时才写版本号，改过就不写
    const version = () => actions.versions().findLast(v => window.ReportDraft.matches(v.html))?.name || '';
    const page = get('format-content');
    const storageKey = 'wrx3.1:rw-materials:v1:' + JSON.stringify([sessionId, revision, cycle.get().version]);
    const saved = {}, pending = new Map(), positions = {}, links = {};
    const hasEdits = id => saved[id] && saved[id].source !== source;
    const snapshot = () => actions.safeHTML(editor.innerHTML);
    const model = () => engine.collect(editor, report, entries, cycle);
    const pointCount = () => editor.querySelectorAll(':scope > p.rw-key-point').length;
    let view = 'full', source = snapshot(), generation = 0;
    const activeContent = () => editor.hidden ? page : editor;

    for (const id of ids) {
      try {
        const item = JSON.parse(localStorage.getItem(storageKey + ':' + id));
        if (item?.source && (id === 'brief' ? item.data?.sections?.length : typeof item.data === 'string')) saved[id] = item;
      } catch { /* 旧的本地缓存不可读时，仍可按当前稿生成。 */ }
      const link = button('', () => openMaterial(id), 'rw-view-link');
      if (id === 'brief') link.setAttribute('aria-haspopup', 'dialog');
      else link.setAttribute('aria-controls', 'format-content');
      // 平时只有字。没生成的字浅一点，正在生成转圈，正文改过要更新是右上角的点
      const indicator = node('span', 'mat-state');
      indicator.setAttribute('aria-hidden', 'true');
      link.append(indicator, node('span', 'rw-view-label', kinds[id].label));
      list.append(link);
      links[id] = { link, indicator };
    }

    // 提示随未生成的材料变化，查看另一份材料时仍可继续生成。
    const notice = get('mat-notice'), noticeText = get('mat-notice-text');
    const noticeActions = get('mat-notice-actions');
    const create = {
      brief: button('生成简报', () => openMaterial('brief')),
      html: button('生成网页', () => openMaterial('html'))
    };
    noticeActions.append(create.brief, create.html);
    let dismissed = false;
    get('mat-notice-close').addEventListener('click', () => {
      dismissed = true;
      refreshNotice();
    });

    function refreshNotice() {
      const missing = ids.filter(id => !saved[id]);
      notice.hidden = dismissed || missing.length === 0;
      if (notice.hidden) return;

      let text;
      if (missing.length === ids.length) {
        const count = pointCount();
        text = (count ? '已识别 ' + count + ' 条核心观点，' : '') + '可基于正文生成汇报材料。';
      } else if (missing.includes('html')) {
        text = '决策简报已生成，还可基于正文生成交互网页。';
      } else {
        text = 'HTML 网页已生成，还可将正文要点整理成决策简报。';
      }
      if (noticeText.textContent !== text) noticeText.textContent = text;
      for (const id of ids) {
        create[id].hidden = !!saved[id];
        create[id].disabled = pending.has(id);
      }
    }

    function refresh() {
      refreshNotice();
      const readingBody = view === 'full';
      home.setAttribute('aria-current', readingBody ? 'page' : 'false');
      home.setAttribute('aria-description', readingBody ? '正在阅读正文' : '返回正文，上次阅读位置会保留');
      originNote.hidden = readingBody;
      if (!readingBody) {
        const basedOn = saved[view].version ?? saved[view].data.version, called = basedOn && actions.versionTitle(basedOn);
        const stale = hasEdits(view);
        origin.textContent = stale ? '正文已修改' : !basedOn ? '基于正文生成' : called === basedOn ? '基于正文 ' + basedOn + ' 生成' : '基于正文「' + called + '」生成';
        if (stale) origin.dataset.tip = '当前网页尚未包含正文的最新修改';
        else delete origin.dataset.tip;
        regenerate.hidden = !stale;
        regenerate.disabled = pending.has(view);
        regenerate.dataset.tip = '根据最新正文重新生成' + materialName(view);
      }
      for (const id of ids) {
        const { link } = links[id];
        const item = saved[id], busy = pending.has(id), stale = hasEdits(id), selected = view === id;
        const state = busy ? 'busy' : !item ? 'empty' : stale ? 'stale' : 'ready';
        const name = materialName(id);
        const hint = busy ? '正在生成' + name : !item ? '尚未生成，点击从正文生成' + name
          : stale && selected ? '当前显示上次生成的内容，可根据最新正文重新生成'
          : stale ? '正文已修改，打开' + name + (id === 'brief' ? '时会按最新正文更新' : '后可重新生成') : selected ? '正在查看' + name : '查看' + name;
        link.disabled = busy;
        link.dataset.state = state;
        if (id !== 'brief') link.setAttribute('aria-current', selected ? 'page' : 'false');
        link.setAttribute('aria-busy', String(busy));
        link.setAttribute('aria-description', hint);
        if (state === 'ready') delete link.dataset.tip;
        else link.dataset.tip = hint;
      }
    }

    // 生成时仅记录位置和原文文本，避免保存 DOM 或把高亮样式带到文件中。
    function briefSnapshot(m) {
      const paragraphs = new Map(m.records.map((r, i) => [r.el, i]));
      const doc = engine.makeProjection('brief', m);
      return JSON.parse(JSON.stringify(doc, (key, value) => {
        if (key !== 'record' || !value) return value;
        const { el, ...fields } = value;
        const index = paragraphs.get(el);
        return { ...fields, index, quote: m.records[index]?.text || value.text };
      }));
    }
    // HTML 只保留生成时的正文与内嵌图片。旧静态网页沿用其原始快照，不自动同步新编辑。
    async function webPage(item, preview) {
      const snapshot = item.webSchema === 2 ? item.data : await window.ReportViewExport.prepare(item.source);
      return window.ReportViewExport.html({title:item.title, source:snapshot, report, entries, cycle, preview});
    }
    async function generate(id, open, silent = false) {
      if (pending.has(id)) return;
      const request = { source, open, generation: ++generation, view, version: version(), updating: !!saved[id] };
      pending.set(id, request);
      refresh();
      try {
        const title = editor.querySelector('h1')?.textContent.trim() || report.title;
        const data = id === 'html' ? await window.ReportViewExport.prepare(request.source) : briefSnapshot(model());
        const item = { source: request.source, version: request.version, data, title };
        if (id === 'html') item.webSchema = 2;
        saved[id] = item;
        positions[id] = 0;
        if (id === 'html') webTop = 0;
        let persisted = true;
        try { localStorage.setItem(storageKey + ':' + id, JSON.stringify(item)); }
        catch { persisted = false; }
        if (id === 'brief') { if (request.open && request.view === view && request.generation === generation) openBrief(); }
        else if (request.view === view && ((request.open && request.generation === generation) || view === id)) show(id);
        if (!persisted) actions.notify('本机存储空间不足，生成的材料仅在本次打开时可用。', 'info');
        else if (!silent && request.updating && !hasEdits(id)) actions.notify(kinds[id].label + '已根据最新正文重新生成。', 'success');
        else if (!open && !silent) actions.notify(kinds[id].label + '已生成，点击顶部名称即可查看。');
        return item;
      } catch (error) {
        actions.notify(error.message || '生成失败，请重试。', 'warning');
      } finally {
        pending.delete(id);
        refresh();
        if (view === id && open && document.hasFocus?.() && document.activeElement === document.body) {
          links[id].link.focus({ preventScroll: true });
        }
      }
    }

    function confirm(title, text, caption, onAccept, note = '', background) {
      const dialog = node('dialog', 'mat-dialog');
      const heading = node('h2', '', title);
      heading.id = 'mat-dialog-title';
      dialog.setAttribute('aria-labelledby', heading.id);
      const foot = node('div', 'mat-dialog-actions');
      const accept = button(caption, () => { dialog.close(); onAccept(); }, 'mat-primary');
      foot.append(button('取消', () => dialog.close()));
      if (background) foot.append(button('仅生成', () => { dialog.close(); background(); }));
      foot.append(accept);
      dialog.append(heading, node('p', '', text));
      if (note) dialog.append(node('div', 'mat-hint', note));
      dialog.append(foot);
      dialog.addEventListener('close', () => dialog.remove(), { once: true });
      workspace.append(dialog);
      dialog.showModal();
      accept.focus({ preventScroll: true });
    }

    function openMaterial(id) {
      if (view === id || pending.has(id) || !prepare()) return;
      if (saved[id] && id === 'brief') return hasEdits(id) ? generate(id, true, true) : openBrief();
      if (saved[id]) return show(id);
      const count = pointCount();
      const note = id === 'brief' && count ? '全文已识别 ' + count + ' 条观点，将优先用于核心结论。' : '';
      confirm('生成' + materialName(id), kinds[id].tip, '生成并查看',
        () => generate(id, true), note, () => generate(id, false));
    }
    home.addEventListener('click', () => {
      if (view !== 'full' && prepare()) show('full');
    });

    // 决策简报与本轮审查报告合成一份，弹窗、复制、下载和导出用同一内容。
    function briefArticle(item, live) {
      const article = engine.renderProjection(item.data, live, previewSource);
      const review = node('section', 'pv-section pv-section-review');
      review.innerHTML = window.CounterReview.reviewReport();
      article.append(review);
      return article;
    }
    function markdown(article) {
      const clean = text => text.trim().replace(/\s+/g, ' ').replace(/[\\*_`|<>]/g, '\\$&');
      const lines = [];
      for (const el of article.querySelectorAll('h1, h2, h3, p, strong, small, table')) {
        if (el.localName === 'table') {
          [...el.rows].forEach((row, i) => {
            const cells = [...row.cells].map(cell => clean(cell.textContent));
            lines.push('| ' + cells.join(' | ') + ' |');
            if (!i) lines.push('|' + ' --- |'.repeat(cells.length));
          });
          lines.push('');
          continue;
        }
        const text = clean(el.textContent);
        if (!text || el.closest('table')) continue;
        const level = el.localName.match(/^h(\d)/)?.[1];
        lines.push(level ? '#'.repeat(level) + ' ' + text
          : el.matches('.pv-origin, .pv-citation') ? '> ' + text
          : el.matches('strong, small') ? '**' + text + '**' : text, '');
      }
      return lines.join('\n').trim() + '\n';
    }
    function print(article, name) {
      const frame = node('iframe');
      frame.hidden = true;
      document.body.append(frame);
      const doc = frame.contentDocument;
      doc.title = name;
      doc.head.append(node('style', '', 'body{font:14px/1.8 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#1d2129}'
        + 'h1{font-size:24px;line-height:1.4}h2{font-size:18px;margin:26px 0 8px}h3{font-size:15px;margin:18px 0 4px}h1,h2,h3{break-after:avoid}'
        + 'p{margin:0 0 6px}.pv-block{margin-bottom:12px}small,.pv-section-question{font-size:12px;color:#6b7280}'
        + 'table{width:100%;border-collapse:collapse}th,td{border:1px solid #d8dfe8;padding:6px 8px;text-align:left}tr{break-inside:avoid}'));
      doc.body.append(doc.importNode(article, true));
      frame.contentWindow.addEventListener('afterprint', () => frame.remove(), { once: true });
      // 保存为 PDF 时，浏览器用页面标题作文件名
      const title = document.title;
      document.title = name;
      frame.contentWindow.print();
      document.title = title;
    }
    function openBrief() {
      const item = saved.brief, name = item.title + ' · 决策简报';
      const dialog = node('dialog', 'mat-dialog mat-brief');
      const heading = node('h2', '', '决策简报');
      heading.id = 'mat-dialog-title';
      heading.tabIndex = -1;
      dialog.setAttribute('aria-labelledby', heading.id);
      const body = node('div', 'mat-brief-body');
      body.append(briefArticle(item, true));
      const plain = () => briefArticle(item, false);
      const foot = node('div', 'mat-dialog-actions');
      const copy = button('复制', async () => {
        try {
          await navigator.clipboard.writeText(markdown(plain()));
          copy.textContent = '已复制';
        } catch { copy.textContent = '复制失败'; }
        setTimeout(() => { copy.textContent = '复制'; }, 1600);
      });
      foot.append(copy,
        button('下载 .md', () => actions.download(new Blob([markdown(plain())], { type: 'text/markdown;charset=utf-8' }), name + '.md')),
        button('打印/PDF', () => print(plain(), name)),
        button('关闭', () => dialog.close(), 'mat-primary'));
      dialog.append(heading, body, foot);
      dialog.addEventListener('close', () => { dialog.remove(); links.brief.link.focus({ preventScroll: true }); }, { once: true });
      workspace.append(dialog);
      dialog.showModal();
      heading.focus({ preventScroll: true });
    }

    function previewSource(el, anchor, record) {
      const dialog = anchor.closest('dialog'), scroller = anchor.closest('.mat-brief-body');
      const m = model();
      const quote = record.quote || record.text || record.rows?.map(row => row.join('　')).join('\n') || '';
      const records = [...m.records, ...Object.values(m.meta), ...m.tables];
      const current = r => r.text || r.rows?.map(row => row.join('　')).join('\n');
      const candidate = records.find(r => r.el === el || (current(r) === quote && r.section === record.section))
        || records.find(r => current(r) === quote);
      const changed = !candidate && m.records[record.index]?.section === record.section ? m.records[record.index] : null;
      const target = candidate?.el || changed?.el;
      const popup = node('div', 'mat-source');
      popup.setAttribute('popover', 'auto');
      popup.setAttribute('role', 'dialog');
      popup.setAttribute('aria-label', '原文预览');
      const head = node('div', 'mat-source-head');
      const close = button('×', () => popup.hidePopover());
      close.setAttribute('aria-label', '关闭原文预览');
      head.append(node('strong', '', record.section), close);
      popup.append(head, node('p', '', quote));
      if (changed) popup.append(node('small', '', '正文已修改，以下为当前段落'), node('p', '', changed.text));
      if (target) {
        popup.append(button('在全文中查看', () => {
          popup.hidePopover();
          dialog.close();
          show('full');
          target.scrollIntoView({ block: 'center', behavior: 'instant' });
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
            target.animate([{ backgroundColor: '#e8f1ff' }, { backgroundColor: 'transparent' }], { duration: 1200 });
          }
        }, 'mat-locate'));
      } else popup.append(node('small', '', '未能定位原段落，建议更新材料。'));
      const position = () => {
        if (!popup.matches(':popover-open')) return;
        const r = anchor.getBoundingClientRect(), box = popup.getBoundingClientRect();
        const bounds = scroller.getBoundingClientRect();
        if (!anchor.isConnected || r.bottom < bounds.top || r.top > bounds.bottom) return popup.hidePopover();
        popup.style.left = Math.max(12, Math.min(r.left, innerWidth - box.width - 12)) + 'px';
        popup.style.top = Math.max(12, r.bottom + box.height + 16 < innerHeight ? r.bottom + 6 : r.top - box.height - 6) + 'px';
      };
      popup.addEventListener('toggle', event => {
        if (event.newState !== 'closed') return;
        scroller.removeEventListener('scroll', position);
        window.removeEventListener('resize', position);
        popup.remove();
      });
      dialog.append(popup);
      popup.showPopover();
      position();
      scroller.addEventListener('scroll', position, { passive: true });
      window.addEventListener('resize', position);
      if (anchor.matches(':focus-visible')) close.focus({ preventScroll: true });
    }

    let webTop = 0;
    function renderHTML(item) {
      const frame = node('iframe', 'mat-web');
      frame.title = item.title + ' · HTML 网页';
      frame.setAttribute('sandbox', 'allow-same-origin allow-popups allow-popups-to-escape-sandbox');
      frame.referrerPolicy = 'no-referrer';
      frame.addEventListener('load', () => {
        const doc = frame.contentDocument;
        if (!frame.isConnected || view !== 'html' || !doc?.querySelector('main')) return;
        window.ReportViewExport.mount(doc);
        if (webTop) doc.defaultView.scrollTo({top:webTop, behavior:'instant'});
        frame.classList.add('is-ready');
      });
      setTimeout(() => frame.classList.add('is-ready'), 4000);
      page.append(frame);
      webPage(item, true).then(markup => {
        if (frame.isConnected) frame.srcdoc = markup;
      }).catch(error => {
        if (!frame.isConnected) return;
        frame.replaceWith(node('p','mat-web-error','暂时无法显示交互网页。'));
        actions.notify(error.message || '网页加载失败，请稍后重试。', 'warning');
      });
    }

    // 正文重新换行时，以首个可见段落为准。
    let bodyAnchor = null;
    function rememberPosition() {
      if (view === 'html') {
        webTop = page.querySelector('iframe')?.contentWindow?.scrollY ?? webTop;
        return;
      }
      if (!reader.clientHeight) return;
      positions[view] = reader.scrollTop;
      if (view !== 'full') return;
      bodyAnchor = null;
      if (!reader.scrollTop) return;
      const frame = reader.getBoundingClientRect();
      for (const block of editor.children) {
        const rect = block.getBoundingClientRect();
        if (rect.height && rect.bottom > frame.top && rect.top < frame.bottom) {
          bodyAnchor = { block, offset: rect.top - frame.top };
          break;
        }
      }
    }

    function restorePosition(id) {
      if (id === 'full' && bodyAnchor && editor.contains(bodyAnchor.block)) {
        const top = bodyAnchor.block.getBoundingClientRect().top - reader.getBoundingClientRect().top;
        reader.scrollTop += top - bodyAnchor.offset;
      } else {
        reader.scrollTop = positions[id] || 0;
      }
    }

    function show(id) {
      if (view === id && id === 'full' && !editor.hidden) return;
      generation++;
      if (view !== id) rememberPosition();
      const word = id === 'full', fmt = word ? 'word' : id;
      view = id;
      setMode(fmt);
      workspace.dataset.format = fmt;
      editor.hidden = id !== 'full';
      page.hidden = id !== 'html';
      get('references').hidden = !word || !entries.length;
      page.replaceChildren();
      if (id === 'html') renderHTML(saved.html);
      refresh();
      onTocRefresh(activeContent());
      window.dispatchEvent(new Event('report-view-change'));
      restorePosition(id);
      window.ReviewMotion?.appear(activeContent());
    }

    async function exportFile(action) {
      if (['docx', 'pdf', 'knowledge'].includes(action)) return actions.run(action, get('rw-export-trigger'));
      const id = action === 'html' ? 'html' : 'brief';
      if (pending.has(id)) return actions.notify('材料正在生成中，请稍后导出。', 'info');
      try {
        let item = saved[id];
        if (!item) item = await generate(id, false);
        if (!item) return;
        const download = async material => {
          if (!material) return;
          if (id === 'html') {
            const markup = await webPage(material, false);
            actions.download(new Blob([markup], { type: 'text/html;charset=utf-8' }), material.title + '.html');
            return;
          }
          const article = briefArticle(material, false);
          article.querySelectorAll('.pv-origin').forEach(control => control.remove());
          article.querySelector('h1').append(' · 决策简报');
          const name = material.title + ' · 决策简报';
          if (action === 'brief-pdf') await actions.makePDF(article.innerHTML, name, false);
          else await actions.makeWord(article.innerHTML, name, false);
        };
        if (hasEdits(id)) {
          return confirm('更新后导出' + materialName(id), '报告正文已修改。更新后将导出最新内容。', '更新并导出',
            () => generate(id, false).then(download).catch(error => actions.notify(error.message || '导出失败，请重试。', 'warning')));
        }
        await download(item);
      } catch (error) {
        actions.notify(error.message || '导出失败，请重试。', 'warning');
      }
    }

    function modified(event) {
      if (event.isComposing) return;
      source = snapshot();
      refresh();
    }
    editor.addEventListener('input', modified);
    editor.addEventListener('compositionend', modified);
    window.addEventListener('report-points-change', refresh);
    workspace.dataset.format = 'word';
    refresh();
    function generateMissing() {
      return Promise.all(ids.filter(id => !saved[id]).map(id => generate(id, false, true)));
    }
    return { showFullText: () => show('full'), activeContent, exportFile, generateMissing };
  }
  window.ReportMaterials = { init };
})();
