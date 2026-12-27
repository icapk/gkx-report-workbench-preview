import {skillNodes} from './report-template-data.js?v=dfea1727ba97';
import {showTemplateDialog} from './report-template-ui.js?v=1229f3ebe44e';

const chapterLimit = 6;
const numerals = ["一", "二", "三", "四", "五", "六"];
const childLimitHint = "每个一级标题下最多添加 6 个二级标题";
const nodeList = outline => [outline.title, ...skillNodes(outline)];
const siblings = (outline, parent) => parent ? outline.chapters.find(c => c.id === parent)?.children : outline.chapters;

export function createTemplateEditor(React) {
  const h = React.createElement;

  function Dialog({variant, title, sub, onClose, children, footer, busy}) {
    const dialog = React.useRef(null);
    const titleId = React.useId();
    React.useLayoutEffect(() => showTemplateDialog(dialog.current, true), []);
    return h("dialog", {ref:dialog, className:"rte-dialog rte-"+variant, "aria-labelledby":titleId,
      "aria-modal":true, "aria-busy":!!busy, onCancel:e => {
        if (e.target === e.currentTarget) {e.preventDefault(); if (!busy) onClose();}
      }, onClick:e => {
        if (busy || e.target !== e.currentTarget) return;
        const rect = e.currentTarget.getBoundingClientRect();
        if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) onClose();
      }},
      h("header", {className:"rte-header"}, h("div",null,h("h2",{id:titleId,tabIndex:-1},title),sub),
        h("button",{className:"rte-close",type:"button",disabled:busy,"aria-label":"关闭",onClick:onClose},"×")),
      h("div",{className:"rte-body"},children), h("footer",{className:"rte-footer"},footer));
  }

  const button = (label, onClick, className = "lib-btn", options = {}) =>
    h("button",{type:"button",className,onClick,...options},label);
  const icon = skill => skill?.icon && h("img",{src:skill.icon,alt:"",width:14,height:14});
  function SkillBadge({skill, onPick, onRemove}) {
    const content = h(React.Fragment,null,icon(skill),skill.name);
    return h("span",{className:"rte-skill-badge"},
      onPick ? button(content,onPick,"rte-skill-name",{title:"更换技能"}) : h("span",{className:"rte-skill-name"},content),
      button("×",onRemove,"rte-skill-remove",{"aria-label":onPick?"移除技能":"清除配置"}));
  }

  function SkillPicker({node, skills, onChoose, onClose}) {
    const [selected, setSelected] = React.useState(node.skill);
    const [category, setCategory] = React.useState("全部");
    const [sort,setSort] = React.useState("usage");
    const [query,setQuery] = React.useState("");
    const searchRef = React.useRef(null);
    const availableCategories = new Set(skills.map(skill => skill.category));
    const businessCategories = window.WorkbenchSkills.businessCategories.filter(name => availableCategories.has(name));
    const categories = ["全部", ...new Set([...businessCategories, ...availableCategories])];
    const needle = query.trim().toLocaleLowerCase();
    const matches = skills.filter(skill => (skill.name+skill.description).toLocaleLowerCase().includes(needle));
    const results = matches.filter(skill => category==="全部" || skill.category===category).sort((a,b) =>
      sort==="usage" ? b.usage-a.usage : b.updated.localeCompare(a.updated));
    const current = skills.find(s=>s.id===selected);
    const label = node.name.trim() || "未命名标题";
    return h(Dialog,{variant:"picker",title:"配置技能",onClose,
      sub:h("p",null,"为「"+label+"」选择一项技能，确认后替换原配置。"),
      footer:h(React.Fragment,null,button("取消",onClose),button("确认",()=>onChoose(selected),"lib-btn lib-primary"))},
      h("div",{className:"rte-current"},"当前配置：",current ?
        h(SkillBadge,{skill:current,onRemove:()=>setSelected(null)}) : h("span",null,"未配置")),
      h("h3",null,"技能广场"),
      h("div",{className:"rte-categories",role:"group","aria-label":"技能分类"},categories.map(name=>
        button(name,()=>setCategory(name),"rte-category",{key:name,"aria-pressed":category===name}))),
      h("div",{className:"rte-search-row"},h("label",{className:"rte-search"},
        h("span",{"aria-hidden":true,className:"rte-search-glyph"}),
        h("input",{ref:searchRef,value:query,placeholder:"搜索技能","aria-label":"搜索技能",type:"search",onChange:e=>setQuery(e.target.value)})),
        h("select",{className:"lib-field","aria-label":"技能排序",value:sort,onChange:e=>setSort(e.target.value)},
          h("option",{value:"usage"},"使用最多"),h("option",{value:"updated"},"最近更新"))),
      h("div",{className:"rte-skill-grid",role:"radiogroup","aria-label":"技能广场"},
        results.map((skill,index)=>h("button",{className:"rte-skill-card",type:"button",key:skill.id,role:"radio",
          "aria-label":skill.name,"aria-checked":skill.id===selected,tabIndex:(results.some(s=>s.id===selected)?skill.id===selected:index===0)?0:-1,
          onKeyDown:e=>{
            if (!["ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Home","End"].includes(e.key)) return;
            e.preventDefault();
            const grid=e.currentTarget.parentElement;
            const cols=getComputedStyle(grid).gridTemplateColumns.split(" ").length;
            const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols};
            const next=e.key==="Home"?0:e.key==="End"?results.length-1:
              Math.max(0, Math.min(results.length-1, index+delta[e.key]));
            setSelected(results[next].id);
            e.currentTarget.parentElement.children[next].focus();
          },onClick:()=>setSelected(selected===skill.id?null:skill.id)},
          h("span",{className:"rte-card-heading"},h("i",null,icon(skill)),skill.name,h("i",{className:"rte-radio"})),
          h("span",{className:"rte-tag"},skill.category),h("span",{className:"rte-skill-desc"},skill.description))),
        results.length===0 && h("wb-empty",{pose:needle?"seek":"sift",size:"compact",
          heading:matches.length?"当前分类没有匹配的技能":needle?"没有匹配的技能":"暂无可配置的技能"},
          matches.length>0&&button("查看全部 "+matches.length+" 项",()=>{setCategory("全部");searchRef.current?.focus();},""),
          needle&&button("清除搜索",()=>{setQuery("");searchRef.current?.focus();},""))));
  }

  function OutlineEditor({outline, skills, onChange, onPick, onDelete, errors}) {
    const host=React.useRef(null);
    const pendingFocus=React.useRef(null);
    const dragged=React.useRef(null);
    const [dragOver,setDragOver]=React.useState("");
    React.useLayoutEffect(()=>{
      if (!pendingFocus.current) return;
      const {id,control}=pendingFocus.current;
      pendingFocus.current=null;
      host.current.querySelector('[data-row-id="'+CSS.escape(id)+'"] '+control)?.focus();
    },[outline]);
    function edit(fn) {
      const next=structuredClone(outline);
      fn(next); onChange(next);
    }
    function update(id,patch) {
      edit(next=>Object.assign(nodeList(next).find(n=>n.id===id),patch));
    }
    function add(parent) {
      if (siblings(outline,parent).length>=chapterLimit) return;
      const node={id:crypto.randomUUID(),name:"",skill:null};
      if(!parent) node.children=[];
      pendingFocus.current={id:node.id,control:"input"};
      edit(next=>siblings(next,parent).push(node));
    }
    function move(id,parent,to) {
      const items=siblings(outline,parent);
      const from=items.findIndex(n=>n.id===id);
      if(from<0||to<0||to>=items.length||from===to) return;
      pendingFocus.current={id,control:".rte-grip"};
      edit(next=>{
        const list=siblings(next,parent);
        list.splice(to,0,list.splice(from,1)[0]);
      });
    }
    function row(node,kind,index,parent) {
      const fixed=kind==="title"||kind==="ending";
      const isChapter=kind==="chapter";
      const number=fixed?"":isChapter?numerals[index]+"、":"（"+numerals[index]+"）";
      const label={title:"报告标题",chapter:"一级标题",sub:"二级标题",ending:"结语标题"}[kind];
      const selected=skills.find(s=>s.id===node.skill);
      function moveKey(event) {
        if(!["ArrowUp","ArrowDown"].includes(event.key)) return;
        event.preventDefault();move(node.id,parent,index+(event.key==="ArrowUp"?-1:1));
      }
      function dragStart(event) {
        dragged.current={id:node.id,parent};
        event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",node.id);
      }
      function dragEnd() {dragged.current=null;setDragOver("");}
      function accepts() {return !fixed && dragged.current && dragged.current.parent===parent;}
      return h("div",{className:"rte-node rte-"+kind,key:node.id,"data-row-id":node.id,"data-over":dragOver===node.id,
        onDragOver:e=>{if(accepts()){e.stopPropagation();e.preventDefault();setDragOver(node.id);}},
        onDrop:e=>{if(accepts()){e.stopPropagation();e.preventDefault();move(dragged.current.id,parent,index);dragEnd();}}},
        h("div",{className:"rte-node-line"},
          !fixed && button("⠿",undefined,"rte-grip",{"aria-label":"拖动调整顺序，或用上下方向键移动",title:"拖动调整同级顺序",
            draggable:true,onKeyDown:moveKey,onDragStart:dragStart,onDragEnd:dragEnd}),
          number && h("span",{className:"rte-number"},number),
          h("input",{value:node.name,maxLength:40,"aria-label":label,placeholder:"请输入"+label,
            readOnly:kind==="ending","aria-invalid":errors && !node.name.trim(),onChange:e=>update(node.id,{name:e.target.value})}),
          isChapter && button("＋",()=>add(node.id),"rte-node-action",{"aria-label":"添加二级标题",
            title:node.children.length>=6?childLimitHint:"添加二级标题",disabled:node.children.length>=6}),
          !fixed && button(h("svg",{width:14,height:14,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor","aria-hidden":true},
            h("path",{d:"M3 5h14M7 5V3h6v2M5 5l1 12h8l1-12M8 8v6m4-6v6",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})),
          ()=>onDelete(node,parent),"rte-node-action",{"aria-label":"删除"+(node.name.trim()||label),title:"删除"}),
          kind!=="title" && (selected?h(SkillBadge,{skill:selected,onPick:()=>onPick(node),onRemove:()=>update(node.id,{skill:null})}):
            button("＋ 配置技能",()=>onPick(node),"rte-config",{"aria-label":"配置技能"}))),
        isChapter && node.children.length>0 && h("div",{className:"rte-subs"},node.children.map((sub,i)=>row(sub,"sub",i,node.id))));
    }
    function section(label,body) {
      return h("div",{className:"rte-section"},h("span",{className:"rte-stage-label"},label),h("div",{className:"rte-stage-content"},body));
    }
    return h("div",{className:"rte-outline",ref:host},
      section("标题",row(outline.title,"title")),section("正文",
        h(React.Fragment,null,outline.chapters.map((c,i)=>row(c,"chapter",i,null)),
          button(h(React.Fragment,null,"＋ 添加一级标题",h("small",null,outline.chapters.length===6?"已达上限 6 个":"还可添加 "+(6-outline.chapters.length)+" 个")),
            ()=>add(null),"rte-add-chapter",{disabled:outline.chapters.length>=6}))),
      section("结语",row(outline.ending,"ending")));
  }

  return function TemplateEditor({item,source="panel",skills=[],onSave,onDiscard,onClose,notify}) {
    const review=item.status==="review";
    const canApplyOnSave=review && source!=="library";
    const initial=React.useMemo(()=>({name:item.name,prompt:item.prompt,outline:structuredClone(item.outline)}),[item.id]);
    const [draft,setDraft]=React.useState(initial);
    const [errors,setErrors]=React.useState(false);
    const [problem,setProblem]=React.useState("");
    const [busy,setBusy]=React.useState(false);
    const running=React.useRef(false);
    const [question,setQuestion]=React.useState(null);
    const [config,setConfig]=React.useState(null);
    const promptRef=React.useRef(null);
    const insertedSlot=React.useRef(null);
    const fieldRoot=React.useRef(null);
    const uid=React.useId();
    const {name,prompt,outline}=draft;
    React.useLayoutEffect(()=>{
      if(insertedSlot.current===null) return;
      const start=insertedSlot.current;
      insertedSlot.current=null;
      promptRef.current.focus();
      promptRef.current.setSelectionRange(start,start+3);
    },[prompt]);
    const allNodes=nodeList(outline);
    function field(key,value) {setProblem("");setDraft(prev=>({...prev,[key]:value}));}
    function close() {
      if (running.current) return;
      if (review) {notify?.("解析结果已保留，可稍后在“待你确认”中处理");onClose();return;}
      if (JSON.stringify(initial)!==JSON.stringify(draft)) setQuestion({kind:"leave"});
      else onClose();
    }
    async function run(operation) {
      if(running.current) return;
      running.current=true;setBusy(true);setProblem("");
      try {await operation();}
      catch(error){
        setProblem(error.message);
        if (error.message==="已有同名模板，请修改名称") fieldRoot.current.querySelector(".rte-name input")?.focus();
      }
      finally {running.current=false;setBusy(false);}
    }
    function save(use) {
      const empty=allNodes.find(n=>!n.name.trim());
      if (!name.trim() || !prompt.trim() || empty) {
        setErrors(true);
        const selector=!name.trim()?".rte-name input":!prompt.trim()?"textarea":'[data-row-id="'+CSS.escape(empty.id)+'"] input';
        fieldRoot.current.querySelector(selector)?.focus();
        if(empty){setProblem("还有标题未填写名称");notify?.("还有标题未填写名称");}
        return;
      }
      run(()=>onSave({...draft,name:name.trim(),prompt:prompt.trim()},use));
    }
    function addSlot() {
      const input=promptRef.current;
      const pos=input.selectionStart;
      insertedSlot.current=pos+1;
      field("prompt",prompt.slice(0,pos)+"【待填写】"+prompt.slice(input.selectionEnd));
    }
    function answer() {
      setQuestion(null);
      if(question.kind==="discard") {run(onDiscard);return;}
      if(question.kind==="leave") {onClose();return;}
      const next=structuredClone(outline);
      const list=siblings(next,question.parent);
      const index=list.findIndex(n=>n.id===question.node.id);
      if(index>=0)list.splice(index,1);
      field("outline",next);
    }
    const childCount=allNodes.length-2-outline.chapters.length;
    const decision=question?.kind==="discard"?
      ["放弃本次导入？","解析结果不会保存，该模板将从“我的模板”中移除。","放弃导入"]:
      question?.kind==="leave"?["放弃未保存的修改？","关闭后，本次对名称、提示词、大纲或技能的修改将不会保存。","放弃修改"]:
      question?.node?["删除「"+(question.node.name.trim()||"未命名标题")+"」？",question.node.children?.length?"其下 "+question.node.children.length+" 个二级标题也会一并删除。":"","删除"]:null;
    return h(React.Fragment,null,
      h(Dialog,{variant:"editor",title:review?"确认解析结果":"编辑模板",onClose:close,busy,
        sub:review?h("ol",{className:"rte-steps","aria-label":"模板导入进度"},["上传文件","AI 解析","确认结果"].map((label,i)=>
          h("li",{key:label,"aria-current":i===2?"step":undefined},h("i",null,i===2?"3":"✓"),label))):
          h("p",null,"修改名称、提示词、大纲与技能，保存后立即生效"),
        footer:h(React.Fragment,null,review&&button("放弃导入",()=>setQuestion({kind:"discard"}),"rte-discard",{disabled:busy}),
          button(review?"稍后确认":"取消",close,"lib-btn",{disabled:busy}),
          canApplyOnSave&&button("仅保存",()=>save(false),"lib-btn",{disabled:busy}),
          button(canApplyOnSave?"保存并使用":"保存",()=>save(canApplyOnSave),"lib-btn lib-primary",{disabled:busy}))},
        h("div",{ref:fieldRoot},
          h("label",{htmlFor:uid+"name",className:"rte-field-label"},"模板名称",h("b",null,"*")),
          h("div",{className:"rte-name"},h("input",{id:uid+"name",className:"lib-field",value:name,maxLength:30,
            onChange:e=>field("name",e.target.value),"aria-invalid":(errors && !name.trim()) || problem==="已有同名模板，请修改名称"}),h("span",null,Array.from(name).length+"/30")),
          errors && !name.trim() && h("p",{className:"rte-error"},"请填写模板名称"),
          problem==="已有同名模板，请修改名称" && h("p",{className:"rte-error",role:"alert"},problem),
          h("div",{className:"rte-field-label"},h("label",{htmlFor:uid+"prompt"},"提示词",h("b",null,"*")),
            button("＋ 插入待填项",addSlot,"rte-insert")),
          h("textarea",{id:uid+"prompt",ref:promptRef,className:"lib-field",value:prompt,onChange:e=>field("prompt",e.target.value),"aria-invalid":errors && !prompt.trim()}),
          errors && !prompt.trim() && h("p",{className:"rte-error"},"请填写提示词"),
          h("div",{className:"rte-field-label"},"模板内容",h("b",null,"*"),h("small",null,"一级标题、二级标题、结语各可配置 1 个技能")),
          h("div",{className:"rte-stats"},h("span",null,outline.chapters.length+" 个一级标题｜"+childCount+" 个二级标题｜已配置 "+skillNodes(outline).filter(n=>n.skill).length+" 个技能"),
            h("span",null,"⠿ 拖动调整同级顺序")),
          h(OutlineEditor,{outline,skills,errors,onChange:o=>field("outline",o),onPick:setConfig,onDelete:(node,parent)=>setQuestion({kind:"delete",node,parent})}),
          problem && problem!=="已有同名模板，请修改名称" && h("p",{className:"rte-error",role:"alert"},problem))),
      config&&h(SkillPicker,{node:config,skills,onClose:()=>setConfig(null),onChoose:skill=>{
        const next=structuredClone(outline);nodeList(next).find(n=>n.id===config.id).skill=skill;
        field("outline",next);setConfig(null);
      }}),
      question&&h(Dialog,{variant:"decision",title:decision[0],onClose:()=>setQuestion(null),
        footer:h(React.Fragment,null,button("取消",()=>setQuestion(null)),button(decision[2],answer,"lib-btn rte-danger"))},
        decision[1] && h("p",null,decision[1])));
  };
}
