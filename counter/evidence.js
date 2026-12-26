// 补充材料：只有本地上传。窗口显示在工作台外壳里（要盖住整个页面），样式在 assets/report-shell.css。
// 文件只在浏览器里读，不上传；关掉页面就没了。
(() => {
  'use strict';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clip=(s,n=80)=>s?.length>n?s.slice(0,n)+'…':s||'';
  const icons={back:'M19 12H5m6-6-6 6 6 6',upload:'M12 16V4m-4 4 4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',file:'M6 2h8l5 5v15H6zM14 2v5h5M9 12h6m-6 4h6'};
  const icon=k=>'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
  const control=(act,name,cls='',attrs='')=>'<button type="button" class="cr-btn '+cls+'" data-ev="'+act+'" '+attrs+'>'+name+'</button>';
  const doc=window.parent.document;
  // 两份示例报告自带的一条公开材料。别的报告没有，由用户自己传。
  function presets(ctx){
    if(ctx.id==='sample-low-altitude-logistics')return [
      {id:'sz-article-28',kind:'source',title:'深圳经济特区低空经济产业促进条例 · 第二十八条',date:'2024-01-03',source:'深圳市人大常委会 · 条文摘录',available:true,excerpt:'在快递、即时配送等物流配送服务领域的应用',url:'https://www.sz.gov.cn/zfgb/2024/gb1319/content/post_11127288.html',boundary:'条例说明低空物流的应用方向，不能据此决定哪类配送先试点。'}];
    if(ctx.id==='sample-battery-reading'||/固态电池产业发展研究/.test(ctx.title))return [
      {id:'battery-test',kind:'source',title:'硫化物全固态电池实车测试告捷',source:'央视网 · 公开报道摘录',date:'2026-08-05',available:true,excerpt:'这是国内首次公开报道的硫化物全固态电池装车运行实例，标志着这一前沿技术向车载应用迈出了关键的“第一步”。',url:'https://business.cctv.com/2026/08/05/ARTI1wzWUN7YC9HI23nfheyu260805.shtml',boundary:'该案例涉及装车测试。摘要没有给出连续多批良率、成本和可靠性记录。'}];
    return [];
  }
  function initial(ctx){return presets(ctx).slice(0,1).map(x=>({...x,role:'ref'}))}
  function category(row){
    if(row.kind==='metric')return '仅提供指标定义，不能替代本次研究的观测值。';
    if(row.demo)return row.boundary||'这是演示材料，不能作为实际业务数据。';
    if(row.boundary)return row.boundary;
    return row.kind==='local'?'来自你上传的文件。':'依据文件摘录讨论，引用前请回查完整材料。';
  }
  function describeUse(row,it){
    const text=row.title+' '+row.excerpt;
    const subject=(it.original||'')+' '+it.question+' '+it.title;
    if(row.boundary||row.demo||row.kind==='metric')return category(row);
    if(/签收|医疗急送|配送/.test(subject)&&/数字孪生|物流仿真/.test(text))return '研究模型可用于设计验证流程，不能代替两类场景的实际签收记录。';
    if(/物流|配送|签收|扩围|医疗急送|试点/.test(subject)){
      if(/首飞|开通|航线|起飞/.test(text))return '航线案例只说明该场景下的进展。判断能否扩围，仍要比较当地同期签收和异常改派记录。';
      if(/配送|物流|低空/.test(text))return '需核实材料是否同时覆盖医疗急送与园区配送，以及统计周期、起止点是否一致。';
    }
    if(/电池|量产|中试|产业化|技术/.test(subject)){
      if(/装车|实车|车载|测试|样品/.test(text))return '先区分样品测试和规模化生产。单次测试无法替代连续批次的验证记录。';
      if(/电池|电解质|电芯/.test(text))return '应核对技术路线、样品规格和验证环境，不能把单项研究直接外推为量产能力。';
    }
    return category(row);
  }
  function citeText(row,it){
    return clip(row.excerpt,72)+' '+describeUse(row,it);
  }
  function citations(run,it,side){
    const sources=run.sources||[];
    const chosen=sources.map((x,i)=>[x,i]).filter(([x])=>side==='pro'?x.role==='pro':x.role!=='pro')
      .sort(([a],[b])=>Number(b.role==='con')-Number(a.role==='con'));
    if(!chosen.length)return '';
    const cite=(row,i)=>control('citation','['+(i+1)+'] '+esc(clip(row.title,18)),'ev-cite','data-id="'+i+'" aria-label="查看依据 '+(i+1)+'" title="'+esc(row.title)+'"');
    const [row,i]=chosen[0];
    return '<div class="ev-argument">'+cite(row,i)+'<div>'+esc(citeText(row,it))+'</div>'+
      (chosen.length>1?'<div class="ev-others"><small>另参阅</small> '+chosen.slice(1).map(([r,j])=>cite(r,j)).join('')+'</div>':'')+'</div>';
  }
  // 每份报告传过的文件，关掉页面之前都在
  const uploads=new Map();
  const size=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB';
  // needs: what the sentence is still missing, so the reader knows which files to look for.
  function upload({parent,ctx,sources=[],needs=[],again,referenceOnly=false,onReturn}){
    const mine=uploads.get(ctx.id)||[];uploads.set(ctx.id,mine);
    const kept=sources.filter(r=>r.kind!=='local'),used=sources.filter(r=>r.kind==='local');
    for(const row of used)if(!mine.some(x=>x.id===row.id))mine.push({...row});
    const chosen=new Set(used.map(r=>r.id)),activeBefore=document.activeElement;
    let closing=false,reading=false,notice='',issue=false;
    const feature=doc.createElement('dialog');
    feature.className='ev-upload';
    feature.setAttribute('aria-label','补充材料');
    feature.innerHTML='<div class="cr-frame"><header class="cr-header"><div class="cr-head-title">'+
      control('cancel',icon('back'),'cr-tool','aria-label="返回" title="返回，不保存这次的改动"')+'<h2>补充材料</h2></div><small>'+(referenceOnly?'仅用于对照原文，不会写进报告':'只用来检验这句话，不会写进报告')+'</small></header>'+
      '<div class="ev-list" tabindex="0">'+
        (needs.length?'<section class="ev-needs"><strong>这句话还差这 '+needs.length+' 样</strong><ol>'+needs.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol></section>':'')+
        '<div class="ev-uploads"></div></div>'+
      '<input type="file" class="ev-file" multiple hidden accept="'+window.CounterLibrary.localFormats+'" aria-label="选择本地文件">'+
      '<footer class="cr-footer"><small role="status" aria-atomic="true"></small><div>'+control('cancel','取消','cr-secondary')+
        control('accept',referenceOnly?'确认':again?'重新检验':'开始检验','cr-primary')+'</div></footer></div>';
    const $=selector=>feature.querySelector(selector);
    const fileInput=$('.ev-file'),box=$('.ev-uploads'),accept=$('[data-ev="accept"]');
    const dirty=()=>used.length!==chosen.size||used.some(r=>!chosen.has(r.id));
    function show(){
      box.setAttribute('aria-busy',String(reading));
      box.innerHTML='<button type="button" class="ev-drop" data-ev="upload"'+(reading?' disabled':'')+'><span class="ev-drop-icon">'+(reading?'<span class="ev-spinner" aria-hidden="true"></span>':icon('upload'))+'</span>'+
        '<strong>'+(reading?'正在读取文件…':'点击选择文件，或把文件拖到这里')+'</strong>'+
        '<small>支持 Word（.docx）、Excel（.xlsx）、TXT、MD、CSV、JSON<br>单个不超过 50 MB，最多 10 个</small></button>'+
        (notice?'<p class="ev-notice" role="'+(issue?'alert':'status')+'" data-issue="'+issue+'">'+esc(notice)+'</p>':'')+
        (mine.length?'<ul class="ev-files">'+mine.map((x,i)=>{
          const on=chosen.has(x.id);
          return '<li class="'+(on?'added':'')+'">'+icon('file')+'<div><strong title="'+esc(x.title)+'">'+esc(x.title)+'</strong><small>'+[x.size?size(x.size):'',on?'已加入':'之前传过，这次没用'].filter(Boolean).join(' · ')+'</small></div>'+
            (on?control('drop','移除','','data-i="'+i+'" aria-label="移除'+esc(x.title)+'"'):control('pick','加入','','data-i="'+i+'" aria-label="加入'+esc(x.title)+'"'))+'</li>';
        }).join('')+'</ul>':'<p class="ev-local-note">文件只在这台电脑上读取，不会上传到别处。</p>');
      accept.disabled=reading||!dirty()||!referenceOnly&&!again&&!chosen.size;
      $('footer small').textContent=reading?'正在读取文件…':referenceOnly?'已选择 '+chosen.size+' 个文件':!chosen.size?(dirty()?'已移除全部文件':'加入文件后就能'+(again?'重新':'开始')+'检验'):dirty()?'已加入 '+chosen.size+' 个文件，反方会对照着检验':'文件没有变化';
    }
    async function addFiles(files){
      if(reading||!files.length)return;
      reading=true;notice='';show();
      try{
        const {rows:added,skipped}=await window.CounterLibrary.readFiles(files,mine);
        if(closing)return;
        for(const row of added){mine.push(row);chosen.add(row.id)}
        issue=!added.length&&!!skipped.length;
        notice=[added.length?'已加入 '+added.length+' 个文件。':'',skipped.length?skipped.join('；')+'。':''].join('');
      }catch{issue=true;notice='文件没读成功，请重试，或换一个文件。'}
      finally{reading=false;if(!closing)show()}
    }
    function done(commit){
      if(closing)return;
      window.removeEventListener('pagehide',dispose);closing=true;feature.close();feature.remove();parent.classList.remove('ev-behind');
      onReturn(commit?[...kept,...mine.filter(x=>chosen.has(x.id)).map(x=>({...x,role:'ref'}))]:null);
      if(activeBefore?.isConnected&&activeBefore!==document.body&&!activeBefore.closest('[hidden]'))activeBefore.focus({preventScroll:true});
    }
    function dispose(){closing=true;feature.remove();parent.classList.remove('ev-behind')}
    feature.addEventListener('cancel',e=>{e.preventDefault();done(false)});
    feature.addEventListener('keydown',e=>e.stopPropagation());
    feature.addEventListener('click',e=>{
      const b=e.target.closest('button[data-ev]');if(!b||b.disabled)return;
      const row=mine[Number(b.dataset.i)];
      switch(b.dataset.ev){
        case 'cancel':done(false);break;
        case 'accept':done(true);break;
        case 'upload':fileInput.value='';fileInput.click();break;
        case 'drop':chosen.delete(row.id);mine.splice(mine.indexOf(row),1);issue=false;notice='已移除「'+row.title+'」。';show();$('.ev-drop').focus({preventScroll:true});break;
        case 'pick':chosen.add(row.id);issue=false;notice='';show();box.querySelector('[data-ev="drop"][data-i="'+b.dataset.i+'"]')?.focus({preventScroll:true});break;
      }
    });
    fileInput.addEventListener('change',()=>addFiles([...fileInput.files]));
    // A file dropped anywhere in this window is meant as material. Without this the browser would open it.
    const hasFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files');
    feature.addEventListener('dragover',e=>{if(!hasFiles(e))return;e.preventDefault();e.dataTransfer.dropEffect=reading?'none':'copy';feature.classList.toggle('is-over',!reading)});
    feature.addEventListener('dragleave',e=>{if(!feature.contains(e.relatedTarget))feature.classList.remove('is-over')});
    feature.addEventListener('drop',e=>{
      if(!hasFiles(e))return;
      e.preventDefault();e.stopPropagation();feature.classList.remove('is-over');
      if([...(e.dataTransfer.items||[])].some(item=>item.kind==='file'&&item.webkitGetAsEntry?.()?.isDirectory)){
        issue=true;notice='不支持上传文件夹，请打开文件夹后选择文件。';show();return;
      }
      addFiles([...e.dataTransfer.files]);
    });
    show();
    doc.body.append(feature);feature.showModal();parent.classList.add('ev-behind');
    $('.ev-drop').focus({preventScroll:true});
    window.addEventListener('pagehide',dispose,{once:true});
  }
  window.CounterEvidence={initial,upload,citations};
})();
