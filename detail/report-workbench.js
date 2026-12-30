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
      closeSubs();
    }
    // 多级：有下一级的那一行（.rw-sub），移上去就开，下一级放在旁边选。手感照输入框的「+」菜单
    let subTimer = 0;
    function closeSubs(except) {
      clearTimeout(subTimer);
      for (const menu of document.querySelectorAll('.rw-submenu:not([hidden])')) {
        if (menu === except) continue;
        menu.hidden = true;
        menu.previousElementSibling.setAttribute('aria-expanded', 'false');
      }
    }
    function openSub(row, focus) {
      const menu = row.nextElementSibling;
      closeSubs(menu);
      row.setAttribute('aria-expanded', 'true');
      menu.classList.remove('is-left', 'is-over');
      menu.hidden = false;
      menu.classList.toggle('is-left', menu.getBoundingClientRect().right > document.documentElement.clientWidth - 8);
      if (menu.getBoundingClientRect().left < 8) { menu.classList.remove('is-left'); menu.classList.add('is-over'); }   // 两边都放不下，盖在这一行下面
      if (focus) menu.querySelector('button').focus({preventScroll:true});
    }
    function multiLevel(menu) {
      const opened = () => menu.querySelector('.rw-submenu:not([hidden])');
      menu.addEventListener('pointerover', event => {
        if (event.pointerType === 'touch') return;
        const sub = event.target.closest('.rw-sub'), now = opened();
        clearTimeout(subTimer);
        if (now ? now.parentElement === sub : !sub) return;
        // 已经开着一个，等一下再换：斜着移向下一级时不会误关
        subTimer = setTimeout(() => sub ? openSub(sub.firstElementChild) : closeSubs(), now ? 160 : 40);
      });
      menu.addEventListener('pointerleave', () => { clearTimeout(subTimer); subTimer = setTimeout(() => closeSubs(), 260); });
      menu.addEventListener('focusin', event => { if (opened() && !opened().parentElement.contains(event.target)) closeSubs(); });
      menu.addEventListener('click', event => {
        const row = event.target.closest('.rw-sub > [aria-haspopup]');
        if (row) openSub(row, event.detail === 0);
      });
    }
    document.querySelectorAll('.rw-menu:has(.rw-sub)').forEach(multiLevel);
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
    // 从下拉里点开的确认框（删除版本）盖在上面时，下拉留着
    document.addEventListener('click', event => {
      if (!event.target.closest('.rw-dropdown,.rw-selection-tools,dialog')) closeAllMenus();
    });
    // Escape affects only the frontmost control. Do not also close the inspector.
    document.addEventListener('keydown', event => {
      if (event.isComposing || event.defaultPrevented || document.querySelector('dialog[open],.arco-modal-wrapper:not(.arco-modal-wrapper-hide)')) return;
      const expanded = document.querySelector('.rw-dropdown-trigger[aria-expanded="true"]');
      if (event.key === 'Escape') {
        // 正在写版本名称：只收起这一行，菜单留着
        const naming = event.target.closest?.('.rw-version-form');
        if (naming) { naming.dispatchEvent(new Event('rw-cancel')); event.preventDefault(); event.stopPropagation(); return; }
        const inner = event.target.closest?.('.rw-submenu');      // 在下一级里，先退回上一级
        if (inner) { closeSubs(); inner.previousElementSibling.focus({preventScroll:true}); event.preventDefault(); event.stopPropagation(); return; }
        if (expanded) {closeAllMenus();expanded.focus({preventScroll:true})}
        else return;
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const row = event.target.closest('.rw-sub > [aria-haspopup]'), inner = event.target.closest('.rw-submenu');
      if (row && event.key === 'ArrowRight') { event.preventDefault(); return openSub(row, true); }
      if (inner && event.key === 'ArrowLeft') { event.preventDefault(); closeSubs(); return inner.previousElementSibling.focus({preventScroll:true}); }
      const trigger = event.target.closest('.rw-dropdown-trigger');
      if(trigger && ['ArrowDown','ArrowUp'].includes(event.key)){
        event.preventDefault();
        if (trigger!==expanded)trigger.click();
        const buttons=document.getElementById(trigger.getAttribute('aria-controls')).querySelectorAll('.rw-menu-item:enabled');
        buttons[event.key==='ArrowUp'?buttons.length-1:0]?.focus();
      }
      const menu=!event.target.matches('input') && event.target.closest('.rw-menu');
      if(menu && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
        event.preventDefault();
        const items=[...menu.querySelectorAll('.rw-menu-item:enabled')].filter(el=>el.offsetWidth&&el.closest('.rw-menu')===menu);
        const next=items.indexOf(event.target.closest('.rw-version-row')?.querySelector('.rw-menu-item')||event.target)+(event.key==='ArrowDown'?1:-1);
        items[event.key==='Home'?0:event.key==='End'?items.length-1:(next+items.length)%items.length]?.focus();
      }

    },true);
    document.addEventListener('focusin', e=>{
      if(!e.target.closest('.rw-dropdown,.rw-selection-tools,dialog'))closeAllMenus();
    });

    // 同一份报告内切换视图，材料按版本单独保存。
    const formatHost = document.getElementById('format-content');
    let currentFormat = 'word';
    const editing = window.ReportEditing.init({editor,reader,highlights,canEdit:()=>currentFormat==='word'&&!editor.hidden,multiLevel,closeSubs});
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

    // 5. 版本菜单（创建、改名、预览、恢复）& 独立导出菜单
    const actions = window.reportActions;
    const byId = id => document.getElementById(id);
    const versionMenu = byId('rw-version-menu'), exportMenu = byId('rw-export-menu'), versionTrigger = byId('rw-version-trigger');
    const versionList = byId('rw-review-versions');
    const formatVersionTime = value => {
      const d = new Date(value);
      if (!Number.isFinite(d.getTime())) return '';
      const pad = n => String(n).padStart(2, '0');
      return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    };
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    const saveFailed = () => actions.notify('没能存上，请检查浏览器存储空间后重试。', 'error');
    let naming = null;                     // 正在改哪一行的名称
    // 一行一版：左边名称，右边时间，悬停时时间的位置换成重命名、删除。没改过名的叫版本号，改过就只显示名称
    const versionTools = {
      rename: ['重命名', 'M21.2 6.8a1 1 0 0 0-4-4L3.8 16.2a2 2 0 0 0-.5.8L2 21.4a.5.5 0 0 0 .6.6L7 20.7a2 2 0 0 0 .8-.5zM15 5l4 4'],
      remove: ['删除', 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5']
    };
    function versionRow(record) {
      const row = el('div', 'rw-version-row'), item = el('button', 'rw-menu-item'), tools = el('div', 'rw-version-tools');
      const label = record.title || record.name;
      item.type = 'button';
      item.setAttribute('role', 'menuitem');
      item.dataset.versionAction = 'preview-revision';
      row.dataset.ver = item.dataset.ver = record.name;
      item.append(el('span', 'rw-version-title', label), el('small', '', formatVersionTime(record.date)));
      for (const act of record.builtin ? ['rename'] : ['rename', 'remove']) {   // 交付的那一版不能删
        const [name, path] = versionTools[act], tool = el('button');
        tool.type = 'button';
        tool.dataset.versionAction = act;
        tool.dataset.ver = record.name;
        tool.dataset.tip = name;
        tool.setAttribute('aria-label', name + ' ' + label);
        tool.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
        tools.append(tool);
      }
      row.append(item, tools);
      return row;
    }
    const versionOf = no => actions.versions().find(v => v.name === no);
    function showRevisionList() {
      if (!naming) versionList.replaceChildren(...actions.versions().reverse().map(versionRow));
    }
    // 名称当场改：回车、点别处都算改好，按 Esc 不改
    function nameVersion(no) {
      naming?.(true);
      const record = versionOf(no), form = el('form', 'rw-version-form'), input = el('input');
      const label = record.title || record.name;
      input.type = 'text'; input.maxLength = 30; input.value = label; input.autocomplete = 'off';
      input.setAttribute('aria-label', '版本名称');
      form.append(input);
      const done = (keep, back) => {
        if (naming !== done) return;
        naming = null;
        if (keep && input.value.trim() !== label) { try { actions.renameVersion(no, input.value); } catch { saveFailed(); } }
        const row = versionRow(versionOf(no));
        form.replaceWith(row);
        if (back) row.querySelector('.rw-menu-item').focus({preventScroll:true});
      };
      form.addEventListener('submit', event => { event.preventDefault(); done(true, true); });
      form.addEventListener('rw-cancel', () => done(false, true));
      input.addEventListener('blur', () => done(true));
      versionList.querySelector('[data-ver="' + no + '"]').replaceWith(form);
      naming = done;
      input.focus({preventScroll:true}); input.select();
      return form;
    }
    document.addEventListener('pointerdown', event => { if (!event.target.closest('.rw-version-form')) naming?.(true); }, true);
    versionTrigger.addEventListener('click', showRevisionList);
    window.addEventListener('gkx-version-restored', () => materials.showFullText());   // 恢复的是正文，回到正文看
    function previewRevision(no) {
      const record = versionOf(no);
      if (!record) return;
      const dialog = el('dialog', 'rw-version-preview'), head = el('header'), body = el('article', 'report-text report-scrollbar');
      dialog.setAttribute('aria-label', '历史版本预览');
      const restore = el('button', 'rw-btn rw-version-restore', '恢复到这一版'), exit = el('button', 'rw-btn', '关闭');
      restore.type = exit.type = 'button';
      const shut = () => { dialog.close(); dialog.remove(); };
      restore.onclick = () => { shut(); actions.askRestore(no); };
      exit.onclick = shut;
      head.append(el('strong', '', record.title || record.name), el('small', '', formatVersionTime(record.date) + '，只读'),
        window.ReportDraft.matches(record.html) ? el('span', 'rw-version-same', '和当前正文一样') : restore, exit);
      body.innerHTML = actions.safeHTML(record.html);
      dialog.append(head, body);
      dialog.addEventListener('close', () => dialog.remove(), {once:true});
      document.body.append(dialog);
      dialog.showModal();
    }
    versionMenu.addEventListener('click', event => {
      const btn = event.target.closest('[data-version-action]');
      if (!btn) return;
      editing.hide();
      const act = btn.dataset.versionAction, no = btn.dataset.ver;
      if (act === 'new-version') {         // 点了就建好，多出来的这一行名称当场能改
        if (event.detail > 1) return;      // 连点两下只建一版
        let made;
        try { made = actions.createVersion(); } catch { return saveFailed(); }
        showRevisionList();
        const row = nameVersion(made);
        window.ReviewMotion?.appear(row, 200);
      } else if (act === 'rename') nameVersion(no);
      else if (act === 'remove') {
        const row = btn.closest('.rw-version-row');
        actions.askRemove(no).then(gone => {
          if (!gone) return;
          const next = row.nextElementSibling || row.previousElementSibling;
          row.remove();
          (next?.querySelector('.rw-menu-item') || versionMenu.querySelector('.rw-version-new')).focus({preventScroll:true});
        });
      }
      else { closeAllMenus(); previewRevision(no); }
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
