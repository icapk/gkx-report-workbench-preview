import {expertById, STEPS} from "./expert-catalog.js?v=e2da177212ce";

function outside(event) {
  if (event.target !== event.currentTarget) return false;
  const box = event.currentTarget.getBoundingClientRect();
  return event.clientX < box.left || event.clientX > box.right ||
    event.clientY < box.top || event.clientY > box.bottom;
}

export function createExpertDetails(React, h, ExpertAvatar) {
  function icon(path, size = 14) {
    return h.jsx("svg", {width:size, height:size, viewBox:"0 0 16 16", fill:"none", stroke:"currentColor",
      strokeWidth:1.5, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true,
      children:h.jsx("path", {d:path})});
  }

  function exampleParts(text) {
    return text.split(/\[([^\]]+)\]/g).map((part, i) => i % 2 ?
      h.jsx("span", {className:"expert-example-slot",children:part},i) : part);
  }

  function SkillBolt() {
    return h.jsx("svg", {width:16, height:16, viewBox:"0 0 24 24", stroke:"currentColor",
      strokeWidth:1.7, strokeLinejoin:"round", fill:"none", "aria-hidden":true,
      children:h.jsx("path", {d:"M13.5 2.5a.7.7 0 0 0-1.2-.5L3.7 12.4a1 1 0 0 0 .8 1.6h6v7.5a.7.7 0 0 0 1.2.5l8.6-10.4a1 1 0 0 0-.8-1.6h-6Z"})});
  }

  function Workflow({expert, expanded, panelId, trigger, onToggle}) {
    return h.jsxs("section", {children:[
      h.jsxs("div", {className:"expert-workflow-heading",children:[
        h.jsx("h3",{children:"工作方式"}),
        h.jsxs("button", {type:"button",className:"expert-outline-toggle","aria-expanded":expanded,"aria-controls":expanded ? panelId : undefined,
          ref:trigger, onClick:onToggle, children:[
            (expanded ? "收起" : "查看")+"默认大纲 · 共 "+expert.outline.length+" 章",
            icon("M4 6 8 10 12 6")
          ]})
      ]}),
      h.jsx("ol",{className:"expert-steps",children:STEPS.map((text, index) =>
        h.jsxs("li",{children:[h.jsx("span",{children:index+1}),text]},text))})
    ]});
  }

  function ExpertOutline({expert, panelId, onCollapse, closeButton}) {
    return h.jsxs("aside", {id:panelId, className:"expert-outline", "aria-label":"报告大纲", children:[
      h.jsxs("div",{className:"expert-outline-heading", children:[
        h.jsx("h3",{children:"报告大纲"}),
        h.jsx("button",{type:"button",ref:closeButton,onClick:onCollapse,children:"收起大纲"})
      ]}),
      h.jsx("div",{className:"expert-chapters",tabIndex:0,role:"region","aria-label":"大纲章节",
        children:expert.outline.map((title,i) =>
          h.jsxs("details",{open:true,children:[
            h.jsxs("summary",{children:[
              icon("M5 4 9 8 5 12"),
              h.jsx("span",{children:"第"+"一二三四五六七八九十"[i]+"章"}),
              title
            ]}),
            h.jsx("ol",{children:expert.sections[i].map((text,j) =>
              h.jsxs("li",{children:[
                h.jsx("span",{children:(i+1)+"."+(j+1)}),text
              ]},text))})
          ]},title))})
    ]});
  }

  return function ExpertDetails({id, onClose, onSummon}) {
    const expert = expertById(id);
    const ref = React.useRef(null);
    const backdrop = React.useRef(false);
    const titleId = React.useId();
    const panelId = React.useId();
    const trigger = React.useRef(null);
    const closeButton = React.useRef(null);
    const [expanded, setExpanded] = React.useState(false);
    function toggleOutline() {
      setExpanded(open => !open);
      requestAnimationFrame(() => {
        (expanded ? trigger : closeButton).current?.focus({preventScroll:true});
      });
    }
    React.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;
      const opener = document.activeElement;
      el.showModal();
      return () => {
        if (el.open) el.close();
        if (opener?.isConnected) opener.focus({preventScroll:true});
      };
    },[id]);
    if (!expert) return null;

    return h.jsxs("dialog", {ref, className:"expert-details","data-expanded":expanded,"aria-labelledby":titleId,
      onCancel:event => { event.preventDefault(); onClose(); },
      onKeyDown:event => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      },
      onPointerDown:event => { backdrop.current = outside(event); },
      onClick:event => {
        if (backdrop.current && outside(event)) onClose();
        backdrop.current = false;
      },
      children:[
        h.jsxs("div",{className:"expert-main",children:[
          h.jsxs("header", {children:[
            h.jsxs("div", {className:"expert-profile",children:[
              h.jsx(ExpertAvatar, {expert,size:48}),
              h.jsxs("div",{children:[
                h.jsx("h2",{id:titleId,children:expert.name}),
                h.jsx("p",{children:"最近更新 "+expert.updated})
              ]}),
              h.jsx("button",{type:"button",className:"expert-close","aria-label":"关闭",onClick:onClose,
                children:icon("M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5",16)})
            ]}),
            h.jsx("p",{className:"expert-summary",children:expert.intro}),
            h.jsxs("div",{className:"expert-scenes",style:{"--expert-accent":expert.accent},children:[
              "适用场景",expert.scenes.map(([name, description]) => h.jsxs("span", {title:description,children:[
                icon("M3 14V2M3 3h10l-2 3 2 3H3",13),name
              ]},name))
            ]})
          ]}),
          h.jsxs("div", {className:"expert-detail-body",children:[
            h.jsxs("section", {children:[
              h.jsx("h3",{children:"专家帮你做"}),
              expert.examples.map((text, index) => h.jsxs("button",{type:"button",className:"expert-example",
                onClick:() => onSummon(id,index), children:[
                  h.jsx("span",{children:exampleParts(text)}),
                  h.jsx("span",{className:"expert-example-action",children:"召唤并填入 →"})
                ]},text))
            ]}),
            h.jsx(Workflow,{expert,expanded,panelId,trigger,onToggle:toggleOutline},id),
            h.jsxs("section",{children:[
              h.jsxs("h3",{children:["包含技能", h.jsxs("small",{children:[h.jsx(SkillBolt,{}),expert.skills.length+"个技能"]})]}),
              h.jsx("div",{className:"expert-skills",children:expert.skills.map(name =>
                h.jsxs("span",{children:[h.jsx(SkillBolt,{}),name]},name))})
            ]})
          ]})
        ]}),
        h.jsx("footer",{children:h.jsx("button",{type:"button",onClick:() => onSummon(id),children:"召唤"})}),
        expanded && h.jsx(ExpertOutline,{expert,panelId,onCollapse:toggleOutline,closeButton})
      ]
    });
  };
}
