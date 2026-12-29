// 修改记录：本轮的采纳、已处理和忽略都记在这里，每条可单独撤回。重新审查完成后清空。
(() => {
  'use strict';
  const {esc,btn,when}=window.ReviewDialogs;
  const ui=window.ReadingIcons;
  const types={all:'全部',q:'质量审查',d:'对抗审查'};
  const blocked='该文段已再次编辑，无法直接撤回';
  const status=x=>x.undone?'已撤回':({handled:'已处理',ignored:'已忽略'})[x.action]||'已采纳';
  const date=time=>new Date(time).getFullYear()+'/'+when(time);
  const stamp=(x,short=false)=>'<time datetime="'+new Date(x.time).toISOString()+'">'+(short?when(x.time):date(x.time))+'</time>';

  function compare(x){
    if(x.action==='handled')return '<div class="change-compare"><h4>原文</h4><p>'+esc(x.before)+'</p></div>'+
      '<div class="change-reason"><p>这一条由你标记为已处理，没有自动改动正文。</p></div>';
    if(x.action==='ignored')return '<div class="change-compare"><h4>修改前</h4><p>'+esc(x.before)+'</p><h4>修改后</h4><p class="change-blank"></p></div>';
    const {before,after}=window.ReviewDiff.compare(x.before,x.applied);
    return '<div class="change-compare"><h4>修改前</h4><p>'+before+'</p><h4>修改后</h4><p>'+after+'</p></div>';
  }
  function row(entry,i,mixed){
    const {item:x,kind}=entry;
    return btn('change:'+i,'<span class="change-lines"><span class="change-title"><strong>'+esc(x.type)+'</strong>'+stamp(x,true)+'</span>'+
      '<span class="change-context">'+(mixed?'<span class="change-type">'+types[kind]+'</span>':'')+
      '<span class="change-chapter">'+esc([x.chapter,x.before].filter(Boolean).join(' · '))+'</span><small>'+status(x)+'</small></span></span>','change-row','data-review-kind="'+kind+'"');
  }
  function detail(entry){
    const {item:x,kind,moved}=entry;
    const applied=x.action==='applied';
    const actions=(applied&&!moved?btn('jump','定位正文'+ui.ArrowUpRight,'change-jump'):moved?'<small>'+blocked+'</small>':'<span></span>')+
      (x.undone?'':btn('reverse',ui.Undo2+(x.action==='ignored'?'恢复处理':'撤回'),'au-outline',moved?'disabled':''));
    return '<div class="change-content" data-review-kind="'+kind+'">'+
      '<div class="au-line"><h3>'+esc(x.type)+'</h3><span class="change-status'+(x.undone?' reverted':'')+'">'+status(x)+'</span></div>'+
      '<div class="change-meta"><span class="change-type">'+types[kind]+'</span><span>'+
        [window.reportActions.versionTitle(x.version),x.single?'单条审查':''].filter(Boolean).map(esc).join(' · ')+'</span>'+stamp(x)+'</div>'+
      '<div class="change-place"><span>'+esc(x.chapter)+'</span>'+(x.updatedAt?'<small>'+when(x.updatedAt)+' 撤回</small>':'')+'</div>'+
      compare(x)+(x.reason?'<div class="change-reason"><h4>'+(applied?'改写意见':'审查意见')+'</h4><p>'+esc(x.reason)+'</p></div>':'')+
      '</div><div class="change-actions">'+actions+'</div>';
  }

  function mount(root,{data,undo,close,error,clearError}){
    let entries=data.changeLog(),selected=0,kind='all',filter='all';
    const keys=Object.keys(types);
    root.innerHTML='<div class="change-bar"><div role="group" aria-label="修改来源">'+
      keys.map((key,i)=>btn('source:'+i,types[key]+'<span></span>','change-tab','data-review-kind="'+key+'"')).join('')+'</div>'+
      '<label class="change-search">'+ui.Search+'<input type="search" aria-label="搜索修改记录" placeholder="搜索章节或修改内容"></label>'+
      '<div class="change-filters"></div></div>'+
      '<div class="change-main"><div class="change-nav"><nav aria-label="修改记录"></nav></div>'+
      '<section class="change-preview" aria-label="修改详情"></section></div><div class="change-empty" hidden></div>';
    const get=selector=>root.querySelector(selector);
    const search=get('input[type=search]'),nav=get('nav'),preview=get('.change-preview'),empty=get('.change-empty'),main=get('.change-main');
    const tabs=[...root.querySelectorAll('.change-tab')];
    const controls=window.GkxQualityUI.mountChangeFilters(get('.change-filters'),next=>{filter=next;update();});
    root.closest('dialog').addEventListener('close',controls.unmount,{once:true});
    function update(){
      controls.render(filter);
      render(true);
    }
    function choose(i){
      selected=i;
      nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
      const current=nav.querySelector('[data-au="change:'+i+'"]');
      current.setAttribute('aria-current','true');
      current.scrollIntoView({block:'nearest'});
      preview.innerHTML=detail(entries[i]);
    }
    function render(reset=false){
      clearError();
      const query=search.value.trim().toLowerCase(),scroll=reset?0:nav.scrollTop;
      tabs.forEach((button,i)=>{
        button.setAttribute('aria-pressed',String(keys[i]===kind));
        button.querySelector('span').textContent=entries.filter(x=>keys[i]==='all'||x.kind===keys[i]).length;
      });
      const visible=[...entries.keys()].filter(i=>{
        const entry=entries[i],x=entry.item;
        return (kind==='all'||entry.kind===kind)&&(filter==='all'||(filter==='undone')===!!x.undone)&&
          (!query||[x.chapter,x.type,x.before,x.applied].some(text=>text?.toLowerCase().includes(query)));
      });
      main.hidden=!visible.length;empty.hidden=!!visible.length;
      if(!visible.length){
        const filtered=query||kind!=='all'||filter!=='all';
        empty.innerHTML=filtered?'<wb-empty size="compact" pose="'+(query?'seek':'sift')+'" heading="没有符合条件的记录">'+btn('reset','清除筛选')+'</wb-empty>':
          '<wb-empty size="compact" pose="nap" heading="暂无修改记录" note="采纳改写、标记已处理或忽略后，可在这里查看和撤回。">'+btn('close','返回报告')+'</wb-empty>';
        return;
      }
      nav.innerHTML=visible.map(i=>row(entries[i],i,kind==='all')).join('');
      nav.scrollTop=scroll;
      choose(!reset&&visible.includes(selected)?selected:visible[0]);
    }
    // 在当前筛选结果中连续浏览，焦点与右侧展示的记录保持一致。
    nav.addEventListener('keydown',event=>{
      if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
      const rows=[...nav.querySelectorAll('.change-row')],index=rows.indexOf(event.target);
      if(index===-1)return;
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?rows.length-1:index+(event.key==='ArrowUp'?-1:1);
      if(!rows[next]||next===index)return;
      rows[next].focus({preventScroll:true});
      rows[next].click();
    });
    search.oninput=()=>render(true);
    update();
    return (op,i)=>{
      clearError();
      const entry=entries[selected];
      switch(op){
        case 'source':kind=keys[i];render(true);break;
        case 'reset':kind='all';filter='all';search.value='';update();tabs[0].focus();break;
        case 'change':choose(i);break;
        case 'jump':
          close();data.showRecord(entry.item);
          break;
        case 'reverse':{
          const message=undo(entry.item);
          if(message)return error(message);
          entries=data.changeLog();
          render();
          window.ReviewMotion?.appear(preview.querySelector('.change-status'),260);
          nav.querySelector('[aria-current]')?.focus({preventScroll:true});
        }
      }
    };
  }
  window.ReviewChanges={mount};
})();
