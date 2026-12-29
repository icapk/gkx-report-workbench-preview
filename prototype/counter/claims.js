// Does a sentence draw a conclusion? One reading of every sentence, shared by the key-point highlights,
// the suggested sentences and the selection toolbar, so the three never disagree.
//   claim  someone could disagree with it   ("凭什么这么说？")  -> the opposing agent challenges it
//   fact   it reports an event or a number  ("哪来的？")        -> check its source
//   note   it explains the report itself, the basics or a term  -> nothing to challenge
// In the product the writing agent labels each sentence while it writes, and the labels are saved with the
// report. This sample keeps hand-checked labels for its own text. Edited or unknown sentences are read by
// their wording. Anything uncertain counts as a claim: turning a reader away by mistake is the worse error.
(() => {
  'use strict';
  const WHY = {
    scope:'它在说明报告怎么分类、怎么取材，没有对错可挑。',
    count:'它在说明数据怎么统计，没有对错可挑。',
    basics:'它在介绍基本情况，没有对错可挑。',
    term:'它在解释一个词的意思，没有对错可挑。',
    limit:'它在说明哪些还不能下结论，已经留了余地。',
    aim:'它在说明要研究什么，还没有给出答案。',
    ask:'它在提问，还没有给出答案。',
    lead:'它只是承上启下。',
    todo:'这里还没写完，写进结论以后再检验。',
    fact:'要核对真假，看它的出处。'
  };
  // Hand-checked labels: 固态电池产业发展研究（示例）.
  const LABELS = new Map([
    ['成分未披露的样品单列，暂不归类。','scope'],
    ['后续路线研判只采用能够追溯到具体产品的证据。','scope'],
    ['总部所在地仅用于说明组织关系。','scope'],
    ['上游提供电解质和电极材料，中游完成电芯制备与测试，下游按具体使用条件验证电芯或电池系统。','basics'],
    ['签约、在建、试产和交付对应不同阶段。','basics'],
    ['以技术成熟度评估（TRL）记录已通过的测试、验证环境和未覆盖条件。','count'],
    ['以客户验收且可追溯的实际交付观察需求。','count'],
    ['缺少原始测试记录时，保留待核验项，不给出具体等级。','limit'],
    ['缺少实施细则时，只列出待核实条件，暂缓测算补贴收益。','limit']
  ]);

  const QUESTION = /[?？][”’」』）)]*$/, RHETORICAL = /^(?:难道|岂|怎能|何尝|谁能)/;
  const TODO = /待(?:收集|补充|补齐|填写|确认|定)[。.]?$|请填写|此处填写|请在此|\{\{|【(?:行业|目标|主题|产业|研究|时间|项目|企业|对象|地域|待填)[^】]*】/;
  const FIELD = /^(?:本章(?:回答|要求|目标|任务|说明)|研究(?:主题|目标|范围|对象|问题|方法|维度|背景|目的)|报告(?:主题|类型|名称|标题|说明)|写作(?:补充)?(?:要求|说明|指令)|目标(?:读者|受众)|统计口径|数据来源|参考资料|时间范围|地域范围|关键词|作者|日期)\s*[：:]/;
  // Wording of the report template before real content is written.
  const PLAN = /向目标读者呈现结论时|应先从会话材料中提取|明确各方案的责任主体、验证指标|应统一对象类型、统计时点|需在一致口径下比较不同时点|应分别记录原文表述|先梳理现有条件、参与主体|分别梳理各环节的输入、产出|逐项区分已观察到的问题|可对照技术任务、验证环境|需要先明确计算周期、成本边界|可据此检查材料是否覆盖|建议先选择一个可验证的判断|当前首先需要明确|用于考察“|本节围绕“|本次会话(?:尚未|还缺)|会话材料《/;
  const LEAD = /^(?:下面|以下|下文|上文|前文|接下来)|(?:详?见|参见|如)(?:上|下)?(?:图|表|附录|附件)|^综上(?:所述)?[。，]?$/;
  const TERM = /是指|指的是|定义为|所称[^，。]{1,14}[，,]?指|(?:简|又|统)称(?:为)?/;
  const SELF = /^本(?:报告|文|研究|章|节|示例)(?!.{0,6}(?:认为|判断|建议|预计|发现|表明))/;
  // Words that take a side. They win over the record-keeping patterns below.
  const STANCE = /建议|认为|预计|预期|有望|意味着|表明|证明|可见|必然|必须|领先|落后|优势|短板|瓶颈|障碍|原因|优于|劣于|更|最(?!近|后|终|初)|难以|激烈|强劲|巨大/;
  const LIMIT = /(?:资料|材料|数据|记录|样本|信息)[^，。]{0,10}(?:不足以|缺少|不足|有限|不全)|(?:缺少|缺乏)[^，。]{0,8}(?:资料|材料|数据|记录|信息)/;
  const HOLD = /不足以|无法|不能|不给出|不作|暂不|暂缓|不做/;
  const COUNT = /单列|(?:另行|单独|分组|分别)(?:列示|展示|记录|统计)|(?:只|不|暂不)计入|归类|归集|口径(?:为|是|按|统一)|按[^，。]{1,20}(?:归类|归集|分类|划分|排列)|(?:按|使用)相同[^，。]{0,24}(?:比较|阶段|口径)/;
  const BASICS = /(?:由[^，。]{2,40}(?:组成|构成))|上游(?:为|是|提供)[^。]*下游/;
  const OPINION = new RegExp(STANCE.source + '|应当?(?!用)|需要?(?!求)|宜|优先|适合|值得|最好|不得|可(?:以|先|围绕|沿|考虑)|成熟|具备|劣势|关键|核心|重要|主要|首要|显著|明显|快速|迅速|大幅|持续|可行|有效|充分|突出|薄弱|不足|较[高低好差强弱快慢大小]|很|非常|唯一|首选|高于|低于|不如|相比|可能|将(?!于)|会(?!议|员|计)|趋势|未来|导致|带[来动]|推动|拉动|造成|源于|得益于|因为|由于|因此|所以|从而|使得|取决于|受制于|影响|决定|制约|说明(?!书|中)|反映|完全|一定|全面|处于|放缓|加大|只能|不能|无法');
  const NUMBER = /\d/;
  const EVENT = /(?:发布|印发|出台|开通|投产|签约|签署|成立|获批|建成|披露|公布|报道|召开|启动|上市|推出|实施)/;

  const note = what => ({kind:'note', what, why:WHY[what]});
  const claim = {kind:'claim', what:'', why:''};
  const fact = {kind:'fact', what:'fact', why:WHY.fact};
  function read(value) {
    const text = String(value ?? '').trim();
    const known = LABELS.get(text);
    if (known) return note(known);
    if (!text) return note('lead');
    if (TODO.test(text)) return note('todo');
    if (QUESTION.test(text)) return RHETORICAL.test(text) ? claim : note('ask');
    if (FIELD.test(text)) return note('aim');
    if (PLAN.test(text)) return note('todo');
    if (TERM.test(text)) return note('term');
    if (SELF.test(text)) return note(LIMIT.test(text) || HOLD.test(text) ? 'limit' : 'scope');
    if (LEAD.test(text)) return note('lead');
    if (LIMIT.test(text) && HOLD.test(text) && !STANCE.test(text.replace(/领先/g,''))) return note(/本报告|排名|判定|判断|等级/.test(text) ? 'limit' : 'count');
    if (!STANCE.test(text)) {
      if (COUNT.test(text)) return note('count');
      if (BASICS.test(text)) return note('basics');
    }
    if (OPINION.test(text)) return claim;
    return NUMBER.test(text) || EVENT.test(text) ? fact : claim;
  }
  // Offsets count from the start of the given text. A line break always ends a sentence.
  function sentences(value) {
    const text = String(value ?? ''), rows = [];
    for (const hit of text.matchAll(/[^。！？!?\n]+[。！？!?]*[”’」』）)]*/g)) {
      const words = hit[0].trim();
      if (!/\p{L}/u.test(words)) continue;
      const start = hit.index + hit[0].length - hit[0].trimStart().length;
      rows.push({text:words, start, end:start + words.length, ...read(words)});
    }
    return rows;
  }
  // The strongest reading in a passage decides: one conclusion is enough to challenge it.
  function passage(value) {
    const rows = sentences(value);
    return rows.find(row => row.kind === 'claim') || rows.find(row => row.kind === 'fact') || rows[0] || note('lead');
  }
  window.ReportClaims = {read, sentences, passage};
})();
