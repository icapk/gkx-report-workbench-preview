// S1 subscribes to its own report. The original canvas is shared by other editions.
(() => {
  let pendingReport;
  function takePending(id) {
    const requested=pendingReport===id;
    pendingReport=undefined;
    return requested;
  }
  const rules=['委托完成','引用可回查','事实与数据准确','关键计算正确','证据支撑结论和建议','全文口径一致'];
  const name=s=>({incomplete:'审查未完成',reviewing:'正在质量审查',rewriting:'已退回初稿修改',continuing:'正在续写初稿',
    passed:'审查通过，成稿已交付',failed:'成稿已交付 · 质审未通过'})[s.phase];
  const nodes=window.QualityCycle.stages;
  const taskLabel=s=>s.task>1?'第 '+(s.task-1)+' 次续写':'首次写作';
  function info(s) {
    if(s.phase==='incomplete')return s.reason;
    if(s.phase==='continuing')return '正在根据补充材料续写关联章节，新稿保存后自动送审';
    if(s.phase==='reviewing')return '已检查 '+s.checked+' / 6 项　·　正在核查「'+rules[s.checked]+'」';
    if(s.phase==='rewriting')return '正在修改 '+s.chosen.length+' 项问题，保存后自动送审';
    if(s.phase==='failed')return '仍有 '+s.issues.filter(i=>!i.resolved).length+' 项未解决，可补充材料后续写';
    return s.issues.length?'共审查 '+s.round+' 轮，'+s.issues.length+' 项问题均已解决':'六项审查已完成，未发现问题';
  }
  // A report opened from history may have no original canvas. Use its
  // draft as the anchor, with rule details kept in the review panel.
  function reviewMap(panel,title) {
    const map=document.createElement('div');
    map.className='qnet-map';
    map.innerHTML='<h3></h3><div class="qnet-hub"><b>报告初稿</b><small></small></div>';
    map.querySelector('h3').textContent=title;
    panel.prepend(map);
    return s=>{map.querySelector('.qnet-hub small').textContent=s.version;};
  }

  // The same subsection may occur in different chapters. Locate the paragraph
  // in the reviewed version, then resolve its parent against the writing outline.
  function rewriteChapters(s,doc) {
    if (s.phase!=='rewriting') return [];
    const content=doc.createElement('template');
    content.innerHTML=s.html;
    const blocks=content.content.querySelectorAll('h1,h2,h3,h4,p');
    const chapters=doc.defaultView.Core?.CHAPTERS || [];
    const result=new Set();
    for (const issue of s.issues.filter(i=>s.chosen.includes(i.id))) {
      let i=issue.index;
      while(i>=0 && blocks[i]?.tagName!=='H2')i--;
      const heading=blocks[i]?.textContent.trim();
      const matches=chapters.filter(c=>c.name===heading);
      if(matches.length===1)result.add(matches[0].id);
    }
    return [...result].map(id=>doc.getElementById('nodes').querySelector('[data-id="'+id+'"]')).filter(Boolean);
  }

  // Match the two logarithmic arms in agent-visualization/engine.js (armR,
  // armPt and spine). The pitch tapers after u=1.1. Keep this adjustment
  // local to S1; no second viewport transform or changes to the shared view.
  const degree=Math.PI/180, turn=150*degree, rootRadius=.78;
  const pitch=Math.log(3.05/rootRadius), outerPitch=turn*.25;
  function radiusAt(u){
    const t=Math.min(.4,Math.max(0,u-1.1));
    return rootRadius*Math.exp(pitch*u-(pitch-outerPitch)*(t*t/.8+Math.max(0,u-1.5)));
  }
  function tangent(theta,u) {
    const t=Math.min(1,Math.max(0,(u-1.1)/.4));
    return theta+Math.atan2(turn,pitch+(outerPitch-pitch)*t);
  }
  function segment(p,q){
    const h=Math.hypot(q.x-p.x,q.y-p.y)/3;
    const x1=p.x+Math.cos(p.tangent)*h, y1=p.y+Math.sin(p.tangent)*h;
    const x2=q.x-Math.cos(q.tangent)*h, y2=q.y-Math.sin(q.tangent)*h;
    return 'M'+p.x+','+p.y+' C'+x1+' '+y1+' '+x2+' '+y2+' '+q.x+' '+q.y;
  }

  function continuation(start,hub,camera,count){
    const dx=start.x-hub.x,dy=start.y-hub.y;
    const bearing=Math.atan2(dy,dx),rotation=88*degree*camera.rot;
    const u0=((bearing+rotation+62*degree+2*Math.PI)%(2*Math.PI))/turn;
    const scale=Math.hypot(dx,dy)/radiusAt(u0);
    // Short steps keep the original outward sweep and don't change on zoom.
    const stride=Math.min(.094,Math.max(.060,(.98-u0)/2));
    const path=[{...start,tangent:tangent(bearing,u0)}];
    for(let i=1;i<=count;i++){
      const u=u0+stride*i;
      const angle=bearing+turn*(u-u0),r=radiusAt(u)*scale;
      path.push({x:hub.x+r*Math.cos(angle),y:hub.y+r*Math.sin(angle),tangent:tangent(angle,u)});
    }
    // The source spine ends at its sixth relay (u=.97). Continue only its
    // stroke, without inventing sources or duplicating review steps.
    let opposite='';
    if(u0+stride*count>.97){
      const theta=118*degree-rotation+.97*turn;
      const r=camera.scale*rootRadius*Math.pow(3/rootRadius,.97);
      const source={x:hub.x+r*Math.cos(theta),y:hub.y+r*Math.sin(theta),
        tangent:theta+Math.atan2(turn,Math.log(3/rootRadius))};
      const tip=path.at(-1);
      opposite=segment(source,{x:2*hub.x-tip.x,y:2*hub.y-tip.y,tangent:tip.tangent+Math.PI});
    }
    return {path,opposite};
  }

  // The trail is inside S1's own graph viewport. The shared engine already
  // projects the original nodes for pan, zoom and outline changes.
  function createTrail(stage,standalone,open,panel) {
    const doc=stage.ownerDocument;
    const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','review-trail');
    svg.setAttribute('aria-label','稿件审查过程');
    const ns=svg.namespaceURI;
    const make=(parent,tag,attrs={})=>{
      const e=doc.createElementNS(ns,tag);
      for (const [key,value] of Object.entries(attrs))e.setAttribute(key,value);
      parent.append(e);
      return e;
    };
    const root=standalone?stage:stage.querySelector('#nodes');
    const draft=root.querySelector(standalone?'.qnet-hub':'[data-id="rep"]');
    const core=standalone?null:root.querySelector('[data-id="core"]');
    const drawer=standalone?null:doc.getElementById('side');
    if(!draft||(!standalone&&!core))return;
    const defs=make(svg,'defs');
    for(const [type,stops] of [
      ['bead',[[0,1],[.16,.96],[.34,.92],[.62,.3],[1,0]]],
      ['glow',[[0,1],[.25,.78],[.5,.36],[.75,.09],[1,0]]]
    ]){
      const gradient=make(defs,'radialGradient',{id:'trail-blue-'+type});
      for(const [offset,opacity] of stops)make(gradient,'stop',{
        offset,'stop-color':type==='bead'&&offset<.3?'#fff':'#246cfc','stop-opacity':opacity
      });
    }
    stage.append(svg);
    const balance=standalone?null:make(svg,'path',{class:'trail-balance'});
    const sourceTip=standalone?null:make(svg,'circle',{class:'source-tip',r:2});
    const links=make(svg,'g'),points=make(svg,'g');
    const parts=new Map();
    let chapters=[], previous='';
    function node(key) {
      const line=make(links,'path',{class:'trail-line'});
      const light=make(links,'path',{class:'trail-light',pathLength:100});
      const arrow=make(links,'path',{class:'trail-arrow',d:'M-3 -3 L0 0 L-3 3'});
      const group=make(points,'g',{class:'trail-stop','data-step':key,role:'button',tabindex:0});
      const dot=make(group,'g',{class:'trail-dot'});
      make(dot,'circle',{r:11,fill:'transparent'});
      const glow=make(dot,'circle',{class:'trail-glow'});
      const rays=make(dot,'path',{class:'trail-rays'});
      const star=make(dot,'circle',{class:'trail-star'});
      const title=make(group,'text');
      const sub=make(group,'title');
      const activate=()=>{if(group.getAttribute('aria-disabled')!=='true')open(key);};
      group.addEventListener('click',activate);
      group.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}
      });
      return {group,title,sub,line,light,arrow,glow,star,rays};
    }
    function update(s) {
      const [initial,review,final]=nodes(s);
      const returning=s.phase==='rewriting';
      draft.dataset.reviewState=initial.state;
      svg.dataset.flow=returning?'return':s.phase==='reviewing'?'review':final.state==='done'?'deliver':'idle';
      for(const {key,title,status,state} of [review,final]) {
        if(!parts.has(key))parts.set(key,node(key));
        const n=parts.get(key);
        const pending=key==='final' && state==='pending';
        const sending=key==='review' && (returning||state==='active');
        n.group.dataset.state=n.line.dataset.state=state;
        n.light.dataset.state=sending?'active':key==='final'&&!pending?'delivered':'idle';
        n.light.classList.toggle('reverse',key==='review' && returning);
        n.arrow.style.display=sending?'':'none';
        n.group.setAttribute('aria-disabled',String(pending));
        n.group.setAttribute('tabindex',pending?'-1':'0');
        const action=state==='blocked'?'查看未解决问题':'查看报告';
        n.group.setAttribute('aria-label',title+' · '+status+(pending?'':'，'+action));
        n.title.textContent=title;
        n.sub.textContent=title+' · '+status;
        const bright=state==='active'||(key==='final'&&!pending);
        n.glow.setAttribute('r',bright?22:12);
        n.star.setAttribute('r',bright?6.8:5.5);
        const length=bright?18:10;
        n.rays.setAttribute('d','M-'+length+' 0H'+length+' M0 -'+length*.66+'V'+length*.66);
      }
      for(const el of chapters)delete el.dataset.rewriting;
      chapters=standalone?[]:rewriteChapters(s,doc);
      for(const el of chapters)el.dataset.rewriting='true';
      previous='';
      layout();
    }

    const centre=(el,b)=>{
      const r=el.getBoundingClientRect();
      return {x:r.left+r.width/2-b.left,y:r.top+r.height/2-b.top};
    };
    function layout() {
      const box=svg.getBoundingClientRect();
      if(!box.width||!box.height||!parts.size)return;
      const start=centre(draft,box);
      const hub=core?centre(core,box):{x:start.x,y:start.y-1};
      const right=drawer&&!drawer.hasAttribute('data-fold')
        ? Math.min(box.width,drawer.getBoundingClientRect().left-box.left) : box.width;
      const signature=[right,start.x,start.y,hub.x,hub.y,box.width,box.height,parts.size].join(',');
      if(signature===previous)return;
      previous=signature;
      // Local axes rotate and scale with the original core → report vector.
      const dx=start.x-hub.x,dy=start.y-hub.y;
      const radius=Math.hypot(dx,dy);
      const narrow=!standalone && radius<235;
      const compact=!standalone && (radius<167 || right<380);
      if(compact!==svg.hasAttribute('data-compact'))svg.toggleAttribute('data-compact',compact);
      let locations=[start];
      if(standalone){
        const span=Math.min(box.width*.28,290);
        locations[0]={x:start.x,y:start.y,tangent:-.30};
        locations.push({x:start.x+span,y:start.y-span*.15,tangent:0},
          {x:start.x+span*2,y:start.y,tangent:.30});
      }else{
        const curve=continuation(start,hub,doc.defaultView.AgentViz.info(),parts.size);
        locations=curve.path;
        // The short outline sometimes ends directly above the status text.
        // Keep the curve fixed and use the remaining margin for the footer.
        panel.toggleAttribute('data-low',locations.at(-1).y>box.height-121);
        balance.setAttribute('d',curve.opposite);
        sourceTip.style.display=curve.opposite?'':'none';
        sourceTip.setAttribute('cx',2*hub.x-locations.at(-1).x);
        sourceTip.setAttribute('cy',2*hub.y-locations.at(-1).y);
        const direction=start.x>=right || start.x<0?'outside':Math.abs(dx)>Math.abs(dy)?'wide':'tall';
        if(draft.dataset.orbit!==direction)draft.dataset.orbit=direction;
      }
      let i=0,labelY=start.y;
      for(const [key,n] of parts){
        const p=locations[i],q=locations[i+1];
        const path=segment(p,q);
        n.line.setAttribute('d',path);
        n.light.setAttribute('d',path);
        if(key==='review'){
          // One arrow on the original segment, reversed on every rejection.
          const length=n.line.getTotalLength();
          const mid=n.line.getPointAtLength(length/2);
          const next=n.line.getPointAtLength(length/2+1);
          const angle=Math.atan2(next.y-mid.y,next.x-mid.x)/degree+(svg.dataset.flow==='return'?180:0);
          n.arrow.setAttribute('transform','translate('+mid.x+' '+mid.y+') rotate('+angle+')');
        }
        n.group.setAttribute('transform','translate('+q.x+' '+q.y+')');
        const vertical=!standalone && Math.abs(dx)>Math.abs(dy);
        let anchor='middle',tx=0,ty=21;
        if(vertical){
          const gap=narrow?12:17;
          const outside=q.x<n.title.textContent.length*12+gap;
          anchor=outside?'start':'end';
          tx=outside?gap:Math.min(-gap,right-q.x-5);
          // Keep labels legible on a short outline without deflecting the arm.
          labelY=Math.max(q.y,labelY+(compact?16:19));
          ty=labelY-q.y+4;
        }else if(!standalone && dx>.25*dy){
          const outer=compact && i%2;
          anchor=outer?'start':'end';
          tx=outer?13:-14;ty=outer?10:-2;
        }else if(!standalone){
          // On a narrow canvas the arm points left, so label above and below.
          ty=i%2?-14:22;
          if(i<2){anchor='start';tx=-5;}
          else {anchor='end';tx=5;}
        }
        n.title.setAttribute('text-anchor',anchor);
        n.title.setAttribute('x',tx);n.title.setAttribute('y',ty);
        i++;
      }
    }
    const obs=new MutationObserver(layout);
    if(!standalone)for(const el of [draft,core])obs.observe(el,{attributes:true,attributeFilter:['style']});
    const resize=new ResizeObserver(layout);resize.observe(stage);
    return {update,remove(){
      obs.disconnect();resize.disconnect();svg.remove();delete draft.dataset.orbit;delete draft.dataset.reviewState;
      for(const el of chapters)delete el.dataset.rewriting;
    }};
  }

  function attach(frame,launch,onChange) {
    const standalone=launch.agentVisualization==='review-only';
    const doc=standalone?document:frame.contentDocument,stage=standalone?frame:doc?.getElementById('stage');
    const api=window.sessionReports,report=api.getReport(launch.sessionId);
    if(!stage||!report||report.revision!==launch.runId)return;
    const host=standalone?frame:frame.parentElement;
    const cycle=window.QualityCycle.connect(report,launch.sessionId);
    const panel=document.createElement('section');
    panel.className='qnet';
    panel.setAttribute('aria-label','合稿与质量审查');
    panel.innerHTML='<footer><div class="qnet-action"><h2 aria-live="polite"></h2><button type="button">查看报告 ›</button></div><p></p></footer>';
    host.append(panel);
    const drawMap=standalone?reviewMap(panel,report.title):null;
    const style=doc.createElement('style');
    style.textContent=`
      #stage,#stage .nodes{-webkit-user-select:none;user-select:none}
      @container (max-width:835px){#stage #camBtn{bottom:auto;top:72px;left:10px}}
      #stage:has(.review-trail[data-compact]) #nodes :is([data-kind=ch],[data-kind=src]):not(:hover):not(:focus-visible) .n-label{opacity:0}
      .review-trail{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;z-index:3;pointer-events:none}
      .review-trail path{fill:none;stroke-linecap:round;stroke-linejoin:round}
      .review-trail .trail-line{stroke:#2454f4;stroke-width:1;opacity:.40}
      .review-trail .trail-balance{stroke:#248cfc;stroke-width:1;opacity:.36}
      .source-tip{fill:#488cff;opacity:.55;filter:drop-shadow(0 0 3px #488cff)}
      .review-trail .trail-light{display:none;stroke:#165dff;stroke-width:1.8;stroke-dasharray:9 106;filter:drop-shadow(0 0 2px #487fff)}
      .review-trail .trail-light[data-state=active]{display:block;animation:trail-flow 1.4s linear infinite}
      .review-trail .trail-light.reverse{animation-direction:reverse}
      .review-trail .trail-light[data-state=delivered]{display:block;animation:trail-flow .85s linear forwards}
      .review-trail .trail-arrow{stroke:#165dff;stroke-width:1.5;pointer-events:none}
      .review-trail .trail-line[data-state=pending]{stroke-dasharray:3 4;opacity:.28}
      .review-trail[data-flow=return] .trail-line{stroke-dasharray:none}
      .review-trail .trail-stop{pointer-events:visiblePainted;cursor:pointer;outline:none}
      .trail-stop .trail-glow{fill:url(#trail-blue-glow);opacity:.57}
      .trail-stop .trail-star{fill:url(#trail-blue-bead)}
      .trail-stop .trail-rays{stroke:#246cfc;stroke-width:.65;opacity:.23}
      .trail-stop[data-state=active] .trail-glow,.trail-stop[data-step=final][data-state=done] .trail-glow{animation:trail-pulse 1.9s ease-in-out infinite;opacity:.9}
      .review-trail .trail-stop[aria-disabled=true]{opacity:.42;pointer-events:none}
      .review-trail .trail-stop[aria-disabled=true] *{pointer-events:none}
      #nodes [data-id=rep][data-review-state=active] .n-label b{color:#165dff}
      #nodes [data-id=rep][data-review-state=active]::after{content:"";position:absolute;inset:0;background:radial-gradient(#fff 3%,#246cfc66 16%,transparent 70%);animation:trail-beat 1.5s ease-out infinite;pointer-events:none}
      .trail-dot{animation:trail-appear .35s ease-out both}
      .trail-stop:focus-visible .trail-glow,.trail-stop:hover .trail-glow{opacity:1}
      .trail-stop text{font:500 12px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;fill:#1d2129;stroke:#fff;stroke-width:3;stroke-linejoin:round;paint-order:stroke;user-select:none}
      .trail-stop:is([data-state=active],:hover,:focus-visible) text{fill:#165dff}
      .review-trail[data-compact] text{font-size:11px}
      #nodes [data-id=rep][data-orbit=outside] .n-label{opacity:0}
      #nodes [data-id=rep][data-orbit=wide] .n-label{top:50%;left:auto;right:100%;transform:translateY(-50%)}
      #nodes [data-id=rep][data-orbit=tall] .n-label{top:50%;left:100%;transform:translateY(-50%)}
      #nodes [data-rewriting] .n-num{color:#165dff;font-weight:600}
      #nodes [data-rewriting]::after{content:"";position:absolute;inset:3px;border:1px solid #488cff;border-radius:50%;box-shadow:0 0 8px #488cff80;animation:trail-beat 1.6s ease-out infinite}
      @keyframes trail-pulse{50%{opacity:.56}}
      @keyframes trail-appear{from{opacity:0;transform:scale(.35)}to{opacity:1;transform:scale(1)}}
      @keyframes trail-flow{from{stroke-dashoffset:4}to{stroke-dashoffset:-110}}
      @keyframes trail-beat{0%{transform:scale(.68);opacity:1}100%{transform:scale(1.55);opacity:.12}}
      @media(prefers-reduced-motion:reduce){.review-trail path,.review-trail .trail-dot,.review-trail .trail-glow,#nodes [data-rewriting]::after{animation:none}}
      #stage #now,#stage .hint,#hist .a-turn .closing,#hist .a-turn .smr,#hist .a-turn .cb,#stage #outs {display:none!important}
      #stage #stats>div:nth-child(4){display:none}
      .q-message {margin:16px 0 8px;padding:16px;color:#253650;border:1px solid #d6e3ff;border-radius:12px;background:linear-gradient(135deg,#f4f8ff,#fff);font:14px/1.65 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
      .q-message strong {font-size:15px;display:flex;align-items:center;gap:8px}
      .q-message strong:before {content:"";height:8px;width:8px;border-radius:50%;box-shadow:0 0 0 4px #e2ecff;background:#165dff}
      .q-message small{font-size:13px;color:#5e708d;display:block;margin:4px 0 8px}
      .q-message progress{display:block;width:100%;height:6px;accent-color:#356fff;margin:10px 0}
      .q-message p{margin:5px 0}
      .q-message button{font:inherit;font-size:13px;padding:0;border:none;background:none;cursor:pointer;color:#235cdb}
    `;
    doc.head.append(style);
    const side=doc.getElementById('side'),hist=doc.getElementById('hist');
    const card=doc.createElement('section');
    card.className='q-message';
    const topButton=panel.querySelector('footer button');
    const open=(target='review')=>{
      pendingReport=target==='review'&&panel.dataset.phase==='failed'?launch.sessionId:undefined;
      if(!api.showReport(launch.sessionId))pendingReport=undefined;
    };
    topButton.onclick=()=>open();
    const trail=createTrail(standalone?panel:stage,standalone,open,panel);
    function alignFooter(){
      panel.style.right=(side.hasAttribute('data-fold')?0:side.offsetWidth+32)+'px';
    }
    const observer=new MutationObserver(alignFooter);
    const resizing=new ResizeObserver(alignFooter);
    if(!standalone){
      alignFooter();
      observer.observe(side,{attributes:true,attributeFilter:['data-fold']});
      resizing.observe(host);
      side.addEventListener('transitionend',alignFooter);
    }
    function draw(s){
      onChange(s);
      const pending=s.issues.filter(i=>!i.resolved);
      drawMap?.(s);
      const label=s.phase==='continuing'?taskLabel(s):'第 '+s.round+' 轮';
      panel.dataset.task=s.task;
      panel.dataset.phase=s.phase;
      panel.dataset.round=s.round;
      panel.querySelector('h2').textContent=name(s);
      panel.querySelector('p').textContent=label+'　·　'+s.version+'　·　'+info(s);
      topButton.textContent=s.phase==='failed'?'查看未解决问题 ›':s.phase==='passed'?'查看成稿 ›':'查看审查详情 ›';
      trail?.update(s);
      if(standalone)return;
      card.dataset.phase=s.phase;
      const scroll=doc.getElementById('sideScroll');
      const bottom=!card.isConnected || scroll.scrollTop+scroll.clientHeight>=scroll.scrollHeight-34;
      if(!card.isConnected)hist.append(card);
      card.innerHTML='<strong></strong><small></small><p></p>';
      card.querySelector('strong').textContent=name(s);
      card.querySelector('small').textContent=taskLabel(s)+' · '+s.version+(s.phase==='continuing'?'':' · 第 '+s.round+' 轮');
      card.querySelector('p').textContent=info(s);
      if(s.phase==='reviewing'){
        const bar=doc.createElement('progress');bar.max=6;bar.value=s.checked;card.append(bar);
      }
      if(['failed','rewriting'].includes(s.phase))for(const item of pending){
        if(s.phase==='rewriting'&&!s.chosen.includes(item.id))continue;
        const msg=doc.createElement('p');msg.textContent=item.location+' · '+item.title+(s.phase==='failed'?'（未解决）':'');card.append(msg);
      }
      const link=doc.createElement('button');link.type='button';link.textContent=topButton.textContent;link.onclick=()=>open();card.append(link);
      const meta=[...hist.querySelectorAll('.a-turn .card .cm')].at(-1);
      if(meta)meta.textContent=(s.phase==='failed'?'成稿（质审未通过）':s.phase==='passed'?'成稿':
        s.phase==='rewriting'?'报告初稿 · 修改中':'报告初稿')+' · '+s.version;
      hist.querySelectorAll('.ptext.closing').forEach(n=>n.textContent='');
      if(bottom)scroll.scrollTop=scroll.scrollHeight;
    }
    const unsubscribe=cycle.subscribe(draw);
    return ()=>{
      unsubscribe();
      resizing.disconnect();
      observer.disconnect();
      if(!standalone)side.removeEventListener('transitionend',alignFooter);
      trail?.remove();
      panel.remove();
      card.remove();
      style.remove();
    };
  }
  window.QualityNetwork={attach,name,nodes,info,takePending};
})();
