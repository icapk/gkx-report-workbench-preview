import {OPTIONS, parseParagraph} from "./expert-prompt.js?v=f3a93ac61e34";

export function createExpertEditor(React, LibrarySelect) {
  const el=React.createElement;
  // Each editable run owns native selection/IME. A change to the block structure
  // remounts the runs. Ordinary typing never replaces the focused text node.
  function Run({text,remember,onEdit}) {
    const initial=React.useRef(text);
    function track(event) {
      const selection=window.getSelection();
      if (!selection?.rangeCount || !event.currentTarget.contains(selection.focusNode)) return;
      const range=document.createRange();
      range.selectNodeContents(event.currentTarget);
      range.setEnd(selection.focusNode,selection.focusOffset);
      remember(range.toString().length);
    }
    function update(event) {
      track(event);
      onEdit(event.currentTarget.innerText.replace(/\r/g,""),event.nativeEvent.isComposing);
    }
    return el("span",{className:"expert-text",contentEditable:"plaintext-only",suppressContentEditableWarning:true,
      spellCheck:false,onFocus:track,onKeyUp:track,onPointerUp:track,onInput:update,
      onCompositionEnd:update},initial.current);
  }

  function Slot({slot,change,remember}) {
    const choices=Object.hasOwn(OPTIONS,slot.label) ? OPTIONS[slot.label].map(value=>({value,label:value})) : null;
    if (choices && slot.value) choices.push({value:"",label:"清空选择",className:"expert-slot-clear"});
    const props={value:slot.value,onFocus:remember};
    return el("span",{className:"expert-slot","data-auto":!!slot.auto,"data-empty":!slot.value,
      title:slot.auto?"已根据你的输入自动填入，可修改":undefined},
      choices ? el(LibrarySelect,{...props,label:slot.label,hideHeading:true,
        menuClassName:"expert-slot-menu",onValueChange:change,options:choices})
        : el("input",{...props,"aria-label":slot.label,placeholder:slot.label,size:1,
            onChange:e=>change(e.target.value)}));
  }

  return function ExpertEditor({model,onSend,children}) {
    const {draft,change,caret,revision}=model;
    const {blocks}=draft;
    const ref=React.useRef(null);
    function update(block,part,value,composing) {
      const text=typeof value==="string";
      const parts=blocks[block].parts.slice();
      const parsed=text && !composing ? parseParagraph(value).parts : [value];
      parts.splice(part,1,...parsed);
      const next=blocks.slice();
      next[block]={...blocks[block],parts,dirty:blocks[block].dirty || text};
      change({...draft,blocks:next},parsed.length>1);
    }
    function handleKeys(event) {
      if (!event.currentTarget.contains(event.target) || event.nativeEvent.isComposing ||
          event.keyCode===229 || event.target.closest("textarea")) return;
      if (event.key==="Enter" && (event.metaKey||event.ctrlKey)) {
        event.preventDefault();
        onSend();
        return;
      }
      if (!event.target.isContentEditable) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase()==="a") {
        event.preventDefault();
        const range=document.createRange();
        range.selectNodeContents(ref.current);
        const selection=window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        return;
      }
      const selected=window.getSelection();
      if (selected?.anchorNode===ref.current && !selected.isCollapsed &&
          (event.key==="Backspace" || event.key==="Delete" || (event.key.length===1 && !event.metaKey && !event.ctrlKey))) {
        event.preventDefault();
        change({...draft,blocks:[]},true,event.key.length===1 ? event.key : "");
        return;
      }
      if (!selected?.isCollapsed || event.shiftKey || event.metaKey || event.ctrlKey) return;
      const {block,part,offset}=caret.current || {};
      const parts=blocks[block]?.parts;
      if (!parts) return;
      const start=offset===0, end=offset===parts[part].length;
      const previous=start && (event.key==="ArrowLeft" || event.key==="Backspace");
      const next=end && (event.key==="ArrowRight" || event.key==="Delete");
      if (!previous && !next) return;
      const controls=[...ref.current.querySelectorAll(".expert-text,.expert-slot :is(input,button)")];
      const other=controls[controls.indexOf(event.target)+(previous?-1:1)];
      if (!other) return;
      event.preventDefault();
      if (other.isContentEditable) {
        other.focus();
        selected.selectAllChildren(other);
        if (previous) selected.collapseToEnd(); else selected.collapseToStart();
      } else if (event.key==="Backspace" || event.key==="Delete") {
        const at=previous?part-2:part;
        const merged=parts.slice();
        merged.splice(at,3,parts[at]+parts[at+2]);
        const updated=blocks.slice();
        updated[block]={...blocks[block],parts:merged,dirty:true};
        change({...draft,blocks:updated},true);
      } else other.focus();
    }
    return el("div",{ref,className:"expert-editor",role:"group","aria-label":"报告需求",onKeyDown:handleKeys},
      children,blocks.map((b,i)=>el("div",{key:revision+"-"+i,
        className:"expert-paragraph"+(b.active?" expert-block":"")},
        b.parts.map((part,j)=>{
          const set=value=>{caret.current={block:i,part:j,offset:value};};
          return typeof part==="string" ?
            el(Run,{key:j,text:part,remember:set,onEdit:(text,ime)=>update(i,j,text,ime)}) :
            el(Slot,{key:j,slot:part,remember:()=>{caret.current={block:i,part:j+1,offset:0};},
              change:value=>update(i,j,{...part,value,auto:false})});
        }))));
  };
}
