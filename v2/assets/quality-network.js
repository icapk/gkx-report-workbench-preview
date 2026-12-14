// S1 subscribes to its own report. The original canvas is shared by other editions.
(() => {
  const rules=['委托完成','引用可回查','事实与数据准确','关键计算正确','证据支撑结论和建议','全文口径一致'];
  const labels={reviewing:'正在质量审查',rewriting:'正在重写',continuing:'正在续写',passed:'审查通过',failed:'成稿（质审未通过）'};
  const name=s=>s.phase==='reviewing'&&s.round>1?'正在复查':labels[s.phase];
  const done=s=>['passed','failed'].includes(s.phase);
  const taskLabel=s=>s.task>1?'第 '+(s.task-1)+' 次续写':'首次写作';
  function info(s) {
    if(s.phase==='continuing')return '正在根据补充材料续写关联章节，新稿保存后自动送审';
    if(s.phase==='reviewing')return '已检查 '+s.checked+' / 6 项　·　正在核查「'+rules[s.checked]+'」';
    if(s.phase==='rewriting')return '正在修改 '+s.chosen.length+' 项问题，保存后自动复查';
    if(s.phase==='failed')return '仍有 '+s.issues.filter(i=>!i.resolved).length+' 项未解决，已随稿交付遗留项清单';
    return s.issues.length?'共审查 '+s.round+' 轮，'+s.issues.length+' 项问题均已解决':'六项审查已完成，未发现问题';
  }
  function nodes(s) {
    const continuing=s.phase==='continuing';
    const rows=s.task>1 ? [{title:'补充材料',status:'已提交',done:true},
      {title:'续写',status:continuing?'正在续写':'v'+s.task+'.0',active:continuing,done:!continuing}] :
      [{title:'报告初稿',status:s.history[0]?.version||s.version,done:true}];
    for(let r=1;r<=s.round;r++){
      const record=s.history[r-1],active=r===s.round;
      rows.push({title:r===1?'质量审查':'复查 '+(r-1),status:continuing?'待审查':record?record.verdict:s.checked+' / 6 项',
        active:active&&s.phase==='reviewing',done:!!record,warn:record?.verdict==='未通过'});
      if(!active||s.phase==='rewriting'){
        rows.push({title:'重写 '+r,status:active?'正在重写':s.history[r]?.version||s.version,active,done:!active});
      }
    }
    if(s.phase==='rewriting')rows.push({title:'复查 '+s.round,status:'待审查'});
    rows.push({title:s.phase==='failed'?'质审未通过':done(s)?name(s):'成稿',
      status:done(s)?'已交付':'待交付',done:done(s),warn:s.phase==='failed'});
    return rows;
  }

  // Reports without a writing snapshot use their six real rule states as the graph.
  function reviewMap(panel,title) {
    const map=document.createElement('div');
    map.className='qnet-map';
    map.innerHTML='<h3></h3><div class="qnet-branches"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><div class="qnet-hub"><b></b><small></small></div></div>';
    map.querySelector('h3').textContent=title;
    const branches=map.querySelector('.qnet-branches');
    const svg=branches.querySelector('svg');
    const arms=rules.map((label,i)=>{
      const x=i<3?26:74, y=16+(i%3)*34;
      const path=document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d','M50 50 C '+x+' 50, 50 '+y+', '+x+' '+y);
      svg.append(path);
      const arm=document.createElement('div');
      arm.className='qnet-rule';
      arm.style.top=y+'%';
      arm.dataset.side=i<3?'left':'right';
      arm.innerHTML='<b></b><small></small>';
      arm.querySelector('b').textContent='R'+(i+1)+' '+label;
      branches.append(arm);
      return {arm,path};
    });
    panel.prepend(map);
    return s=>{
      branches.querySelector('.qnet-hub b').textContent=s.version;
      branches.querySelector('.qnet-hub small').textContent=s.phase==='continuing'?'正在续写':'第 '+s.round+' 轮';
      arms.forEach(({arm,path},i)=>{
        const pending=s.issues.filter(item=>item.rule==='R'+(i+1)&&!item.resolved);
        const rewriting=s.phase==='rewriting'&&pending.some(item=>s.chosen.includes(item.id));
        const active=rewriting || s.phase==='reviewing'&&s.checked===i;
        const state=active?'active':i>=s.checked?'pending':pending.length?'warn':'done';
        path.dataset.state=arm.dataset.state=state;
        arm.querySelector('small').textContent=active?(rewriting?'正在重写':'正在核查'):
          state==='pending'?'待审查':state==='warn'?pending.length+' 项未解决':'已通过';
      });
    };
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
    panel.innerHTML='<svg class="qnet-graph" aria-hidden="true"><defs><linearGradient id="qline"><stop stop-color="#9dbaff"/><stop offset="1" stop-color="#447cff"/></linearGradient></defs><path class="qnet-line"/><path class="qnet-run"/></svg>'+
      '<div class="qnet-track"></div><footer><div class="qnet-action"><h2 aria-live="polite"></h2><button type="button">查看报告 ›</button></div><p></p></footer>';
    host.append(panel);
    const drawMap=standalone?reviewMap(panel,report.title):null;
    const style=doc.createElement('style');
    style.textContent=`
      #stage #now,#stage .hint,#hist .a-turn .closing,#hist .a-turn .smr,#hist .a-turn .cb,#stage #outs {display:none!important}
      #stage #cv,#stage #nodes {transform-origin:calc((100% - var(--padb,0px))/2) 50%;transform:translateY(-9%) scale(.81)}
      #stage [data-id=rep] .n-label{visibility:hidden}
      #stage [data-id=rep]{pointer-events:none}
      #stage #stats>div:nth-child(4){display:none}
      .q-message {margin:16px 0 8px;padding:16px;color:#253650;border:1px solid #d6e3ff;border-radius:12px;background:linear-gradient(135deg,#f4f8ff,#fff);font:14px/1.65 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
      .q-message strong {font-size:15px;display:flex;align-items:center;gap:8px}
      .q-message strong:before {content:"";height:8px;width:8px;border-radius:50%;box-shadow:0 0 0 4px #e2ecff;background:#336cff}
      .q-message[data-phase=passed] strong:before {background:#14996f;box-shadow:0 0 0 4px #dcf6ee}
      .q-message[data-phase=failed] strong:before {background:#ce8522;box-shadow:0 0 0 4px #fff1db}
      .q-message small{font-size:13px;color:#5e708d;display:block;margin:4px 0 8px}
      .q-message progress{display:block;width:100%;height:6px;accent-color:#356fff;margin:10px 0}
      .q-message p{margin:5px 0}
      .q-message button{font:inherit;font-size:13px;padding:0;border:none;background:none;cursor:pointer;color:#235cdb}
    `;
    if(!standalone)doc.head.append(style);
    const side=doc.getElementById('side'),hist=doc.getElementById('hist');
    const card=doc.createElement('section');
    card.className='q-message';
    const topButton=panel.querySelector('button');
    const open=()=>api.showReport(launch.sessionId);
    topButton.onclick=open;
    const track=panel.querySelector('.qnet-track');
    function layout(){
      const fold=standalone||side.hasAttribute('data-fold');
      const right=fold?0:Math.max(0,host.clientWidth-side.getBoundingClientRect().left+10);
      panel.style.right=right+'px';
      const rect=panel.getBoundingClientRect();
      const rep=standalone?panel.querySelector('.qnet-hub').getBoundingClientRect():doc.querySelector('#nodes [data-id=rep]')?.getBoundingClientRect();
      const first=track.querySelector('i')?.getBoundingClientRect();
      if(!rect.width||!first||!rep)return;
      const x=rep.left+rep.width/2-(standalone?rect.left:0),y=standalone?rep.bottom-rect.top:rep.top+rep.height/2;
      const end=first.left+first.width/2-rect.left,ey=first.top+first.height/2-rect.top;
      const path='M '+x+' '+y+' C '+x+' '+(ey+18)+' '+end+' '+(ey-116)+' '+end+' '+ey;
      panel.querySelectorAll('.qnet-graph path').forEach(el=>el.setAttribute('d',path));
    }
    function refreshLayout(){layout();clearTimeout(redraw);redraw=setTimeout(layout,500);}
    let redraw;
    const observer=new MutationObserver(refreshLayout);
    if(!standalone)observer.observe(side,{attributes:true,attributeFilter:['data-fold']});
    const resizing=new ResizeObserver(refreshLayout);
    resizing.observe(host);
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
      topButton.textContent=s.phase==='failed'?'查看未解决问题 ›':done(s)?'查看成稿 ›':'查看审查详情 ›';
      track.replaceChildren(...nodes(s).map(item=>{
        const n=document.createElement('div');
        n.className='qnet-node';
        n.dataset.state=item.active?'active':item.done?'done':'pending';
        if(item.warn)n.dataset.warn='true';
        n.innerHTML='<i></i><b></b><small></small>';
        n.querySelector('b').textContent=item.title;
        n.querySelector('small').textContent=item.status;
        if(item.done&&!item.warn)n.firstChild.textContent='✓';
        if(item.active)n.setAttribute('aria-current','step');
        return n;
      }));
      if(standalone){refreshLayout();return;}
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
      const link=doc.createElement('button');link.type='button';link.textContent=topButton.textContent;link.onclick=open;card.append(link);
      const meta=hist.querySelector('.a-turn:last-of-type .card .cm')||hist.querySelector('.a-turn .card .cm');
      if(meta)meta.textContent=(s.phase==='failed'?name(s):done(s)?'成稿':s.task>1?'续写稿':'报告初稿')+' · '+s.version;
      hist.querySelectorAll('.ptext.closing').forEach(n=>n.textContent='');
      if(bottom)scroll.scrollTop=scroll.scrollHeight;
      refreshLayout();
    }
    const unsubscribe=cycle.subscribe(draw);
    return ()=>{unsubscribe();resizing.disconnect();observer.disconnect();clearTimeout(redraw);panel.remove();card.remove();style.remove();};
  }
  window.QualityNetwork={attach,name,nodes,info};
})();
