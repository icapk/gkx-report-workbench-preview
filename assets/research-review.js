import {listOfficialCollections, listPersonalCollections} from "./knowledge-library.js?v=8afec86dc1c8";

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
    const key = JSON.stringify([file.scope || "local", file.baseId || "", file.id || file.name]);
    unique.set(key, {...file, ...(file.baseId && {source:"knowledge"}),
      name: file.name, text: typeof file.text === "string" ? file.text.slice(0, 30000) : ""});
  }
  return [...unique.values()];
}

export async function resolveSelectedLibraries(selection) {
  const bases = Array.isArray(selection.knowledgeBases) ? selection.knowledgeBases : [];
  if (bases.length === 0) return {...selection, resolvedLibraryFiles: []};

  const personal = bases.some(base => base.scope === "personal") ? await listPersonalCollections() : [];
  const official = listOfficialCollections();
  const explicit = new Set((selection.knowledgeFiles || []).map(file => JSON.stringify([file.scope,file.baseId,file.fileId || file.id])));
  let textRemaining = 120000;
  const resolvedLibraryFiles = [];
  for (const base of bases) {
    const collection = (base.scope === "official" ? official : personal).find(item => item.id === base.id);
    for (const file of (collection?.files || [])) {
      if (explicit.has(JSON.stringify([base.scope,base.id,file.id]))) continue;
      const text = (file.text || "").slice(0, Math.min(30000,textRemaining));
      textRemaining -= text.length;
      resolvedLibraryFiles.push({id:file.id, name:file.name, baseId:base.id, scope:base.scope, text});
    }
  }
  return {...selection, resolvedLibraryFiles};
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

  return function ResearchReview({title, readMarkdown, research, onContinue, download}) {
    const [open, setOpen] = React.useState(false);
    const [report, setReport] = React.useState("");
    const [tab, setTab] = React.useState("outline");
    const [followup, setFollowup] = React.useState("");
    const [status, setStatus] = React.useState("");
    const dialog = React.useRef(null);
    const baseId = React.useId();
    const heading = baseId + "-title";
    const files = researchAttachments(research);
    const libraries = Array.isArray(research.knowledgeBases) ? research.knowledgeBases : [];
    const sections = report.split(/(?=^##\s)/m).filter(text => text.trim());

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
        setStatus(document.execCommand("copy") ? "已复制报告全文" : "请按快捷键复制文本");
      } catch {
        setStatus("请按快捷键复制文本");
      }
      if (field.ownerDocument.activeElement === field && field.value && active instanceof HTMLElement) {
        active.focus();
      }
    }

    function showReview() {
      setReport(readMarkdown());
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
      h("p", {className:"lib-muted"}, "此工作台演示未检索来源或生成真实引用。以下是本次任务选用的资料。"),
      research.focusDomain && h("p", null, "专注领域", " · ", research.focusDomain),
      libraries.length > 0 && h("section", null, h("h3", null, "已选知识库"),
        h("ul", null, libraries.map((item, index) => h("li", {key:index}, item.name)))),
      files.length > 0
        ? h("section", {className:"kb-stack"}, h("h3", null, "任务资料"),
          files.map((item, index) => h("details", {key:index, className:"lib-card"},
            h("summary", null, item.name),
            item.text ? h("p", {className:"research-review-copy"}, item.text)
              : h("p", {className:"lib-muted"}, "暂无可预览的正文。"))))
        : h("p", {className:"lib-muted"}, "本次任务未添加文件。")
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
          h("details", null, h("summary", null, "报告全文"),
            h("textarea", {className:"lib-field research-copy-buffer", "aria-label":"报告全文", value:report, readOnly:true,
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
            onClick:event => download(event, "报告创作草稿.md", report)}, "下载"))
      )
    );
  };
}
