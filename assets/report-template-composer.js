import {findTemplateSlots} from "./report-template-state.js?v=68da91ca8934";

const choices = [
  [/地域|区域|城市|市或区|地区或单位|地区或行业|国家或区域/, ["深圳市", "粤港澳大湾区", "长三角地区"]],
  [/^行业$|主导产业|技术领域|跟踪领域/, ["低空经济", "人工智能", "新能源汽车"]],
  [/报告主题|综述主题|调研主题|事件或议题|课题名称/, ["深圳低空经济产业发展研判", "低空基础设施建设布局", "无人机物流应用场景"]],
  [/核心议题|重点维度|重点指标|评估维度|议题范围/, ["产业链关键短板", "区域竞争格局", "政策支持力度"]],
  [/时间范围|规划期限|本期起止日期/, ["近三年", "2021—2025 年", "“十五五”期间"]],
  [/数据截止时间/, ["2026 年 11 月", "2026 年 9 月", "2025 年底"]],
  [/季度/, ["2026 年第四季度", "2026 年第三季度"]],
  [/评估年度|立项时间/, ["2026 年", "2025 年"]],
  [/面向的读者/, ["市级领导", "产业主管部门", "企业决策层"]],
  [/规划主体|对标主体|评估对象|单位或团队/, ["深圳市", "南山区", "市发展改革委"]],
  [/目标定位/, ["全国低空经济示范城市", "粤港澳大湾区低空枢纽"]],
  [/人才类别/, ["科技领军人才", "青年科技人才", "高技能人才"]]
];

function suggestionsFor(label, project) {
  const rule = choices.find(([pattern]) => pattern.test(label));
  if (!rule) return [];
  const values = rule[1];
  const match = values.find(value => project?.includes(value));
  return match ? [match, ...values.filter(value => value !== match)] : values;
}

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

  function TemplateEntry({prompt, setPrompt, template, skills = [], references,
    placeholder, onSend, onOpenTemplates, onShowTemplates, onCancel, warned = false, project = "", flightFrom}) {
    const textarea = React.useRef(null);
    const editor = React.useRef(null);
    const mirror = React.useRef(null);
    const suggestionBar = React.useRef(null);
    const nextCaret = React.useRef(null);
    const replacedSelection = React.useRef(null);
    const currentTemplate = template?.id;
    const slots = React.useMemo(() => template ? findTemplateSlots(prompt) : [], [currentTemplate, prompt]);
    const [selectedStart,setSelectedStart] = React.useState(null);
    function clearSelectionOnExit(event) {
      if (event.relatedTarget !== textarea.current && !suggestionBar.current?.contains(event.relatedTarget)) {
        setSelectedStart(null);
      }
    }
    const selected = slots.find(slot => slot.start === selectedStart);
    const values = selected ? suggestionsFor(selected.label, project) : [];
    const tagRail = (template || skills.length > 0) && el(ComposerScrollRail,{
      railClass:"composer-tag-rail",trackClass:"composer-skill-tags",arrowLabel:"标签",
      label:template ? "已选模板和技能" : "已选技能",
      contentKey:JSON.stringify([currentTemplate,...skills.map(skill => skill.key)])
    },template && el(TemplateToken,{key:"selected-template",template,onShowTemplates,onCancel}),...skills);

    function refreshSelection() {
      const input = textarea.current;
      const slot = slots.find(item => item.start === input.selectionStart && item.end === input.selectionEnd);
      setSelectedStart(slot?.start ?? null);
    }

    function select(slot) {
      if (!slot || !textarea.current) return;
      textarea.current.focus({preventScroll:true});
      textarea.current.setSelectionRange(slot.start,slot.end);
      setSelectedStart(slot.start);
    }

    React.useLayoutEffect(() => {
      if (!currentTemplate) return;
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
    }, [currentTemplate]);

    function synchronizeScroll() {
      if (!mirror.current || !textarea.current) return;
      mirror.current.scrollTop = textarea.current.scrollTop;
    }

    React.useLayoutEffect(() => {
      if (!currentTemplate || !editor.current) return;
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
        mirror.current.style.width = input.clientWidth+"px";
        synchronizeScroll();
      }
      layout();
      const observer = new ResizeObserver(layout);
      observer.observe(box);
      return () => observer.disconnect();
    }, [currentTemplate,prompt]);

    React.useLayoutEffect(() => {
      if (!currentTemplate) {
        setSelectedStart(null);
        return;
      }
      select(slots[0]);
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

    React.useLayoutEffect(() => {
      const caret = nextCaret.current;
      if (caret === null) return;
      nextCaret.current = null;
      const next = slots.find(slot => slot.start >= caret) || slots[0];
      if (next) select(next);
      else {
        textarea.current.focus({preventScroll:true});
        textarea.current.setSelectionRange(caret,caret);
        setSelectedStart(null);
      }
    }, [prompt]);

    function keyDown(event) {
      if (event.nativeEvent.isComposing || event.keyCode === 229) return;
      const input = event.currentTarget;
      if (event.key === "/" && !prompt && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        onOpenTemplates();
      } else if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        onSend();
      } else if (slots.length && event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        const next = event.shiftKey ? slots.findLast(slot => slot.end <= input.selectionStart) || slots.at(-1)
          : slots.find(slot => slot.start >= input.selectionEnd) || slots[0];
        select(next);
      } else if (values.length && event.key === "ArrowDown" && !event.shiftKey) {
        event.preventDefault();
        suggestionBar.current?.querySelector("button")?.focus();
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
      setSelectedStart(null);
      setPrompt(value,previous?.prompt === prompt ? previous.range : undefined);
    }

    function chooseValue(value) {
      if (!selected || !value) return;
      nextCaret.current = selected.start + value.length;
      setPrompt(prompt.slice(0,selected.start) + value + prompt.slice(selected.end),[selected.start,selected.end]);
    }

    const input = el("textarea",{ref:textarea,"data-node-id":"7:62","aria-label":"报告需求",value:prompt,
      "aria-keyshortcuts":slots.length ? "Tab Shift+Tab" : undefined,
      className:"prompt-input font-normal leading-[22px] text-[#1d2129] text-[14px]",rows:3,placeholder,
      onChange:change,onKeyDown:keyDown,onScroll:synchronizeScroll,onSelect:refreshSelection,onFocus:refreshSelection,onBlur:clearSelectionOnExit,
      onClick:event => {
        const {selectionStart,selectionEnd} = event.currentTarget;
        if (selectionStart === selectionEnd) select(slots.find(slot => slot.start <= selectionStart && selectionStart < slot.end));
      }
    });

    if (!template) return el(React.Fragment,null,references,
      el("div",{className:"composer-entry-line","data-node-id":"7:63"},tagRail,input));

    const pieces = [];
    let cursor = 0;
    for (const slot of slots) {
      pieces.push(prompt.slice(cursor,slot.start));
      pieces.push(el("mark",{key:slot.start},slot.text));
      cursor = slot.end;
    }
    pieces.push(prompt.slice(cursor)+"\n");
    return el(React.Fragment,null,references,
      el("div",{className:"composer-entry-line report-template-entry","data-node-id":"7:63",ref:editor},
        tagRail,
        el("div",{className:"report-template-writing-surface"},
          el("div",{className:"report-template-mirror","aria-hidden":true,ref:mirror,key:currentTemplate},pieces),input)),
      slots.length > 0 && el("div",{className:"report-template-slot-hint",ref:suggestionBar,onBlur:clearSelectionOnExit,"data-warned":warned},
        warned ? el("span",{role:"status"},"还有 "+slots.length+" 处待填写，再次点击发送将按当前内容提交")
          : selected && values.length ? el(React.Fragment,null,
              el("strong",null,selected.text),el("span",null,"可选："),
              ...values.map(value => el("button",{type:"button",key:value,onMouseDown:e=>e.preventDefault(),onClick:()=>chooseValue(value)},value)))
            : el("span",null,"还有 "+slots.length+" 处待填写")));
  }

  return {TemplateSwitch,TemplateEntry};
}
