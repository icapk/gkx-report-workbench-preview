(() => {
  'use strict';

  const PRESETS = {
    '精简': t => t
      .replace(/需要说明的是[，,]|总体来看[，,]|从总体上看[，,]/g, '')
      .replace(/应当|应该/g, '宜')
      .replace(/可以开展/g, '可开展')
      .replace(/进行核对/g, '核对')
      .replace(/适合先做/g, '宜先')
      .replace(/还要看连续多批的/g, '需核对连续批次的')
      .replace(/通过这些检查的场景可以/g, '通过检查后可'),
    '润色': t => t
      .replace(/先检查/g, '应先核查')
      .replace(/要验证的是/g, '应重点验证')
      .replace(/适合先做/g, '宜先行开展')
      .replace(/还要看/g, '仍需综合评估')
      .replace(/可以/g, '宜')
      .replace(/建议为/g, '建议针对'),
    '扩写': t => t.endsWith('。')
      ? t + '同时需明确阶段性考核节点与责任主体，确保各项数据口径可复核、可追溯。'
      : t + '，并进一步明确执行口径与责任边界。'
  };

  function makeSuggestion(text, mode, instruction) {
    if (instruction && instruction.trim()) {
      const q = instruction.trim();
      const explicit = /^(?:改为|替换为|写成)[：:]\s*([\s\S]+)$/.exec(q);
      if (explicit) return explicit[1];
      if (/精简|缩短|简洁/.test(q)) mode = '精简';
      else if (/扩写|展开|细化/.test(q)) mode = '扩写';
      else if (/润色|正式|汇报/.test(q)) mode = '润色';
    }
    const fn = PRESETS[mode];
    const next = fn ? fn(text) : text;
    if (next !== text) return next;
    if (mode === '精简') {
      const trimmed = text.replace(/，[^，。]{2,14}(?=。)/, '').replace(/的(?=[一-龥]{2,4}[，。])/g, '');
      if (trimmed !== text) return trimmed;
      const sentences = text.split(/(?<=。)/).filter(Boolean);
      return sentences.length > 1 ? sentences[0] : text.replace(/[，,][^，,。]+$/, '。');
    }
    if (mode === '润色') return text.replace(/。$/, '') + '，相关判断应结合实测口径审慎评估。';
    return text + '建议同步建立常态化监测与复盘机制，保障方案稳步落地。';
  }

  function diffHTML(before, after) {
    const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const A = Array.from(before || ''), B = Array.from(after || '');
    if (!A.length || !B.length || A.length * B.length > 150000) return { before: esc(before), after: esc(after) };
    const m = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
    for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++) {
      m[i][j] = A[i - 1] === B[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]);
    }
    let i = A.length, j = B.length;
    const keepA = new Set(), keepB = new Set();
    while (i && j) {
      if (A[i - 1] === B[j - 1]) { keepA.add(--i); keepB.add(--j); }
      else if (m[i - 1][j] >= m[i][j - 1]) i--;
      else j--;
    }
    const mark = (arr, set, tag) => arr.map((ch, k) => (set.has(k) && (set.has(k - 1) || set.has(k + 1))) ? esc(ch) : '<' + tag + '>' + esc(ch) + '</' + tag + '>').join('').replaceAll('</' + tag + '><' + tag + '>', '');
    return { before: mark(A, keepA, 'del'), after: mark(B, keepB, 'ins') };
  }

  function init({ editor, reader, report, entries, cycle, sessionId, revision, draftKey, onTocRefresh, onShowGraph, onToggleToc, onOpenQuality, onOpenDebate }) {
    const workspace = document.querySelector('.workspace');
    const perspectiveHost = document.getElementById('perspective-content');

    // 1. 全文中的关键结论及定位导航
    const highlights = window.ReportHighlights.init({ editor, reader, report, sessionId, revision });

    // 2. 返回图谱、目录开关、质量审查和对抗论证的入口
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
        else if (!floatBar.hidden && !moreMenu.hidden) {closeMoreMenu();moreBtn.focus({preventScroll:true})}
        else if (!floatBar.hidden) hideFloatBar();
        else if (rewriteCard?.isConnected) rewriteCard.querySelector('.rw-rewrite-cancel').click();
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
      if(event.key==='Tab' && !event.shiftKey && !floatBar.hidden && !floatBar.contains(event.target)){
        event.preventDefault();floatBar.querySelector('button:not([hidden])')?.focus({preventScroll:true});
      }
    },true);
    document.addEventListener('focusin', e=>{
      if(!e.target.closest('.rw-dropdown'))closeAllMenus();
    });

    // 同一份报告内切换视图，材料按版本单独保存。
    const icons = window.ReadingIcons;
    const formatHost = document.getElementById('format-content');
    let currentFormat = 'word';
    editor.contentEditable = 'true';
    editor.setAttribute('tabindex', '0');
    editor.setAttribute('role', 'textbox');
    editor.setAttribute('aria-multiline', 'true');
    workspace.dataset.mode = 'unified';
    const materials = window.ReportMaterials.init({
      editor, reader, report, entries, cycle, sessionId, revision, onTocRefresh,
      prepare() {
        if (rewriteCard?.isConnected) {
          window.reportActions.notify('请先完成或取消正在进行的 AI 改写。','info');
          return false;
        }
        hideFloatBar(); closeAllMenus(); return true;
      },
      setMode(fmt) { currentFormat = fmt; }
    });

    // 5. 纯净版本菜单（历史版本预览、保存为新版本、版本管理）& 独立导出菜单（导出 / 存知识库）
    const versionMenu = document.getElementById('rw-version-menu');
    const exportMenu = document.getElementById('rw-export-menu');
    const versionLabel = document.getElementById('rw-version-label');
    const versions = document.getElementById('rw-review-versions');
    const snapshots = new Map();
    const versionStorageKey = 'gkx-writing-detail:versions:v1:' + JSON.stringify([sessionId, revision]) + ':versions';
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
      try {
        const manual = JSON.parse(localStorage.getItem(versionStorageKey) || '[]');
        if (Array.isArray(manual)) {
          for (const rec of manual) {
            if (rec?.name && rec.name !== '原始版本' && rec.html) {
              snapshots.set(rec.name, { version: rec.name, html: rec.html, date: rec.date || Date.now() });
            }
          }
        }
      } catch {}
      const list = [...snapshots.values()];
      const activeVer = list.at(-1)?.version || state.version;
      versionLabel.textContent = activeVer;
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
      if (rewriteCard?.isConnected) {
        closeAllMenus();
        window.reportActions.notify('请先完成或取消 AI 改写，再操作报告版本。','info');
        return;
      }
      const act = btn.dataset.versionAction;
      closeAllMenus();
      if (act === 'preview-revision') {
        previewRevision(snapshots.get(btn.dataset.ver));
        return;
      }
      window.reportActions?.run(act, document.getElementById('rw-version-trigger'));
      if (act === 'new-version') showRevisionList(cycle.get());
    });
    exportMenu?.addEventListener('click', async event => {
      const btn = event.target.closest('[data-export-action]');
      if (!btn) return;
      if (rewriteCard?.isConnected) {
        closeAllMenus();
        window.reportActions.notify('请先完成或取消 AI 改写，再导出报告。','info');
        return;
      }
      const act = btn.dataset.exportAction;
      closeAllMenus();
      await materials.exportFile(act);
    });

    // 6. 统一选区浮层工具栏（方案 A：4 个高频操作 + ··· 收起低频排版）& 内联 AI 改写交互
    const floatBar = document.createElement('div');
    floatBar.className = 'rw-float-bar';
    floatBar.hidden = true;
    floatBar.setAttribute('role', 'toolbar');
    floatBar.setAttribute('aria-label', '选区操作');
    floatBar.innerHTML =
      '<button type="button" class="rw-ai-btn" data-op="rewrite">✦ AI 改写</button>' +
      '<button type="button" data-op="counter"><img src="../agent-visualization/images/risk.webp" alt="">检验这个说法</button>' +
      '<button type="button" data-op="evidence">' + icons.BookOpen + '查看依据</button>' +
      '<span class="rw-float-sep" aria-hidden="true"></span>' +
      '<button type="button" class="rw-float-more-btn" data-op="more" aria-expanded="false" aria-haspopup="true" aria-label="更多排版操作">···</button>' +
      '<div class="rw-float-more-menu" role="group" aria-label="文字排版" hidden>' +
        '<button type="button" data-op="bold" title="加粗"><b>B</b></button>' +
        '<button type="button" data-op="italic" title="斜体"><i>I</i></button>' +
        '<button type="button" data-op="underline" title="下划线"><u>U</u></button>' +
      '</div>';
    document.body.append(floatBar);
    const moreBtn = floatBar.querySelector('.rw-float-more-btn');
    const moreMenu = floatBar.querySelector('.rw-float-more-menu');

    const checkBtn = floatBar.querySelector('[data-op="counter"]');
    let activeBlock = null;
    let rewriteCard = null;
    let activeRange = null;
    for (const btn of floatBar.querySelectorAll('button')) {
      const tips={evidence:'核对本段来源依据，也可补充材料',counter:'让反方找找这句话哪里站不住、怎么改',rewrite:'先看改前改后，再决定换不换',more:'加粗、斜体和下划线'};
      btn.dataset.tip=tips[btn.dataset.op]||btn.title;
      if(btn.title)btn.setAttribute('aria-label',btn.title);
      btn.removeAttribute('title');
    }

    function closeMoreMenu() {
      if (!moreMenu.hidden) {
        moreMenu.hidden = true;
        moreBtn.setAttribute('aria-expanded', 'false');
      }
    }

    function hideFloatBar() {
      closeMoreMenu();
      floatBar.hidden = true;
      editor.querySelectorAll('.rw-active-block').forEach(el => el.classList.remove('rw-active-block'));
    }

    function closeRewriteCard() {
      if (rewriteCard) { rewriteCard.remove(); rewriteCard = null; window.CounterReport.clearFocus?.(); }
    }

    function showFloatBarFor(block, anchorRect) {
      if (!block || editor.hidden || rewriteCard?.isConnected) return;
      closeMoreMenu();
      floatBar.dataset.mode = 'unified';
      activeBlock = block;
      activeRange=window.getSelection()?.getRangeAt(0)?.cloneRange();
      editor.querySelectorAll('.rw-active-block').forEach(el => el.classList.remove('rw-active-block'));
      block.classList.add('rw-active-block');
      const read = window.CounterReport?.claimAt?.(block, activeRange);
      checkBtn.toggleAttribute('data-quiet', !!read && read.kind !== 'claim');
      checkBtn.dataset.tip = !read || read.kind === 'claim' ? '让反方找找这句话哪里站不住、怎么改'
        : read.kind === 'fact' ? '这句只说了一件事，看依据就行' : '这句没有下结论，点开看原因';
      for (const op of ['bold','italic','underline']) {
        floatBar.querySelector('[data-op='+op+']').setAttribute('aria-pressed',String(document.queryCommandState(op)));
      }
      floatBar.hidden = false;
      const rr = reader.getBoundingClientRect();
      floatBar.toggleAttribute('data-compact',rr.width < 460);
      floatBar.style.maxWidth = Math.max(0, rr.width - 16) + 'px';
      const w = floatBar.offsetWidth;
      const h = floatBar.offsetHeight;
      const left = Math.max(rr.left + 8, Math.min(rr.right - w - 8, anchorRect.left + (anchorRect.width - w) / 2));
      const above = anchorRect.top - h - 8;
      const top = Math.max(rr.top+6, Math.min(rr.bottom-h-6, above >= rr.top+6 ? above : anchorRect.bottom+8));
      floatBar.style.left = left + 'px';
      floatBar.style.top = top + 'px';
      floatBar.toggleAttribute('data-more-above', top - rr.top >= 48);
    }

    function openRewriteCard(block) {
      closeRewriteCard();
      hideFloatBar();
      activeBlock = block;
      block.classList.add('rw-active-block');
      const target = window.CounterReport.rewriteTarget(block,activeRange);
      if(!target){block.classList.remove('rw-active-block');return}
      const originalText = target.original;
      const isPartial = !!(activeRange && !activeRange.collapsed);
      window.CounterReport.previewRange(target.selection,originalText,false);
      let mode = '润色';

      const card = document.createElement('div');
      card.className = 'rw-rewrite-card';
      card.setAttribute('contenteditable', 'false');
      card.innerHTML =
        '<div class="rw-rewrite-bar">' +
          '<span class="rw-rewrite-title">✦ AI 改写</span>' +
          '<span class="rw-rewrite-scope">' + (isPartial ? '选中文字' : '当前段落') + '</span>' +
          '<small class="rw-rewrite-demo">演示数据</small>' +
        '</div>' +
        '<div class="rw-rewrite-head" hidden>' +
          '<input type="text" placeholder="输入改写要求（如：更精炼、适合汇报），按回车生成" aria-label="改写指令">' +
          '<button type="button" class="rw-rewrite-run">生成</button>' +
        '</div>' +
        '<div class="rw-rewrite-modes">' +
          ['精简', '润色', '扩写'].map(m => '<button type="button" class="rw-mode-chip" data-mode="' + m + '" aria-pressed="' + (m === mode) + '">' + m + '</button>').join('') +
          '<button type="button" class="rw-mode-chip rw-mode-own" aria-expanded="false">自己提要求</button>' +
        '</div>' +
        '<div class="rw-rewrite-body">' +
          '<div class="rw-rewrite-diff" aria-live="polite"></div>' +
          '<button type="button" class="rw-rewrite-more" aria-expanded="false">自己再改改</button>' +
          '<textarea aria-label="新写法" hidden></textarea>' +
        '</div>' +
        '<div class="rw-rewrite-foot">' +
          '<small>原文 ' + originalText.length + ' 字</small>' +
          '<button type="button" class="rw-rewrite-cancel">取消</button>' +
          '<button type="button" class="rw-rewrite-apply">采纳并替换</button>' +
        '</div>';

      const input = card.querySelector('input');
      const runBtn = card.querySelector('.rw-rewrite-run');
      const diffBox = card.querySelector('.rw-rewrite-diff');
      const textarea = card.querySelector('textarea');
      // A proposed change must never leak into the saved report as markup.
      textarea.value = makeSuggestion(originalText, mode);
      card.addEventListener('input', e => e.stopPropagation());
      const countEl = card.querySelector('.rw-rewrite-foot small');
      const confirm=card.querySelector('.rw-rewrite-apply');
      countEl.setAttribute('role','status');
      const updateCount = () => {
        const value=textarea.value.trim();
        confirm.disabled=!value || value===originalText;
        countEl.textContent=!value?'请输入建议稿':value===originalText?'与原文相同':(isPartial?'选中 ':'原文 ')+originalText.length+' 字 → '+value.length+' 字';
        diffBox.innerHTML = value && value !== originalText
          ? window.ReviewDiff.html(originalText, value)
          : '<p class="rw-diff-empty">改一改下面的写法，这里会显示改前改后。</p>';
      };
      updateCount();

      const applyInstruction = () => {
        textarea.value = makeSuggestion(originalText, mode, input.value);
        updateCount();
      };
      const own = card.querySelector('.rw-mode-own'), head = card.querySelector('.rw-rewrite-head'), more = card.querySelector('.rw-rewrite-more');
      own.addEventListener('click', () => {
        head.hidden = !head.hidden;
        own.setAttribute('aria-expanded', String(!head.hidden));
        if (!head.hidden) input.focus({preventScroll:true});
      });
      more.addEventListener('click', () => {
        textarea.hidden = !textarea.hidden;
        more.setAttribute('aria-expanded', String(!textarea.hidden));
        more.textContent = textarea.hidden ? '自己再改改' : '收起';
        if (!textarea.hidden) textarea.focus({preventScroll:true});
      });
      card.querySelectorAll('.rw-mode-chip:not(.rw-mode-own)').forEach(chip => {
        chip.addEventListener('click', () => {
          mode = chip.dataset.mode;
          card.querySelectorAll('.rw-mode-chip:not(.rw-mode-own)').forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
          textarea.value = makeSuggestion(originalText, mode, '');
          updateCount();
        });
      });
      runBtn?.addEventListener('click', applyInstruction);
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          applyInstruction();
        }
      });
      textarea.addEventListener('input', updateCount);
      card.querySelector('.rw-rewrite-cancel').addEventListener('click', () => {
        closeRewriteCard();
        block.classList.remove('rw-active-block');
      });
      confirm.onclick = () => {
        const value = textarea.value.trim();
        if (confirm.disabled) return;
        // Remove the temporary editor before checking the snapshot or saving.
        card.remove();
        const result = window.CounterReport.commitRewrite({...target,value});
        if(!result.ok) {
          if(block.isConnected)block.after(card);
          window.reportActions.notify(result.message,'warning');
          return;
        }
        closeRewriteCard();
        block.classList.remove('rw-active-block');
      };
      block.after(card);
      rewriteCard=card;
      card.querySelector('.rw-mode-chip[aria-pressed="true"]')?.focus({preventScroll:true});
      card.scrollIntoView({block:'nearest'});
    }

    floatBar.addEventListener('mousedown', e => e.preventDefault());
    floatBar.addEventListener('click', event => {
      const btn = event.target.closest('button[data-op]');
      if (!btn || !activeBlock) return;
      const op = btn.dataset.op;
      if (op === 'more') {
        const opening = moreMenu.hidden;
        moreMenu.hidden = !opening;
        moreBtn.setAttribute('aria-expanded', String(opening));
        return;
      }
      if(!activeRange||activeRange.collapsed||!activeBlock.contains(activeRange.commonAncestorContainer)){
        hideFloatBar();window.reportActions.notify('选区已变化，请重新选择正文。','info');return;
      }
      const live=window.getSelection();
      editor.focus({preventScroll:true});
      live.removeAllRanges();live.addRange(activeRange);
      if (['counter', 'evidence'].includes(op)) {
        window.CounterReport?.openFor(activeBlock, op);
        hideFloatBar();
        return;
      }
      if (op === 'rewrite') {
        openRewriteCard(activeBlock);
        return;
      }
      document.execCommand(op);
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && activeBlock.contains(sel.anchorNode)) {
        activeRange = sel.getRangeAt(0).cloneRange();
        for (const cmd of ['bold','italic','underline']) {
          floatBar.querySelector('[data-op='+cmd+']')?.setAttribute('aria-pressed', String(document.queryCommandState(cmd)));
        }
      } else {
        hideFloatBar();
      }
    });

    function offerParagraphActions(event) {
      if (currentFormat !== 'word') return;
      if (event?.target?.closest?.('[data-source], a, button, .rw-rewrite-card')) return;
      const sel = window.getSelection();
      const range = sel && sel.rangeCount ? sel.getRangeAt(0) : null;
      const node = range ? range.commonAncestorContainer : event?.target;
      const el = node ? (node.nodeType === 1 ? node : node.parentElement) : null;
      const block = el?.closest('#editor > p');
      if (!block) {
        hideFloatBar();
        if (range && !range.collapsed && range.toString().trim() && editor.contains(node)) {
          window.reportActions.notify('请在同一段正文内划选文字，再使用审阅工具。','info');
        }
        return;
      }
      if (range && !range.collapsed && range.toString().trim()) {
        showFloatBarFor(block, range.getBoundingClientRect());
      } else hideFloatBar();
    }
    for (const host of [perspectiveHost, formatHost]) {
      host?.addEventListener('mouseup', () => {
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed && sel.toString().trim()) {
          window.reportActions.notify('当前材料仅供阅读。返回报告正文后，可编辑文字、查看依据或发起对抗论证。', 'info');
        }
      });
    }
    editor.addEventListener('mouseup', offerParagraphActions);
    editor.addEventListener('input', () => {
      if (moreMenu.hidden) hideFloatBar();
    });
    editor.addEventListener('pointerdown', hideFloatBar);
    editor.addEventListener('pointerup', e => {
      if (e.pointerType === 'touch') requestAnimationFrame(offerParagraphActions);
    });
    window.addEventListener('resize', hideFloatBar);
    editor.addEventListener('keyup', e => {
      if(e.shiftKey && !e.isComposing)offerParagraphActions();
      else if(getSelection().isCollapsed)hideFloatBar();
    });
    document.addEventListener('selectionchange',()=>{
      const s=getSelection();
      if(!floatBar.hidden && !floatBar.contains(document.activeElement) &&
         (s.isCollapsed || !editor.contains(s.anchorNode)))hideFloatBar();
    });

    reader.addEventListener('scroll', () => { if (!floatBar.hidden) hideFloatBar(); }, { passive: true });
    document.addEventListener('pointerdown', event => {
      if (!event.target.closest('#editor, .rw-float-bar, .rw-rewrite-card')) hideFloatBar();
    });

    return {
      showRevisionList,
      hideTools(){hideFloatBar();closeAllMenus()},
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
