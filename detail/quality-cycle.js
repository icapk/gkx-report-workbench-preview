// 初稿写完后自动质审一次。问题留给用户在报告里逐条处理，不自动改写，也不多轮复查。
(() => {
  'use strict';
  const levels={高:5,中:3,低:1};
  // 自定义规则跟着用户走，不属于某一份报告。改动从下一次审查开始生效。
  const rulesKey='gkx-ui:review-rules:v1';
  const seeds=[
    {id:'c1',name:'绝对化表述',avoid:'全国领先',expect:'具备较好基础',level:'中',enabled:true},
    {id:'c2',name:'业务表达',avoid:'国际一流',expect:'较为完善',level:'中',enabled:true}
  ];
  let exampleRules=null;
  const customRules={
    useExample(){exampleRules=structuredClone(seeds);},
    get(){
      if(exampleRules)return structuredClone(exampleRules);
      try{const list=JSON.parse(localStorage.getItem(rulesKey));if(Array.isArray(list))return list;}catch{}
      return structuredClone(seeds);
    },
    set(list){
      if(exampleRules)exampleRules=structuredClone(list);
      else localStorage.setItem(rulesKey,JSON.stringify(list));
    }
  };
  const terms=rule=>rule.avoid.split(/[、，,；;\n]/).map(s=>s.trim()).filter(Boolean);
  const typeOf=id=>window.GkxQR2Data.rules.find(rule=>rule[0]===id)[1];

  // 示例语料。句子完全一致才命中，避免把别的报告里的结论带进来。
  // [原句, 审查项, 重要程度, 标题, 改写意见, 推荐改写（没有就是缺依据）, 需要补充的依据]
  const battery=[
    ['国内已有企业完成固态电池装车测试，已经具备量产条件。','S1','高','量产判断与核心结论不一致',
      '核心结论写明扩产还要看连续多批的良率、成本与可靠性，这里却直接判断已具备量产条件。两处说法需要统一。',
      '国内已有企业完成固态电池装车测试，是否具备量产条件仍待连续批次的良率、成本和可靠性记录确认。'],
    ['新增设备的价值可用减少的报废、返工和停线损失衡量。','S2','中','设备价值未扣除投入成本',
      '只计算减少的损失会高估设备价值。应扣除设备投入和运维成本后再比较。',
      '新增设备的价值按减少的报废、返工和停线损失，扣除设备投入与运维成本后的净额衡量。'],
    ['若既有验证未覆盖目标工况，先补做验证，再决定是否交付试用。','S3','中','引用未直接支持这条建议',
      '所引资料是一篇装车报道，没有涉及工况验证与交付顺序，不能作为这条建议的依据。','',
      '补充说明工况验证要求的标准、客户协议或测试规程，并更换引用。'],
    ['未获确认的支持可先计入现金流。','S1','中','政策资金的处理口径前后不一致',
      '财务测算要求只计入已确认的资金，这里把未确认的政策支持提前计入现金流。',
      '未获确认的支持暂不计入现金流，待兑现后再列入。','','地方政策应分别核实'],
    ['若良率改善依赖额外筛选，或可靠性问题反复出现，应暂停扩大批量，先复核异常原因及整改效果。','S2','低','良率的计算口径未说明',
      '额外筛选会抬高最终良率。应写明按直通率计算，避免不同批次的数据无法比较。',
      '良率按直通率计算，经额外筛选才合格的产品单独列示。若良率改善依赖额外筛选，或可靠性问题反复出现，应暂停扩大批量，先复核异常原因及整改效果。'],
    ['2026 年 8 月，央视网报道了国内首例公开的硫化物全固态电池装车运行。','S3','低','缺少可回查的测试记录',
      '来源是公开报道摘录，没有给出车型、测试条件和原始记录，无法回查。','',
      '补充企业披露的测试报告，或第三方检测记录。'],
    ['准固态样品与全固态样品的测试条件不同，应分别列出。','S1','低','同一类电池的名称前后不统一',
      '前文把这类电池称为“半固态”，这里写成“准固态”，容易被看成另一类产品。应统一名称。',
      '半固态样品与全固态样品的测试条件不同，应分别列出。'],
    ['示例样本共 20 家企业，其中材料企业 8 家、电芯企业 7 家、设备企业 6 家。','S2','高','分项合计与总数不符',
      '三类企业合计 21 家，与总数 20 家不符。可能是总数有误，也可能有企业被重复计入。','',
      '核对企业名单，确认总数和各类企业的数量。'],
    ['示例样本的专利申请由 400 件增至 500 件，增长 20%。','S2','中','增长率计算有误',
      '按 400 件增至 500 件计算，增长率应为 25%。',
      '示例样本的专利申请由 400 件增至 500 件，增长 25%。'],
    ['示例产线本批交付 2 MWh，上一批交付 1500 kWh。','S2','低','同一指标的单位不统一',
      '两批交付量分别使用 MWh 和 kWh，不便于直接比较。应统一单位。',
      '示例产线本批交付 2 MWh，上一批交付 1.5 MWh。'],
    ['该电池已通过全工况耐久验证。','S3','高','引用内容与正文说法不符',
      '所引报道只介绍了装车运行，并写明没有提供全工况耐久复验记录，不能支持“已通过”的说法。',
      '该电池已完成装车运行，公开报道未提供全工况耐久复验记录。'],
    ['据行业机构统计，全固态电池的平均单位成本已连续三年下降。','S3','中','外部数据没有标注来源',
      '这句话引用了行业统计，但没有写明机构名称、统计年份，也没有加引用，无法回查。','',
      '补充统计机构、报告名称和发布时间，并在句末加上引用。']
  ];

  /* 审查一份正文。rows：[{p,chapter,text}]，引用按钮等不可改的内容由调用方换成等长的换行。
     first：初稿自动审查，示例里带一条“送审后原文已改动”的意见。 */
  function inspect(rows,{title='',rules=[],first=false}={}) {
    const items=[], used=new Set();
    function add(row,before,rule,level,name,reason,after,needed='',extra={}) {
      const at=row.text.indexOf(before);
      const key=row.p+'|'+before+'|'+rule;
      if(used.has(key))return;
      used.add(key);
      items.push({p:row.p,chapter:row.chapter,at,before,source:row.text,rule,type:typeOf(rule),level,weight:levels[level],
        title:name,reason,after:after||null,needed,...extra});
    }
    const starts=text=>rows.find(row=>row.text.trim().startsWith(text));
    const field=name=>rows.find(row=>row.chapter===name && !row.text.trim().startsWith('本章回答'));
    const whole=(row,...rest)=>row && add(row,row.text.trim(),...rest);

    if(rows.some(row=>row.text.includes('固态电池'))) for(const [before,rule,level,name,reason,after,needed,anchor] of battery) {
      const row=rows.find(r=>r.text.includes(anchor||before));
      if(row && after && row.text.includes(after))continue;     // 改写稿里可能包含原句，已经改好的不再报
      if(row && (!anchor || first && !row.text.includes(before)))add(row,before,rule,level,name,reason,after,needed);
    }
    if(rows.some(row=>row.text.includes('医疗急送')&&row.text.includes('园区配送'))) {
      whole(starts('首批试点宜优先选择'),'S1','高','摘要未回应试点优先次序',
        '研究目标要求比较两个场景的优先次序。摘要分别列出核查重点，未说明先试哪一类。',
        '试点优先次序取决于现有记录。能追溯急件签收、具备地面接续能力的线路，优先试点医疗急送。订单连续、交接点固定的线路，优先试点园区配送。若两类条件均不具备，先补齐配送记录。');
      const conclusion=starts('先检查试点单位能否提供'), plan=field('实施条件与验证方法')||field('落地方案');
      whole(conclusion,'S2','中','两类场景缺少同期签收率',
        '现有材料列出了核查指标，缺少同一统计期的实际签收记录，无法比较两类场景的履约表现。','',
        '补充同一统计期、同一口径下，医疗急送和园区配送各自的按时签收率。');
      if(plan!==conclusion)whole(plan,'S3','中','扩大试点的条件没有依据',
        '报告提出根据签收表现扩大试点，但所引资料没有给出达标条件，不能代替业务方设定。','',
        '补充扩大试点的条件，例如按时签收率下限和地面改派演练要求。');
    } else if(/新能源汽车/.test(title) && field('全国竞争格局') && field('区域对标')) {
      whole(field('全国竞争格局'),'S2','高','行业集中度缺少计算口径',
        '本章要求判断市场集中程度，正文只介绍了比较方法，没有写明份额怎么算。',
        '以同期国内新能源乘用车零售量为统一口径，比较前五家企业合计份额的变化。现有材料未提供各企业同口径销量，暂不能判断市场集中度是否上升。');
      whole(field('区域对标'),'S1','中','区域比较与全国格局说法重复',
        '区域对标与全国竞争格局沿用了同一句文字，未区分产业布局与消费市场。',
        '生产端按整车产地比较产量，消费端按车辆注册地比较新增登记量。现有资料缺少同一时期的两组区域数据，暂不据此排序区域市场。');
    } else {
      const row=rows.find(r=>/应先从会话材料中提取|应统一对象类型、统计时点|建议先选择一个可验证的判断|再核实这些描述/.test(r.text));
      whole(row,'S3','中','章节缺少可回查的依据',
        '「'+row?.chapter+'」只描述了研究方法，没有引用能支持判断的材料。',
        '现有材料尚不足以对「'+row?.chapter+'」作出确定判断。需补充同一统计期、同一范围的原始记录，核对后再给出比较结论。');
    }

    const counts=new Map();
    for(const row of rows) {
      const sentences=[...row.text.matchAll(/[^。！？\n]+[。！？]?/g)].map(m=>m[0].trim()).filter(Boolean);
      for(const sentence of sentences) {
        const blank=sentence.match(/【(?:待填|待补充|请填写)[^】]*】|\{\{[^{}]+\}\}|（待补充）/);
        if(blank)add(row,sentence,'S1','高','正文尚未填写','这里还留有占位文字“'+blank[0]+'”，前后文没有对应内容。','','用核实过的内容替换占位文字。');
        for(const m of sentence.matchAll(/((?:首批|第二批|第三批)(?:试点|验证|试用|项目)?(?:拟|计划|预计)?(?:覆盖|纳入|选择))\s*(\d+)\s*(个场景|家企业|个项目)/g)) {
          const key=m[1]+m[3], other=counts.get(key);
          if(!other)counts.set(key,{chapter:row.chapter,number:m[2],phrase:m[0]});
          else if(Number(other.number)!==Number(m[2]))add(row,sentence,'S1','中','前后文数量不一致',
            '「'+other.chapter+'」写的是“'+other.phrase+'”，这里写的是“'+m[0]+'”。','','核实实际数量，再统一两处表述。');
        }
        for(const rule of rules) {
          if(!rule.enabled)continue;
          const words=terms(rule).filter(word=>sentence.includes(word));
          if(!words.length)continue;
          const after=rule.expect?words.reduce((text,word)=>text.replaceAll(word,rule.expect),sentence):'';
          const key=row.p+'|'+sentence+'|'+rule.id;
          if(used.has(key))continue;
          used.add(key);
          items.push({p:row.p,chapter:row.chapter,at:row.text.indexOf(sentence),before:sentence,source:row.text,
            rule:rule.id,type:rule.name,custom:true,level:rule.level,weight:levels[rule.level],
            title:'出现了应避免的表达“'+words.join('”“')+'”',
            reason:'规则「'+rule.name+'」要求避免这一表达'+(rule.expect?'，建议改为“'+rule.expect+'”。':'。规则没有给出预期表达，请自行修改。'),
            after:after||null,needed:after?'':'改用符合规则的表达。'});
        }
      }
    }
    return items.sort((a,b)=>b.weight-a.weight||a.p-b.p||a.at-b.at);
  }
  // 已采纳、已处理的不扣分，其余（包括已忽略）按重要程度扣分。
  const score=items=>Math.max(0,100-items.reduce((sum,x)=>sum+(x.state==='applied'||x.state==='handled'?0:x.weight),0));

  function rowsOf(content) {
    let chapter='',p=0;
    return [...content.querySelectorAll('h1,h2,h3,h4,p')].flatMap(el=>{
      if(el.tagName!=='P'){chapter=el.textContent.trim();return [];}
      const copy=el.cloneNode(true);
      copy.querySelectorAll('[data-source],button').forEach(part=>{part.textContent='\n'.repeat(part.textContent.length);});
      return [{p:p++,chapter,text:copy.textContent}];
    });
  }

  const keyOf=(id,revision)=>'gkx-ui:report-quality:2:'+JSON.stringify([id,revision]);
  function connect(report,id,source) {
    if(report.reviewCase)customRules.useExample();
    const preview=report.reviewPreview;
    const total=window.GkxQR2Data?.rules.length||3, step=preview?9000:2400;
    const key=keyOf(id,preview?'review-preview':report.revision || report.date || 'initial');
    const storage=()=>preview?sessionStorage:localStorage;
    const read=()=>{try{return JSON.parse(storage().getItem(key));}catch{return null;}};
    let saved=read();
    // A replay has its own session timeline and starts after the first check.
    if(preview && report.replayStart && saved?.replayStart!==report.replayStart){
      saved={replayStart:report.replayStart,start:Date.now()-step,original:source??report.html,rules:customRules.get()};
      try {storage().setItem(key,JSON.stringify(saved));} catch {}
    }
    if (!saved) {
      // A report starts review when its draft is generated, including while its page is closed.
      const now=Date.now();
      const generatedAt=report.qualityStartedAt || report.date;
      const start=Number.isFinite(generatedAt) && generatedAt>0 ? Math.min(now,generatedAt) : now;
      saved={start,original:source ?? report.html ?? '',rules:customRules.get()};
      // 旧版的多轮审查可能已经交付 v1.1 或更高版本。沿用其版本号，避免把已有草稿误判成上一轮的旧稿。
      if(!preview)try{
        const identity=JSON.stringify([id,String(report.revision || report.date || 'initial')]);
        const draft='gkx-writing-detail:draft:v1:'+identity;
        const version=localStorage.getItem(draft+':version');
        if(version && /^v\d+\.\d+$/.test(version) && localStorage.getItem(draft)!==null)saved.version=version;
        const previous=JSON.parse(localStorage.getItem('gkx-ui:report-quality:1:'+identity));
        if(previous?.tasks?.length){
          saved.previous=previous.tasks.map(t=>t.previous).filter(Boolean);
          saved.original=previous.tasks.at(-1).base || saved.original;
          saved.version ||= 'v'+(previous.tasks.length+1)+'.0';
        }
      }catch{}
      try {storage().setItem(key,JSON.stringify(saved));} catch {}
    }
    const original=saved.original, version=saved.version || 'v1.0';
    const doc=document.createElement('template');
    doc.innerHTML=original;
    let found;
    function at(time) {
      const s={task:1,round:1,version,issues:[],history:[],previous:saved.previous||[],replayStart:saved.replayStart,
        materials:[],materialRefs:[],checked:0,total,percent:0,score:null,phase:'reviewing',html:original};
      try {
        if (!doc.content.textContent.trim())return {...s,phase:'incomplete',reason:'未读取到送审正文，请检查稿件。'};
        s.checked=Math.min(total,Math.max(0,Math.floor(((saved.skippedAt ?? time)-saved.start)/step)));
        s.percent=Math.round(s.checked/total*100);
        if(s.checked<total){
          if(saved.skippedAt==null)return s;
          s.phase='skipped';
        } else {
          found||=inspect(rowsOf(doc.content),{title:report.title,rules:saved.rules||[],first:true}).map((x,i)=>({...x,
            id:'ISS-'+String(i+1).padStart(2,'0'),resolved:false,location:x.chapter,locations:[x.chapter],quote:x.before,
            suggestion:x.after||x.needed,evidence:x.reason,summary:x.title,impact:''}));
          s.phase='done';s.issues=found;s.score=score(found);
        }
        s.history=[{round:1,version,html:original,open:s.issues.map(x=>x.id),added:s.issues.map(x=>x.id),carried:[],resolved:[],
          checked:s.checked,verdict:s.phase==='done'?s.score+' 分':'已停止'}];
        return s;
      } catch (error) {
        console.error(error);
        return {...s,phase:'incomplete',reason:'审查执行中断。已保留稿件和已有记录。'};
      }
    }
    let current,timer,heldAt=null;
    const subscribers=new Set();
    function tick(force=false){
      clearTimeout(timer);
      const disk=read();
      if(disk && disk.skippedAt!=null && disk.skippedAt!==saved.skippedAt){
        saved=disk;heldAt=null;force=true;
      }
      const next=at(heldAt ?? Date.now());
      const changed=force||!current||next.checked!==current.checked||next.phase!==current.phase;
      current=next;
      if(changed)for(const fn of subscribers)fn(current);
      if(subscribers.size && heldAt===null && running(current))timer=setTimeout(tick,400);
    }
    function sync(event){if(event.key===key)tick(true);}
    return {
      submittedSource() { return original; },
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
        if (last && last.skippedAt!=null) {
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
      }
    };
  }
  const running = s => s.phase==='reviewing';
  // 停止审查后也直接交付当前稿件。
  const delivered = s => s.phase==='done' || s.phase==='skipped';
  function stages(s) {
    const skipped=s.phase==='skipped', done=s.phase==='done', failed=s.phase==='incomplete';
    return [
      {key:'draft',title:'报告初稿',state:'done',status:s.version},
      {key:'review',title:'质量审查',state:skipped?'skipped':done?'done':failed?'incomplete':'active',
        status:skipped?'已停止':done?s.score+' 分':failed?'审查未完成':'已完成 '+s.percent+'%'},
      {key:'final',title:'成稿',state:delivered(s)?'done':'pending',status:delivered(s)?'已交付':'待交付'}
    ];
  }
  window.QualityCycle={connect,stages,running,delivered,inspect,score,levels,terms,customRules};
})();
