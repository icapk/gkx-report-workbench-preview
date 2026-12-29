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
      // 手动保存以后，正文可以和存的不一样；只看别的页面有没有改过存的那份
      if (window.ReportDraft) return window.ReportDraft.intact();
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

    function locate(s,id,after) {
      const item = s.issues.find(i=>i.id===id);
      // A row follows the current draft. The two comparison links request a specific version.
      const revised=item?.resolved||item?.awaitingReview;
      const candidates=after===undefined
        ? (revised?[item?.after,item?.quote]:[item?.quote,item?.after])
        : [after?item?.after:item?.quote];
      let paragraph,quote;
      for(const text of candidates){
        if(!text)continue;
        paragraph=paragraphFor(editor,item,text);
        if(paragraph){quote=text;break;}
      }
      const found=paragraph && window.CounterReport.locateReview(paragraph,paragraph.textContent.indexOf(quote),quote);
      if(!found) {
        window.CounterReport.clearFocus();
        actions.notify('当前正文已变更，请对照问题清单中的原句和所属章节。');
      }
      return !!found;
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
        // 续写用的就是现在的正文，先存好再送审
        if (window.ReportDraft && !window.ReportDraft.save()) throw Error('正文未能保存，请释放浏览器存储空间后重试。');
        cycle.continueWriting({...payload,materialRefs,editorSource:actions.safeHTML(editor.innerHTML)});
      } catch (error) {
        await window.GkxQualityMaterials.remove(materialRefs);
        throw error;
      }
    }
    // A skipped review has no delivery verdict or final score. The archive
    // still exposes the checks that ran and the previously submitted drafts.
    const snapshotState=cycle.get();
    if(snapshotState.phase==='skipped'){
      const s=snapshotState;
      host.innerHTML='<section class="qa-skipped"><h3>交付时的审查结果</h3>'+
        '<p>成稿 '+escape(s.version)+' · 审查已终止</p></section>';
      const section=host.querySelector('section');
      for(const task of [...s.previous,s].reverse()){
        const heading=document.createElement('h4');
        heading.textContent=taskName(task);
        section.append(heading);
        for(const row of [...task.history].reverse()){
          const entry=document.createElement('article');
          const partial=row.verdict==='已终止';
          const verdict=partial?'审查已终止':row.verdict;
          const summary=partial?'已检查 '+row.checked+' / '+rules.length+' 项':row.open.length?'发现 '+row.open.length+' 处待处理问题':'已完成全部检查';
          entry.innerHTML='<div class="au-line"><strong>'+roundText(row)+'</strong><span>'+escape(verdict)+'</span></div>'+
            '<p>'+summary+'</p>';
          const found=task.issues.filter(item=>row.open.includes(item.id));
          if(found.length){
            const list=document.createElement('ul');
            for(const item of found){
              const point=document.createElement('li');
              const jump=document.createElement('button');
              jump.className='qa-issue-link';
              jump.type='button';
              jump.title='定位原文';
              jump.textContent=(item.type||item.title)+(item.location?' · '+item.location:'');
              jump.addEventListener('click',()=>locate(task,item.id));
              point.append(jump);
              list.append(point);
            }
            entry.append(list);
          }
          section.append(entry);
        }
      }
      return;
    }
    const view=window.GkxQualityUI.mount(host,{
      taskName,roundLabel:roundText,issueInfo,submit,locate,
      graphNav:document.getElementById('report-graph-nav'),showGraph,
      canLocate:(item,text)=>!!text && !!paragraphFor(editor,item,text),
      resetPosition() {
        window.CounterReport.clearFocus();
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
    // 和审查交付的这一版比。两边先按同一套规则清理，表头属性、关键观点标记这些差别不算改过正文
    let reviewed, reviewedClean;
    function edited(s) {
      if (s.html !== reviewed || reviewedClean === undefined) { reviewed = s.html; reviewedClean = actions.safeHTML(s.html || '').trim(); }
      return actions.safeHTML(editor.innerHTML).trim() !== reviewedClean;
    }
    function draw(s) {
      if (!final(s)) {
        openReviewGraph();
        return;
      }
      const unresolved=pending(s);
      document.getElementById('audit-version').textContent=[taskName(s),s.version,status[s.phase]].join(' · ');
      view.render({s,issues:available(s),unresolved,note:reviewNote(s,unresolved),
        dirty:edited(s),
        files:Object.entries(fileNames(s)).filter(([key])=>key!=='leftovers'||unresolved.length)});
    }
    function editorChanged() {
      draw(cycle.get());
    }
    editor.addEventListener('input',editorChanged);
    const unsubscribe=cycle.subscribe(draw);
    window.addEventListener('pagehide',event=>{
      if (event.persisted) return;
      unsubscribe();
      editor.removeEventListener('input',editorChanged);
      view.unmount();
    });
  }
  window.GkxQualityReview = {init};
})();
