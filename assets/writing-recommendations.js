/* Local writing preview. Only suggest a preference within a confirmed chapter. */
(() => {
  'use strict';
  const lifetime = 15_000;
  const dimensions = [
    {
      matches: /对标|竞争格局|竞争分析|比较分析|对比分析/,
      specified: /市场份额|客户群体|技术路线|商业模式|比较维度|对比维度/,
      preference: '优先对比市场份额和技术路线，说明差异对竞争优势的影响。'
    },
    {
      matches: /产业链|供应链|关键环节/,
      specified: /供应集中度|替代难度|供应商集中|可替代性/,
      preference: '从供应集中度和替代难度两个角度，分析关键环节的风险。'
    },
    {
      matches: /风险|约束|预警/,
      specified: /风险类型|发生概率|影响程度|影响范围|风险分级/,
      preference: '按发生概率和影响程度排列风险，优先说明需要提前应对的事项。'
    },
    {
      matches: /政策|监管/,
      specified: /执行主体|政策层级|适用对象|申报条件/,
      preference: '重点说明政策适用对象、执行主体和落地条件。'
    },
    {
      matches: /趋势|预测|发展方向|变化信号/,
      specified: /领先指标|拐点|短期波动|长期趋势|情景预测/,
      preference: '区分短期波动与长期趋势，列出判断趋势变化的关键信号。'
    },
    {
      matches: /落地|实施方案|行动计划|对策建议|发展建议|路径选择/,
      specified: /实施顺序|优先次序|资源投入|实施难度|优先级排序/,
      preference: '结合预期收益和实施难度，给出行动建议的优先顺序。'
    },
    {
      matches: /研究背景|对象界定|研究范围|现状分析|发展概况|产业概述/,
      specified: /纳入标准|排除标准|纳入范围|排除范围|统计边界|统计口径/,
      preference: '明确分析对象的纳入和排除标准，避免混用不同统计口径。'
    }
  ];

  function suggest({prompt, fields, chapters, chapter, supplements}) {
    if (!chapter?.title || !chapters?.length) return null;
    const start = chapters.findIndex(item => item.title === chapter.title);
    if (start < 0) return null;
    const known = [prompt, ...(fields || []).map(field => field.value), ...(supplements || [])].join('\n');
    if (/按专家的默认口径执行|不需要补充|无需补充|不再询问/.test(known)) return null;
    // Prefer a remaining chapter so the queued instruction can be applied before its draft is written.
    const remaining = [...chapters.slice(start + 1), chapter];
    for (const rule of dimensions) {
      if (rule.specified.test(known)) continue;
      const target = remaining.find(item => {
        const title = item?.title?.trim();
        if (!title || chapters.filter(ch => ch?.title?.trim() === title).length !== 1) return false;
        const topic = [title, ...(item.children || [])].join(' ');
        const requirements = [topic, item.writingInstructions, item.body].join(' ');
        return rule.matches.test(topic) && !rule.specified.test(requirements)
          && !known.includes('在「' + title + '」中，');
      });
      if (target) return {chapter:target.title.trim(), preference:rule.preference};
    }
    return null;
  }

  function mount(root, {sessionId, runId, enqueue}) {
    const key = sessionId && runId ? 'gkx-writing:recommendation:v1:' + JSON.stringify([sessionId,runId]) : null;
    let record = read(), active = false, timer = 0, visibleId = null;
    root.classList.add('writing-recommendation');
    root.hidden = true;
    root.setAttribute('aria-label','推荐补充信息');
    root.innerHTML = `
      <div class="wr-header">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true">
          <path d="M9 18c0-2.8-4-4-4-9a7 7 0 1 1 14 0c0 5-4 6.2-4 9ZM9 21h6M12 18v-6m-2-2 2 2 2-2"/>
        </svg>
        <strong>推荐补充信息</strong>
      </div>
      <p class="wr-copy" aria-live="polite"></p>
      <div class="wr-actions">
        <span class="wr-error" role="status"></span>
        <button type="button" class="wr-skip">跳过</button>
        <button type="button" class="wr-add">加入队列</button>
      </div>
      <i class="wr-line" aria-hidden="true"></i>`;
    // 倒计时不再跳数字：和输入框之间那条线慢慢烧短，烧完就跳过（12-26）
    const line = root.querySelector('.wr-line');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let moving = null;
    function slide(open) {
      moving?.cancel();
      moving = null;
      if (still.matches || document.hidden || !root.animate) { root.hidden = !open; return; }
      root.hidden = false;
      const frames = [{height:'0px',paddingBlock:'0px',opacity:0}, {height:root.offsetHeight + 'px',opacity:1}];
      root.style.overflow = 'hidden';
      const run = moving = root.animate(open ? frames : frames.reverse(), {duration:open ? 240 : 180, easing:'cubic-bezier(.2,0,0,1)'});
      run.onfinish = () => {
        moving = null;
        root.style.overflow = '';
        if (!open) root.hidden = true;
      };
    }
    function burn(remaining) {
      line.getAnimations().forEach(run => run.cancel());
      line.animate([{transform:'scaleX(1)'}, {transform:'scaleX(0)'}], {duration:lifetime, fill:'both'}).currentTime = lifetime - remaining;
    }
    const copy = root.querySelector('.wr-copy');
    const error = root.querySelector('.wr-error');
    const accept = root.querySelector('.wr-add');

    function read() {
      if (!key) return null;
      try {
        const item = JSON.parse(localStorage.getItem(key));
        return item?.id && Number.isFinite(item.expiresAt) ? item : null;
      } catch { return null; }
    }
    function save(item) {
      record = item;
      if (key) {
        try { localStorage.setItem(key, JSON.stringify(item)); }
        catch { /* The current page can still show and expire the preview. */ }
      }
    }
    function hide() {
      clearTimeout(timer);
      if (visibleId === null) { if (!moving) root.hidden = true; return; }
      visibleId = null;
      slide(false);
    }
    function finish(state) {
      save({id:record.id,expiresAt:record.expiresAt,state});
      hide();
    }
    function tick() {
      clearTimeout(timer);
      if (!active || record?.state !== 'pending') return hide();
      const remaining = record.expiresAt - Date.now();
      if (remaining <= 0) return finish('expired');
      if (visibleId !== record.id) {
        visibleId = record.id;
        copy.textContent = '在「' + record.chapter + '」中，' + record.preference;
        error.textContent = '';
        slide(true);
        burn(remaining);
      }
      timer = setTimeout(tick, remaining + 20);
    }
    function pending() {
      const latest = read() || record;
      if (!active || latest?.state !== 'pending' || latest.id !== visibleId || latest.expiresAt <= Date.now()) {
        record = latest;
        tick();
        return false;
      }
      return true;
    }
    root.querySelector('.wr-skip').addEventListener('click', () => {
      if (pending()) finish('skipped');
    });
    accept.addEventListener('click', () => {
      if (!pending() || accept.disabled) return;
      accept.disabled = true;
      try {
        if (enqueue(copy.textContent,record.id)) {
          finish('accepted');
          return;
        }
      } catch {
        // Keep the suggestion available for another attempt until its original deadline.
      } finally { accept.disabled = false; }
      error.textContent = '未能加入队列，请重试';
    });
    function sync(event) {
      if (event.key !== key) return;
      record = read();
      tick();
    }
    if (key) window.addEventListener('storage',sync);
    return {
      update(state) {
        active = state.active;
        if (!active) return hide();
        if (!record && state.writing) {
          const suggestion = suggest(state.context);
          if (suggestion) {
            record = read();
            if (!record) save({...suggestion, id:crypto.randomUUID(),state:'pending',expiresAt:Date.now()+lifetime});
          }
        }
        if (!visibleId && record?.state === 'pending') tick();
      },
      destroy() {
        active = false;
        hide();
        window.removeEventListener('storage',sync);
      }
    };
  }
  window.WritingRecommendations = {mount};
})();
