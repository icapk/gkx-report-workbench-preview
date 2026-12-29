// 对抗审查的本地示例规则。只读正文文本，不拼接或执行文稿中的 HTML。
// 质量审查的规则在 quality-cycle.js，写作阶段和报告页共用。
(() => {
  'use strict';
  const focus=[
    ['证据可靠性','关键事实、数据和预测能否追溯到依据'],
    ['逻辑严密性','判断是否遗漏前提或混淆因果'],
    ['适用边界','结论是否写明适用范围、条件和例外']
  ];
  // 每个维度按未解决意见里最高的风险取分，再按权重合计。
  const bands={high:['高风险',60],mid:['中风险',80],low:['低风险',95],none:['无风险',100]};
  const weights=[35,35,30];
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
      1,'mid','从确认条件到决定试用，中间缺少依据','这句话列出了双方要确认的事项，没有说明确认到什么程度才能交付。现有材料里也没有对应的判定标准，暂时无法给出改写。',
      null,'补充双方约定的判定标准，或说明哪些情况会阻止交付。']],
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
  function assess(point,accepted=[]) {
    const {before:text,fragment,citations}=point;
    const result=(i,risk,title,reason,after=null,needed='')=>({...point,type:focus[i][0],risk,title,reason,after,
      needed:after?'':needed||'补充能直接支持这条判断的材料，或缩小判断的范围。'});
    const done=accepted.find(x=>x.applied&&(x.applied===text||x.applied.includes(text)));
    if(done) {
      const i=Math.max(0,focus.findIndex(([name])=>name===done.type));
      return result(i,'low','引用的事实还需核对','表述已限定范围，支撑基本充分。交付前请再核对文中引用的事实。',null,'核对文中引用的事实。');
    }
    if(fragment || text.length<8)return result(2,'low','需要结合完整语句核对','这条观点较短，请结合上下文确认适用范围。');
    const sample=cases.get(text);
    if(sample)return result(...sample);
    const absolute=/所有|必然|必定|一定会|绝对|毫无疑问|均能够|唯一|全部|一定能/;
    if(absolute.test(text)&&!/(不|未|非)(一定|必然|必定|绝对|全部|所有)/.test(text)) {
      return result(2,'mid','结论是否适用于所有情况','这句话使用了“'+text.match(absolute)[0]+'”，没有给出例外条件。请限定结论适用的范围。',
        text.replace(absolute,word=>({所有:'符合条件的',全部:'符合条件的',唯一:'主要',毫无疑问:'根据现有材料',绝对:'相对',均能够:'有望',一定能:'有望'})[word]||'可能'));
    }
    if(/(?:预测|未来|增速|有望|将达到|预计)/.test(text)&&/\d/.test(text)) {
      return result(0,citations?'mid':'high','量化预测缺少可核实的依据',
        '没有说明预测基期、测算口径和适用范围。'+(citations?'本段已有引用，还需核实其是否直接支持这一数值。':'本段没有关联引用。'),
        /将(?:持续|达到|超过|保持)/.test(text)?text.replace('将','预计将'):null,'补充预测基期、测算口径和数据来源。');
    }
    if(/导致|因此|由此可见|从而|必将/.test(text))return result(1,'mid','因果关系是否成立',
      '这句话没有排除其他影响因素，可能把相关性当成了因果关系。',text.includes('导致')?text.replace('导致','可能导致'):null,'补充能排除其他因素的对比材料。');
    if(/建议|适合|可以|应当|应先|需要|需附/.test(text)&&!/(?:条件|前提|若|如果|前，|后，|仅限|范围内)/.test(text)) {
      return result(2,'mid','建议的适用条件不明确','没有说明执行前提、适用对象和暂停条件，容易把局部经验直接推广。',
        '在适用范围和执行条件得到确认后，'+text);
    }
    if(citations)return result(0,'low','请核对引用与判断的对应关系','本段已有引用，请核对它是否直接支持这条判断。');
    return result(0,'mid','观点缺少直接依据','本段没有关联引用，读者无法核对这条判断从何而来。',null,'补充支持这条判断的来源，并在句末加上引用。');
  }
  const settled=x=>x.state==='applied'||x.state==='handled';
  const round2=n=>Math.round(n*100)/100;
  // 单条审查的意见不计分。
  function debateScore(items) {
    if(!items.some(x=>!x.single))return null;
    return round2(risks(items).reduce((sum,[,level],i)=>sum+bands[level][1]*weights[i],0)/100);
  }
  const total=(quality,debate)=>quality==null||debate==null?null:round2(quality*.4+debate*.6);
  // 三个维度各自的风险等级，取该维度未解决意见里最高的一档。
  function risks(items) {
    return focus.map(([name])=>[name,['high','mid','low'].find(r=>items.some(x=>!x.single&&x.type===name&&!settled(x)&&x.risk===r))||'none']);
  }
  window.ReviewEngine={focus,bands,assess,settled,round2,debateScore,total,risks};
})();
