// Use the submitted document and its recorded materials; older reports may have no writing log.
export function reportModel(report, html, writing) {
  const doc = document.createElement('template');
  doc.innerHTML = html || report.html;
  const chapters = [];
  const title = doc.content.querySelector('h1')?.textContent.trim() || report.title;
  let chapter;
  const sourceEntries = [...(report.sources || [])];
  const details = report.sourceDetails || [];
  const sources = new Map();
  const groups = new Map();
  for (const [index, entry] of [...sourceEntries, ...details].entries()) {
    const name = typeof entry === 'string' ? entry : entry?.title || entry?.name;
    if (!name || sources.has(name)) continue;
    const info = details.find(item => (item?.title || item?.name) === name) || entry;
    const channel = info.channel || info.scope || info.source;
    if (channel && !groups.has(channel)) groups.set(channel, {id:'group'+groups.size, name:channel});
    const group = groups.get(channel)?.id || 'unknown'+index;
    sources.set(name, {id:'s'+(sources.size+1),name,group,channel,text:info.text || '',chapters:[]});
  }
  for (const el of doc.content.querySelectorAll('h1,h2,h3,h4,h5,h6,[data-source]')) {
    const name=el.textContent.trim();
    if (/^H[12]$/.test(el.tagName)) {
      if (!name || (el.tagName==='H1' && name===title && !chapters.length)) continue;
      chapter={id:'c'+(chapters.length+1),name,children:[],sources:[]};
      chapters.push(chapter);
    } else if (/^H[3-6]$/.test(el.tagName) && chapter && name) chapter.children.push(name);
    else if (chapter && el.hasAttribute('data-source')) {
      const entry=sourceEntries[Number(el.dataset.source)-1];
      const source=sources.get(typeof entry==='string'?entry:entry?.title || entry?.name);
      if(source && !chapter.sources.includes(source.id)) {chapter.sources.push(source.id);source.chapters.push(chapter.id);}
    }
  }
  if (!chapters.length) for (const item of report.outline || []) {
    if(item.title) chapters.push({id:'c'+(chapters.length+1),name:item.title,children:item.children||[],sources:[]});
  }
  const fields=(writing?.fields||[]).filter(field=>field.value);
  if(!fields.length) for(const p of doc.content.querySelectorAll('p')) {
    const match=p.textContent.trim().match(/^(研究主题|研究目标|研究范围|目标读者)[：:]\s*(.+)/);
    if(match && !fields.some(f=>f.name===match[1])) fields.push({id:'field'+fields.length,name:match[1],value:match[2]});
  }
  return {title, chapters, sources:[...sources.values()], groups:[...groups.values()], fields};
}

const resultText={wait:'待审查',run:'检查中',pass:'通过',fail:'未通过'};
export function reviewChecks(review) {
  return window.GkxQR2Data.rules.map(([id,name,description],index)=>{
    const issues=review.issues.filter(item=>item.rule===id && !item.resolved);
    let status;
    if (index < review.checked) status=issues.length?'fail':'pass';
    else status=review.phase==='reviewing' && index===review.checked?'run':'wait';
    return {id,name,description,status,label:review.phase==='skipped'&&status==='wait'?'已跳过':resultText[status],issues};
  });
}

export function affectedChapters(model, review) {
  const names=new Set(review.issues.filter(issue=>!issue.resolved).flatMap(issue=>[issue.location,...(issue.locations||[])]));
  return model.chapters.filter(ch=>names.has(ch.name)||ch.children.some(name=>names.has(name))).map(ch=>ch.id);
}

// Keep the earliest arrivals, while reserving visible representatives for later channels.
export function sourceSlots(sources) {
  const visible=sources.slice(0,64);
  if (sources.length<=64) return visible;
  for (const group of new Set(sources.filter(s=>s.channel).map(s=>s.group))) {
    if (visible.some(s=>s.group===group)) continue;
    for (const s of sources.filter(s=>s.group===group).slice(0,2)) {
      const counts=new Map();
      for (const v of visible) counts.set(v.group,(counts.get(v.group)||0)+1);
      const donor=[...counts].filter(([g,n])=>g!==group && n>2).sort((a,b)=>b[1]-a[1])[0];
      if (!donor) break;
      const index=visible.map(v=>v.group).lastIndexOf(donor[0]);
      visible[index]=s;
    }
  }
  return visible;
}
