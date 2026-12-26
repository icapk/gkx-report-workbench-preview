import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';

const {rules,status}=window.GkxQR2Data;

function describe(s) {
  const round='第 '+s.round+' 轮';
  if(s.phase==='reviewing')return {
    label:'质量审查', count:s.checked+' / '+rules.length+' 项',
    headline:'正在'+rules[s.checked][3], detail:round+'审查',
    prompt:'已检查 '+s.checked+' / '+rules.length+' 项。终止后将跳过剩余审查和自动修改，直接用 '+s.version+' 生成成稿。'
  };
  if(s.phase==='rewriting')return {
    label:'正在修改初稿', count:s.chosen.length+' 处问题',
    headline:'正在根据审查意见修改初稿', detail:round+'审查',
    prompt:'终止后将跳过未完成的修改和后续审查，直接用 '+s.version+' 生成成稿。'
  };
  if(s.phase==='continuing')return {
    label:'正在续写', count:'',
    headline:'正在根据补充材料续写', detail:'补充正文',
    prompt:'终止后将跳过未完成的续写和后续审查，用已保存的正文生成成稿。'
  };
  if(s.phase==='incomplete')return {headline:'审查未完成',detail:round+'审查'};
  return {headline:'成稿已生成',detail:s.version+' · '+status[s.phase]};
}

function StopButton({onClick}) {
  return <button type="button" className="qflow-stop" onClick={onClick}>终止审查</button>;
}

function StopDialog({cycle, prompt, dismiss, primary}) {
  const dialog=useRef(null);
  const [error,setError]=useState('');
  useEffect(()=>{
    const element=dialog.current;
    element.showModal();
    return ()=>element.close();
  },[]);
  function submit(){
    try {
      const delivered=cycle.confirmStop();
      dismiss();
      if(delivered)requestAnimationFrame(()=>primary.current?.focus({preventScroll:true}));
    } catch(err) {setError(err.message);}
  }
  return createPortal(<dialog className="qflow-confirm" ref={dialog}
    aria-labelledby="qflow-confirm-title" aria-describedby="qflow-confirm-detail"
    onCancel={dismiss} onKeyDown={event=>event.stopPropagation()}>
    <h2 id="qflow-confirm-title">终止质量审查？</h2>
    <p id="qflow-confirm-detail">{prompt}</p>
    {error&&<p role="alert">{error}</p>}
    <footer>
      <button type="button" onClick={dismiss}>继续审查</button>
      <button type="button" className="qflow-submit" onClick={submit}>终止并生成成稿</button>
    </footer>
  </dialog>,document.body);
}

// The writing session and the saved graph render into different containers.
// Share the same state, including a single reachable stop action in either view.
export function useReviewControls(review,cycle,openReport,inspect){
  const active=window.QualityCycle.running(review);
  const delivered=window.QualityCycle.delivered(review);
  const info=describe(review);
  const bar=useRef(null),primary=useRef(null);
  const [inView,setInView]=useState(true);
  const [prompt,setPrompt]=useState('');
  useEffect(()=>{
    if(!active){setPrompt('');return;}
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.at(-1);
      setInView(entry.intersectionRatio>.8 && !entry.target.closest('[aria-hidden="true"]'));
    },{threshold:[0,.8,1]});
    observer.observe(bar.current);
    return ()=>observer.disconnect();
  },[active]);
  function request(){
    const snapshot=cycle.requestStop();
    if(snapshot)setPrompt(describe(snapshot).prompt);
  }
  function dismiss(){
    setPrompt('');
    cycle.cancelStop();
  }

  const metadata=<span className="qflow-meta">
    <span>{delivered?'成稿':'报告初稿'} · {review.version}{active&&review.phase!=='continuing'?' · 第 '+review.round+' 轮':''}</span>
    {!active&&<span className="qflow-verdict">{status[review.phase]}</span>}
  </span>;
  const progress=active&&<div className="qflow-bar" ref={bar} role="group" aria-label="报告审查进度">
    <div className="qflow-progress" role="status">
      <div className="qflow-line"><strong>{info.label}</strong><span>{info.count}</span></div>
      {review.phase==='reviewing'?
        <div className="qflow-track" role="progressbar" aria-label="已检查项目"
          aria-valuemin={0} aria-valuemax={rules.length} aria-valuenow={review.checked}>{rules.map(([id],i)=>
          <i key={id} className={i<review.checked?'done':i===review.checked?'current':''}/>)}</div>:
        <div className="qflow-track indeterminate" aria-hidden="true"/>}
    </div>
    <StopButton onClick={request}/>
  </div>;
  const hud=<footer className="qflow-hud" onPointerDown={e=>e.stopPropagation()}>
    <h2 aria-live="polite">{info.headline}</h2>
    <div className="qflow-actions">
      <span>{info.detail}</span>
      <button type="button" ref={primary} className="qflow-primary" onClick={delivered?openReport:inspect}>
        {delivered?'查看成稿':'查看任务记录'}
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {active&&!inView&&<StopButton onClick={request}/>}
    </div>
    {active&&prompt&&<StopDialog cycle={cycle} prompt={prompt} dismiss={dismiss} primary={primary}/>}
  </footer>;
  return {metadata,progress,hud};
}
