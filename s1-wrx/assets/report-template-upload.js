import {createTemplateUI,showTemplateDialog} from './report-template-ui.js?v=1229f3ebe44e';
import {templateService, validateTemplateFile} from './report-template-service.js?v=0ed49cb1246b';
import {createTemplateEditor} from './report-template-editor.js?v=d08cf017622e';

const phases = [
  ['上传文件', 40],
  ['解析文档结构', 55, '识别标题层级、段落与表格'],
  ['生成大纲', 75, '提炼标题、一级 / 二级标题与结语'],
  ['配置 Skill', 90, '为正文各级标题和结语匹配最合适的 Skill'],
  ['生成提示词', 100, '用【】标出使用时需要补充的信息']
];
const multiFileNotice = '一次导入一个模板，已选取第一个文件';
const sampleText = '# 低空经济产业链研究报告模板\n\n## 一、研究背景\n### （一）研究范围\n### （二）分析框架\n\n## 二、市场格局\n\n## 三、产业链分析\n\n## 四、趋势研判\n\n## 五、策略建议\n\n## 结语\n';
const numeral = ['一','二','三','四','五','六'];
const iconPaths = {
  close:'M6 6l12 12M18 6L6 18', download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  retry:'M4 11a8 8 0 1 1 2 7M4 4v7h7',
  attach:'M8 13l7-7a3 3 0 0 1 4 4L9 20a5 5 0 0 1-7-7L13 2', template:'M3 4h18v16H3zM3 9h18M9 9v11'
};
const formatSize = bytes => bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' :
  bytes >= 1024 ? (bytes / 1024).toFixed(1) + ' KB' : Math.round(bytes || 0) + ' B';
const filesDrag = event => Array.from(event.dataTransfer?.types || []).includes('Files');
const directoryDrop = transfer => Array.from(transfer.items || []).some(item =>
  item.kind === 'file' && item.webkitGetAsEntry?.()?.isDirectory);

export function createTemplateUpload(React) {
  const h = React.createElement;
  const {UploadPrompt} = createTemplateUI(React);
  const Editor = createTemplateEditor(React);
  const icon = (name, size=16) => h('svg', {width:size,height:size,viewBox:'0 0 24 24',fill:'none',
    stroke:'currentColor',strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
    h('path',{d:iconPaths[name]}));

  function Dialog({title, description, variant, onClose, busy, children, footer}) {
    const ref = React.useRef(null);
    const titleId = React.useId();
    React.useLayoutEffect(() => showTemplateDialog(ref.current, true), []);
    return h('dialog',{ref,className:'lib-dialog rtu-dialog rtu-'+variant,role:'dialog','aria-modal':true,
      'aria-labelledby':titleId,'aria-busy':!!busy,onCancel:e=>{
        if(e.target === e.currentTarget){e.preventDefault(); if(!busy) onClose();}
      },onClick:e=>{
        if(e.target !== e.currentTarget || busy) return;
        const rect=e.currentTarget.getBoundingClientRect();
        if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) onClose();
      }},
      h('header',{className:'lib-head rtu-head'},h('div',null,h('h2',{id:titleId,tabIndex:-1},title),description),
        h('button',{type:'button',className:'rtu-close','aria-label':'关闭',disabled:busy,onClick:onClose},icon('close',18))),
      h('div',{className:'lib-body rtu-body'},children),h('footer',{className:'lib-foot rtu-foot'},footer));
  }

  function UploadDialog({initialFile, templates, onClose, onImport, notify}) {
    const [file,setFile] = React.useState(null);
    const [name,setName] = React.useState('');
    const [autoName,setAutoName] = React.useState(true);
    const [error,setError] = React.useState('');
    const [over,setOver] = React.useState(false);
    const [busy,setBusy] = React.useState(false);
    const picker = React.useRef(null);
    const pending = React.useRef(false);
    const inputId = React.useId();
    function pick(next) {
      try { validateTemplateFile(next); }
      catch(e){setFile(null); setError(e.message); return;}
      setFile(next); setError('');
      if(autoName || !name.trim()){
        setName(Array.from(next.name.replace(/\.[^.]*$/,'')).slice(0,30).join('')); setAutoName(true);
      }
    }
    React.useEffect(()=>{if(initialFile) pick(initialFile);},[initialFile]);
    function readFiles(files) {
      if(files.length>1) notify(multiFileNotice);
      if(files[0]) pick(files[0]);
    }
    const cleanName = name.trim();
    const nameError = file && !cleanName ? '请填写模板名称' :
      cleanName && templates.some(i=>i.name===cleanName) ? '已有同名模板，请修改名称' : '';
    async function submit(){
      if(pending.current || !file || !cleanName || nameError) return;
      pending.current=true; setBusy(true);
      try{await onImport(file,cleanName);}
      catch(e){setError(e.message);setBusy(false);}
      finally{pending.current=false;}
    }
    const choose = ()=>picker.current?.click();
    const extension = file?.name.split('.').pop().toLowerCase();
    return h(Dialog,{variant:'upload',title:'上传模板',busy,onClose,
      description:h('p',{className:'rtu-sub'},'AI 根据文件生成大纲、提示词并配置 Skill，确认后加入「我的模板」'),
      footer:h(React.Fragment,null,
        h('button',{type:'button',className:'lib-btn',disabled:busy,onClick:onClose},'取消'),
        h('button',{type:'button',className:'lib-btn lib-primary',disabled:busy||!file||!cleanName||!!nameError,onClick:submit},'导入'))},
      h('input',{ref:picker,type:'file',hidden:true,accept:'.doc,.docx,.md,.json,.txt',multiple:true,
        onChange:e=>{readFiles(e.target.files);e.target.value='';}}),
      h('div',{onDragOver:e=>{if(filesDrag(e)){e.preventDefault();setOver(true);}},
        onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))setOver(false);},
        onDrop:e=>{if(!filesDrag(e))return;e.preventDefault();setOver(false);if(!busy)readFiles(e.dataTransfer.files);}},
        file ? h('div',{className:'rtu-file','data-over':over},
          h('span',{className:'rtu-file-badge','data-format':extension},/^docx?$/.test(extension)?'W':extension.toUpperCase()),
          h('div',{className:'rtu-file-meta'},h('b',{title:file.name},file.name),h('small',null,formatSize(file.size)+'｜格式与大小符合要求')),
          h('button',{type:'button',className:'rtu-link',disabled:busy,onClick:choose},icon('retry'),'重新选择'),
          h('button',{type:'button',className:'rtu-close','aria-label':'移除文件',disabled:busy,
            onClick:()=>{setFile(null);setError('');if(autoName)setName('');}},icon('trash'))) :
          h('button',{type:'button',className:'rtu-drop-pick','data-over':over,'data-error':!!error,disabled:busy,
            'aria-label':'点击或拖入文件',onClick:choose},h(UploadPrompt,{dragging:over}))),
      error && h('p',{className:'rtu-error',role:'alert'},error),
      h('div',{className:'rtu-links'},
        h('a',{className:'rtu-link',download:'模板示例.md',href:'data:text/markdown;charset=utf-8,'+encodeURIComponent(sampleText)},icon('download',14),'下载模板示例')),
      h('label',{htmlFor:inputId,className:'rtu-label'},'模板名称',h('span',{'aria-hidden':true},'*')),
      h('div',{className:'rtu-name'},h('input',{id:inputId,className:'lib-field',placeholder:'选择文件后自动填入，可修改',autoComplete:'off',
        required:true,'aria-invalid':!!nameError,'aria-describedby':nameError?inputId+'-error':undefined,disabled:busy,value:name,
        onChange:e=>{setName(Array.from(e.target.value).slice(0,30).join(''));setAutoName(false);}}),
        h('small',{'aria-hidden':true},Array.from(name).length+'/30')),
      nameError && h('p',{className:'rtu-error',id:inputId+'-error',role:'alert'},nameError));
  }

  function PreviewPaper({item, skills}) {
    const outline = item.outline;
    const pct = item.pct || 0;
    const rows=[];
    if(outline){
      rows.push({node:outline.title,kind:'title',prefix:''});
      for(const [i,chapter] of outline.chapters.entries()){
        rows.push({node:chapter,kind:'chapter',prefix:numeral[i]+'、'});
        for(const [j,sub] of chapter.children.entries())rows.push({node:sub,kind:'sub',prefix:'（'+numeral[j]+'）'});
      }
      rows.push({node:outline.ending,kind:'chapter',prefix:''});
    }
    const reveal = Math.max(0,Math.min(1,(pct-55)/20));
    const shown = pct>=55 && rows.length ? 1+Math.floor((rows.length-1)*reveal) : 0;
    const skillCount = Math.ceil(rows.filter(r=>r.kind!=='title' && r.node.skill).length*Math.max(0,Math.min(1,(pct-75)/15)));
    const prompt = (item.prompt || '').slice(0,Math.round((item.prompt?.length || 0)*Math.max(0,(pct-90)/10)));
    let marked=0;
    return h('section',{className:'rtu-preview','aria-label':'大纲预览 · 实时生成'},h('h4',null,'大纲预览 · 实时生成'),
      h('div',{className:'rtu-paper'},shown ? rows.slice(0,shown).map(({node,kind,prefix})=>{
        const skill = kind!=='title' && node.skill && marked++ < skillCount ? skills.find(s=>s.id===node.skill) : null;
        return h('div',{key:node.id,className:'rtu-paper-row','data-kind':kind},h('span',null,prefix+node.name),
          skill && h('small',{className:'rtu-skill'},skill.icon && h('img',{src:skill.icon,alt:''}),skill.name));
      }) : h('div',{className:'rtu-ghosts','aria-hidden':true},[46,88,72,94,60,80,68].map((w,i)=>
        h('i',{key:i,style:{width:w+'%'}})))),
      prompt && h('div',{className:'rtu-prompt'},prompt.split(/(【[^】]*】)/g).map((part,i)=>
        part.startsWith('【') && part.endsWith('】')? h('mark',{key:i},part):part)));
  }

  function ProgressDialog({item,skills,onClose,onReview,onRemove,onRetry,notify}) {
    const [confirm,setConfirm] = React.useState(false);
    const [busy,setBusy] = React.useState(false);
    const pending = React.useRef(false);
    const completed = item.status==='review';
    const failed = item.status==='failed';
    const pct = Math.max(0,Math.min(100,item.pct||0));
    const stage = item.stage ?? 0;
    const uploadShare = Math.min(1,pct/40);
    React.useEffect(()=>{
      if(!completed || confirm || busy) return;
      const timer=setTimeout(onReview,900);
      return ()=>clearTimeout(timer);
    },[completed,confirm,busy,item.id]);
    async function mutate(callback) {
      if(pending.current)return;
      pending.current=true;setBusy(true);
      try{await callback();}
      catch(e){notify(e.message);setBusy(false);}
      finally{pending.current=false;}
    }
    const wizard = h('ol',{className:'rtu-wizard'},['上传文件','AI 解析','确认结果'].map((label,i)=>
      h('li',{key:label,'aria-current':i===1?'step':undefined},h('i',null,i===0?'✓':i+1),label)));
    return h(React.Fragment,null,h(Dialog,{variant:'progress',title:failed?'解析失败':completed?'解析完成':'正在解析模板',
      description:wizard,onClose,busy,footer:h(React.Fragment,null,
        !failed && !completed && h('button',{type:'button',className:'rtu-cancel-job',onClick:()=>setConfirm(true)},'取消导入'),
        h('small',{className:'rtu-note'},completed?'即将进入确认，你可以修改名称、提示词、大纲与 Skill':'关闭窗口不会中断解析，完成后可在“待你确认”中处理'),
        h('button',{type:'button',className:'lib-btn',disabled:busy,onClick:onClose},'转到后台处理'))},
      h('div',{className:'rtu-progress-layout'},
        h('ol',{className:'rtu-stages','aria-label':'解析阶段'},phases.map(([label,end,desc],i)=>{
          const state = completed || i<stage?'done':i===stage?(failed?'fail':'active'):'waiting';
          return h('li',{key:label,'data-state':state,'aria-current':state==='active'?'step':undefined},
            h('i',{'aria-hidden':true},state==='done'?'✓':state==='fail'?'×':''),
            h('div',null,h('b',null,label),h('small',null,i ? desc : stage===0 ?
              '已上传 '+formatSize((item.file?.size || 0)*uploadShare)+' / '+formatSize(item.file?.size) :
              (item.file?.name||item.name)+'｜'+formatSize(item.file?.size)),
              i===0 && h('div',{className:'rtu-progress-track',role:'progressbar','aria-label':'上传文件','aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':Math.round(uploadShare*100)},
                h('span',{style:{width:uploadShare*100+'%'}}))));
        })),
        failed ? h('div',{className:'rtu-failed',role:'alert'},h('span',{'aria-hidden':true},'!'),h('b',null,item.err||'未能识别文档结构'),
          h('p',null,'文件可能为扫描件、已加密，或缺少可识别的标题层级。',h('br'),'建议上传带标题样式的 Word 或 Markdown 文件。'),
          h('div',null,h('button',{className:'lib-btn',type:'button',disabled:busy,onClick:()=>mutate(onRemove)},'删除'),
            h('button',{type:'button',className:'lib-btn lib-primary',disabled:busy,onClick:()=>mutate(onRetry)},'重新上传'))) :
          h(PreviewPaper,{item,skills}))),
      confirm && h(Dialog,{variant:'confirm',title:'取消导入？',onClose:()=>setConfirm(false),busy,
        footer:h(React.Fragment,null,h('button',{className:'lib-btn',type:'button',disabled:busy,onClick:()=>setConfirm(false)},'返回'),
          h('button',{className:'lib-btn rtu-danger',type:'button',disabled:busy,onClick:()=>mutate(async()=>{await onRemove();notify('已取消导入');})},'取消导入'))},
        h('p',null,'解析将停止，已上传的文件不会保存为模板。')));
  }

  function UploadFlow({screen,setScreen,model,skills=[],onApply,notify}) {
    const live = React.useRef();
    live.current = {screen,setScreen,model,onApply,notify};
    const previous = React.useRef(new Map());
    const templates = model.templates || [];
    const activeIds = new Set(templates.filter(item=>item.status==='processing').map(item=>item.id));
    // The upload receipt arrives before the new record is necessarily visible in the list.
    if(screen?.kind==='progress' && screen.item?.status==='processing' && !templates.some(t=>t.id===screen.item.id))
      activeIds.add(screen.item.id);
    const processingKey = JSON.stringify([...activeIds].sort());
    const chooseAction = (message,label,action)=>notify(h('span',null,message,' ',
      h('button',{type:'button',className:'report-template-undo',onClick:action},label)));
    React.useEffect(()=>{
      for(const item of templates){
        if(previous.current.get(item.id)!=='processing' || item.status!=='review') continue;
        if(screen?.kind==='progress' && screen.item?.id===item.id)continue;
        chooseAction('「'+item.name+'」解析完成，待确认','去确认',()=>{
          const fresh = live.current.model.templates.find(x=>x.id===item.id);
          if(fresh?.status==='review')live.current.setScreen({kind:'edit',item:fresh,source:fresh.uploadSource||'panel'});
        });
      }
      previous.current = new Map(templates.map(item=>[item.id,item.status]));
    },[templates]);
    React.useEffect(()=>{
      const ids=JSON.parse(processingKey);
      if(!ids.length)return;
      let disposed=false;
      let timer;
      let warned=false;
      async function poll(){
        try {
          const results=await Promise.allSettled(ids.map(id=>templateService.parse(id)));
          if(disposed)return;
          const updates=new Map();
          results.forEach((result,index)=>{if(result.status==='fulfilled')updates.set(ids[index],result.value);});
          const snapshot=await live.current.model.refresh(updates);
          if(disposed)return;
          const failed=results.find((r,i)=>r.status==='rejected' && snapshot.some(item=>item.id===ids[i] && item.status==='processing'));
          if(failed)throw failed.reason;
          warned=false;
        } catch(e) {
          if(!disposed && !warned)live.current.notify(e.message);
          warned=true;
        } finally { if(!disposed)timer=setTimeout(poll,warned?2000:340); }
      }
      timer=setTimeout(poll,150);
      return ()=>{disposed=true;clearTimeout(timer);};
    },[processingKey]);

    if(!screen)return null;
    const close = ()=>setScreen(null);
    if(screen.kind==='upload')return h(UploadDialog,{initialFile:screen.file,templates,notify,onClose:close,
      onImport:async(file,name)=>{
        const uploadSource=screen.source==='library'?'library':'report';
        const created=await templateService.upload(file,name,uploadSource);
        const item={...created,name,uploadSource,file:{name:file.name,size:file.size},pct:0,stage:0};
        setScreen({kind:'progress',item,source:screen.source});
        model.refresh().catch(e=>notify(e.message));
      }});
    if(!screen.item) return null;
    const item=templates.find(t=>t.id===screen.item.id)||screen.item;
    const source=item.uploadSource || screen.item.uploadSource || screen.source || 'panel';
    const remove=async()=>{
      await templateService.remove([item.id]);
      await model.refresh();
    };
    if(screen.kind==='progress')return h(ProgressDialog,{key:item.id,item,skills,onClose:close,notify,
      onReview:()=>setScreen({kind:'edit',item:live.current.model.templates.find(i=>i.id===item.id)||item,source}),
      onRemove:async()=>{await remove();close();},onRetry:async()=>{await remove();setScreen({kind:'upload',source});}});
    if(screen.kind==='edit')return h(Editor,{key:item.id,item,source,skills,notify,onClose:close,
      onDiscard:async()=>{if(item.status==='review')await remove();close();},
      onSave:async(draft,use)=>{
        const result=await templateService.save(item.id,draft);
        const items=await model.refresh();
        const saved=items.find(t=>t.id===item.id)||{...item,...draft,...result,status:'ready'};
        close();
        if(use){onApply(saved);return;}
        if(item.status==='review'){
          chooseAction('已加入我的模板「'+saved.name+'」','立即使用',()=>{
            const current=live.current.model.templates.find(t=>t.id===saved.id && t.status==='ready');
            if(current)live.current.onApply(current);
          });
        } else notify('已保存「'+saved.name+'」');
      }});
    return null;
  }

  function ComposerDropZone({onTemplate,onAttachments,notify}) {
    const anchor=React.useRef(null);
    const actions=React.useRef();
    actions.current={onTemplate,onAttachments,notify};
    const [drag,setDrag]=React.useState(null);
    React.useEffect(()=>{
      const host=anchor.current?.closest('[data-node-id="7:25"]')||anchor.current?.parentElement;
      if(!host)return;
      let depth=0;
      const reset=()=>{depth=0;setDrag(null);};
      const kind=e=>e.target.closest?.('[data-rtu-target]')?.dataset.rtuTarget;
      function enter(e){
        if(!filesDrag(e))return;
        e.preventDefault();depth++;
        const type=Array.from(e.dataTransfer.items||[]).find(i=>i.kind==='file')?.type||'';
        const allowed=!directoryDrop(e.dataTransfer) && !/image\/|pdf|sheet|excel|presentation|powerpoint|zip|video\/|audio\//i.test(type);
        setDrag(prior=>prior||{allowed,hover:null});
      }
      function over(e){
        if(!filesDrag(e))return;
        e.preventDefault();
        const zone=e.target.closest?.('[data-rtu-target]');
        const hover=zone?.dataset.rtuTarget;
        e.dataTransfer.dropEffect=hover && zone.dataset.disabled!=='true'?'copy':'none';
        setDrag(prior=>prior && prior.hover!==hover?{...prior,hover}:prior);
      }
      function leave(e){
        if(!filesDrag(e))return;
        depth=Math.max(0,depth-1);
        if(!depth)reset();
      }
      function drop(e){
        if(!filesDrag(e))return;
        e.preventDefault();e.stopPropagation();
        const target=kind(e), files=Array.from(e.dataTransfer.files);
        reset();
        if(!target)return;
        // The existing attachment handler also owns directory errors. Some browsers
        // expose only an entry in DataTransfer.items and no File for a directory.
        if(target==='attachment' || directoryDrop(e.dataTransfer)){
          actions.current.onAttachments(files,e.dataTransfer);
          return;
        }
        if(!files.length)return;
        try {validateTemplateFile(files[0]);}
        catch(error){actions.current.notify(error.message);return;}
        if(files.length>1)actions.current.notify(multiFileNotice);
        actions.current.onTemplate(files[0]);
      }
      const handlers={dragenter:enter,dragover:over,dragleave:leave,drop};
      for(const [event,fn] of Object.entries(handlers))host.addEventListener(event,fn);
      window.addEventListener('dragend',reset);
      return ()=>{for(const [event,fn] of Object.entries(handlers))host.removeEventListener(event,fn);
        window.removeEventListener('dragend',reset);};
    },[]);
    return h('span',{ref:anchor,className:'rtu-drop-anchor'},drag && h('span',{className:'rtu-composer-drops'},
      [['attachment','作为附件','供本次报告引用其中的内容','attach'],['template','作为模板',drag.allowed?
        '提炼结构与写法，保存为我的模板':'该格式不能作为模板，支持 Word / MD / JSON / TXT','template']].map(([key,title,desc,art])=>
        h('span',{key,'data-rtu-target':key,'data-active':key===drag.hover,'data-disabled':key==='template'&&!drag.allowed},
          icon(art,24),h('b',null,title),h('small',null,desc)))));
  }
  return {UploadFlow,ComposerDropZone};
}
