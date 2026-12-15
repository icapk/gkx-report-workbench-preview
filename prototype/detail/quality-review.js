(() => {
  'use strict';
  const {rules, rounds, tabs, status} = window.GkxQR2Data;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, key =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[key]);
  const badge = (label, tone = '') => `<span class="q2-chip" data-tone="${tone}">${escape(label)}</span>`;
  const deliveryTitle=s=>s.phase==='failed'?'当前稿与附件':tabs.delivery;
  const final = s => s.phase === 'passed' || s.phase === 'failed';
  const roundText = r => `第 ${r.round} 轮 · ${rounds[r.round-1]} · ${escape(r.version)}`;
  const available = s => s.issues.filter(issue => issue.introduced <= s.round &&
    (s.task > 1 || s.phase !== 'reviewing' || issue.introduced < s.round || Number(issue.rule.slice(1)) <= s.checked));
  const pending = s => available(s).filter(issue => !issue.resolved);

  const locations = item => item.locations?.join('、') || item.location;
  const issueInfo = (item, delivered) => delivered && !item.resolved ? [
    ['未解决原因',item.reason || item.evidence], ['已做处理',item.handling], ['影响',item.impact],
    ['建议补充',item.needed || item.suggestion], ['关联位置',locations(item)]
  ] : [['判定依据',item.evidence], ['影响',item.impact], ['修改建议',item.suggestion]];

  function init(host, {report, sessionId, editor, entries = [], readDraft}) {
    const actions = window.reportActions;
    const cycle = window.QualityCycle.connect(report, sessionId, editor.innerHTML);
    const panel = host.closest('.conversation');
    // Never let an older tab replace a more recent draft during automatic revision.
    function draftMatchesEditor() {
      try {
        const draft=readDraft();
        return draft===null || actions.safeHTML(draft)===actions.safeHTML(editor.innerHTML);
      } catch {return false;}
    }
    let submittedHTML;
    const showOpen=window.parent.QualityNetwork?.takePending?.(sessionId) && cycle.get().phase==='failed';
    let tab=showOpen?'issues':'summary', filter=showOpen?'open':'', rule='', lastStage, lastVersion;
    let editorVersion = actions.safeHTML(report.html);
    let edited = false;
    const editorChanged = () => {
      window.CSS?.highlights?.delete('qa-locate');
      edited = editor.innerHTML !== editorVersion;
      const warning = host.querySelector('.qa-changed');
      if (warning) warning.hidden = !edited;
    };
    editor.addEventListener('input', editorChanged);

    function summary(s) {
      const issues = available(s), open = pending(s).length;
      const checked = ['reviewing','continuing'].includes(s.phase) ? s.checked : 6;
      const results = s.history.at(-1);
      const timeline = window.QualityCycle.stages(s).map(({key,title,state,status},i)=>
        `<li data-stage="${key}" data-state="${state}" ${state==='active'?'aria-current="step"':''}><i>${state==='done'?'✓':i+1}</i>${title}<small>${escape(status)}</small></li>`
      ).join('');
      if(s.phase==='continuing')return `<section class="qa-card qa-continuing" role="status">
        <div class="qa-section-line"><h3>正在续写初稿</h3>${badge('续写中','active')}</div>
        <ol class="qa-timeline">${timeline}</ol>
        <p>正在根据补充材料修改关联内容，保存后自动送审。</p>
        <p class="q2-muted">可在逐轮记录中查看原稿和审查结论。</p></section>`;
      const values = [s.history.length, issues.length, issues.length - open, open];
      const stats = ['审查轮次', '发现问题', '已解决', final(s) ? '遗留项' : '未解决'].map((name,i) =>
        `<div class="qa-metric"><dt>${name}</dt><dd>${values[i]}</dd></div>`).join('');
      const note = s.phase === 'rewriting' ? '质量审查未通过，已退回修改初稿。保存新版本后自动送审。' :
        s.phase === 'reviewing' ? (results ? '上一轮 ' + escape(results.version) + ' · ' + escape(results.verdict) : '正在核对稿件及引用材料。') :
        open ? '仍有 ' + open + ' 项未解决，详见遗留项附件。' : '六项规则已审完，无遗留项。';
      const list = rules.map(([id,name],i) => {
        const active=pending(s).filter(item => item.rule === id);
        const count=active.length;
        const text = i < checked ? (count ? count+(active.every(item=>item.awaitingReview)?' 项待复查':' 项未解决') : '已审完，没有问题') : i === checked ? '审查中' : '待审查';
        const tone = i < checked ? (count ? 'warn' : 'ok') : i === checked ? 'active' : '';
        return `<details class="qa-rule" data-rule="${id}"><summary><span><small>${id}</small>${name}</span>${badge(text,tone)}</summary>
          <p class="q2-muted">${escape(rules[i][2])}</p></details>`;
      }).join('');
      const link = open ? '查看未解决问题' : '查看修改前后对照';
      return `<section class="qa-card qa-overview">
        <div class="qa-section-line"><h3>${final(s) ? '质量审查结论' : '质量审查进度'}</h3>${badge(status[s.phase], s.phase==='passed'?'ok':s.phase==='failed'?'warn':'active')}</div>
        <div class="q2-muted">${roundText(s)}</div><ol class="qa-timeline">${timeline}</ol>
        <dl class="qa-metrics">${stats}</dl><p class="qa-round-note">${note}</p>
        <div class="qa-links">${issues.length ? `<button class="qa-link" data-qa-open="${open?'open':'resolved'}">${link} ›</button>` : ''}
        ${final(s) ? '<button class="qa-link" data-qa-delivery>查看'+deliveryTitle(s)+' ›</button>' : ''}</div>
        ${s.phase==='failed' ? '<button class="q2-btn qa-primary qa-resume" data-qa-continue>补充材料并续写</button>' : ''}</section>
        <section class="qa-card qa-rules"><div class="qa-section-line"><h3>六项审查规则</h3><strong>${checked}/6 · ${Math.round(checked*100/6)}%</strong></div>
        <progress max="6" value="${checked}" aria-label="本轮审查进度"></progress>${list}</section>`;
    }

    function issueList(s) {
      const delivered = s.phase === 'failed';
      const issues = available(s).filter(item => (!rule || item.rule === rule) &&
        (!filter || item.resolved === (filter === 'resolved')));
      const options = values => values.map(([key,name]) => `<option value="${key}">${name}</option>`).join('');
      if (delivered) issues.sort((a,b)=>Number(a.resolved)-Number(b.resolved));
      const cards = issues.map(item => {
        const {id, resolved} = item;
        const state = resolved ? '已解决' : final(s) ? '未解决' : item.awaitingReview ? '待复查' :
          item.fixable ? (s.phase==='rewriting' ? '修改中' : '待修改') : '未解决';
        const info = issueInfo(item,delivered)
          .filter(([,v])=>v).map(([key,v])=>`<dt>${key}</dt><dd>${escape(v)}</dd>`).join('');
        return `<details class="qa-card qa-issue" data-qa-issue="${escape(id)}">
          <summary class="qa-issue-title"><span><small>${escape([id,item.rule,item.kind].filter(Boolean).join(' · '))}</small>${escape(item.title)}</span>${badge(state,resolved?'ok':'warn')}</summary>
          <div class="qa-quote"><div class="qa-section-line"><b>${resolved?'修改前':'原句'}</b><button class="qa-link" data-qa-locate="${escape(id)}">定位原句</button></div>
            <small>${escape(item.location)}</small><p>${escape(item.quote)}</p></div>
          ${resolved && item.after ? `<div class="qa-quote qa-after"><div class="qa-section-line"><b>修改后 · 第 ${item.resolvedRound} 轮审查</b><button class="qa-link" data-qa-after="${escape(id)}">定位修订处</button></div><p>${escape(item.after)}</p></div>` : ''}
          <dl class="qa-issue-details">${info}</dl>
          ${delivered && !resolved ? `<button class="q2-btn qa-primary" data-qa-supplement="${escape(id)}">补充材料并续写</button>` : ''}
        </details>`;
      }).join('');
      return `        <div class="qa-filters">
          <select class="qa-select" id="qa-status-filter" aria-label="问题状态">${options([['','全部状态'],['open','未解决'],['resolved','已解决']])}</select>
          <select class="qa-select" id="qa-rule-filter" aria-label="审查规则">${options([['','全部规则'],...rules])}</select>
        </div>${cards || '<p class="qa-card q2-muted">暂无符合条件的问题。</p>'}`;
    }

    function history(s) {
      const tasks = [s,...(s.previous||[]).slice().reverse()];
      return tasks.map(task => `<section class="qa-task-record" data-task="${task.task || 1}">
        <div class="qa-section-line"><h3>${task.task>1 ? '第 '+(task.task-1)+' 次续写' : '首次写作'}</h3>
          <span class="q2-muted">${task===s?'当前任务':'历史任务'} · ${escape(task.version)}</span></div>
        ${task.materials?.length ? `<p class="q2-muted">补充材料　${escape(task.materials.join('、'))}</p>`:''}
        ${task.note ? `<p class="q2-muted">补充说明　${escape(task.note)}</p>`:''}
        ${roundsFor(task)}</section>`).join('');
    }

    function roundsFor(s) {
      const names = ids => ids.map(id => {
        const item = s.issues.find(issue => issue.id === id);
        return `<p>${escape(id)}　${escape(item?.title)}</p>`;
      }).join('');
      return s.history.map(r => `<section class="qa-card qa-record">
        <div class="qa-section-line"><h3>${roundText(r)}</h3>${badge(r.verdict, r.verdict==='通过'?'ok':'warn')}</div>
        <p class="q2-muted">${r.carried?.length?'沿用 '+r.carried.length:'新增 '+r.added.length} 项　已解决 ${r.resolved.length} 项　未解决 ${r.open.length} 项</p>
        ${[['新增',r.added],['本轮解决',r.resolved],['仍未解决',r.open.filter(id=>!r.added.includes(id))]].map(([name,ids])=>
          ids.length ? `<div class="qa-round-block"><b>${name}</b>${names(ids)}</div>`:'').join('')}
        <button class="q2-btn" data-qa-view="${r.round}" data-qa-task="${s.task || 1}">查看对应稿件</button></section>`).join('') ||
        '<p class="qa-card q2-muted">初审完成后可查看本轮记录。</p>';
    }

    function preview(r, quote, item) {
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
      if (!highlight(body,body,item,quote,'qa-quote')) {
        const note=document.createElement('p');
        note.textContent='原文位置已变化，请对照原句「'+quote+'」';
        body.prepend(note);
      }
    }

    // A repeated sentence can belong to several sections. Match the recorded
    // block first, then look within its section before using a unique match.
    function highlight(root, scroller, item, quote, key) {
      if (!quote) return false;
      const blocks=[...root.querySelectorAll('h1,h2,h3,h4,p')];
      let target=blocks[item.index];
      if (target?.textContent.trim()!==quote) {
        let section='';
        target=blocks.find(el=>{
          if (/^H[1-4]$/.test(el.tagName)) section=el.textContent.trim();
          return section===item.location && el.textContent.includes(quote);
        });
      }
      if (!target) {
        const text=root.textContent;
        if (!text.includes(quote) || text.indexOf(quote)!==text.lastIndexOf(quote)) return false;
        target=root;
      }
      const start=target.textContent.indexOf(quote);
      const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);
      const range=new Range();
      let offset=0;
      while (walker.nextNode()) {
        const node=walker.currentNode,end=offset+node.length;
        if (offset<=start && start<end) range.setStart(node,start-offset);
        if (end>=start+quote.length) {range.setEnd(node,start+quote.length-offset);break;}
        offset=end;
      }
      if (window.CSS?.highlights && window.Highlight) CSS.highlights.set(key,new Highlight(range));
      else {const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}
      const top=scroller.scrollTop+range.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
      scroller.scrollTo({top:Math.max(0,top-75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
      return true;
    }

    function locate(s,id,after) {
      const item=s.issues.find(i=>i.id===id);
      if (!item) return;
      const quote=after ? item.after : item.quote;
      if (highlight(editor,document.getElementById('reader'),item,quote,'qa-locate')) return;
      const targetRound=after ? item.resolvedRound : item.introduced;
      const source=[s,...(s.previous||[]).slice().reverse()].flatMap(task=>task.history)
        .find(r=>r.round===targetRound && r.html.includes(quote)) || s.history.find(r=>r.round===targetRound);
      if (quote && source) preview(source,quote,item);
      else actions.notify('当前位置已变化，请对照清单中的原句。');
    }

    const fileNames = s => ({
      report:s.phase === 'passed'?'成稿':'当前稿（质审未通过）',
      conclusion:'质量审查结论', leftovers:'遗留项附件'
    });
    function delivery(s) {
      if (!final(s)) return '<p class="qa-card q2-muted">审查通过后可下载成稿和质量审查结论。</p>';
      return `<section class="qa-card qa-delivery"><div class="qa-section-line"><h3>${deliveryTitle(s)} · ${escape(s.version)}</h3>${badge(status[s.phase],s.phase==='passed'?'ok':'warn')}</div>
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
        if (s.phase==='failed' && !heading.textContent.includes('质审未通过')) heading.append('（质审未通过）');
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
            [['规则',item.rule],['原句',item.quote],['判定依据',item.evidence],...issueInfo(item,true)]
              .filter(([,v])=>v).map(([k,v])=>`<p>${k}　${escape(v)}</p>`).join(''));
        }
      }
      await actions.downloadQualitySnapshot(doc.innerHTML,title);
    }

    function draw(s) {
      const stage = s.task + ':' + s.round + ':' + s.phase;
      if (lastStage !== stage) {
        if (s.phase==='continuing') {
          submittedHTML=actions.safeHTML(s.html);
          tab='summary';filter=rule='';panel.scrollTop=0;
          window.CSS?.highlights?.delete('qa-locate');
        }
        lastStage = stage;
      }
      if (s.phase!=='continuing' && (lastVersion !== s.html || submittedHTML!==undefined)) {
        const clean = actions.safeHTML(s.html);
        const captured = submittedHTML ?? s.base;
        const untouched = editor.innerHTML===editorVersion || (captured && actions.safeHTML(editor.innerHTML)===actions.safeHTML(captured)) ||
          (!lastVersion && [s,...(s.previous||[])].some(task=>task.history.some(r=>actions.safeHTML(r.html)===editor.innerHTML)));
        submittedHTML=undefined;
        editorVersion = clean;
        lastVersion = s.html;
        if (untouched && editor.innerHTML !== clean && draftMatchesEditor()) {
          editor.innerHTML = clean;
          editor.dispatchEvent(new Event('input',{bubbles:true}));
        }
        editorChanged();
      }
      const opened = [...host.querySelectorAll('.qa-rule[open]')].map(el=>el.dataset.rule);
      host.innerHTML = `<div class="qr2" data-phase="${s.phase}">
        <nav class="qr2-nav" aria-label="质审面板">${Object.entries(tabs).map(([key,label])=>
          `<button type="button" class="q2-tab" data-qa-tab="${key}" aria-pressed="${tab===key}">${key==='delivery'?deliveryTitle(s):label}</button>`).join('')}</nav>
        <div class="qa-mode q2-muted"><span>${s.task>1?'第 '+(s.task-1)+' 次续写':'首次写作'} · ${status[s.phase]}</span><span>${escape(s.version)}</span></div>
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
      if (input.id==='qa-status-filter') filter=input.value;
      if (input.id==='qa-rule-filter') rule=input.value;
      draw(cycle.get());
    });
    host.addEventListener('click',async e=>{
      const button=e.target.closest('button');
      if (!button) return;
      const d=button.dataset, s=cycle.get();
      if (d.qaTab || d.qaOpen || 'qaDelivery' in d) {
        if (tab === 'issues') window.CSS?.highlights?.delete('qa-locate');
        tab=d.qaTab||('qaDelivery' in d?'delivery':'issues'); filter=d.qaOpen||''; rule='';
        draw(s);
        panel.scrollTop=0;
      } else if (('qaContinue' in d || d.qaSupplement) && s.phase==='failed') {
        const issues=pending(s);
        window.GkxQualitySupplement.open({
          issues, initial:d.qaSupplement || issues[0]?.id, version:s.version, escape,
          submit(payload) {
            if (!draftMatchesEditor()) throw Error('稿件已在其他页面更新。请重新打开报告后续写。');
            const html=actions.safeHTML(editor.innerHTML);
            submittedHTML=html;
            try {cycle.continueWriting({...payload,html});}
            catch(error) {submittedHTML=undefined;throw error;}
          }
        });
      } else if (d.qaView) {
        const task=[s,...(s.previous||[])].find(item=>(item.task||1)===Number(d.qaTask));
        const row=task?.history.find(r=>r.round===Number(d.qaView));
        if (row) preview(row);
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
