const sections = [
  {id:"upload", name:"上传文件", icon:"upload"},
  {id:"skills", name:"技能", icon:"skills"}
];
const sources = [
  {id:"local", name:"本地上传", icon:"local"},
  {id:"official", name:"官方知识库", icon:"book"},
  {id:"personal", name:"个人知识库", icon:"personal"}
];

export function createComposerAddMenu(React, {Root,Trigger,Content,Item,Separator,Sub,SubTrigger,SubContent,Portal,icons}) {
  const {createElement:h,useState,useEffect,useLayoutEffect,useRef}=React;
  const paths={
    plus:"M12 5v14M5 12h14", close:"m6 6 12 12M18 6 6 18", next:"m9 5 7 7-7 7",
    back:"m15 5-7 7 7 7", check:"m5 12 4.4 4.4L19 7",
    search:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5.2 12.2L20 20",
    upload:"M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9Zm0 0v6h6m-7 9v-6m-3 3 3-3 3 3",
    skills:"M10 3.5a2 2 0 1 1 4 0v1h3.5A1.5 1.5 0 0 1 19 6v3.5h-1a2 2 0 1 0 0 4h1V17a1.5 1.5 0 0 1-1.5 1.5H14v-1a2 2 0 1 0-4 0v1H6.5A1.5 1.5 0 0 1 5 17v-3.5h1a2 2 0 1 0 0-4H5V6a1.5 1.5 0 0 1 1.5-1.5H10Z",
    plaza:"M4 4h6.5v6.5H4ZM13.5 4H20v6.5h-6.5ZM4 13.5h6.5V20H4ZM13.5 13.5H20V20h-6.5Z",
    template:"M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5ZM4 9.5h16M10 9.5V20",
    local:"M3 4h18v13H3Zm5 16h8m-4-3v3",
    book:"M3 4h5v15H3zm7 0h4v15h-4zm6 2 3-1 3 13-3 1Z",
    personal:"M4 3h14a2 2 0 0 1 2 2v15H6a2 2 0 0 1-2-2Zm0 15a2 2 0 0 1 2-2h14M8 7h7m-7 4h5",
  };
  function glyph(name, className) {
    if(paths[name])return h("svg",{className,viewBox:"0 0 24 24",width:16,height:16,fill:"none",stroke:"currentColor",strokeWidth:1.7,
      strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:paths[name]}));
    if(icons[name])return h("span",{className:"composer-add-icon"},h("img",{src:icons[name],alt:"",width:15,height:15}));
    return null;
  }

  return function ComposerAddMenu({onUploadSource,triggerRef,
    skills,taskSkills,onSkillChange,onPlaza,openPickerRef,templateEnabled,onTemplateToggle}) {
    const [open,setOpen]=useState(false),[pane,setPane]=useState(null);
    const [directSkills,setDirectSkills]=useState(false);
    const [compact,setCompact]=useState(()=>window.matchMedia("(max-width: 560px)").matches);
    const [query,setQuery]=useState("");
    const rootPanel=useRef(null),searchRef=useRef(null),options=useRef(null),returnTo=useRef(null),skipRestore=useRef(false);
    React.useImperativeHandle(openPickerRef,()=>()=>{
      changeOpen(true);
      setDirectSkills(true);
      setPane("skills");
    },[]);
    useLayoutEffect(()=>{
      changeQuery("");
      if(pane!=="skills")return;
      // Keep the menu anchored while the first selected skill adds a row of chips.
      const composer=triggerRef.current?.closest('[data-node-id="7:25"]');
      if(!composer)return;
      const height=composer.style.height;
      composer.style.height=composer.getBoundingClientRect().height+"px";
      composer.dataset.choosingComposerOptions="";
      return ()=>{composer.style.height=height;delete composer.dataset.choosingComposerOptions;};
    },[pane,triggerRef]);
    useEffect(()=>{
      const media=window.matchMedia("(max-width: 560px)");
      const resize=()=>{setCompact(media.matches);setPane(null);setDirectSkills(false);};
      media.addEventListener("change",resize);
      return ()=>media.removeEventListener("change",resize);
    },[]);
    useLayoutEffect(()=>{
      if(!open || !compact || directSkills)return;
      if(pane) rootPanel.current?.querySelector("[data-composer-back]")?.focus({preventScroll:true});
      else if(returnTo.current) {
        rootPanel.current?.querySelector('[data-composer-section="'+returnTo.current+'"]')?.focus({preventScroll:true});
        returnTo.current=null;
      }
    },[open,pane,compact,directSkills]);
    function changeQuery(text) {
      setQuery(text);
      if(options.current)options.current.scrollTop=0;
    }
    function changeOpen(next) {
      setOpen(next);
      if(next)skipRestore.current=false;
      else {setPane(null);setDirectSkills(false);returnTo.current=null;}
    }
    function goBack() {
      returnTo.current=pane;
      setPane(null);
    }
    function sourceRows() {
      return sources.map(source=>h(Item,{key:source.id,className:"composer-add-row",textValue:source.name,onSelect:()=>{
        skipRestore.current=source.id!=="local";
        onUploadSource(source.id);
      }},glyph(source.icon),source.name));
    }
    function searchKeys(event) {
      if(event.key==="Tab" || event.key==="Escape")return;
      event.stopPropagation();
      if(event.nativeEvent.isComposing || !["ArrowDown","ArrowUp","Enter"].includes(event.key))return;
      event.preventDefault();
      const entries=options.current.parentElement.querySelectorAll('.skill-picker-row,.skill-plaza-entry');
      (event.key==="ArrowUp"?entries[entries.length-1]:entries[0])?.focus();
    }
    function searchableRows(label,rows,empty) {
      return h(React.Fragment,null,
        h("div",{className:"skill-picker-search"},
          h("div",{className:"composer-add-search-wrap"},
            glyph("search","composer-add-search-icon"),
            h("input",{ref:searchRef,type:"search",className:"lib-field composer-add-search",
              "aria-label":label,placeholder:label,value:query,onChange:event=>changeQuery(event.target.value),onKeyDown:searchKeys}))),
        h("div",{ref:options,className:"skill-picker-list"},rows.length?rows:h("wb-empty",{pose:query.trim()?"seek":"listen",size:"rail",heading:empty},
          query.trim()&&h("button",{type:"button",onClick:()=>{changeQuery("");searchRef.current?.focus();}},"清除搜索"))));
    }
    function skillRows() {
      const term=query.trim().toLocaleLowerCase();
      const rows=skills.filter(skill=>[skill.name,skill.category,skill.creator,skill.description,...(skill.tags||[])]
        .join(" ").toLocaleLowerCase().includes(term)).map(skill=>{
        return h(Item,{key:skill.id,role:"menuitem","aria-label":skill.name,
          className:"skill-picker-row",textValue:skill.name,onSelect:()=>{
            // 只加入不移除，重复点击不会重复添加；选中后整个添加菜单收起（不阻止 Radix 的默认关闭行为）
            onSkillChange(skill.name,true);
          }},
          glyph("skills","skill-picker-glyph"),
          h("span",{className:"skill-picker-name"},skill.name));
      });
      return h(React.Fragment,null,searchableRows("搜索技能",rows,"没有匹配的技能"),
        h(Item,{className:"skill-plaza-entry",textValue:"前往技能广场",onSelect:onPlaza},
          glyph("plaza","skill-plaza-icon"),"前往技能广场",h("span",{"aria-hidden":true},"→")));
    }
    function paneRows(id) {
      return id==="skills" ? skillRows() : sourceRows();
    }
    function panelKeys(event) {
      if(!event.currentTarget.contains(event.target))return;
      if(compact&&pane&&!directSkills && event.key==="ArrowLeft" && event.target!==searchRef.current) {
        event.preventDefault();event.stopPropagation();goBack();return;
      }
      if(event.key!=="Tab" || pane!=="skills" || !event.currentTarget.contains(searchRef.current))return;
      const items=[...event.currentTarget.querySelectorAll('[data-composer-back],input,[role="menuitemcheckbox"],.skill-plaza-entry')];
      const next=items[items.indexOf(event.target)+(event.shiftKey?-1:1)];
      event.preventDefault();
      if(next)next.focus();
      else changeOpen(false);
    }
    function sectionRow(section) {
      const skillSection=section.id==="skills";
      const count=skillSection && taskSkills.length>0 && h("span",{className:"composer-add-count","aria-hidden":true},taskSkills.length);
      const props={className:"composer-add-row","data-composer-section":section.id,textValue:section.name,
        "aria-label":section.name,"aria-description":count?"已选 "+taskSkills.length+" 个":undefined};
      if(compact) {
        return h(Item,{key:section.id,...props,"aria-haspopup":"menu",
          onSelect:event=>{event.preventDefault();setPane(section.id);},
          onKeyDown:event=>{if(event.key==="ArrowRight"){event.preventDefault();setPane(section.id);}}},
          glyph(section.icon),section.name,count,h("span",{className:"composer-add-caret"},glyph("next")));
      }
      return h(Sub,{key:section.id,open:pane===section.id,onOpenChange:next=>{
        setPane(current=>next?section.id:current===section.id?null:current);
      }},
        h(SubTrigger,{...props,onClick:skillSection?()=>requestAnimationFrame(()=>searchRef.current?.focus({preventScroll:true})):undefined},
          glyph(section.icon),section.name,count),
        h(Portal,null,h(SubContent,{className:"composer-add-panel composer-add-sub"+(skillSection?" skill-picker-menu":""),sideOffset:6,alignOffset:-6,collisionPadding:8,
          "aria-label":section.name,"aria-labelledby":undefined,loop:true,onKeyDown:panelKeys},paneRows(section.id))));
    }
    const inlinePane=compact&&sections.find(section=>section.id===pane);
    function menuRows() {
      if(directSkills)return skillRows();
      if(inlinePane)return h(React.Fragment,null,
        h(Item,{"data-composer-back":"",className:"composer-add-row composer-add-back","aria-label":"返回添加菜单",
          onSelect:event=>{event.preventDefault();goBack();}},glyph("back"),inlinePane.name),
        h(Separator,null),paneRows(pane));
      const [upload,skill]=sections;
      return h(React.Fragment,null,sectionRow(upload),sectionRow(skill),h(Separator,null),
        h(Item,{role:"menuitemcheckbox","aria-checked":templateEnabled,className:"composer-add-row report-template-switch",
          textValue:"运用模板",onSelect:event=>{
            event.preventDefault();
            skipRestore.current=!templateEnabled;
            onTemplateToggle(!templateEnabled);
          }},glyph("template"),"运用模板",h("span",{className:"report-template-track","aria-hidden":true})));
    }
    return h(Root,{open,onOpenChange:changeOpen,modal:false},
      h(Trigger,{asChild:true},h("button",{type:"button",ref:triggerRef,className:"composer-add-trigger",
        "aria-label":"添加报告内容",title:open?"关闭添加菜单":"添加报告内容"},glyph("plus","composer-add-plus"))),
      h(Content,{className:"composer-add-panel"+(inlinePane?" composer-add-sub":"")+(directSkills||inlinePane?.id==="skills"?" skill-picker-menu":""),align:"start",sideOffset:8,
        collisionPadding:8,loop:true,"aria-labelledby":undefined,"aria-label":directSkills?"选择任务技能":inlinePane?inlinePane.name:"添加报告内容",
        onOpenAutoFocus:event=>{if(directSkills){event.preventDefault();searchRef.current?.focus({preventScroll:true});}},
        onKeyDown:panelKeys,onCloseAutoFocus:event=>{if(skipRestore.current)event.preventDefault();}},
        h("div",{ref:rootPanel,className:"composer-add-body"},menuRows())));
  };
}
