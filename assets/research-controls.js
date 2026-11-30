import {listOfficialCollections, listPersonalCollections} from "./knowledge-library.js?v=8afec86dc1c8";

const formats = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "md", "csv"];
const domains = ["人工智能", "人工智能 · 行业软件", "人工智能 · 通用大模型", "量子信息"];
const accept = formats.map(ext => "." + ext).join(",");
const bytesLimit = 50 * 1024 * 1024;
const textLimit = 30000;
const fileCountLimit = 3;

export function normalizeResearch(value) {
  return {
    ...value,
    attachments: Array.isArray(value?.attachments) ? value.attachments : [],
    knowledgeBases: Array.isArray(value?.knowledgeBases) ? value.knowledgeBases : [],
    knowledgeFiles: Array.isArray(value?.knowledgeFiles) ? value.knowledgeFiles : [],
    focusDomain: value?.focusDomain || "",
    autoCall: value?.autoCall !== false,
    autoScopes: {official:value?.autoScopes?.official !== false, personal:value?.autoScopes?.personal !== false}
  };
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

async function originalFile(key, file) {
  const db = await openOriginals();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("originals", file ? "readwrite" : "readonly");
    const originals = tx.objectStore("originals");
    const request = file ? originals.put(file, key) : originals.get(key);
    tx.oncomplete = () => resolve(request.result);
    tx.onabort = () => reject(tx.error || new Error("文件存储不可用"));
  });
}

async function remember(file) {
  const type = extension(file.name);
  let text = "";
  if (["txt", "md", "csv"].includes(type)) {
    text = (await file.slice(0, textLimit * 4).text()).slice(0, textLimit);
  }
  const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  const key = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  await originalFile(key, file);
  return {id: crypto.randomUUID(), originalId: key, name: file.name, size: file.size, type, text};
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
  if (!file.size) return "空文件或文件夹";
  if (!formats.includes(extension(file.name))) return "格式不支持";
  if (file.size > bytesLimit) return "超过 50 MB";
  if (selected.some(item => item.name === file.name && item.size === file.size)) return "已选择";
  if (selected.length >= fileCountLimit) return "最多选择 3 个附件";
  return "";
}

export function createResearchControls(React) {
  const {createElement:h, useEffect, useLayoutEffect, useRef, useState, useId} = React;
  const button = (label, onClick, props={}) => h("button", {type:"button", className:"lib-btn", onClick, ...props}, label);
  const icon = (name) => h("svg", {width:16, height:16, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.7, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true},
    name === "sources" ? h("path", {d:"m9 13 6.5-6.5a2.1 2.1 0 0 1 3 3l-8 8a4.2 4.2 0 1 1-6-6l8-8a6.2 6.2 0 0 1 8.8 8.8l-8.2 8.2"}) :
    h(React.Fragment, null, h("circle", {cx:12, cy:12, r:8}), h("circle", {cx:12, cy:12, r:3})));
  const tool = (title, name, action, props) => button([h("span", {key:"icon", className:"research-icon"}, icon(name)), h("span", {key:"label"}, title)], action, {className:"research-trigger", ...props});

  function Dialog({onClose, children, title, footer}) {
    const ref = useRef(null), label = useId();
    useLayoutEffect(() => {
      const el = ref.current;
      const previous = document.activeElement;
      el.showModal();
      return () => {el.close(); if (previous?.isConnected) previous.focus({preventScroll:true});};
    }, []);
    return h("dialog", {ref, className:"lib-dialog kb-dialog research-dialog", "aria-labelledby":label,
      onCancel:e=>{e.preventDefault(); onClose();}, onClick:e=>{
        if (e.target !== ref.current) return;
        const b=ref.current.getBoundingClientRect();
        if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) onClose();
      }},
      h("div", {className:"lib-head"}, h("h2", {id:label}, title), button("×", onClose, {className:"close-button", "aria-label":"关闭"+title})),
      h("div", {className:"lib-body kb-body research-body"}, children),
      h("div", {className:"lib-foot"}, footer));
  }

  return function ResearchControls({value, onChange, onOpenKnowledge}) {
    const data = normalizeResearch(value);
    const current = useRef(data), changed = useRef(onChange);
    current.current = data;
    changed.current = onChange;
    const [open, setOpen] = useState(false), [scope, setScope] = useState("upload");
    const [query, setQuery] = useState(""), [baseId, setBaseId] = useState(null), [preview, setPreview] = useState(null);
    const [personal, setPersonal] = useState([]), [loading, setLoading] = useState(false), [loadError, setLoadError] = useState(false);
    const [feedback, setFeedback] = useState(""), [busy, setBusy] = useState(false), [dragging, setDragging] = useState(false);
    const wrapper = useRef(null), fileInput = useRef(null), domainMenu = useRef(null), domainButton = useRef(null), processing = useRef(false);
    const domainId = useId(), [domainOpen,setDomainOpen] = useState(false), live = useRef(true);
    const total = data.attachments.length + data.knowledgeBases.length + data.knowledgeFiles.length;

    function patch(fields) {
      const next = {...current.current, ...fields};
      current.current = next;
      changed.current(next);
    }

    function toggle(key, item) {
      const list = current.current[key];
      const exists = list.some(entry => entry.id === item.id);
      patch({[key]: exists ? list.filter(entry => entry.id !== item.id) : [...list, item]});
    }

    function selectTab(tab) {
      setScope(tab); setQuery(""); setBaseId(null); setPreview(null); setFeedback("");
    }

    useEffect(() => {
      live.current = true;
      return () => {live.current = false;};
    }, []);

    useEffect(() => {
      if (!open || scope !== "personal") return;
      let alive = true, sequence = 0;
      async function refresh() {
        const ticket = ++sequence;
        setLoading(true); setLoadError(false);
        try { const result = await listPersonalCollections(); if (alive && sequence===ticket) setPersonal(result); }
        catch { if (alive && sequence===ticket) setLoadError(true); }
        finally { if (alive && sequence===ticket) setLoading(false); }
      }
      refresh();
      window.addEventListener("gkx-knowledge-updated", refresh);
      const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel("gkx-knowledge-updated") : null;
      if (channel) channel.onmessage = refresh;
      return () => {alive=false; window.removeEventListener("gkx-knowledge-updated", refresh); channel?.close();};
    }, [open, scope]);

    async function addFiles(files) {
      if (processing.current || !files.length) return;
      processing.current = true; setBusy(true); setFeedback("");
      const problems = [], added = [];
      try {
        for (const file of files) {
          const reason = fileProblem(file, [...current.current.attachments, ...added]);
          if (reason) {problems.push(file.name+"（"+reason+"）"); continue;}
          try { added.push(await remember(file)); }
          catch { problems.push(file.name+"（文件读取或本机保存失败）"); }
        }
        if (!live.current) return;
        if (added.length) patch({attachments:[...current.current.attachments, ...added]});
        setFeedback(problems.length ? "未添加："+problems.join("、") : "已选择 "+added.length+" 个附件");
      } finally {
        processing.current=false;
        if (live.current) setBusy(false);
      }
    }
    const upload = useRef(addFiles);
    upload.current = addFiles;

    useEffect(() => {
      const surface = wrapper.current?.closest('[data-node-id="7:25"]') || wrapper.current?.closest("form");
      if (!surface) return;
      const hasFiles = e => Array.from(e.dataTransfer?.types || []).includes("Files");
      function over(e) { if (hasFiles(e)) {e.preventDefault(); e.dataTransfer.dropEffect="copy";} }
      function drop(e) {
        if (!hasFiles(e) || e.target.closest("dialog")) return;
        e.preventDefault();
        selectTab("upload"); setOpen(true); upload.current(Array.from(e.dataTransfer.files));
      }
      surface.addEventListener("dragover",over); surface.addEventListener("drop",drop);
      return () => {surface.removeEventListener("dragover",over); surface.removeEventListener("drop",drop);};
    }, []);

    useLayoutEffect(() => {
      if (!domainOpen) return;
      const panel = domainMenu.current, trigger = domainButton.current;
      panel.showPopover();
      function position() {
        const anchor = trigger.getBoundingClientRect(), box = panel.getBoundingClientRect(), gap = 6;
        const below = window.innerHeight - anchor.bottom - gap;
        panel.style.left = Math.max(8,Math.min(anchor.left,window.innerWidth-box.width-8))+"px";
        panel.style.top = Math.max(8,below < box.height && anchor.top > below ? anchor.top-box.height-gap : anchor.bottom+gap)+"px";
      }
      function closed(event) { if (event.newState === "closed") setDomainOpen(false); }
      panel.addEventListener("toggle",closed); position();
      panel.querySelector('[aria-pressed="true"],button')?.focus({preventScroll:true});
      window.addEventListener("resize",position); window.addEventListener("scroll",position,true);
      return () => {panel.removeEventListener("toggle",closed); panel.hidePopover(); window.removeEventListener("resize",position); window.removeEventListener("scroll",position,true);};
    }, [domainOpen]);

    const scopeName = scope === "official" ? "官方知识库" : "个人知识库";
    const bases = scope === "official" ? listOfficialCollections() : personal;
    const base = bases.find(item => item.id === baseId);
    const needle = query.trim().toLocaleLowerCase();
    const match = value => String(value || "").toLocaleLowerCase().includes(needle);
    const empty = label => h("p", {className:"lib-empty"}, label);
    const tabs = [["upload","本地附件"],["official","官方知识库"],["personal","个人知识库"]];

    function membership(key, item) {
      const checked = data[key].some(x=>x.id===item.id);
      return button(checked ? "已选" : "选择", ()=>toggle(key,item), {
        className:"lib-btn research-choice","aria-pressed":checked, "aria-label":(checked?"取消选择":"选择")+item.name
      });
    }

    function knowledgeList() {
      if (scope === "personal" && loading) return empty("正在读取个人知识库…");
      if (scope === "personal" && loadError) return empty("无法读取本机知识库，请检查浏览器存储权限后重新打开。");
      if (preview) return h("section", {className:"research-preview"},
        button("‹ 返回文件列表",()=>setPreview(null),{className:"research-link"}),
        h("h3", null, preview.name),
        h("small",null, base?.name, " · ", sizeLabel(preview.size), preview.status && " · "+preview.status),
        preview.text ? h("pre", {className:"kb-content"}, preview.text.slice(0,textLimit)) :
          empty(scope === "official" ? "本条目提供示例文件信息，暂无正文。" : "此文件暂无可预览正文。"));
      const search = h("input", {className:"lib-field research-search",type:"search",value:query,
        onChange:e=>setQuery(e.target.value), placeholder:base?"搜索文件":"搜索知识库或文件", "aria-label":base?"搜索文件":"搜索知识库或文件"});
      if (base) {
        const files = base.files.filter(file=>match(file.name));
        return h(React.Fragment,null,
          h("div",{className:"research-back"},button("‹ 返回",()=>{setBaseId(null);setQuery("");},{className:"research-link"}),h("strong",null,base.name)), search,
          files.length ? h("ul",{className:"research-list"},files.map(file=>{
            const item = {id:base.id+":"+file.id, fileId:file.id, baseId:base.id, name:file.name, scope, size:file.size, text:String(file.text || "").slice(0,textLimit)};
            return h("li",{key:file.id},
              h("div",{className:"research-copy"},h("strong",null,file.name),h("small",null,sizeLabel(file.size),file.status && " · "+file.status)),
              button("查看",()=>setPreview(file),{className:"research-link","aria-label":"查看"+file.name}),membership("knowledgeFiles",item));
          })) : empty(needle?"未找到匹配的文件":"这个知识库暂无文件"));
      }
      const matching = bases.filter(item => match(item.name) || item.files.some(f=>match(f.name)));
      return h(React.Fragment,null,search,matching.length ? h("ul",{className:"research-list"},matching.map(item=>
        h("li",{key:item.id},h("div",{className:"research-copy"},h("strong",null,item.name),h("small",null,item.files.length+" 个文件",item.official && " · 示例目录")),
          button("查看文件",()=>{setBaseId(item.id);if(match(item.name))setQuery("");},{className:"research-link","aria-label":"查看"+item.name+"的文件"}),
          membership("knowledgeBases",{id:item.id,name:item.name,scope,count:item.files.length})))) :
        empty(needle?"未找到匹配的知识库或文件":scopeName+"暂无内容"));
    }

    function uploadPane() {
      return h(React.Fragment,null,
        h("input",{type:"file",ref:fileInput,accept,multiple:true,hidden:true,onChange:e=>{const list=Array.from(e.target.files);e.target.value="";addFiles(list);}}),
        h("div",{className:"research-drop"+(dragging?" is-over":""),onDragOver:e=>{e.preventDefault();setDragging(true);},onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))setDragging(false);},
          onDrop:e=>{e.preventDefault();e.stopPropagation();setDragging(false);addFiles(Array.from(e.dataTransfer.files));}},
          button(busy?"正在保存附件…":"选择附件",()=>fileInput.current?.click(),{disabled:busy,className:"lib-btn"}),
          h("span",null,"也可拖拽文件到此处"),h("small",null,"支持 PDF、Word、Excel、PowerPoint、TXT、Markdown、CSV。最多 3 个，每个不超过 50 MB。")),
        data.attachments.length>0 && h("ul",{className:"research-list"}, data.attachments.map(item=>
          h("li",{key:item.id},h("div",{className:"research-copy"},h("strong",null,item.name),h("small",null,sizeLabel(item.size))),
            button("保存原件",()=>downloadResearchAttachment(item).catch(error=>setFeedback(error.message)),{className:"research-link","aria-label":"保存"+item.name+"原件"}),
            button("移除",()=>toggle("attachments",item),{className:"research-link","aria-label":"移除"+item.name})))));
    }

    return h("div",{className:"research-controls",ref:wrapper},
      tool(total?"资料 · "+total:"资料","sources",()=>{setDomainOpen(false);setOpen(true);},{title:"选择报告资料","aria-haspopup":"dialog"}),
      tool(data.focusDomain || "专注领域","domain",()=>setDomainOpen(!domainOpen),{ref:domainButton,title:"选择专注领域","aria-haspopup":"dialog","aria-expanded":domainOpen,"aria-controls":domainId}),
      domainOpen && h("div",{id:domainId,popover:"auto",ref:domainMenu,role:"dialog","aria-label":"专注领域",className:"research-domain-menu",
        onKeyDown:e=>{if(e.key==="Escape"){e.preventDefault();setDomainOpen(false);domainButton.current.focus();}}},
        domains.map((domain,index)=>button(domain.split(" · ").pop(),()=>{
          patch({focusDomain:current.current.focusDomain===domain?"":domain});setDomainOpen(false);domainButton.current.focus();
        },{key:domain,className:"research-domain-row"+(index===1 || index===2?" is-child":""),"aria-pressed":data.focusDomain===domain,"aria-label":domain}))),
      open&&h(Dialog,{title:"报告资料",onClose:()=>{if(!processing.current)setOpen(false);},footer:[
        onOpenKnowledge && button("前往知识库",()=>{setOpen(false);onOpenKnowledge();},{key:"library",className:"research-link",disabled:busy}),
        button("完成",()=>setOpen(false),{key:"done",className:"lib-btn lib-primary",disabled:busy})]},
        h("div",{className:"research-tabs","aria-label":"资料来源"},tabs.map(([key,name])=>button(name,()=>selectTab(key),{key,className:"research-tab","aria-pressed":scope===key}))),
        scope==="upload"?uploadPane():knowledgeList(),
        scope!=="upload" && !preview && h("div",{className:"research-auto"},
          h("label",null,h("input",{type:"checkbox",role:"switch",checked:data.autoCall,onChange:e=>patch({autoCall:e.target.checked})}),"自动调用未选择的知识库"),
          h("label",null,h("input",{type:"checkbox",role:"switch",checked:data.autoScopes[scope],disabled:!data.autoCall,
            onChange:e=>patch({autoScopes:{...current.current.autoScopes,[scope]:e.target.checked}})}),"允许自动调用"+scopeName),
          h("small",null,"手动选择的知识库和文件始终用于本次报告。")),
        h("div",{className:"research-feedback",role:"status"},feedback),
        (data.knowledgeBases.length>0||data.knowledgeFiles.length>0)&&h("div",{className:"research-selected"},
          h("strong",null,"已选知识资料"),
          [["knowledgeBases",data.knowledgeBases],["knowledgeFiles",data.knowledgeFiles]].flatMap(([key,items])=>items.map(item=>
            button(item.name+" ×",()=>toggle(key,item),{key:key+":"+item.id,className:"research-chip","aria-label":"移除"+item.name}))))));
  };
}
