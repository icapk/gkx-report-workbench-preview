import {listOfficialCollections, listOfficialCollectionsWithUploads, listPersonalCollections} from "./knowledge-library.js?v=ab10122d9734";
import {canUseKnowledgeFile, knowledgeAvailability, knowledgeFileKey, originalKnowledgeFileId, readMatchingScope} from "./knowledge-scope.js?v=a0b0a5076cda";

export const focusDomainOptions = [
  {id:"ai", name:"人工智能", iconKey:"chip"},
  {id:"software", name:"行业软件", parent:"人工智能", iconKey:"app"},
  {id:"foundation-model", name:"通用大模型", parent:"人工智能", iconKey:"model"},
  {id:"quantum", name:"量子信息", iconKey:"atom"}
];

export function readFocusDomains(research) {
  const values = Array.isArray(research?.focusDomains) ? research.focusDomains : [research?.focusDomain];
  return [...new Set(values.map(value => focusDomainOptions.find(({name,parent}) =>
    value === name || (parent && value === parent + " · " + name))?.name).filter(Boolean))];
}

export function researchFrom(record) {
  if (record?.research && typeof record.research === "object") return record.research;
  return record?.attachments?.length ? {attachments: record.attachments} : {};
}

export function researchAttachments(research) {
  const files = [
    ...(Array.isArray(research.attachments) ? research.attachments : []),
    ...(Array.isArray(research.knowledgeFiles) ? research.knowledgeFiles : []),
    ...(Array.isArray(research.resolvedLibraryFiles) ? research.resolvedLibraryFiles : [])
  ];
  const unique = new Map();
  for (const file of files) {
    if (!file?.name) continue;
    const key = file.baseId
      ? knowledgeFileKey(file.scope, file.baseId, originalKnowledgeFileId(file))
      : JSON.stringify(["local",file.id || file.name]);
    if (!unique.has(key)) unique.set(key, {...file, ...(file.baseId && {source:"knowledge"}),
      name:file.name, text:String(file.text || "").slice(0, 30000)});
  }
  return [...unique.values()];
}

export async function resolveSelectedLibraries(selection) {
  const bases = selection.knowledgeBases || [];
  const selectedFiles = selection.knowledgeFiles || [];
  const needs = scope => bases.some(item=>item.scope===scope) || selectedFiles.some(item=>item.scope===scope);
  const [personal,official] = await Promise.all([
    needs("personal") ? listPersonalCollections() : [],
    needs("official") ? listOfficialCollectionsWithUploads().catch(()=>listOfficialCollections()) : []
  ]);
  const getCollection = (scope,id) => (scope === "official" ? official : personal).find(item=>item.id===id);
  const knowledgeBases = [], knowledgeFiles = [], resolvedLibraryFiles = [];
  const used = new Set();
  let textRemaining = 120000;

  function snapshot(scope, baseId, file) {
    if (!canUseKnowledgeFile(file)) return null;
    const id = knowledgeFileKey(scope,baseId,file.id);
    if (used.has(id)) return null;
    used.add(id);
    const text = String(file.text || "").slice(0, Math.min(30000,textRemaining));
    textRemaining -= text.length;
    return {id, fileId:file.id, baseId, scope, name:file.name, size:file.size, text};
  }

  for (const ref of selectedFiles) {
    const collection = getCollection(ref.scope,ref.baseId);
    const file = collection?.files.find(item=>item.id===originalKnowledgeFileId(ref));
    const result = snapshot(ref.scope,ref.baseId,file);
    if (result) knowledgeFiles.push(result);
  }

  for (const ref of bases) {
    const collection = getCollection(ref.scope,ref.id);
    const availability = knowledgeAvailability(collection);
    if (!availability.ready) continue;
    knowledgeBases.push({...ref, name:collection.name, count:availability.total, ...availability});
    for (const file of collection.files) {
      const result = snapshot(ref.scope,ref.id,file);
      if (result) resolvedLibraryFiles.push(result);
    }
  }

  const autoScopes = readMatchingScope();
  const {focusDomain, ...current} = selection;
  return {...current, focusDomains:readFocusDomains(selection).slice(-1), autoScopes, autoCall:autoScopes.official || autoScopes.personal,
    knowledgeBases, knowledgeFiles, resolvedLibraryFiles};
}

// Read the visible editor at the moment of opening, including unsaved edits.
export function markdownFromReport(report, editor) {
  const doc = document.createElement("template");
  if (editor) doc.content.append(editor.cloneNode(true));
  else doc.innerHTML = report.html || "";
  function render(node) {
    if (node.nodeType === Node.TEXT_NODE) return node.data;
    const tag = node.localName;
    if (["script","style","template"].includes(tag)) return "";
    if (tag === "br") return "\n";
    const content = Array.from(node.childNodes,render).join("");
    if (/^h[1-6]$/.test(tag)) return "\n\n" + "#".repeat(Number(tag[1])) + " " + content.trim() + "\n\n";
    if (tag === "li") return "\n- " + content.trim() + "\n";
    if (tag === "button" && node.hasAttribute("data-source")) return "[" + content + "]";
    if (tag === "td" || tag === "th") return content + "\t";
    if (["p","div","section","blockquote","pre","tr","ul","ol"].includes(tag)) return "\n" + content + "\n";
    return content;
  }
  const body = render(doc.content).replace(/\n{3,}/g,"\n\n").trim();
  return /^#\s/.test(body) ? body : ["# " + report.title,body].filter(Boolean).join("\n\n");
}

export function createResearchReview(React) {
  const h = React.createElement;

  return function ResearchReview({definition, markdown, title:reportTitle, readMarkdown, research={}, onContinue, download}) {
    const [open, setOpen] = React.useState(false);
    const [reportSnapshot, setReportSnapshot] = React.useState("");
    const [tab, setTab] = React.useState("outline");
    const [followup, setFollowup] = React.useState("");
    const [status, setStatus] = React.useState("");
    const dialog = React.useRef(null);
    const baseId = React.useId();
    const heading = baseId + "-title";
    const files = researchAttachments(research);
    const domains = readFocusDomains(research);
    const libraries = Array.isArray(research.knowledgeBases) ? research.knowledgeBases : [];
    const liveReport = typeof readMarkdown === "function";
    const report = liveReport ? reportSnapshot : (typeof markdown === "string" ? markdown : "");
    const reportLabel = liveReport ? "报告全文" : "报告结构全文";
    const sections = report.split(/(?=^##\s)/m).filter(text => text.trim());
    const title = reportTitle || definition?.fields?.[0]?.value || "报告草稿";

    React.useEffect(() => {
      const node = dialog.current;
      if (!open) return;
      if (node && !node.open) node.showModal();
      return () => {
        if (node?.open) node.close();
      };
    }, [open]);

    async function copyReport() {
      const field = dialog.current?.querySelector(".research-copy-buffer");
      if (!field) return;
      const active = field.ownerDocument.activeElement;
      field.select();
      try {
        setStatus(document.execCommand("copy") ? (liveReport ? "已复制报告全文" : "已复制报告结构") : "请按快捷键复制文本");
      } catch {
        setStatus("请按快捷键复制文本");
      }
      if (field.ownerDocument.activeElement === field && field.value && active instanceof HTMLElement) {
        active.focus();
      }
    }

    function showReview() {
      if (liveReport) setReportSnapshot(String(readMarkdown() || ""));
      setTab("outline");
      setStatus("");
      setOpen(true);
    }

    const outline = h("div", {className:"research-review-outline"},
      h("nav", {"aria-label":"报告目录"}, sections.map((text, index) =>
        h("button", {key:index, type:"button", className:"research-outline-link", onClick:() => {
          const anchor = document.getElementById(baseId + "-section-" + index);
          anchor?.scrollIntoView({block:"nearest"});
          anchor?.focus({preventScroll:true});
        }}, text.match(/^#{1,2}\s+(.+)/)?.[1] || "报告概况"))),
      h("div", {className:"research-review-sections"}, sections.map((text, index) =>
        h("section", {key:index, id:baseId + "-section-" + index, tabIndex:-1, className:"research-review-copy"}, text.trim())))
    );
    const evidence = h("div", {className:"kb-stack"},
      h("wb-empty",{pose:"listen",size:libraries.length||files.length?"inline":"compact",
        heading:"暂无可核验引用",note:files.length?"":"本次任务未添加文件。"}),
      domains.length > 0 && h("p", null, "专注领域", " · ", domains.join("、")),
      research.autoScopes && h("p", null, "补充匹配", " · ",
        [research.autoScopes.official && "官方知识库", research.autoScopes.personal && "个人知识库"].filter(Boolean).join("、") || "仅使用已加入资料"),
      libraries.length > 0 && h("section", null, h("h3", null, "已选知识库"),
        h("ul", null, libraries.map((item, index) => h("li", {key:index}, item.name)))),
      files.length > 0
        ? h("section", {className:"kb-stack"}, h("h3", null, "任务资料"),
          files.map((item, index) => h("details", {key:index, className:"lib-card"},
            h("summary", null, item.name),
            item.text ? h("p", {className:"research-review-copy"}, item.text)
              : h("p", {className:"lib-muted"}, "暂无可预览的正文。"))))
        : null
    );

    return h(React.Fragment, null,
      h("div", {className:"research-result-tools"},
        h("button", {type:"button", className:"lib-btn", onClick:showReview}, "审阅报告")),
      open && h("dialog", {
        ref:dialog, className:"kb-dialog lib-dialog research-review-dialog", "aria-labelledby":heading,
        onCancel:event => {event.preventDefault();setOpen(false);}
      },
        h("header", {className:"lib-head"},
          h("h2", {id:heading}, title),
          h("button", {type:"button", className:"close-button", "aria-label":"关闭审阅", onClick:() => setOpen(false)}, "×")),
        h("div", {className:"kb-body kb-stack"},
          h("div", {className:"kb-scope-tabs", role:"group", "aria-label":"报告审阅视图"},
            [["outline","目录与正文"],["sources","引用与结论"]].map(([key,label]) =>
              h("button", {key, type:"button", className:"kb-scope-tab", "aria-pressed":tab===key,
                onClick:() => setTab(key)}, label))),
          tab === "outline" ? outline : evidence,
          h("details", null, h("summary", null, liveReport ? reportLabel : "报告结构文本"),
            h("textarea", {className:"lib-field research-copy-buffer", "aria-label":reportLabel, value:report, readOnly:true,
              onFocus:event => event.target.select()})),
          onContinue && h("form", {className:"kb-stack", onSubmit:event => {
            event.preventDefault();
            if (!followup.trim()) return;
            setOpen(false);
            onContinue(followup.trim());
            setFollowup("");
          }},
            h("label", {htmlFor:baseId+"-followup"}, "补充要求"),
            h("textarea", {id:baseId+"-followup", className:"lib-field", rows:2, value:followup, onChange:event => setFollowup(event.target.value)}),
            h("button", {type:"submit", className:"lib-btn", disabled:!followup.trim()}, "带回写作输入框")),
          status && h("p", {role:"status", className:"lib-muted"}, status)),
        h("footer", {className:"lib-foot"},
          h("button", {type:"button", className:"lib-btn", onClick:event => {
            const details = dialog.current?.querySelector("details:has(.research-copy-buffer)");
            if (details) details.open = true;
            copyReport(event);
          }}, "复制"),
          h("button", {type:"button", className:"lib-btn lib-primary",
            onClick:event => download(event, liveReport ? "报告创作草稿.md" : "战略报告-草稿结构.md", report)}, "下载"))
      )
    );
  };
}
