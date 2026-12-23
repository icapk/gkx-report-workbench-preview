// Instructions belong to the document chrome. Nothing here is saved in the report.
(() => {
  // 「返回图谱」和报告共用一个页面，图谱里用不到这些
  if (new URLSearchParams(location.search).get('view') === 'graph') return;
  const tip = document.createElement('div');
  tip.className = 'rw-tooltip';
  tip.id = 'rw-tooltip';
  tip.setAttribute('role','tooltip');
  tip.hidden = true;
  document.body.append(tip);
  let timer, owner;
  function dismiss(){
    clearTimeout(timer);
    tip.hidden=true;
    if(owner?.getAttribute('aria-describedby')===tip.id)owner.removeAttribute('aria-describedby');
    owner=null;
  }
  function hint(el){
    if(el.disabled||el.getAttribute('aria-haspopup')&&el.getAttribute('aria-expanded')==='true') return '';
    return el.dataset.tip || el.getAttribute('title') || (el.textContent.trim() ? '' : el.getAttribute('aria-label'));
  }
  function prepare(e){
    if(e.pointerType==='touch')return;
    const el=e.target.closest?.('[data-tip], .ins-tool, .rd-icon, .rw-float-bar button, .rw-btn, #report-inspector button[aria-label]');
    if(!el||owner===el||!hint(el))return;
    dismiss();
    if(el.title){el.dataset.tip=el.title;el.removeAttribute('title')}
    owner=el;
    timer=setTimeout(()=>{
      if(!el.isConnected||!el.offsetWidth||!hint(el))return dismiss();
      const r=el.getBoundingClientRect();
      tip.textContent=hint(el);
      tip.hidden=false;
      if(!el.hasAttribute('aria-describedby'))el.setAttribute('aria-describedby',tip.id);
      const x=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.left+(r.width-tip.offsetWidth)/2));
      const below=r.bottom+7;
      tip.style.left=Math.round(x)+'px';
      tip.style.top=Math.max(6,below+tip.offsetHeight>innerHeight-5?r.top-7-tip.offsetHeight:below)+'px';
    },e.type==='focusin'?240:420);
  }
  document.addEventListener('pointerover',prepare);
  document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))prepare(e)});
  for(const type of ['pointerout','focusout'])document.addEventListener(type,e=>{
    if(owner&&owner.contains(e.target)&&!owner.contains(e.relatedTarget))dismiss();
  });
  for(const type of ['pointerdown','click','scroll','resize','blur'])window.addEventListener(type,dismiss,true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!tip.hidden){e.preventDefault();e.stopPropagation()}
    dismiss();
  },true);
  let editing=false, save='', changed=false, saveTimer=0;
  function updateSaveStatus(state, text, tip){
    const el=document.getElementById('rw-save-status');
    if(!el)return;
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
  function restore(){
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
    window.parent.addEventListener('resize',layout);
  }
  const watch=new MutationObserver(sync);
  watch.observe(document.body,{childList:true,attributes:true,attributeFilter:['open'],subtree:true});
  const portals=document.querySelector('.qa-portals');
  if(portals)watch.observe(portals,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  window.addEventListener('pagehide',restore);
},{once:true});
