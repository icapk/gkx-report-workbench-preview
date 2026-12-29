/* 对抗论证: one opposing agent (反方) challenges one sentence the reader picked.
   The report itself is the other side of the argument, so there is no second agent and no judge.
   The editor owns DOM ranges and all changes to the document. This controller stores the findings
   and the brief excerpts selected by the reader. */
(() => {
  'use strict';
  const ui=window.ReadingIcons, model=window.ReadingCases, ev=window.CounterEvidence;
  const panel=document.getElementById('debate-panel'), editor=document.getElementById('editor');
  if(!panel||!editor)return;
  const html=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clip=(t,n=72)=>t?.length>n?t.slice(0,n)+'…':t||'';
  const time=at=>new Date(at).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
  const action=(key,txt,cls='',attr='')=>'<button type="button" data-rd="'+key+'" class="rd-button '+cls+'" '+attr+'>'+txt+'</button>';
  const underway=r=>r?.state==='running';
  const notify=(s,kind='info')=>window.reportActions.notify(s,kind);
  const pace={read:3600,next:3000};

  let host,key,recs=[],page='pick',curr=null,draft='',pool=[],error='',picker=false;
  let origin=null,switchTo=null,lastPage='',lastItem=null,historyPosition=0,choices=[];
  let diffOpen=false,sourcesOpen=false,aside=null;
  const edits=new Map();
  const current=()=>host.getContext(),item=()=>curr?.items?.[0];
  const opened=()=>!panel.hidden;
  const read=()=>{try{const raw=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(raw)?raw:[]}catch{return []}};

  // Only the checked passage matters. Edits elsewhere in the report leave the conclusion usable.
  const spot=r=>r?.opts?.selection?host.find(r.opts.selection,r.opts.text):null;
  const stale=r=>!!r?.opts?.selection&&!r.items?.[0]?.applied&&!spot(r);

  function updateTrigger(){
    const active=recs.find(r=>r.reader&&underway(r));
    const ready=recs.some(r=>r.unread&&r.ctx.phase==='report');
    window.ReportDebateLayout?.setActivity(active?'检验中':ready?'有新的检验结论':'');
  }
  function persist(r){
    r.updated=Date.now();
    const list=read();
    const disk=list.find(x=>x.id===r.id);
    if(disk&&disk.rev>(r.rev||0)){
      recs=list;curr=disk;error='另一个页面刚更新过这次检验，请重新查看。';return false;
    }
    r.rev=(r.rev||0)+1;
    const i=list.findIndex(x=>x.id===r.id);
    if(i>=0)list[i]=r;else list.unshift(r);
    recs=list;
    try{localStorage.setItem(key,JSON.stringify(list))}catch{notify('浏览器空间不足，这次检验只在当前页面可用。','warning')}
    updateTrigger();
    return true;
  }
  function mount(adapter){
    host=adapter;key='wrx3.1:report-counter-v1.'+current().id;recs=read();
    // Records from earlier versions could be paused. Nothing pauses any more, so let them finish.
    for(const r of recs)if(r.reader&&r.state==='paused'){r.state='running';r.next=Date.now()+pace.next}
    updateTrigger();
    const timer=setInterval(tick,320);
    window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});

    window.addEventListener('counter-undo',e=>{
      const r=recs.find(x=>x.id===e.detail?.id);
      if(r)restored(r);
    });
    window.addEventListener('storage',e=>{
      if(e.key!==key)return;recs=read();updateTrigger();
      const r=curr&&recs.find(x=>x.id===curr.id);
      if(r&&r.rev>curr.rev){
        curr=r;
        if(page==='live'&&!underway(r))page=r.state==='stopped'?'trace':'answer';
        if(opened())render(true);
      }
    });
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape'||!opened()||picker||e.defaultPrevented||document.querySelector('dialog[open]'))return;
      e.preventDefault();
      if(switchTo){switchTo=null;render(true);return}
      if(['trace','history'].includes(page))back();else close();
    });
    let wasStale=false;
    editor.addEventListener('input',()=>{
      if(opened()&&page==='none'&&!host.find(aside.selection,aside.text))return pick();
      if(!opened()||!curr||!['answer','trace','live'].includes(page))return;
      const now=stale(curr);
      if(now!==wasStale){wasStale=now;render(true)}
    });
    panel.addEventListener('click',onClick);
    let hoverTimer=0;
    const pickOf=e=>page==='pick'&&!curr?e.target.closest?.('.ar-pick'):null;
    const preview=e=>{
      const b=pickOf(e);if(!b)return;
      clearTimeout(hoverTimer);
      hoverTimer=setTimeout(()=>{const s=choices[+b.dataset.index];if(s?.selection&&page==='pick'&&!curr)host.locate(s.selection,s.text,true)},e.type==='focusin'?0:180);
    };
    const unpreview=e=>{
      const b=pickOf(e);if(!b||b.contains(e.relatedTarget))return;
      clearTimeout(hoverTimer);host.clearHighlight();
    };
    panel.addEventListener('pointerover',preview);panel.addEventListener('pointerout',unpreview);
    panel.addEventListener('focusin',preview);panel.addEventListener('focusout',unpreview);
    panel.addEventListener('input',e=>{
      if(e.target.id!=='rd-rewrite')return;
      draft=e.target.value;edits.set(curr.id,draft);
      const box=panel.querySelector('.ar-diff');
      if(box){const tp=document.createElement('template');tp.innerHTML=window.ReviewDiff.html(item().original,draft);box.replaceWith(tp.content.firstElementChild)}
      const same=draft.trim()===item().original,issue=!draft.trim()?'新写法不能是空的。':same?'和原句一样，不用替换。':'';
      const accept=panel.querySelector('[data-rd="accept"]'),hint=panel.querySelector('#rd-rewrite-hint');
      if(accept)accept.disabled=!!issue;
      if(hint){hint.textContent=issue;hint.hidden=!issue}
    });
    window.addEventListener('resize',()=>{if(opened())locate(false)});
    window.addEventListener('report-points-change',()=>{if(opened()&&page==='pick')render(true)});
  }

  let previousScroll=0,expanded=[];
  function suspend(){
    previousScroll=panel.querySelector('.rd-scroll')?.scrollTop||0;
    expanded=[...panel.querySelectorAll('details')].map(el=>el.open);
    host.clearHighlight();
  }
  function resume(){
    const target=host.currentTarget();
    const active=recs.find(r=>r.reader&&underway(r));
    if(target?.text&&!active&&!curr?.opts?.text){open(target);return}
    if(!panel.firstElementChild){
      if(active)return show(active);
      const fresh=recs.find(r=>r.reader&&r.unread);
      return fresh?show(fresh):pick();
    }
    if(curr){
      curr=recs.find(r=>r.id===curr.id)||curr;
      if(page==='live'&&!underway(curr)){page=curr.state==='stopped'?'trace':'answer';previousScroll=0;expanded=[];}
      if(curr.unread){curr.unread=false;persist(curr)}
    }
    render();
    panel.querySelectorAll('details').forEach((el,i)=>{if(i in expanded)el.open=expanded[i]});
    const region=panel.querySelector('.rd-scroll');if(region)region.scrollTop=previousScroll;
    if(page!=='history')locate(false);
  }

  function open(opts={}){
    if(!opened())origin=document.activeElement;
    switchTo=null;
    window.ReportDebateLayout.setOpen(true);updateTrigger();
    const ongoing=recs.find(r=>r.reader&&underway(r));
    if(opts.text){
      // A sentence that draws no conclusion has nothing to challenge. The reader can still insist.
      const kind=opts.kind||window.ReportClaims.passage(opts.text).kind;
      if(kind!=='claim'&&!opts.insist&&!opts.issue){
        if(ongoing){show(ongoing);return notify(kind==='fact'?'你选的这句只说了一件事，看它的依据就行。':'你选的这句没有下结论，不用检验。')}
        return explain({...opts,kind});
      }
      if(ongoing&&same(ongoing,opts))return show(ongoing);
      if(ongoing){show(ongoing);switchTo=opts;render();return}
      pool=Array.isArray(opts.reviewSources)?opts.reviewSources:ev.initial(current()).map(x=>({...x,preset:true}));
      opts={...opts};delete opts.reviewSources;
      return start(opts,opts.demo);
    }
    if(ongoing)return show(ongoing);
    const unread=recs.find(r=>r.reader&&r.unread);
    if(!opts.new&&unread)return show(unread);
    pick();
  }
  // Says what the sentence does instead, and points at the closest one that does draw a conclusion.
  function explain(target){
    curr=null;page='none';error='';diffOpen=false;
    aside={...target,near:target.kind==='fact'?null:host.nearby(target.selection),cited:target.kind==='fact'?host.cited(target.selection):[]};
    window.getSelection()?.removeAllRanges();render();locate();
  }
  const same=(r,t)=>r.opts.text===t.text&&!t.reviewSources&&['paragraph','start','end'].every(k=>r.opts.selection?.[k]===t.selection?.[k])&&!stale(r);
  function close(restore=true){
    switchTo=null;
    if(!opened())return;
    window.ReportDebateLayout.setOpen(false);host.clearHighlight();updateTrigger();
    if(restore){
      const target=origin?.isConnected&&!origin.closest('[hidden]')&&!editor.contains(origin)&&origin!==document.body?origin:document.getElementById('rw-open-review');
      target?.focus({preventScroll:true});
    }
  }
  function locate(scroll=true){
    const t=page==='none'?aside:curr&&!item()?.applied?curr.opts:null;
    const at=t?.selection&&host.find(t.selection,t.text);
    return at?host.locate(at,t.text,scroll):false;
  }
  function pick(){
    switchTo=null;diffOpen=false;sourcesOpen=false;aside=null;
    curr=null;page='pick';
    pool=ev.initial(current()).map(x=>({...x,preset:true}));host.clearHighlight();error='';render();
  }

  // ---------- one check ----------
  function start(target,mode){
    if(picker)return;
    const c=current();
    const at=target.selection?host.find(target.selection,target.text):null;
    if(target.selection&&!at){error='这句话刚被改过，请重新选。';if(page!=='pick')pick();error='这句话刚被改过，请重新选。';render(true);return}
    const opts={...target,angle:target.angle||'challenge'};
    if(at)opts.selection=at;
    for(const k of ['demo','near','kind','what','why','count'])delete opts[k];
    // Keep what the reader attached. Drop the demo reference when it has nothing to do with the sentence.
    let selected=pool;
    if(/专利申请反映|论文中的性能数据|发表论文/.test(opts.text))selected=pool.filter(x=>!x.preset);
    else if(!/中试|小批|测试|量产|电池|工况|生产|验证|扩产|良率/.test(opts.text))selected=pool.filter(x=>!x.preset||x.id!=='battery-test');
    const items=opts.text?.trim()?model.build(c,opts,selected):[];
    if(!items.length)return pick();
    pool=selected;
    const it=items[0];
    it.messages=it.review.findings.map(f=>({side:'con',...f}));
    const now=Date.now(),fast=mode==='result'||mode==='compare';
    const snap={id:c.id,phase:c.phase,title:c.title,stamp:c.stamp,version:c.version,sections:[]};
    curr={id:crypto.randomUUID(),reader:true,at:now,ctx:snap,name:it.target,opts,items,sources:pool.map(({text,...s})=>s),
      count:fast?it.messages.length:0,state:fast?'done':'running',began:now,next:now+pace.read,finished:fast?1:0,preview:!!mode};
    diffOpen=mode==='compare';sourcesOpen=false;
    page=fast?'answer':'live';
    switchTo=null;draft=it.plans?.[0]?.kind==='replace'?it.plans[0].value:'';error='';persist(curr);
    window.getSelection()?.removeAllRanges();render();locate();
  }
  function stopRun(r){r.state='stopped';r.finished=0;r.unread=false;persist(r)}
  // Insert only the new finding. Replacing the panel would interrupt a reader who is selecting or scrolling.
  function appendFindings(r,from){
    const list=panel.querySelector('.rd-scroll'),marker=list?.querySelector('.rd-turn-end');
    if(!marker)return render(true);
    const sel=window.getSelection(),reading=!sel?.isCollapsed&&list.contains(sel?.anchorNode);
    const atEnd=list.scrollHeight-list.clientHeight-list.scrollTop<32;
    const found=findingsOf(item());
    for(let i=from;i<r.count;i++)marker.insertAdjacentHTML('beforebegin',finding(found[i],i));
    const text=panel.querySelector('.ar-quote blockquote');
    if(text)text.innerHTML=marked(r.opts.text,found.slice(0,r.count),r.count);
    if(atEnd&&!reading)list.scrollTop=list.scrollHeight;
  }
  function tick(){
    if(picker)return;
    const r=recs.find(x=>x.reader&&underway(x));
    if(!r)return;
    const visible=opened()&&curr?.id===r.id&&page==='live';
    if(visible){const label=panel.querySelector('.rd-live-status'),t=liveText(r);if(label&&label.textContent!==t)label.textContent=t}
    if(r.next>Date.now())return;
    const from=r.count,total=findingsOf(r.items[0]).length;
    while(r.next<=Date.now()&&underway(r)){
      if(r.count<total){r.count++;r.next+=pace.next}
      else{r.finished=1;r.state='done';r.unread=!visible}
    }
    if(!persist(r))return;
    if(!visible){if(opened()&&page==='history'&&!underway(r))render(true);return}
    curr=r;
    if(underway(r))return appendFindings(r,from);
    page='answer';render();
  }
  function show(r){
    diffOpen=false;sourcesOpen=false;
    curr=r;error='';
    const plan=r.items?.[0]?.plans?.[0];
    draft=edits.get(r.id)??(plan?.kind==='replace'?plan.value:'');
    page=underway(r)&&r.reader?'live':r.state==='stopped'||!r.reader?'trace':'answer';
    pool=r.sources||[];
    if(r.unread){r.unread=false;persist(r)}
    render();locate();
  }
  function history(){
    if(page==='history')return back();
    if(!opened())window.ReportDebateLayout.setOpen(true);
    historyPosition=panel.querySelector('.rd-scroll')?.scrollTop||0;
    lastPage=page;lastItem=curr;page='history';error='';render();updateTrigger();
  }
  function back(){
    error='';
    if(page!=='history')return pick();
    curr=recs.find(r=>r.id===lastItem?.id)||lastItem;page=lastPage||'pick';
    if(page==='live'&&!underway(curr))page=curr.state==='stopped'?'trace':'answer';
    if(curr?.unread){curr.unread=false;persist(curr)}
    render();
    if(page===lastPage)panel.querySelector('.rd-scroll').scrollTop=historyPosition;
  }
  // More material for this sentence: files from this computer. A new check starts as soon as they are added.
  function choose(){
    if(picker||!curr)return;
    const r=curr,v=reviewOf(item(),r);
    picker=true;
    ev.upload({parent:panel,ctx:current(),sources:r.sources||[],again:true,
      needs:v.code==='insufficient'?v.items.filter(x=>!x.from).map(x=>x.text):[],
      onReturn:files=>{
        picker=false;
        if(!files)return;
        if(!r.reader||item()?.applied||stale(r)){pick();error='原句已经改过，请重新挑一句再检验。';render();return}
        pool=files;start({...r.opts});
      }});
  }

  // ---------- view ----------
  const botSrc='../agent-visualization/images/risk.webp';
  const bot=(cls='')=>'<img class="rd-bot'+(cls?' '+cls:'')+'" src="'+botSrc+'" alt="" aria-hidden="true">';
  const OUTCOMES={
    supported:{label:'可以直接用',tone:'ok'},
    conditional:{label:'加上条件再用',tone:'warn'},
    insufficient:{label:'先核实再用',tone:'host'},
    refuted:{label:'不建议这样写',tone:'con'}
  };
  // Records made before there was only one agent keep working: their objections become the findings.
  const reviewOf=(it,r)=>it.review||(it.review=model.review(it,r?.sources||[]));
  const findingsOf=it=>it.review?it.review.findings:(it.messages||[]).filter(m=>m.side==='con').map((m,i)=>({title:i?'还有一处要想清楚':'有例外情况没写进去',text:m.text}));
  const outcomeOf=r=>OUTCOMES[reviewOf(r.items[0],r).code]||OUTCOMES.insufficient;

  function marked(text,list,fresh=0){
    const hits=list.map((f,i)=>({n:i+1,at:f.mark?text.indexOf(f.mark):-1,len:f.mark?.length||0})).filter(h=>h.at>=0).sort((a,b)=>a.at-b.at);
    let out='',pos=0;
    for(const h of hits){
      if(h.at<pos)continue;
      out+=html(text.slice(pos,h.at))+'<mark class="ar-mark'+(h.n===fresh?' is-new':'')+'">'+html(text.slice(h.at,h.at+h.len))+'</mark>&#8288;<sup class="ar-mark-n'+(h.n===fresh?' is-new':'')+'">'+h.n+'</sup>';
      pos=h.at+h.len;
    }
    return out+html(text.slice(pos));
  }
  function finding(f,i){
    const cite=f.cite&&(curr.sources||[]).length?ev.citations(curr,item(),'con'):'';
    return '<li class="ar-find"><span class="ar-find-n" aria-hidden="true">'+(i+1)+'</span><div><strong>'+html(f.title)+'</strong><p>'+html(f.text)+'</p>'+cite+'</div></li>';
  }
  // The panel has a single header row. Every page except the first one puts its name there.
  function heading(){
    const title={history:'检验记录',trace:'提前结束的检验',answer:'检验结论',live:'检验中',none:'检验这个说法'}[page];
    window.ReportDebateLayout.setHead(title?{title,back:page==='live'?'':['answer','none'].includes(page)?'换一句检验':'返回',
      note:['answer','live','trace'].includes(page)?'演示数据':'',history:page!=='history'}:null);
  }
  function quoteBox(name,text,body,canLocate,tag=''){
    return '<div class="ar-quote"><div class="ar-quote-top"><span>'+html(name)+'</span>'+
      (canLocate?action('locate',ui.ScanText+'定位原文','rd-link ar-locate','title="在报告里标出这句话"'):'')+'</div>'+
      '<blockquote>'+body+'</blockquote>'+(tag?'<p class="ar-quote-tag">'+tag+'</p>':'')+'</div>';
  }
  // How the selection was read, when it is not exactly what the reader marked.
  function scopeNote(more){
    if(!more)return '';
    if(more.of)return '你选了 '+more.of+' 句，其中'+(more.kept>1?' '+more.kept+' 句':'这一句')+'下了结论，只检验'+(more.kept>1?'它们':'这一句');
    return '你选的是「'+html(clip(more.from,14))+'」，已补成'+(more.scope==='paragraph'?'整段':'完整的句子')+'来检验';
  }
  function quote(found){
    const r=curr,it=item();
    return quoteBox((r.name||'所选原文')+(it?.applied?' · 已替换':''),r.opts.text,marked(r.opts.text,found),!it?.applied&&spot(r),scopeNote(r.opts.autoExpanded));
  }
  // ---------- no conclusion in the sentence ----------
  function none(){
    const t=aside,fact=t.kind==='fact',many=t.count>1,near=t.near,done=near&&doneOf(near);
    // For a fact the check is its source, so the source is shown right here.
    const next=fact?t.cited.map(s=>card('source',html(s.title),html(s.source||'引用材料'),'<p class="ar-action-text">'+html(s.excerpt||'这份材料没有可以看的摘录，请打开原文核对。')+'</p>')).join('')
      :near?card('near','附近有一处下了结论',html(near.title||'报告正文'),'<p class="ar-action-text">'+html(near.text)+'</p><div class="ar-action-btns">'+action('near',done?'看检验结果':'检验这一处','rd-primary')+'</div>')
      :'<p class="rd-hint">这份稿子里还没有下结论的句子。</p>';
    const why=fact?(t.cited.length?'对照下面的出处，看时间、数字和说法对不对得上。':'这一段没有标出处。用之前，先找到原始材料核对。')
      :many?'都是在说明情况，没有对错可挑。':t.why||window.ReportClaims.passage(t.text).why;
    return '<div class="rd-scroll report-scrollbar ar-result">'+quoteBox(t.title||'所选原文',t.text,html(t.text),true)+
      '<section class="ar-verdict" data-tone="host">'+bot()+'<div><span class="ar-verdict-badge" data-tone="host">'+(fact?'看出处就行':'不用检验')+'</span>'+
        '<h3 class="ar-verdict-title">'+(fact?(many?'这几句只是在说事实':'这句只说了一件事')+'，没有下结论。':(many?'这几句都':'这句')+'没有下结论。')+'</h3>'+
        '<p class="ar-verdict-text">'+html(why)+'</p></div></section>'+next+
      '<div class="ar-more">'+(['aim','ask','todo','lead'].includes(t.what)?'':action('insist','仍要检验我选的'+(many?'这几句':'这句'),'rd-link'))+action('another','换一句检验','rd-link')+'</div></div>';
  }
  function liveText(r){
    const total=findingsOf(r.items[0]).length,n=(r.sources||[]).length;
    if(r.count>=total&&total)return '正在想怎么改更稳妥…';
    if(r.count)return '还在找别的毛病…';
    return Date.now()-(r.began||r.at)<pace.read/2?'正在读这句话和前后文…':n?'正在对照 '+n+' 份材料…':'正在找站不住的地方…';
  }
  function live(){
    const r=curr,found=findingsOf(item()).slice(0,r.count);
    return '<div class="rd-scroll report-scrollbar ar-arena is-live">'+quote(found)+
      '<div class="ar-agent">'+bot()+'<div><strong>反方</strong><p class="rd-live-status" role="status">'+liveText(r)+'</p></div><span class="rd-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>'+
      '<ol class="ar-finds">'+found.map(finding).join('')+'<li hidden class="rd-turn-end"></li></ol>'+
      '<p class="ar-wait">'+ui.Clock3+'<span>可以先收起面板，出结论后会提醒你</span></p></div>';
  }
  function trace(){
    const r=curr,found=findingsOf(item()).slice(0,r.count);
    return '<div class="rd-scroll report-scrollbar">'+quote(found)+
      '<p class="rd-hint" role="status">'+(r.reader?'这次检验提前结束了，没有结论。'+(found.length?'下面是已经挑出的毛病。':''):'这是旧版本的记录，只能回看。')+'</p>'+
      (found.length?'<ol class="ar-finds">'+found.map(finding).join('')+'</ol>':'')+'</div>'+
      '<footer class="rd-bottom">'+action('another','换一句检验','rd-primary')+'</footer>';
  }

  // ---------- pick ----------
  function shortlist(){
    const ctx=current(),all=ctx.candidates||[],points=all.filter(c=>c.key);
    const list=points.length?points:all.slice(0,3);
    if(ctx.id==='sample-battery-reading'){
      const order=[/已经具备量产条件/,/专利申请反映研发布局/,/量产判断/,/可复核的里程碑/];
      const rank=c=>c.score>=90?-1:(i=>i<0?9:i)(order.findIndex(p=>p.test(c.text)));
      return list.slice().sort((a,b)=>rank(a)-rank(b));
    }
    return list;
  }
  const doneOf=s=>recs.find(r=>r.reader&&r.state==='done'&&(r.items?.[0]?.applied?r.items[0].applied.value===s.text:r.opts?.text===s.text));
  function selection(){
    const list=shortlist(),left=list.filter(s=>!doneOf(s)),seen=list.filter(doneOf);
    choices=left.slice(0,3);
    const cards=choices.map((s,i)=>action('select',
      '<span class="ar-pick-sec">'+html(s.title||'报告原文')+'</span>'+
      '<span class="ar-pick-q">'+html(model.ask(s.text)||hook(s))+'</span>'+
      '<span class="ar-pick-x"><mark>'+html(clip(s.text,60))+'</mark></span>'+
      '<span class="ar-pick-go">'+(i?ui.ChevronRight:'开始检验')+'</span>',i?'ar-pick':'ar-pick is-first','data-index="'+i+'"')).join('');
    const seenList=seen.length?'<details class="ar-seen"'+(left.length?'':' open')+'><summary><span>看过的 '+seen.length+' 句</span>'+ui.ChevronDown+'</summary>'+
      seen.map(s=>{
        const r=doneOf(s),o=r.items[0].applied?{label:'已替换',tone:'ok'}:outcomeOf(r);
        return action('record','<span class="ar-badge" data-tone="'+o.tone+'">'+o.label+'</span><span>'+html(clip(s.text,28))+'</span>','ar-seen-row','data-index="'+recs.indexOf(r)+'" title="'+html(s.text)+'"');
      }).join('')+'</details>':'';
    const [title,sub]=!list.length?['这份稿子还没有明确的结论','写进具体的结论以后，划选那句话就能检验。']:
      !left.length?['关键的 '+list.length+' 句都看过了','还不放心别的句子，就在正文里划选，点「检验这个说法」。']:
      ['挑一句话，让反方来挑毛病','它会指出哪里站不住、怎么改。不会自动改稿。'];
    return '<div class="rd-scroll report-scrollbar ar-pickpage"><div class="ar-intro">'+bot()+'<div><h3>'+title+'</h3><p>'+sub+'</p></div></div>'+
      (left.length?'<p class="ar-label"><span>建议先看这几句</span>'+(list.length>3?'<small>已看 '+seen.length+' / '+list.length+'</small>':'')+'</p><div class="ar-picks">'+cards+'</div>'+
        '<p class="ar-tip">'+ui.TextQuote+'<span>也可以在正文里划选一句话，点「检验这个说法」</span></p>':'')+
      (!list.length?'<div class="ar-no-picks">'+ui.TextQuote+'<div><strong>直接在正文里划选一句话</strong><p>选一句下了结论的话，点工具条里的「检验这个说法」。</p></div></div>':'')+
      seenList+'</div>';
  }
  function hook(row){
    const t=row.text;
    if(/地面接续/.test(t)&&/急送|配送/.test(t))return '两种配送场景，能先确定哪种优先吗？';
    if(/合作|落地|投产|先做|优先|建议|行动/.test(t))return '什么情况下，这条建议会行不通？';
    if(/占比|增长|变化|同比|差异|增加/.test(t))return '换一组数据，结果还会一样吗？';
    if(/政策|资金|补贴/.test(t))return '这项政策真的用得到这个项目上吗？';
    return '什么情况下，这句话会站不住？';
  }

  // ---------- records ----------
  function recordList(){
    const active=recs.find(r=>r.reader&&underway(r));
    const rows=recs.map((r,i)=>{
      const it=r.items?.[0]||{};
      const o=it.applied?{label:'已替换原文',tone:'ok'}:r.state==='stopped'?{label:'提前结束',tone:'host'}:underway(r)?{label:'检验中',tone:'host'}:outcomeOf(r);
      const text=r.opts.text||it.question||r.name;
      return action('record','<span class="ar-rec-top"><span class="ar-badge" data-tone="'+o.tone+'">'+o.label+'</span><small>'+html(time(r.at))+(r.unread?'　未读':'')+'</small></span>'+
        '<span class="ar-rec-text">'+html(clip(text,70))+'</span>','ar-rec','data-index="'+i+'" title="'+html(text)+'"'+(active&&active.id!==r.id?' disabled':''));
    }).join('');
    return '<div class="rd-scroll report-scrollbar">'+(active?'<p class="rd-hint">还有一句正在检验，等它出结论后才能打开别的记录。</p>':'')+
      (recs.length?'<div class="ar-recs">'+rows+'</div>':'<div class="rd-empty">'+ui.History+'<h3>还没有检验记录</h3><p class="rd-sub">检验过的句子会留在这里，可以回来看。</p>'+action('back','去挑一句','rd-ghost')+'</div>')+'</div>';
  }

  // ---------- conclusion ----------
  const nextLeft=()=>shortlist().some(s=>!doneOf(s));
  const nextButton=()=>nextLeft()?action('another','检验下一句','rd-primary'):'';
  function card(kind,title,sub,body,ok){
    return '<section class="ar-action-card is-'+kind+'" aria-label="'+title+'"><header>'+(ok?ui.CircleCheck:'')+'<strong>'+title+'</strong><small>'+sub+'</small></header>'+body+'</section>';
  }
  function actionCard(r,v){
    const it=r.items[0];
    if(it.applied){
      const back=host.find(it.applied.at||r.opts.selection,it.applied.value);
      return card('keep is-done','已换成稳妥的写法','正文已经更新',
        '<p class="ar-action-text">'+html(it.applied.value)+'</p><div class="ar-action-btns">'+nextButton()+
        (back?action('restore',ui.Undo2+'撤销，恢复原句','rd-ghost'):'')+'</div>'+
        (nextLeft()?'':'<small class="ar-action-note">关键的几句都看过了，可以导出了。</small>'),true);
    }
    if(v.code==='supported')return card('keep','原句可以保留','不用改',
      '<p class="ar-action-text">'+html(v.keep)+'</p>'+(nextLeft()?'<div class="ar-action-btns">'+nextButton()+'</div>':''),true);
    if(v.code==='insufficient'){
      const left=v.items.filter(x=>!x.from).length;
      return card('checklist','待核实清单','补齐这 '+left+' 样，再决定怎么写',
        '<ol class="ar-checklist">'+v.items.map(x=>'<li class="ar-check-item'+(x.from?' is-done':'')+'"><span class="ar-check-mark" aria-hidden="true">'+(x.from?ui.Check:'')+'</span><div><p>'+html(x.text)+'</p>'+
          '<small>'+html(x.from?'在《'+x.from+'》里找到了':x.who||'')+'</small></div></li>').join('')+'</ol>'+
        '<div class="ar-action-btns">'+action('library',ui.Plus+'补充材料再检验','rd-primary')+'</div>'+
        '<div class="ar-action-more">'+action('copy-checklist',ui.Copy+'复制清单','rd-link')+'<small>手头没有材料，可以先发给同事</small></div>'+
        (v.interim?'<p class="ar-interim"><span>没补齐之前，可以先这样说</span>'+html(v.interim)+'</p>':''));
    }
    const text=draft||v.rewrite,can=!stale(r),editing=diffOpen&&can;
    return card('rewrite','建议这样改写',v.code==='refuted'?'改成现有材料撑得住的说法':'把条件写进这句话里',
      (editing?'<div class="ar-inline-diff">'+window.ReviewDiff.html(it.original,text)+
        '<div class="ar-inline-edit"><label for="rd-rewrite">想自己改，直接在这里改</label><textarea rows="2" id="rd-rewrite" maxlength="6000" aria-describedby="rd-rewrite-hint">'+html(text)+'</textarea>'+
        '<p id="rd-rewrite-hint" class="rd-rewrite-hint" role="status" hidden></p>'+(text!==v.rewrite?action('reset-draft','恢复反方的写法','rd-link'):'')+'</div></div>'
        :'<p class="ar-action-text">'+html(text)+'</p>')+
      (can?'<div class="ar-action-btns">'+action('accept','用这句替换原文','rd-primary',!text.trim()||text.trim()===it.original?'disabled':'')+'</div>'+
          '<div class="ar-action-more">'+action('toggle-diff',editing?'收起对比':'对比 / 微调','rd-link')+action('copy-rewrite',ui.Copy+'复制','rd-link')+'<small>只换这一句，换完可以撤销</small></div>'
        :'<div class="ar-action-btns">'+action('copy-rewrite',ui.Copy+'复制建议写法','rd-primary')+'</div>'));
  }
  const memoRows=v=>[['可能会被怎么问',v.qa?.ask],['可以这样回应',v.qa?.answer],['还没核实的',v.code==='insufficient'?'':v.qa?.open]].filter(([,t])=>t);
  function answer(){
    const r=curr,it=item(),v=reviewOf(it,r),o=OUTCOMES[v.code]||OUTCOMES.insufficient,sources=r.sources||[];
    const found=findingsOf(it);
    return '<div class="rd-scroll report-scrollbar ar-result">'+quote(found)+
      '<section class="ar-verdict" data-tone="'+o.tone+'">'+bot()+'<div><span class="ar-verdict-badge" data-tone="'+o.tone+'">'+o.label+'</span>'+(found.length?'<small class="ar-verdict-count">反方挑出 '+found.length+' 处</small>':'')+'<h3 class="ar-verdict-title">'+html(v.headline)+'</h3>'+
        (v.added?'<p class="ar-verdict-text">已经对照过你补充的 '+v.added+' 份材料</p>':'')+'</div></section>'+
      (found.length?'<ol class="ar-finds">'+found.map(finding).join('')+'</ol>':'')+
      actionCard(r,v)+
      (r.undone&&!it.applied?'<p class="ar-done is-undo">'+ui.Undo2+'<span>已撤销，正文恢复成原句。</span></p>':'')+
      '<div class="ar-folds">'+(memoRows(v).length?'<details class="ar-fold"><summary><span>防追问备忘</span><small>上会参考</small>'+ui.ChevronDown+'</summary><div class="ar-fold-body">'+
          memoRows(v).map(([k,t])=>'<div class="ar-memo-row"><span class="ar-memo-key">'+k+'</span><p>'+html(t)+'</p></div>').join('')+
          '<div class="ar-fold-foot">'+action('copy-memo',ui.Copy+'复制备忘','rd-link')+'</div></div></details>':'')+
        (sources.length?'<details class="ar-fold" id="ar-fold-sources"'+(sourcesOpen?' open':'')+'><summary><span>用到的材料</span><small>'+sources.length+' 份</small>'+ui.ChevronDown+'</summary><div class="ar-fold-body ar-src-list">'+
          sources.map((s,i)=>'<div class="ar-src-card" id="ar-src-'+i+'"><strong>['+(i+1)+'] '+html(s.title)+'</strong>'+
            ([s.source,s.date].some(Boolean)?'<small>'+html([s.source,s.date,s.demo?'示例':''].filter(Boolean).join(' · '))+'</small>':'')+(s.excerpt?'<p>'+html(s.excerpt)+'</p>':'')+
            (s.url?'<a class="ev-link" href="'+html(s.url)+'" target="_blank" rel="noopener noreferrer">查看原文</a>':'')+'</div>').join('')+'</div></details>':'')+'</div>'+
      '<div class="ar-more">'+action('another','换一句检验','rd-link')+(v.code==='insufficient'?'':action('library','补充材料再检验','rd-link'))+'</div></div>';
  }

  function notices(){
    if(switchTo)return '<div class="rd-error" role="status">你又选了一句。换过去以后，已经挑出的毛病会留在记录里。<div>'+action('change','换成新的这句','rd-link')+action('stay','先不换','rd-link')+'</div></div>';
    if(error)return '<p class="rd-error" role="alert">'+html(error)+'</p>';
    if(curr?.reader&&page!=='history'&&stale(curr))return '<div class="rd-error" role="status">这句话刚被改过，下面说的还是改之前的原句。'+(page==='answer'?action('another','重新挑一句','rd-link'):'')+'</div>';
    return '';
  }
  function render(keepScroll=false){
    if(!opened())return;
    const input=document.activeElement,ref=panel.contains(input)?input.id:'',from=input?.selectionStart,to=input?.selectionEnd;
    const prev=panel.querySelector('.rd-scroll')?.scrollTop||0;
    const before=keepScroll?[...panel.querySelectorAll('details')].map(el=>el.open):[];
    const body={pick:selection,live,answer,trace,none,history:recordList}[page]||selection;
    const template=document.createElement('template');
    heading();template.innerHTML=notices()+body();
    panel.replaceChildren(template.content);
    panel.dataset.run=curr?.id||'';panel.dataset.page=page;
    if(keepScroll)panel.querySelectorAll('details').forEach((el,i)=>{if(i in before)el.open=before[i]});
    const scroll=panel.querySelector('.rd-scroll');
    if(scroll)scroll.scrollTop=keepScroll?prev:0;
    const again=ref?document.getElementById(ref):null;
    if(again?.tagName==='TEXTAREA'){again.focus({preventScroll:true});again.setSelectionRange(from,to)}
    updateTrigger();
  }

  // ---------- actions ----------
  function copyIcon(name){const t=document.createElement('template');t.innerHTML=ui[name];return t.content.firstElementChild}
  let lastCopy='';
  function copyText(b,text,label){
    if(!text)return;
    const copied=()=>{
      if(b.isConnected){
        clearTimeout(b.feedbackTimer);b.setAttribute('data-copied','');b.querySelector('svg')?.replaceWith(copyIcon('Check'));
        b.feedbackTimer=setTimeout(()=>{b.removeAttribute('data-copied');if(b.isConnected)b.querySelector('svg')?.replaceWith(copyIcon('Copy'))},2000);
      }
      let msg='已复制'+label;if(msg===lastCopy)msg+='\u00A0';lastCopy=msg;notify(msg,'success');
    };
    const fallback=()=>{
      const focus=document.activeElement,off=Object.assign(document.createElement('textarea'),{value:text});
      off.setAttribute('readonly','');off.style.cssText='position:fixed;inset-block-start:0;opacity:0';
      document.body.append(off);off.select();
      let ok=false;try{ok=document.execCommand('copy')}catch{}
      off.remove();focus?.focus?.({preventScroll:true});
      if(ok)return copied();
      panel.querySelector('.ri-copy-text')?.remove();
      const area=document.createElement('textarea');area.value=text;
      area.setAttribute('aria-label',label);area.className='ri-copy-text';area.readOnly=true;
      panel.querySelector('.rd-scroll')?.append(area);area.select();area.scrollIntoView({block:'nearest'});
      notify('已选中文字，请手动复制。','warning');
    };
    if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(copied,fallback);else fallback();
  }
  function copyOf(kind){
    const r=curr,v=reviewOf(item(),r),label='《'+r.ctx.title+'》'+window.reportActions.versionTitle(r.ctx.version),foot='（演示数据，正式使用前请核对原始材料）';
    if(kind==='rewrite')return [draft||v.rewrite,'建议写法'];
    if(kind==='memo')return [['防追问备忘　'+label,...memoRows(v).map(([k,t])=>k+'：'+t),foot].join('\n'),'防追问备忘'];
    return [['待核实清单　'+label,'原句：'+r.opts.text,...v.items.filter(x=>!x.from).map((x,i)=>(i+1)+'. '+x.text+(x.who?'（'+x.who+'）':'')),v.interim?'没补齐之前，可以先这样说：'+v.interim:'',foot].filter(Boolean).join('\n'),'待核实清单'];
  }
  function apply(){
    const r=curr,it=item(),value=draft.trim(),at=spot(r);
    if(it.applied||!value)return;
    if(!at){render(true);return}
    const result=host.apply({kind:'replace',original:r.opts.text,value,selection:at,stamp:current().stamp,runId:r.id});
    if(!result.ok){error=result.message;render(true);return}
    it.applied={kind:'replace',value,at:{...at,end:at.start+value.length}};r.undone=false;
    edits.delete(r.id);diffOpen=false;persist(r);error='';render();
  }
  function restored(r){
    delete r.items[0].applied;r.undone=true;
    if(curr?.id===r.id)curr=r;
    persist(r);
    if(opened()&&curr===r){page='answer';render();locate(false)}
  }
  function restore(){
    const r=curr,done=item().applied,at=done&&host.find(done.at||r.opts.selection,done.value);
    if(!at)return notify('这句话后来又改过，请直接在正文里改。','info');
    const result=host.apply({kind:'replace',original:done.value,value:r.opts.text,selection:at,stamp:current().stamp,runId:r.id,origin:'undo'});
    if(!result.ok){error=result.message;render(true);return}
    r.opts.selection={...at,end:at.start+r.opts.text.length};
    restored(r);notify('已恢复原句。','success');
  }
  function onClick(event){
    const b=event.target.closest('button');
    if(!b||b.disabled)return;
    const a=b.dataset.rd,i=b.dataset.index;
    error='';
    if(b.dataset.ev==='citation'){
      if(page!=='answer')return notify('出结论后，可以在「用到的材料」里看原文。','info');
      const fold=panel.querySelector('#ar-fold-sources');
      if(fold){fold.open=sourcesOpen=true;(fold.querySelector('#ar-src-'+b.dataset.id)||fold).scrollIntoView({block:'nearest',behavior:'smooth'})}
      return;
    }
    if(a==='change'){const next=switchTo;switchTo=null;if(underway(curr))stopRun(curr);return open(next)}
    if(a==='stay'){switchTo=null;render(true);return}
    if(a?.startsWith('copy-'))return copyText(b,...copyOf(a.slice(5)));
    if(a==='back')return back();
    if(a==='select')return start({...choices[i]});
    if(a==='record'){
      const active=recs.find(r=>r.reader&&underway(r));
      if(active&&active!==recs[i])return notify('还有一句正在检验，等它出结论后再打开。');
      return show(recs[i]);
    }
    if(a==='another')return pick();
    if(a==='near'){const done=doneOf(aside.near);return done?show(done):open({...aside.near,kind:'claim'})}
    if(a==='insist')return open({...aside,insist:true});
    if(a==='locate'){
      if(!locate())notify('在正文里找不到这句话了。','warning');
      else if(innerWidth<820)close(false);
      return;
    }
    if(a==='toggle-diff'){
      diffOpen=!diffOpen;render(true);
      if(diffOpen){panel.querySelector('#rd-rewrite')?.focus({preventScroll:true});panel.querySelector('.ar-action-card')?.scrollIntoView({block:'end'})}
      return;
    }
    if(a==='reset-draft'){edits.delete(curr.id);draft=reviewOf(item(),curr).rewrite;render(true);panel.querySelector('#rd-rewrite')?.focus({preventScroll:true});return}
    if(a==='accept')return apply();
    if(a==='restore')return restore();
    if(a==='library')return choose();
  }
  window.CounterReview={mount,open,history,back,resume,suspend,hasSelection:()=>!!host?.currentTarget()?.text};
})();
