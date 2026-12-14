// S1 subscribes to its own report. The original canvas is shared by other editions.
(() => {
  const rules=['委托完成','引用可回查','事实与数据准确','关键计算正确','证据支撑结论和建议','全文口径一致'];
  const labels={reviewing:'正在质量审查',rewriting:'正在重写',decision:'待确认修改意见',passed:'审查通过',failed:'审查未通过'};
  const name=s=>s.phase==='reviewing'&&s.round>1?'正在复查':labels[s.phase];
  const done=s=>['passed','failed'].includes(s.phase);
  function nodes(s) {
    const rows=[{title:'报告初稿',status:'v1.0',done:true}];
    for(let r=1;r<=s.round;r++){
      const record=s.history[r-1],active=r===s.round;
      rows.push({title:r===1?'质量审查':'复查 '+(r-1),status:record?record.verdict:s.checked+' / 6 项',
        active:active&&s.phase==='reviewing',done:!!record,warn:record?.verdict==='未通过'});
      if(!active||s.phase==='rewriting'||s.phase==='decision'){
        rows.push({title:active&&s.phase==='decision'?'作者确认':'重写 '+r,status:active?(s.phase==='decision'?'待确认':'正在重写'):'v1.'+r,
          active,done:!active,warn:active&&s.phase==='decision'});
      }
    }
    if(s.phase==='rewriting')rows.push({title:'复查 '+s.round,status:'待审查'});
    rows.push({title:done(s)?name(s):'成稿',status:done(s)?'已交付':'待交付',done:done(s),warn:s.phase==='failed'});
    return rows;
  }
  function attach(frame,launch,onChange) {
    const doc=frame.contentDocument,stage=doc?.getElementById('stage');
    const api=window.sessionReports,report=api.getReport(launch.sessionId);
    if(!stage||!report||report.revision!==launch.runId)return;
    const host=frame.parentElement;
    const cycle=window.QualityCycle.connect(report,launch.sessionId);
    const panel=document.createElement('section');
    panel.className='qnet';
    panel.setAttribute('aria-label','合稿与质量审查');
    panel.innerHTML='<svg class="qnet-graph" aria-hidden="true"><defs><linearGradient id="qline"><stop stop-color="#9dbaff"/><stop offset="1" stop-color="#447cff"/></linearGradient></defs><path class="qnet-line"/><path class="qnet-run"/></svg>'+
      '<div class="qnet-track"></div><footer><div class="qnet-action"><h2 aria-live="polite"></h2><button type="button">查看报告 ›</button></div><p></p></footer>';
    host.append(panel);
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
      .q-message small{font-size:13px;color:#5e708d;display:block;margin:4px 0 8px}
      .q-message progress{display:block;width:100%;height:6px;accent-color:#356fff;margin:10px 0}
      .q-message p{margin:5px 0}
      .q-message button{font:inherit;font-size:13px;padding:0;border:none;background:none;cursor:pointer;color:#235cdb}
    `;
    doc.head.append(style);
    const side=doc.getElementById('side'),hist=doc.getElementById('hist');
    const card=doc.createElement('section');
    card.className='q-message';
    const topButton=panel.querySelector('button');
    const open=()=>api.showReport(launch.sessionId);
    topButton.onclick=open;
    const track=panel.querySelector('.qnet-track');
    function layout(){
      const fold=side.hasAttribute('data-fold');
      const right=fold?0:Math.max(0,host.clientWidth-side.getBoundingClientRect().left+10);
      panel.style.right=right+'px';
      const rect=panel.getBoundingClientRect(),rep=doc.querySelector('#nodes [data-id=rep]')?.getBoundingClientRect();
      const first=track.querySelector('i')?.getBoundingClientRect();
      if(!rect.width||!first||!rep)return;
      const x=rep.left+rep.width/2,y=rep.top+rep.height/2;
      const end=first.left+first.width/2-rect.left,ey=first.top+first.height/2-rect.top;
      const path='M '+x+' '+y+' C '+x+' '+(ey+18)+' '+end+' '+(ey-116)+' '+end+' '+ey;
      panel.querySelectorAll('path').forEach(el=>el.setAttribute('d',path));
    }
    function refreshLayout(){layout();clearTimeout(redraw);redraw=setTimeout(layout,500);}
    let redraw;
    const observer=new MutationObserver(refreshLayout);
    observer.observe(side,{attributes:true,attributeFilter:['data-fold']});
    const resizing=new ResizeObserver(refreshLayout);
    resizing.observe(host);
    function draw(s){
      onChange(s);
      const pending=s.issues.filter(i=>!i.resolved);
      const info=s.phase==='reviewing'?'已检查 '+s.checked+' / 6 项　·　正在核查「'+rules[s.checked]+'」':
        s.phase==='rewriting'?'正在修改 '+s.chosen.length+' 项问题，保存后自动复查':
        s.phase==='decision'?'发现 '+pending.length+' 项问题，采纳后由写作智能体修改':
        s.phase==='failed'?'仍有 '+pending.length+' 项未解决，已随稿附上遗留项清单':
        s.issues.length?'共审查 '+s.round+' 轮，'+s.issues.length+' 项问题均已解决':'六项审查已完成，未发现问题';
      panel.dataset.phase=s.phase;
      panel.dataset.round=s.round;
      panel.querySelector('h2').textContent=name(s);
      panel.querySelector('p').textContent='第 '+s.round+' 轮　·　'+s.version+'　·　'+info;
      topButton.textContent=s.phase==='decision'?'查看修改意见 ›':done(s)?'查看成稿 ›':'查看审查详情 ›';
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
      card.dataset.phase=s.phase;
      const scroll=doc.getElementById('sideScroll');
      const bottom=!card.isConnected || scroll.scrollTop+scroll.clientHeight>=scroll.scrollHeight-34;
      if(!card.isConnected)hist.append(card);
      card.innerHTML='<strong></strong><small></small><p></p>';
      card.querySelector('strong').textContent=name(s);
      card.querySelector('small').textContent='第 '+s.round+' 轮 · '+s.version+' · '+(s.auto?'自动修订':'确认后修订');
      card.querySelector('p').textContent=info;
      if(s.phase==='reviewing'){
        const bar=doc.createElement('progress');bar.max=6;bar.value=s.checked;card.append(bar);
      }
      if(['decision','rewriting'].includes(s.phase))for(const item of pending){
        if(s.phase==='rewriting'&&!s.chosen.includes(item.id))continue;
        const msg=doc.createElement('p');msg.textContent=item.location+' · '+item.title;card.append(msg);
      }
      const link=doc.createElement('button');link.type='button';link.textContent=topButton.textContent;link.onclick=open;card.append(link);
      const meta=hist.querySelector('.a-turn:last-of-type .card .cm')||hist.querySelector('.a-turn .card .cm');
      if(meta)meta.textContent=(done(s)?'成稿':'报告初稿')+' · '+s.version;
      hist.querySelectorAll('.ptext.closing').forEach(n=>n.textContent='');
      if(bottom)scroll.scrollTop=scroll.scrollHeight;
      refreshLayout();
    }
    const unsubscribe=cycle.subscribe(draw);
    return ()=>{unsubscribe();resizing.disconnect();observer.disconnect();clearTimeout(redraw);panel.remove();card.remove();style.remove();};
  }
  window.QualityNetwork={attach,name,nodes};
})();
