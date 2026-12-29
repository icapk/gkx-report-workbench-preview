// 正文适配层。质量审查、对抗审查与正文工具共用段落索引、选区和保存路径。
(() => {
  'use strict';
  // 仅供固态电池审阅示例使用。把历史对照锚定到现有段落，不改写正文或重置已有草稿。
  function addExampleChanges(db,rows,blocks,version){
    const start=new Date();
    start.setDate(start.getDate()-1);
    start.setHours(14,0,0,0);
    const rounds=new Set();
    function add(kind,round,minutes,needle,before,after,title,type,reason,undone=false){
      const current=undone?before:after;
      const scope=needle||current;
      const row=rows.find(r=>r.text.includes(scope));
      if(!row)return;
      const {p,chapter,text}=row;
      const at=text.indexOf(current,text.indexOf(scope));
      if(at<0||at+current.length>text.indexOf(scope)+scope.length)return;
      // 用户已经在这段文字上做过修改时，以原记录为准。
      if([...db.records,...db.edits].some(x=>x.p===p&&x.at<at+current.length&&at<x.at+(x.applied??x.before).length))return;
      const time=start.getTime()+minutes*60000;
      const record={example:true,id:++db.seq,p,at,chapter,paragraph:blocks[p].textContent,version,round,
        title,type,reason,before,after,time,state:'pending'};
      if(undone)Object.assign(record,{undone:true,replacement:after,updatedAt:time+5*60000});
      else record.applied=after;
      if(kind==='q'){
        record.kind='basic';
        record.context=[text.slice(0,at).split(/[。\n]/).pop(),text.slice(at+current.length).split(/(?<=。)|\n/)[0]];
        db.records.push(record);
      }else db.edits.push(record);
      const key=kind+round;
      if(!rounds.has(key)){
        const prior=kind==='q'?(db.qualityHistory??=[]):db.history;
        prior.push({example:true,version,round,when:time-120000,items:[]});
        rounds.add(key);
      }
    }
    add('q',1,6,'产品的客户验证进度','验验证','验证','文字重复','文字规范','“验证”中多写了一个“验”字。');
    add('d',1,19,null,
      '建议管理层先批准边界明确的小批验证计划，约定应用场景、验收标准与退出条件。',
      '建议管理层在应用场景、验收标准与退出条件明确后，再批准小批验证计划。',
      '验证计划的批准条件不明确','结论严谨性','将验收标准和退出条件列为审批前提，便于管理层决定是否启动验证。',true);
    add('q',2,84,'实验室参数接近，批量供货','，，','，','标点符号错误','格式规范','两个分句之间重复使用了逗号。');
    add('q',2,91,'稳定运行时间和合格品产出','运行时问','运行时间','错别字','文字规范','这里指设备持续运行的时长，应使用“运行时间”。');
    add('d',2,104,null,
      '框架协议和意向订单可以计入已实现收入。','框架协议和意向订单另行列示，避免把潜在订单计作已实现收入。',
      '意向订单与实际收入混淆','论证逻辑','签约意向不能证明产品已经交付。应将潜在订单与实际交付分开统计。');
    add('d',2,112,null,
      '通过中试验证后，就可以扩大生产。','是否扩大生产，还要看连续多批的良率、单位成本与可靠性。',
      '扩产判断缺少依据','证据支撑','中试结果只反映样品在特定条件下的表现。判断能否扩产，还需核对连续生产的质量和成本记录。');
  }

  function connect({editor,sessionId,revision,cycle,report,draftKey,auditExample},bridge) {
    const rules=window.ReviewEngine;
    const delivered=cycle.get();
    const auditKey=version=>'rw-audit:v1:'+JSON.stringify([sessionId,revision,version]);
    const key=auditKey(delivered.version);
    const currentVersion=()=>window.reportActions.versionName()||delivered.version;
    const notify=window.reportActions.notify;
    let db,saveWarned=false,writing=false;
    const replayStart=delivered.replayStart;
    const auditStorage=()=>report.reviewPreview?sessionStorage:localStorage;
    try { db=JSON.parse(auditStorage().getItem(key)); } catch {}
    if(!db?.rules || !Array.isArray(db.history) || db.replayStart!==replayStart) {
      db={rules:structuredClone(rules.defaults),history:[],records:[],edits:[],seq:0,q:null,d:null,replayStart};
    }
    if(db.d?.items)db.d.items=db.d.items.map(rules.withProposal);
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
    const nodes=()=>[...editor.querySelectorAll(':scope > p')];
    const stamp=()=>JSON.stringify([...editor.children].map(el=>[el.tagName,el.textContent]));
    const clip=(node,range)=>{
      const prefix=document.createRange();
      prefix.selectNodeContents(node);
      prefix.setEnd(range.startContainer,range.startOffset);
      return prefix.toString().length;
    };
    function rows(){
      return nodes().map((el,p)=>{
        let text=el.textContent;
        for(const part of el.querySelectorAll(bridge.reserved)){
          const range=document.createRange();
          range.selectNodeContents(part);
          const start=clip(el,range), size=part.textContent.length;
          text=text.slice(0,start)+'\n'.repeat(size)+text.slice(start+size);
        }
        return {p,chapter:bridge.sectionTitle(el),text};
      });
    }
    function inBlock(el,at,term){
      if(!el||at<0||el.textContent.slice(at,at+term.length)!==term)return null;
      let r;
      if(term) r=bridge.rangeFor(el,{start:at,end:at+term.length});
      else if(at===0) {
        r=document.createRange();r.selectNodeContents(el);r.collapse(true);
      } else {
        r=bridge.rangeFor(el,{start:at-1,end:at});
        r?.collapse(false);
      }
      if(!r||r.toString()!==term||[...el.querySelectorAll(bridge.reserved)].some(n=>r.intersectsNode(n)))return null;
      return r;
    }
    const valid=(item,term=item.before)=>!item.invalid&&!!inBlock(nodes()[item.p],item.at,term);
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
    function locate(item,term=item.before){
      const block=nodes()[item.p];
      // A deletion has no remaining word to mark. Use the surrounding text only
      // while the paragraph still matches the saved correction.
      let anchor=item;
      if(term==='' && item.paragraph && item.paragraph===block?.textContent){
        const at=Math.max(0,item.at-6);
        anchor={...item,at};
        term=item.paragraph.slice(at,item.at+6);
      }
      if(!term||!block||item.chapter!==bridge.sectionTitle(block)||!valid(anchor,term)
        ||!bridge.locateReview(block,anchor.at,term)){
        bridge.clearHighlight();
        notify('原文位置已变化，请重新审查。','warning');return false;
      }
      return true;
    }
    function scanQuality(manual=true,keep=false){
      if(!keep)syncRecords();
      const previous=db.q;
      // 同一轮修正后会刷新待办，只有真正重新审查才归档上一轮未处理的意见。
      if(previous?.round&&!keep){
        const {items,round,when,version}=previous;
        (db.qualityHistory??=[]).unshift({items,round,when,version});
      }
      const included=keep?previous.included:manual;
      const used=keep?previous.used:included?structuredClone(db.rules):[];
      const items=rules.quality(rows(),used);
      if(keep) for(const item of items){
        if(previous.items.some(x=>!x.invalid&&x.state==='ignored'&&x.p===item.p&&x.at===item.at&&x.before===item.before&&x.type===item.type))
          item.state='ignored';
      }
      db.q={items,included,used,doc:stamp(),round:(previous?.round||0)+(keep?0:1),
        version:keep?previous.version:currentVersion(),
        when:keep?previous.when:Date.now(),dirty:keep&&previous.dirty};
      save();
    }
    // 记录保留段落快照。手动编辑后，只有仍匹配同一段内容的记录允许撤销。
    function syncRecords(){
      const blocks=nodes();
      for(const x of [...db.records,...db.edits]) {
        if(x.invalid)continue;
        const text=blocks[x.p]?.textContent;
        if(x.paragraph!=null&&x.paragraph!==text)x.invalid=true;
      }
    }
    const qStale=()=>db.q.doc!==stamp();
    const dStale=()=>!!db.d&&db.d.doc!==stamp();
    const safeWord=(x,to)=>!db.rules.some(rule=>rule.enabled&&rule.keys.some(k=>to.includes(k)&&!x.before.includes(k)));
    function scanDebate(target=null) {
      const full=!target, targets=points(target);
      if(!targets.length)return false;
      syncRecords();
      const prior=db.d;
      const edits=auditExample?db.edits.filter(x=>!x.example):db.edits;
      const items=targets.map(point=>rules.assess(point,edits));
      if(prior){
        const {live,doc,...record}=prior;
        db.history.unshift({...record,source:prior.source||doc});
      }
      const doc=stamp();
      const base=rules.qualityScore(rules.quality(rows()));
      // 下载文本不含引用按钮的序号和临时阅读控件。
      const source=JSON.stringify([...editor.children].map(el=>{
        const copy=el.cloneNode(true);
        copy.querySelectorAll('[data-source],button').forEach(marker=>marker.remove());
        return [el.tagName,copy.textContent];
      }));
      db.d={items,source,doc,live:doc,full,pointReview:!full,round:(prior?.round||0)+1,when:Date.now(),
        version:currentVersion(),
        ...rules.scores(items,base,full)};
      save();return true;
    }

    // 两类审查仍沿用原来的存储键，按采纳时间合并。续写前的交付版本仅供对照。
    function changeLog(){
      const entries=[],rounds=[],blocks=nodes();
      function collect(source,version,archived){
        for(const kind of ['q','d']){
          const prior=kind==='q'?source.qualityHistory:source.history;
          const byRound=new Map();
          const roundKey=x=>x.example?'example-'+x.round:x.round;
          for(const task of [source[kind],...(prior||[])]){
            if(!task?.round)continue;
            const round={kind,task,archived,version:task.version||version};
            rounds.push(round);
            byRound.set(roundKey(task),round);
          }
          const log=kind==='q'?source.records:source.edits;
          for(const item of log||[]){
            const round=byRound.get(roundKey(item));
            entries.push({kind,item,round,version:item.version||round?.version||version,archived,
              moved:!archived&&!matchesChange(item,blocks)});
          }
        }
      }
      collect(db,delivered.version,false);
      for(const version of new Set((delivered.previous||[]).map(row=>row.version))){
        if(!version||version===delivered.version)continue;
        try {
          const old=JSON.parse(auditStorage().getItem(auditKey(version)));
          if(old&&old.replayStart===replayStart)collect(old,version,true);
        } catch {} // 旧草稿不可用时仍可管理当前版本。
      }
      entries.sort((a,b)=>b.item.time-a.item.time||b.item.id-a.item.id);
      rounds.sort((a,b)=>b.task.when-a.task.when);
      return {entries,rounds};
    }
    function matchesChange(item,blocks){
      const block=blocks[item.p];
      const text=item.undone?item.before:item.applied;
      return !item.invalid && text!=null && block && item.chapter===bridge.sectionTitle(block)
        && block.textContent===item.paragraph && !!inBlock(block,item.at,text);
    }

    // 先在副本上检查全部改动，再一次写回。已保存的来源按钮、行内格式和其他段落保持不变。
    const anchors=()=>[...db.q.items,...db.records,...db.edits,...(db.d?.items||[])];
    function shift(item,from,to,except){
      const end=item.at+from.length,delta=to.length-from.length;
      for(const x of anchors()){
        if(x===item||x===except||x.invalid||x.p!==item.p)continue;
        if(x.at>=end)x.at+=delta;
        else if(x.at+(x.applied??x.before).length>item.at||x.at===item.at)x.invalid=true;
      }
    }
    const conflict=()=>{notify('原文或审查范围已变化，请重新审查后再操作。','warning');return false};
    function commit(kind,changes,undo=false,redo=false){
      const isQ=kind==='q',historical=undo||redo;
      const log=isQ?db.records:db.edits;
      const doc=stamp(),alignQuality=db.q.doc===doc,alignDebate=db.d?.live===doc;
      if(editor.hidden||!changes.length||(!historical&&!(isQ?alignQuality:alignDebate)))return conflict();
      if(editor.querySelector('.rw-rewrite-card')){notify('请先完成或取消正文中的改写。','warning');return false;}
      try {
        const saved=localStorage.getItem(draftKey);
        if(saved!==lastDraft && saved!==window.reportActions.safeHTML(editor.innerHTML))return conflict();
      }catch {}
      const blocks=nodes(), staged=new Map();
      const context=isQ&&!historical?rows():null;
      const ordered=changes.slice().sort((a,b)=>b.item.p-a.item.p||b.item.at-a.item.at);
      const touched=new Map();
      for(const {item,to} of ordered) {
        const {p,at}=item;
        const from=undo?item.applied:item.before;
        if(item.invalid||to===from||!blocks[p]||to==null||at+from.length>(touched.get(p)??Infinity))return conflict();
        // 跨轮撤回只校验这次要改动的段落，其他章节的新内容和审查状态保持原样。
        if(historical&&(!log.includes(item)||!!item.undone!==redo||!matchesChange(item,blocks)
          ||to!==(undo?item.before:item.replacement)))return conflict();
        if(!isQ&&!historical&&(item.state!=='pending'||!item.after||to!==item.after))return conflict();
        if(!undo&&isQ&&(!safeWord(item,to)||item.kind==='business'&&db.q.dirty)) {
          notify('请先检查业务禁用词，或重新审查后再试。','warning');return false;
        }
        touched.set(p,at);
        const tmp=staged.get(p)||blocks[p].cloneNode(true);
        const range=inBlock(tmp,at,from);
        if(!range||(!from&&blocks[p].textContent!==item.paragraph))return conflict();
        range.deleteContents();
        if(to)range.insertNode(document.createTextNode(to));
        tmp.normalize();
        staged.set(p,tmp);
      }
      const time=Date.now(),version=currentVersion();
      const spans=ordered.map(({item,to})=>window.ReviewMotion?.span(undo?item.applied:item.before,to)||[0,to.length]);
      for(const [p,tmp] of staged)blocks[p].replaceChildren(...tmp.childNodes);
      for(const {item,to} of ordered) {
        const x=historical&&!isQ&&!item.example&&db.d?.round===item.round?db.d.items[item.index]:null;
        shift(item,undo?item.applied:item.before,to,x);
        if(historical)item.updatedAt=time;
        if(redo){
          item.applied=to;item.undone=false;
          if(x){x.state='applied';x.applied=to;x.custom=item.custom;}
        } else if(undo){
          item.undone=true;item.replacement=item.applied;delete item.applied;
          if(x){x.state='pending';delete x.applied;delete x.custom;}
        } else {
          const record={...item,id:++db.seq,applied:to,time,version,round:db[kind].round};
          if(isQ){
            // 单字或标点需要上下文。只存当时的少量文字，不引用可变的正文快照。
            const {text}=context[item.p],end=item.at+item.before.length;
            record.context=[text.slice(0,item.at).split('\n').pop().slice(-20),
              text.slice(end).split('\n')[0].slice(0,20)];
          } else {
            record.index=db.d.items.indexOf(item);
            item.applied=to;item.state='applied';
          }
          log.unshift(record);
        }
      }
      for(const item of [...db.records,...db.edits]){
        if(!item.invalid&&staged.has(item.p))item.paragraph=blocks[item.p].textContent;
      }
      const marks=ordered.map(({item},i)=>({p:item.p,at:item.at+spans[i][0],end:item.at+spans[i][1]}));
      writing=true;
      try {editor.dispatchEvent(new Event('input',{bubbles:true}));} finally {writing=false}
      if(alignDebate)db.d.live=stamp();
      if(alignQuality&&!db.q.skipped)scanQuality(false,true);
      else save();
      const now=nodes();
      // 删掉的字没有落点，标它两边各一个字
      window.ReviewMotion?.changed(marks.map(({p,at,end})=>end>at?bridge.rangeFor(now[p],{start:at,end}):
        bridge.rangeFor(now[p],{start:Math.max(0,at-1),end:Math.min(now[p].textContent.length,at+1)})));
      notify(undo?'已撤销 '+changes.length+' 处修改':'已更新正文 '+changes.length+' 处');
      return true;
    }
    let lastDraft=null;
    const remember=()=>{try{lastDraft=localStorage.getItem(draftKey)}catch{}};
    remember();
    editor.addEventListener('input',remember);
    // A delivered draft can have an interrupted review. Don't silently start
    // another check or infer a perfect score from an empty issue list.
    if(!db.q && cycle.get().phase==='skipped'){
      db.q={skipped:true,items:[],included:false,used:[],doc:stamp(),round:0,dirty:false};
    }
    if(auditExample&&!db.exampleAdded&&!delivered.previous?.length){
      addExampleChanges(db,rows(),nodes(),currentVersion());
      db.exampleAdded=true;
      save();
    }
    if(!db.q)scanQuality(false);
    keep();
    return {db,save,scanQuality,scanDebate,points,valid,locate,stamp,rows,commit,changeLog,
      qStale,dStale,safeWord,isWriting:()=>writing};
  }
  window.ReviewDocument={connect};
})();
