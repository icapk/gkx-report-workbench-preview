import React, {useEffect, useState} from 'react';
import {ConfirmedOutline} from './ConfirmedOutline.jsx';
import {archiveOutline} from './archiveOutline.js';

const paths = {
  panel:'M15 3v18 M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z',
  shield:'m12 3 8 3v5c0 5-3 8-8 10-5-2-8-5-8-10V6z M8.5 11.5l2.5 2.5 4.5-5', right:'m9 5 7 7-7 7', down:'m6 9 6 6 6-6', bottom:'M12 5v14m-7-7 7 7 7-7', check:'m4 12 5 5L20 6',
  file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8M8 17h6',
  download:'M12 3v12m-5-5 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3',
  layers:'m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5',
  template:'M3 3h18v6H3zM3 12h8v9H3zM14 12h7v9h-7z'
};
export function Icon({name,size=16}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
function ConfirmedItems({title,items}) {
  const [open,setOpen]=useState(false);
  return <div className="pg" data-done="" data-open={open?'':undefined}>
    <button type="button" className="pg-head" aria-expanded={open} onClick={()=>setOpen(!open)}>
      <span className="pg-title">{title}</span><span className="pg-meta">{items.length} 项</span><span className="ico chev"><Icon name="down"/></span>
    </button>
    <div className="pg-body" aria-hidden={!open}><div><ol className="l3-list">{items.map((item,i)=><li className="l3-item" key={i}><div className="l3-row"><span className="ev">{item}</span></div></li>)}</ol></div></div>
  </div>;
}
function Files({items}) {
  return <div className="u-files">{items.map((name,i)=><div className="tile" key={i}><span className="ti"><Icon name="file"/></span><span className="tt"><span className="tn">{name}</span></span></div>)}</div>;
}
export function ArchiveConversation({report,writing,review}) {
  const saved=Array.isArray(report.history)?report.history.filter(entry=>entry&&(entry.text||entry.title||entry.items?.length)):[];
  const prompt=writing?.prompt;
  const messages=saved.length?saved:prompt && prompt!==report.title?[{role:'user',title:'写作需求',text:prompt}]:[];
  const lastOutline=messages.map(m=>m.title).lastIndexOf('已确认报告大纲');
  const submissions=[...(review.previous||[]),review].filter(task=>task.task>1&&(task.note||task.materials?.length));
  return <>
    {!messages.length&&<div className="a-turn"><p className="ptext">此报告未保存写作对话记录。</p></div>}
    {messages.map((entry,i)=>{
      if (i===messages.length-1 && entry.role==='assistant' && entry.title==='报告已生成' && (!entry.text || entry.text===report.title) && !entry.items?.length) return null;
      const items=(Array.isArray(entry.items)?entry.items:[]).filter(item=>typeof item==='string');
      const user=entry.role==='user',request=entry.title?.endsWith('写作需求');
      if (entry.title==='已确认报告大纲') {
        const outline=archiveOutline(report,writing,entry,i===lastOutline);
        return <div className="a-turn" key={i}><ConfirmedOutline outline={outline}/></div>;
      }
      if(user && !entry.text && items.length) return <div key={i} className="a-turn" aria-label="用户确认记录"><ConfirmedItems title={entry.title||'确认内容'} items={items}/></div>;
      return <div key={i} className={user?'u-turn':'a-turn'} aria-label={user?'用户':'智能助手'}>
        {user && items.length>0 && <Files items={items}/>}
        {entry.title && !request && entry.title!==entry.text && (user?<div className="u-meta">{entry.title}</div>:<div className="pg" data-done=""><div className="pg-head"><span className="pg-title">{entry.title}</span></div></div>)}
        {entry.text && !(entry.title==='报告已生成' && entry.text===report.title) && <p className={user?'bubble':'ptext'}>{entry.text}</p>}
        {!user && items.length>0 && <ConfirmedItems title={entry.title||'相关内容'} items={items}/>}
        {request && (report.type||writing?.template) && <div className="u-meta">
          {report.type&&<span className="mi"><Icon name="layers" size={14}/>{report.type}</span>}
          {writing?.template&&<span className="mi"><Icon name="template" size={14}/>{writing.template}</span>}
        </div>}
      </div>;
    })}
    {lastOutline===-1 && writing?.definition?.outlineConfirmed && writing.definition.outline?.length>0 &&
      <div className="a-turn"><ConfirmedOutline outline={archiveOutline(report,writing,{},true)}/></div>}
    {submissions.map(task=><div className="u-turn" key={task.task} aria-label="用户补充写作要求">
      {task.materials?.length>0&&<Files items={task.materials}/>}
      {task.note&&<p className="bubble">{task.note}</p>}
    </div>)}
  </>;
}

export function ArchiveFile({model,review,finished,openReport}) {
  const [hover,setHover]=useState(false),[focus,setFocus]=useState(false);
  const [downloadState,setDownloadState]=useState('idle');
  useEffect(()=>{
    if(downloadState!=='done')return;
    const timer=setTimeout(()=>setDownloadState('idle'),1600);
    return ()=>clearTimeout(timer);
  },[downloadState]);
  async function download(){
    try {
      const url=new URL('../assets/research-review.js?v=2d7d02850e33',document.baseURI);
      const {markdownFromReport}=await import(url.href);
      const content=markdownFromReport({title:model.title,html:review.html});
      const file=URL.createObjectURL(new Blob([content],{type:'text/markdown;charset=utf-8'}));
      const a=document.createElement('a');a.href=file;a.download=model.title+'.md';
      document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(file),1000);
      setDownloadState('done');
    } catch {setDownloadState('error');}
  }
  const downloadLabel=downloadState==='error'?'下载失败，请重试':downloadState==='done'?'已开始下载':'下载 Markdown';
  return <div className="card" onPointerEnter={e=>setHover(e.pointerType==='mouse')} onPointerLeave={()=>setHover(false)}
    onFocus={e=>setFocus(e.target.matches(':focus-visible'))} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false);}}>
    <span className="ci"><report-hover-icon aria-hidden="true" expanded={hover||focus?'':undefined}/></span>
    <button type="button" className="cx card-open" disabled={!finished} aria-label={'打开报告：'+model.title} onClick={openReport}>
      <span className="ct">{model.title}</span><span className="cm">{finished?'成稿':'报告初稿'} · {review.version} · {window.GkxQR2Data.status[review.phase]}</span>
    </button>
    {finished&&<button type="button" className="cb" aria-label={downloadLabel} title={downloadLabel} onClick={download}><Icon name={downloadState==='done'?'check':'download'}/></button>}
  </div>;
}

export function ArchiveTabs({tab,change,count}) {
  function onKeyDown(event) {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const next=event.key==='Home'?'chat':event.key==='End'?'materials':tab==='chat'?'materials':'chat';
    change(next);event.currentTarget.querySelector('#qr-tab-'+next)?.focus();
  }
  return <div className="side-tabs" role="tablist" aria-label="卡片内容" onKeyDown={onKeyDown}>
    {['chat','materials'].map(key=><button className="stab" type="button" key={key}
      role="tab" id={'qr-tab-'+key} aria-controls={'qr-panel-'+key} aria-selected={tab===key}
      tabIndex={tab===key?0:-1} onClick={()=>change(key)}>
      {key==='chat'?'对话':'可用材料'}{key==='materials' && count>0 && <b className="num">{count}</b>}
    </button>)}
  </div>;
}
