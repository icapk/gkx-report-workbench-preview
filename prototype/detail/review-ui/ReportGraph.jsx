import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {ArchiveConversation, ArchiveTabs, ArchiveFile, Icon} from './ArchiveConversation.jsx';
import {NeuralCanvas} from './NeuralCanvas.jsx';
import {useReviewControls} from './ReviewProgress.jsx';
import {reportModel, reviewChecks, affectedChapters} from './reviewModel.js';

export function ReviewTask({review,expanded,toggle,retry}) {
  const trigger=useRef(null);
  useLayoutEffect(()=>{
    if(!expanded)return;
    const row=trigger.current;
    const scroller=row.closest('.side-scroll');
    const list=row.closest('.pg-body');
    // Measure after the detail rows mount. Leave room for the action bar,
    // but never scroll past the start of an unusually long list of issues.
    function reveal(event){
      if(event && event.target!==list)return;
      const top=row.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
      scroller.scrollTop=Math.min(scroller.scrollHeight,scroller.scrollTop+top-12);
    }
    reveal();
    list.addEventListener('transitionend',reveal);
    return ()=>list.removeEventListener('transitionend',reveal);
  },[expanded]);
  const checks=reviewChecks(review);
  const status=window.GkxQR2Data.status[review.phase];
  const summary=expanded ? '第 '+review.round+' 轮 · '+review.version
    : review.phase==='reviewing' ? window.GkxQR2Data.rules[review.checked][3] : status;
  return <>
    <button type="button" className="l3-row" ref={trigger} data-review-toggle="" aria-expanded={expanded} onClick={toggle}>
      <span className="ico ti"><Icon name="shield" size={14}/></span>
      <span className="txt"><span className="line"><span className="ev">质量审查</span>
        <span className="sum">{summary}</span><span className="ico x"><Icon name="right" size={12}/></span>
      </span></span>
    </button>
    {expanded&&<div className="l4-wrap"><div className="l4"><div className="l4-in">
      {review.phase==='incomplete'&&<><p>{review.reason}</p><button type="button" className="qr-text-btn" onClick={retry}>重试本轮</button></>}
      <ul className="qr-results" aria-label="本轮检查结果">{checks.map(check=><li key={check.id} data-state={check.status}><span>{check.name}</span><span>{check.label}</span></li>)}</ul>
      {review.issues.filter(i=>!i.resolved).map(issue=><p key={issue.id} className="qr-issue">{issue.title}{issue.location?' · '+issue.location:''}</p>)}
      {review.history.length>0&&<ul className="qr-history" aria-label="逐轮审查记录">{review.history.map(round=><li key={round.round}>第 {round.round} 轮 · {round.version} · {round.verdict}</li>)}</ul>}
    </div></div></div>}
  </>;
}

function ArchiveTasks({steps,review,open,toggle,expanded,toggleReview,retry}) {
  const [detail,setDetail]=useState(null);
  const recorded=(steps||[]).filter(s=>(typeof s==='string'?s:s?.title) && (s.title||s)!=='质量审查');
  const finished=window.QualityCycle.delivered(review),stopped=review.phase==='incomplete';
  return <div className="pg" data-archive-tasks="" data-open={open?'':undefined} data-done={finished||stopped?'':undefined}>
    <button className="pg-head" type="button" aria-expanded={open} onClick={toggle}>
      <span className="pg-title">{finished?'思考完成':stopped?'任务中断':'任务记录'}</span>
      <span className="pg-meta">{recorded.length+1} 个步骤</span><span className="ico chev"><Icon name="down"/></span>
    </button>
    <div className="pg-body" aria-hidden={!open} inert={open?undefined:''}><div><ol className="l3-list">
      {recorded.map((step,i)=><li key={i} className="l3-item" data-open={detail===i?'':undefined}>
        {step.detail?<button className="l3-row" type="button" aria-expanded={detail===i} onClick={()=>setDetail(detail===i?null:i)}>
          <span className="ico ti"><Icon name="check" size={14}/></span><span className="txt"><span className="line"><span className="ev">{step.title}</span><span className="ico x"><Icon name="right" size={12}/></span></span></span>
        </button>:<div className="l3-row"><span className="ico ti"><Icon name="check" size={14}/></span><span className="ev">{step.title||step}</span></div>}
        {detail===i&&<div className="l4-wrap"><div className="l4"><div className="l4-in">{step.detail}</div></div></div>}
      </li>)}
      <li className="l3-item" data-quality-step="" data-open={expanded?'':undefined} data-run={review.phase==='reviewing'?'':undefined}>
        <ReviewTask review={review} expanded={expanded} toggle={toggleReview} retry={retry}/>
      </li>
    </ol></div></div>
  </div>;
}

function conversationMaterials(sources, writing, review) {
  const materials = new Map(sources.map(item => [item.name, item]));
  function add(file, channel) {
    const name = typeof file === 'string' ? file : file?.name || file?.title;
    if (name && !materials.has(name)) materials.set(name, {id:'attachment-'+materials.size, name, channel, chapters:[]});
  }
  for (const file of [...(writing?.attachments || []), ...(writing?.definition?.outlineSettings?.files || [])]) add(file, '写作材料');
  for (const round of [...(review.previous || []),review]) {
    for (const file of [...(round.materialRefs || []), ...(round.materials || [])]) add(file, '补充材料');
  }
  return [...materials.values()];
}

export function ReportGraph({report,cycle,openReport,writing}) {
  const [review,setReview]=useState(()=>cycle.get());
  useEffect(()=>cycle.subscribe(setReview),[cycle]);
  const [selected,setSelected]=useState(null),[expanded,setExpanded]=useState(false),[panel,setPanel]=useState(true);
  const [tab,setTab]=useState('chat'),[taskPreference,setTaskPreference]=useState(null);
  const side=useRef(null),reopen=useRef(null);
  const model=useMemo(()=>reportModel(report,cycle.submittedSource(),writing?.definition),[report,cycle,review.task,writing]);
  const affected=useMemo(()=>affectedChapters(model,review),[model,review]);
  const materials=conversationMaterials(model.sources,writing,review);
  const [attachment,setAttachment]=useState(null);
  const scroll=useRef(null),follow=useRef(true);
  const [showBottom,setShowBottom]=useState(false);
  useEffect(()=>{
    const box=scroll.current;
    const onResize=()=>{if(follow.current && box.clientHeight)box.scrollTop=box.scrollHeight;};
    const observer=new ResizeObserver(onResize);
    observer.observe(box);observer.observe(box.firstElementChild);
    onResize();
    return ()=>observer.disconnect();
  },[report]);
  const finished=window.QualityCycle.delivered(review);
  const taskKey=review.task+(finished?'|finished':'|working');
  const tasksOpen=taskPreference?.key===taskKey?taskPreference.open:!finished;
  const setTasksOpen=open=>setTaskPreference({key:taskKey,open});
  const chapter=model.chapters.find(ch=>ch.id===selected),source=model.sources.find(s=>s.id===selected) || materials.find(s=>s.id===attachment);
  const group=model.groups.find(g=>'D:'+g.id===selected);
  function choose(id) {
    setSelected(id==='rv' && !window.QualityCycle.running(review)?null:id);setAttachment(null);
    if(id==='rv'){follow.current=true;setTasksOpen(true);}
    if (!id) return;
    const material=id==='materials'||model.sources.some(s=>s.id===id)||model.groups.some(g=>'D:'+g.id===id);
    setPanel(true);setTab(material?'materials':'chat');setExpanded(id==='rv');
    const target=id==='rv'||id==='rep'?'.card':'.qr-inspect';
    requestAnimationFrame(()=>side.current?.querySelector('[role="tabpanel"]:not([hidden]) '+target)?.scrollIntoView({block:'nearest'}));
  }
  const controls=useReviewControls(review,cycle,openReport,()=>choose('rv'));
  return <section className="qa-report-graph task" data-review-phase={review.phase} data-panel={panel} aria-label="可视化图谱">
    <NeuralCanvas model={model} prompt={writing?.prompt} review={review} affected={affected} selected={selected} onSelect={choose}>
      <header className="qr-readings"><div><button type="button" onClick={()=>choose('materials')}><span>资料</span><b>{model.sources.length}</b></button></div><div><span>章节</span><b>{model.chapters.length}</b></div><div><span>未解决</span><b>{review.issues.filter(i=>!i.resolved).length}</b></div></header>
      {controls.hud}
    </NeuralCanvas>
    <aside className="side" data-mode="done" ref={side} data-tab={tab==='chat'?'chat':'mat'} data-fold={!panel?'':undefined} aria-hidden={!panel} aria-label="对话和可用材料">
      <div className="side-head">
        <ArchiveTabs tab={tab} change={setTab} count={materials.length}/>
        <button type="button" className="side-fold" onClick={()=>{setPanel(false);requestAnimationFrame(()=>reopen.current?.focus({preventScroll:true}));}} aria-label="收起对话面板" title="收起"><Icon name="panel"/></button>
      </div>
      <div className="side-scroll" ref={scroll} onScroll={e=>{
        const box=e.currentTarget;if(!box.clientHeight)return;
        follow.current=box.scrollHeight-box.scrollTop-box.clientHeight<40;setShowBottom(!follow.current);
      }} id="qr-panel-chat" role="tabpanel" aria-labelledby="qr-tab-chat" hidden={tab!=='chat'}>
        <div className="hist">
          <ArchiveConversation report={report} writing={writing} review={review}/>
          <div className="a-turn">
            <ArchiveTasks steps={report.steps} review={review} open={tasksOpen} toggle={()=>setTasksOpen(!tasksOpen)} expanded={expanded}
              toggleReview={()=>setExpanded(!expanded)} retry={()=>cycle.retry()}/>
            <ArchiveFile model={model} review={review} finished={finished} openReport={openReport} metadata={controls.metadata}>
              {controls.progress}
            </ArchiveFile>
          </div>
        {selected==='in'&&writing?.prompt&&<section className="qr-inspect"><h3>研究需求</h3><p>{writing.prompt}</p></section>}
        {model.fields.map((f,i)=>selected==='q'+(i+1)&&<section className="qr-inspect" key={f.id}><h3>{f.name}</h3><p>{f.value}</p></section>)}
        {chapter&&<section className="qr-inspect"><h3>{chapter.name}</h3>{chapter.children.map((s,i)=><p key={i}>{s}</p>)}{chapter.sources.map(id=><p key={id}>{model.sources.find(s=>s.id===id)?.name}</p>)}</section>}
        </div>
      </div>
      <div className="mat-scroll" id="qr-panel-materials" role="tabpanel" aria-labelledby="qr-tab-materials" hidden={tab!=='materials'}>
        {source&&<section className="qr-inspect"><h3>{source.name}</h3>{source.channel&&<p>{source.channel}</p>}{source.text&&<p>{source.text}</p>}{source.chapters.map(id=><p key={id}>引用章节 · {model.chapters.find(ch=>ch.id===id)?.name}</p>)}</section>}
        {group&&<section className="qr-inspect"><h3>{group.name}</h3>{model.sources.filter(s=>s.group===group.id).map(s=><p key={s.id}>{s.name}</p>)}</section>}
        {materials.length ? <ul className="mat-list">{materials.map(item=>
          <li key={item.id}><button type="button" className="mat" data-sel={source?.id===item.id?'':undefined} onClick={()=>{
            if (model.sources.includes(item)) choose(item.id);
            else {choose('materials');setAttachment(item.id);}
          }}>
            <span className="ico"><Icon name="file"/></span><span className="mt"><b>{item.name}</b>{item.channel&&<small>{item.channel}</small>}</span>
          </button></li>
        )}</ul> : <wb-empty size="compact" pose="listen" heading="暂无可用材料" note="这份报告没有已记录的资料。"/>}
      </div>
      <button type="button" className="tobottom" aria-label="回到底部" title="回到底部" hidden={!showBottom || tab!=='chat'}
        onClick={()=>{follow.current=true;scroll.current.scrollTop=scroll.current.scrollHeight;setShowBottom(false);}}><Icon name="bottom"/></button>
    </aside>
    <button type="button" className="side-open" ref={reopen} aria-label="展开对话面板" aria-expanded={panel}
      onClick={()=>{setPanel(true);requestAnimationFrame(()=>side.current?.querySelector('[role=tab][aria-selected=true]')?.focus({preventScroll:true}));}}>
      <span className="ico"><Icon name="panel"/></span>对话
    </button>
  </section>;
}
