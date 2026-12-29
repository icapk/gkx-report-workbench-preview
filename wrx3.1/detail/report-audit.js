// 右栏的质量审查和对抗审查。两个面板各看各的条目，共用评分卡、条目卡片和重新审查。
(() => {
  'use strict';
  const {esc,icon,btn,note,pairs}=window.ReviewDialogs;
  const {risks,settled}=window.ReviewEngine;
  const byId=id=>document.getElementById(id);
  const notify=window.reportActions.notify;
  const names={q:'质量审查',d:'对抗审查'};
  const tabs=[['pending','待处理'],['changed','已修改'],['ignored','已忽略']];
  const inTab=(x,tab)=>tab==='changed'?settled(x):x.state===tab;
  const badge=(text,tone='')=>'<span class="au-badge '+tone+'">'+text+'</span>';
  const tag=text=>'<span class="au-tag">'+text+'</span>';
  const textLink=(op,label,attr='')=>btn(op,label,'au-link',attr);
  const section=html=>'<div class="au-body">'+html+'</div>';
  const empty=(pose,heading,text='',action='')=>'<wb-empty pose="'+pose+'" size="compact" heading="'+heading+'"'+(text?' note="'+text+'"':'')+'>'+action+'</wb-empty>';
  const figure=n=>n==null?'—':String(n);
  // 较上次的涨跌。null 是没有可比的分数，0 是持平
  const delta=(n,title)=>n==null?'':'<span class="au-delta'+(n<0?' down':n?'':' same')+'" title="'+title+'">'+
    (n?(n>0?'↑ ':'↓ ')+Math.abs(n):'持平')+'</span>';
  const levelText={high:'高',mid:'中',low:'低',none:'无'};     // 对抗审查的卡片和评分卡共用
  const changedText='原文已变更，请重新审查';
  const view=()=>({tab:'pending',type:'',open:null});

  function init(options){
    let data,db,bridge,dialogs,job=null,locating=false;
    const {editor,report}=options;
    const panels={q:byId('audit-quality'),d:byId('debate-panel')};
    const views={q:view(),d:view()};
    const kinds=Object.keys(panels);
    const items=k=>db[k]?.items||[];
    const shown=new Map();     // 面板上次画出来时，各条的原文是否已变更

    /* ---- 评分卡 ---- */
    // 左边圆环是综合评分，右边两项审查各一行。圆环和进度条的长度就是得分。
    const shortName={证据可靠性:'证据',逻辑严密性:'逻辑',适用边界:'边界'};
    function scoreRow(name,weight,score,change,info,compared){
      return '<div class="au-part"><div class="au-part-head"><span>'+name+'<small>'+weight+'</small></span>'+
        '<div class="au-bar" role="progressbar" aria-label="'+name+'得分" aria-valuemin="0" aria-valuemax="100"'+
        (score==null?' aria-valuetext="未评分"':' aria-valuenow="'+score+'"')+'><i style="width:'+(score??0)+'%"></i></div>'+
        (change||(compared?'<span></span>':''))+'<b class="'+(score==null?'quiet':'')+'">'+figure(score)+'</b></div>'+
        '<div class="au-part-info">'+info+'</div></div>';
    }
    function scoreCard(){
      const s=data.scores(),open=items('q').filter(x=>x.state==='pending').length;
      const quality=db.q?'<span>待修改 <b>'+open+'</b></span>':'<span>未完成审查</span>';
      const debate=db.d?.full?risks(db.d.items).map(([name,level])=>
        '<span title="'+name+'：'+levelText[level]+'">'+(shortName[name]||name)+' '+badge(levelText[level],level)+'</span>').join(''):'<span>未做全文审查</span>';
      const basis=s.estimated?'较最近一次正式分':'较上次审查';
      const compared=s.change.q!=null||s.change.d!=null;
      const compare=s.total==null?'未评分':s.estimated?'<span title="按已处理的条目估算，重新审查后得出正式分">预估</span>'+delta(s.change.total,basis):
        s.first?'首次审查':s.change.total==null?'':'较上次'+delta(s.change.total,basis);
      return '<section class="au-scorecard" aria-label="评分"><div class="au-total-score"><div class="au-ring">'+
        '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36.5"/>'+
        (s.total?'<circle class="value" cx="40" cy="40" r="36.5" pathLength="100" stroke-dasharray="'+s.total+' 100"/>':'')+'</svg>'+
        '<strong class="'+(s.total==null?'quiet':'')+'" title="满分 100">'+figure(s.total)+'</strong><span>综合评分</span></div>'+
        '<p>'+compare+'</p></div><div class="au-parts'+(compared?' compared':'')+'">'+
        scoreRow('质量审查','40%',s.q,delta(s.change.q,basis),quality,compared)+scoreRow('对抗审查','60%',s.d,delta(s.change.d,basis),debate,compared)+'</div></section>';
    }

    /* ---- 条目 ---- */
    const visible=k=>items(k).filter(x=>inTab(x,views[k].tab)&&(!views[k].type||x.type===views[k].type));
    const typesOf=k=>{
      const base=k==='q'?window.GkxQR2Data.rules.map(rule=>rule[1]):window.ReviewEngine.focus.map(([name])=>name);
      return [...new Set([...base,...items(k).map(x=>x.type)])];
    };
    function filters(k){
      const v=views[k];
      const buttons=tabs.map(([key,label])=>btn('tab:'+key,label+' <b>'+items(k).filter(x=>inTab(x,key)).length+'</b>','',
        'aria-pressed="'+(v.tab===key)+'"')).join('');
      return '<div class="au-tabs">'+buttons+'<label class="au-filter"><select aria-label="问题类型">'+
        pairs({'':'全部类型',...Object.fromEntries(typesOf(k).map(name=>[name,name]))},v.type)+'</select>'+icon('down')+'</label></div>';
    }
    function actions(x){
      const {id}=x;
      if(x.state==='ignored')return btn('restore:'+id,'恢复处理','au-outline');
      if(settled(x))return btn('undo:'+id,'撤回','au-outline');
      return textLink('ignore:'+id,'忽略')+btn('handled:'+id,'已处理','au-outline')+
        btn('adopt:'+id,'采纳改写','au-outline',!x.after||data.moved(x)?'disabled':'');
    }
    // 标题就是问题类型；同类型的卡片靠第二行的章节和原文区分，展开后原文在下方，不重复。
    function card(k,x){
      const open=views[k].open===x.id;
      // 对抗审查一直标风险等级；质量审查只标「待修改」，处理后消失
      const mark=k==='d'?badge(levelText[x.risk],x.risk):x.state==='pending'?badge('待修改'):'';
      const flags=(data.moved(x)?tag('原文已变更'):'')+(x.single?tag('单条审查'):'')+
        (x.state==='applied'?tag('已采纳'):x.state==='handled'?tag('已处理'):x.state==='ignored'?tag('已忽略'):'');
      const head='<div class="review-row">'+btn('expand:'+x.id,'<span class="review-copy"><strong>'+esc(x.type)+'</strong>'+
        '<span class="review-caption">'+flags+'<span>'+esc([x.chapter,open?'':x.before].filter(Boolean).join(' · '))+'</span></span></span>'+
        mark+'<span class="review-toggle" aria-hidden="true">'+icon('down',16)+'</span>','review-jump au-card-head','aria-expanded="'+open+'"')+'</div>';
      if(!open)return '<article class="review-entry au-compact" data-key="'+x.id+'">'+head+'</article>';
      const applied=x.state==='applied';
      const hints=x.state!=='pending'?[]:[x.single?'单条审查不参与计分。':'',
        !x.after?'暂无改写稿，请自行修改':data.moved(x)?changedText:''].filter(Boolean);
      return '<article class="review-entry" data-key="'+x.id+'">'+head+'<div class="au-detail-body">'+
        '<h4>原文</h4><blockquote>'+esc(x.before)+'</blockquote>'+
        (x.after?'<h4>'+(applied?'已采纳的改写':'推荐改写')+'</h4><blockquote class="au-after">'+esc(x.after)+'</blockquote>':'')+
        '<h4>'+(x.after?'改写意见':'审查意见')+'</h4><p>'+esc(x.reason)+'</p>'+
        (!x.after&&x.needed?'<h4>需要补充</h4><p>'+esc(x.needed)+'</p>':'')+
        (x.sources?.length?'<details class="au-source-detail"><summary>关联材料 '+x.sources.length+' 份</summary>'+x.sources.map(esc).join('<br>')+'</details>':'')+
        hints.map(note).join('')+'<div class="au-actions">'+actions(x)+'</div></div></article>';
    }
    function list(k){
      const v=views[k],rows=visible(k);
      if(rows.length)return rows.map(x=>card(k,x)).join('');
      if(v.type&&items(k).some(x=>inTab(x,v.tab)))return empty('sift','这个类型下没有条目','',btn('alltypes','查看全部类型'));
      if(v.tab==='changed')return empty('nap','暂无已修改的条目');
      if(v.tab==='ignored')return empty('nap','暂无已忽略的条目');
      if(!items(k).length)return empty('nap','未发现待处理的问题');
      return empty('nap','条目已处理完','重新审查可获取当前正文的正式分。');
    }

    /* ---- 面板 ---- */
    const busy=k=>job&&(k==='d'||job.quality);
    const rerun=()=>btn('run',icon('again',18)+'重新审查','au-restart');
    const footer=html=>'<footer class="au-footer">'+html+'</footer>';
    const ready=k=>visible(k).filter(x=>x.state==='pending'&&x.after&&!data.moved(x));
    const batch=k=>ready(k).length>1?btn('batch','批量采纳','au-outline'):'';
    function progress(){
      const percent=Math.round(job.done/job.total*100);
      return section('<div class="au-running" role="status"><strong>'+(job.single?'正在审查这条观点':'正在审查')+'</strong><b>'+percent+'%</b>'+
        '<div class="au-bar"><i style="width:'+percent+'%"></i></div>'+note('停止后保留当前的分数和条目。')+'</div>')+
        footer(btn('stop','停止审查','au-outline'));
    }
    function quality(){
      if(!db.q){
        const stopped=options.cycle.get().phase==='skipped';
        return section(empty('listen',stopped?'质量审查已停止':'质量审查未完成','重新审查后，可查看得分和需要处理的条目。'))+footer(rerun());
      }
      return filters('q')+section(list('q'))+footer(rerun()+batch('q'));
    }
    function debate(){
      const count=data.points().length;
      const start=btn('start','开始全文审查','au-outline au-start',count?'':'disabled');
      if(!db.d)return section(count?'<div class="au-intro"><h3>还没有做过全文对抗审查</h3><p>将逐条审查正文中的 '+count+
        ' 条高亮观点，核对证据、推理和适用边界。</p></div>'+'<p class="au-hint">也可以点击或划选正文中的 <mark>高亮观点</mark>，点「审查此观点」只看这一条。</p>':
        empty('listen','暂无可审查的观点','识别到正文中的高亮观点后，可在这里开始全文审查。'))+footer(start);
      if(!db.d.full)return filters('d')+section(list('d'))+footer(start);
      return filters('d')+section(list('d'))+footer(rerun()+batch('d'));
    }
    function refresh(k,keep=false,how=''){
      const panel=panels[k],scroll=keep?panel.querySelector('.au-body')?.scrollTop:0;
      for(const x of items(k))shown.set(x.id,data.moved(x));
      const play=window.ReviewMotion?.list(panel,how);
      const active=document.activeElement,inside=panel.contains(active);
      const action=inside&&active.dataset.au;
      const index=inside?[...panel.querySelectorAll('.au-body > article')].indexOf(active.closest('article')):-1;
      panel.innerHTML=scoreCard()+(busy(k)?progress():k==='q'?quality():debate());
      const body=panel.querySelector('.au-body');
      if(scroll&&body)body.scrollTop=scroll;
      play?.();
      if(!inside||panel.hidden)return;
      // 条目处理完会离开列表，焦点落到接替它位置的那一条
      let next=active.matches('select')?panel.querySelector('.au-filter select'):action&&panel.querySelector('[data-au="'+CSS.escape(action)+'"]:enabled');
      if(!next&&index>=0){
        const cards=panel.querySelectorAll('.au-card-head');
        next=cards[Math.min(index,cards.length-1)];
      }
      next||=panel.querySelector('.au-tabs [aria-pressed=true], .au-footer button:enabled');
      next?.focus({preventScroll:true});
    }
    const refreshAll=(k,how)=>{for(const x of kinds)refresh(x,true,x===k?how:'')};

    /* ---- 展开与定位 ---- */
    // 标记跟着展开的卡片走。收起、换一条时清掉。
    function reveal(k,x){
      locating=true;
      try{data.show(x)}finally{locating=false}
      const body=panels[k].querySelector('.au-body'),el=body?.querySelector('[data-key="'+x.id+'"]');
      if(!el)return;
      const box=el.getBoundingClientRect(),frame=body.getBoundingClientRect();
      if(box.bottom>frame.bottom||box.top<frame.top)body.scrollTop+=box.top-frame.top;
    }
    function open(k,x){
      for(const other of kinds)if(other!==k&&views[other].open!==null){views[other].open=null;refresh(other,true);}
      views[k].open=x?x.id:null;
      refresh(k,true,'open');
      if(x)reveal(k,x);else bridge.clearHighlight();
    }
    function focusItem(k,x){
      const v=views[k];
      v.type='';v.tab=tabs.find(([key])=>inTab(x,key))[0];
      open(k,x);
    }

    /* ---- 审查 ---- */
    function stop(){
      if(!job)return;
      clearInterval(job.timer);job=null;
      window.ReportDebateLayout.setActivity('');
      for(const k of kinds)refresh(k);
    }
    // 先质量审查，再对抗审查。全部完成后一次换上新结果。
    function run({q,d,target=null}){
      if(job)return;
      const points=target?1:d?data.points().length:0;
      const checks=q?window.GkxQR2Data.rules.length+window.QualityCycle.customRules.get().filter(rule=>rule.enabled).length:0;
      job={quality:q,single:!!target,done:0,total:Math.max(1,checks+points)};
      for(const k of kinds)if(busy(k))views[k].open=null;
      bridge.clearHighlight();
      if(d)window.ReportDebateLayout.setActivity('审查中');
      for(const k of kinds)refresh(k);
      job.timer=setInterval(()=>{
        if(++job.done<job.total){for(const k of kinds)if(busy(k))refresh(k);return;}
        const single=job.single;
        stop();
        try{
          if(single){
            const item=data.reviewPoint(target);
            if(!item)return notify('这条观点已变更，请重新选择后再审查。','warning');
            return focusItem('d',item);
          }
          if(!data.review({q,d}))notify('没有可审查的内容。','warning');
          for(const k of kinds){if(k==='q'?q:d)views[k]=view();refresh(k,false,'result');}
        }catch(error){console.error(error);notify('审查未完成，请重新尝试。','error');for(const k of kinds)refresh(k);}
      },target?500:420);
    }
    // 每次都两项全跑，没做过全文对抗审查也一样。正文里没有高亮观点时，对抗审查无内容可审，只跑质量审查。
    const restart=()=>run({q:true,d:!!db.d?.full||data.points().length>0});

    /* ---- 操作 ---- */
    function done(k,x,how){
      views[k].open=null;
      refreshAll(k,how);
      if(x)data.show(x);else bridge.clearHighlight();
    }
    function adopt(k,list){
      const result=data.adopt(k,list);
      if(!result)return;
      const {done:fixed,moved}=result;
      if(list.length===1){
        if(moved.length){refreshAll(k,'open');notify(changedText,'warning');bridge.clearHighlight();return;}
        return done(k,fixed[0],'fix');
      }
      done(k,fixed.at(-1),'fix');
      notify([fixed.length?'已采纳 '+fixed.length+' 条':'',moved.length?moved.length+' 条'+changedText:''].filter(Boolean).join('，'),moved.length?'warning':'success');
    }
    // 修改记录里也走这里。返回空字符串表示已撤回。
    function undo(record){
      if(job)return '请等待本次审查完成。';
      const message=data.undo(record);
      if(!message)for(const k of kinds){if(k===record.kind)views[k].open=null;refresh(k,true,k===record.kind?'fix':'');}
      return message;
    }
    function handle(k,action){
      const [op,param]=action.split(':'),v=views[k];
      const x=items(k).find(item=>item.id===Number(param));
      if(op==='stop')return stop();
      if(job)return notify('请等待本次审查完成。','warning');
      switch(op){
        case 'run':return restart();
        case 'start':return run({q:false,d:true});
        case 'tab':v.tab=param;v.open=null;bridge.clearHighlight();return refresh(k,false,'filter');
        case 'alltypes':v.type='';v.open=null;return refresh(k,false,'filter');
        case 'expand':return open(k,v.open===x.id?null:x);
        case 'adopt':return adopt(k,[x]);
        case 'handled':data.settle(k,x);return done(k,null,'fix');
        case 'ignore':data.ignore(k,x);return done(k,null,'ignore');
        case 'restore':data.ignore(k,x,false);return done(k,null,'ignore');
        case 'undo':{
          const record=db.records.find(r=>r.item===x.id&&!r.undone);
          const message=record?undo(record):'没有找到这条修改记录。';
          if(message)notify(message,'warning');
          return;
        }
        case 'batch':return dialogs.batchPreview(ready(k),list=>adopt(k,list));
      }
    }
    // 点击或划选高亮观点后点「审查此观点」
    function showPoint({detail:target}){
      if(job)return notify('请等待本次审查完成。','warning');
      if(!data.points(target).length)return;
      window.ReportDebateLayout.setOpen(true);
      run({q:false,d:true,target});
    }
    function mount(host){
      bridge=host;data=window.ReviewDocument.connect(options,host);db=data.db;
      dialogs=window.ReviewDialogs.connect({data,undo});
      for(const [k,panel] of Object.entries(panels)){
        panel.addEventListener('click',e=>{
          const button=e.target.closest('button[data-au]');
          if(button)handle(k,button.dataset.au);
        });
        panel.addEventListener('change',e=>{
          if(e.target.matches('select')){views[k].type=e.target.value;views[k].open=null;bridge.clearHighlight();refresh(k,false,'filter');}
        });
        refresh(k);
      }
      editor.addEventListener('report-review-point',showPoint);
      // 正文改动后，展开的卡片跟着更新能不能采纳
      let timer;
      editor.addEventListener('input',()=>{
        if(data.isWriting())return;
        clearTimeout(timer);
        timer=setTimeout(()=>{if(!job)for(const k of kinds)if(items(k).some(x=>data.moved(x)!==!!shown.get(x.id)))refresh(k,true);},300);
      });
    }
    window.CounterReview={
      mount,
      rules:()=>dialogs.rules(),
      edits:()=>dialogs.edits(),
      reviewReport:()=>dialogs.reviewReport(db,data.scores()),
      // 离开面板时收起卡片，标记一起清掉。窄屏定位正文时会自动收栏，标记要留着。
      suspend(k){
        if(locating)return;
        bridge.clearHighlight();
        if(views[k]?.open!=null){views[k].open=null;refresh(k,true);}
      }
    };
  }
  window.ReportAudit={init};
})();
