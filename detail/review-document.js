// 正文适配层。质量审查、对抗审查与正文工具共用段落索引、选区和保存路径。
(() => {
  'use strict';
  function connect({editor,sessionId,revision,cycle,report,draftKey},bridge) {
    const rules=window.ReviewEngine;
    const key='rw-audit:v1:'+JSON.stringify([sessionId,revision,cycle.get().version]);
    const notify=window.reportActions.notify;
    let db,saveWarned=false,writing=false;
    try { db=JSON.parse(localStorage.getItem(key)); } catch {}
    if(!db?.rules || !Array.isArray(db.history)) {
      db={rules:structuredClone(rules.defaults),history:[],records:[],edits:[],seq:0,q:null,d:null};
    }
    function save(){
      try { localStorage.setItem(key,JSON.stringify(db)); }
      catch { if(!saveWarned)notify('本机存储空间不足，本次审查记录仅在此页面有效。','warning');saveWarned=true; }
    }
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
    const span=(item,term=item.before)=>({paragraph:item.p,start:item.at,end:item.at+term.length});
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
      if(!term||item.invalid||!bridge.locate(span(item,term),term)){
        notify('原文位置已变化，请重新审查。','warning');return;
      }
      editor.ownerDocument.getElementById('report-inspector').dispatchEvent(new Event('review-locate'));
    }
    function scanQuality(manual=true,keep=false){
      if(!keep)syncRecords();
      const previous=db.q;
      const included=keep?previous.included:manual;
      const used=keep?previous.used:included?structuredClone(db.rules):[];
      const items=rules.quality(rows(),used);
      if(keep) for(const item of items){
        if(previous.items.some(x=>!x.invalid&&x.state==='ignored'&&x.p===item.p&&x.at===item.at&&x.before===item.before&&x.type===item.type))
          item.state='ignored';
      }
      db.q={items,included,used,doc:stamp(),round:(previous?.round||0)+(keep?0:1),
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
      const items=targets.map(point=>rules.assess(point,db.edits));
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
        version:document.getElementById('rw-version-label').textContent.trim(),
        ...rules.scores(items,base,full)};
      save();return true;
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
      const isQ=kind==='q';
      if(editor.hidden||!changes.length||(isQ?qStale():db.d.live!==stamp()))return conflict();
      if(editor.querySelector('.rw-rewrite-card')){notify('请先完成或取消正文中的改写。','warning');return false;}
      try {
        const saved=localStorage.getItem(draftKey);
        if(saved!==lastDraft && saved!==window.reportActions.safeHTML(editor.innerHTML))return conflict();
      }catch {}
      const blocks=nodes(), staged=new Map();
      const ordered=changes.slice().sort((a,b)=>b.item.p-a.item.p||b.item.at-a.item.at);
      const touched=new Map();
      for(const {item,to} of ordered) {
        const {p,at}=item;
        const from=undo?item.applied:item.before;
        if(item.invalid||to===from||!blocks[p]||to==null||at+from.length>(touched.get(p)??Infinity))return conflict();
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
      const wasLive=!isQ&&db.q.doc===stamp();
      const alignDebate=isQ&&db.d?.live===stamp();
      for(const [p,tmp] of staged)blocks[p].replaceChildren(...tmp.childNodes);
      for(const {item,to} of ordered) {
        const log=isQ?db.records:db.edits;
        const x=(undo||redo)&&!isQ&&db.d.round===item.round?db.d.items[item.index]:null;
        shift(item,undo?item.applied:item.before,to,x);
        if(redo){
          item.applied=to;item.undone=false;
          if(x){x.state='applied';x.applied=to;x.custom=item.custom;}
        } else if(undo){
          if(isQ)log.splice(log.indexOf(item),1);
          else {
            item.undone=true;item.replacement=item.applied;delete item.applied;
            if(x){x.state='pending';delete x.applied;delete x.custom;}
          }
        } else {
          const record={...item,id:++db.seq,applied:to,time:Date.now()};
          if(!isQ) {
            record.round=db.d.round;record.index=db.d.items.indexOf(item);
            item.applied=to;item.custom=to!==item.after;item.state='applied';
            record.custom=item.custom;
          }
          log.unshift(record);
        }
      }
      for(const item of [...db.records,...db.edits]){
        if(!item.invalid&&staged.has(item.p))item.paragraph=blocks[item.p].textContent;
      }
      writing=true;
      try {editor.dispatchEvent(new Event('input',{bubbles:true}));} finally {writing=false}
      if(alignDebate||!isQ)db.d.live=stamp();
      if(isQ)scanQuality(false,true);
      else {
        if(wasLive&&db.q.items.length===0&&rules.quality(rows(),db.q.used).length===0)db.q.doc=stamp();
        save();
      }
      notify(undo?'已撤销 '+changes.length+' 处修改':'已更新正文 '+changes.length+' 处');
      return true;
    }
    let lastDraft=null;
    const remember=()=>{try{lastDraft=localStorage.getItem(draftKey)}catch{}};
    remember();
    editor.addEventListener('input',remember);
    if(!db.q)scanQuality(false);
    return {db,save,scanQuality,scanDebate,points,valid,locate,stamp,rows,commit,
      qStale,dStale,safeWord,isWriting:()=>writing};
  }
  window.ReviewDocument={connect};
})();
