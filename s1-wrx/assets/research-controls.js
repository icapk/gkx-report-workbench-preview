import {getKnowledgeFileFormat, getKnowledgeFileState, knowledgeBackChevron, knowledgeFileIcon, knowledgeFileFacts, knowledgeFileStateTag, knowledgeFileMetadata, knowledgeDocumentPreview, downloadKnowledgeOriginal, listOfficialCollections, listOfficialCollectionsWithUploads, listPersonalCollections} from "./knowledge-library.js?v=aa104a6d4ff7";
import {canUseKnowledgeFile, isKnowledgeAdmitted, knowledgeAdmissionEvent, knowledgeAdmissionStoragePrefix, knowledgeCovered, knowledgeMembership, originalKnowledgeFileId, toggleKnowledge} from "./knowledge-scope.js?v=a0b0a5076cda";

const formats = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "md", "csv"];
const accept = formats.map(ext => "." + ext).join(",");
const bytesLimit = 50 * 1024 * 1024;
const textLimit = 30000;
const fileCountLimit = 3;
const folderUploadIssue = "仅支持上传文件，请打开文件夹后选择文件。";
const containsDirectory = transfer => Array.from(transfer.items || []).some(item=>
  item.kind==="file" && item.webkitGetAsEntry?.()?.isDirectory);

// Do not carry retired, built-in catalogs over to an active draft.
const retiredCatalogs = new Set([
  "sample-official-statistics", "sample-official-innovation",
  "sample-personal-low-altitude", "sample-personal-storage"
]);

export function normalizeResearch(value) {
  return {
    ...value,
    attachments: Array.isArray(value?.attachments) ? value.attachments : [],
    knowledgeBases: Array.isArray(value?.knowledgeBases) ? value.knowledgeBases.filter(item=>!retiredCatalogs.has(item?.id)) : [],
    knowledgeFiles: Array.isArray(value?.knowledgeFiles) ? value.knowledgeFiles.filter(item=>!retiredCatalogs.has(item?.baseId)) : []
  };
}

const selectionKinds = ["attachments", "knowledgeBases", "knowledgeFiles"];

export function researchTokens(value) {
  const research = normalizeResearch(value);
  return selectionKinds.flatMap(key => research[key].filter(item => item?.name).map(item => ({
    key, id:item.id ?? item.name, scope:item.scope, baseId:item.baseId, name:item.name, label:item.name,
    fileId:key==="knowledgeFiles" ? originalKnowledgeFileId(item) : undefined, size:item.size,
    count:item.count, ready:item.ready, total:item.total
  })));
}

export function removeResearchToken(value, token) {
  const research = normalizeResearch(value);
  if (!selectionKinds.includes(token.key)) return research;
  return {...research, [token.key]:research[token.key].filter(item =>
    (item.id ?? item.name) !== token.id || item.scope !== token.scope || item.baseId !== token.baseId)};
}

export function knowledgeSelection(value) {
  const {knowledgeBases,knowledgeFiles}=normalizeResearch(value);
  return {knowledgeBases,knowledgeFiles};
}

function selectionSignature(value) {
  const {knowledgeBases,knowledgeFiles}=knowledgeSelection(value);
  return JSON.stringify([
    knowledgeBases.filter(Boolean).map(item=>JSON.stringify([item.scope,item.id])).sort(),
    knowledgeFiles.filter(Boolean).map(item=>JSON.stringify([item.scope,item.baseId,originalKnowledgeFileId(item)])).sort()
  ]);
}

export function togglePickerReference(value,scope,collection,file) {
  const present=knowledgeMembership(value,scope,collection);
  const ready=collection.files.filter(canUseKnowledgeFile);
  const sameBase=item=>item.scope===scope && item.baseId===collection.id;
  if (!file && !present && ready.length && ready.every(item=>knowledgeMembership(value,scope,collection,item))) {
    const usableIds=new Set(ready.map(item=>item.id));
    return {...value,knowledgeFiles:value.knowledgeFiles.filter(item=>!sameBase(item) || !usableIds.has(originalKnowledgeFileId(item)))};
  }
  if (file && present && canUseKnowledgeFile(file)) {
    // Replace a collection reference with its remaining files when excluding just one.
    let next=toggleKnowledge(value,scope,collection);
    const ids=new Set(ready.map(item=>item.id));
    const remaining=ready.filter(item=>item.id!==file.id);
    next={...next,knowledgeFiles:next.knowledgeFiles.filter(item=>!sameBase(item) || !ids.has(originalKnowledgeFileId(item)))};
    return remaining.reduce((result,item)=>toggleKnowledge(result,scope,collection,item),next);
  }
  return toggleKnowledge(value,scope,collection,file);
}

function sizeLabel(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1048576) return Math.ceil(bytes / 1024) + " KB";
  return (bytes / 1048576).toFixed(1) + " MB";
}

function extension(name) {
  return /\.([^.]+)$/.exec(name.toLowerCase())?.[1] || "";
}

// The draft keeps only file references and a bounded text excerpt. Originals belong in IndexedDB.
let fileDatabase;
async function openOriginals() {
  if (!fileDatabase) fileDatabase = new Promise((resolve, reject) => {
    const request = indexedDB.open("gkx-report-attachments-v1", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("originals");
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); fileDatabase = undefined; };
      resolve(db);
    };
    request.onerror = () => reject(request.error);
  }).catch(error => { fileDatabase = undefined; throw error; });
  return fileDatabase;
}

async function originalFile(key, file, signal) {
  const db = await openOriginals();
  signal?.throwIfAborted();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("originals", file ? "readwrite" : "readonly");
    const originals = tx.objectStore("originals");
    const request = file ? originals.put(file, key) : originals.get(key);
    const cancel = () => {
      // A completed transaction may already be awaiting its completion event.
      try { tx.abort(); } catch { /* Its caller still checks the signal before committing the reference. */ }
    };
    signal?.addEventListener("abort", cancel, {once:true});
    tx.oncomplete = () => {
      signal?.removeEventListener("abort", cancel);
      resolve(request.result);
    };
    tx.onabort = () => {
      signal?.removeEventListener("abort", cancel);
      reject(tx.error || new Error("文件存储不可用"));
    };
  });
}

function readAttachment(file, signal) {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const reader = new FileReader();
    const cancel = () => reader.abort();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("无法读取文件，请重试。"));
    reader.onabort = () => reject(signal.reason);
    reader.onloadend = () => signal.removeEventListener("abort", cancel);
    signal.addEventListener("abort", cancel, {once:true});
    reader.readAsArrayBuffer(file);
  });
}

async function remember(file, id, signal) {
  const type = extension(file.name);
  const bytes = await readAttachment(file, signal);
  signal.throwIfAborted();
  const text = ["txt", "md", "csv"].includes(type)
    ? new TextDecoder().decode(new Uint8Array(bytes, 0, Math.min(bytes.byteLength, textLimit * 4))).slice(0, textLimit)
    : "";
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  signal.throwIfAborted();
  const key = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  try {
    await originalFile(key, file, signal);
  } catch (error) {
    if (signal.aborted) throw error;
    throw new Error(error?.name==="QuotaExceededError"
      ? "本机存储空间不足，请释放空间后重试。" : "未能保存到本机，请重试。");
  }
  return {id, originalId:key, name:file.name, size:file.size, type, text};
}

export async function downloadResearchAttachment(item) {
  const blob = await originalFile(item.originalId || item.id);
  if (!blob) throw new Error("当前浏览器中未找到此附件原件。");
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), {href: url, download: item.name});
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function fileProblem(file, selected) {
  if (file.webkitRelativePath) return folderUploadIssue;
  if (!file.size) return "空文件或文件夹";
  if (!formats.includes(extension(file.name))) return "格式不支持";
  if (file.size > bytesLimit) return "超过 50 MB";
  if (selected.some(item => item.name === file.name && item.size === file.size)) return "已选择";
  if (selected.length >= fileCountLimit) return "最多选择 3 个附件";
  return "";
}

export function composerAttachmentMeta(file) {
  const suffix = extension(file.name);
  const type = getKnowledgeFileFormat(file) || suffix.toUpperCase() || "附件";
  const color = suffix === "pdf" ? "pdf" : ["xls","xlsx","csv"].includes(suffix) ? "sheet" : "document";
  return {type,color,size:Number.isFinite(file.size) ? sizeLabel(file.size) : ""};
}

export function createResearchControls(React, createPortal) {
  const {createElement:h, useEffect, useLayoutEffect, useRef, useState, useId} = React;
  const button = (label, onClick, props={}) => h("button", {type:"button", className:"lib-btn", onClick, ...props}, label);
  const uploadIcon = () => h("svg", {width:16, height:16, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor",
    strokeWidth:1.7, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true},
    h("path", {d:"m9 13 6.5-6.5a2.1 2.1 0 0 1 3 3l-8 8a4.2 4.2 0 1 1-6-6l8-8a6.2 6.2 0 0 1 8.8 8.8l-8.2 8.2"}));

  function Dialog({onClose, children, title, closeLabel, leading, footer, opener, returnFocusRef}) {
    const ref = useRef(null), label = useId();
    useLayoutEffect(() => {
      const el = ref.current;
      const previous = opener || document.activeElement;
      el.showModal();
      return () => {
        el.close();
        const target = previous?.isConnected && previous !== document.body ? previous : returnFocusRef?.current;
        target?.focus({preventScroll:true});
      };
    }, []);
    return h("dialog", {ref, className:"lib-dialog kb-dialog research-dialog", "aria-labelledby":label,
      onKeyDown:event=>{
        if(event.key!=="Escape" || event.nativeEvent.isComposing)return;
        event.preventDefault();event.stopPropagation();onClose();
      },
      onCancel:e=>{e.preventDefault(); onClose();}, onClick:e=>{
        if (e.target !== ref.current) return;
        const b=ref.current.getBoundingClientRect();
        if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) onClose();
      }},
      h("div", {className:"lib-head"},
        h("div",{className:"research-dialog-title"},leading,h("h2", {id:label}, title)),
        button("×", onClose, {className:"close-button", "aria-label":closeLabel})),
      h("div", {className:"lib-body kb-body research-body"}, children),
      h("div", {className:"lib-foot"}, footer));
  }

  return function ResearchControls({value,onChange,onOpenKnowledge,onBusyChange,openRequest,onRequestHandled,
    localUploadRef,externalDropRef,onDropAttached,hideTrigger=false,returnFocusRef,onComposerUploadsChange}) {
    const data = normalizeResearch(value);
    const current = useRef(data), received = useRef(value), changed = useRef(onChange);
    if (received.current !== value) {
      received.current = value;
      current.current = data;
    }
    changed.current = onChange;
    const [open, setOpen] = useState(false), [scope, setScope] = useState("upload");
    const [query,setQuery]=useState(""),[expanded,setExpanded]=useState([]),[collapsedSearch,setCollapsedSearch]=useState([]);
    const [fileView,setFileView]=useState(null),[pending,setPending]=useState(null);
    const [inspectedBaseId,setInspectedBaseId]=useState(null);
    const [,refreshAdmissions]=React.useReducer(version=>version+1,0);
    const listFocus=useRef(null),returnFile=useRef(null),handledRequest=useRef(null);
    const treeId=useId(),activeCollection=useRef(null);
    const selected={...data,...pending};
    const hasChanges=selectionSignature(data)!==selectionSignature(selected);
    const [catalogs,setCatalogs]=useState(()=>({
      official:{items:listOfficialCollections(),ready:false,loading:false,error:false},
      personal:{items:[],ready:false,loading:false,error:false}
    }));
    const [feedback, setFeedback] = useState(""), [busy, setBusy] = useState(false), [dragging, setDragging] = useState(false);
    const wrapper = useRef(null), fileInput = useRef(null), processing = useRef(false);
    const uploads = useRef(new Map()), uploadCallbacks = useRef(null);
    const [uploadRows,setUploadRows] = useState([]);
    uploadCallbacks.current = {onBusyChange,onComposerUploadsChange,onDropAttached};
    const dialogOpener = useRef(null);
    const live = useRef(true);
    const [dropSurface,setDropSurface] = useState(null), [composerDrag,setComposerDrag] = useState(false);
    const [composerFeedback,setComposerFeedback] = useState(null);

    function updateResearch(update) {
      current.current = update(current.current);
      changed.current(previous => update(normalizeResearch(previous)));
    }

    function remove(token) {
      if(token.key==="attachments") updateResearch(previous=>removeResearchToken(previous,token));
      else setPending(previous=>knowledgeSelection(removeResearchToken({...current.current,...previous},token)));
    }

    function closePicker() {
      if(processing.current)return;
      setInspectedBaseId(null);
      setPending(null);setFileView(null);returnFile.current=null;setOpen(false);
    }
    function confirmPicker() {
      if(processing.current)return;
      if(hasChanges)updateResearch(previous=>({...previous,...knowledgeSelection(selected)}));
      closePicker();
    }
    useLayoutEffect(()=>{
      if (!openRequest || handledRequest.current===openRequest.nonce) return;
      handledRequest.current=openRequest.nonce;
      dialogOpener.current = !openRequest.baseId && !openRequest.pending ? returnFocusRef?.current : null;
      setScope(openRequest.scope || "official");
      const fromLibraryCard=openRequest.baseId && !openRequest.pending && !openRequest.fileId;
      setInspectedBaseId(fromLibraryCard ? openRequest.baseId : null);
      activeCollection.current=openRequest.baseId || null;
      returnFile.current=null;
      setQuery(openRequest.query || "");setCollapsedSearch([]);
      setExpanded(current=>Array.from(new Set([...(openRequest.expanded ?? current),...(openRequest.baseId?[openRequest.baseId]:[])])));
      setFileView(openRequest.fileId && openRequest.baseId ? {baseId:openRequest.baseId,fileId:openRequest.fileId} : null);
      setPending(openRequest.pending ? knowledgeSelection(openRequest.pending) : knowledgeSelection(current.current));
      setFeedback("");setOpen(true);
      onRequestHandled?.(openRequest.nonce);
    },[openRequest]);

    useLayoutEffect(() => {
      live.current = true;
      return () => {
        live.current = false;
        for(const task of uploads.current.values()) task.controller?.abort();
        if(uploads.current.size) uploadCallbacks.current.onComposerUploadsChange?.([]);
        uploads.current.clear();
        if(processing.current) uploadCallbacks.current.onBusyChange?.(false);
        processing.current=false;
      };
    }, []);

    useLayoutEffect(()=>{
      if (!open || scope==="upload") return;
      function storageChanged(event) {
        if(event.key===null || event.key?.startsWith(knowledgeAdmissionStoragePrefix))refreshAdmissions();
      }
      window.addEventListener(knowledgeAdmissionEvent,refreshAdmissions);
      window.addEventListener("storage",storageChanged);
      return ()=>{
        window.removeEventListener(knowledgeAdmissionEvent,refreshAdmissions);
        window.removeEventListener("storage",storageChanged);
      };
    },[open,scope]);

    useEffect(() => {
      if (!open || scope==="upload") return;
      let alive=true,sequence=0;
      const read=scope==="official" ? listOfficialCollectionsWithUploads : listPersonalCollections;
      async function refresh() {
        const ticket=++sequence;
        setCatalogs(previous=>({...previous,[scope]:{...previous[scope],loading:true,error:false}}));
        try {
          const items=await read();
          if(alive && sequence===ticket)setCatalogs(previous=>({...previous,[scope]:{items,ready:true,loading:false,error:false}}));
        } catch {
          if(alive && sequence===ticket)setCatalogs(previous=>({...previous,[scope]:{...previous[scope],loading:false,error:true}}));
        }
      }
      refresh();
      window.addEventListener("gkx-knowledge-updated", refresh);
      const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel("gkx-knowledge-updated") : null;
      if (channel) channel.onmessage = refresh;
      return () => {alive=false; window.removeEventListener("gkx-knowledge-updated", refresh); channel?.close();};
    }, [open, scope]);

    function publishUploads() {
      const rows=Array.from(uploads.current.values(), task=>task.row);
      const nextBusy=rows.some(row=>row.state==="pending");
      if (nextBusy!==processing.current) {
        processing.current=nextBusy;
        setBusy(nextBusy);
        uploadCallbacks.current.onBusyChange?.(nextBusy);
      }
      setUploadRows(rows);
      uploadCallbacks.current.onComposerUploadsChange?.(rows);
    }

    function removeUpload(task) {
      if (!uploads.current.delete(task.row.id)) return;
      task.controller?.abort();
      publishUploads();
    }

    function reservedAttachments() {
      return [...current.current.attachments, ...Array.from(uploads.current.values(),task=>task.row)
        .filter(row=>row.state==="pending")];
    }

    function retryUpload(task) {
      if (!uploads.current.has(task.row.id) || !task.row.retry) return;
      const problem=fileProblem(task.file,reservedAttachments());
      if (problem) {
        task.row={...task.row,message:problem};
      } else {
        task.row={...task.row,state:"pending",message:undefined,retry:undefined};
        saveUpload(task);
      }
      publishUploads();
    }

    async function saveUpload(task) {
      if (!live.current || !uploads.current.has(task.row.id)) return;
      const controller=new AbortController();
      task.controller=controller;
      try {
        const item=await remember(task.file,task.row.id,controller.signal);
        if (controller.signal.aborted || !live.current) return;
        const problem=fileProblem(item,current.current.attachments);
        if (problem) {
          task.row={...task.row,state:"failed",message:problem};
          task.file=null;
        } else {
          updateResearch(previous=>({...previous,attachments:[...previous.attachments,item]}));
          uploads.current.delete(item.id);
          if (task.fromDrop && uploadCallbacks.current.onDropAttached) uploadCallbacks.current.onDropAttached(item);
          else if (task.direct) setComposerFeedback({text:"已添加「"+item.name+"」",complete:true});
        }
      } catch(error) {
        if (controller.signal.aborted || !live.current) return;
        const message=error instanceof Error && !(error instanceof DOMException) ? error.message : "文件处理失败，请重试。";
        task.row={...task.row,state:"failed",message,retry:()=>retryUpload(task)};
        if (task.direct && !uploadCallbacks.current.onComposerUploadsChange)
          setComposerFeedback({text:task.row.name+"："+message,error:true,complete:true});
      }
      task.controller=null;
      publishUploads();
    }

    function addFiles(files,direct=false,fromDrop=false) {
      if (!files.length) return;
      const reserved=reservedAttachments(), accepted=[], errors=[];
      setFeedback("");setComposerFeedback(null);
      for(const file of files) {
        const message=fileProblem(file,reserved);
        const task={direct,fromDrop,file:message?null:file,controller:null};
        task.row={id:crypto.randomUUID(),name:file.name,size:file.size,type:extension(file.name),
          state:message?"failed":"pending",message:message||undefined,remove:()=>removeUpload(task)};
        uploads.current.set(task.row.id,task);
        if (message) errors.push(file.name+"（"+message+"）");
        else {reserved.push(task.row);accepted.push(task);}
      }
      if (direct && errors.length && !uploadCallbacks.current.onComposerUploadsChange)
        setComposerFeedback({text:"未添加："+errors.join("、"),error:true,complete:true});
      publishUploads();
      for(const task of accepted) saveUpload(task);
    }
    const upload = useRef(addFiles);
    upload.current = addFiles;

    React.useImperativeHandle(externalDropRef,()=> (files,transfer) => {
      if (transfer && containsDirectory(transfer)) {
        setComposerFeedback({text:folderUploadIssue,error:true,complete:true});
        return;
      }
      upload.current(files,true,true);
    },[]);

    function chooseFiles(event, direct=false) {
      const input = event.currentTarget;
      const files = Array.from(input.files || []);
      input.value = "";
      addFiles(files,direct);
    }

    useEffect(() => {
      const surface = wrapper.current?.closest('[data-node-id="7:25"]');
      if (!surface) return;
      setDropSurface(surface);
      let depth = 0;
      const hasFiles = event => Array.from(event.dataTransfer?.types || []).includes("Files");
      function reset() { depth = 0; setComposerDrag(false); }
      function enter(event) {
        if (!hasFiles(event)) return;
        event.preventDefault();
        depth += 1;
        setComposerDrag(true);
      }
      function leave(event) {
        depth = Math.max(0,depth - 1);
        const target = event.relatedTarget;
        if (target instanceof Node && surface.contains(target)) return;
        if (depth === 0 || target instanceof Node) reset();
      }
      function over(event) {
        if (!hasFiles(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        setComposerDrag(true);
      }
      function drop(event) {
        if (!hasFiles(event)) return;
        event.preventDefault();
        reset();
        if(containsDirectory(event.dataTransfer)) {
          setComposerFeedback({text:folderUploadIssue,error:true,complete:true});
          return;
        }
        upload.current(Array.from(event.dataTransfer.files),true);
      }
      function avoidNavigation(event) {
        if (!hasFiles(event) || event.defaultPrevented || !surface.getClientRects().length) return;
        event.preventDefault();
        if (event.type === "dragover") event.dataTransfer.dropEffect="none";
        reset();
      }
      const listeners = externalDropRef ? {} : {dragenter:enter, dragleave:leave, dragover:over, drop};
      for (const [name,handler] of Object.entries(listeners)) surface.addEventListener(name,handler);
      window.addEventListener("dragover",avoidNavigation);
      window.addEventListener("drop",avoidNavigation);
      window.addEventListener("dragend",reset);
      return () => {
        for (const [name,handler] of Object.entries(listeners)) surface.removeEventListener(name,handler);
        window.removeEventListener("dragover",avoidNavigation);
        window.removeEventListener("drop",avoidNavigation);
        window.removeEventListener("dragend",reset);
      };
    }, []);

    const scopeName=scope==="official"?"官方知识库":scope==="personal"?"个人知识库":"本地附件";
    const catalog=catalogs[scope];
    const bases=catalog?.items || [];
    // The candidate list follows admission. Existing references still resolve against the full catalog.
    const base=bases.find(item=>item.id===fileView?.baseId);
    const inspectedBase=bases.find(item=>item.id===inspectedBaseId);
    const readOnlyBase=inspectedBase && !isKnowledgeAdmitted(scope,inspectedBase.id) ? inspectedBase : null;
    const preview=base?.files.find(file=>file.id===fileView?.fileId);
    const selectablePreview=Boolean(preview && isKnowledgeAdmitted(scope,base.id));
    const needle=query.trim().toLocaleLowerCase();
    function revealCollection(id) {
      setExpanded(previous=>previous.includes(id)?previous:[...previous,id]);
      setCollapsedSearch(previous=>previous.filter(key=>key!==id));
    }
    function backToList() {
      if (preview) {
        revealCollection(base.id);
        setInspectedBaseId(selectablePreview?null:base.id);
        if(!returnFile.current) returnFile.current={id:base.id+":"+preview.id};
        activeCollection.current=base.id;
        setFileView(null);
        return;
      }
      setInspectedBaseId(null);
      requestAnimationFrame(()=>listFocus.current?.focus({preventScroll:true}));
    }
    const empty=label=>h("p",{className:"lib-empty"},label);
    useLayoutEffect(()=>{
      if(!open||scope==="upload")return;
      if(!fileView && returnFile.current) {
        const {id,top}=returnFile.current;
        returnFile.current=null;
        const body=listFocus.current?.closest(".research-body");
        const trigger=Array.from(body?.querySelectorAll("[data-reference-view]")||[]).find(node=>node.dataset.referenceView===id);
        if(body && top!=null)body.scrollTop=top;
        if(trigger){
          trigger.focus({preventScroll:true});
          if(top==null)trigger.scrollIntoView({block:"nearest"});
          return;
        }
      }
      if(preview && listFocus.current?.closest(".research-body")) listFocus.current.closest(".research-body").scrollTop=0;
      listFocus.current?.focus({preventScroll:true});
    },[open,scope,preview?.id,fileView]);

    function toggleReference(collection,file) {
      setPending(previous=>knowledgeSelection(togglePickerReference({...current.current,...previous},scope,collection,file)));
    }
    function showFile(collection,file,event) {
      returnFile.current={id:collection.id+":"+file.id,top:event.currentTarget.closest(".research-body")?.scrollTop || 0};
      setFileView({baseId:collection.id,fileId:file.id});
    }
    function backButton(onClick) {
      return button([knowledgeBackChevron(h),"返回"],onClick,{className:"research-link research-preview-back"});
    }
    function toggleGroup(id) {
      const set=needle ? setCollapsedSearch : setExpanded;
      set(previous=>previous.includes(id)?previous.filter(key=>key!==id):[...previous,id]);
    }
    function checkGlyph(checked) {
      return h("span",{className:"research-reference-check","aria-hidden":true,"data-checked":checked},
        checked && h("svg",{width:13,height:13,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.65,
          strokeLinecap:"round",strokeLinejoin:"round"},h("path",{d:checked==="mixed"?"M4 8h8":"M3 8.2 6.4 11.5 13 4.8"})));
    }
    function fileRow(collection,file) {
      const checked=knowledgeMembership(selected,scope,collection,file)||knowledgeCovered(selected,scope,collection,file);
      const covered=knowledgeCovered(selected,scope,collection,file);
      const committed=knowledgeMembership(data,scope,collection,file)||knowledgeCovered(data,scope,collection,file);
      const available=canUseKnowledgeFile(file);
      return h("li",{key:file.id,className:"research-reference-file"},
        h("div",{className:"research-reference-file-content"},
        h("button",{type:"button",className:"research-reference-row",role:"checkbox",disabled:!available&&!checked,
          "aria-checked":checked,"aria-label":file.name,
          "aria-description":[getKnowledgeFileState(file).label,checked&&committed&&!covered?"已引用":null,covered?"随库加入":null].filter(Boolean).join("，"),
          onClick:()=>toggleReference(collection,file)},checkGlyph(checked),knowledgeFileIcon(h,file),
          h("span",{className:"research-copy"},h("strong",null,file.name),knowledgeFileMetadata(h,file,{covered}))),
        checked&&committed&&!covered&&h("span",{className:"research-referenced-label"},"已引用"),
        button("查看",event=>showFile(collection,file,event),{className:"research-link research-file-view",
          "data-reference-view":collection.id+":"+file.id,"aria-label":"查看"+file.name})));
    }
    function groupRow(collection,files) {
      const openGroup=needle ? !collapsedSearch.includes(collection.id) : expanded.includes(collection.id);
      const whole=knowledgeMembership(selected,scope,collection);
      const ready=collection.files.filter(canUseKnowledgeFile);
      const marked=whole ? ready.length : ready.filter(file=>knowledgeMembership(selected,scope,collection,file)).length;
      const state=whole || (ready.length>0 && marked===ready.length) || (marked>0?"mixed":false);
      const groupId=treeId+"-"+encodeURIComponent(collection.id);
      const total=collection.files.length;
      const rememberLocation=()=>{activeCollection.current=collection.id;};
      return h("li",{key:collection.id,className:"research-reference-group",onFocus:rememberLocation,onClick:rememberLocation},
        h("div",{className:"research-reference-heading"},
          h("button",{type:"button",className:"research-reference-expand","aria-label":(openGroup?"收起":"展开")+collection.name,
            "aria-expanded":openGroup,"aria-controls":groupId,"data-reference-branch":collection.id,onClick:()=>toggleGroup(collection.id)},
            h("svg",{width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.6,"aria-hidden":true},
              h("path",{d:openGroup?"m4 6 4 4 4-4":"m6 4 4 4-4 4"}))),
          h("button",{type:"button",className:"research-reference-row",role:"checkbox","aria-label":collection.name,
            "aria-checked":state,"aria-description":ready.length<total?"仅使用已解析文件":undefined,
            disabled:!ready.length && !whole,onClick:()=>toggleReference(collection)},
            checkGlyph(state),h("svg",{className:"research-folder-icon",width:26,height:26,viewBox:"0 0 26 26",fill:"currentColor","aria-hidden":true},
              h("path",{opacity:.54,d:"M3 6.5A1.5 1.5 0 0 1 4.5 5h5.3l2.1 2.2H21A1.5 1.5 0 0 1 22.5 8.7V19H3Z"}),
              h("path",{d:"M3 9.5h18.5A1.5 1.5 0 0 1 23 11v7.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"})),
            h("span",{className:"research-copy"},h("strong",null,collection.name),
              h("small",null,total+" 篇"+(ready.length<total?" ｜ "+ready.length+" 篇可用":"")))),
          whole&&knowledgeMembership(data,scope,collection)&&h("span",{className:"research-referenced-label"},"已引用")),
        h("ul",{id:groupId,className:"research-reference-files",hidden:!openGroup},
          openGroup && (files.length ? files.map(file=>fileRow(collection,file)) :
            h("li",{className:"research-reference-empty"},"暂无文件"))));
    }
    function knowledgeList() {
      const waiting=!catalog.error && (!catalog.ready || catalog.loading);
      if(waiting && ((scope==="personal" && !catalog.ready) || (fileView && !preview)))return empty("正在读取"+scopeName+"…");
      if(preview) {
        const covered=knowledgeCovered(selected,scope,base,preview);
        const checked=knowledgeMembership(selected,scope,base,preview)||covered;
        return h("section",{className:"research-preview"},
          h("div",{className:"research-preview-head"},
            h("div",{className:"research-preview-details"},
              h("div",{className:"kb-file-detail-title"},knowledgeFileIcon(h,preview,{alignInk:true}),
                h("h3",{ref:listFocus,tabIndex:-1,title:preview.name},preview.name),knowledgeFileStateTag(h,preview)),
              knowledgeFileFacts(h,preview,{covered})),
            (preview.blob || selectablePreview) && h("div",{className:"research-preview-actions"},
              preview.blob && button("下载原件",()=>downloadKnowledgeOriginal(preview),{className:"lib-btn"}),
              selectablePreview && button(checked?"取消选用":"选用文件",()=>{toggleReference(base,preview);backToList();},{
                className:"lib-btn research-preview-select","aria-pressed":checked,disabled:!checked&&!canUseKnowledgeFile(preview)
              }))),
          knowledgeDocumentPreview(h,preview)||empty("暂无可预览正文。"));
      }
      if (readOnlyBase) {
        const files=readOnlyBase.files;
        return h("section",{className:"research-preview"},
          h("h3",{className:"research-preview-collection",ref:listFocus,tabIndex:-1},readOnlyBase.name),
          files.length ? h("ul",{className:"research-reference-list"},files.map(file=>
            h("li",{key:file.id,className:"research-reference-file"},
              h("div",{className:"research-reference-file-content"},
              knowledgeFileIcon(h,file),h("div",{className:"research-copy"},h("strong",null,file.name),knowledgeFileMetadata(h,file)),
              button("查看",event=>showFile(readOnlyBase,file,event),{className:"research-link research-file-view",
                "data-reference-view":readOnlyBase.id+":"+file.id,"aria-label":"查看"+file.name}))))) : empty("暂无文件"));
      }
      const search=h("input",{ref:listFocus,className:"lib-field research-search",type:"search",value:query,
        onChange:event=>{setQuery(event.target.value);setCollapsedSearch([]);},placeholder:"搜索知识库或文件","aria-label":"搜索知识库或文件"});
      const candidates=bases.filter(collection=>isKnowledgeAdmitted(scope,collection.id));
      const matches=name=>!needle || String(name||"").toLocaleLowerCase().includes(needle);
      const matching=candidates.flatMap(collection=>{
        const full=matches(collection.name);
        const files=full ? collection.files : collection.files.filter(file=>matches(file.name));
        return full || files.length ? [{collection,files}] : [];
      });
      function emptyCatalog() {
        const noMatch=candidates.length>0 && !!needle;
        return h("div",{className:"research-empty-state"},
          h("span",{className:"research-empty-art","aria-hidden":true},
            noMatch ? h("svg",{viewBox:"0 0 54 46",width:54,height:46,fill:"none",strokeLinecap:"round",strokeLinejoin:"round"},
              h("path",{d:"M10 6h24v31H10z",fill:"#dce7f9",transform:"rotate(-8 22 21)"}),
              h("rect",{x:13,y:5,width:25,height:32,rx:3,fill:"#f9fbff",stroke:"#a4b5ce",strokeWidth:1.4}),
              h("path",{d:"M19 13h13m-13 5h9",stroke:"#c1cde0",strokeWidth:2}),
              h("circle",{cx:35,cy:29,r:7.5,fill:"#e2ecfc",stroke:"#6686b4",strokeWidth:2}),
              h("path",{d:"m41 35 6 6",stroke:"#6686b4",strokeWidth:3}))
            : h("img",{src:new URL("./knowledge-folder-artwork.png?v=9d58c242b852",import.meta.url).href,width:52,height:40,alt:"",draggable:false})),
          h("div",{className:"research-empty-copy",role:"status"},
            h("h3",null,noMatch?"未找到匹配的资料":"暂无可引用的知识库"),
            h("p",null,noMatch?"试试其他知识库或文件名称。":scope==="official"?"官方资料可用后会显示在这里。":"在知识库中点击「入库」，即可在这里选择资料。")),
          noMatch&&button("清空搜索",()=>{setQuery("");setCollapsedSearch([]);listFocus.current?.focus();},
            {className:"research-link research-search-clear"}));
      }
      return h(React.Fragment,null,search,
        fileView && !preview && !catalog.error && h("p",{role:"status",className:"lib-muted"},"此文件已不在知识库中。"),
        catalog.error && h("p",{role:"status",className:"lib-muted"},scope==="official"?"暂时无法读取本机补充的文件。":"暂时无法读取本机知识库。"),
        matching.length ? h("ul",{className:"research-reference-list"},matching.map(({collection,files})=>groupRow(collection,files)))
          : !catalog.error && (waiting?empty("正在读取"+scopeName+"…"):emptyCatalog()));
    }

    function uploadPane() {
      return h(React.Fragment,null,
        h("input",{type:"file",ref:fileInput,accept,multiple:true,hidden:true,onChange:chooseFiles}),
        h("div",{className:"research-drop"+(dragging?" is-over":""),onDragOver:e=>{e.preventDefault();setDragging(true);},onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))setDragging(false);},
          onDrop:e=>{
            e.preventDefault();e.stopPropagation();setDragging(false);
            if(containsDirectory(e.dataTransfer)){setFeedback(folderUploadIssue);return;}
            addFiles(Array.from(e.dataTransfer.files));
          }},
          button("选择附件",()=>fileInput.current?.click(),{className:"lib-btn"}),
          h("span",null,"或拖拽文件至此"),
          h("small",null,"PDF、Word、Excel、PPT、TXT、MD、CSV ｜ 最多 3 个，单个 ≤ 50 MB")),
        uploadRows.length>0 && h("ul",{className:"research-list"},uploadRows.map(row=>
          h("li",{key:row.id},knowledgeFileIcon(h,row),
            h("div",{className:"research-copy"},h("strong",null,row.name),h("small",null,row.message || "正在添加…")),
            row.retry && button("重试",row.retry,{className:"research-link","aria-label":"重试"+row.name}),
            button(row.state==="pending"?"取消":"移除",row.remove,{className:"research-link"})))),
        data.attachments.length>0 && h("ul",{className:"research-list"}, data.attachments.map(item=>
          h("li",{key:item.id},knowledgeFileIcon(h,item),h("div",{className:"research-copy"},h("strong",null,item.name),h("small",null,sizeLabel(item.size))),
            button("保存原件",()=>downloadResearchAttachment(item).catch(error=>setFeedback(error.message)),{className:"research-link","aria-label":"保存"+item.name+"原件"}),
            button("移除",()=>remove({key:"attachments",id:item.id ?? item.name,scope:item.scope,baseId:item.baseId}),{className:"research-link","aria-label":"移除"+item.name})))));
    }

    return h("div",{className:"research-controls",ref:wrapper,style:hideTrigger?{display:"contents"}:undefined},
      localUploadRef && h("input",{type:"file",ref:localUploadRef,accept,multiple:true,hidden:true,
        "aria-label":"上传本地文件",onChange:event=>chooseFiles(event,true)}),
      dropSurface && createPortal(h(React.Fragment,null,
        composerDrag && h("div",{className:"composer-drop-overlay","aria-hidden":true},
          h("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,
            strokeLinecap:"round",strokeLinejoin:"round"},h("path",{d:"M12 16V4m-4 4 4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"})),
          h("span",null,"松开上传附件")),
        composerFeedback && h("p",{role:"status",className:composerFeedback.error || !composerFeedback.complete
          ? "composer-drop-message" : "sr-only","data-error":composerFeedback.error || undefined},composerFeedback.text)),dropSurface),
      !hideTrigger && button([h("span",{key:"icon",className:"research-icon"},uploadIcon()),h("span",{key:"label"},"上传")],
        event=>{
          dialogOpener.current=event.currentTarget;
          setScope("upload");setFeedback("");setPending(knowledgeSelection(current.current));setOpen(true);
        },
        {className:"research-trigger",title:"上传本地附件或引用知识库资料","aria-haspopup":"dialog"}),
      open&&h(Dialog,{title:preview?base.name:scopeName,closeLabel:"关闭"+scopeName,leading:(preview||readOnlyBase)?backButton(backToList):null,
        onClose:closePicker,opener:dialogOpener.current,returnFocusRef,footer:[
        onOpenKnowledge&&button("前往知识库",()=>{
          const targetScope=scope==="personal"?"personal":"official";
          const targetBase=scope==="upload"?undefined:fileView?.baseId||activeCollection.current||undefined;
          onOpenKnowledge({scope:targetScope,baseId:targetBase,pending:knowledgeSelection(selected),expanded,query});
          closePicker();
        },{key:"library",className:"lib-btn",disabled:busy}),
        button(scope==="upload"&&!hasChanges?"完成":"确认引用",confirmPicker,{key:"done",className:"lib-btn lib-primary",disabled:busy || (scope!=="upload"&&!hasChanges)})]},
        scope==="upload"?uploadPane():knowledgeList(),
        h("div",{className:"research-feedback",role:"status"},feedback),
        (selected.knowledgeBases.length>0||selected.knowledgeFiles.length>0)&&h("div",{className:"research-selected"},
          h("strong",null,hasChanges?"待确认的知识资料":"已引用的知识资料"),
          researchTokens(selected).filter(token=>token.key!=="attachments"&&!(token.key==="knowledgeFiles"&&selected.knowledgeBases.some(base=>base.id===token.baseId&&base.scope===token.scope))).map(token=>
            button(token.label+" ×",()=>remove(token),{key:token.key+":"+token.id,className:"research-chip","aria-label":"移除"+token.name})))));
  };
}
