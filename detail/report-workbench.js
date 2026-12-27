(() => {
  'use strict';

  function init({ editor, reader, report, entries, cycle, sessionId, revision, draftKey, onTocRefresh, onShowGraph, onToggleToc, onOpenQuality, onOpenDebate }) {
    const workspace = document.querySelector('.workspace');
    const perspectiveHost = document.getElementById('perspective-content');

    // 1. 全文中的关键结论及定位导航
    const highlights = window.ReportHighlights.init({ editor, reader, report, sessionId, revision });

    // 2. 返回图谱、目录开关、质量审查和对抗审查的入口
    document.getElementById('rw-back-graph')?.addEventListener('click', () => onShowGraph?.());
    document.getElementById('rw-open-toc')?.addEventListener('click', () => onToggleToc?.());
    document.getElementById('open-quality-review')?.addEventListener('click', () => onOpenQuality?.());
    document.getElementById('open-debate')?.addEventListener('click', () => onOpenDebate?.());

    // 3. 通用下拉菜单管理
    function closeAllMenus() {
      document.querySelectorAll('.rw-dropdown-trigger[aria-expanded="true"]').forEach(btn => {
        btn.setAttribute('aria-expanded', 'false');
        const menu = document.getElementById(btn.getAttribute('aria-controls'));
        if (menu) menu.hidden = true;
      });
    }
    document.querySelectorAll('.rw-dropdown-trigger').forEach(btn => {
      btn.addEventListener('click', event => {
        event.stopPropagation();
        const menu = document.getElementById(btn.getAttribute('aria-controls'));
        const willOpen = menu.hidden;
        closeAllMenus();
        menu.hidden = !willOpen;
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.rw-dropdown')) closeAllMenus();
    });
    // Escape affects only the frontmost control. Do not also close the inspector.
    document.addEventListener('keydown', event => {
      if (event.isComposing || event.defaultPrevented || document.querySelector('dialog[open],.arco-modal-wrapper:not(.arco-modal-wrapper-hide)')) return;
      const expanded = document.querySelector('.rw-dropdown-trigger[aria-expanded="true"]');
      if (event.key === 'Escape') {
        if (expanded) {closeAllMenus();expanded.focus({preventScroll:true})}
        else return;
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const trigger = event.target.closest('.rw-dropdown-trigger');
      if(trigger && ['ArrowDown','ArrowUp'].includes(event.key)){
        event.preventDefault();
        if (trigger!==expanded)trigger.click();
        const buttons=document.getElementById(trigger.getAttribute('aria-controls')).querySelectorAll('button:enabled');
        buttons[event.key==='ArrowUp'?buttons.length-1:0]?.focus();
      }
      const menu=event.target.closest('.rw-menu');
      if(menu && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
        event.preventDefault();
        const items=[...menu.querySelectorAll('button:enabled')].filter(el=>el.offsetWidth);
        const next=items.indexOf(event.target)+(event.key==='ArrowDown'?1:-1);
        items[event.key==='Home'?0:event.key==='End'?items.length-1:(next+items.length)%items.length]?.focus();
      }

    },true);
    document.addEventListener('focusin', e=>{
      if(!e.target.closest('.rw-dropdown'))closeAllMenus();
    });

    // 同一份报告内切换视图，材料按版本单独保存。
    const formatHost = document.getElementById('format-content');
    let currentFormat = 'word';
    const editing = window.ReportEditing.init({editor,reader,canEdit:()=>currentFormat==='word'&&!editor.hidden});
    editor.contentEditable = 'true';
    editor.setAttribute('tabindex', '0');
    editor.setAttribute('role', 'textbox');
    editor.setAttribute('aria-multiline', 'true');
    workspace.dataset.mode = 'unified';
    const materials = window.ReportMaterials.init({
      editor, reader, report, entries, cycle, sessionId, revision, onTocRefresh,
      prepare() {
        editing.hide(); closeAllMenus(); return true;
      },
      setMode(fmt) { currentFormat = fmt; }
    });

    // 5. 纯净版本菜单（历史版本预览、保存为新版本、版本管理）& 独立导出菜单
    const versionMenu = document.getElementById('rw-version-menu');
    const exportMenu = document.getElementById('rw-export-menu');
    const versionLabel = document.getElementById('rw-version-label');
    const versions = document.getElementById('rw-review-versions');
    const snapshots = new Map();
    const versionPrefix = 'gkx-writing-detail:versions:v1:' + JSON.stringify([sessionId, revision]) + ':';
    const formatVersionTime = value => {
      const d = new Date(value);
      if (!Number.isFinite(d.getTime())) return '';
      const pad = n => String(n).padStart(2, '0');
      return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    };
    function showRevisionList(state) {
      snapshots.clear();
      const baseTime = Number(report?.date) || Date.now();
      const cycleRows = [];
      for (const task of [...(state.previous || []), state]) {
        for (const row of task.history || []) {
          if (row.version && row.html) cycleRows.push(row);
        }
      }
      cycleRows.forEach((row, idx) => {
        const at = row.date || row.at || (baseTime - (cycleRows.length - 1 - idx) * 12 * 60000);
        snapshots.set(row.version, { ...row, date: at });
      });
      let current;
      try {
        current = JSON.parse(localStorage.getItem(versionPrefix + 'currentVersion'));
        const manual = JSON.parse(localStorage.getItem(versionPrefix + 'versions') || '[]');
        if (Array.isArray(manual)) {
          for (const rec of manual) {
            if (rec?.name && (rec.name !== '原始版本' || rec.name === current) && typeof rec.html === 'string') {
              snapshots.set(rec.name, { version: rec.name, html: rec.html, date: rec.date || Date.now() });
            }
          }
        }
      } catch {}
      const list = [...snapshots.values()];
      const activeVer = snapshots.has(current) ? current : list.at(-1)?.version || state.version;
      const renamed = versionLabel.textContent && versionLabel.textContent !== activeVer;
      versionLabel.textContent = activeVer;
      if (renamed) window.ReviewMotion?.appear(versionLabel, 260);
      document.getElementById('rw-version-trigger').setAttribute('aria-label','当前版本 '+activeVer+'，查看历史版本');
      versions.replaceChildren();
      versions.previousElementSibling.hidden = !list.length;
      for (const row of list.slice().reverse()) {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'rw-menu-item';
        item.setAttribute('role', 'menuitemradio');
        item.setAttribute('aria-checked', String(row.version === activeVer));
        item.dataset.versionAction = 'preview-revision';
        item.dataset.ver = row.version;
        item.textContent = row.version;
        const note = document.createElement('small');
        note.textContent = formatVersionTime(row.date);
        item.append(note);
        versions.append(item);
      }
    }
    showRevisionList(cycle.get());
    window.addEventListener('gkx-version-changed', () => showRevisionList(cycle.get()));
    function previewRevision(row) {
      if (!row) return;
      const dialog = document.createElement('dialog');
      dialog.className = 'rw-version-preview';
      dialog.setAttribute('aria-label', '历史版本预览');
      const head = document.createElement('header');
      head.textContent = row.version + (row.date ? ' · ' + formatVersionTime(row.date) : '') + ' · 历史版本预览（只读）';
      const exit = document.createElement('button');
      exit.className = 'rw-btn';
      exit.type = 'button';
      exit.textContent = '关闭';
      exit.onclick = () => dialog.close();
      const body = document.createElement('article');
      body.className = 'report-text report-scrollbar';
      body.innerHTML = window.reportActions.safeHTML(row.html);
      head.append(exit);
      dialog.append(head, body);
      dialog.addEventListener('close', () => dialog.remove(), {once:true});
      document.body.append(dialog);
      dialog.showModal();
    }
    versionMenu?.addEventListener('click', event => {
      const btn = event.target.closest('[data-version-action]');
      if (!btn) return;
      editing.hide();
      const act = btn.dataset.versionAction;
      closeAllMenus();
      if (act === 'preview-revision') {
        previewRevision(snapshots.get(btn.dataset.ver));
        return;
      }
      window.reportActions?.run(act, document.getElementById('rw-version-trigger'));
    });
    exportMenu?.addEventListener('click', async event => {
      const btn = event.target.closest('[data-export-action]');
      if (!btn) return;
      editing.hide();
      const act = btn.dataset.exportAction;
      closeAllMenus();
      await materials.exportFile(act);
    });

    for (const host of [perspectiveHost, formatHost]) {
      host?.addEventListener('mouseup', () => {
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed && sel.toString().trim()) {
          window.reportActions.notify('当前材料仅供阅读。返回报告正文后，可改写文字、调整格式或审查观点。', 'info');
        }
      });
    }

    return {
      showRevisionList,
      hideTools(){editing.hide();closeAllMenus()},
      locatePoint: highlights.locate,
      showFullText: materials.showFullText,
      generateMissingMaterials: materials.generateMissing,
      activeContent: materials.activeContent,
      syncTocButton(tocOpen) {
        const btn = document.getElementById('rw-open-toc');
        if (btn) btn.setAttribute('aria-expanded',String(tocOpen));
      }
    };
  }

  window.ReportWorkbench = { init };
})();
