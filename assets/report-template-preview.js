import {createTemplateUI, showTemplateDialog, templateDate} from './report-template-ui.js?v=1229f3ebe44e';

export const chapterNumerals = ['一','二','三','四','五','六'];
export function outlineNodes({title,chapters,ending}) {
  return [title,...chapters.flatMap(chapter=>[chapter,...chapter.children]),ending];
}
export function createPreviewParts(React) {
  const h=React.createElement;
  const {FileIcon,FavoriteButton,Usage,Divider} = createTemplateUI(React);
  function SkillTag({id,skills,showEmpty=false}) {
    if (!id) return showEmpty ? h('span',{className:'rt-outline-skill is-empty'},'未配置 Skill') : null;
    const skill=skills.find(item=>item.id===id);
    return h('span',{className:'rt-outline-skill'},skill?.icon && h('img',{src:skill.icon,alt:''}),skill?.name || id);
  }
  function Preview({item,skills,selected,onApply,onClose,onFavorite}) {
    const ref=React.useRef(null);
    React.useLayoutEffect(()=>showTemplateDialog(ref.current),[]);
    const outline=item.outline;
    const frequencies=new Map();
    for (const node of outlineNodes(outline)) if (node.skill) frequencies.set(node.skill,(frequencies.get(node.skill)||0)+1);
    function segment(node,number,sub=false) {
      return h('section',{key:node.id,className:sub?'rt-paper-sub':undefined},
        h('div',{className:'rt-paper-heading'},h('strong',null,number,node.name),h(SkillTag,{id:node.skill,skills,showEmpty:!sub})),
        !node.children?.length&&h('div',{className:'rt-paper-lines','aria-hidden':true},h('i'),h('i'),h('i')));
    }
    const meta=[['章节',outline.chapters.length+' 个一级标题，'+outline.chapters.reduce((n,c)=>n+c.children.length,0)+' 个二级标题'],['交付格式','Word 文档']];
    if (!item.official) {
      if (item.uploadedAt) meta.push(['上传时间',templateDate(item.uploadedAt,new Date(),true)]);
      if (item.file?.name) meta.push(['源文件',item.file.name]);
    }
    if (item.updatedAt) meta.push(['更新时间',templateDate(item.updatedAt,new Date(),true)]);
    return h('dialog',{className:'rt-full-preview',ref,role:'dialog','aria-modal':true,'aria-labelledby':'rt-preview-name',
      onCancel:e=>{e.preventDefault();onClose();},onClick:e=>{if(e.target===ref.current){
        const b=ref.current.getBoundingClientRect(); if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)onClose();
      }}},
      h('header',null,
        h(FileIcon,{item},h(FavoriteButton,{item,onFavorite,className:'rt-fav-badge rt-preview-star'})),
        h('div',{className:'rt-preview-heading'},h('h2',{id:'rt-preview-name'},item.name),
          h('p',null,item.official?'官方模板':'我的模板',
            item.official&&h(React.Fragment,null,h(Divider),item.cat),h(Usage,{item,selected,divider:true}))),
        h('button',{type:'button',className:'rt-preview-close','aria-label':'关闭预览',onClick:onClose},'×')),
      h('div',{className:'rt-preview-layout'},
        h('div',{className:'rt-preview-scroll',tabIndex:0,'aria-label':'大纲纸张预览'},h('article',null,
          h('header',null,h('h3',null,outline.title.name),h(SkillTag,{id:outline.title.skill,skills,showEmpty:true})),
          outline.chapters.map((chapter,i)=>h(React.Fragment,{key:chapter.id},segment(chapter,chapterNumerals[i]+'、'),
            chapter.children.map((node,j)=>segment(node,'（'+chapterNumerals[j]+'）',true)))),segment(outline.ending,''))),
        h('aside',null,h('h4',null,'使用时填入的提示词'),h('p',{className:'rt-preview-prompt'},item.prompt),
          h('h4',null,'配置的 Skill'),frequencies.size===0&&h('span',{className:'rt-preview-unconfigured'},'未配置'),[...frequencies].map(([id,n])=>h('div',{key:id,className:'rt-skill-frequency'},h(SkillTag,{id,skills}),h('small',null,n+' 处'))),
          h('h4',null,'模板信息'),h('dl',null,meta.map(([key,val])=>h(React.Fragment,{key},h('dt',null,key),h('dd',null,val)))))),
      h('footer',null,
        h('button',{type:'button',className:'rt-action',onClick:onClose},'关闭'),
        h('button',{type:'button',className:'rt-action is-primary',onClick:()=>{
          onClose();
          if (!selected) onApply(item,ref.current?.querySelector('article'));
        }},'使用模板')));
  }
  return {SkillTag,Preview};
}
