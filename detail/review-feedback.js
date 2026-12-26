// Instructions belong to the document chrome. Nothing here is saved in the report.
(() => {
  // 「返回图谱」和报告共用一个页面，图谱里用不到这些
  if (new URLSearchParams(location.search).get('view') === 'graph') return;
  let editing=false, save='', changed=false, saveTimer=0;
  function updateSaveStatus(state, text, tip){
    const el=document.getElementById('rw-save-status');
    if(!el)return;
    // 存好了：绿点变成小勾，停一下再变回来（12-26）
    el.classList.remove('is-fresh');
    if(state==='saved'&&el.dataset.state==='saving'){void el.offsetWidth;el.classList.add('is-fresh')}
    el.dataset.state=state;
    el.textContent=text;
    if(tip)el.dataset.tip=tip;
  }
  window.addEventListener('report-view-change',()=>{
    const el=document.getElementById('rw-save-status');
    const editor=document.getElementById('editor');
    if(el&&editor)el.hidden=editor.hidden&&!document.querySelector('#format-content .rw-slide');   // 正文和 PPT 能改，才有保存状态
  });
  window.ReportFeedback={
    mode(next){
      const finish=editing&&!next;
      if(next){changed=false;if(save!=='failed')save=''}
      editing=next;
      if(finish&&save!=='failed')window.reportActions.notify(changed?'已保存到本机，已返回审阅':'已返回审阅，正文未修改','success');
    },
    saved(ok){
      changed=true;
      const previous=save;
      save=ok?'saved':'failed';
      clearTimeout(saveTimer);
      if(ok){
        const now=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
        updateSaveStatus('saving','保存中…','正在自动保存到本机');
        saveTimer=setTimeout(()=>updateSaveStatus('saved','已保存','最近自动保存：'+now+'（已保存在本机）'),260);
      }else{
        updateSaveStatus('error','保存失败','浏览器存储空间不足，请导出文档');
      }
      if(save===previous)return;
      if(!ok)window.reportActions.notify('保存失败，请保留此页并导出文档。','error');
    },
    unsaved:()=>save==='failed'
  };
  window.addEventListener('beforeunload',e=>{
    if(save==='failed'){e.preventDefault();e.returnValue=''}
  });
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
