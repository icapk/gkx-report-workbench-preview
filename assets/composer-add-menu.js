const sections = [
  {id:"upload", name:"上传文件", icon:"upload"},
  {id:"domains", name:"专注领域", icon:"target"},
  {id:"skills", name:"技能", icon:"skills"}
];
const sources = [
  {id:"local", name:"本地上传", icon:"local"},
  {id:"official", name:"官方知识库", icon:"book"},
  {id:"personal", name:"个人知识库", icon:"personal"}
];

export function createComposerAddMenu(React, {Root,Trigger,Content,Item,Separator,Sub,SubTrigger,SubContent,Portal,icons}) {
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
    if(icons[name])return h("span",{className:"composer-add-icon"},h("img",{src:icons[name],alt:"",width:13,height:13}));
    return h("svg",{viewBox:"0 0 24 24",width:16,height:16,fill:"none",stroke:"currentColor",strokeWidth:1.7,
      strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:paths[name]}));
  }

  return function ComposerAddMenu({choices,selected,onDomainChange,onUploadSource,renderDomainIcon,triggerRef,
    skills,taskSkills,onSkillChange,onPlaza,openPickerRef,templateEnabled,onTemplateToggle}) {
    const [open,setOpen]=useState(false),[pane,setPane]=useState(null);
    const [directSkills,setDirectSkills]=useState(false);
    const [compact,setCompact]=useState(()=>window.matchMedia("(max-width: 560px)").matches);
    const [query,setQuery]=useState(""),[collapsed,setCollapsed]=useState([]),[searchCollapsed,setSearchCollapsed]=useState([]);
    const rootPanel=useRef(null),searchRef=useRef(null),options=useRef(null),returnTo=useRef(null),skipRestore=useRef(false);
    const groupId=useId();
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
      setQuery(text);setSearchCollapsed([]);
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
      return searchableRows("搜索领域",rows,"没有匹配的领域");
    }
    function searchKeys(event) {
      if(event.key==="Tab" || event.key==="Escape")return;
      event.stopPropagation();
      if(event.nativeEvent.isComposing || !["ArrowDown","ArrowUp","Enter"].includes(event.key))return;
      event.preventDefault();
      const entries=options.current.parentElement.querySelectorAll('[role="menuitemradio"],[role="menuitemcheckbox"],.skill-plaza-entry');
      (event.key==="ArrowUp"?entries[entries.length-1]:entries[0])?.focus();
    }
    function searchableRows(label,rows,empty) {
      return h(React.Fragment,null,
        h("div",{className:"skill-picker-search"},h("input",{ref:searchRef,type:"search",className:"lib-field composer-add-search",
          "aria-label":label,placeholder:label,value:query,onChange:event=>changeQuery(event.target.value),onKeyDown:searchKeys})),
        h(Separator,null),
        h("div",{ref:options,className:"skill-picker-list"},rows.length?rows:h("p",{className:"skill-picker-empty",role:"status"},empty)));
    }
    function skillRows() {
      const term=query.trim().toLocaleLowerCase();
      const rows=skills.filter(skill=>[skill.name,skill.category,skill.creator,skill.description,...(skill.tags||[])]
        .join(" ").toLocaleLowerCase().includes(term)).map(skill=>{
        const applied=taskSkills.includes(skill.name);
        return h(Item,{key:skill.id,role:"menuitemcheckbox","aria-checked":applied,"aria-label":skill.name,
          className:"skill-picker-row",textValue:skill.name,onSelect:event=>{
            event.preventDefault();
            onSkillChange(skill.name,!applied);
          }},
          h("span",{className:"skill-icon-background"},h("img",{className:"skill-type-icon",src:skill.icon,alt:"",width:16,height:16})),
          h("span",{className:"skill-picker-name"},skill.name),applied && glyph("check"));
      });
      return h(React.Fragment,null,searchableRows("搜索技能",rows,"没有匹配的技能"),
        h(Item,{className:"skill-plaza-entry",textValue:"前往技能广场",onSelect:onPlaza},
          h("img",{src:icons.plaza,width:16,height:16,alt:""}),"前往技能广场",h("span",{"aria-hidden":true},"→")));
    }
    function paneRows(id) {
      if(id==="skills")return skillRows();
      return id==="upload"?sourceRows():domainRows();
    }
    function panelKeys(event) {
      if(!event.currentTarget.contains(event.target))return;
      if(compact&&pane&&!directSkills && event.key==="ArrowLeft" && event.target!==searchRef.current) {
        event.preventDefault();event.stopPropagation();goBack();return;
      }
      if(event.key!=="Tab" || !["domains","skills"].includes(pane) || !event.currentTarget.contains(searchRef.current))return;
      const items=[...event.currentTarget.querySelectorAll('[data-composer-back],input,[role="menuitemradio"],[data-domain-disclosure],[role="menuitemcheckbox"],.skill-plaza-entry')];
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
        h(Portal,null,h(SubContent,{className:"composer-add-panel composer-add-sub"+(skillSection?" skill-picker-menu":""),sideOffset:8,collisionPadding:8,
          "aria-label":section.name,"aria-labelledby":undefined,loop:true,onKeyDown:panelKeys},paneRows(section.id))));
    }
    const inlinePane=compact&&sections.find(section=>section.id===pane);
    function menuRows() {
      if(directSkills)return skillRows();
      if(inlinePane)return h(React.Fragment,null,
        h(Item,{"data-composer-back":"",className:"composer-add-row composer-add-back","aria-label":"返回添加菜单",
          onSelect:event=>{event.preventDefault();goBack();}},glyph("back"),inlinePane.name),
        h(Separator,null),paneRows(pane));
      const [upload,domains,skill]=sections;
      return h(React.Fragment,null,sectionRow(upload),sectionRow(domains),h(Separator,null),sectionRow(skill),
        h(Item,{role:"menuitemcheckbox","aria-checked":templateEnabled,className:"composer-add-row report-template-switch",
          textValue:"运用模板",onSelect:()=>{
            skipRestore.current=!templateEnabled;
            onTemplateToggle(!templateEnabled);
          }},glyph("template"),"运用模板",h("span",{className:"report-template-track","aria-hidden":true})));
    }
    return h(Root,{open,onOpenChange:changeOpen,modal:false},
      h(Trigger,{asChild:true},h("button",{type:"button",ref:triggerRef,className:"composer-add-trigger",
        "aria-label":"添加报告内容",title:open?"关闭添加菜单":"添加报告内容"},glyph(open?"close":"plus"))),
      h(Content,{className:"composer-add-panel"+(inlinePane?" composer-add-sub":"")+(directSkills||inlinePane?.id==="skills"?" skill-picker-menu":""),align:"start",sideOffset:8,
        collisionPadding:8,loop:true,"aria-labelledby":undefined,"aria-label":directSkills?"选择任务技能":inlinePane?inlinePane.name:"添加报告内容",
        onOpenAutoFocus:event=>{if(directSkills){event.preventDefault();searchRef.current?.focus({preventScroll:true});}},
        onKeyDown:panelKeys,onCloseAutoFocus:event=>{if(skipRestore.current)event.preventDefault();}},
        h("div",{ref:rootPanel,className:"composer-add-body"},menuRows())));
  };
}
