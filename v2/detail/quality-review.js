(() => {
  'use strict';
  const {rules, rounds, steps, tabs, status} = window.GkxQR2Data;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, key =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[key]);
  const badge = (label, tone = '') => `<span class="q2-chip" data-tone="${tone}">${escape(label)}</span>`;
  const final = s => s.phase === 'passed' || s.phase === 'failed';
  const roundText = r => `第 ${r.round} 轮 · ${rounds[r.round-1]} · ${escape(r.version)}`;
  const available = s => s.issues.filter(issue => issue.introduced <= s.round &&
    (s.phase !== 'reviewing' || issue.introduced < s.round || Number(issue.rule.slice(1)) <= s.checked));
  const pending = s => available(s).filter(issue => !issue.resolved);

  function init(host, {report, sessionId, editor, entries = []}) {
    const actions = window.reportActions;
    const cycle = window.QualityCycle.connect(report, sessionId, editor.innerHTML);
    const goal = window.GkxWritingGoal.normalize(report.writingReview?.goal);
    const panel = host.closest('.conversation');
    const chosen = new Set();
    let tab = 'summary', filter = '', rule = '', lastStage, lastVersion;
    let editorVersion = actions.safeHTML(report.html);
    let edited = false;
    const editorChanged = () => {
      edited = editor.innerHTML !== editorVersion;
      const warning = host.querySelector('.qa-changed');
      if (warning) warning.hidden = !edited;
    };
    editor.addEventListener('input', editorChanged);

    function summary(s) {
      const issues = available(s), open = pending(s).length;
      const checked = s.phase === 'reviewing' ? s.checked : 6;
      const current = (s.round - 1) * 2 + Number(s.phase === 'rewriting');
      const results = s.history.at(-1);
      const timeline = steps.map((label, i) => {
        const done = i < current || (i === current && s.phase !== 'reviewing' && s.phase !== 'rewriting') || (i === 5 && final(s));
        const state = done ? 'done' : i === current ? 'active' : final(s) ? 'skip' : 'waiting';
        return `<li data-state="${state}" ${state === 'active' ? 'aria-current="step"' : ''}><i>${done ? '✓' : i+1}</i>${label}${state==='skip' ? '<small>未触发</small>' : ''}</li>`;
      }).join('');
      const values = [s.history.length, issues.length, issues.length - open, open];
      const stats = ['审查轮次', '发现问题', '已解决', final(s) ? '遗留项' : '未解决'].map((name,i) =>
        `<div class="qa-metric"><dt>${name}</dt><dd>${values[i]}</dd></div>`).join('');
      const note = s.phase === 'decision' ? '请选择本轮要采纳的修改意见。' :
        s.phase === 'rewriting' ? '写作智能体正在修订稿件，保存新版本后自动复查。' :
        s.phase === 'reviewing' ? (results ? '上一轮 ' + escape(results.version) + ' · ' + escape(results.verdict) : '正在核对稿件及引用材料。') :
        open ? '仍有 ' + open + ' 项未解决，详见遗留项附件。' : '六项规则已审完，无遗留项。';
      const list = rules.map(([id,name],i) => {
        const count = pending(s).filter(item => item.rule === id).length;
        const text = i < checked ? (count ? count+' 项待处理' : '已审完，没有问题') : i === checked ? '审查中' : '待审查';
        const tone = i < checked ? (count ? 'warn' : 'ok') : i === checked ? 'active' : '';
        return `<details class="qa-rule" data-rule="${id}"><summary><span><small>${id}</small>${name}</span>${badge(text,tone)}</summary>
          <p class="q2-muted">${escape(goal.criteria[id])}</p></details>`;
      }).join('');
      const link = s.phase === 'decision' ? '选择修改意见' : open ? '查看未解决问题' : '查看修改前后对照';
      return `<section class="qa-card qa-overview">
        <div class="qa-section-line"><h3>${final(s) ? '质量审查结论' : '质量审查进度'}</h3>${badge(status[s.phase], s.phase==='passed'?'ok':s.phase==='decision'||s.phase==='failed'?'warn':'active')}</div>
        <div class="q2-muted">${roundText(s)}</div><ol class="qa-timeline">${timeline}</ol>
        <dl class="qa-metrics">${stats}</dl><p class="qa-decision-note">${note}</p>
        <div class="qa-links">${issues.length ? `<button class="qa-link" data-qa-open="${open?'open':'resolved'}">${link} ›</button>` : ''}
        ${final(s) ? '<button class="qa-link" data-qa-delivery>查看交付文件 ›</button>' : ''}</div></section>
        <section class="qa-card qa-rules"><div class="qa-section-line"><h3>六项审查规则</h3><strong>${checked}/6 · ${Math.round(checked*100/6)}%</strong></div>
        <progress max="6" value="${checked}" aria-label="本轮审查进度"></progress>${list}</section>`;
    }

    function issueList(s) {
      const decision = s.phase === 'decision';
      const issues = available(s).filter(item => (!rule || item.rule === rule) &&
        (!filter || item.resolved === (filter === 'resolved')));
      const options = values => values.map(([key,name]) => `<option value="${key}">${name}</option>`).join('');
      const cards = issues.map(item => {
        const {id, resolved} = item;
        const state = resolved ? '已解决' : decision ? '待确认' : final(s) ? '遗留项' : s.phase === 'rewriting' ? '修改中' : item.awaitingReview ? '待复查' : '未解决';
        const info = [['判定依据',item.evidence], ['影响',item.impact], ['修改建议',item.suggestion]]
          .filter(([,v])=>v).map(([key,v])=>`<dt>${key}</dt><dd>${escape(v)}</dd>`).join('');
        return `<details class="qa-card qa-issue" data-qa-issue="${escape(id)}">
          <summary class="qa-issue-title"><span><small>${escape([id,item.rule,item.kind].filter(Boolean).join(' · '))}</small>${escape(item.title)}</span>${badge(state,resolved?'ok':'warn')}</summary>
          <div class="qa-quote"><div class="qa-section-line"><b>${resolved?'修改前':'原句'}</b><button class="qa-link" data-qa-locate="${escape(id)}">定位原句</button></div>
            <small>${escape(item.location)}</small><p>${escape(item.quote)}</p></div>
          ${resolved && item.after ? `<div class="qa-quote qa-after"><div class="qa-section-line"><b>修改后 · 第 ${item.resolvedRound} 轮复查</b><button class="qa-link" data-qa-after="${escape(id)}">定位修订处</button></div><p>${escape(item.after)}</p></div>` : ''}
          <dl class="qa-issue-details">${info}</dl>
          ${decision && !resolved ? `<label class="qa-adopt"><input type="checkbox" data-qa-select="${escape(id)}" ${chosen.has(id)?'checked':''}>采纳此项修改</label>` : ''}
        </details>`;
      }).join('');
      return `${decision ? `<section class="qa-card qa-pending"><div class="qa-section-line"><b>待确认修改 · ${pending(s).length} 项</b><button class="qa-link" data-qa-all>${chosen.size===pending(s).length?'取消全选':'全选'}</button></div>
        <button class="q2-btn qa-primary" data-qa-approve ${chosen.size?'':'disabled'}>确认修改并复查（${chosen.size}）</button></section>`:''}
        <div class="qa-filters">
          <select class="qa-select" id="qa-status-filter" aria-label="问题状态">${options([['','全部状态'],['open',decision?'待确认':'未解决'],['resolved','已解决']])}</select>
          <select class="qa-select" id="qa-rule-filter" aria-label="审查规则">${options([['','全部规则'],...rules])}</select>
        </div>${cards || '<p class="qa-card q2-muted">暂无符合条件的问题。</p>'}`;
    }

    function history(s) {
      const names = ids => ids.map(id => {
        const item = s.issues.find(issue => issue.id === id);
        return `<p>${escape(id)}　${escape(item?.title)}</p>`;
      }).join('');
      return s.history.map(r => `<section class="qa-card qa-record">
        <div class="qa-section-line"><h3>${roundText(r)}</h3>${badge(r.verdict, r.verdict==='通过'?'ok':'warn')}</div>
        <p class="q2-muted">新增 ${r.added.length} 项　已解决 ${r.resolved.length} 项　未解决 ${r.open.length} 项</p>
        ${[['新增',r.added],['本轮解决',r.resolved],['仍未解决',r.open.filter(id=>!r.added.includes(id))]].map(([name,ids])=>
          ids.length ? `<div class="qa-round-block"><b>${name}</b>${names(ids)}</div>`:'').join('')}
        <button class="q2-btn" data-qa-view="${r.round}">查看对应稿件</button></section>`).join('') ||
        '<p class="qa-card q2-muted">初审完成后可查看本轮记录。</p>';
    }

    function preview(r, quote) {
      const dialog = document.createElement('dialog');
      dialog.className = 'qa-preview';
      dialog.innerHTML = `<header><b>${roundText(r)}</b><button aria-label="关闭稿件">关闭</button></header><article class="report-text">${actions.safeHTML(r.html)}</article>`;
      const body = dialog.querySelector('article');
      body.querySelectorAll('a,button').forEach(el => el.replaceWith(...el.childNodes));
      dialog.querySelector('header button').onclick = () => dialog.close();
      dialog.onclose = () => {window.CSS?.highlights?.delete('qa-quote'); dialog.remove();};
      document.body.append(dialog);
      dialog.showModal();
      if (!quote) return;
      const start = body.textContent.indexOf(quote);
      if (start < 0) { actions.notify('稿件位置已变化，请对照问题清单中的原句。'); return; }
      const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
      const range = new Range();
      let offset = 0;
      while (walker.nextNode()) {
        const node = walker.currentNode, end = offset + node.length;
        if (offset <= start && start < end) range.setStart(node, start-offset);
        if (end >= start + quote.length) {range.setEnd(node,start+quote.length-offset); break;}
        offset = end;
      }
      if (window.CSS?.highlights && window.Highlight) CSS.highlights.set('qa-quote', new Highlight(range));
      body.scrollTop += range.getBoundingClientRect().top - body.getBoundingClientRect().top - 70;
    }

    function locate(s,id,after) {
      const item = s.issues.find(i=>i.id===id);
      const quote = after ? item.after : item.quote;
      if (quote && editor.textContent.includes(quote)) {
        document.dispatchEvent(new CustomEvent('gkx-trace-locate', {detail:{quote}}));
        return;
      }
      const source = s.history.find(r => r.round === (after ? item.resolvedRound : item.introduced));
      if (quote && source) preview(source, quote);
      else actions.notify('当前位置已变化，请对照清单中的原句。');
    }

    const fileNames = s => ({
      report:s.phase === 'passed'?'成稿':'成稿（质审未通过）',
      conclusion:'质量审查结论', leftovers:'遗留项附件'
    });
    function delivery(s) {
      if (!final(s)) return '<p class="qa-card q2-muted">审查结束后可下载成稿和质量审查结论。</p>';
      return `<section class="qa-card qa-delivery"><div class="qa-section-line"><h3>交付文件 · ${escape(s.version)}</h3>${badge(status[s.phase],s.phase==='passed'?'ok':'warn')}</div>
        <p class="q2-muted qa-report-title">${escape(report.title)}</p>
        ${Object.entries(fileNames(s)).filter(([key]) => key!=='leftovers'|| pending(s).length).map(([key,name])=>
          `<div class="qa-file"><i>W</i><div class="qa-file-name"><b>${name}</b><small>Word · ${escape(s.version)}</small></div>
          <button class="q2-btn qa-download ${key==='report'?'qa-primary':''}" aria-label="下载${name}" data-qa-download="${key}">下载</button></div>`).join('')}
        ${pending(s).length ? '' : '<p class="qa-no-leftovers">无遗留项</p>'}</section>`;
    }

    async function download(s,key) {
      const name = fileNames(s)[key], open = pending(s), issues = available(s);
      const title = report.title + ' · ' + s.version + ' · ' + name;
      const doc = document.createElement('div');
      if (key === 'report') {
        doc.innerHTML = actions.safeHTML(s.html);
        if (!doc.querySelector('h1')) doc.insertAdjacentHTML('afterbegin',`<h1>${escape(report.title)}</h1>`);
        const heading = doc.querySelector('h1');
        if (s.phase==='failed') heading.append('（质审未通过）');
        heading.insertAdjacentHTML('afterend', `<p>${escape(s.version)} · ${status[s.phase]}</p>`);
        const list = entries.map(e=>typeof e==='string'?e:e?.title||e?.name).filter(Boolean);
        if (list.length && ![...doc.querySelectorAll('h2,h3')].some(el=>/参考文献|引用材料/.test(el.textContent))) {
          doc.insertAdjacentHTML('beforeend',`<h2>引用材料</h2><ol>${list.map(v=>`<li>${escape(v)}</li>`).join('')}</ol>`);
        }
      } else {
        doc.innerHTML = `<h1>${name}</h1><p>${escape(report.title)} · ${escape(s.version)}</p>
          <p>${status[s.phase]} · 审查 ${s.history.length} 轮 · 发现 ${issues.length} 项 · 已解决 ${issues.length-open.length} 项 · 遗留 ${open.length} 项</p>`;
        if (key==='conclusion') {
          doc.insertAdjacentHTML('beforeend', rules.map(([id,label])=>`<p>${id}　${label}　${open.some(i=>i.rule===id)?'未通过':'通过'}</p>`).join('') +
            s.history.map(r=>`<p>${roundText(r)}　${escape(r.verdict)}</p>`).join('') + (open.length?'':'<p>无遗留项</p>'));
        } else {
          for (const item of open) doc.insertAdjacentHTML('beforeend', `<h2>${escape(item.id)}　${escape(item.title)}</h2>` +
            [item.location,item.quote,item.evidence,item.impact,item.suggestion].map(v=>`<p>${escape(v)}</p>`).join(''));
        }
      }
      await actions.downloadQualitySnapshot(doc.innerHTML,title);
    }

    function draw(s) {
      const stage = s.round + ':' + s.phase;
      if (lastStage !== stage) {
        chosen.clear();
        if (lastStage && tab==='issues' && s.phase==='rewriting' && !s.auto) tab='summary';
        lastStage = stage;
        const phase = ({rewriting:'revising',passed:'delivered',failed:'blocked'})[s.phase] || s.phase;
        document.dispatchEvent(new CustomEvent('gkx-quality-phase-change',{detail:{phase,round:s.round}}));
      }
      if (lastVersion !== s.html) {
        const clean = actions.safeHTML(s.html);
        const untouched = editor.innerHTML === editorVersion || s.history.some(r => actions.safeHTML(r.html)===editor.innerHTML);
        editorVersion = clean;
        lastVersion = s.html;
        if (untouched && editor.innerHTML !== clean) {
          editor.innerHTML = clean;
          editor.dispatchEvent(new Event('input',{bubbles:true}));
        }
        editorChanged();
      }
      const opened = [...host.querySelectorAll('.qa-rule[open]')].map(el=>el.dataset.rule);
      host.innerHTML = `<div class="qr2" data-phase="${s.phase}">
        <nav class="qr2-nav" aria-label="质审面板">${Object.entries(tabs).map(([key,label])=>
          `<button type="button" class="q2-tab" data-qa-tab="${key}" aria-pressed="${tab===key}">${label}</button>`).join('')}</nav>
        <div class="qa-mode q2-muted"><span>${s.auto?'已托管 · 按授权自动修改':'由作者确认修改'}</span><span>${escape(s.version)}</span></div>
        <p class="qa-changed" ${edited?'':'hidden'}>正文已编辑，审查结果和文件对应送审版本。</p>
        <div class="qa-stack">${({summary,issues:issueList,history,delivery})[tab](s)}</div></div>`;
      host.querySelectorAll('.qa-rule').forEach(el=>{el.open=opened.includes(el.dataset.rule);});
      if (tab==='issues') {
        host.querySelector('#qa-status-filter').value=filter;
        host.querySelector('#qa-rule-filter').value=rule;
        if (host.querySelector('.qa-issue')) host.querySelector('.qa-issue').open=true;
      }
    }
    host.addEventListener('change',e=>{
      const input = e.target;
      if (input.dataset.qaSelect) {
        if (input.checked) chosen.add(input.dataset.qaSelect); else chosen.delete(input.dataset.qaSelect);
        const approve = host.querySelector('[data-qa-approve]');
        approve.disabled = !chosen.size;
        approve.textContent = '确认修改并复查（'+chosen.size+'）';
        host.querySelector('[data-qa-all]').textContent=chosen.size===pending(cycle.get()).length?'取消全选':'全选';
        return;
      }
      if (input.id==='qa-status-filter') filter=input.value;
      if (input.id==='qa-rule-filter') rule=input.value;
      draw(cycle.get());
    });
    host.addEventListener('click',async e=>{
      const button=e.target.closest('button');
      if (!button) return;
      const d=button.dataset, s=cycle.get();
      if (d.qaTab || d.qaOpen || 'qaDelivery' in d) {
        if (tab === 'issues') window.CSS?.highlights?.delete('judgement-source');
        tab=d.qaTab||('qaDelivery' in d?'delivery':'issues'); filter=d.qaOpen||''; rule='';
        draw(s);
        panel.scrollTop=0;
      } else if ('qaAll' in d) {
        const list=pending(s);
        if (chosen.size===list.length) chosen.clear(); else list.forEach(item=>chosen.add(item.id));
        draw(s);
      } else if ('qaApprove' in d && s.phase==='decision' && chosen.size) {
        cycle.approve([...chosen]);
      } else if (d.qaView) {
        preview(s.history.find(r=>r.round===Number(d.qaView)));
      } else if (d.qaLocate || d.qaAfter) {
        locate(s,d.qaLocate||d.qaAfter,!!d.qaAfter);
      } else if (d.qaDownload && final(s)) {
        button.disabled=true;
        try {await download(s,d.qaDownload);} finally {button.disabled=false;}
      }
    });
    const unsubscribe=cycle.subscribe(draw);
    window.addEventListener('pagehide',e=>{if (!e.persisted) unsubscribe();},{once:true});
  }
  window.GkxQualityReview = {init};
})();
