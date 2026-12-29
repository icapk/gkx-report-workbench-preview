// 本地预览的审查规则。只读正文文本，不拼接或执行文稿中的 HTML。
(() => {
  'use strict';
  const standards = [
    ['文字规范','常见错别字、重复用字'],
    ['语法规范','连续重复的词语'],
    ['格式规范','重复标点和异常空格'],
    ['内容一致性','同一批次的场景、企业或项目数量'],
    ['内容完整性','正文中未填写的占位内容']
  ];
  const defaults = [
    {name:'绝对化表述规范',keys:['全国领先'],method:'replace',replacement:'具备较好基础',enabled:true},
    {name:'业务表达规范',keys:['国际一流'],method:'replace',replacement:'较为完善',enabled:true}
  ];
  const methods = {replace:'固定替换',delete:'删除',rewrite:'AI 改写（示例）',prompt:'仅提示'};
  const phrases = new Map(Object.entries({
    '全国领先':'具备较好基础','国际一流':'较为完善','高质量发展':'稳步发展','绝对领先':'具备一定优势',
    '进一步进一步':'进一步','紧急':'急需','最先进':'较为成熟'
  }));
  const checks = [
    [/([。，；：、])\1+/g, 2, '标点符号错误', m=>m[1], '连续使用了相同的标点。'],
    [/转运时问|测试时问|验收时问|试用时问/g, 0, '错别字', m=>m[0].replace('时问','时间'), '表示时长或时点时应使用“时间”。'],
    [/发发展|验验证|研研究|建建议/g, 0, '文字重复', m=>m[0].slice(1), '同一个字重复出现。'],
    [/(进一步|已经|需要|能够|进行|建议|可以|持续|通过|计划|主要|分别)\1+/g, 1, '词语重复', m=>m[1], '同一词语连续出现，建议保留一处。'],
    [/(?<=[\u4e00-\u9fff]) {2,}(?=[\u4e00-\u9fff])/g, 2, '多余空格', ()=>'', '中文连续文字中有多处空格。'],
    [/【(?:待填|待补充|请填写)[^】]*】|\{\{[^{}]+\}\}|（待补充）/g, 4, '正文尚未填写', null, '请用核实过的内容替换占位文字。']
  ];
  // 每个锚点使用原始段落内的 UTF-16 偏移。引用等受保护节点由调用方屏蔽，长度保持不变。
  function quality(rows,rules=[]) {
    const result=[], counts=new Map();
    for(const {p,chapter,text} of rows) {
      const add=(at,before,spec)=>result.push({p,chapter,at,before,kind:'basic',state:'pending',...spec});
      for(const [re,standard,title,replace,reason] of checks) {
        for(const m of text.matchAll(re)) {
          add(m.index,m[0],{title,type:standards[standard][0],after:replace?.(m)??null,reason});
        }
      }
      for(const m of text.matchAll(/((?:首批|第二批|第三批)(?:试点|验证|试用|项目)?(?:拟|计划|预计)?(?:覆盖|纳入|选择))\s*(\d+)\s*(个场景|家企业|个项目)/g)) {
        const key=m[1]+m[3], other=counts.get(key), at=m.index+m[0].indexOf(m[2]);
        if(!other) counts.set(key,{p,chapter,at,before:m[2],phrase:m[0]});
        else if(Number(other.before)!==Number(m[2])) {
          add(at,m[2],{title:'前后文数量不一致',type:'内容一致性',after:null,other,phrase:m[0],
            reason:'请核实'+m[3].slice(1)+'数量，再统一两处表述。'});
        }
      }
      for(const rule of rules) if(rule.enabled) for(const key of rule.keys) {
        if(!key) continue;
        for(let at=text.indexOf(key);at>=0;at=text.indexOf(key,at+key.length)) {
          const after=rule.method==='delete'?'':rule.method==='replace'?rule.replacement:
            rule.method==='rewrite'?phrases.get(key):null;
          add(at,key,{kind:'business',title:'命中业务禁用词',type:rule.name,method:rule.method,
            after:after===key?null:after??null,
            reason:'规则“'+rule.name+'”要求'+methods[rule.method]+'。'+
              (rule.method==='rewrite'?(rule.instruction||'')+(after?'请核对示例措辞。':'暂无可靠建议，请人工修正。'):'')});
        }
      }
    }
    return result.sort((a,b)=>Number(!!b.other)-Number(!!a.other)||a.p-b.p||a.at-b.at);
  }
  const qualityScore=issues=>Math.max(0,100-issues.filter(x=>x.kind==='basic').length*2);
  const focus=[
    ['证据支撑','关键数据和预测能否追溯到依据'],
    ['论证逻辑','判断是否遗漏前提或混淆因果'],
    ['结论严谨性','建议是否明确适用范围和例外']
  ];
  const bands = {
    high:['高风险','支撑不足',45], mid:['中风险','部分支撑',75], low:['低风险','支撑充分',95]
  };
  // 示例语料只在原句完全匹配时使用，避免把其他报告中的结论带入当前文稿。
  const cases = new Map([
    ['完成中试验证的固态电池适合先做小批试用。', [
      0,'high','中试通过能否支持小批试用','中试验证只能说明特定条件下的表现。还需核对客户工况、安全要求和批次记录，才能判断是否适合交付试用。',
      '完成中试验证的固态电池，在客户工况和安全要求得到验证后，可先开展小批试用。']],
    ...['单一场景','两个典型场景'].map(scope=>['固态电池通过中试验证后，建议先在'+scope+'开展小批试用。',[
      0,'high','试用场景的选择缺少依据','原句没有说明如何从中试记录判断所选场景具备试用条件。建议将工况和安全验证作为前提。',
      '固态电池通过中试验证后，建议先核对目标工况和安全记录，再在符合条件的场景开展小批试用。']]),
    ['国内已有企业完成固态电池装车测试，已经具备量产条件。',[
      1,'high','装车测试不能直接证明量产能力','装车测试是应用验证的一步，尚需核对连续批次的良率、成本和可靠性记录。',
      '国内已有企业完成固态电池装车测试，量产条件仍需结合多批次良率、成本和可靠性记录评估。']],
    ['试用前，企业与客户应共同确认目标工况、安全要求和退出条件。',[
      1,'mid','确认条件后如何决定试用','这句话列出了双方需要确认的事项，还应说明哪些情况会阻止交付，便于执行人员做决定。',
      '试用前，企业与客户应共同确认目标工况、安全要求和退出条件。任一条件未达成时，应暂缓交付。']],
    ['建议管理层先批准边界明确的小批验证计划，约定应用场景、验收标准与退出条件。',[
      2,'mid','验证计划的批准条件不明确','建议把确认验收标准和退出条件放在批准之前，避免在边界尚未明确时启动验证。',
      '建议管理层在应用场景、验收标准与退出条件明确后，再批准小批验证计划。']],
    ['拟进入重点清单的企业需附一条可复查的入选依据。',[
      0,'mid','单条依据能否支持入选','可复查不等于足以证明服务能力。还需说明证据与入选标准的对应关系，并核对履约记录。',
      '拟进入重点清单的企业需提供可复查的依据，说明其与入选标准的对应关系，并接受履约记录核验。']],
    ['未来三年我国人工智能产业增速将持续保持在30%以上。',[
      0,'high','量化预测缺乏充分依据','需说明增速预测的基期、统计口径和连续三年的测算依据。',
      '未来三年我国人工智能产业有望保持增长，具体增速仍需结合市场需求及产业发展情况评估。']],
    ['所有具备算力资源的地区均能够形成显著的人工智能产业竞争优势。',[
      1,'mid','区域竞争优势的判断过于绝对','算力资源只是影响竞争力的因素之一，人才和应用需求也会影响结果。',
      '算力资源可为人工智能产业发展提供支撑，但地区竞争优势还取决于人才、创新生态及应用需求。']],
    ['应以扩大算力投资作为所有地区发展人工智能产业的首要举措。',[
      2,'mid','政策建议未区分区域条件','各地产业基础与需求不同，统一投资顺序可能造成资源闲置。',
      '各地区应结合现有产业基础、应用需求和资源禀赋确定算力投资的优先级。']]
  ]);
  // Fill missing proposals on both new opinions and the active, locally saved review.
  // Qualify a claim without inventing citations, numbers or verification results.
  function withProposal(item) {
    const text=item.before;
    if(item.after || !['pending','ignored'].includes(item.state) || item.fragment || !text || text.length<8)return item;
    const revised=text
      .replace('建议先选择一个可验证的判断，明确需要的证据、可接受的结果和调整决定的条件。',
        '建议先选定一项可验证的判断，列明证据来源和验收标准，并明确哪些结果会改变决策。')
      .replace('向目标读者呈现结论时，应说明判断适用的范围。','报告应说明结论适用的对象、条件和时间范围。')
      .replace('应先从会话材料中提取直接描述，再核实这些描述能否支持本节的判断。',
        '本节应逐项列出判断所依据的原始记录，并注明哪些内容仍待核实。');
    if(revised!==text)return {...item,after:revised};
    const caveat=item.type===focus[1][0]?'两者的因果关系仍需进一步验证。':
      item.risk?'具体数值仍需结合预测基期和统计口径核实。':
      item.citations?'这一判断仅适用于所引资料覆盖的对象和时段。':'这一判断仍需对照原始材料核实。';
    if(text.includes(caveat))return item;
    return {...item,after:text+(/[。！？.!?]$/.test(text)?'':'。')+caveat};
  }
  function assess(point,edits) {
    const {before:text,fragment,citations}=point;
    const previous=edits?.find(x=>!x.invalid&&!x.undone&&x.p===point.p&&x.at===point.at&&x.applied===text);
    const result=(i,risk,title,reason,after,state='pending')=>withProposal({
      ...point,type:focus[i][0],risk,title,reason,after,state
    });
    if(previous) {
      const dimension=Math.max(0,focus.findIndex(([name])=>name===previous.type));
      if(previous.custom||!previous.risk)return result(dimension,null,'改写后的观点仍需核验',
        '本次修改调整了表述，仍需确认原始材料能否支持这一判断。',null);
      return result(dimension,'low',previous.type+'已按建议调整',
        '本次复审与第 '+previous.round+' 轮采纳的建议一致。请在交付前核实文中引用的事实。',null,'pass');
    }
    if(fragment || text.length<8) return result(2,null,'需要结合完整语句核验',
      '这条观点的上下文不足，暂时无法给出可靠的改写建议。',null);
    const sample=cases.get(text);
    if(sample) return result(...sample);
    const absolute=/所有|必然|必定|一定会|绝对|毫无疑问|均能够|唯一|全部|一定能/;
    if(absolute.test(text)&&!/(不|未|非)(一定|必然|必定|绝对|全部|所有)/.test(text)) {
      return result(1,'mid','结论是否适用于所有情况','这句话使用了“'+text.match(absolute)[0]+'”，请核对例外条件，并限定结论适用的范围。',
        text.replace(absolute,word=>({所有:'符合条件的',全部:'符合条件的',唯一:'主要',毫无疑问:'根据现有材料',绝对:'相对',均能够:'有望',一定能:'有望'})[word]||'可能'));
    }
    if(/(?:预测|未来|增速|有望|将达到|预计)/.test(text)&&/\d/.test(text)) {
      return result(0,citations?'mid':'high','量化预测需要可核实的依据',
        '请核对预测基期、测算口径和适用范围。'+(citations?'本段已有引用，还需核实其是否直接支持这一数值。':'本段没有关联引用。'),
        /将(?:持续|达到|超过|保持)/.test(text)?text.replace('将','预计将'):null);
    }
    if(/导致|因此|由此可见|从而|必将/.test(text)) return result(1,'mid','因果关系是否成立',
      '请排除其他影响因素，区分相关性与因果关系。',text.includes('导致')?text.replace('导致','可能导致'):null);
    if(/建议|适合|可以|应当|应先|需要|需附/.test(text)&&!/(?:条件|前提|若|如果|前，|后，|仅限|范围内)/.test(text)) {
      return result(2,'mid','建议的适用条件有待明确','请明确执行前提、适用对象和暂停条件，避免将局部经验直接推广。',
        '在适用范围和执行条件得到确认后，'+text);
    }
    if(citations&&/条件|前提|若|如果|仅限|范围内/.test(text)) {
      return result(2,null,'请核对文中引用与限定条件','本段包含限定条件和引用标记，仍需核对引用是否直接支持这条判断。',null);
    }
    return result(0,null,'需要核实观点依据','请核对本段判断与支撑材料的对应关系。当前规则无法可靠评定，建议人工核验。',null);
  }
  function scores(items,base,full) {
    if(!full || !items.length || items.some(x=>!bands[x.risk]))return {base,opinion:null,total:null};
    const opinion=Math.round(items.reduce((sum,x)=>sum+bands[x.risk][2],0)/items.length);
    return {base,opinion,total:Math.round(base*.4+opinion*.6)};
  }
  window.ReviewEngine={standards,defaults,methods,quality,qualityScore,focus,bands,assess,withProposal,scores};
})();
