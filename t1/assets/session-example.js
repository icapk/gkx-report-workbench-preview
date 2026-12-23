/* A completed local walkthrough captured from the workbench's normal clarification flow. */
(() => {
  'use strict';
  const example = {
  "title": "深圳低空物流示范场景研究",
  "prompt": "研究主题：深圳低空物流示范场景研究\n研究目标：比较医疗急送与园区配送的示范条件及优先次序\n研究范围：深圳\n目标读者：深圳市产业主管部门，用于确定示范项目的优先次序",
  "folderId": "low-altitude",
  "project": "低空经济战略研究",
  "type": "战略分析报告",
  "model": "GLM 5.2",
  "template": "不使用模板",
  "updatedAt": 1795445198527,
  "id": "sample-low-altitude-logistics",
  "runId": "a4d50684-bc07-434f-b32b-88ba7dd6abaa",
  "startedAt": 1795445187352,
  "fields": [
    {
      "id": "F01",
      "label": "研究主题",
      "name": "战略研究主题与对象",
      "value": "深圳低空物流示范场景研究",
      "judge": "VALID",
      "decision": "SKIP",
      "origin": "input",
      "missing": "",
      "candidates": []
    },
    {
      "id": "F02",
      "label": "研究目标",
      "name": "核心研究目标与关键问题",
      "value": "比较医疗急送与园区配送的示范条件及优先次序",
      "judge": "VALID",
      "decision": "SKIP",
      "origin": "input",
      "missing": "",
      "candidates": []
    },
    {
      "id": "F03",
      "label": "研究范围",
      "name": "研究范围",
      "value": "深圳；未来三年",
      "judge": "VALID",
      "decision": "SKIP",
      "origin": "answer",
      "missing": "",
      "candidates": []
    },
    {
      "id": "F04",
      "label": "目标读者",
      "name": "目标读者与决策场景",
      "value": "深圳市产业主管部门，用于确定示范项目的优先次序",
      "judge": "VALID",
      "decision": "SKIP",
      "origin": "input",
      "missing": "",
      "candidates": []
    }
  ],
  "history": [
    {
      "round": 1,
      "questions": [
        {
          "id": "F03",
          "title": "研究希望关注哪个时间周期？",
          "description": "已保留深圳的地域信息，只补充时间范围。",
          "options": [
            "未来一年",
            "未来三年",
            "未来五年"
          ],
          "partial": true
        }
      ],
      "answers": {
        "F03": {
          "option": "未来三年",
          "text": "",
          "skipped": false,
          "customOpen": false
        }
      }
    }
  ],
  "answers": {
    "F03": {
      "option": "",
      "text": "深圳；未来三年",
      "skipped": false,
      "customOpen": false
    }
  }
};
  function ensureAuthoredReport(workspace) {
    if (typeof window.authoredReportExample === 'object' && !workspace.reports.some(report=>report.id===window.authoredReportExample.id)) {
      const authored=window.authoredReportExample;
      const authoredInfo={id:authored.id,title:authored.title+'（示例）',prompt:authored.prompt,folderId:authored.folderId,
        project:authored.project,type:authored.type,model:'GLM 5.2',template:'不使用模板',
        updatedAt:Date.now(),progress:100,generated:true};
      const authoredFolders=workspace.folders.slice();
      let authoredProject=authoredFolders.find(item=>item.id===authored.folderId);
      if(!authoredProject){
        authoredProject={id:authored.folderId,name:authored.project};
        authoredFolders.push(authoredProject);
      }
      const authoredReport={...authoredInfo,attachments:[],knowledgeFiles:[],skills:[],skillSnapshots:[],
        session:{runId:'authored-'+authored.id,startedAt:Date.now(),edits:[],historyBefore:[]}};
      authoredReport.draft={id:authoredReport.id,title:authoredReport.title,prompt:authored.prompt,type:authored.type,
        project:authored.project,model:'GLM 5.2',template:'不使用模板',skills:[],skillSnapshots:[],taskDefinition:{}};
      authoredReport.publishedReport={title:authoredReport.title,html:authored.html,revision:'authored-'+authored.id,
        type:authored.type,date:authoredInfo.updatedAt,sourceDetails:[],history:[]};
      workspace={...workspace,folders:authoredFolders,reports:[authoredReport,...workspace.reports]};
    }
    return workspace;
  }
  function addTo(workspace) {
    workspace=ensureAuthoredReport(workspace);
    const existing=workspace.reports.find(report=>report.id===example.id);
    if (existing) {
      const definition=existing.draft?.taskDefinition;
      if (definition && existing.publishedReport && !existing.publishedReport.html.includes('1. 研究背景与目标')) {
        const content=window.buildSessionReportContent({
          report:existing,draft:existing.draft,definition,project:existing.project,phase:'complete'
        });
        existing.publishedReport={
          ...content,
          type:existing.type,
          revision:existing.publishedReport.revision,
          date:existing.publishedReport.date,
          sourceDetails:existing.publishedReport.sourceDetails,
          history:existing.publishedReport.history
        };
      }
      return workspace;
    }
    const {fields, history, answers, runId, startedAt, ...info}=example;
    const folders=workspace.folders.slice();
    let project=folders.find(item=>item.id===info.folderId);
    if (!project) {
      project={id:info.folderId,name:info.project};
      folders.push(project);
    }
    const definition={prompt:info.prompt,consent:true,attachments:[],fields:fields.map(({id,name,value,origin})=>({id,name,value,origin,unresolved:null}))};
    definition.outline=window.sessionOutline.propose({definition,launch:info});
    definition.outlineConfirmed=true;
    const state={phase:'complete',material:{prompt:info.prompt,attachments:[],answers,edits:{}},
      definition,fields,history,questions:[],round:history.length,index:0,answers:{},error:'',ending:false,
      processReason:'round',editId:null,editText:'',executionProgress:100,extractionCount:8};
    const report={...info,project:project.name,attachments:[],knowledgeFiles:[],skills:[],skillSnapshots:[],
      progress:100,generated:true,session:{runId,startedAt,state,edits:[],historyBefore:[]}};
    report.draft={id:report.id,title:report.title,prompt:report.prompt,type:report.type,project:project.name,
      model:report.model,template:report.template,skills:[],skillSnapshots:[],taskDefinition:definition};
    const content=window.buildSessionReportContent({report,draft:report.draft,definition,project:project.name,phase:'complete'});
    report.publishedReport={...content,type:report.type,revision:runId,date:info.updatedAt,sourceDetails:[],
      history:window.sessionReports.historyFor(report,state)};
    report.title=info.title+"（示例）";
    return {...workspace,folders,reports:[report,...workspace.reports]};
  }
  const historyTopics = new Map([
    ['1:109', '深圳低空经济产业链战略研究'], ['1:119', '大湾区低空经济区域竞争比较'],
    ['1:128', '低空飞行服务重点企业筛选'], ['1:144', '未来产业方向优先级分析'],
    ['1:153', '具身智能产业发展趋势研判'], ['1:279', '未来产业方向优先级分析'],
    ['1:288', '具身智能产业发展趋势研判']
  ]);
  const sampleDuration = 3 * 60 * 1000;

  function hasExistingWork(report) {
    return report.session || report.draft || report.publishedReport || report.taskDefinition || report.runId ||
      [report.prompt, report.request, report.html, report.content, report.body, report.text].some(value =>
        typeof value === 'string' && value.trim()) ||
      [report.attachments, report.knowledgeFiles, report.sources, report.skills].some(items => items?.length);
  }

  function prepareHistory(workspace) {
    const now = Date.now();
    workspace=ensureAuthoredReport(workspace);
    let changed = false;
    const reports = workspace.reports.map(report => {
      const topic = historyTopics.get(report.id);
      if (!topic || hasExistingWork(report)) return report;
      const project = workspace.folders.find(item => item.id === report.folderId);
      if (!project) return report;

      const running = report.id === '1:128' && !report.generated && !(report.progress >= 100);
      const progress = running ? (Number.isFinite(report.progress) ? Math.max(0, report.progress) : 65) : 100;
      const fields = [{id:'F01', name:'研究主题', value:topic}];
      const definition = {prompt:topic, fields, consent:true, outlineConfirmed:true, outlineSettings:{title:report.title}};
      definition.outline = window.sessionOutline.propose({definition, launch:report});
      const state = {phase:running ? 'executing' : 'complete', definition, material:{prompt:topic, attachments:[]},
        fields, history:[], questions:[], executionProgress:progress};
      const runId = 'history-sample-' + report.id;
      const session = {runId, state, historyExample:true};
      const next = {...report, prompt:topic, progress, session};
      if (running) {
        session.executionStartedAt = now - Math.floor(progress * sampleDuration / 100);
        session.executionDurationMs = sampleDuration;
      } else {
        const content = window.buildSessionReportContent({report:next, definition, project:project.name, phase:'complete'});
        next.generated = true;
        next.publishedReport = {...content, revision:runId, type:report.type, date:report.updatedAt || null,
          history:window.sessionReports.historyFor(next, state), sourceDetails:[]};
      }
      changed = true;
      return next;
    });
    return changed ? {...workspace, reports} : workspace;
  }

  window.workbenchExample = {id:example.id, addTo, prepareHistory};
})();
