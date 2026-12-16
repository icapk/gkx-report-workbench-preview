function label(value) {
  if (typeof value==='string') return value.trim();
  if (typeof value?.title==='string') return value.title.trim();
  if (typeof value?.name==='string') return value.name.trim();
  return '';
}

function names(values) {
  return Array.isArray(values)?values.map(label).filter(Boolean):[];
}

export function archiveOutline(report, writing, entry, latest) {
  const recorded=Array.isArray(entry.items)?entry.items.filter(item=>label(item)):[];
  const definition=writing?.definition;
  const candidates=[definition?.outline,report.outline].filter(rows=>Array.isArray(rows) && rows.some(label));
  // Earlier confirmations own their original chapter list, including when titles are later reused.
  const matched=latest && candidates.find(rows=>!recorded.length ||
    (rows.length===recorded.length && rows.every((row,i)=>label(row)===label(recorded[i]))));
  const rows=matched || recorded;
  const chapters=[];
  let conclusion=null;
  rows.forEach((row,index)=>{
    if (!label(row)) return;
    const children=Array.isArray(row?.children)?row.children:[];
    const subs=[],ssk=[];
    children.forEach((child,i)=>{
      if (!label(child)) return;
      subs.push(label(child));
      ssk.push(names(row.childSkills?.[i] || child.skills));
    });
    const chapter={
      key:'chapter-'+index,t:label(row),subs,ssk,sk:names(row.skills),
      instr:[row.writingInstructions,row.instr,row.body].find(text=>typeof text==='string'&&text.trim()) || ''
    };
    if (index===rows.length-1 && (row.kind==='结语'||chapter.t==='结语')) conclusion=chapter;
    else chapters.push(chapter);
  });
  return {title:latest?(definition?.outlineSettings?.title || report.title):'',chapters,conclusion};
}
