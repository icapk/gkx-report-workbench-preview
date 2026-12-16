import {expertById, STEPS} from "./expert-catalog.js?v=7f3b916e3663";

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

  function Workflow({expert}) {
    const [expanded, setExpanded] = React.useState(false);
    const panelId = React.useId();
    return h.jsxs("section", {children:[
      h.jsxs("div", {className:"expert-workflow-heading",children:[
        h.jsx("h3",{children:"工作方式"}),
        h.jsxs("button", {type:"button",className:"expert-outline-toggle","aria-expanded":expanded,"aria-controls":panelId,
          onClick:() => setExpanded(!expanded), children:[
            (expanded ? "收起" : "查看")+"默认大纲 · 共 "+expert.outline.length+" 章",
            icon("M4 6 8 10 12 6")
          ]})
      ]}),
      h.jsx("ol",{className:"expert-steps",children:STEPS.map((text, index) =>
        h.jsxs("li",{children:[h.jsx("span",{children:index+1}),text]},text))}),
      h.jsxs("div",{id:panelId,className:"expert-outline",hidden:!expanded,children:[
        h.jsx("ol",{children:expert.outline.map((title, i) => h.jsxs("li", {children:[
          h.jsx("span",{children:"第"+"一二三四五六七八九十"[i]+"章"}), title
        ]},title))}),
        h.jsx("p",{children:"会按你的需求和可用数据调整，生成后可以修改。"})
      ]})
    ]});
  }

  return function ExpertDetails({id, onClose, onSummon}) {
    const expert = expertById(id);
    const ref = React.useRef(null);
    const backdrop = React.useRef(false);
    const titleId = React.useId();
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

    return h.jsxs("dialog", {ref, className:"expert-details","aria-labelledby":titleId,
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
          h.jsx(Workflow,{expert},id),
          h.jsxs("section",{children:[
            h.jsxs("h3",{children:["包含技能", h.jsx("small",{children:expert.skills.length+" 个"})]}),
            h.jsx("div",{className:"expert-skills",children:expert.skills.map(name =>
              h.jsx("span",{children:name},name))})
          ]}),
          h.jsxs("section",{children:[
            h.jsx("h3",{children:"工作边界"}),
            h.jsx("ul",{className:"expert-boundaries",children:expert.red_lines.map(text =>
              h.jsxs("li",{children:[icon("M2 8a6 6 0 1 1 12 0 6 6 0 1 1-12 0M5.5 8h5"),text]},text))})
          ]})
        ]}),
        h.jsx("footer",{children:h.jsx("button",{type:"button",onClick:() => onSummon(id),children:"召唤"})})
      ]
    });
  };
}
