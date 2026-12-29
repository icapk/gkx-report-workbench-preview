(() => {
  'use strict';
  const {esc,icon,btn,line,note,states,taskName,pairs,message}=window.ReviewDialogs;
  const {qualityScore,bands,standards,focus}=window.ReviewEngine;
  const byId=id=>document.getElementById(id);
  const notify=window.reportActions.notify;
  const disabled=condition=>condition?'disabled':'';
  const badge=(text,tone='')=>'<span class="au-badge '+tone+'">'+text+'</span>';
  const textLink=(op,label,attr='')=>btn(op,label,'au-link',attr);
  const quote=value=>'<blockquote>'+esc(value)+'</blockquote>';
  const footer=(left,right)=>'<footer class="au-footer">'+left+right+'</footer>';
  const section=(html,classes='')=>'<div class="au-body '+classes+'">'+html+'</div>';
  const title=(label,sub)=>'<strong>'+label+'</strong><small>'+sub+'</small>';
  const diff=x=>'<span class="au-diff"><del>'+esc(x.before)+'</del>'+(x.after==null?'':'<span>→</span><ins>'+esc(x.after||'删除')+'</ins>')+'</span>';
  const reviewBtn=(action='run')=>btn(action,icon('again',18)+'重新审查','au-restart');
  const view=()=>({tab:'list',filter:'',status:'pending',open:null});
  function init(options){
    let data,db,bridge,dialogs;
    const {editor,report}=options;
    const panels={q:byId('audit-quality'),d:byId('debate-panel')};
    const views={q:view(),d:view()};
    const runs={q:null,d:null};
    const qualityArchive=byId('audit-archive');
    let returnToQuality;
    function archive(on=true){
      if(on) returnToQuality=panels.q.contains(document.activeElement)?document.activeElement:null;
      panels.q.hidden=on;qualityArchive.hidden=!on;
      window.ReviewMotion?.appear(on?qualityArchive:panels.q);
      const opener=returnToQuality?.isConnected?returnToQuality:panels.q.querySelector('[data-au="detail"]');
      (on?byId('audit-return'):opener)?.focus({preventScroll:true});
    }
    function summary(score,label,round,entries,v){
      // 评分和问题筛选共用一行，把空间留给当前意见。
      const number=score==null?'待核验':score+'<small>分</small>';
      const detail=btn('detail','<strong>'+number+'</strong><span>'+label+icon('down',13)+'</span>',
        'au-score'+(score==null?' quiet':''),'aria-label="评分明细" title="'+round+' · 查看评分明细"');
      const cols=entries.map(([key,label,count,tone])=>{
        const value=typeof count==='number'?count:esc(count);
        return btn('filter:'+key,'<strong class="'+(tone||'')+'">'+value+'</strong><span>'+label+'</span>',
          'au-total'+(typeof count!=='number'?' au-total-text':''),'aria-pressed="'+(key===v.filter)+'" aria-label="'+label+' '+count+
          (typeof count==='number'?' 项':'')+'" title="'+(key===v.filter?'取消筛选':'筛选'+label)+'"');
      }).join('');
      return '<div class="au-stats">'+detail+'<div class="au-totals">'+cols+'</div></div>';
    }
    function tabs(v,labels,filters){
      const entries=labels.map(([value,label])=>labels.length===1?'<strong>'+label+'</strong>':
        btn('tab:'+value,label,'','aria-pressed="'+(v.tab===value)+'"')).join('');
      const filter=v.tab==='list'?'<label class="au-filter"><select aria-label="处理状态">'+pairs(filters,v.status)+'</select>'+icon('down')+'</label>':'';
      return '<div class="au-tabs">'+entries+filter+'</div>';
    }
    // A row navigates within the draft. Only its disclosure button changes the list layout.
    function cardHead(x,i,v,tag,{single=false,quick=false,change='',title=x.title}={}){
      const open=v.open===i;
      const context=[x.chapter,x.type].filter(Boolean).join(' · ');
      const copy='<span class="review-copy"><strong>'+esc(title)+'</strong>'+
        (change?'':'<span class="review-caption">'+esc(context)+'</span>')+'</span>';
      const label=x.invalid?'原文位置已变化':'定位原文';
      const jump=btn('locate:'+i,copy+change+tag,'review-jump au-card-head',
        'aria-label="'+esc(title+'，'+label+'，'+context)+'" title="'+esc(label+(x.chapter?' · '+x.chapter:''))+'"'+
        (v.current===x?' aria-current="location"':''));
      const toggle=single?'':btn('expand:'+i,icon('down',16),'review-toggle',
        'aria-expanded="'+open+'" data-tip="'+(open?'收起':'展开')+'详情" aria-label="'+(open?'收起':'展开')+'详情，'+esc(title)+'"');
      return '<div class="review-row">'+jump+(quick?btn('fix:'+i,'修正','au-quick'):'')+toggle+'</div>';
    }
    // 重画前后认得出是同一条，动效才接得上
    const article=(x,classes='')=>'<article class="review-entry'+classes+'" data-key="'+esc([x.p,x.type,x.before].join('|'))+'">';
    // 处理完一条，接着打开它后面那一条；列表停在原处
    function openNext(k,from){
      const rows=(k==='q'?qList:dItems)(views[k]);
      views[k].open=(rows.find(([n])=>n>=from)||rows.at(-1))?.[0]??null;
    }
    function openOf(v,items){
      if(v.open===null||v.open>=0&&!items.some(([i])=>i===v.open))v.open=items[0]?.[0]??null;
    }
    function canQ(x){
      return !x.invalid&&x.state==='pending'&&!(x.kind==='business'&&db.q.dirty)&&x.after!=null&&data.safeWord(x,x.after);
    }
    function qList(v){
      return db.q.items.map((x,i)=>[i,x]).filter(([,x])=>(!v.filter||x.kind===v.filter)&&x.state===v.status);
    }
    function qBatch(items){
      const used=[];
      for(const [,x] of items) {
        if(!canQ(x)||x.method==='rewrite')continue;
        if(used.some(y=>x.p===y.p&&x.at<y.at+y.before.length&&x.at+x.before.length>y.at))continue;
        used.push(x);
      }
      return used;
    }
    function comparison(x){
      const part=(label,y,action)=>{
        const at=y.phrase.indexOf(y.before);
        return btn(action,'<span>'+label+'</span><span>'+esc(y.phrase.slice(0,at))+
          '<mark>'+esc(y.before)+'</mark>'+esc(y.phrase.slice(at+y.before.length))+'。</span>',
          'au-compare','title="定位'+esc(y.chapter)+'"');
      };
      return '<blockquote>'+part('前文',x.other,'other')+part('本节',x,'here')+'</blockquote>';
    }
    function qCard(i,x,v,stale){
      const open=v.open===i,ignored=x.state==='ignored',manual=!canQ(x);
      const locked=stale||x.invalid||(x.kind==='business'&&db.q.dirty);
      const tag=x.invalid?badge('位置变更','mid'):ignored?badge('已忽略'):manual?badge('需核实','mid'):'';
      const canQuick=!open&&!locked&&!ignored&&!manual&&x.method!=='rewrite';
      const head=cardHead(x,i,v,tag,{quick:canQuick,change:open||tag?'':diff(x)});
      if(!open)return article(x,' au-compact')+head+'</article>';
      const actions=ignored?btn('restore:'+i,'恢复处理','au-outline',disabled(locked)):
        textLink('ignore:'+i,'忽略',disabled(locked))+
        btn((manual?'manual:':'fix:')+i,manual?'人工修正':'修正','au-outline',disabled(locked));
      // 旧记录的说明会重复标题中已标出的数量差异。
      const reason=x.other?x.reason.replace(/^两处的[^。]+数量不同。/,''):x.reason;
      return article(x)+head+
        (x.other?comparison(x):'<blockquote>'+diff(x)+'</blockquote>')+
        '<p>'+esc(reason)+'</p>'+
        '<div class="au-actions">'+actions+'</div></article>';
    }
    function checks(){
      return '<div class="au-checks">'+standards.map(([label,desc])=>line('<div>'+title(label,desc)+'</div>',
        '<span aria-label="未发现问题">'+icon('check',17)+'</span>')).join('')+'</div>';
    }
    function qEmpty(v,stale){
      if(v.status!=='ignored'&&v.filter==='business'&&(db.q.dirty||!db.q.included))
        return '<wb-empty pose="listen" size="compact" heading="业务规则待审查" note="点击下方「重新审查」，检查已启用的业务规则。"></wb-empty>';
      if(v.status==='ignored'||(v.filter&&db.q.items.some(x=>x.state===v.status))){
        const title=v.status==='ignored'&&!v.filter?'暂无已忽略的问题':'当前分类没有匹配的问题';
        return '<wb-empty pose="sift" size="compact" heading="'+title+'">'+
          btn('all',v.status==='ignored'?'查看待更正问题':'清除筛选')+'</wb-empty>';
      }
      if(stale)return message('正文已修改，请重新审查');
      const ignored=db.q.items.filter(x=>x.state==='ignored'&&(!v.filter||x.kind===v.filter)).length;
      const title=ignored?'已处理全部待更正项':v.filter==='business'?'未发现业务规则问题':
        db.q.included&&!db.q.dirty&&!v.filter?'未发现待更正问题':'未发现基础质量问题';
      return '<div class="au-done">'+icon('check',16)+'<strong>'+title+'</strong></div>'+
        (ignored?note('已忽略 '+ignored+' 项。忽略的基础问题仍计入扣分。'):
         v.filter!=='business'&&!db.q.included?note('重新审查时，会同时检查已启用的业务规则。'):'')+
        ((!v.filter||v.filter==='basic')&&!db.q.items.some(x=>x.kind==='basic')?checks():'');
    }
    function quality(){
      const q=db.q,v=views.q,stale=data.qStale();
      if(q.skipped){
        const s=options.cycle.get();
        const checks=window.GkxQualityUI.reviewChecks(s);
        const detail=s.stoppedDuring==='rewriting'?'已跳过本轮自动修改。':
          s.stoppedDuring==='continuing'?'已跳过未完成的续写。':'已跳过 '+(checks.length-s.checked)+' 项检查。';
        const items=checks.map(row=>'<li data-state="'+row.status+'"><span>'+esc(row.name)+'</span>'+
          '<span>'+esc(row.label)+'</span></li>').join('');
        return section('<header><h3><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="21" height="21"><path d="M12 2 4 5v6c0 5 3 8 8 11 5-3 8-6 8-11V5Z"/><path d="M9 11.5h6"/></svg>自动审查已终止</h3>'+
          '<p>已按 '+esc(s.version)+' 生成成稿。'+detail+'</p></header>'+
          '<div class="au-line"><strong>第 '+s.round+' 轮审查</strong><span>已检查 '+s.checked+' / '+checks.length+' 项</span></div>'+
          '<ul class="au-results">'+items+'</ul>'+
          note(stale?'正文已修改。重新审查可查看当前正文的评分和修正建议。':'重新审查可获取当前正文的评分和修正建议。'),'au-skipped')+
          footer(textLink('archive','查看交付时的审查结果'+icon('right')),btn('run',icon('again',16)+'重新审查','au-outline'));
      }
      const pending=q.items.filter(x=>x.state==='pending'),basic=pending.filter(x=>x.kind==='basic').length;
      const count=q.dirty?'待重审':!q.included?'未检查':pending.length-basic;
      const items=qList(v),batch=qBatch(items);
      const action=batch.length>1&&!stale
        ?btn('batch','一键修正 '+batch.length+' 项','au-outline')
        :!items.length?textLink('archive','查看交付时的审查结果'+icon('right')):'';
      openOf(v,items);
      return summary(qualityScore(q.items),'质量评分',(q.included?'手动审查':'自动审查')+' · 第 '+q.round+' 轮',
        [['basic','基础问题',basic],['business','业务规则',count,q.dirty?'mid':!q.included?'quiet':'']],v)+
        tabs(v,[['list','错误更正 <b>'+pending.length+'</b>']],{pending:'待更正',ignored:'已忽略'})+
        section((stale?note('正文已修改，请重新审查后再处理。'):q.dirty?note('业务规则已更新，重新审查后生效。'):'')+
          (items.length?items.map(([i,x])=>qCard(i,x,v,stale)).join(''):qEmpty(v,stale)))+
        footer(reviewBtn(),action);
    }
    function overview(){
      const points=data.points();
      const count=points.length;
      if(!count)return section('<wb-empty size="compact" pose="listen" heading="暂无可审查的观点" note="识别到正文中的核心观点后，可在这里发起全文观点审查。"></wb-empty>');
      return section('<div class="au-intro"><h3>全文观点审查</h3>'+
        '<p>将审查正文中的 <b>'+count+'</b> 条核心观点。</p></div>'+
        '<div class="au-criteria">'+focus.map(([label,desc],i)=>'<div class="au-focus">'+icon(['search','logic','scale'][i],18)+
          '<div>'+title(label,desc)+'</div></div>').join('')+'</div>'+
        '<p class="au-hint">点击正文中的 <mark>高亮观点</mark>，可直接审查这一条。</p>'+
        note('审查使用本地示例规则，结果需人工复核。'),'au-scope')+
        footer('',btn('run','开始全文审查','au-outline au-start'));
    }
    function dChecklist(t){
      return t.items.map((x,i)=>{
        const tag=badge(x.risk?bands[x.risk][1]+(t.full?' · '+bands[x.risk][2]+' 分':''):'待核验',x.risk||'');
        return '<article class="review-entry">'+cardHead(x,i,views.d,tag,{single:true,title:(i+1)+'. '+x.title})+
          note(esc(x.reason))+textLink('opinion:'+i,'查看意见'+icon('right'))+'</article>';
      }).join('')+note('每个核心观点只计一次。修改后重新审查，评分才会更新。');
    }
    function dItems(v){
      return db.d.items.map((x,i)=>[i,x]).filter(([,x])=>
        (!v.filter||v.filter===(x.risk||'unknown'))&&(v.status==='all'||x.state===v.status));
    }
    function argumentQuote(x){
      const match=x.before.match(/适合先做小批试用|先批准|共同确认|一条可复查的入选依据|已经具备量产条件|先在[^，。]+开展小批试用|\d+(?:\.\d+)?[%％](?:以上)?|所有|一定会|均能够|必然|唯一|因此|导致/);
      if(!match||x.state==='pass')return quote(x.before);
      return '<blockquote>'+esc(x.before.slice(0,match.index))+'<mark>'+esc(match[0])+'</mark>'+esc(x.before.slice(match.index+match[0].length))+'</blockquote>';
    }
    function dCard(i,x,v,locked,single=false){
      const open=single||v.open===i,tag=badge(bands[x.risk]?.[0]||'待核验',x.risk||'');
      const head=cardHead(x,i,v,tag,{single});
      if(!open)return article(x,' au-compact')+head+'</article>';
      const lock=disabled(locked||x.invalid);
      const actions=x.state==='pending'?textLink('ignore:'+i,'忽略',lock)+
        btn('fix:'+i,'采纳改写','au-outline',x.after?lock:'disabled data-tip="暂无可采纳的改写建议"'):'';
      return article(x)+head+argumentQuote(x)+
        (x.sources?.length?'<details class="au-source-detail"><summary>关联材料 '+x.sources.length+' 份</summary>'+x.sources.map(esc).join('<br>')+'</details>':'')+
        (x.state!=='pending'?note(states[x.state]):'')+
        '<p>'+esc(x.reason)+'</p>'+
        (x.after||x.applied?'<h4>'+(x.applied?'已采纳改写':'建议改写')+'</h4><p>'+esc(x.applied||x.after)+'</p>':'')+
        (x.invalid?note('原文位置已变化，请重新审查。'):'')+
        (actions?'<div class="au-actions">'+actions+'</div>':'')+'</article>';
    }
    function debate(){
      const t=db.d,v=views.d;
      if(!t||(!t.full&&!t.pointReview))return overview();
      const locked=t.live!==data.stamp(),stale=data.dStale();
      const warning=locked?'正文已修改，请重新审查后再处理。':stale?'正文有修改，重新审查后更新结果。':'';
      // 单条由正文直接触发，不设置范围选择器、全文评分或一条记录的筛选器。
      if(!t.full){
        return '<div class="au-point-title"><strong>观点审查</strong></div>'+
          section((warning?note(warning):'')+dCard(0,t.items[0],v,locked,true),'au-single')+
          footer(textLink('download',icon('save')+'下载本轮成果'),btn('run','全文观点审查','au-outline'));
      }
      const counts=Object.keys(bands).map(r=>[r,bands[r][0],t.items.filter(x=>x.risk===r).length,r]);
      const ungraded=t.items.filter(x=>!x.risk).length;
      if(ungraded)counts.push(['unknown','待核验',ungraded,'quiet']);
      const items=dItems(v),pending=t.items.filter(x=>x.state==='pending').length;
      const batch=items.filter(([,x])=>x.state==='pending'&&!x.invalid&&x.after);
      openOf(v,items);
      return summary(t.total,'综合评分',taskName(t),counts,v)+
        tabs(v,[['list','审查意见 <b>'+t.items.length+'</b>'],['checks','审查清单']],
          {all:'全部意见',...states})+
        section((warning?note(warning):'')+(v.tab==='checks'?dChecklist(t):items.length?
          items.map(([i,x])=>dCard(i,x,v,locked)).join(''):(!t.items.length?
            '<wb-empty size="compact" pose="nap" heading="本轮暂无审查意见"></wb-empty>':
            '<wb-empty size="compact" pose="sift" heading="'+(!pending&&v.status==='pending'?'本轮意见已处理':'没有符合筛选条件的意见')+'">'+
            btn('all','查看全部意见')+'</wb-empty>')))+
        footer(reviewBtn(),v.tab==='list'&&batch.length>1&&!locked?btn('batch','批量改写预览','au-outline'):
          textLink('download',icon('save')+'下载本轮成果'));
    }
    function status(k){
      const job=runs[k],busy=job.busy;
      return section('<div class="au-progress" role="status">'+(busy?'<i></i>':'')+
        title(busy?(k==='q'?'正在审查正文':job.target?'正在审查这条观点':'正在审查全文观点'):job.message,
          busy?(k==='q'?'核对基础质量与业务规则':'核对证据、论证逻辑与结论'):'已保留正文和修改记录')+'</div>')+
        footer(busy?'':textLink('cancel',(k==='q'?!db.q.skipped:db.d)?'返回审查结果':'返回'),busy?btn('stop','停止审查','au-outline'):btn('run','重新尝试','au-outline'));
    }
    function refresh(k,keep=false,how='',settle=null){
      const panel=panels[k],scroll=keep?panel.querySelector('.au-body')?.scrollTop:0;
      const play=window.ReviewMotion?.list(panel,how);
      const active=document.activeElement;
      const inside=panel.contains(active);
      const action=inside&&active.dataset.au;
      const itemIndex=inside?[...panel.querySelectorAll('.au-body > article')].indexOf(active.closest('article')):-1;
      panel.innerHTML=runs[k]?status(k):k==='q'?quality():debate();
      const body=panel.querySelector('.au-body');
      if(scroll&&body)body.scrollTop=scroll;
      settle?.();
      play?.();
      if(!inside||panel.hidden)return;
      // Don't leave Enter on another correction when the previous row disappears.
      let next;
      if(active.matches('select'))next=panel.querySelector('.au-filter select');
      else if(itemIndex>=0&&!action?.startsWith('expand:')){
        const cards=panel.querySelectorAll('.au-body > article');
        next=cards[Math.min(itemIndex,cards.length-1)]?.querySelector('.au-card-head');
      }else if(action)next=panel.querySelector('[data-au="'+CSS.escape(action)+'"]');
      if(!next||next.disabled)next=panel.querySelector('.au-tabs [aria-pressed=true], [data-au="detail"], .au-footer button:enabled');
      next?.focus({preventScroll:true});
      if(body?.contains(next)&&next.matches(':focus-visible'))next.scrollIntoView({block:'nearest'});
    }
    function stop(k,message='已停止审查'){
      clearTimeout(runs[k]?.timer);runs[k]={message,target:runs[k]?.target};refresh(k);
      if(k==='d')window.ReportDebateLayout.setActivity('');
    }
    function run(k,target=null){
      if(runs[k]?.busy)return;
      const doc=data.stamp();
      const job={busy:true,target};
      runs[k]=job;refresh(k);
      if(k==='d')window.ReportDebateLayout.setActivity('审查中');
      job.timer=setTimeout(()=>{
        if(doc!==data.stamp())return stop(k,'正文已修改，请重新审查');
        try {
          if(k==='q')data.scanQuality();
          else {
            if(!data.scanDebate(target))return stop(k,'当前观点已变更，请重新审查');
            window.ReportDebateLayout.setActivity('');
          }
          runs[k]=null;views[k]=view();
          if(k==='d'&&!db.d.items.some(x=>x.state==='pending'))views.d.status='all';
          if(job.focus){
            const index=db.d.items.findIndex(x=>x.p===job.focus.p&&x.at===job.focus.at);
            if(index>=0)return focusOpinion(index);
          }
          refresh(k,false,'result');
        } catch(error) { console.error(error);stop(k,'审查未完成'); }
      },target?300:950);
    }
    function afterEdit(k,from=0){
      const v=views[k];
      if(k==='d'&&!dItems(v).length){v.filter='';v.status=db.d.items.some(x=>x.state==='pending')?'pending':'all';}
      openNext(k,from);
      refresh(k,true,'fix');refresh(k==='q'?'d':'q',true);
    }
    function undoEdit(kind,items){
      if(runs.q?.busy||runs.d?.busy)return '请等待本次审查完成。';
      const redo=!!items[0].undone;
      const changes=items.map(item=>({item,to:redo?item.replacement:item.before}));
      if(!data.commit(kind,changes,!redo,redo))return '正文或审查规则已变化，未覆盖现有内容。请核对后再试。';
      // 在记录中操作时，保留背后审阅栏的页签、筛选条件和滚动位置。
      refresh('q',true);refresh('d',true);
    }
    function showPoint(event){
      const target=event.detail;
      const [point]=data.points(target);
      if(!point)return;
      window.ReportDebateLayout.setOpen(true);
      bridge.clearHighlight();
      const task=db.d;
      const matching=task&&(task.full||task.pointReview)&&task.doc===data.stamp()
        ?task.items.findIndex(x=>!x.invalid&&x.p===point.p&&x.at===point.at&&x.before===point.before):-1;
      if(runs.d?.busy){
        if(!runs.d.target){runs.d.focus=point;return;}
        clearTimeout(runs.d.timer);
      }
      runs.d=null;
      if(matching>=0){
        window.ReportDebateLayout.setActivity('');
        focusOpinion(matching);
        window.ReviewMotion?.flash(panels.d.querySelector('[data-au="locate:'+matching+'"]')?.closest('.review-row'),'#fff3e0');
      }else run('d',target);
    }
    function focusOpinion(index){
      const v=views.d;
      v.tab='list';v.filter='';v.status='all';v.open=index;v.current=db.d.items[index];
      refresh('d');
      const body=panels.d.querySelector('.au-body');
      const item=body.querySelector('[data-au="locate:'+index+'"]')?.closest('article');
      if(item)body.scrollTop+=item.getBoundingClientRect().top-body.getBoundingClientRect().top;
    }
    function handle(k,action){
      const [op,param]=action.split(':'),i=Number(param),v=views[k],q=k==='q';
      const list=db[k]?.items;
      const x=list?.[i],active=list?.[v.open];
      const apply=changes=>{if(data.commit(k,changes))afterEdit(k,i||0)};
      switch(op) {
        case 'run':return run(k,runs[k]?.target??null);
        case 'stop':return stop(k);
        case 'cancel':runs[k]=null;break;
        case 'archive':return archive();
        case 'detail':return q?dialogs.qualityDetails():dialogs.debateDetails();
        case 'download':return dialogs.download(db.d);
        case 'tab':v.tab=param;v.open=null;if(!q&&param==='checks')v.filter='';break;
        case 'all':v.status=q?'pending':'all';v.filter='';v.open=null;break;
        case 'filter':
          v.filter=v.filter===param?'':param;v.open=null;
          if(!q){v.tab='list';v.status='all';}
          else if(v.tab==='list'&&v.filter&&v.status==='ignored'&&!qList(v).length)v.status='pending';
          break;
        case 'expand':
          v.open=v.open===i?-1:i;
          refresh(k,true,'open',()=>{
            if(v.open<0)return;
            const article=panels[k].querySelector('[data-au="expand:'+i+'"]')?.closest('article');
            const body=panels[k].querySelector('.au-body');
            if(article&&article.getBoundingClientRect().bottom>body.getBoundingClientRect().bottom)
              body.scrollTop+=article.getBoundingClientRect().top-body.getBoundingClientRect().top;
          });
          return;
        case 'opinion':case 'other':case 'here':case 'locate':{
          const row=op==='other'||op==='here'?active:x;
          const target=op==='other'?row.other:row;
          v.current=data.locate(target,target.applied??target.before)?row:null;
          if(op==='opinion')return focusOpinion(i);
          for(const jump of panels[k].querySelectorAll('.review-jump')){
            if(v.current && list[Number(jump.dataset.au.split(':')[1])]===v.current)jump.setAttribute('aria-current','location');
            else jump.removeAttribute('aria-current');
          }
          return;
        }
        case 'restore':case 'ignore':
          x.state=op==='ignore'?'ignored':'pending';data.save();v.open=null;
          if(!q&&v.status==='all')v.status='pending';
          if(op==='restore'&&!(q?qList(v):dItems(v)).length)v.status='pending';
          if(!q&&!dItems(v).length){v.filter='';v.status='all';}
          openNext(k,i+1);
          break;
        case 'fix':return apply([{item:x,to:x.after}]);
        case 'manual':
          if(q&&x&&!canQ(x))dialogs.correct(x,apply);
          return;
        case 'batch':
          if(q)return apply(qBatch(qList(v)).map(item=>({item,to:item.after})));
          return dialogs.batchPreview(dItems(v).map(([,item])=>item).filter(item=>item.state==='pending'&&!item.invalid&&item.after),apply);
      }
      const how={ignore:'ignore',restore:'ignore',tab:'filter',all:'filter',filter:'filter',cancel:'filter'}[op];
      refresh(k,how==='ignore',how);
    }
    function mount(host){
      bridge=host;data=window.ReviewDocument.connect(options,host);db=data.db;
      dialogs=window.ReviewDialogs.connect({data,refresh,archive,report,undoEdit,focusOpinion});
      byId('audit-return').onclick=()=>archive(false);
      for(const [k,panel] of Object.entries(panels)){
        panel.addEventListener('click',e=>{
          const button=e.target.closest('button[data-au]');
          if(button)return handle(k,button.dataset.au);
          if(e.target.closest('details,button,a,input,select,label,textarea')||!window.getSelection()?.isCollapsed)return;
          const jump=e.target.closest('article.review-entry')?.querySelector('.review-jump');
          if(jump)handle(k,jump.dataset.au);
        });
        panel.addEventListener('change',e=>{
          if(e.target.matches('select')){views[k].status=e.target.value;views[k].open=null;refresh(k,false,'filter');}
        });
        refresh(k);
      }
      let timer;
      editor.addEventListener('input',()=>{
        if(data.isWriting())return;
        clearTimeout(timer);
        timer=setTimeout(()=>{
          refresh('q',true);refresh('d',true);
        },150);
      });
      editor.addEventListener('report-review-point',showPoint);
    }
    window.CounterReview={
      mount,
      rules:()=>dialogs.rules(),
      edits:()=>dialogs.edits(),
      suspend(){bridge.clearHighlight();}
    };
  }
  window.ReportAudit={init};
})();
