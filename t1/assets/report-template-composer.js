export function createTemplateComposer(React, ComposerScrollRail) {
  const el = React.createElement;

  function TemplateSwitch({enabled, onToggle}) {
    return el("button", {type:"button", className:"report-template-switch", role:"switch",
      "aria-checked":enabled, onClick:() => onToggle(!enabled)},
    "运用模板", el("span", {className:"report-template-track","aria-hidden":true}));
  }

  function TemplateToken({template,onShowTemplates,onCancel}) {
    return el("span", {className:"report-template-token"},
      el("button", {type:"button",className:"report-template-token-name",onClick:onShowTemplates},
        el("svg", {width:16,height:16,viewBox:"0 0 16 16","aria-hidden":true},
          el("path", {d:"M3 1.5h6.5L13 5v9.5H3z",fill:"#676AD8"}),
          el("path", {d:"M9.5 1.5V5H13z",fill:"#C8CCFE"}),
          el("path", {d:"M5.5 8h5m-5 2.5h3.5",stroke:"white",strokeWidth:1.1,strokeLinecap:"round"})),
        el("span",null,template.name)),
      el("button",{type:"button",className:"report-template-token-remove",
        "aria-label":"取消使用「"+template.name+"」",onClick:onCancel},"×"));
  }

  const slotOptions = {
    研究范围:["全国","全球","粤港澳大湾区","长三角","京津冀"],
    时间范围:["近一年","近三年","近五年","近十年"],
    预测周期:["未来一年","未来三年","未来五年"],
    政策层级:["国家级","省级","市级","区县级"],
    风险类型:["市场、技术和合规","市场","技术","合规","供应链","财务"],
    停供时长:["一个月","三个月","六个月","一年"],
    对比维度:["核心产品、定价与客户群体","产品与服务","市场份额","技术能力","渠道与客户"]
  };

  function parseSlots(prompt, example) {
    const start=example ? prompt.lastIndexOf(example) : -1;
    if(start<0) return null;
    const parts=[], slots=/\[([^\[\]\n]+)\]/g;
    let pos=0;
    for(const match of example.matchAll(slots)){
      const name=match[1],offset=start+match.index;
      parts.push({text:prompt.slice(pos,offset)},{name,value:"",options:slotOptions[name]});
      pos=offset+match[0].length;
    }
    if(!parts.length) return null;
    parts.push({text:prompt.slice(pos)});
    return {parts,example,prompt};
  }
  function readExpertText(root) {
    function read(node) {
      if(node.nodeType===3) return node.data;
      if(node.dataset?.slot) {
        const field=node.querySelector("input,select");
        return field?.value.trim() ? field.value : "["+node.dataset.slot+"]";
      }
      if(node.tagName==="BR") return "\n";
      return Array.from(node.childNodes, read).join("");
    }
    return read(root);
  }

  function ExpertSlots({model,onUpdate,onSend}){
    const host=React.useRef(null);
    const rendered=React.useRef(null);
    // Let the browser own the editable nodes so IME input and selections survive rerenders.
    React.useLayoutEffect(()=>{
      if(rendered.current?.prompt===model.prompt) return;
      const box=host.current;
      const fragment=document.createDocumentFragment();
      for(const part of model.parts){
        if(!part.name){fragment.append(part.text);continue;}
        const token=document.createElement("span");
        token.dataset.slot=part.name;
        token.contentEditable="false";
        const field=document.createElement(part.options?"select":"input");
        field.className="expert-slot";
        field.setAttribute("aria-label",part.name);
        if(part.options){
          field.add(new Option(part.name,""));
          for(const value of part.options) field.add(new Option(value,value));
        }else{
          field.placeholder=part.name;
          field.autocomplete="off";
          field.style.width=Math.max(3,part.name.length+1.5)+"em";
        }
        token.append(field);
        fragment.append(token);
      }
      box.replaceChildren(fragment);
      rendered.current=model;
    },[model]);

    function sync(event){
      const field=event.target;
      if(field.tagName==="INPUT"){
        field.style.width=Math.min(22,Math.max(3,Array.from(field.value||field.placeholder).length+1.5))+"em";
      }
      const prompt=readExpertText(host.current);
      if(prompt===rendered.current.prompt)return;
      const next={...model,prompt};
      rendered.current=next;
      onUpdate(next);
    }
    return el("div",{ref:host,className:"expert-slots",role:"textbox","aria-label":"报告需求",
      "aria-multiline":true,"data-node-id":"7:62",contentEditable:"plaintext-only",tabIndex:0,
      onInput:sync,onChange:sync,
      onBlur:e=>{if(e.target.tagName==="INPUT"&&!e.target.value.trim()){e.target.value="";sync(e);}},
      onKeyDown:e=>{
        if(e.nativeEvent.isComposing || e.keyCode===229)return;
        if(e.key==="Enter" && (e.ctrlKey||e.metaKey)){e.preventDefault();onSend();}
      }});
  }

  function TemplateEntry({expertExample,prompt, setPrompt, template, skills = [], references,
    placeholder, onSend, onOpenTemplates, onShowTemplates, onCancel, flightFrom}) {
    const textarea = React.useRef(null);
    const editor = React.useRef(null);
    const replacedSelection = React.useRef(null);
    const currentTemplate = template?.id;
    const [draft,setDraft]=React.useState(null);
    const model=draft && draft.example===expertExample && draft.prompt===prompt
      ? draft : parseSlots(prompt,expertExample);
    const showSlots=!!model;
    React.useLayoutEffect(()=>{setDraft(null);},[expertExample]);
    function updateSlot(next){setDraft(next);setPrompt(next.prompt);}
    const tagRail = (template || skills.length > 0) && el(ComposerScrollRail,{
      railClass:"composer-tag-rail",trackClass:"composer-skill-tags",arrowLabel:"标签",
      label:template ? "已选模板和技能" : "已选技能",
      contentKey:JSON.stringify([currentTemplate,...skills.map(skill => skill.key)])
    },template && el(TemplateToken,{key:"selected-template",template,onShowTemplates,onCancel}),...skills);

    React.useLayoutEffect(() => {
      if (!currentTemplate || showSlots) return;
      // Capture the old range before typing, pasting or cutting changes the textarea.
      const input = textarea.current;
      function beforeInput() {
        replacedSelection.current = input.selectionStart < input.selectionEnd
          ? {prompt:input.value, range:[input.selectionStart, input.selectionEnd]} : null;
      }
      input.addEventListener("beforeinput",beforeInput);
      return () => {
        input.removeEventListener("beforeinput",beforeInput);
        replacedSelection.current = null;
      };
    }, [currentTemplate,showSlots]);

    React.useLayoutEffect(() => {
      if (!currentTemplate || showSlots || !editor.current) return;
      const box = editor.current;
      const input = textarea.current;
      let measuredWidth = 0;
      function layout() {
        const width = box.clientWidth;
        if (!width || width === measuredWidth) return;
        measuredWidth = width;
        const scrollTop = input.scrollTop;
        input.style.height = "0px";
        input.style.height = Math.min(220,Math.max(68,input.scrollHeight))+"px";
        input.scrollTop = scrollTop;
      }
      layout();
      const observer = new ResizeObserver(layout);
      observer.observe(box);
      return () => observer.disconnect();
    }, [currentTemplate,prompt,showSlots]);

    React.useLayoutEffect(() => {
      if (!currentTemplate) return;
      const token = editor.current?.querySelector(".report-template-token");
      if (!flightFrom || !token || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const target = token.getBoundingClientRect();
      const icon = token.querySelector("svg").cloneNode(true);
      icon.classList.add("report-template-flying-icon");
      Object.assign(icon.style,{left:target.left+4+"px",top:target.top+5+"px"});
      document.body.append(icon);
      const animation = icon.animate([
        {transform:"translate("+(flightFrom.left-target.left)+"px,"+(flightFrom.top-target.top)+"px) scale(1.4)",opacity:0.8},
        {transform:"translate(0,0) scale(1)",opacity:1}
      ],{duration:560,easing:"cubic-bezier(.16,1,.3,1)"});
      animation.onfinish = () => icon.remove();
      return () => {animation.cancel(); icon.remove();};
    }, [currentTemplate]);

    function keyDown(event) {
      if (event.nativeEvent.isComposing || event.keyCode === 229) return;
      if (event.key === "/" && !prompt && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        onOpenTemplates();
      } else if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        onSend();
      }
    }

    function change(event) {
      const value = event.currentTarget.value;
      const previous = replacedSelection.current;
      replacedSelection.current = null;
      if (!prompt && value === "/" && !event.nativeEvent.isComposing && event.nativeEvent.inputType === "insertText") {
        onOpenTemplates();
        return;
      }
      setPrompt(value,previous?.prompt === prompt ? previous.range : undefined);
    }

    const input = showSlots ? el(ExpertSlots,{key:expertExample,model,onUpdate:updateSlot,onSend}) : el("textarea",{ref:textarea,"data-node-id":"7:62","aria-label":"报告需求",value:prompt,
      className:"prompt-input font-normal leading-[22px] text-[#1d2129] text-[14px]",rows:3,placeholder,
      onChange:change,onKeyDown:keyDown
    });

    if (!template) return el(React.Fragment,null,references,
      el("div",{className:"composer-entry-line","data-node-id":"7:63"},tagRail,input));

    return el(React.Fragment,null,references,
      el("div",{className:"composer-entry-line report-template-entry","data-node-id":"7:63",ref:editor},
        tagRail,
        el("div",{className:"report-template-writing-surface"},input)));
  }

  return {TemplateSwitch,TemplateEntry};
}
