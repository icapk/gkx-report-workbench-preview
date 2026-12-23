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
    const storageKey = 'rw-points:v2:' + JSON.stringify([sessionId, revision]);
    const perspectiveHost = document.getElementById('perspective-content');
    const refsSection = document.getElementById('references');

    // 1. 观点高亮：AI 默认多处标注（每章最多 1 处，共 5–8 处） + 人工增删与下游联动
    let highlightsOn = true;
    try {
      const saved = localStorage.getItem(storageKey + ':on');
      if (saved !== null) highlightsOn = saved === '1';
    } catch {}
    const highlightBtn = document.getElementById('rw-toggle-highlights');
    const keyFingerprint = p => p.textContent.trim().replace(/\s+/g, ' ').slice(0, 60);
    const skipHeadingRe = /(?:数据来源|参考文献|文献目录|研究背景|背景介绍|发展背景|资料来源|研究方法|附录|基本概念|发展概述|^目录$)/;
    const scaffoldLineRe = /^(?:本章(?:回答|要求|目标|任务|说明)|研究(?:主题|目标|范围|对象|问题|方法|维度|背景|目的)|报告(?:主题|类型|名称|标题|说明)|数据来源|参考资料|统计口径|作者|日期|关键词|所属项目)\s*[：:]/;
    const claimSignalRe = /建议|应当|优先|适合|不宜|暂缓|再决定|取决于|制约|最容易|需要|关键|核心|风险|瓶颈|拐点|前提|边界|还需核对|仍取决于/;

    function detectAutoKeyPoints(paragraphs) {
      const maxCount = Math.min(8, Math.max(1, Math.round(paragraphs.length * 0.16)));
      const pickedByChapter = new Map();
      let h2 = '', h3 = '', h2Idx = 0;
      for (const el of editor.querySelectorAll(':scope > :is(h2,h3,p)')) {
        if (el.tagName === 'H2') { h2 = el.textContent.trim(); h3 = ''; h2Idx++; continue; }
        if (el.tagName === 'H3') { h3 = el.textContent.trim(); continue; }
        const text = el.textContent.trim();
        if (text.length < 16 || text.length > 320 || /[?？]$/.test(text) || scaffoldLineRe.test(text)) continue;
        if (skipHeadingRe.test(h2) || skipHeadingRe.test(h3)) continue;
        if (window.ReportClaims.passage(text).kind !== 'claim') continue;
        let score = 0;
        const isCoreFirst = h2 === '核心结论' && el.previousElementSibling?.tagName === 'H2';
        if (isCoreFirst) score = 100;
        else if (/量产判断最容易|专利申请反映研发布局/.test(text)) score = 92;
        else if (/已经?具备|已经?领先|完全可以|必然|唯一/.test(text)) score = 90;
        else if (/结语|总结|建议|展望|机会/.test(h2) && /建议|优先|暂缓|再决定|挂钩/.test(text)) score = 88;
        else if (/核心(?:结论|判断)|市场与产业化|产业政策|产业链/.test(h2) && claimSignalRe.test(text)) score = 80;
        else if (claimSignalRe.test(text) && !h3) score = 72;
        if (!score) continue;
        const prev = pickedByChapter.get(h2Idx);
        if (!prev || score > prev.score) pickedByChapter.set(h2Idx, { el, score });
      }
      return new Set(
        [...pickedByChapter.values()]
          .sort((a, b) => b.score - a.score)
          .slice(0, maxCount)
          .map(item => item.el)
      );
    }

    let autoPointSet = new Set();
    let userDelta = { added: [], removed: [] };
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey + ':delta') || 'null');
      if (raw && Array.isArray(raw.added) && Array.isArray(raw.removed)) userDelta = raw;
    } catch {}

    function countKeyPoints() {
      return editor.querySelectorAll(':scope > p.rw-key-point').length;
    }
    function syncHighlights() {
      const count = countKeyPoints();
      const active = highlightsOn && count > 0;
      workspace.dataset.highlights = active ? 'on' : 'off';
      highlightBtn.setAttribute('aria-pressed', String(active));
      highlightBtn.removeAttribute('title');
      if (!count) {
        highlightBtn.dataset.tip = '观点高亮（当前未标记，划选正文点「···」可添加）';
      } else {
        highlightBtn.dataset.tip = highlightsOn
          ? '观点高亮（已标 ' + count + ' 处）· 点击隐藏'
          : '观点高亮（已标 ' + count + ' 处）· 点击显示';
      }
    }
    function decorateBlocks() {
      const paragraphs = [...editor.querySelectorAll(':scope > p')];
      autoPointSet = detectAutoKeyPoints(paragraphs);
      paragraphs.forEach(p => {
        const fp = keyFingerprint(p);
        const isUserAdded = userDelta.added.includes(fp);
        const isAuto = autoPointSet.has(p) && !userDelta.removed.includes(fp);
        const active = isUserAdded || isAuto;
        p.classList.toggle('rw-key-point', active);
        // 谁标的只记在元素上，不写进 HTML。质量审查靠比对正文 HTML 判断改没改过
        p.keySource = isUserAdded ? 'user' : isAuto ? 'auto' : '';
      });
      syncHighlights();
    }
    function persistKeyPoints() {
      const added = [], removed = [];
      editor.querySelectorAll(':scope > p').forEach(p => {
        const fp = keyFingerprint(p);
        if (!fp) return;
        const active = p.classList.contains('rw-key-point');
        const isAuto = autoPointSet.has(p);
        if (active && p.keySource === 'user') added.push(fp);
        else if (!active && isAuto) removed.push(fp);
      });
      userDelta = { added, removed };
      try { localStorage.setItem(storageKey + ':delta', JSON.stringify(userDelta)); } catch {}
      syncHighlights();
    }
    decorateBlocks();
    editor.addEventListener('input', () => {
      if (editor.querySelector(':scope > p.rw-key-point')) persistKeyPoints();
    });

    highlightBtn.addEventListener('click', () => {
      const count = countKeyPoints();
      if (!count) {
        window.reportActions?.notify('当前未标记关键观点，划选正文点「···」可手动标记。', 'info');
        return;
      }
      highlightsOn = !highlightsOn;
      try { localStorage.setItem(storageKey + ':on', highlightsOn ? '1' : '0'); } catch {}
      syncHighlights();
      window.reportActions?.notify(highlightsOn ? '已开启观点高亮（共 ' + count + ' 处）' : '已隐藏观点高亮');
    });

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
        const buttons=document.getElementById(trigger.getAttribute('aria-controls')).querySelectorAll('button');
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

    // 4. 当前格式切换（Word / PPT / HTML）与当前视角切换（全文 / 决策简报 / 研究版 / PPT 提纲）
    let currentFormat = 'word';
    let currentPerspective = 'full';
    let currentProjection = null, originalScroll = 0;
    const snapHTML = () => window.reportActions.safeHTML(editor.innerHTML);
    let lastSyncedHTML = snapHTML();
    const hasUnsyncedRevision = () => snapHTML() !== lastSyncedHTML;
    function syncBanner(message) {
      const bar = document.createElement('div');
      bar.className = 'pv-sync-banner';
      bar.setAttribute('role', 'status');
      bar.innerHTML =
        '<span class="pv-sync-banner-msg">' + icons.CircleCheck + '<span>' + message + '</span></span>' +
        '<span class="pv-sync-banner-ops">' +
          '<button type="button" class="pv-sync-back">回全文继续编辑</button>' +
          '<button type="button" class="pv-sync-close" aria-label="关闭同步提示">×</button>' +
        '</span>';
      bar.querySelector('.pv-sync-back').onclick = () => {
        lastSyncedHTML = snapHTML();
        if (currentFormat !== 'word') switchFormat('word');
        if (currentPerspective !== 'full') switchPerspective('full');
      };
      bar.querySelector('.pv-sync-close').onclick = () => { lastSyncedHTML = snapHTML(); bar.remove(); };
      return bar;
    }
    const formatHost = document.getElementById('format-content');
    const formatSwitch = document.getElementById('rw-format-switch');
    const perspectiveLabel = document.getElementById('rw-perspective-label');
    const perspectiveMenu = document.getElementById('rw-perspective-menu');
    document.getElementById('rw-perspective-trigger').setAttribute('aria-label','当前视角，全文');
    const engine = window.ReportPerspectives;
    const icons = window.ReadingIcons;
    // Word「全文」 is a single unified editable workspace (auto-saved, undoable).
    editor.contentEditable = 'true';
    editor.setAttribute('tabindex', '0');
    editor.setAttribute('role', 'textbox');
    editor.setAttribute('aria-multiline', 'true');
    workspace.dataset.mode = 'unified';

    function openSourceBlock(el) {
      if (currentFormat !== 'word') switchFormat('word');
      switchPerspective('full');
      if (el?.isConnected) {
        const b = reader.getBoundingClientRect();
        reader.scrollTop += el.getBoundingClientRect().top - b.top - 28;
        // 那一段亮一下，不用自己找
        el.classList.add('rw-located');
        setTimeout(() => el.classList.remove('rw-located'), 1800);
      }
    }

    // 幻灯片：一页一张 16:9 的白纸，点文字就能改。左边的缩略图由 workspace.js 从这里复制，两边永远是同一个样子。
    // 改的字单独存，不写回正文。键里带着报告里的原句：正文那句变了，键就对不上，幻灯片换成新的说法。
    const slidesKey = 'rw-slides:v1:' + JSON.stringify([sessionId, revision]);
    let slideEdits = {}, slidesReplaced = 0;
    try { slideEdits = JSON.parse(localStorage.getItem(slidesKey)) || {}; } catch {}
    function saveSlides() {
      let ok = true;
      try { localStorage.setItem(slidesKey, JSON.stringify(slideEdits)); } catch { ok = false; }
      window.ReportFeedback?.saved(ok);
    }
    // 字多的页把字缩小一点，保证一页放得下：先缩正文，还不够再缩标题
    function fitSlide(sheet) {
      const inner = sheet.querySelector('.rw-slide-in'), body = sheet.querySelector('.rw-slide-body');
      for (const title of [1, .85, .7]) {
        for (const text of [1, .92, .84, .76, .68, .6]) {
          sheet.style.setProperty('--fit-title', title);
          sheet.style.setProperty('--fit', text);
          if (body.scrollHeight <= body.clientHeight + 1 && inner.scrollHeight <= inner.clientHeight + 1) return;
        }
      }
    }
    function buildPptDeck() {
      const m = engine ? engine.collect(editor, report, entries, cycle) : null;
      const proj = engine && m ? engine.makeProjection('slides', m) : null;
      const title = editor.querySelector('h1')?.textContent.trim() || report.title || '研究报告';
      const slides = proj?.slides?.length ? proj.slides : [{ role: '汇报议题', headline: title, bullets: [] }];
      const make = (tag, cls, text) => {
        const el = document.createElement(tag);
        if (cls) el.className = cls;
        if (text != null) el.textContent = text;
        return el;
      };
      const deck = make('div', 'rw-ppt-deck'), used = new Set();
      // 封面标题改了，每页页脚上的名字一起改
      const nameFooters = () => {
        const name = deck.querySelector('.is-cover .rw-slide-title').textContent.trim() || title;
        deck.querySelectorAll('.rw-slide-name').forEach(el => { el.textContent = name; });
      };
      slides.forEach((slide, i) => {
        const cover = i === 0;
        const page = make('section', 'rw-page');
        const sheet = make('div', 'rw-slide' + (cover ? ' is-cover' : slide.table?.length ? ' has-table' : ''));
        const inner = make('div', 'rw-slide-in');
        const body = make('div', 'rw-slide-body');
        const reset = make('button', '', '撤销这页的修改');
        const slots = [];
        let undone = null;   // 刚撤销掉的那些字，还能恢复
        const showReset = () => {
          reset.hidden = !undone && !slots.some(s => s.key in slideEdits);
          reset.textContent = undone ? '恢复刚才的修改' : '撤销这页的修改';
        };
        const editable = (el, kind, base) => {
          const key = [slide.role, kind, base].join('|');
          used.add(key);
          slots.push({ el, key, base });
          el.textContent = slideEdits[key] ?? base;
          try { el.contentEditable = 'plaintext-only'; } catch { el.contentEditable = 'true'; }
          el.spellcheck = false;
          el.addEventListener('input', () => {
            const text = el.textContent.trimEnd();
            if (!text) el.replaceChildren();   // 清空以后露出「点一下输入文字」
            if (text === base) delete slideEdits[key]; else slideEdits[key] = text;
            undone = null;
            if (cover) nameFooters();
            fitSlide(sheet);
            saveSlides();
            showReset();
          });
          el.addEventListener('keydown', e => {
            if (e.key === 'Escape') { e.stopPropagation(); el.blur(); }
          });
          return el;
        };

        if (!cover) inner.append(editable(make('p', 'rw-slide-role'), 'role', slide.role));
        inner.append(editable(make('h2', 'rw-slide-title'), 'title', slide.headline || title));
        if (slide.bullets?.length) {
          const list = make('ul', 'rw-slide-points');
          list.dataset.n = slide.bullets.length;
          for (const b of slide.bullets) {
            const li = make('li');
            if (b.label) li.append(editable(make('small', 'rw-slide-label'), 'label', b.label));
            li.append(editable(make('p'), 'point', b.text));
            if (b.detail) li.append(editable(make('p', 'rw-slide-detail'), 'detail', b.detail));
            const from = b.type === 'review' ? '来自质量审查' : b.record?.trail?.at(-1) && '来自报告「' + b.record.trail.at(-1) + '」';
            if (!cover && from) li.append(make('small', 'rw-slide-from', from));
            list.append(li);
          }
          body.append(list);
        }
        if (slide.table?.length) {
          const table = make('table', 'rw-slide-table');
          slide.table.forEach((row, r) => {
            const tr = table.insertRow();
            row.forEach((cell, c) => tr.append(editable(make(r ? 'td' : 'th'), 'cell' + r + '-' + c, cell)));
          });
          body.append(table);
        }
        const foot = make('div', 'rw-slide-foot');
        foot.append(cover ? make('span', '', '战略咨询 · 智能创作报告') : make('span', 'rw-slide-name'), make('span', '', (i + 1) + ' / ' + slides.length));
        inner.append(body, foot);
        sheet.append(inner);

        // 幻灯片下面一行：能怎么改、撤销、看原文
        const under = make('div', 'rw-page-foot'), links = make('span', 'rw-page-links');
        if (cover) under.append(make('span', '', '点文字就能改。只改 PPT，不影响报告正文。'));
        reset.type = 'button';
        reset.addEventListener('click', () => {
          const back = undone || {};
          undone = undone ? null : Object.fromEntries(slots.filter(s => s.key in slideEdits).map(s => [s.key, slideEdits[s.key]]));
          for (const s of slots) {
            if (s.key in back) slideEdits[s.key] = back[s.key]; else delete slideEdits[s.key];
            s.el.textContent = slideEdits[s.key] ?? s.base;
          }
          if (cover) nameFooters();
          fitSlide(sheet);
          saveSlides();
          showReset();
          sheet.dispatchEvent(new Event('input', { bubbles: true }));
        });
        links.append(reset);
        const origin = slide.origin?.el || slide.bullets?.[0]?.record?.el;
        if (origin) {
          const jump = make('button', 'rw-slide-jump', '查看原文');
          jump.type = 'button';
          jump.addEventListener('click', () => openSourceBlock(origin));
          links.append(jump);
        }
        under.append(links);
        showReset();
        page.setAttribute('aria-label', '第 ' + (i + 1) + ' 页，共 ' + slides.length + ' 页');
        page.append(sheet, under);
        deck.append(page);
      });
      nameFooters();
      const gone = Object.keys(slideEdits).filter(key => !used.has(key));
      slidesReplaced = gone.length;
      if (gone.length) { gone.forEach(key => delete slideEdits[key]); saveSlides(); }
      return deck;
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
        '<div class="rw-html-url">report.gkx.local/' + title.replace(/[<>&"]/g, '') + '.html</div>';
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

    const tocHead = document.querySelector('#toc .toc-heading');
    function nameToc(title, note = '') {
      tocHead.querySelector('strong').textContent = title;
      tocHead.querySelector('small').textContent = note;
    }
    function switchFormat(fmt) {
      if (!['word', 'ppt', 'html'].includes(fmt)) return;
      if (fmt === currentFormat) return;
      if (fmt !== 'word' && rewriteCard?.isConnected) {
        window.reportActions.notify('请先完成或取消正在进行的 AI 改写。','info');
        return;
      }
      if (currentFormat === 'word' && !editor.hidden) originalScroll = reader.scrollTop;
      currentFormat = fmt;
      workspace.dataset.format = fmt;
      formatSwitch?.querySelectorAll('[data-format]').forEach(btn => {
        btn.setAttribute('aria-selected', String(btn.dataset.format === fmt));
      });
      hideFloatBar();
      closeRewriteCard();
      closeAllMenus();

      if (fmt === 'word') {
        formatHost.hidden = true;
        formatHost.replaceChildren();
        switchPerspective(currentPerspective);
        return;
      }

      editor.hidden = true;
      perspectiveHost.hidden = true;
      highlightBtn.hidden = true;
      formatHost.hidden = false;

      const showSync = hasUnsyncedRevision();
      if (fmt === 'ppt') {
        formatHost.replaceChildren(buildPptDeck());
        formatHost.querySelectorAll('.rw-slide').forEach(fitSlide);
        const replaced = slidesReplaced && '你在 PPT 里改过的 ' + slidesReplaced + ' 处，对应的正文变了，已换成新的说法';
        if (showSync || replaced) {
          formatHost.prepend(syncBanner([showSync && '已按 Word「全文」的最新修订同步当前 PPT', replaced].filter(Boolean).join('。')));
          lastSyncedHTML = snapHTML();
        }
        refsSection.hidden = true;
        nameToc('幻灯片', '共 ' + formatHost.querySelectorAll('.rw-slide').length + ' 页');
      } else {
        formatHost.replaceChildren(buildHtmlPreview());
        if (showSync) { formatHost.prepend(syncBanner('已按 Word「全文」的最新修订同步当前网页视图')); lastSyncedHTML = snapHTML(); }
        refsSection.hidden = entries.length === 0;
        nameToc('网页目录');
      }
      onTocRefresh?.(formatHost);
      window.dispatchEvent(new Event('report-view-change'));
      reader.scrollTop = 0;
    }

    formatSwitch?.addEventListener('click', event => {
      const btn = event.target.closest('[data-format]');
      if (!btn) return;
      switchFormat(btn.dataset.format);
    });
    formatSwitch?.addEventListener('keydown',e=>{
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key) || !e.target.matches('[role=tab]')) return;
      e.preventDefault();
      const items=[...formatSwitch.querySelectorAll('[role=tab]')];
      const i=items.indexOf(e.target)+(e.key==='ArrowRight'?1:-1);
      const target=items[e.key==='Home'?0:e.key==='End'?items.length-1:(i+items.length)%items.length];
      target.focus();target.click();
    });

    function switchPerspective(id) {
      if (!engine || !engine.viewFor(id)) return;
      if (id !== 'full' && rewriteCard?.isConnected) {
        window.reportActions.notify('请先完成或取消正在进行的 AI 改写。','info');
        return;
      }
      if (!editor.hidden && id !== 'full') originalScroll = reader.scrollTop;
      currentPerspective = id;
      const view = engine.viewFor(id);
      document.getElementById('rw-perspective-trigger').setAttribute('aria-label','当前视角，'+view.label);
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
        const showSync = hasUnsyncedRevision();
        currentProjection = engine.makeProjection(id, engine.collect(editor, report, entries, cycle));
        perspectiveHost.replaceChildren(engine.renderProjection(currentProjection, true, openSourceBlock));
        if (showSync) { perspectiveHost.prepend(syncBanner('已按 Word「全文」的最新修订同步当前「' + view.label + '」')); lastSyncedHTML = snapHTML(); }
        editor.hidden = true;
        perspectiveHost.hidden = false;
        refsSection.hidden = id !== 'research' || entries.length === 0;
        highlightBtn.hidden = true;
      }
      nameToc(({ full: '报告目录', brief: '简报目录', research: '研究目录' })[id] || '报告目录');
      onTocRefresh?.(id === 'full' ? editor : perspectiveHost);
      window.dispatchEvent(new Event('report-view-change'));
      reader.scrollTop = id === 'full' ? originalScroll : 0;
    }

    perspectiveMenu?.addEventListener('click', event => {
      const btn = event.target.closest('[data-perspective]');
      if (!btn) return;
      const id = btn.dataset.perspective;
      if (currentFormat !== 'word') { currentPerspective = id; switchFormat('word'); }
      else if (currentPerspective !== id) switchPerspective(id);
      closeAllMenus();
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
      if (act === 'pptx') {
        // 小样是纯前端演示：只有入口和提示，不生成文件
        window.reportActions.notify('导出 PPT 只做演示，不会生成文件', 'info');
        return;
      }
      if (act === 'html' && window.ReportViewExport) {
        const title = editor.querySelector('h1')?.textContent.trim() || report.title;
        // 正看着决策简报或研究版，就导出眼前这一版；其他时候导出全文
        const shown = currentFormat === 'word' && currentProjection;
        let body;
        if (shown) body = engine.renderProjection(currentProjection, false);
        else { body = document.createElement('article'); body.innerHTML = window.reportActions.safeHTML(editor.innerHTML); }
        await window.ReportViewExport.html({ title, body, label: shown ? engine.viewFor(currentPerspective).label : '全文', entries, filename: title });
        window.reportActions.notify('已生成网页文件');
        return;
      }
      window.reportActions?.run(act, document.getElementById('rw-export-trigger'));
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
      '<div class="rw-float-more-menu" role="group" aria-label="排版与标记" hidden>' +
        '<button type="button" data-op="bold" title="加粗"><b>B</b></button>' +
        '<button type="button" data-op="italic" title="斜体"><i>I</i></button>' +
        '<button type="button" data-op="underline" title="下划线"><u>U</u></button>' +
        '<span class="rw-float-sep" aria-hidden="true"></span>' +
        '<button type="button" data-op="point">标为关键观点</button>' +
      '</div>';
    document.body.append(floatBar);
    const moreBtn = floatBar.querySelector('.rw-float-more-btn');
    const moreMenu = floatBar.querySelector('.rw-float-more-menu');

    const checkBtn = floatBar.querySelector('[data-op="counter"]');
    let activeBlock = null;
    let rewriteCard = null;
    let activeRange = null;
    for (const btn of floatBar.querySelectorAll('button')) {
      const tips={evidence:'核对本段来源依据，也可补充材料',counter:'让反方找找这句话哪里站不住、怎么改',rewrite:'先看改前改后，再决定换不换',more:'加粗、斜体、下划线与关键观点',point:'按段落标记关键观点'};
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
      if (!block || editor.hidden || currentPerspective !== 'full' || rewriteCard?.isConnected) return;
      closeMoreMenu();
      floatBar.dataset.mode = 'unified';
      activeBlock = block;
      activeRange=window.getSelection()?.getRangeAt(0)?.cloneRange();
      editor.querySelectorAll('.rw-active-block').forEach(el => el.classList.remove('rw-active-block'));
      block.classList.add('rw-active-block');
      const isPoint = block.classList.contains('rw-key-point');
      const ptBtn = floatBar.querySelector('[data-op="point"]');
      ptBtn.textContent = isPoint ? '取消观点高亮' : '标为关键观点';
      ptBtn.setAttribute('aria-pressed', String(isPoint));
      ptBtn.dataset.tip=isPoint?'取消这一段的关键观点标记':'把这一段标为关键观点';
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
      if (op === 'point') {
        const willMark = !activeBlock.classList.contains('rw-key-point');
        activeBlock.classList.toggle('rw-key-point', willMark);
        activeBlock.keySource = willMark ? 'user' : '';
        let autoEnabled = false;
        if (willMark && !highlightsOn) {
          highlightsOn = true;
          autoEnabled = true;
          try { localStorage.setItem(storageKey + ':on', '1'); } catch {}
        }
        persistKeyPoints();
        hideFloatBar();
        window.dispatchEvent(new Event('report-points-change'));
        window.reportActions?.notify(
          willMark
            ? '已标为关键观点' + (autoEnabled ? '，并重新开启了高亮' : '') + (window.ReportClaims.passage(activeBlock.textContent).kind === 'claim' ? '，会优先推荐检验' : '')
            : '已取消观点高亮'
        );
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
      if (currentPerspective !== 'full' || currentFormat !== 'word') return;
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
        if (currentFormat === 'ppt') return;   // 幻灯片上能直接改字
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed && sel.toString().trim()) {
          window.reportActions.notify('当前视图仅供阅读，切回 Word「全文」可编辑正文、查依据或发起对抗论证。', 'info');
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
      showFullText() {
        if (currentFormat !== 'word') { currentPerspective = 'full'; switchFormat('word'); }
        else if (currentPerspective !== 'full') switchPerspective('full');
      },
      activeContent: () => (currentPerspective === 'full' ? editor : perspectiveHost),
      syncTocButton(tocOpen) {
        const btn = document.getElementById('rw-open-toc');
        if (btn) btn.setAttribute('aria-expanded',String(tocOpen));
      }
    };
  }

  window.ReportWorkbench = { init };
})();
