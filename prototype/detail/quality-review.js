(() => {
  'use strict';
  const {rules, rounds, tabs, status} = window.GkxQR2Data;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, key =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[key]);
  const badge = (label, tone = '') => `<span class="q2-chip" data-tone="${tone}">${escape(label)}</span>`;
  const final = window.QualityCycle.delivered;
  const taskName = s => s.task>1?'第 '+(s.task-1)+' 次续写':'首次写作';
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
    let submittedHTML, deliveryVersion;
    const showOpen=window.parent.QualityNetwork?.takePending?.(sessionId) && cycle.get().phase==='failed';
    let tab=showOpen?'issues':'summary', filter=showOpen?'open':'', rule='', lastStage, lastVersion;
    let editorVersion = actions.safeHTML(report.html);
    let edited = false;
    const editorChanged = () => {
      window.CSS?.highlights?.delete('qa-locate');
      edited = editor.innerHTML !== editorVersion;
      // The toolbar exports the editor, while the review menu exports the delivered snapshot.
      if (deliveryVersion) editor.dataset.exportLabel=edited?'编辑稿（未重新审查）':deliveryVersion;
      else delete editor.dataset.exportLabel;
      const warning = host.querySelector('.qa-changed');
      if (warning) warning.hidden = !edited;
    };
    editor.addEventListener('input', editorChanged);

    function summary(s) {
      const issues = available(s), open = pending(s).length;
      const checked = ['reviewing','continuing'].includes(s.phase) ? s.checked : 6;
      const results = s.history.at(-1);
      const timeline = window.QualityCycle.stages(s).map(({key,title,state,status},i)=>
        `<li data-stage="${key}" data-state="${state}" ${state==='active'?'aria-current="step"':''}><i>${state==='done'?'✓':state==='blocked'?'!':i+1}</i>${title}<small>${escape(status)}</small></li>`
      ).join('');
      if(s.phase==='incomplete')return `<section class="qa-card qa-overview" role="status">
        <div class="qa-section-line"><h3>审查未完成</h3><span class="q2-muted">${roundText(s)}</span></div>
        <ol class="qa-timeline">${timeline}</ol><p>${escape(s.reason)}</p>
        <button class="q2-btn qa-resume" data-qa-retry>重试本轮</button></section>`;
      if(s.phase==='continuing')return `<section class="qa-card qa-continuing" role="status">
        <div class="qa-section-line"><h3>正在续写初稿</h3>${badge('续写中','active')}</div>
        <ol class="qa-timeline">${timeline}</ol>
        <p>正在根据补充材料修改关联内容，保存后自动送审。</p>
        <p class="q2-muted">可在逐轮记录中查看审查结论、下载原稿及附件。</p></section>`;
      const values = [s.history.length, issues.length, issues.length - open, open];
      const stats = ['审查轮次', '发现问题', '已解决', final(s) ? '遗留项' : '未解决'].map((name,i) =>
        `<div class="qa-metric"><dt>${name}</dt><dd>${values[i]}</dd></div>`).join('');
      const note = s.phase === 'rewriting' ? '质量审查未通过，已退回修改初稿。保存新版本后自动送审。' :
        s.phase === 'reviewing' ? (results ? '上一轮 ' + escape(results.version) + ' · ' + escape(results.verdict) : '正在核对稿件及引用材料。') :
        open ? (s.round===3?'已完成三轮审查，':'自动修改已结束，') + '仍有 ' + open + ' 项未解决。' : '六项规则已审完，无遗留项。';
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
        <div class="qa-section-line"><h3>${final(s) ? '成稿已交付' : '质量审查进度'}</h3>${badge(status[s.phase], s.phase==='passed'?'ok':s.phase==='failed'?'warn':'active')}</div>
        <div class="q2-muted">${final(s) ? taskName(s)+' · ' : ''}${roundText(s)}</div><ol class="qa-timeline">${timeline}</ol>
        <dl class="qa-metrics">${stats}</dl><p class="qa-round-note">${note}</p>
        <div class="qa-links">${issues.length ? `<button class="qa-link" data-qa-open="${open?'open':'resolved'}">${link} ›</button>` : ''}
        ${final(s) ? downloads(s) : ''}</div>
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
          <div class="qa-quote"><div class="qa-section-line"><b>${resolved?'修改前':'原句'}</b>${!resolved && paragraphFor(editor,item,item.quote) ? `<button class="qa-link" data-qa-locate="${escape(id)}">定位原句</button>` : ''}</div>
            <small>${escape(item.location)}</small><p>${escape(item.quote)}</p></div>
          ${resolved && item.after ? `<div class="qa-quote qa-after"><div class="qa-section-line"><b>修改后 · 第 ${item.resolvedRound} 轮审查</b>${paragraphFor(editor,item,item.after) ? `<button class="qa-link" data-qa-after="${escape(id)}">定位修订处</button>` : ''}</div><p>${escape(item.after)}</p></div>` : ''}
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
      const count=tasks.reduce((n,t)=>n+t.history.length,0);
      const archive=count ? `<div class="qa-archive-bar">
        <div><b>共 ${count} 轮审查</b><div class="q2-muted">按任务和轮次打包为 ZIP</div></div>
        <button type="button" class="q2-btn" data-qa-archive title="打包为 ZIP">${downloadIcon}下载全部原稿及附件</button>
      </div>` : '';
      return archive + tasks.map(task => `<section class="qa-task-record" data-task="${task.task || 1}">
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
        <div class="qa-round-actions" data-qa-task="${s.task || 1}">
          <button type="button" class="qa-link" data-qa-round="${r.round}" title="下载 ${escape(r.version)} 原稿（Word）">${downloadIcon}下载稿件</button>
          <button type="button" class="qa-link" data-qa-bundle="${r.round}" title="本轮原稿、审查结论及相关附件（ZIP）">下载稿件及附件（ZIP）</button>
        </div></section>`).join('') ||
        '<p class="qa-card q2-muted">初审完成后可查看本轮记录。</p>';
    }

    // Identical text in a different section may survive a correction.
    function paragraphFor(root,item,quote) {
      const blocks=[...root.querySelectorAll('h1,h2,h3,h4,p')];
      let section='';
      const matches=blocks.filter(el=>{
        if (el.tagName!=='P') {section=el.textContent.trim();return false;}
        return section===item.location && el.textContent.includes(quote);
      });
      return matches.find(el=>el===blocks[item.index]) || (matches.length===1 ? matches[0] : null);
    }

    function locate(s,id,after) {
      const item = s.issues.find(i=>i.id===id);
      const quote = after ? item.after : item.quote;
      const paragraph=quote && paragraphFor(editor,item,quote);
      window.CSS?.highlights?.delete('qa-locate');
      if (!paragraph) {
        actions.notify('当前正文已变更，请对照问题清单中的原句和所属章节。');
        return;
      }
      const start=paragraph.textContent.indexOf(quote);
      const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);
      const range=new Range();
      let offset=0;
      while (walker.nextNode()) {
        const node=walker.currentNode,end=offset+node.length;
        if (offset<=start && start<end) range.setStart(node,start-offset);
        if (end>=start+quote.length) {range.setEnd(node,start+quote.length-offset);break;}
        offset=end;
      }
      if (window.CSS?.highlights && window.Highlight) CSS.highlights.set('qa-locate',new Highlight(range));
      else {const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}
      const scroller=document.getElementById('reader');
      const top=scroller.scrollTop+range.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
      scroller.scrollTo({top:Math.max(0,top-75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }

    const downloadIcon='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>';
    const fileNames = s => ({
      report:(s.original ? '第 '+s.round+' 轮原稿' : '成稿')+(s.phase==='failed'?'（质审未通过）':''),
      conclusion:'质量审查结论', leftovers:s.intermediate?'未解决问题清单':'遗留项附件'
    });
    function downloads(s) {
      const files = Object.entries(fileNames(s)).filter(([key])=>key!=='leftovers'||pending(s).length);
      return `<div class="qa-downloads">
        <button type="button" class="q2-btn" data-qa-files aria-controls="qa-files" aria-expanded="false">下载交付文件</button>
        <div class="qa-files" id="qa-files" role="group" aria-label="交付文件" hidden>
          <div class="q2-muted">Word 文档 · ${escape(s.version)}</div>
          ${files.map(([key,name])=>`<button type="button" data-qa-download="${key}" aria-label="下载${name}">${name}
            ${downloadIcon}</button>`).join('')}
          <button type="button" data-qa-archive>全部原稿及附件 <small>ZIP</small></button>
        </div></div>`;
    }

    function toggleFiles(open,restoreFocus=false) {
      const menu=host.querySelector('#qa-files');
      if (!menu || menu.hidden===!open) return;
      const trigger=host.querySelector('[data-qa-files]');
      trigger.setAttribute('aria-expanded',String(open));
      menu.hidden=!open;
      if (open) menu.scrollIntoView({block:'nearest'});
      if (restoreFocus) trigger.focus({preventScroll:true});
    }
    function closeOutside(event) {
      if (!event.target.closest('.qa-downloads')) toggleFiles(false);
    }
    document.addEventListener('pointerdown',closeOutside);
    document.addEventListener('focusin',closeOutside);
    host.addEventListener('keydown',event=>{
      if (event.key==='Escape' && host.querySelector('#qa-files:not([hidden])')) {
        event.stopPropagation();
        toggleFiles(false,true);
      }
    });

    function documentFor(s,key) {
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
      return {html:doc.innerHTML,title,name};
    }

    // Reconstruct the issues visible when this version was checked. Later fixes
    // and new evidence belong only to the rounds that actually received them.
    function snapshot(task,row) {
      const history=task.history.filter(r=>r.round<=row.round);
      const seen=new Set(history.flatMap(r=>[...r.open,...r.resolved]));
      const issues=task.issues.filter(i=>seen.has(i.id)).map(item=>{
        const resolved=!row.open.includes(item.id);
        return {...item,resolved,handling:!resolved && item.resolved?'本轮尚未解决。':item.handling};
      });
      return {task:task.task,html:row.html,version:row.version,round:row.round,history,issues,original:true,
        intermediate:!final(task)||row!==task.history.at(-1),phase:row.verdict==='通过'?'passed':'failed'};
    }

    async function archive(s,selectedTask,selectedRound) {
      const files=[];
      const tasks=selectedTask?[selectedTask]:[...(s.previous||[]),s];
      for (const task of tasks) {
        const rows=selectedRound?[selectedRound]:task.history;
        if (!rows.length) continue;
        const group=taskName(task);
        for (const row of rows) {
          const state=snapshot(task,row);
          const folder=group+'/第 '+row.round+' 轮 '+row.version;
          for (const key of row.open.length?['report','conclusion','leftovers']:['report','conclusion']) {
            const doc=documentFor(state,key);
            const blob=await actions.wordBlob(doc.html,doc.title,false);
            files.push({folder,name:row.version+' · '+doc.name+'.docx',blob});
          }
        }
        const materials=await window.GkxQualityMaterials.collect(report,task,entries);
        for (const material of materials) files.push({...material,folder:group+'/相关材料'});
      }
      if (!files.length) throw Error('尚无完成审查的稿件。');
      const scope=selectedRound?selectedRound.version+' · 本轮原稿及附件':'全部原稿及附件';
      await window.saveQualityArchive(files,report.title+' · '+scope);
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
      const exportLabel=final(s) ? s.version+' · '+fileNames(s).report : '';
      if (deliveryVersion!==exportLabel) {
        deliveryVersion=exportLabel;
        editorChanged();
      }
      const opened = [...host.querySelectorAll('.qa-rule[open]')].map(el=>el.dataset.rule);
      host.innerHTML = `<div class="qr2" data-phase="${s.phase}">
        <nav class="qr2-nav" aria-label="质审面板">${Object.entries(tabs).map(([key,label])=>
          `<button type="button" class="q2-tab" data-qa-tab="${key}" aria-pressed="${tab===key}">${label}</button>`).join('')}</nav>
        ${tab==='summary'&&final(s) ? '' : `<div class="qa-mode q2-muted"><span>${taskName(s)} · ${status[s.phase]}</span><span>${escape(s.version)}</span></div>`}
        <p class="qa-changed" ${edited?'':'hidden'}>正文已编辑，审查结果和文件对应送审版本。</p>
        <div class="qa-stack">${({summary,issues:issueList,history})[tab](s)}</div></div>`;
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
      if ('qaRetry' in d) {
        cycle.retry();
      } else if ('qaFiles' in d) {
        toggleFiles(button.getAttribute('aria-expanded')!=='true');
      } else if (d.qaTab || d.qaOpen) {
        if (tab === 'issues') window.CSS?.highlights?.delete('qa-locate');
        tab=d.qaTab||'issues'; filter=d.qaOpen||''; rule='';
        draw(s);
        panel.scrollTop=0;
      } else if (('qaContinue' in d || d.qaSupplement) && s.phase==='failed') {
        const issues=pending(s);
        window.GkxQualitySupplement.open({
          report, issues, initial:d.qaSupplement || issues[0]?.id, version:s.version, escape,
          submit(payload) {
            if (!draftMatchesEditor()) throw Error('稿件已在其他页面更新。请重新打开报告后续写。');
            const html=actions.safeHTML(editor.innerHTML);
            submittedHTML=html;
            try {cycle.continueWriting({...payload,html});}
            catch(error) {submittedHTML=undefined;throw error;}
          }
        });
      } else if (d.qaRound || d.qaBundle || 'qaArchive' in d) {
        toggleFiles(false,true);
        const id=button.closest('[data-qa-task]')?.dataset.qaTask;
        const task=[s,...(s.previous||[])].find(item=>(item.task||1)===Number(id));
        const row=task?.history.find(r=>r.round===Number(d.qaRound||d.qaBundle));
        const label=button.innerHTML;
        button.disabled=true;
        try {
          if ('qaArchive' in d || d.qaBundle) {
            if (d.qaBundle && !row) throw Error('该轮稿件暂不可用。');
            button.textContent='正在打包…';
            await archive(s,task,row);
            actions.notify('已打包原稿及相关附件');
          } else if (row) {
            const doc=documentFor(snapshot(task,row),'report');
            await actions.downloadQualitySnapshot(doc.html,doc.title);
          } else actions.notify('该轮稿件暂不可用。');
        } catch(error) {actions.notify(error.message||'下载失败，请重试。');}
        finally {button.innerHTML=label;button.disabled=false;}
      } else if (d.qaLocate || d.qaAfter) {
        locate(s,d.qaLocate||d.qaAfter,!!d.qaAfter);
      } else if (d.qaDownload && final(s)) {
        toggleFiles(false,true);
        button.disabled=true;
        const doc=documentFor(s,d.qaDownload);
        try {await actions.downloadQualitySnapshot(doc.html,doc.title);} finally {button.disabled=false;}
      }
    });
    const unsubscribe=cycle.subscribe(draw);
    window.addEventListener('pagehide',e=>{
      if (e.persisted) return;
      unsubscribe();
      document.removeEventListener('pointerdown',closeOutside);
      document.removeEventListener('focusin',closeOutside);
    });
  }
  window.GkxQualityReview = {init};
})();
