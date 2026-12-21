import {expertById} from "./expert-catalog.js?v=t1ui20261218";

export const OPTIONS = {
 '对比维度': ['产品与技术','市场份额','商业模式','客户群体'],
 '风险类型': ['市场','技术','合规','供应链'],
 '政策层级': ['国家级','省级','市级','区级'],
 '预测周期': ['未来 1 年','未来 3 年','未来 5 年'],
 '空间范围': ['中国为主，兼顾国外','全球','某省或某市']
};
// 产业研究专家的第一默认提示词取自需求 1.3（槽位用 [ ] 标记）；其余专家暂用第一条示例
export const DEFAULTS = {
 industry: '使用产业研究专家，生成一份《[起止年份][研究范围][产业名称]行业研究报告》。\n1. 产业对象：[纳入范围]都包括，报告中分别分析；[排除范围]不包括。\n2. 空间范围：[空间范围]。\n3. 时间范围：数据截止到最新可获取的数据，历史回看五年，预测到 2030 年。\n4. 分析目的：[分析目的]。\n5. 对象纳入规则、归属口径、比较对象、评价指标：没有特别要求，按专家的默认口径执行。\n按专家的固定流程执行：先完成数据盘点并把大纲给我确认，再逐章研究和写作，最后合并成完整报告。平台数据覆盖不到的地方补充公开资料并注明来源；仍然拿不到的，说明缺口，不要编造数字。'
};
export const TOPICS = ['低空经济','固态电池','人工智能','新能源汽车','生物医药','医疗器械','半导体','具身智能','储能','商业航天'];

// Keep the slot label even after filling — the value alone cannot recreate a control.
const slotPattern = /\[([^\[\]\n]{1,40})\]/g;
export function parseParagraph(text, topic = "") {
  return {parts:text.split(slotPattern).map((item, index) => {
    if (index % 2 === 0) return item;
    const auto = !!topic && ["产业名称","行业","产业"].includes(item);
    return {label:item, value:auto ? topic : "", auto};
  })};
}

export function serialize(blocks) {
  return blocks.map(({parts}) => parts.map(part =>
    typeof part === "string" ? part : part.value || "["+part.label+"]"
  ).join("")).join("\n");
}

export function restoreExpertDraft(saved) {
  const draft=saved?.expertDraft;
  if (Array.isArray(draft?.blocks) && draft.blocks.every(block =>
    Array.isArray(block?.parts) && block.parts.length % 2 === 1 &&
    block.parts.every((p,i) => i%2 === 0 ? typeof p === "string" :
      typeof p?.label === "string" && typeof p.value === "string"))) {
    return {blocks:draft.blocks, expertId:expertById(draft.expertId)?.id || null};
  }
  return {blocks:[],expertId:expertById(saved?.expertId)?.id || null};
}

// Local substitute for topic extraction. Leave ambiguous input alone.
export function inferTopic({search, text}) {
  if (TOPICS.includes(search)) return search;
  const matches=TOPICS.filter(topic => text.includes(topic));
  return matches.length === 1 ? matches[0] : "";
}

export function removeExpert(draft) {
  return {expertId:null, blocks:draft.blocks.map(b => b.active ? {...b,active:false} : b)};
}

function insertAtLine(blocks, caret, prompt, splitAtCaret) {
  const block = blocks[caret?.block], part = block?.parts[caret?.part];
  if (typeof part !== "string") return [...blocks,prompt];
  const offset=Math.min(part.length,Math.max(0,caret.offset));
  let index=caret.part, cut=offset;
  if (!splitAtCaret) {
    cut=part.indexOf("\n",offset);
    while(cut===-1 && index+2<block.parts.length) {
      index+=2;
      cut=block.parts[index].indexOf("\n");
    }
    if(cut===-1) return [...blocks.slice(0,caret.block+1), prompt, ...blocks.slice(caret.block+1)];
  }
  const left = [...block.parts.slice(0,index), block.parts[index].slice(0,cut)];
  const right = [block.parts[index].slice(splitAtCaret ? cut : cut+1), ...block.parts.slice(index+1)];
  const result = [...blocks.slice(0,caret.block)];
  if (!splitAtCaret || left.length>1 || left[0]) result.push({parts:left});
  result.push(prompt);
  if (!splitAtCaret || right.length>1 || right[0]) result.push({parts:right});
  return [...result, ...blocks.slice(caret.block+1)];
}

export function summon(draft, id, index, topic = "", caret) {
  const expert=expertById(id);
  const source = index == null ? DEFAULTS[id] || expert.examples[0] : expert.examples[index];
  const old=draft.blocks.find(b=>b.active);
  if (old && !old.dirty && draft.expertId===id && old.source===source) return draft;
  const next={...parseParagraph(source,topic),source,active:true,dirty:false};
  const blocks = old && !old.dirty ? draft.blocks.map(b=>b===old ? next : b)
    : insertAtLine(removeExpert(draft).blocks,caret,next,!!old?.dirty);
  return {expertId:id,blocks};
}
