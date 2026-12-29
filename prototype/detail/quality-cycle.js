// Each review keeps its submitted copy separate from the editable report.
(() => {
  'use strict';
  const continuationDelay = 3600;
  const version = (task,round) => 'v'+task+'.'+(round-1);
  function findings(doc, title, round = 1, offset = 0) {
    const issues = [], blocks = [...doc.querySelectorAll('h1,h2,h3,h4,p')];
    let location = '';
    const rows = blocks.flatMap((el,index)=>{
      if (el.tagName!=='P') { location = el.textContent.trim(); return []; }
      return [{location,index,quote:el.textContent.trim()}];
    });
    function add(row,rule,title,evidence,suggestion,after,impact) {
      if (!row || !row.quote || issues.some(i=>i.index===row.index)) return;
      issues.push({...row,id:'ISS-0'+(offset+issues.length+1),rule,title,evidence,impact,suggestion,after,
        fixable:true,locations:[row.location],kind:rule==='R1'?'缺项':'证据不足',introduced:round,resolvedRound:null,resolved:false});
    }
    const field = title=>rows.find(p=>p.location===title && !p.quote.startsWith('本章回答'));
    // A new priority rule in the revised summary also needs a usable criterion in the body.
    if (round === 2) {
      const lead=field('摘要'), criteria=field('比较口径与判断标准');
      if (lead?.quote.includes('优先试点医疗急送') && lead.quote.includes('优先试点园区配送') &&
          criteria?.quote.includes('应统一对象类型、统计时点和比较指标') && !criteria.quote.includes('签收')) {
        add(criteria,'R1','判断标准未列出摘要新增的试点条件',
          '修订后的摘要按场景给出优先条件，正文仍只写了通用比较方法。',
          '在判断标准中列出两类场景各自需要核对的记录和条件。',
          '医疗急送先核对急件签收记录和地面接续能力，园区配送先核对订单连续性和固定交接点。优先试点具备相应条件的线路。两类条件均不具备时，先补齐配送记录。',
          '执行人员无法按正文判断哪些线路可以优先试点。');
      }
      return issues;
    }
    if (rows.some(p=>p.quote.includes('医疗急送')&&p.quote.includes('园区配送'))) {
      const lead=rows.find(p=>p.quote.startsWith('首批试点宜优先选择'));
      const conclusion=rows.find(p=>p.quote.startsWith('先检查试点单位能否提供'));
      add(lead,'R1','摘要未回应试点优先次序',
        '研究目标要求比较两个场景的优先次序。摘要分别列出核查重点，未说明先试哪一类。',
        '分别给出优先条件，并说明证据不足时如何选择。',
        '试点优先次序取决于现有记录。能追溯急件签收、具备地面接续能力的线路，优先试点医疗急送。订单连续、交接点固定的线路，优先试点园区配送。若两类条件均不具备，先补齐配送记录。',
        '主管部门无法据此筛选首批试点。');
      if (conclusion) {
        add(conclusion,'R5','两类场景缺少同期履约数据',
          '现有材料列出了核查指标，缺少同一统计期的实际签收记录。',
          '补充两个场景同一时期的按时签收率。','',
          '无法比较两类场景的实际履约表现。');
        Object.assign(issues.at(-1),{check:'rates',fixable:false,
          summary:'两类配送场景缺少同期签收率',
          reason:'缺少能直接比较的同期按时签收率。',
          handling:'保留小范围试点建议，未对两类场景作优劣排序。',
          needed:'同一统计期、同一口径下，医疗急送和园区配送各自的按时签收率。',
          locations:[...new Set([conclusion.location,field('落地方案')?.location].filter(Boolean))]});
        const plan=field('实施条件与验证方法')||field('落地方案');
        if(plan && plan!==conclusion) {
          add(plan,'R5','扩大试点的条件尚未明确',
            '报告提出根据签收表现扩大试点，未明确业务方采用的达标条件。',
            '说明扩大试点使用的指标、达标阈值和必要条件。','',
            '试点结果无法据此作出扩围决定。');
          Object.assign(issues.at(-1),{check:'threshold',fixable:false,
            summary:'扩大试点的达标条件尚未明确',
            reason:'现有任务没有给出扩围门槛，不能代替业务方设定。',
            handling:'保留试点验证步骤，暂不建议扩大范围。',
            needed:'明确扩大试点的条件，例如按时签收率下限和地面改派演练要求。',
            locations:[...new Set([plan.location,field('落地方案')?.location].filter(Boolean))]});
        }
      }
    } else if (/新能源汽车/.test(title) && field('全国竞争格局') && field('区域对标')) {
      add(field('全国竞争格局'),'R1','缺少行业集中度判断',
        '本章要求判断市场集中程度，正文仅介绍比较方法，缺少市场份额的计算依据。',
        '明确计算口径和现有资料能够支持的判断。',
        '以同期国内新能源乘用车零售量为统一口径，比较前五家企业合计份额的变化。现有材料未提供各企业同口径销量，暂不能判断市场集中度是否上升。','缺少判断依据，无法据此调整竞争策略。');
      add(field('区域对标'),'R1','未说明区域差异',
        '区域对标与全国竞争格局沿用了同一句文字，未区分产业布局与消费市场。',
        '区分生产地和消费地，限定区域比较的适用范围。',
        '生产端按整车产地比较产量，消费端按车辆注册地比较新增登记量。现有资料缺少同一时期的两组区域数据，暂不据此排序区域市场。','以产量代替本地需求会误导布局决策。');
    } else {
      const row=rows.find(p=>/应先从会话材料中提取|应统一对象类型、统计时点|建议先选择一个可验证的判断|再核实这些描述/.test(p.quote));
      if (row) add(row,'R1','章节缺少可核验的回答',
        '「'+row.location+'」只描述了研究方法，未说明现有材料可以回答什么。',
        '写明本节判断边界和待补依据。',
        '现有材料尚不足以对「'+row.location+'」作出确定判断。需补充同一统计期、同一范围的原始记录，核对后再给出比较结论。','读者无法判断结论适用范围。');
    }
    return issues;
  }
  // These checks apply to the two gaps in the published logistics case.
  // Filenames, unrelated prose and a repeated claim cannot close an issue.
  const periodPattern=/(?:20\d\d年?\s*(?:(?:第?[一二三四1-4]季度)|(?:Q[1-4])|(?:[01]?\d月)|(?:上半年|下半年|全年))?|上季度|本季度|本月|上月|同期|同一统计期)/i;
  function periodOf(t){return t.match(periodPattern)?.[0]||'';}
  function lastPeriod(t){return t.match(new RegExp(periodPattern.source,'gi'))?.at(-1)||'';}
  function evaluate(item,materials) {
    const rates=new Map(), limits=new Map();
    function addRate(period,metric,label,value,origin){
      const key=period+'|'+metric;
      if(!rates.has(key))rates.set(key,{period,metric,sources:new Set()});
      const group=rates.get(key);
      if(label in group && group[label]!==value)group.conflict=true;
      group[label]=value;
      group.sources.add(origin);
    }
    const facts=[...(item.facts||[])];
    facts.forEach(f=>addRate(...f));
    for (const source of materials) {
      const text=source.text.replace(/％/g,'%').replace(/[^\S\n]+/g,' ').trim();
      if(!text)continue;
      const pattern=/按时签收率|准时签收率|按时送达率|准时送达率|准时率|按时率|履约率/;
      const metric=pattern.exec(text);
      if (!metric)continue;
      if (item.check==='threshold') {
        for (const clause of text.split(/[。！？\n]/)) {
          if(clause.length>260 || !/扩围|扩大|推广|扩展|达标|验收|门槛|阈值/.test(clause) ||
             /尚未|待定|未确定|待确认|举例|例如|不采用|不能确定/.test(clause))continue;
          const m=clause.match(/(?:按时签收率|准时签收率|按时送达率|准时送达率|准时率|按时率|履约率)[^\d。]{0,14}?(?:不低于|至少|达到|>=|≥|下限(?:为)?|门槛(?:为)?|阈值(?:为)?)\s*(\d+(?:\.\d+)?)\s*%/);
          if(m&&Number(m[1])>0&&Number(m[1])<=100)limits.set(m[1],{sentence:clause.trim(),source:source.name});
        }
      } else if(item.check==='rates'){
        const scope=periodOf(text);
        if (!scope || /模拟数据|假设数据|仅供举例|尚无数据|待填报/.test(text))continue;
        const tokens=[...text.matchAll(/医疗急送|园区配送/g)];
        for(let i=0;i<tokens.length;i++){
          const part=text.slice(tokens[i].index,tokens[i+1]?.index).split(/[。；;\n]/)[0].slice(0,110);
          if(/目标|假设|预计|未提供|不低于|至少|达到才|阈值|门槛|待定|下限|拟定|预测|[≥≤<>]/.test(part))continue;
          const m=part.match(/(?<![\d.-])(\d{1,3}(?:\.\d+)?)\s*%/);
          if(!m||Number(m[1])>100)continue;
          const value=Number(m[1]);
          const label=tokens[i][0];
          const period=periodOf(part.slice(0,m.index))||lastPeriod(text.slice(0,tokens[i].index))||scope;
          const localMetric=pattern.exec(part)?.[0]||metric[0];
          const fact=[period,localMetric,label,value,source.name];
          addRate(...fact);
          if(!facts.some(v=>JSON.stringify(fact)===JSON.stringify(v)))facts.push(fact);
        }
      }
    }
    if(item.check==='threshold'){
      if(limits.size===1){
        const v=[...limits.values()][0];
        return {answer:'扩围条件按本次补充口径执行。'+v.sentence+'。',reference:v.source};
      }
      return {reason:limits.size?'材料中的扩围阈值不一致。':'新增材料未说明扩围使用的指标及达标阈值。'};
    }
    item.facts=facts.slice(-40);
    for (const g of rates.values()){
      if(g.conflict)return {reason:'同一统计期出现不同数值，需补充采信口径。'};
      if('医疗急送' in g && '园区配送' in g){
        return {answer:g.period+'，医疗急送的'+g.metric+'为'+g.医疗急送+'%，园区配送为'+g.园区配送+'%。该比较仅适用于本期记录。',reference:[...g.sources].join('、')};
      }
    }
    return {reason:'补充材料仍缺少同一时期、同一指标下两类场景的可比数值。'};
  }

  function amend(html,items,followup) {
    const container=document.createElement('div');
    container.innerHTML=html;
    for (const item of items){
      const anchor=container.querySelectorAll('h1,h2,h3,h4,p')[item.index];
      const targets=anchor?.textContent.trim()===item.quote?[anchor]:[];
      if(!followup){
        if(!targets.length){
          item.reason='送审原句已变化，未覆盖当前正文。';item.fixable=false;
          item.needed='请提供该段当前内容和依据。';item.handling='保留原稿。';continue;
        }
        targets.forEach(p=>{p.textContent=item.after;});
      } else {
        // Keep intervening author edits. Add the evidence under its own heading.
        let count=0;
        const sections=[...container.querySelectorAll('h2,h3,h4')];
        for(const title of item.locations){
          const heading=sections.find(h=>h.textContent.trim()===title);
          if(!heading)continue;
          let marker=heading.nextElementSibling;
          while(marker && !/^H[1-4]$/.test(marker.tagName)){
            if(marker.textContent===item.after)break;
            marker=marker.nextElementSibling;
          }
          const p=document.createElement('p'); p.textContent=item.after;
          if(marker?.textContent===item.after)marker.replaceWith(p);
          else heading.after(p);
          count++;
        }
        if(count!==item.locations.length){
          item.reason='部分关联章节已变更，无法定位全部位置。';item.handling='保留手动编辑的章节，已将可定位的依据补入正文。';continue;
        }
      }
      item.awaitingReview=true;
    }
    return container.innerHTML;
  }

  const keyOf=(id,revision)=>'gkx-ui:report-quality:1:'+JSON.stringify([id,revision]);
  function connect(report,id,source) {
    const preview=report.reviewPreview;
    const step=preview?9000:1200, rewrite=preview?16000:5300;
    const key=keyOf(id,preview?'review-preview':report.revision || report.date || 'initial');
    const storage=()=>preview?sessionStorage:localStorage;
    const read=()=>{try{return JSON.parse(storage().getItem(key));}catch{return null;}};
    let saved=read();
    // A replay has its own session timeline and starts after two checks.
    if(preview && report.replayStart && saved?.replayStart!==report.replayStart){
      saved={replayStart:report.replayStart,start:Date.now()-2*step,original:source??report.html,tasks:[]};
      try {storage().setItem(key,JSON.stringify(saved));} catch {}
    }
    if (!saved) {
      // A report starts review when its draft is generated, including while its page is closed.
      const now=Date.now();
      const generatedAt=report.qualityStartedAt || report.date;
      const start=Number.isFinite(generatedAt) && generatedAt>0 ? Math.min(now,generatedAt) : now;
      saved={start,original:source ?? report.html ?? '',tasks:[]};
      try {storage().setItem(key,JSON.stringify(saved));} catch {}
    }
    const original=saved.original;
    const doc=document.createElement('template');
    doc.innerHTML=original;
    let initial;
    function at(time, attempt=1) {
      const job=saved.tasks.at(-1);
      const previous=saved.tasks.map(t=>t.previous);
      const task=previous.length+1;
      const s={task,base:job?.base,auto:true,round:1,version:version(task,1),issues:[],history:[],previous,replayStart:saved.replayStart,
        note:job?.note||'',materials:job?.materials||[],materialRefs:job?.materialRefs||[],checked:0,phase:'reviewing',html:job?.base||original};
      try {
        if (!job && !doc.content.textContent.trim()) {
          return {...s,phase:'incomplete',reason:'未读取到送审正文，请检查稿件。'};
        }
        // Reconstruct the submitted version at the user's decision, even on reload.
        const state=review(s,job,saved.skippedAt ?? time);
        if (saved.skippedAt != null && running(state)) {
          state.stoppedDuring=state.phase;
          state.phase='skipped';
          if (!state.history.some(row=>row.version===state.version)) {
            const open=state.issues.filter(item=>!item.resolved).map(item=>item.id);
            state.history.push({round:state.round,version:state.version,html:state.html,
              open,added:[],carried:[],resolved:[],checked:state.checked,verdict:'已终止'});
          }
        }
        return state;
      } catch (error) {
        // Retry the same snapshot without recording an extra review round.
        const timeout=error.name==='TimeoutError';
        if (timeout && attempt<3) return at(time,attempt+1);
        const reason=timeout?'同一轮审查连续三次超时。':'审查执行中断。';
        return {...s,phase:'incomplete',reason:reason+'已保留稿件和已有记录。'};
      }
    }
    function review(s,job,time) {
      const task=s.task;
      let start=job?.start??saved.start;
      if (!job && !initial) initial=findings(doc.content,report.title);
      const all=(job?.issues||initial).map(i=>({...i}));
      if(job){
        start+=continuationDelay;
        if(time<start){s.phase='continuing';s.issues=all;return s;}
        s.html=amend(s.html,all.filter(i=>i.candidate),true);
      }
      for(let r=1;r<=3;r++){
        s.round=r;s.version=version(task,r);
        s.checked=Math.min(6,Math.max(0,Math.floor((time-start)/step)));
        if (!job && r===2 && s.checked>=1) {
          const revised=document.createElement('template');
          revised.innerHTML=s.html;
          all.push(...findings(revised.content,report.title,r,all.length));
        }
        s.issues=all.filter(i=>job||r>1||Number(i.rule.slice(1))<=s.checked);
        if(s.checked<6){s.phase='reviewing';break;}
        const resolved=[];
        for(const i of all){
          if(i.awaitingReview && i.after && i.locations.length){
            const check=document.createElement('div');check.innerHTML=s.html;
            const hits=[...check.querySelectorAll('p')].filter(p=>p.textContent.trim()===i.after).length;
            if(hits>=i.locations.length){
              i.resolved=true;i.resolvedRound=r;i.awaitingReview=false;resolved.push(i.id);
            }
          }
        }
        const open=all.filter(i=>!i.resolved).map(i=>i.id);
        s.history.push({round:r,version:s.version,html:s.html,open,
          added:job?[]:all.filter(i=>i.introduced===r).map(i=>i.id),carried:r===1&&job?all.map(i=>i.id):[],
          resolved,verdict:open.length?'未通过':'通过'});
        if(!open.length){s.phase='passed';break;}
        const canFix=all.filter(i=>!i.resolved&&i.fixable&&!i.attempted);
        if(!canFix.length||r===3){s.phase='failed';break;}
        s.chosen=canFix.map(i=>i.id);
        start+=step*6+rewrite;
        if(time<start){s.phase='rewriting';break;}
        canFix.forEach(i=>i.attempted=true);
        s.html=amend(s.html,canFix,false);
      }
      return s;
    }
    let current,timer,heldAt=null;
    const subscribers=new Set();
    function tick(force=false){
      clearTimeout(timer);
      const disk=read();
      if(disk && (disk.tasks.length>saved.tasks.length ||
          (disk.tasks.length===saved.tasks.length && disk.skippedAt!=null && disk.skippedAt!==saved.skippedAt))){
        saved=disk;heldAt=null;force=true;
      }
      const next=at(heldAt ?? Date.now());
      const changed=force||!current||next.round!==current.round||next.checked!==current.checked||next.phase!==current.phase;
      current=next;
      if(changed)for(const fn of subscribers)fn(current);
      if(subscribers.size && heldAt===null && running(current))timer=setTimeout(tick,400);
    }
    function sync(event){if(event.key===key)tick(true);}
    return {
      submittedSource() { return saved.editorSource ?? original; },
      get(){return current || (current=at(Date.now()));},
      retry(){if (current?.phase==='incomplete') tick(true);},
      // Freeze the version while its confirmation is open. A dismissed prompt
      // never stores a pause, and a different tab can still deliver the report.
      requestStop(){
        if (heldAt!==null) return null;
        heldAt=Date.now();
        tick(true);
        if (!running(current)) {heldAt=null;return null;}
        return current;
      },
      cancelStop(){
        if (heldAt===null) return;
        heldAt=null;
        tick(true);
      },
      confirmStop(){
        if (heldAt===null || !running(current)) return false;
        const last=read();
        if (last && (last.tasks.length!==saved.tasks.length || last.skippedAt!=null)) {
          heldAt=null;tick(true);return false;
        }
        const next={...saved,skippedAt:heldAt};
        try {storage().setItem(key,JSON.stringify(next));}
        catch {throw Error('浏览器存储空间不足，未能保存当前版本。请继续审查或清理空间后重试。');}
        saved=next;
        heldAt=null;
        tick(true);
        return current.phase==='skipped';
      },
      subscribe(fn){
        subscribers.add(fn);window.addEventListener('storage',sync);
        if (current?.phase==='incomplete') fn(current);
        else tick(true);
        return ()=>{subscribers.delete(fn);if(!subscribers.size){clearTimeout(timer);window.removeEventListener('storage',sync);}};
      },
      continueWriting({ids,note='',files=[],materialRefs=[],editorSource,version:from}){
        const last=read();
        if(last && last.tasks.length!==saved.tasks.length)throw Error('已有新任务，请刷新后查看。');
        const s=at(Date.now());
        if(s.phase!=='failed'||s.version!==from)throw Error('当前版本已变更，请重新打开问题清单。');
        const pending=s.issues.filter(i=>!i.resolved);
        if(!pending.some(i=>ids.includes(i.id)))throw Error('请选择未解决的问题。');
        const materials=files.map(f=>({name:f.name,text:f.text||''}));
        if(note.trim())materials.push({name:'补充说明',text:note.trim()});
        if(!materials.some(f=>f.text.trim()))throw Error('请补充可读取的材料或说明。');
        const issues=pending.map(i=>{
          const item={...i,fixable:false,awaitingReview:false,candidate:false,resolved:false,resolvedRound:null,after:''};
          if(!ids.includes(i.id))return item;
          const result=evaluate(item,materials);
          if(result.answer){
            item.candidate=true;item.after=result.answer+'（依据：'+result.reference+'）';
            item.evidence='本次依据：'+result.reference+'。'+result.answer;
            item.handling='已补入关联内容，按原问题编号复查。';item.reason='';
          } else {
            item.reason=result.reason;
            item.handling='已核对新增材料，保留原判断边界，未替换已有正文。';
          }
          return item;
        });
        const previous={task:s.task,version:s.version,html:s.html,history:s.history,issues:s.issues,phase:s.phase,note:s.note,materials:s.materials,materialRefs:s.materialRefs};
        // Continue from the last review unless the author supplied a newer draft.
        const base = editorSource === (saved.editorSource ?? original) ? s.html : editorSource;
        const next={...saved,editorSource:editorSource===original ? undefined : editorSource,
          tasks:saved.tasks.concat({previous,base,issues,ids,start:Date.now(),note:note.trim(),materialRefs,materials:files.map(f=>f.name)})};
        try{storage().setItem(key,JSON.stringify(next));}
        catch{throw Error('浏览器存储空间不足，未创建续写任务，原稿已保留。');}
        saved=next;tick(true);
      }
    };
  }
  const running = s => ['continuing','reviewing','rewriting'].includes(s.phase);
  const delivered = s => s.phase === 'passed' || s.phase === 'failed' || s.phase === 'skipped';
  // The same three places are used for every revision and every round.
  function stages(s) {
    const returning=s.phase==='rewriting', continuing=s.phase==='continuing';
    const editing=returning||continuing, passed=s.phase==='passed', failed=s.phase==='failed', skipped=s.phase==='skipped';
    return [
      {key:'draft',title:'报告初稿',state:editing?'active':'done',
        status:returning?'退回修改':continuing?'正在续写':s.version},
      {key:'review',title:'质量审查',state:skipped?'skipped':editing?'pending':passed?'done':failed?'blocked':s.phase==='incomplete'?'incomplete':'active',
        status:skipped?'已终止':editing?(continuing?'待送审':'修改后重审'):passed?'已通过':failed?'未通过':s.phase==='incomplete'?'审查未完成':'第 '+s.round+' 轮审查'},
      {key:'final',title:'成稿',state:delivered(s)?'done':'pending',
        status:delivered(s)?'已交付':'待交付'}
    ];
  }
  window.QualityCycle={connect,stages,running,delivered};
})();
