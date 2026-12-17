(() => {
  'use strict';

  const PRESETS = {
    '精简': t => t
      .replace(/需要说明的是[，,]|总体来看[，,]|从总体上看[，,]/g, '')
      .replace(/应当|应该/g, '宜')
      .replace(/可以开展/g, '可开展')
      .replace(/进行核对/g, '核对')
      .replace(/通过这些检查的场景可以/g, '通过检查后可'),
    '润色': t => t
      .replace(/先检查/g, '应先核查')
      .replace(/要验证的是/g, '应重点验证')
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
    if (mode === '精简') return text.replace(/，[^，。]{2,8}(?=。)/, '');
    if (mode === '润色') return '总体而言，' + text;
    return text + '建议同步建立常态化监测与复盘机制，保障方案稳步落地。';
  }

  function init({ editor, reader, report, entries, cycle, sessionId, revision, draftKey, onTocRefresh, onShowGraph, onToggleToc, onOpenReview }) {
    const workspace = document.querySelector('.workspace');
    const storageKey = 'rw-points:v1:' + JSON.stringify([sessionId, revision]);
    const perspectiveHost = document.getElementById('perspective-content');
    const refsSection = document.getElementById('references');

    // 1. 观点高亮开关状态
    let highlightsOn = true;
    try {
      const saved = localStorage.getItem(storageKey + ':on');
      if (saved !== null) highlightsOn = saved === '1';
    } catch {}
    const highlightBtn = document.getElementById('rw-toggle-highlights');
    function syncHighlights() {
      workspace.dataset.highlights = highlightsOn ? 'on' : 'off';
      highlightBtn.setAttribute('aria-pressed', String(highlightsOn));
    }
    syncHighlights();

    // 初始化核心结论默认关键观点高亮（与设计图一致）
    function decorateBlocks() {
      let savedIdx = null;
      try { savedIdx = JSON.parse(localStorage.getItem(storageKey + ':idx')); } catch {}
      const paragraphs = [...editor.querySelectorAll(':scope > p')];
      paragraphs.forEach((p, idx) => {
        const prev = p.previousElementSibling;
        if (Array.isArray(savedIdx)) {
          p.classList.toggle('rw-key-point', savedIdx.includes(idx));
        } else if (prev?.tagName === 'H2' && prev.textContent.trim() === '核心结论') {
          p.classList.add('rw-key-point');
        }
      });
    }
    function persistKeyPoints() {
      const paragraphs = [...editor.querySelectorAll(':scope > p')];
      const activeIdx = [];
      paragraphs.forEach((p, idx) => { if (p.classList.contains('rw-key-point')) activeIdx.push(idx); });
      try { localStorage.setItem(storageKey + ':idx', JSON.stringify(activeIdx)); } catch {}
    }
    decorateBlocks();

    highlightBtn.addEventListener('click', () => {
      highlightsOn = !highlightsOn;
      try { localStorage.setItem(storageKey + ':on', highlightsOn ? '1' : '0'); } catch {}
      syncHighlights();
      window.reportActions?.notify(highlightsOn ? '已开启观点高亮' : '已关闭观点高亮');
    });

    // 2. 返回图谱与收起目录后重开入口
    document.getElementById('rw-back-graph')?.addEventListener('click', () => onShowGraph?.());
    document.getElementById('rw-open-toc')?.addEventListener('click', () => onToggleToc?.());
    document.getElementById('open-quality-review')?.addEventListener('click', () => onOpenReview?.());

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
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { closeAllMenus(); hideFloatBar(); }
    });

    // 4. 当前格式切换（Word / PPT / HTML）与当前视角切换（全文编辑 / 决策简报 / 研究版 / PPT 提纲）
    let currentFormat = 'word';
    let currentPerspective = 'full';
    let currentProjection = null;
    const formatHost = document.getElementById('format-content');
    const formatSwitch = document.getElementById('rw-format-switch');
    const perspectiveWrap = document.getElementById('rw-perspective-trigger')?.closest('.rw-dropdown');
    const perspectiveLabel = document.getElementById('rw-perspective-label');
    const perspectiveMenu = document.getElementById('rw-perspective-menu');
    const engine = window.ReportPerspectives;

    function openSourceBlock(el) {
      if (currentFormat !== 'word') switchFormat('word');
      switchPerspective('full');
      if (el?.isConnected) {
        const b = reader.getBoundingClientRect();
        reader.scrollTop += el.getBoundingClientRect().top - b.top - 28;
        el.classList.add('rw-active-block');
        setTimeout(() => el.classList.remove('rw-active-block'), 1200);
      }
    }

    function buildPptDeck() {
      const m = engine ? engine.collect(editor, report, entries, cycle) : null;
      const proj = engine && m ? engine.makeProjection('slides', m) : null;
      const title = editor.querySelector('h1')?.textContent.trim() || report.title || '研究报告';
      const slides = proj?.slides?.length ? proj.slides : [{ role: '汇报议题', headline: title, bullets: [] }];
      const total = slides.length;
      const wrap = document.createElement('div');
      wrap.className = 'rw-ppt-deck';

      const bar = document.createElement('div');
      bar.className = 'rw-format-bar';
      bar.innerHTML =
        '<span class="rw-format-meta">PPT 演示视图 · 共 <strong>' + total + '</strong> 页（16:9）</span>' +
        '<button type="button" class="rw-format-action" data-fmt-export="pptx">导出 PPT (.pptx)</button>';
      bar.querySelector('[data-fmt-export="pptx"]')?.addEventListener('click', async () => {
        if (window.ReportViewExport && proj) {
          await window.ReportViewExport.pptx(proj, title + ' · 演示稿');
          window.reportActions?.notify('已导出 PPT (.pptx)');
        }
      });
      wrap.append(bar);

      slides.forEach((slide, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const tot = String(total).padStart(2, '0');
        const card = document.createElement('section');
        card.className = 'rw-slide' + (idx === 0 ? ' rw-slide-cover' : '');

        const head = document.createElement('div');
        head.className = 'rw-slide-head';
        const badge = document.createElement('span');
        badge.className = 'rw-slide-role';
        badge.textContent = slide.role || ('第 ' + (idx + 1) + ' 页');
        const pageNo = document.createElement('span');
        pageNo.className = 'rw-slide-num';
        pageNo.textContent = num + ' / ' + tot;
        head.append(badge, pageNo);

        const h2 = document.createElement('h2');
        h2.className = 'rw-slide-title';
        h2.textContent = slide.headline || title;

        const body = document.createElement('div');
        body.className = 'rw-slide-body';
        if (slide.bullets?.length) {
          const ul = document.createElement('ul');
          ul.className = 'rw-slide-bullets';
          slide.bullets.forEach(b => {
            const li = document.createElement('li');
            li.textContent = typeof b === 'string' ? b : b.text;
            ul.append(li);
          });
          body.append(ul);
        }
        if (slide.table?.length) {
          const tableWrap = document.createElement('div');
          tableWrap.className = 'pv-table-wrap';
          const tbl = document.createElement('table');
          tbl.className = 'pv-table';
          slide.table.forEach((row, rIdx) => {
            const tr = document.createElement('tr');
            row.forEach(cell => {
              const td = document.createElement(rIdx === 0 ? 'th' : 'td');
              td.textContent = cell;
              tr.append(td);
            });
            tbl.append(tr);
          });
          tableWrap.append(tbl);
          body.append(tableWrap);
        }

        const foot = document.createElement('div');
        foot.className = 'rw-slide-foot';
        const brand = document.createElement('span');
        brand.textContent = '战略咨询 · 智能创作报告';
        foot.append(brand);
        const originEl = slide.origin?.el || slide.bullets?.[0]?.record?.el;
        if (originEl) {
          const jump = document.createElement('button');
          jump.type = 'button';
          jump.className = 'rw-slide-jump';
          jump.textContent = '定位 Word 原文 →';
          jump.addEventListener('click', () => openSourceBlock(originEl));
          foot.append(jump);
        }

        card.append(head, h2, body, foot);
        wrap.append(card);
      });
      return wrap;
    }

    function buildHtmlPreview() {
      const title = editor.querySelector('h1')?.textContent.trim() || report.title || '研究报告';
      const metaLines = [...editor.querySelectorAll('blockquote p')].map(p => p.textContent.trim()).filter(Boolean);
      const subtitle = metaLines[0] || '战略分析报告 · 交互式网页版';
      const fields = [];
      const consumedEls = new Set();
      metaLines.slice(1).forEach(line => {
        const m = line.match(/^([^：:]+)[：:]\s*(.+)$/);
        if (m) fields.push({ label: m[1], value: m[2] });
      });
      const clone = editor.cloneNode(true);
      clone.querySelector('h1')?.remove();
      clone.querySelector('blockquote')?.remove();
      clone.querySelectorAll('.rw-rewrite-card').forEach(el => el.remove());
      for (const child of [...clone.children]) {
        if (child.tagName === 'H2') break;
        if (child.tagName === 'P') {
          const m = child.textContent.trim().match(/^(研究目标|研究范围|目标读者|研究主题|委托目标|目标受众)[：:]\s*(.+)$/);
          if (m) {
            fields.push({ label: m[1], value: m[2] });
            consumedEls.add(child);
          }
        }
      }

      const wrap = document.createElement('div');
      wrap.className = 'rw-html-preview';

      const browserBar = document.createElement('div');
      browserBar.className = 'rw-html-chrome';
      browserBar.innerHTML =
        '<div class="rw-html-dots"><span></span><span></span><span></span></div>' +
        '<div class="rw-html-url">report.gkx.local/' + title.replace(/[<>&"]/g, '') + '.html</div>' +
        '<button type="button" class="rw-format-action" data-fmt-export="html">下载离线网页 (.html)</button>';
      browserBar.querySelector('[data-fmt-export="html"]')?.addEventListener('click', async () => {
        if (window.ReportViewExport) {
          const a = document.createElement('article');
          a.innerHTML = window.reportActions.safeHTML(editor.innerHTML);
          await window.ReportViewExport.html({ title, body: a, label: '网页版', entries, filename: title });
          window.reportActions?.notify('已下载离线 HTML');
        }
      });
      wrap.append(browserBar);

      const page = document.createElement('div');
      page.className = 'rw-html-page';

      const hero = document.createElement('header');
      hero.className = 'rw-html-hero';
      const tag = document.createElement('div');
      tag.className = 'rw-html-tag';
      tag.textContent = subtitle;
      const h1 = document.createElement('h1');
      h1.textContent = title;
      hero.append(tag, h1);
      if (fields.length) {
        const grid = document.createElement('div');
        grid.className = 'rw-html-meta-grid';
        fields.forEach(f => {
          const box = document.createElement('div');
          box.className = 'rw-html-meta-item';
          const lbl = document.createElement('small');
          lbl.textContent = f.label;
          const val = document.createElement('div');
          val.textContent = f.value;
          box.append(lbl, val);
          grid.append(box);
        });
        hero.append(grid);
      }
      page.append(hero);

      const content = document.createElement('div');
      content.className = 'rw-html-body';
      [...clone.children].forEach(el => {
        if (consumedEls.has(el)) return;
        el.removeAttribute('contenteditable');
        content.append(el);
      });
      page.append(content);
      wrap.append(page);
      return wrap;
    }

    function switchFormat(fmt) {
      if (!['word', 'ppt', 'html'].includes(fmt)) return;
      currentFormat = fmt;
      workspace.dataset.format = fmt;
      formatSwitch?.querySelectorAll('[data-format]').forEach(btn => {
        btn.setAttribute('aria-selected', String(btn.dataset.format === fmt));
      });
      hideFloatBar();
      closeRewriteCard();
      closeAllMenus();

      const tocTitle = document.querySelector('#toc .toc-heading strong');
      if (fmt === 'word') {
        formatHost.hidden = true;
        formatHost.replaceChildren();
        if (perspectiveWrap) perspectiveWrap.hidden = false;
        switchPerspective(currentPerspective);
        return;
      }

      editor.hidden = true;
      perspectiveHost.hidden = true;
      highlightBtn.hidden = true;
      if (perspectiveWrap) perspectiveWrap.hidden = true;
      formatHost.hidden = false;

      if (fmt === 'ppt') {
        formatHost.replaceChildren(buildPptDeck());
        refsSection.hidden = true;
        if (tocTitle) tocTitle.textContent = '幻灯片页次';
      } else {
        formatHost.replaceChildren(buildHtmlPreview());
        refsSection.hidden = entries.length === 0;
        if (tocTitle) tocTitle.textContent = '网页目录';
      }
      onTocRefresh?.(formatHost);
      reader.scrollTop = 0;
    }

    formatSwitch?.addEventListener('click', event => {
      const btn = event.target.closest('[data-format]');
      if (!btn) return;
      switchFormat(btn.dataset.format);
    });

    function switchPerspective(id) {
      if (!engine || !engine.viewFor(id)) return;
      currentPerspective = id;
      const view = engine.viewFor(id);
      perspectiveLabel.textContent = view.label;
      perspectiveMenu.querySelectorAll('[data-perspective]').forEach(item => {
        item.setAttribute('aria-checked', String(item.dataset.perspective === id));
      });
      hideFloatBar();
      closeRewriteCard();
      if (id === 'full') {
        currentProjection = null;
        perspectiveHost.hidden = true;
        perspectiveHost.replaceChildren();
        editor.hidden = false;
        refsSection.hidden = entries.length === 0;
        highlightBtn.hidden = false;
      } else {
        currentProjection = engine.makeProjection(id, engine.collect(editor, report, entries, cycle));
        perspectiveHost.replaceChildren(engine.renderProjection(currentProjection, true, openSourceBlock));
        editor.hidden = true;
        perspectiveHost.hidden = false;
        refsSection.hidden = id !== 'research' || entries.length === 0;
        highlightBtn.hidden = true;
      }
      const tocTitle = document.querySelector('#toc .toc-heading strong');
      if (tocTitle) tocTitle.textContent = ({ full: '报告目录', brief: '简报目录', research: '研究目录', slides: '提纲页次' })[id] || '报告目录';
      onTocRefresh?.(id === 'full' ? editor : perspectiveHost);
      reader.scrollTop = 0;
    }

    perspectiveMenu?.addEventListener('click', event => {
      const btn = event.target.closest('[data-perspective]');
      if (!btn) return;
      switchPerspective(btn.dataset.perspective);
      closeAllMenus();
    });

    // 5. 当前版本 & 文档操作菜单（版本切换、新建版本、版本管理、导出、复制、存知识库）
    const versionMenu = document.getElementById('rw-version-menu');
    const versionLabel = document.getElementById('rw-version-label');
    versionMenu?.addEventListener('click', async event => {
      const btn = event.target.closest('[data-version-action]');
      if (!btn) return;
      const act = btn.dataset.versionAction;
      closeAllMenus();
      if (act === 'select-ver') {
        versionLabel.textContent = btn.dataset.ver;
        versionMenu.querySelectorAll('[data-version-action="select-ver"]').forEach(el => {
          el.setAttribute('aria-checked', String(el === btn));
        });
        window.reportActions?.notify('已切换至版本 ' + btn.dataset.ver);
        return;
      }
      if (act === 'html' && window.ReportViewExport) {
        const title = editor.querySelector('h1')?.textContent.trim() || report.title;
        const body = currentPerspective === 'full'
          ? (() => { const a = document.createElement('article'); a.innerHTML = window.reportActions.safeHTML(editor.innerHTML); return a; })()
          : engine.renderProjection(currentProjection, false);
        await window.ReportViewExport.html({ title, body, label: engine?.viewFor(currentPerspective)?.label || '全文', entries, filename: title });
        window.reportActions?.notify('已下载离线 HTML');
        return;
      }
      if (act === 'pptx' && currentPerspective === 'slides' && window.ReportViewExport) {
        const title = editor.querySelector('h1')?.textContent.trim() || report.title;
        await window.ReportViewExport.pptx(currentProjection, title + ' · PPT 提纲');
        window.reportActions?.notify('已下载 PPT 提纲');
        return;
      }
      window.reportActions?.run(act, document.getElementById('rw-version-trigger'));
    });

    // 6. 选区浮层工具栏 & 内联 AI 改写交互
    const floatBar = document.createElement('div');
    floatBar.className = 'rw-float-bar';
    floatBar.hidden = true;
    floatBar.setAttribute('role', 'toolbar');
    floatBar.setAttribute('aria-label', '段落与选区操作');
    floatBar.innerHTML =
      '<button type="button" class="rw-ai-btn" data-op="rewrite">✦ AI 改写</button>' +
      '<button type="button" data-op="point">标为关键观点</button>' +
      '<span class="rw-float-sep"></span>' +
      '<button type="button" data-op="bold" title="加粗"><b>B</b></button>' +
      '<button type="button" data-op="italic" title="斜体"><i>I</i></button>' +
      '<button type="button" data-op="underline" title="下划线"><u>U</u></button>';
    document.body.append(floatBar);

    let activeBlock = null;
    let rewriteCard = null;
    let lastUndo = null;
    let undoToast = null;

    function hideFloatBar() {
      floatBar.hidden = true;
      editor.querySelectorAll('.rw-active-block').forEach(el => el.classList.remove('rw-active-block'));
    }

    function closeRewriteCard() {
      if (rewriteCard) { rewriteCard.remove(); rewriteCard = null; }
    }

    function showFloatBarFor(block, anchorRect) {
      if (!block || currentPerspective !== 'full' || rewriteCard) return;
      activeBlock = block;
      editor.querySelectorAll('.rw-active-block').forEach(el => el.classList.remove('rw-active-block'));
      block.classList.add('rw-active-block');
      const isPoint = block.classList.contains('rw-key-point');
      const ptBtn = floatBar.querySelector('[data-op="point"]');
      ptBtn.textContent = isPoint ? '取消观点高亮' : '标为关键观点';
      ptBtn.setAttribute('aria-pressed', String(isPoint));
      floatBar.hidden = false;
      const w = floatBar.offsetWidth;
      const h = floatBar.offsetHeight;
      const rr = reader.getBoundingClientRect();
      const left = Math.max(rr.left + 8, Math.min(rr.right - w - 8, anchorRect.left + (anchorRect.width - w) / 2));
      const top = Math.max(rr.top + 6, anchorRect.top - h - 8);
      floatBar.style.left = left + 'px';
      floatBar.style.top = top + 'px';
    }

    function openRewriteCard(block) {
      closeRewriteCard();
      hideFloatBar();
      activeBlock = block;
      block.classList.add('rw-active-block');
      const originalText = block.textContent.trim();
      let mode = '润色';

      const card = document.createElement('div');
      card.className = 'rw-rewrite-card';
      card.setAttribute('contenteditable', 'false');
      card.innerHTML =
        '<div class="rw-rewrite-head">' +
          '<input type="text" placeholder="输入 AI 改写要求，如「更正式」「精简为两句」，回车生成" aria-label="改写指令">' +
        '</div>' +
        '<div class="rw-rewrite-modes">' +
          ['精简', '润色', '扩写'].map(m => '<button type="button" class="rw-mode-chip" data-mode="' + m + '" aria-pressed="' + (m === mode) + '">' + m + '</button>').join('') +
        '</div>' +
        '<div class="rw-rewrite-body"><textarea aria-label="建议稿">' + makeSuggestion(originalText, mode) + '</textarea></div>' +
        '<div class="rw-rewrite-foot">' +
          '<small>原文 ' + originalText.length + ' 字</small>' +
          '<button type="button" class="rw-rewrite-cancel">取消</button>' +
          '<button type="button" class="rw-rewrite-apply">替换原文</button>' +
        '</div>';

      const input = card.querySelector('input');
      const textarea = card.querySelector('textarea');
      const countEl = card.querySelector('small');
      const updateCount = () => { countEl.textContent = '原文 ' + originalText.length + ' → ' + textarea.value.trim().length + ' 字'; };
      updateCount();

      card.querySelectorAll('.rw-mode-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          mode = chip.dataset.mode;
          card.querySelectorAll('.rw-mode-chip').forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
          textarea.value = makeSuggestion(originalText, mode, '');
          updateCount();
        });
      });
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          textarea.value = makeSuggestion(originalText, mode, input.value);
          updateCount();
        }
      });
      textarea.addEventListener('input', updateCount);
      card.querySelector('.rw-rewrite-cancel').addEventListener('click', () => {
        closeRewriteCard();
        block.classList.remove('rw-active-block');
      });
      card.querySelector('.rw-rewrite-apply').addEventListener('click', () => {
        const nextText = textarea.value.trim();
        if (!nextText) return;
        lastUndo = { block, prevText: block.textContent };
        block.textContent = nextText;
        closeRewriteCard();
        block.classList.remove('rw-active-block');
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        showUndoToast();
      });

      block.after(card);
      rewriteCard = card;
      input.focus({ preventScroll: true });
    }

    function showUndoToast() {
      if (undoToast) undoToast.remove();
      undoToast = document.createElement('div');
      undoToast.className = 'rw-undo-toast';
      undoToast.innerHTML = '<span>已替换为 AI 改写内容</span><button type="button">撤销</button>';
      undoToast.querySelector('button').addEventListener('click', () => {
        if (lastUndo?.block?.isConnected) {
          lastUndo.block.textContent = lastUndo.prevText;
          editor.dispatchEvent(new Event('input', { bubbles: true }));
          window.reportActions?.notify('已恢复原文');
        }
        undoToast?.remove();
        undoToast = null;
        lastUndo = null;
      });
      document.body.append(undoToast);
      setTimeout(() => { undoToast?.remove(); undoToast = null; }, 6000);
    }

    floatBar.addEventListener('mousedown', e => e.preventDefault());
    floatBar.addEventListener('click', event => {
      const btn = event.target.closest('button[data-op]');
      if (!btn || !activeBlock) return;
      const op = btn.dataset.op;
      if (op === 'rewrite') {
        openRewriteCard(activeBlock);
        return;
      }
      if (op === 'point') {
        const willMark = !activeBlock.classList.contains('rw-key-point');
        activeBlock.classList.toggle('rw-key-point', willMark);
        if (willMark && !highlightsOn) {
          highlightsOn = true;
          try { localStorage.setItem(storageKey + ':on', '1'); } catch {}
          syncHighlights();
        }
        persistKeyPoints();
        hideFloatBar();
        window.reportActions?.notify(willMark ? '已标为关键观点' : '已取消观点高亮');
        return;
      }
      document.execCommand(op);
      hideFloatBar();
    });

    editor.addEventListener('mouseup', () => {
      if (currentPerspective !== 'full') return;
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      const node = range.commonAncestorContainer;
      const el = node.nodeType === 1 ? node : node.parentElement;
      const block = el?.closest('#editor > p');
      if (!block) { hideFloatBar(); return; }
      if (!range.collapsed && range.toString().trim()) {
        showFloatBarFor(block, range.getBoundingClientRect());
      } else {
        showFloatBarFor(block, block.getBoundingClientRect());
      }
    });

    reader.addEventListener('scroll', () => { if (!floatBar.hidden) hideFloatBar(); }, { passive: true });
    document.addEventListener('pointerdown', event => {
      if (!event.target.closest('#editor, .rw-float-bar, .rw-rewrite-card')) hideFloatBar();
    });

    return {
      activeContent: () => (currentPerspective === 'full' ? editor : perspectiveHost),
      syncTocButton(tocOpen) {
        const btn = document.getElementById('rw-open-toc');
        if (btn) btn.hidden = tocOpen;
      }
    };
  }

  window.ReportWorkbench = { init };
})();
