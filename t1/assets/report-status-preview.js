import { c as ReactDOM, r as React, ReportRowStatus } from "./FlowRouter-DaE8lE-W.js?v=t1skills20261225j";

const el = React.createElement;
const examples = [
  ["城市竞争力研究", "processing", "系统正在识别研究对象、目标和范围。"],
  ["科技成果转化调研", "questions", "打开会话，回答需要补充的问题。"],
  ["绿色产业机会分析", "round-review", "核对本轮回答，确认后继续。"],
  ["智能制造趋势分析", "final-review", "核对研究需求，确认后生成大纲。"],
  ["企业出海战略研究", "outline-review", "系统正在拟定大纲，暂时无需操作。", {outlineReadyAt: 1}],
  ["产学研合作调研", "outline-review", "打开大纲检查章节，确认后开始写作。"],
  ["低空飞行企业筛选", "executing", "悬停查看进度。点开后，同一次生成的进度变化不重复提醒。", {executionProgress:65}],
  ["未来产业方向研判", "executing", "保留当前进度，打开任务可以继续生成。", {executionProgress:42}, {executionPausedAt:1}],
  ["城市创新能力分析", "executing", "系统正在结束当前步骤。", {}, {visualizationSnapshot:{time:8,timeline:{end:10,tail:[]}}}],
  ["机器人产业图谱", "executing", "本次写作已停止，已有步骤保留。", {}, {visualizationSnapshot:{time:10,timeline:{end:10,tail:[]}}}],
  ["交通场景应用调研", "cancelled", "已取消大纲确认，本次没有生成报告。"],
  ["深圳低空经济研究", "complete", "生成完成后显示绿点，打开报告后绿点消失。", {}, {}, true],
  ["物流示范场景研究", "complete", "已查看的报告只显示标题，悬停仍可查看完成状态。"]
];

function Examples() {
  const [seen, setSeen] = React.useState({});
  const rows = examples.map(([title, phase, note, fields, session, unread]) => {
    const report = {title, notified:unread && !seen[title], seenStatus:seen[title],
      session:{...session, state:{phase, ...fields}}};
    const status = window.sessionReports.sidebarStatus(report, 0);
    const description = status.detail + (status.dot ? (unread ? " · 有更新" : "") : " · 已读");
    return el("tr", {key:title},
      el("td", null, el("button", {className:"sample-row", type:"button", title:description,
        "aria-label":title+"，"+description,
        onClick:()=>setSeen(previous=>({...previous,[title]:status.key}))},
        el("span", null, title), el(ReportRowStatus, {status}))),
      el("th", {scope:"row"}, description), el("td", null, note));
  });
  return el(React.Fragment,null,
    el("div",{className:"key"},
      ...[["running","进行中"],["review","待补充或确认"],["complete","已完成"],["paused","暂停、停止或取消"]].map(([kind,label])=>
        el("span",{key:kind},el(ReportRowStatus,{status:{kind,dot:true}}),label)),
      el("button",{type:"button",className:"reset",onClick:()=>setSeen({})},"重置示例")),
    el("div",{className:"sheet"},el("table",{"aria-label":"首页报告状态示例"},
      el("thead",null,el("tr",null, ...["首页侧栏","任务状态","当前进度与下一步"].map(title=>el("th",{key:title},title)))),
      el("tbody",null,rows))));
}
ReactDOM.createRoot(document.getElementById("examples")).render(el(Examples));
