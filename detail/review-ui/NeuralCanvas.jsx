import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {sourceSlots,reviewChecks} from './reviewModel.js';

const clamp = value => Math.max(0, Math.min(1,value));
export function NeuralCanvas({model, prompt, review, affected, selected, onSelect, children}) {
  const stage=useRef(null), canvas=useRef(null), labels=useRef(null), renderer=useRef(null), resetButton=useRef(null);
  const current=useRef(null), hover=useRef(null), manualWide=useRef(null);
  const reviewing=review.phase==='reviewing'||review.phase==='rewriting';
  const visibleSelection=selected==='rv' && !reviewing ? null : selected;
  current.current={review,affected,selected:visibleSelection};
  const sources=useMemo(()=>sourceSlots(model.sources),[model]);
  const groups=useMemo(()=>model.groups.filter(group=>sources.some(s=>s.group===group.id)),[model,sources]);
  const nodes=useMemo(()=>[
    ...(prompt?[{id:'in',name:'研究需求',kind:'requirement'}]:[]),
    ...model.chapters.map((ch,i)=>({id:ch.id,name:ch.name,kind:'chapter',number:i+1})),
    ...sources.map(s=>({...s,kind:'source'})),
    ...model.fields.slice(0,8).map((f,i)=>({id:'q'+(i+1),name:f.name,kind:'requirement'})),
    ...groups.map(g=>{const extra=model.sources.filter(s=>s.group===g.id).length-sources.filter(s=>s.group===g.id).length;
      return {id:'D:'+g.id,name:g.name+(extra?' +'+extra:''),kind:'group'};}),
    {id:'rep',name:'报告初稿',kind:'report'},{id:'rv',name:'质量审查',kind:'review'}
  ],[model,sources,groups,prompt]);

  useLayoutEffect(()=>{
    const area=stage.current, box=area.getBoundingClientRect();
    const spec={reqs:Math.min(8,model.fields.length),sources,groups,
      chapters:model.chapters.map(ch=>({id:ch.id,sections:ch.children.length})),
      tail:{review:'rv'},wide:box.width>box.height*1.15,view:{w:box.width,h:box.height}};
    const viz=window.VIZ.create(canvas.current,spec);renderer.current=viz;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const entries=Object.values(viz.layout().N);
    const elements=[...labels.current.querySelectorAll('[data-network-node]')];
    const delays=new Map();
    for(const n of entries) {
      const arm=n.arm==='S'||n.arm==='C';
      let delay=arm?0.08+Math.min(1.25,n.u)*0.48:0.08;
      if(n.kind==='dot')delay=0.32+Number(n.id.split('.')[0].slice(1))/Math.max(1,model.chapters.length)*0.4;
      if(n.kind==='rep')delay=.78;
      delays.set(n.id, delay);
    }
    const clock=performance.now(); let last=clock, raf=0, drag=null, visible=true;
    function resize() {
      const r=area.getBoundingClientRect();
      if(r.width<1||r.height<1)return;
      viz.resize(r.width,r.height,Math.min(2,window.devicePixelRatio||1));
      viz.orient(manualWide.current ?? ((r.width-96)/Math.max(1,r.height-252)>(viz.wide?1.1:1.2)),motion.matches);
      schedule();
    }
    let prevPhase='',phaseAt=clock,reviewNodeRound=null,reviewNodeStart=clock;
    function frame(now) {
      raf=0;
      const {review:s,affected,selected}=current.current;
      const live=window.QualityCycle.running(s);
      const checking=s.phase==='reviewing'||s.phase==='rewriting';
      const round=checking?s.task+':'+s.round:null;
      if(round!==reviewNodeRound){reviewNodeRound=round;reviewNodeStart=now;}
      const phaseKey=[s.task,s.round,s.phase,s.checked].join('/');
      if(prevPhase!==phaseKey){prevPhase=phaseKey;phaseAt=now;}
      const reduced=motion.matches, t=reduced?0:(now-clock)/1000;
      const node={},hl={},keep={core:1},marks=[],flows=[],lg={},focus=hover.current||selected;
      const elapsed=(now-phaseAt)/1000;
      for(const n of entries){
        const growth=(!sources.length && n.kind==='relay' && n.arm==='S') || (n.id==='in' && !prompt) ? 0 :
          reduced?1:clamp((t-delays.get(n.id))/.27);
        node[n.id]={g:growth,lg:growth,st:3};
        if(n.kind==='ch'&&affected.includes(n.id))node[n.id].flag=1;
        if(n.kind==='ch')node[n.id].ring=0;
      }
      const reviewGrowth=checking?(reduced?1:clamp((now-reviewNodeStart)/270)):0;
      node.rv={g:reviewGrowth,lg:reviewGrowth,st:2,on:checking};
      node.rep.glint=!reduced && elapsed<.7 && s.phase!=='reviewing'?1-elapsed/.7:0;
      function path(from,to,warning=false,pulse=false) {
        const route=viz.chain(from,to);if(route.length<2)return;
        route.forEach(id=>{keep[id]=1;});
        if(pulse && !reduced)flows.push({n:route,warn:warning});
        else marks.push({n:route,c:warning?1:0,dash:warning,nodot:true});
      }
      if(checking) {
        const submit=!s.checked && elapsed<.45;
        path(submit?'rep':'rv',submit?'rv':'rep',false,true);
      }
      if(live && affected.length && s.checked)path('rep',affected[0],true,true);
      if(focus) {
        keep[focus]=hl[focus]=1;
        if(checking && (focus==='rv'||focus==='rep')){path('rep','rv');if(focus==='rv')affected.forEach(ch=>path('rep',ch,true));}
        const ch=model.chapters.find(ch=>ch.id===focus);
        if(ch){path(ch.id,'rep');ch.sources.filter(id=>node[id]).forEach(id=>path(id,ch.id));}
        const source=sources.find(item=>item.id===focus);
        if(source){path('core',source.id);source.chapters.forEach(id=>path(source.id,id));}
      }
      viz.frame({node,lg,flows,hl,keep,marks,markMap:keep,fresh:{},dim:focus?0.55:0,
        t,dt:Math.min(.08,(now-last)/1000),jump:last===clock,reduce:reduced,mode:live?'running':'done',
        wake:1,pulse:live?elapsed:-1,burst:-1,dust:reduced?1:clamp(t),lean:checking?['rv','rep']:live?['rep']:[]});
      last=now;
      resetButton.current.hidden=!selected && !viz.moved() && manualWide.current===null;
      elements.forEach(el=>{
        const id=el.dataset.networkNode,p=viz.pos[id];
        if(!p)return;
        el.style.transform='translate('+Math.round(p.x)+'px,'+Math.round(p.y)+'px)';
        el.style.visibility=node[id].g>.45?'visible':'hidden';
        el.dataset.side=viz.meta[id]?.side||'';
        if(id==='rv') el.dataset.peekSide=p.x>area.clientWidth-205?'left':'right';
      });
      if(!reduced) schedule();
    }
    function schedule(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}
    function wheel(e){e.preventDefault();const r=area.getBoundingClientRect();viz.zoom(Math.exp(-clampWheel(e.deltaY)*.0015),e.clientX-r.left,e.clientY-r.top);schedule();}
    function clampWheel(delta){return Math.max(-240,Math.min(240,delta));}
    function down(e){if(e.button!==0||e.target.closest('button,aside,footer,header'))return;drag={x:e.clientX,y:e.clientY};area.setPointerCapture(e.pointerId);}
    function move(e){if(!drag)return;viz.pan(e.clientX-drag.x,e.clientY-drag.y);drag={x:e.clientX,y:e.clientY};schedule();}
    function up(){drag=null;}
    function visibility(){if(document.hidden){cancelAnimationFrame(raf);raf=0;}else schedule();}
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(area);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0;}else schedule();});observer.observe(area);
    area.addEventListener('wheel',wheel,{passive:false});area.addEventListener('pointerdown',down);
    area.addEventListener('pointermove',move);area.addEventListener('lostpointercapture',up);
    document.addEventListener('visibilitychange',visibility);motion.addEventListener('change',schedule);
    function key(e) {
      if(e.key.toLowerCase()!=='h'||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,[contenteditable=true]'))return;
      manualWide.current=!viz.wide;viz.orient(manualWide.current,motion.matches);schedule();
    }
    document.addEventListener('keydown',key);
    const redraw=()=>schedule();
    area.addEventListener('neural-state',redraw);
    resize();
    return ()=>{cancelAnimationFrame(raf);renderer.current=null;resizeObserver.disconnect();observer.disconnect();
      area.removeEventListener('wheel',wheel);area.removeEventListener('pointerdown',down);area.removeEventListener('pointermove',move);
      area.removeEventListener('lostpointercapture',up);document.removeEventListener('visibilitychange',visibility);
      motion.removeEventListener('change',schedule);area.removeEventListener('neural-state',redraw);document.removeEventListener('keydown',key);};
  },[model,groups,sources,prompt]);

  useLayoutEffect(()=>{
    if(!reviewing && hover.current==='rv')hover.current=null;
    if(!reviewing && selected==='rv')onSelect(null);
    stage.current.dispatchEvent(new Event('neural-state'));
  },[review,reviewing,selected,affected,onSelect]);
  useLayoutEffect(()=>{
    const viz=renderer.current;
    if(!viz)return;
    const scale=viz.scale()/viz.view().z;
    viz.focusOn(visibleSelection && viz.layout().N[visibleSelection] && !visibleSelection.startsWith('D:') ? visibleSelection : null,visibleSelection?.startsWith('c') ? Math.max(scale,145) : scale);
    viz.resetView(true);stage.current.dispatchEvent(new Event('neural-state'));
  },[model,visibleSelection]);
  function point(id){hover.current=id;stage.current?.dispatchEvent(new Event('neural-state'));}
  function pick(id) {
    if(id==='rv' && !reviewing)return;
    const next=id===selected?null:id;
    onSelect(next);
  }
  const done=window.QualityCycle.delivered(review);
  return <div className="qr-stage" ref={stage} aria-label="报告神经网络图谱">
    <canvas ref={canvas} aria-hidden="true"/>
    <div className="qr-labels" ref={labels}>
      {nodes.map(n=>{const title=n.id==='rep' && done?'成稿':n.name;
        return <button key={n.id} type="button" className={'qr-node qr-'+n.kind} data-network-node={n.id}
          hidden={n.id==='rv' && !reviewing}
          data-selected={selected===n.id||undefined} aria-label={title} title={title}
          onPointerEnter={()=>point(n.id)} onPointerLeave={()=>point(null)} onFocus={()=>point(n.id)} onBlur={()=>point(null)}
          onClick={()=>pick(n.id)}>
          {n.number&&<span className="qr-number">{n.number}</span>}
          <span className="qr-label">{title}{n.id==='rv' && reviewing && <small>{review.phase==='rewriting'?'退回修改':'已查 '+review.checked+' / '+window.GkxQR2Data.rules.length+' 项'}</small>}
            {n.id==='rep'&&<small>{review.version}</small>}</span>
          {n.id==='rv' && reviewing && <span className="qr-peek" aria-hidden="true">{reviewChecks(review).map(c=><span key={c.id} data-state={c.status}>{c.name}<em>{c.label}</em></span>)}</span>}
        </button>;})}
    </div>
    <button type="button" ref={resetButton} className="qr-reset" hidden onClick={()=>{
      onSelect(null);manualWide.current=null;
      const r=stage.current.getBoundingClientRect();
      renderer.current.orient((r.width-96)/Math.max(1,r.height-252)>1.2,matchMedia('(prefers-reduced-motion: reduce)').matches);
      renderer.current.focusOn(null);renderer.current.resetView(true);stage.current.dispatchEvent(new Event('neural-state'));
    }}>回到全图</button>
    {children}
  </div>;
}
