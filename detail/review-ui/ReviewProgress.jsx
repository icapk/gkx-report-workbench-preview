import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';

const {status}=window.GkxQR2Data;

const prompt=s=>'已完成 '+s.percent+'%。停止后跳过剩余检查，直接用当前初稿生成成稿。';
function describe(s) {
  if(s.phase==='reviewing')return {headline:'正在审查报告初稿',detail:'已完成 '+s.percent+'%'};
  if(s.phase==='incomplete')return {headline:'审查未完成',detail:s.reason};
  if(s.phase==='skipped')return {headline:'成稿已生成',detail:status.skipped};
  return {headline:'成稿已生成',detail:'质量审查 '+s.score+' 分'};
}

function StopButton({onClick}) {
  return <button type="button" className="qflow-stop" onClick={onClick}>停止审查</button>;
}

function StopDialog({cycle, message, dismiss, primary}) {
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
    <h2 id="qflow-confirm-title">停止质量审查？</h2>
    <p id="qflow-confirm-detail">{message}</p>
    {error&&<p role="alert">{error}</p>}
    <footer>
      <button type="button" onClick={dismiss}>继续审查</button>
      <button type="button" className="qflow-submit" onClick={submit}>停止并生成成稿</button>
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
  const [message,setMessage]=useState('');
  useEffect(()=>{
    if(!active){setMessage('');return;}
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.at(-1);
      setInView(entry.intersectionRatio>.8 && !entry.target.closest('[aria-hidden="true"]'));
    },{threshold:[0,.8,1]});
    observer.observe(bar.current);
    return ()=>observer.disconnect();
  },[active]);
  function request(){
    const snapshot=cycle.requestStop();
    if(snapshot)setMessage(prompt(snapshot));
  }
  function dismiss(){
    setMessage('');
    cycle.cancelStop();
  }

  const metadata=<span className="qflow-meta">
    <span>{delivered?'成稿':'报告初稿'} · {review.version}</span>
    {!active&&review.phase!=='done'&&<span className="qflow-verdict">{status[review.phase]}</span>}
  </span>;
  const progress=active&&<div className="qflow-bar" ref={bar} role="group" aria-label="报告审查进度">
    <div className="qflow-progress" role="status">
      <div className="qflow-line"><strong>正在质量审查</strong><span>{review.percent}%</span></div>
      <div className="qflow-track" role="progressbar" aria-label="审查进度"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={review.percent}><i style={{width:review.percent+'%'}}/></div>
    </div>
    <StopButton onClick={request}/>
  </div>;
  const result=review.phase==='done'&&<div className="qflow-bar qflow-result" role="group" aria-label="质量审查结果">
    <div className="qflow-line"><strong>质量审查完成</strong><span className="qflow-score"><b>{review.score}</b>分</span></div>
    <div className="qflow-line">
      <span className="qflow-count">{review.issues.length} 项待更正问题</span>
      <button type="button" className="qflow-detail" onClick={openReport}>查看审查详情</button>
    </div>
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
    {active&&message&&<StopDialog cycle={cycle} message={message} dismiss={dismiss} primary={primary}/>}
  </footer>;
  return {metadata,progress:progress||result,hud};
}
