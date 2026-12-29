// 正文适配层。质量审查、对抗审查与正文工具共用段落索引、选区和保存路径。
(() => {
  'use strict';
  function connect({editor,sessionId,revision,cycle,report,draftKey,auditExample},bridge) {
    const engine=window.ReviewEngine, quality=window.QualityCycle;
    const delivered=cycle.get();
    const key='wrx3.1:rw-audit:v2:'+JSON.stringify([sessionId,revision,delivered.version]);
    const currentVersion=()=>window.reportActions.versionName()||delivered.version;
    const notify=window.reportActions.notify;
    let db,saveWarned=false,writing=false;
    const replayStart=delivered.replayStart;
    const auditStorage=()=>report.reviewPreview?sessionStorage:localStorage;
    try { db=JSON.parse(auditStorage().getItem(key)); } catch {}
    if(!Array.isArray(db?.records) || db.replayStart!==replayStart) {
      db={records:[],accepted:[],seq:0,q:null,d:null,replayStart};
    }
    upgrade();
    // 以前存的数据：维度改过名、对抗审查换过计分方式，记录里还有以前各轮和示例历史
    function upgrade(){
      if(!db.history&&db.accepted)return;
      const renamed={证据充分性:'证据可靠性',推理有效性:'逻辑严密性'};
      db.accepted=db.records.filter(x=>x.kind==='d'&&x.action==='applied'&&!x.undone&&!x.example)
        .map(x=>({item:x.item,applied:x.applied,type:renamed[x.type]||x.type}));
      db.records=db.records.filter(x=>!x.example&&db[x.kind]?.round===x.round);
      for(const x of [...db.records,...(db.d?.items||[])])x.type=renamed[x.type]||x.type;
      if(db.d?.full)db.d.base=engine.debateScore(db.d.items.map(x=>({...x,state:'pending'})));
      delete db.history;
    }
    // 手动保存（12-28）：正文没保存就离开，这段时间做的审查处理一并作废，修改记录才和正文对得上。
    // kept 是正文“已保存”时的审查记录，正文有未保存的修改时不更新它
    const reportDraft=window.ReportDraft;
    let kept=null,dropped=false;
    const keep=()=>{try{kept=auditStorage().getItem(key)}catch{}};
    function save(){
      if(dropped)return;
      try { auditStorage().setItem(key,JSON.stringify(db)); }
      catch { if(!saveWarned)notify('本机存储空间不足，本次修改记录仅在此页面有效。','warning');saveWarned=true; }
      if(!reportDraft?.dirty())keep();
    }
    reportDraft?.onClean(()=>{remember();keep();});
    reportDraft?.onDiscard(()=>{
      dropped=true;
      try{kept===null?auditStorage().removeItem(key):auditStorage().setItem(key,kept)}catch{}
    });

    /* ---- 正文定位 ---- */
    const nodes=()=>[...editor.querySelectorAll(':scope > p')];
    const clip=(node,range)=>{
      const prefix=document.createRange();
      prefix.selectNodeContents(node);
      prefix.setEnd(range.startContainer,range.startOffset);
      return prefix.toString().length;
    };
    // 引用按钮等不可改的内容换成等长的换行，偏移和 textContent 保持一致。
    function plain(el){
      let text=el.textContent;
      for(const part of el.querySelectorAll(bridge.reserved)){
        const range=document.createRange();
        range.selectNodeContents(part);
        const start=clip(el,range), size=part.textContent.length;
        text=text.slice(0,start)+'\n'.repeat(size)+text.slice(start+size);
      }
      return text;
    }
    const rows=()=>nodes().map((el,p)=>({p,chapter:bridge.sectionTitle(el),text:plain(el)}));
    function inBlock(el,at,term){
      if(!el||!term||at<0||el.textContent.slice(at,at+term.length)!==term)return null;
      const r=bridge.rangeFor(el,{start:at,end:at+term.length});
      if(!r||r.toString()!==term||[...el.querySelectorAll(bridge.reserved)].some(n=>r.intersectsNode(n)))return null;
      return r;
    }
    const atStart=(text,at)=>!text.slice(0,at).trim()||/[。！？；!?;\n]\s*$/.test(text.slice(0,at));
    // 审查时的原文在正文里的位置：先看原来那一段，再看同一章的其他段落。
    function spots(item){
      const blocks=nodes(),list=[];
      const order=[item.p,...blocks.keys()].filter((p,i)=>blocks[p]&&(!i||p!==item.p&&bridge.sectionTitle(blocks[p])===item.chapter));
      for(const p of order){
        const text=blocks[p].textContent, lead=item.whole&&plain(blocks[p]), hits=[];
        for(let at=text.indexOf(item.before);at>=0;at=text.indexOf(item.before,at+1))
          if(inBlock(blocks[p],at,item.before)&&(!item.whole||atStart(lead,at)))hits.push({p,at});
        list.push(...hits.sort((a,b)=>Math.abs(a.at-item.at)-Math.abs(b.at-item.at)));
      }
      return list;
    }
    // 句首加了字，或相同的句子少了一处（分不清删的是哪处），都算原文已变更。已采纳的那几处不算少。
    function find(item){
      const list=spots(item);
      const used=item.copies>1?db.records.filter(x=>x.action==='applied'&&!x.undone&&x.before===item.before&&x.chapter===item.chapter).length:0;
      return list.length&&list.length+used>=(item.copies||1)?list[0]:null;
    }
    // 展开卡片时定位。找不到原文就不高亮，也不提示。
    function show(item){
      const record=item.state==='applied'&&current(item);
      const spot=record?place(record):item.state==='applied'?null:find(item);
      const text=record?record.applied:item.before;
      if(!spot||!bridge.locateReview(nodes()[spot.p],spot.at,text,record?'done':'')){bridge.clearHighlight();return false;}
      return true;
    }
    // 入口仅接受高亮段落及笔迹偏移，无法传入自由划选的文字。
    function points(target=null){
      const list=[];
      nodes().forEach((el,p)=>{
        if(!el.classList.contains('rw-key-point')||(target&&target.el!==el))return;
        const runs=[];
        for(const r of window.ReportHighlights.ranges(el,report)){
          const at=clip(el,r),before=r.toString(),last=runs.at(-1);
          if(last&&last.at+last.before.length===at)last.before+=before;
          else runs.push({at,before});
        }
        // 不连续的笔迹分开定位，避免改写中间的普通文字和引用。
        for(const run of runs){
          if(target&&(target.offset<run.at||target.offset>=run.at+run.before.length))continue;
          const at=run.at+run.before.length-run.before.trimStart().length,before=run.before.trim();
          if(!before||!inBlock(el,at,before))continue;
          const refs=bridge.cited({paragraph:p}),sources=[...new Set(refs.map(x=>x.title||x.name).filter(Boolean))];
          list.push({p,at,before,chapter:bridge.sectionTitle(el),citations:refs.length,sources});
          break;
        }
      });
      return list;
    }

    /* ---- 审查 ---- */
    // 记下原文是不是从句首开始、同一章里有几处，用来判断之后有没有变更
    function fresh(item){
      const el=nodes()[item.p],next={...item,id:++db.seq,state:'pending'};
      next.whole=!!el&&atStart(plain(el),item.at);
      next.copies=spots(next).length;
      return next;
    }
    const nextRound=kind=>(Number(db[kind]?.round)||0)+1;
    // 修改记录只留本轮，换上新结果时清空
    const clearRecords=kind=>{db.records=db.records.filter(x=>x.kind!==kind);};
    function setQuality(items,extra={}){
      const round=nextRound('q');
      clearRecords('q');
      db.q={items:items.map(fresh),round,when:Date.now(),version:currentVersion(),base:quality.score(items),...extra};
    }
    // 下载文本不含引用按钮的序号和临时阅读控件。
    const submitted=()=>JSON.stringify([...editor.children].map(el=>{
      const copy=el.cloneNode(true);
      copy.querySelectorAll('[data-source],button').forEach(marker=>marker.remove());
      return [el.tagName,copy.textContent];
    }));
    // 按当前正文重审。两项都审时一起换成新结果，中途停止不留半份结果。
    function review({q,d}){
      const targets=d?points():[];
      if(d&&!targets.length&&!q)return false;
      // 换结果前记下这一次的正式分，评分卡用它算“较上次”。没重审的那一项沿用原来的上次分
      const was={q:db.q?.base??null,d:db.d?.full?db.d.base:null};
      db.last={q:q?was.q:db.last?.q??null,d:targets.length?was.d:db.last?.d??null,total:engine.total(was.q,was.d)};
      if(q)setQuality(quality.inspect(rows(),{title:report.title,rules:quality.customRules.get()}));
      if(targets.length){
        const items=targets.map(point=>fresh(engine.assess(point,db.accepted))),round=nextRound('d');
        clearRecords('d');
        db.d={items,full:true,round,when:Date.now(),version:currentVersion(),base:engine.debateScore(items),source:submitted()};
      }
      save();return true;
    }
    // 单条审查只给出问题和风险，不动已有分数。
    function reviewPoint(target){
      const [point]=points(target);
      if(!point)return null;
      const item={...fresh(engine.assess(point,db.accepted)),single:true};
      if(!db.d)db.d={items:[],full:false,round:nextRound('d'),when:Date.now(),version:currentVersion(),base:null,source:submitted()};
      db.d.items=db.d.items.filter(x=>!(x.single&&x.state==='pending'&&x.before===item.before&&x.p===item.p));
      db.d.items.unshift(item);
      save();return item;
    }
    function scores(){
      const {round2,total,debateScore}=engine;
      const q=db.q?quality.score(db.q.items):null, d=db.d?.full?debateScore(db.d.items):null, all=total(q,d);
      const gap=(now,then)=>now==null||then==null?null:round2(now-then);
      const qDelta=gap(q,db.q?.base)||0,dDelta=gap(d,db.d?.base)||0,estimated=all!=null&&!!(qDelta||dDelta);
      // 处理问题后是预估分，和最近一次正式分比；没有预估时，正式分和上一次审查比。没有可比的为 null
      const last=db.last||{};
      const change=estimated?{q:qDelta||null,d:dDelta||null,total:gap(all,total(db.q.base,db.d.base))}:
        {q:qDelta||gap(q,last.q),d:dDelta||gap(d,last.d),total:gap(all,last.total)};
      // 以前存的数据没有上次分，审过不止一轮的不能写成首次审查
      const first=all!=null&&last.total==null&&(!!db.last||db.q.round===1&&db.d.round===1);
      return {q,d,total:all,qDelta,dDelta,estimated,change,first};
    }

    /* ---- 处理意见 ---- */
    const current=item=>db.records.find(x=>x.item===item.id&&!x.undone);
    const itemOf=record=>[...(db.q?.items||[]),...(db.d?.items||[])].find(x=>x.id===record.item);
    // 修改过的那一段还是不是改完时的样子
    function place(record){
      const blocks=nodes(),same=p=>blocks[p]&&blocks[p].textContent===record.paragraph&&!!inBlock(blocks[p],record.at,record.undone?record.before:record.applied);
      const p=record.paragraph==null?-1:same(record.p)?record.p:[...blocks.keys()].findIndex(same);
      return p<0?null:{p,at:record.at};
    }
    function writable(){
      if(editor.hidden)return false;
      if(editor.querySelector('.rw-rewrite-card')){notify('请先完成或取消正文中的改写。','warning');return false;}
      try {
        const saved=localStorage.getItem(draftKey);
        if(saved!==lastDraft && saved!==window.reportActions.safeHTML(editor.innerHTML)){
          notify('这份报告在其他页面有新的修改，请刷新后再操作。','warning');return false;
        }
      }catch {}
      return true;
    }
    // 换掉一处文字。同一段里其他修改记录跟着平移，被盖住的那条不能再直接撤回。
    function replace(p,at,from,to,self){
      const block=nodes()[p],range=inBlock(block,at,from);
      if(!range)return false;
      const kin=db.records.filter(x=>x!==self&&x.action==='applied'&&place(x)?.p===p);
      range.deleteContents();
      range.insertNode(document.createTextNode(to));
      block.normalize();
      for(const x of kin){
        const size=(x.undone?x.before:x.applied).length;
        if(x.at>=at+from.length)x.at+=to.length-from.length;
        else if(x.at+size>at){x.paragraph=null;continue;}
        x.paragraph=block.textContent;
      }
      return true;
    }
    function changed(){
      writing=true;
      try {editor.dispatchEvent(new Event('input',{bubbles:true}));} finally {writing=false}
    }
    const record=(kind,item,extra)=>db.records.unshift({id:++db.seq,item:item.id,kind,round:db[kind].round,version:currentVersion(),
      time:Date.now(),chapter:item.chapter,title:item.title,type:item.type,reason:item.reason,before:item.before,
      ...(item.single?{single:true}:{}),...extra});
    // 审查后正文又改过，找不到原文了，改写稿就不能直接替换
    const moved=item=>item.state==='pending'&&!!item.after&&!find(item);
    function adopt(kind,items){
      if(!writable())return null;
      const done=[],stale=[];
      for(const item of items){
        if(item.state!=='pending'||!item.after)continue;
        const spot=find(item);
        if(!spot||!replace(spot.p,spot.at,item.before,item.after)){stale.push(item);continue;}
        item.state='applied';
        record(kind,item,{action:'applied',applied:item.after,p:spot.p,at:spot.at,paragraph:nodes()[spot.p].textContent});
        if(kind==='d')db.accepted.push({item:item.id,applied:item.after,type:item.type});
        done.push(item);
      }
      if(done.length)changed();
      save();
      return {done,moved:stale};
    }
    function settle(kind,item){
      item.state='handled';
      record(kind,item,{action:'handled',p:item.p});
      save();
    }
    // 忽略也记一条，修改后为空。恢复处理时把这条拿掉。
    function ignore(kind,item,on=true){
      item.state=on?'ignored':'pending';
      if(on)record(kind,item,{action:'ignored',p:item.p});
      else db.records=db.records.filter(x=>!(x.item===item.id&&x.action==='ignored'));
      save();
    }
    // 撤回一条记录。成功返回空字符串，否则返回原因。
    function undo(entry){
      if(entry.undone)return '';
      if(entry.action==='ignored'){ignore(entry.kind,itemOf(entry)||{id:entry.item},false);return '';}
      if(entry.action==='applied'){
        const spot=place(entry);
        if(!spot)return '该文段已再次编辑，无法直接撤回';
        if(!writable()||!replace(spot.p,spot.at,entry.applied,entry.before,entry))return '正文暂时无法修改，请稍后再试。';
        Object.assign(entry,{p:spot.p,paragraph:nodes()[spot.p].textContent});
      }
      entry.undone=true;entry.updatedAt=Date.now();
      const item=itemOf(entry);
      if(item)item.state='pending';
      if(entry.action==='applied'){
        db.accepted=db.accepted.filter(x=>x.item!==entry.item);
        changed();
        bridge.locateReview(nodes()[entry.p],entry.at,entry.before);
      }
      save();
      return '';
    }
    function changeLog(){
      return db.records.slice().sort((a,b)=>b.time-a.time||b.id-a.id).map(item=>({item,kind:item.kind,moved:item.action==='applied'&&!item.undone&&!place(item)}));
    }
    function showRecord(entry){
      const spot=place(entry);
      return !!spot&&bridge.locateReview(nodes()[spot.p],spot.at,entry.undone?entry.before:entry.applied,entry.undone?'':'done');
    }

    let lastDraft=null;
    const remember=()=>{try{lastDraft=localStorage.getItem(draftKey)}catch{}};
    remember();
    editor.addEventListener('input',remember);
    // 首轮沿用写作阶段那次自动质审的结果。中途停止的没有结果，等用户重新审查。
    if(!db.q && delivered.phase==='done'){
      setQuality(auditExample?quality.inspect(rows(),{title:report.title,rules:quality.customRules.get()}):
        delivered.issues.map(({id,resolved,location,locations,quote,suggestion,evidence,summary,impact,...item})=>item),{auto:true});
      save();
    }
    keep();
    return {db,save,points,rows,show,showRecord,review,reviewPoint,scores,adopt,settle,ignore,undo,changeLog,moved,
      isWriting:()=>writing};
  }
  window.ReviewDocument={connect};
})();
