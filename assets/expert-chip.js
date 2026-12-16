export function createExpertChip(h, ExpertAvatar) {
  return function ExpertChip({expert, onDetails, onRemove}) {
    if (!expert) return null;
    return h.jsxs("span", {className:"expert-chip",
      style:{"--expert-accent":expert.accent,"--expert-tint":expert.tint},
      children:[
        h.jsxs("button", {type:"button", className:"expert-chip-name", "aria-haspopup":"dialog",
          onClick:() => onDetails(expert.id), children:[
            h.jsx(ExpertAvatar,{expert,size:20,background:expert.accent}),
            h.jsx("span",{children:expert.name})
          ]}),
        h.jsx("button", {type:"button", className:"expert-chip-remove",
          "aria-label":"移除"+expert.name, onClick:() => onRemove(),
          children:h.jsx("svg", {width:13,height:13,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",
            strokeWidth:1.5,strokeLinecap:"round","aria-hidden":true,
            children:h.jsx("path",{d:"M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"})})
        })
      ]});
  };
}
