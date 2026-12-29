import React, {useId, useState} from 'react';

function Chevron({open}) {
  return <svg className="co-chevron" data-open={open || undefined} aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m9 5 7 7-7 7"/></svg>;
}

function Skills({names}) {
  if (!names?.length) return null;
  return <span className="co-skills"><span>Skill</span> {names.join('、')}</span>;
}

function Chapter({chapter, number}) {
  const [open,setOpen]=useState(false), bodyId=useId();
  const {t:name,subs=[],sk=[],ssk=[],instr=''}=chapter;
  const hasDetails=Boolean(subs.length || sk.length || instr);
  const numbered=/^(?:第[〇零一二三四五六七八九十百千两\d]+[章节篇]|\d+[.．、)）\s]|[一二三四五六七八九十]+[、．])/.test(name);
  const heading=<>
    {number && !numbered && <span className="co-number" aria-hidden="true">{number}.</span>}
    <span className="co-name">{name}</span>
    {subs.length>0 && <small className="co-count">{subs.length} 节</small>}
    {hasDetails && <Chevron open={open}/>}
  </>;
  return <li className="co-chapter">
    {hasDetails?<button type="button" className="co-chapter-head" aria-expanded={open} aria-controls={bodyId} onClick={()=>setOpen(!open)}>{heading}</button>
      :<div className="co-chapter-head">{heading}</div>}
    {hasDetails && <div className="co-chapter-content" id={bodyId} hidden={!open}>
      {subs.length>0 && <ul>{subs.map((sub,index)=><li key={index}>{sub}<Skills names={ssk[index]}/></li>)}</ul>}
      {instr && <p><span className="co-detail-label">本章要求</span>{instr}</p>}
      <Skills names={sk}/>
    </div>}
  </li>;
}

// The archived graph and live chat both render this disclosure from their own confirmed data.
export function ConfirmedOutline({outline,initialOpen=false,onToggle}) {
  const [open,setOpen]=useState(initialOpen),bodyId=useId();
  const {title,chapters,conclusion,version}=outline;
  const sections=chapters.reduce((total,ch)=>total+(ch.subs?.length||0),0);
  function toggle() {
    const next=!open;
    setOpen(next);
    onToggle?.(next);
  }
  return <div className="pg olp confirmed-outline" data-done="" data-open={open?'':undefined}>
    <button type="button" className="pg-head" aria-expanded={open} aria-controls={bodyId} onClick={toggle}>
      <span className="pg-title">已确认报告大纲</span>
      {chapters.length>0 && <span className="pg-meta">{chapters.length} 章{sections>0?' · '+sections+' 节':''}</span>}
      <span className="ico chev"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
    </button>
    <section id={bodyId} className="co-document" aria-label="已确认的大纲内容" hidden={!open}>
      {title && <h4>{title}</h4>}
      {!chapters.length && !conclusion && <p>此记录只保存了大纲确认状态。</p>}
      {version && <p className="co-version">{version}</p>}
      <ol className="co-chapters">{chapters.map((chapter,i)=><Chapter key={chapter.key || i} chapter={chapter} number={i+1}/>)}</ol>
      {conclusion && <ul className="co-conclusion"><Chapter chapter={conclusion}/></ul>}
    </section>
  </div>;
}
