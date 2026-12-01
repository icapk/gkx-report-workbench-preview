const sections = [
  {id:"upload", name:"上传文件", icon:"upload"},
  {id:"domains", name:"专注领域", icon:"target"}
];
const sources = [
  {id:"local", name:"本地上传", icon:"local"},
  {id:"official", name:"官方知识库", icon:"book"},
  {id:"personal", name:"个人知识库", icon:"personal"}
];

export function createComposerAddMenu(React, {Root,Trigger,Content,Item,Separator,Sub,SubTrigger,SubContent,Portal}) {
  const {createElement:h,useState,useEffect,useLayoutEffect,useRef,useId}=React;
  const paths={
    plus:"M12 5v14M5 12h14", close:"m6 6 12 12M18 6 6 18", next:"m9 5 7 7-7 7",
    back:"m15 5-7 7 7 7", down:"m5 9 7 7 7-7", check:"m5 12 4.4 4.4L19 7",
    upload:"M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9Zm0 0v6h6m-7 9v-6m-3 3 3-3 3 3",
    local:"M3 4h18v13H3Zm5 16h8m-4-3v3",
    book:"M3 4h5v15H3zm7 0h4v15h-4zm6 2 3-1 3 13-3 1Z",
    personal:"M4 3h14a2 2 0 0 1 2 2v15H6a2 2 0 0 1-2-2Zm0 15a2 2 0 0 1 2-2h14M8 7h7m-7 4h5",
    target:"M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"
  };
  function glyph(name) {
    return h("svg",{viewBox:"0 0 24 24",width:16,height:16,fill:"none",stroke:"currentColor",strokeWidth:1.7,
      strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:paths[name]}));
  }

  return function ComposerAddMenu({choices,selected,onDomainChange,onUploadSource,renderDomainIcon,triggerRef}) {
    const [open,setOpen]=useState(false),[pane,setPane]=useState(null);
    const [compact,setCompact]=useState(()=>window.matchMedia("(max-width: 560px)").matches);
    const [query,setQuery]=useState(""),[collapsed,setCollapsed]=useState([]),[searchCollapsed,setSearchCollapsed]=useState([]);
    const rootPanel=useRef(null),searchRef=useRef(null),options=useRef(null),returnTo=useRef(null),skipRestore=useRef(false);
    const groupId=useId();
    useEffect(()=>{
      const media=window.matchMedia("(max-width: 560px)");
      const resize=()=>{setCompact(media.matches);setPane(null);};
      media.addEventListener("change",resize);
      return ()=>media.removeEventListener("change",resize);
    },[]);
    useLayoutEffect(()=>{
      if(!open || !compact)return;
      if(pane) rootPanel.current?.querySelector("[data-composer-back]")?.focus({preventScroll:true});
      else if(returnTo.current) {
        rootPanel.current?.querySelector('[data-composer-section="'+returnTo.current+'"]')?.focus({preventScroll:true});
        returnTo.current=null;
      }
    },[open,pane,compact]);
    function changeQuery(text) {
      setQuery(text);setSearchCollapsed([]);
      if(options.current)options.current.scrollTop=0;
    }
    function changeOpen(next) {
      setOpen(next);
      if(next)skipRestore.current=false;
      else {setPane(null);changeQuery("");returnTo.current=null;}
    }
    function goBack() {
      returnTo.current=pane;
      setPane(null);changeQuery("");
    }
    function sourceRows() {
      return sources.map(source=>h(Item,{key:source.id,className:"composer-add-row",textValue:source.name,onSelect:()=>{
        skipRestore.current=source.id!=="local";
        onUploadSource(source.id);
      }},glyph(source.icon),source.name));
    }
    function selectDomain(choice) {
      const active=selected===choice.name;
      return h(Item,{key:choice.id,role:"menuitemradio","aria-checked":active,"aria-label":choice.name,
        "aria-description":choice.parent?"上级领域："+choice.parent:undefined,textValue:choice.name,
        className:"skill-picker-row composer-domain-choice","data-domain-level":choice.parent?2:1,
        onSelect:()=>onDomainChange(choice.name,true)},
        h("span",{className:"skill-icon-background","data-domain-icon":choice.iconKey},renderDomainIcon(choice.iconKey)),
        h("span",{className:"skill-picker-name"},choice.name),
        active && glyph("check"));
    }
    function domainRows() {
      const term=query.trim().toLocaleLowerCase();
      const matches=name=>name.toLocaleLowerCase().includes(term);
      const rows=[];
      for(const choice of choices.filter(item=>!item.parent)) {
        const children=choices.filter(item=>item.parent===choice.name);
        const visible=children.filter(item=>matches(choice.name)||matches(item.name));
        if(!matches(choice.name) && !visible.length)continue;
        if(!children.length){rows.push(selectDomain(choice));continue;}
        const closed=(term?searchCollapsed:collapsed).includes(choice.id),contentId=groupId+"-"+choice.id;
        const action=(closed?"展开":"收起")+choice.name+"子领域";
        function setClosed(next) {
          const update=term?setSearchCollapsed:setCollapsed;
          update(current=>next?[...current.filter(id=>id!==choice.id),choice.id]:current.filter(id=>id!==choice.id));
        }
        rows.push(h(React.Fragment,{key:choice.id},
          h("div",{className:"skill-domain-heading",onKeyDown:event=>{
            if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight")return;
            event.preventDefault();event.stopPropagation();setClosed(event.key==="ArrowLeft");
          }},selectDomain(choice),
            h(Item,{className:"skill-domain-disclosure","data-domain-disclosure":"","aria-label":action,
              "aria-expanded":!closed,"aria-controls":contentId,title:action,textValue:action,
              onSelect:event=>{event.preventDefault();setClosed(!closed);}},glyph(closed?"next":"down"))),
          h("div",{id:contentId,role:"group","aria-label":choice.name+"子领域",hidden:closed},!closed&&visible.map(selectDomain))));
      }
      function searchKeys(event) {
        if(event.key==="Tab" || event.key==="Escape")return;
        event.stopPropagation();
        if(event.nativeEvent.isComposing || !["ArrowDown","ArrowUp","Enter"].includes(event.key))return;
        event.preventDefault();
        const entries=options.current.querySelectorAll('[role="menuitemradio"]');
        (event.key==="ArrowUp"?entries[entries.length-1]:entries[0])?.focus();
      }
      return h(React.Fragment,null,
        h("div",{className:"skill-picker-search"},h("input",{ref:searchRef,type:"search",className:"lib-field composer-domain-search",
          "aria-label":"搜索领域",placeholder:"搜索领域",value:query,onChange:event=>changeQuery(event.target.value),onKeyDown:searchKeys})),
        h(Separator,null),
        h("div",{ref:options,className:"skill-picker-list"},rows.length?rows:h("p",{className:"skill-picker-empty",role:"status"},"没有匹配的领域")));
    }
    function panelKeys(event) {
      if(!event.currentTarget.contains(event.target))return;
      if(compact&&pane && event.key==="ArrowLeft" && event.target!==searchRef.current) {
        event.preventDefault();event.stopPropagation();goBack();return;
      }
      if(event.key!=="Tab" || pane!=="domains")return;
      const items=[...event.currentTarget.querySelectorAll('[data-composer-back],input,[role="menuitemradio"],[data-domain-disclosure]')];
      const next=items[items.indexOf(event.target)+(event.shiftKey?-1:1)];
      event.preventDefault();
      if(next)next.focus();
      else changeOpen(false);
    }
    function sectionRow(section) {
      if(compact) {
        return h(Item,{key:section.id,className:"composer-add-row","data-composer-section":section.id,"aria-haspopup":"menu",
          textValue:section.name,onSelect:event=>{event.preventDefault();setPane(section.id);},
          onKeyDown:event=>{if(event.key==="ArrowRight"){event.preventDefault();setPane(section.id);}}},
          glyph(section.icon),section.name,h("span",{className:"composer-add-caret"},glyph("next")));
      }
      return h(Sub,{key:section.id,open:pane===section.id,onOpenChange:next=>{
        setPane(current=>next?section.id:current===section.id?null:current);
      }},
        h(SubTrigger,{className:"composer-add-row","data-composer-section":section.id,textValue:section.name},glyph(section.icon),section.name),
        h(Portal,null,h(SubContent,{className:"composer-add-panel composer-add-sub",sideOffset:4,collisionPadding:8,
          "aria-label":section.name,"aria-labelledby":undefined,loop:true,onKeyDown:panelKeys},section.id==="upload"?sourceRows():domainRows())));
    }
    const inlinePane=compact&&sections.find(section=>section.id===pane);
    return h(Root,{open,onOpenChange:changeOpen,modal:false},
      h(Trigger,{asChild:true},h("button",{type:"button",ref:triggerRef,className:"composer-add-trigger",
        "aria-label":"添加报告内容",title:open?"关闭添加菜单":"添加报告内容"},glyph(open?"close":"plus"))),
      h(Content,{className:"composer-add-panel"+(inlinePane?" composer-add-sub":""),align:"start",sideOffset:8,
        collisionPadding:8,loop:true,"aria-labelledby":undefined,"aria-label":inlinePane?inlinePane.name:"添加报告内容",
        onKeyDown:panelKeys,onCloseAutoFocus:event=>{if(skipRestore.current)event.preventDefault();}},
        h("div",{ref:rootPanel},inlinePane ? h(React.Fragment,null,
          h(Item,{"data-composer-back":"",className:"composer-add-row composer-add-back","aria-label":"返回添加菜单",
            onSelect:event=>{event.preventDefault();goBack();}},glyph("back"),inlinePane.name),
          h(Separator,null),pane==="upload"?sourceRows():domainRows()) :
          h(React.Fragment,null,sectionRow(sections[0]),h(Separator,null),sectionRow(sections[1])))));
  };
}
