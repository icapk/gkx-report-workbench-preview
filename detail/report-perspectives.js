// Build each reading view from the current manuscript and the separately reviewed version.
(() => {
  'use strict';
  const modes = [
    {id:'full', label:'全文', download:'正文'},
    {id:'brief', label:'决策简报', download:'简报'},
    {id:'research', label:'研究版', download:'研究版'},
    {id:'slides', label:'PPT 提纲', download:'提纲'}
  ];
  const viewFor = id => modes.find(view=>view.id===id);
  const node = (tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text!=null)el.textContent=text;
    return el;
  };
  function unique(values, by=v=>v.text) {
    const seen=new Set();
    return values.filter(value=>{const key=by(value);if(!key||seen.has(key))return false;seen.add(key);return true;});
  }
  const sentences=text=>(text.match(/[^。！？]+[。！？]?/g)||[]).map(s=>s.trim()).filter(Boolean);
  // Citation badges are buttons inside the paragraph. Their numbers are not part of the sentence.
  const textOf=el=>{
    if(!el.querySelector('[data-source]'))return el.textContent.trim();
    const copy=el.cloneNode(true);
    copy.querySelectorAll('[data-source]').forEach(badge=>badge.remove());
    return copy.textContent.trim();
  };
  function collect(editor, report, entries, cycle) {
    const records=[],tables=[],meta={};
    let path=[];
    for(const el of editor.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,td,th,table,figure,blockquote,div')){
      if(el.closest('table,figure')!==null && !el.matches('table,figure'))continue;
      if(el.parentElement.closest('li,blockquote'))continue;
      if(/^H[1-6]$/.test(el.tagName)){
        const level=Number(el.tagName[1]);
        if(level>1){
          path=path.filter(h=>h.level<level);path.push({level,text:textOf(el)});
        }
        continue;
      }
      if(el.matches('div') && el.querySelector('p,div,li,h1,h2,h3,h4,h5,h6,table,figure'))continue;
      const trail=path.map(h=>h.text),section=trail.join(' ／ ')||'正文';
      if(el.matches('table')){tables.push({el,section,trail,rows:[...el.rows].map(row=>[...row.cells].map(textOf))});continue;}
      if(el.matches('figure,blockquote'))continue;
      const text=textOf(el);
      if(!text)continue;
      const field=text.match(/^(研究目标|研究范围|目标读者|研究主题|委托目标|报告目标|目标受众)[：:]\s*(.+)/);
      if(field&&!meta[field[1]])meta[field[1]]={text:field[2],el,section};
      if(field)continue;
      records.push({text,el,section,trail,refs:[...el.querySelectorAll('[data-source]')].map(e=>e.dataset.source)});
    }
    if(!records.length && editor.textContent.trim()) records.push({el:editor,text:editor.textContent.trim(),section:'正文',trail:[],refs:[]});
    const bySection=rx=>records.filter(r=>r.trail.some(t=>rx.test(t)));
    const gaps=unique(records.filter(r=>/仍缺|尚缺|缺少|有待|待验证|待核实|尚未|仍需验证|不足以|无法比较/.test(r.text)));
    const author=(window.reportEditDemo?.getMarks()||[]).map(m=>{
      const r=document.createRange();
      const match=records.find(rec=>{r.selectNodeContents(editor);r.setEndBefore(rec.el===editor?editor.firstChild:rec.el);const start=r.toString().length;return start<=m.a&&start+rec.el.textContent.length>=m.b;});
      return match?{...match,text:m.text}:null;
    }).filter(Boolean);
    const keyPoints=records.filter(r=>r.el.classList?.contains('rw-key-point'))
      .sort((a,b)=>Number(b.el.keySource==='user')-Number(a.el.keySource==='user'));
    const judgments=unique([...keyPoints,...author.filter(i=>i.text.length>=8),...bySection(/核心结论|主要发现|摘要|战略判断|研判|建议|结论/)]);
    const actions=unique([...bySection(/落地|行动|建议|措施|实施|后续/),...records.filter(r=>/建议|应先|先检查|可先|优先|下一步/.test(r.text))]);
    const methods=unique([...bySection(/方法|口径|证据|信号|现状|数据|分析方法/),...records.filter(r=>/对照|计时|指标|样本|方法/.test(r.text))]).filter(r=>!gaps.some(g=>g.el===r.el));
    const review=cycle.get();
    return {title:editor.querySelector('h1')?.textContent.trim()||report.title,meta,judgments,actions,methods,gaps,tables,records,entries,review,
      issues:review.issues.filter(i=>!i.resolved)};
  }
  function item(text,record){return {type:'text',text,record};}
  const take=(rows,count)=>unique(rows).slice(0,count).map(r=>item(r.text,r));
  function makeProjection(mode,m) {
    const goal=m.meta['研究目标']||m.meta['委托目标']||m.meta['报告目标'];
    const scope=m.meta['研究范围'];
    const lead=m.judgments[0];
    const action=m.actions.find(r=>r.text!==lead?.text)||m.actions[0];
    const method=m.methods.find(r=>r.text!==lead?.text&&r.text!==action?.text)||m.methods[0];
    const table=m.tables[0];
    const remaining=m.issues.map(x=>({type:'review',text:x.title,detail:x.needed||x.suggestion||'',section:x.location,version:m.review.version}));
    const sections=[];
    const section=(kind,title,blocks)=>{if(blocks.length)sections.push({kind,title,blocks});};
    if(mode==='brief'){
      const focus=goal?[{type:'question',text:goal.text,record:goal}]:[];
      if(lead)focus.push({type:'lead',text:lead.text,record:lead});
      const boundary=m.gaps.find(r=>/待验证|不足以|无法比较/.test(r.text))||m.gaps[0];
      if(boundary && boundary.el!==lead?.el)focus.push({type:'boundary',text:boundary.text,record:boundary});
      section('decision',goal?'要决定什么':'当前判断',focus);
      if(table?.rows.length>1 && table.rows[0].length>=2){
        const last=table.rows[0].length-1;
        section('compare',table.rows[0][0]+'比较',[{type:'table',rows:table.rows.slice(0,5).map(row=>[row[0],row[last]]),record:table}]);
      }
      if(action) {
        const steps=sentences(action.text).map(t=>item(t,action));
        section('action','下一步行动',steps.slice(0,3));
      }
      section('limits','决策前还要确认',remaining.length?remaining:take(m.gaps,3));
    } else if(mode==='research'){
      section('scope','研究问题与范围',[[goal,'研究问题'],[scope,'分析范围'],[m.meta['目标读者']||m.meta['目标受众'],'使用对象']]
        .filter(([r])=>r).map(([r,label])=>({type:'field',label,text:r.text,record:r})));
      section('method','分析口径与对照方法',take(m.methods,3));
      section('data','原文图表',m.tables.map(t=>({type:'table',rows:t.rows,record:t})));
      section('claims','判断与证据出处',unique(m.judgments.filter(r=>r.trail.some(t=>/结论|摘要|判断|建议/.test(t))).concat(m.judgments.slice(0,1))).slice(0,4).map(r=>({type:'claim',text:r.text,record:r,refs:r.refs||[]})));
      section('limits','证据缺口与审查意见',[...take(m.gaps,2),...remaining]);
    }
    const slides=[];
    const slide=(role,headline,rows,tableRows)=>{
      const bullets=unique(rows.filter(r=>r?.text)).slice(0,3);
      if(headline && (bullets.length||tableRows?.length))slides.push({role,headline,bullets,table:tableRows});
    };
    if(mode==='slides'){
      const context=[[goal,'研究目标'],[scope,'研究范围']].filter(([r])=>r).map(([r,label])=>({...item(r.text,r),label}));
      slide('汇报议题',m.title,context.length?context:take(m.records,1));
      if(lead){
        const headline=sentences(lead.text)[0];
        const sourceBody=m.records.find(r=>r.el===lead.el);
        const support=sentences(sourceBody?.text||lead.text).filter(t=>t!==headline).map(t=>item(t,lead));
        const second=m.judgments.find(r=>r.el!==lead.el && r.el!==action?.el);
        if(second)support.push(item(second.text,second));
        // A single supported conclusion is sufficient for an outline page.
        slides.push({role:'关键判断',headline,bullets:unique(support).slice(0,3),origin:lead});
      }
      if(table?.rows.length>1)slide('比较依据',table.rows[0].filter(Boolean).join('与').replace('场景与','场景比较：'),method?[item(method.text,method)]:[],table.rows.slice(0,4).map(row=>row.slice(0,3)));
      else if(method)slide('分析依据',method.trail.at(-1)||'分析依据',[item(method.text,method),...take(m.methods.filter(r=>r.el!==method.el),1)]);
      if(action && action.el!==lead?.el) {
        const actionPoints=sentences(action.text);
        if(actionPoints.length>1)slide('实施建议',actionPoints[0],actionPoints.slice(1).map(t=>item(t,action)));
        else slide('实施建议',action.trail.at(-1)||'下一步建议',[item(action.text,action)]);
      }
      if(remaining.length||m.gaps.length)slide('待决事项','需要补齐哪些依据',remaining.length?remaining:take(m.gaps,3));
      for(const [i,s] of slides.entries())section('slide',s.headline,[{type:'slide',index:i+1,slide:s}]);
    }
    if(!sections.length)section('body','正文要点',take(m.records,3));
    return {mode,label:viewFor(mode).label,title:m.title,sections,slides,entries:m.entries,version:m.review.version};
  }
  function renderProjection(doc,live,openSource) {
    const root=node('article','pv-article pv-'+doc.mode);root.append(node('h1','pv-title',doc.title));
    function origin(parent,record){
      if(!record)return;
      if(live){
        const b=node('button','pv-origin','原文 · '+record.section);b.type='button';b.setAttribute('aria-label','回看原文：'+record.section);b.onclick=()=>openSource(record.el);parent.append(b);
      }else parent.append(node('small','pv-origin','原文 · '+record.section));
    }
    function grid(rows){
      const wrap=node('div','pv-table-wrap'),tbl=node('table','pv-table');
      for(const [i,row] of rows.entries()){const tr=tbl.insertRow();for(const cell of row){tr.append(node(i?'td':'th','',cell||'—'));}}
      wrap.append(tbl);return wrap;
    }
    function body(parent,b){
      if(b.type==='table'){parent.append(grid(b.rows));origin(parent,b.record);return;}
      const div=node('div','pv-block pv-'+b.type);parent.append(div);
      if(b.type==='review'){div.append(node('strong','',b.text));if(b.detail)div.append(node('p','',b.detail));div.append(node('small','pv-origin','审查稿 '+b.version+(b.section?' · '+b.section:'')));return;}
      if(b.type==='boundary'||b.type==='field')div.append(node('small','pv-field-label',b.type==='boundary'?'决策边界':b.label));
      div.append(node('p','',b.text));if(b.type!=='field' && b.type!=='question' && !parent.classList.contains('pv-section-action'))origin(div,b.record);
      if(b.type==='claim'){
        const refs=[...new Set(b.refs)].map(k=>doc.entries.find(e=>e?.id!=null&&String(e.id)===k)||doc.entries[Number(k)-1]).filter(Boolean);
        if(refs.length||doc.entries.length)div.append(node('small','pv-citation',refs.length?'引用材料 · '+refs.map(e=>typeof e==='string'?e:e.title||e.name).join('、'):'本段未标注具体引用'));
      }
    }
    for(const section of doc.sections){
      const el=node('section','pv-section pv-section-'+section.kind);root.append(el);
      if(section.kind==='slide'){
        const {index,slide}=section.blocks[0];
        el.append(node('div','pv-slide-meta',String(index).padStart(2,'0')+' / '+String(doc.slides.length).padStart(2,'0')+'　'+slide.role));
        el.append(node('h2','',section.title));
        const list=node('ul','pv-points');for(const b of slide.bullets){const li=node('li','',b.text);list.append(li);}el.append(list);
        if(slide.table)el.append(grid(slide.table));
        const sources=unique([slide.origin,...slide.bullets.map(b=>b.record)].filter(Boolean),r=>r.section);
        for(const source of sources)origin(el,source);
        if(slide.bullets.some(b=>b.type==='review'))el.append(node('small','pv-origin','审查稿 '+doc.version));
      }else{
        el.append(node('h2','',section.title));
        if(section.kind==='claims' && !doc.entries.length)el.append(node('p','pv-evidence-note','当前稿未附可回查的来源材料。'));
        for(const b of section.blocks)body(el,b);
        if(section.kind==='action')origin(el,section.blocks[0].record);
      }
    }
    return root;
  }
  window.ReportPerspectives={modes,viewFor,collect,makeProjection,renderProjection};
})();
