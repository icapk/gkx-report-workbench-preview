// Instructions belong to the document chrome. Nothing here is saved in the report.
(() => {
  // 「返回图谱」和报告共用一个页面，图谱里用不到这些
  if (new URLSearchParams(location.search).get('view') === 'graph') return;
  // 保存（12-28 晚）：常驻的主按钮，一直写「保存」、一直能点。页面不判断用户有没有修改，
  // 只说确定的事：点了、存上了，按钮上原地亮 2 秒「已保存」；没存上就提示。不自动保存
  const byId=id=>document.getElementById(id);
  const shortcut=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘S':'Ctrl+S';
  let timer=0;
  byId('rw-save').dataset.tip=shortcut;
  window.ReportFeedback={
    saved(ok){
      const save=byId('rw-save'),note=byId('rw-save-note');
      clearTimeout(timer);
      if(!ok){
        delete save.dataset.done;note.textContent='';
        window.reportActions.notify('保存失败，请保留此页并导出文档。','error');
        return;
      }
      const now=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
      save.dataset.tip='上次保存 '+now+' · '+shortcut;
      save.dataset.done='';note.textContent='已保存';
      timer=setTimeout(()=>{delete save.dataset.done;note.textContent=''},2000);
    }
  };
})();

// Native dialogs and the quality form live inside the report frame. Keep the
// parent navigation inert while either is open, without moving or cloning UI.
document.addEventListener('DOMContentLoaded',() => {
  const frame = window.frameElement;
  if(!frame || !frame.matches('.workbench-report-frame') || document.querySelector('#detail')?.hidden!==false)return;
  const doc=frame.ownerDocument;
  const shield = doc.createElement('div');
  shield.className='rw-shell-mask';
  shield.setAttribute('aria-hidden','true');
  const blocked=new Set();
  function layout(){
    const {left:l,right:r,top:t,bottom:b}=frame.getBoundingClientRect();
    shield.style.clipPath='polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+
      l+'px '+t+'px,'+r+'px '+t+'px,'+r+'px '+b+'px,'+l+'px '+b+'px,'+l+'px '+t+'px)';
  }
  // 工作台自动收起写作侧栏时，只会改变报告框的尺寸，外层窗口并不会触发 resize。
  const frameSize=new ResizeObserver(layout);
  function restore(){
    frameSize.disconnect();
    shield.remove();
    for (const node of blocked)node.inert=false;
    blocked.clear();
    window.parent.removeEventListener('resize',layout);
  }
  function sync(){
    const visible=!!document.querySelector('dialog[open],.qa-portals .arco-modal-wrapper:not(.arco-modal-wrapper-hide)');
    if(visible===shield.isConnected)return;
    if(!visible)return restore();
    for(let node=frame;node && node!==doc.body;node=node.parentElement){
      for(const adjacent of node.parentElement.children){
        if(!adjacent.inert && adjacent.matches('main,nav,header,aside,section,div,button,a')){
          if(adjacent===node)continue;
          adjacent.inert=true;
          blocked.add(adjacent);
        }
      }
    }
    layout();doc.body.append(shield);
    frameSize.observe(frame);
    window.parent.addEventListener('resize',layout);
  }
  const watch=new MutationObserver(sync);
  watch.observe(document.body,{childList:true,attributes:true,attributeFilter:['open'],subtree:true});
  const portals=document.querySelector('.qa-portals');
  if(portals)watch.observe(portals,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  sync();
  window.addEventListener('pagehide',restore);
},{once:true});
