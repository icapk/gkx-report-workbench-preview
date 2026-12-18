// Local implementation of the six-field V1.3.2 dispatch contract. Do not treat
// suggested skills as the user's own manual selections.
import {expertById} from "./expert-catalog.js?v=t1ui20261218";
import {serialize, TOPICS} from "./expert-prompt.js?v=t1ui20261218";

const domains = {
  industry: [
    [/产业链|上下游|七链/,"产业链梳理"], [/市场规模|市场容量/,"市场规模测算"],
    [/产业|行业|产业化|市场进入|发展趋势|市场机会|新市场/,"产业发展研判"]
  ],
  policy: [[/政策|条款|补贴|申报|扶持|法规/,"政策解读"]],
  risk: [[/风险|预警|隐患|断供|停供|合规/,"风险评估"]],
  compete: [[/竞争|竞品|对标|市场份额|差异化/,"竞争格局分析"]]
};
const miscellaneous=/会议纪要|会议记录|翻译|写诗|天气|食谱|写代码|请假条|通知公告/;
const subjectKeys=/^(产业名称|产业|行业|政策名称|项目|业务|公司甲|公司乙|产品|企业情况)$/;
const allowedOverride = true;

function matchTasks(id,text) {
  const matches=domains[id].filter(([pattern])=>pattern.test(text)).map(([,task])=>task);
  if(id==="industry" && matches.length>1) return matches.filter(task=>task!=="产业发展研判");
  return matches;
}

function skillsFor(expert,tasks,manual) {
  // User choices have precedence over overlapping recommendations.
  const isPartial=tasks.length>0;
  const expertise=expert.skills.filter(name=>!isPartial ||
    /引用核验|深度研究编排/.test(name) || tasks.some(task=>name.startsWith(task.slice(0,2))));
  return [...new Set([...expertise.filter(name=>!manual.includes(name)),...manual])];
}

export function judge({expertId,query="",answer="",force=false,skills=[],templateSpec=null}) {
  const expert=expertById(expertId);
  if(!expert)return null;
  const text=(answer || query).replace(/\[[^\]\n]+\]|【[^】\n]+】/g,"").trim();
  const tasks=matchTasks(expertId,text);
  const topic=TOPICS.find(item=>text.includes(item));
  if(!tasks.length && topic && expertId==="industry")tasks.push("产业发展研判");
  const foreign=Object.keys(domains).filter(id=>id!==expertId).flatMap(id=>matchTasks(id,text));
  const other=miscellaneous.exec(text)?.[0];
  const invoke=allowedOverride && force;
  let relevance;
  if(invoke) relevance="high";
  else if(tasks.length) relevance=foreign.length||other ? "partial" : "high";
  else if(other || foreign.length) relevance="unrelated";
  else if(answer && text && !/不清楚|不知道|不确定|随便/.test(text)) relevance="high";
  else relevance="unclear";
  const name=expert.name;
  const high=relevance==="high", partial=relevance==="partial";
  const description=topic && expertId==="industry" ? topic+"行业研究报告" : tasks.join("和") || expert.group;
  const outside=foreign[0] || other;
  const display_message=({
    high:invoke ? "已按你的选择使用"+name+"，仅在适用范围内参与。"
      : "需求是"+description+"，与"+name+"的能力高度相关。将按专家流程执行：先问清需求，再盘点数据，大纲给你确认后逐章写作。",
    partial:tasks.join("和")+"由专家负责；"+(outside==="政策解读" && text.includes("影响")?"政策影响评估":outside)+"不在专家范围内，按通用流程处理。",
    unrelated:"需求是"+(other==="会议纪要"?"整理会议纪要":outside)+"，和"+expert.group+"关系不大，已按通用流程处理。如果确实需要专家参与，可以继续使用。",
    unclear:"还不能确定要研究的"+(expertId==="industry"?"产业":"对象")+"和范围。回答下方的问题后，会重新判断。"
  })[relevance];
  return {relevance,invoke_expert:high||partial,applicable_tasks:partial?tasks:high?[description]:[],
    recommended_skills:!templateSpec && (high||partial) ? skillsFor(expert,partial?tasks:[],skills) : [],
    reason:display_message.split("。")[0],display_message};
}

// Keep the editor's scaffolding out of intent detection: e.g. the appended
// industry prompt must not turn a request for meeting minutes into research.
export function dispatchExpert({draft,text,skills,templateSpec,template,catalog}) {
  const expertId=draft.expertId;
  if(!expertId)return {expertId:null,expertResult:null};
  const active=draft.blocks.find(b=>b.active);
  const authored=[text,serialize(draft.blocks.filter(b=>!b.active||b.dirty))].join("\n").trim();
  const subjects=active?.parts.filter(p=>p.value && subjectKeys.test(p.label)).map(p=>p.value) || [];
  const query=subjects.length ? [authored,expertById(expertId).group,...subjects].join(" ") : authored;
  if (templateSpec && template?.outline?.chapters) {
    const nodes=[...template.outline.chapters,template.outline.ending];
    const names=node=>catalog.filter(skill=>skill.id===node?.skill || skill.name===node?.skill).map(s=>s.name);
    templateSpec={...templateSpec,outline:templateSpec.outline.map((chapter,index)=>({
      ...chapter,skills:names(nodes[index]),childSkills:(nodes[index]?.children || []).map(names)
    }))};
  }
  return {expertId,expertResult:judge({expertId,query,skills,templateSpec}),templateSpec};
}
