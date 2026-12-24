(() => {
  'use strict';
  const {rules, rounds, status} = window.GkxQR2Data;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, key =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[key]);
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

  function init(host, {report, sessionId, editor, entries = [], cycle, openReviewGraph, readDraft, showGraph}) {
    const actions = window.reportActions;
    // Use the current draft for a new submission only if this tab still owns that version.
    function draftMatchesEditor() {
      try {
        const draft=readDraft();
        return draft===null || actions.safeHTML(draft)===actions.safeHTML(editor.innerHTML);
      } catch {return false;}
    }
    function reviewNote(s, unresolved) {
      if (!unresolved.length) return '';
      const reasons = unresolved.slice(0, 2).map(issue => {
        const text = (s.task > 1 && issue.reason) || issue.summary || issue.title;
        return text.replace(/[。！？]+$/u, '');
      });
      const suffix = unresolved.length > reasons.length ? `等 ${unresolved.length} 个问题仍待处理` : '';
      return reasons.join('，') + suffix + '。';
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

    const locateDuration = 2200;
    let locateTimer, locateAnimation;
    function clearLocation() {
      clearTimeout(locateTimer);
      locateAnimation?.cancel();
      locateAnimation = null;
      window.CSS?.highlights?.delete('qa-locate');
    }

    function markLocation(paragraph, range, reducedMotion) {
      const registry = window.CSS?.highlights;
      const exact = registry && typeof window.Highlight === 'function';
      if (exact) registry.set('qa-locate', new Highlight(range));

      // Paint without changing the editable HTML or the user's text selection.
      if (!exact || !reducedMotion) {
        const property = exact ? '--qa-locate-fill' : 'backgroundColor';
        const tint = getComputedStyle(paragraph).getPropertyValue('--qa-locate-fill').trim() || '#ffe8ad';
        locateAnimation = paragraph.animate([
          { [property]: tint },
          { [property]: tint, offset: 0.72 },
          { [property]: reducedMotion ? tint : 'transparent' }
        ], { duration: locateDuration, fill: 'forwards' });
      }
      locateTimer = setTimeout(clearLocation, locateDuration);
    }

    function locate(s,id,after) {
      const item = s.issues.find(i=>i.id===id);
      const quote = after ? item?.after : item?.quote;
      const paragraph=quote && paragraphFor(editor,item,quote);
      clearLocation();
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
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      markLocation(paragraph, range, reducedMotion);
      const scroller=document.getElementById('reader');
      const top=scroller.scrollTop+range.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
      scroller.scrollTo({top:Math.max(0,top-75),behavior:reducedMotion?'auto':'smooth'});
    }

    const fileNames = s => ({
      report:(s.original ? '第 '+s.round+' 轮原稿' : '成稿')+(s.phase==='failed'?'（质审未通过）':''),
      conclusion:'质量审查结论', leftovers:s.intermediate?'未解决问题清单':'遗留项附件'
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

    async function submit(payload,isActive) {
      const materialRefs=await window.GkxQualityMaterials.save(payload.files,report);
      try {
        if (!isActive()) {await window.GkxQualityMaterials.remove(materialRefs);return;}
        if (!draftMatchesEditor()) throw Error('稿件已在其他页面更新。请重新打开报告后续写。');
        cycle.continueWriting({...payload,materialRefs,editorSource:actions.safeHTML(editor.innerHTML)});
      } catch (error) {
        await window.GkxQualityMaterials.remove(materialRefs);
        throw error;
      }
    }
    const view=window.GkxQualityUI.mount(host,{
      taskName,roundLabel:roundText,issueInfo,submit,locate,
      graphNav:document.getElementById('report-graph-nav'),showGraph,
      canLocate:(item,text)=>!!text && !!paragraphFor(editor,item,text),
      resetPosition() {
        clearLocation();
        host.querySelector('.arco-tabs-content-item-active .qa-view')?.scrollTo(0,0);
      },
      notify:actions.notify,
      async download(s,key) {
        const doc=documentFor(s,key);
        await actions.downloadQualitySnapshot(doc.html,doc.title);
      },
      async downloadRound(task,row) {
        const doc=documentFor(snapshot(task,row),'report');
        await actions.downloadQualitySnapshot(doc.html,doc.title);
      },
      async archive(s,task,row) {
        await archive(s,task,row);
        actions.notify('已打包原稿及相关附件');
      }
    });
    function normalizeSource(html) {
      return String(html || '')
        .replace(/\sclass="([^"]*)"/g, (_, cls) => {
          const rest = cls.split(/\s+/).filter(c => c && c !== 'rw-summary-block' && c !== 'rw-key-point');
          return rest.length ? ' class="' + rest.join(' ') + '"' : '';
        });
    }
    function draw(s) {
      if (!final(s)) {
        openReviewGraph();
        return;
      }
      const unresolved=pending(s);
      view.render({s,issues:available(s),unresolved,note:reviewNote(s,unresolved),
        dirty:normalizeSource(editor.innerHTML) !== normalizeSource(cycle.submittedSource()),
        files:Object.entries(fileNames(s)).filter(([key])=>key!=='leftovers'||unresolved.length)});
    }
    function editorChanged() {
      clearLocation();
      draw(cycle.get());
    }
    editor.addEventListener('input',editorChanged);
    editor.addEventListener('pointerdown',clearLocation);
    const unsubscribe=cycle.subscribe(draw);
    window.addEventListener('pagehide',event=>{
      clearLocation();
      if (event.persisted) return;
      unsubscribe();
      editor.removeEventListener('input',editorChanged);
      editor.removeEventListener('pointerdown',clearLocation);
      view.unmount();
    });
  }
  window.GkxQualityReview = {init};
})();
