import {createExpertEditor} from "./expert-editor.js?v=5167b3f17188";

export function createTemplateComposer(React, ComposerScrollRail, LibrarySelect) {
  const ExpertEditor = createExpertEditor(React, LibrarySelect);
  const el = React.createElement;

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

  function TemplateEntry({expertModel, prompt, setPrompt, template, skills = [], references,
    placeholder, onSend, onOpenTemplates, onShowTemplates, onCancel, flightFrom}) {
    const textarea = React.useRef(null);
    const editor = React.useRef(null);
    const replacedSelection = React.useRef(null);
    const currentTemplate = template?.id;
    const tagRail = (template || skills.length > 0) && el(ComposerScrollRail,{
      railClass:"composer-tag-rail",trackClass:"composer-skill-tags",arrowLabel:"标签",
      label:template ? "已选模板和技能" : "已选技能",
      contentKey:JSON.stringify([currentTemplate,...skills.map(skill => skill.key)])
    },template && el(TemplateToken,{key:"selected-template",template,onShowTemplates,onCancel}),...skills);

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
      }
      layout();
      const observer = new ResizeObserver(layout);
      observer.observe(box);
      return () => observer.disconnect();
    }, [currentTemplate,prompt]);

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

    function rememberCaret(event) {
      if (!currentTemplate && expertModel) {
        expertModel.caret.current = {block:0,part:0,offset:event.currentTarget.selectionEnd};
      }
    }

    const rich = !!expertModel?.draft.blocks.length;
    function writingArea(content) {
      return rich ? el(ExpertEditor,{model:expertModel,onSend},content) : content;
    }
    const input = el("textarea",{ref:textarea,"data-node-id":"7:62","aria-label":"报告需求",value:prompt,
      className:"prompt-input font-normal leading-[22px] text-[#1d2129] text-[14px]",rows:3,placeholder,
      onChange:change,onKeyDown:keyDown,onSelect:rememberCaret,onFocus:rememberCaret,onClick:rememberCaret,onKeyUp:rememberCaret
    });

    if (!template) return el(React.Fragment,null,references,
      el("div",{className:"composer-entry-line"+(rich?" expert-entry":""),"data-node-id":"7:63"},tagRail,writingArea(!rich || prompt ? input : null)));

    return el(React.Fragment,null,references,
      el("div",{className:"composer-entry-line report-template-entry"+(rich?" expert-entry":""),"data-node-id":"7:63",ref:editor},
        tagRail,
        writingArea(el("div",{className:"report-template-writing-surface"},input))));
  }

  return {TemplateEntry};
}
