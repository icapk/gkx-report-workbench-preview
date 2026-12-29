// 默认只列出实际写入正文的修改。选定轮次后在同一列表补充本轮其他意见。
(() => {
  'use strict';
  const {esc,icon,btn,when,states}=window.ReviewDialogs;
  const ui=window.ReadingIcons;
  const types={all:'全部',q:'质量审查',d:'对抗审查'};
  const status=entry=>entry.opinion?states[entry.item.state]:(entry.item.undone?'已撤回':'已应用');
  const replacement=item=>item.applied??item.replacement??'';
  const called=no=>window.reportActions.versionTitle(no);
  const source=entry=>[called(entry.version),entry.item.round?'第 '+entry.item.round+' 轮':'',entry.item.example?'示例':''].filter(Boolean);
  const date=time=>time?new Date(time).getFullYear()+'/'+when(time):'';
  const stamp=(item,short=false)=>item.time?'<time datetime="'+new Date(item.time).toISOString()+'">'+
    (short?when(item.time):date(item.time))+'</time>':'';

  function compare(entry){
    const {item:x,kind}=entry,to=replacement(x);
    if(entry.opinion)return '<div class="change-compare"><h4>原文</h4><p>'+esc(x.before)+'</p>'+
      (x.after!=null?'<h4>修改建议</h4><p>'+esc(x.after||'删除该内容')+'</p>':'')+'</div>';
    let before,after;
    if(kind==='q'){
      const [left,right]=x.context||['',''];
      const change=(value,tag)=>esc(left)+'<'+tag+'>'+esc(value.trim()?value:value.replace(/ /g,'·'))+'</'+tag+'>'+esc(right);
      before=change(x.before,'del');
      after=to?change(to,'ins'):esc(left+right);
    }else{
      ({before,after}=window.ReviewDiff.compare(x.before,to));
    }
    return '<div class="change-compare"><h4>修改前</h4><p>'+before+'</p>'+
      '<h4>修改后'+(!to?' · 已删除':'')+'</h4><p>'+(after||'已删除该内容')+'</p></div>';
  }
  function row(entry,i,showSource){
    const {item:x,kind}=entry;
    const flag=entry.opinion||x.undone?status(entry):entry.archived?'历史版本':entry.moved?'位置已变':'';
    return btn('change:'+i,
      '<span class="change-lines">'+
        '<span class="change-title"><strong>'+esc(x.title)+'</strong>'+stamp(x,true)+'</span>'+
        '<span class="change-context">'+
          (showSource?'<span class="change-type">'+types[kind]+'</span>':'')+
          '<span class="change-chapter">'+esc(x.chapter)+'</span>'+
          (flag?'<small>'+esc(flag)+'</small>':'')+
        '</span>'+
      '</span>','change-row','data-review-kind="'+kind+'"');
  }
  function detail(entry,data){
    const {item:x,kind,archived,moved,opinion,round}=entry;
    const current=opinion&&data.db[kind]===round.task;
    const canRestore=current&&!x.invalid&&x.state==='ignored';
    const updated=x.updatedAt?'<small>'+when(x.updatedAt)+(x.undone?' 撤回':' 重新应用')+'</small>':'';
    let actions='';
    if(archived)actions='<small>历史版本仅供查看。</small>';
    else if(moved)actions='<small>原文位置或内容已变化，仅保留历史对照。</small>';
    else if(opinion&&!current)actions='<small>此意见未写入正文。</small>';
    else {
      actions=btn('jump','定位正文'+ui.ArrowUpRight,'change-jump');
      if(!opinion)actions+=btn('reverse',x.undone?ui.RefreshCw+'重新应用':ui.Undo2+'撤回修改','au-outline');
      else if(canRestore)actions+=btn('restore','恢复处理','au-outline');
    }
    return '<div class="change-content" data-review-kind="'+kind+'">'+
      '<div class="au-line"><h3>'+esc(x.title)+'</h3><span class="change-status'+(x.undone||opinion?' reverted':'')+'">'+status(entry)+'</span></div>'+
      '<div class="change-meta"><span class="change-type">'+types[kind]+'</span>'+
        '<span>'+source(entry).map(esc).join(' · ')+'</span>'+stamp(x)+'</div>'+
      '<div class="change-place"><span>'+esc(x.chapter)+'</span>'+updated+'</div>'+
      compare(entry)+
      (x.reason?'<div class="change-reason"><h4>'+(opinion?'审查意见':'修改原因')+'</h4><p>'+esc(x.reason)+'</p></div>':'')+
      '</div><div class="change-actions">'+actions+'</div>';
  }
  function otherOpinions(round,changes){
    const {task,kind}=round;
    return task.items.flatMap((item,index)=>{
      // 撤回会使同一意见重新待处理，保留一条可重新应用的修改即可。
      if(item.state==='applied'||changes.some(x=>x.round===round&&(kind==='d'?x.item.index===index:
        x.item.p===item.p&&x.item.at===item.at&&x.item.type===item.type&&x.item.before===item.before)))return [];
      return [{...round,round,index,opinion:true,item:{...item,time:task.when,round:task.round}}];
    });
  }

  function mount(root,{data,undoEdit,close,error,clearError,download,submitted,focusOpinion,refresh}){
    let log=data.changeLog(),entries=log.entries,selected=0,kind='all',batch=[],round;
    const keys=Object.keys(types);
    const filters=keys.map((key,i)=>btn('source:'+i,types[key]+'<span>'+entries.filter(e=>key==='all'||e.kind===key).length+'</span>',
      'change-tab','data-review-kind="'+key+'" aria-pressed="'+(key===kind)+'"')).join('');
    root.innerHTML='<div class="change-bar"><div role="group" aria-label="修改来源">'+filters+'</div>'+
      '<label class="change-search">'+ui.Search+'<input type="search" aria-label="搜索修改记录" placeholder="搜索章节或修改内容"></label>'+
      '<div class="change-filters"></div></div>'+
      '<div class="change-summary" hidden></div>'+
      '<div class="change-main"><div class="change-nav"><nav aria-label="历史修改记录"></nav><div class="change-batch" hidden></div></div>'+
      '<section class="change-preview" aria-label="修改详情"></section></div>'+
      '<div class="change-empty" hidden></div>';
    const get=selector=>root.querySelector(selector);
    const search=get('input[type=search]');
    const nav=get('nav'),preview=get('.change-preview'),summary=get('.change-summary');
    const bulk=get('.change-batch'),empty=get('.change-empty'),main=get('.change-main');
    const tabs=root.querySelectorAll('.change-tab');
    let roundIndex=-1,filter='all';
    const controls=window.GkxQualityUI.mountChangeFilters(get('.change-filters'),applyFilters);
    root.closest('dialog').addEventListener('close',controls.unmount,{once:true});
    function applyFilters(nextRound=-1,nextStatus=filter){
      roundIndex=nextRound;
      filter=nextStatus;
      const options=[{value:-1,label:'全部轮次'}];
      log.rounds.forEach((r,i)=>{
        if(kind!=='all'&&r.kind!==kind)return;
        const version=r.archived?called(r.version)+' · ':'';
        options.push({value:i,label:version+types[r.kind].slice(0,2)+(r.task.example?'示例':'')+' · 第 '+r.task.round+' 轮'});
      });
      controls.render(options,roundIndex,filter);
      render(true);
    }
    function choose(i){
      selected=i;
      const submittedBtn=summary.querySelector('[data-au=submitted]');
      if(submittedBtn)submittedBtn.textContent='送审原文';
      const current=nav.querySelector('[data-au="change:'+i+'"]');
      nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
      current.setAttribute('aria-current','true');
      current.scrollIntoView({block:'nearest'});
      preview.innerHTML=detail(entries[i],data);
    }
    function batchButton(){
      bulk.hidden=batch.length<2;
      bulk.innerHTML=bulk.hidden?'':btn('batch','一键撤销 '+batch.length+' 项','',
        'data-tip="撤销列表中可撤回的质量修正"');
    }
    function render(reset=false){
      clearError();
      const query=search.value.trim().toLowerCase(),scroll=reset?0:nav.scrollTop;
      round=log.rounds[roundIndex];
      entries=round?log.entries.concat(otherOpinions(round,log.entries)):log.entries;
      summary.hidden=!round;
      if(round){
        const {task}=round,accepted=log.entries.filter(x=>x.round===round).length;
        summary.innerHTML='<span>'+esc(called(round.version))+' · '+date(task.when)+' · '+accepted+' 处修改</span>'+
          (round.kind==='d'&&!task.example?'<div>'+btn('submitted','送审原文')+btn('save',icon('save')+'下载本轮成果')+'</div>':'');
      }
      const matchesQuery=({item:x})=>[x.title,x.chapter,x.type,x.before,replacement(x)]
        .some(value=>value?.toLowerCase().includes(query));
      const visible=[];
      batch=[];
      entries.forEach((entry,i)=>{
        const {item:x}=entry;
        if(kind!=='all'&&kind!==entry.kind)return;
        if(round&&entry.round!==round)return;
        if(filter!=='all'&&(entry.opinion||(filter==='undone')!==!!x.undone))return;
        if(query&&!matchesQuery(entry))return;
        visible.push(i);
        if(kind==='q'&&!entry.opinion&&!x.undone&&!entry.moved&&!entry.archived)batch.push(x);
      });
      tabs.forEach((button,i)=>button.setAttribute('aria-pressed',String(keys[i]===kind)));
      main.hidden=!visible.length;empty.hidden=!!visible.length;
      const submittedBtn=summary.querySelector('[data-au=submitted]');
      if(submittedBtn)submittedBtn.hidden=main.hidden;
      if(!visible.length){
        const elsewhere=query?log.entries.filter(matchesQuery).length:0;
        if(query){
          empty.innerHTML='<wb-empty size="compact" pose="seek" heading="'+
            (elsewhere?'当前范围内没有匹配的修改':'没有找到与「'+esc(search.value.trim())+'」相关的修改')+
            '" note="'+(elsewhere?'全部记录中有 '+elsewhere+' 条与「'+esc(search.value.trim())+'」相关的修改。':'试试章节名称、问题类型或修改前后的文字。')+'">'+
            (elsewhere?btn('searchAll','在全部记录中查看','','data-primary'):'')+
            btn('clearQuery','清除搜索','',elsewhere?'data-link':'')+'</wb-empty>';
        } else if(filter!=='all'||kind!=='all'||round){
          const title=round&&filter==='all'?'本轮没有修改或其他意见':'没有符合筛选条件的记录';
          empty.innerHTML='<wb-empty size="compact" pose="sift" heading="'+title+'">'+btn('reset','清除筛选')+'</wb-empty>';
        } else {
          const withOpinions=log.rounds.findIndex(r=>otherOpinions(r,log.entries).length);
          empty.innerHTML='<wb-empty size="compact" pose="nap" heading="暂无修改记录" note="采纳质量审查或对抗审查的建议后，可在这里对照和撤回修改。">'+
            (withOpinions>=0?btn('opinions:'+withOpinions,'查看审查意见'):btn('close','返回报告'))+'</wb-empty>';
        }
        return;
      }
      const other=visible.find(i=>entries[i].opinion);
      nav.innerHTML=visible.map(i=>(i===other?'<h4>本轮其他意见</h4>':'')+row(entries[i],i,kind==='all'&&!round)).join('');
      batchButton();
      nav.scrollTop=scroll;
      choose(!reset&&visible.includes(selected)?selected:visible[0]);
    }
    function reverse(source,items){
      const message=undoEdit(source,items);
      if(message)return error(message);
      log=data.changeLog();
      render();
      window.ReviewMotion?.appear(preview.querySelector('.change-status'), 260);
      const focus=main.hidden?get('[data-au=reset]'):items.length===1?get('[data-au=reverse]'):get('[aria-current]');
      focus?.focus({preventScroll:true});
    }
    function restore(entry){
      const {task,kind,index}=entry,issue=task.items[index];
      if(data.db[kind]!==task||issue.state!=='ignored'||issue.invalid||(task.live??task.doc)!==data.stamp())
        return error('正文已修改，请重新审查。');
      issue.state='pending';data.save();close();
      if(kind==='d')focusOpinion(index);
      else refresh('q');
    }
    // 在当前筛选结果中连续浏览，焦点与右侧展示的记录保持一致。
    nav.addEventListener('keydown',event=>{
      if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
      const rows=[...nav.querySelectorAll('.change-row')];
      const index=rows.indexOf(event.target);
      if(index===-1)return;
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?rows.length-1:index+(event.key==='ArrowUp'?-1:1);
      if(!rows[next]||next===index)return;
      rows[next].focus({preventScroll:true});
      rows[next].click();
    });
    search.oninput=()=>render(true);
    applyFilters();
    return (op,i)=>{
      clearError();
      const entry=entries[selected];
      switch(op){
        case 'source':
          if(kind!==keys[i]){kind=keys[i];applyFilters();}
          break;
        case 'clearQuery':search.value='';render(true);search.focus();break;
        case 'searchAll':
        case 'reset':
          kind='all';
          if(op==='reset')search.value='';
          applyFilters(-1,'all');
          (op==='reset'?tabs[0]:search).focus();
          break;
        case 'restore':return restore(entry);
        case 'opinions':applyFilters(i);controls.focusRound();break;
        case 'save':return download(round.task);
        case 'submitted':{
          if(preview.querySelector('.au-export'))return choose(selected);
          preview.innerHTML='<div class="change-content"><h3>本轮送审原文</h3><div class="au-export">'+submitted(round.task)+'</div></div>';
          summary.querySelector('[data-au=submitted]').textContent='返回对照';
          break;
        }
        case 'change':batchButton();choose(i);break;
        case 'jump':
          if(data.locate(entry.item,entry.item.applied??entry.item.before))close();
          else error('原文位置已变化，请核对正文。');
          break;
        case 'reverse':return reverse(entry.kind,[entry.item]);
        case 'batch':
          bulk.innerHTML=btn('cancelBatch','取消')+btn('undoBatch','确认撤销 '+batch.length+' 项','au-outline');
          bulk.firstElementChild.focus();
          break;
        case 'cancelBatch':batchButton();bulk.firstElementChild.focus();break;
        case 'undoBatch':return reverse('q',batch);
      }
    };
  }
  window.ReviewChanges={mount};
})();
