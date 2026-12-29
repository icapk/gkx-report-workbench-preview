/* The workbench stores one conversation per report row, inside its original project. */
(() => {
  'use strict';
  const workspaceKey = 'wrx3.1:gkx-writing-prototype:workspace-v1';
  const composerKey = 'wrx3.1:gkx-writing-prototype:composer-skills';
  const generationDuration = 24000;
  const oldGenerationDuration = 6000;
  const queueHolds = new Map();
  const home = new URL('../index.html', document.currentScript.src);
  const detail = new URL('../detail/index.html?v=44d79d3d5c97', document.currentScript.src);
  // The composer can omit the report type, including on tasks saved by older versions.
  function normalizeWorkspace(workspace) {
    if (Array.isArray(workspace?.reports)) {
      for (const report of workspace.reports) {
        if (report && !report.type) report.type = report.publishedReport?.type || report.draft?.type || '战略分析报告';
      }
    }
    return workspace;
  }
  const load = () => normalizeWorkspace(JSON.parse(localStorage.getItem(workspaceKey) || '{"folders":[],"reports":[]}'));
  const row = (workspace, id) => workspace.reports.find(report => report.id === id);
  const folder = (workspace, report) => workspace.folders.find(project => project.id === report?.folderId);
  function write(workspace) {
    localStorage.setItem(workspaceKey, JSON.stringify(workspace));
    window.dispatchEvent(new Event('gkx-report-updated'));
  }
  function filesFor(report) {
    return [...(report.attachments || []), ...(report.knowledgeFiles || [])];
  }
  function hasReport(report) {
    return Boolean(report && (report.publishedReport || report.draft ||
      [report.html,report.content,report.body,report.text].some(value=>typeof value==='string' && value.trim())));
  }
  function finishedWriting(report) {
    const session = report?.session;
    if (session?.state?.phase === 'complete') return true;
    if (!hasReport(report)) return false;
    if (!session?.runId) return true;
    const revision = report.publishedReport?.revision;
    if (revision && revision !== 'original') return revision === session.runId;
    // Early workspaces kept an unversioned draft and copied its delivery into the next run's history.
    return !session.historyBefore?.some(entry=>entry.title==='报告已生成');
  }
  function writingLocked(report) {
    return finishedWriting(report) || report?.session?.state?.phase === 'executing';
  }
  // Both sidebar views render the saved run. A previous draft or an unread
  // notification by itself says nothing about what the current run needs.
  function sidebarStatus(report, now = Date.now()) {
    const session = report.session;
    const state = session?.state;
    const phase = state?.phase;
    const snapshot = session?.visualizationSnapshot;
    const progress = state?.executionProgress ?? report.progress;
    function status(kind, detail) {
      // A percentage update is not a new notification. A different run, round
      // or action (e.g. outline preparation -> review) is.
      const key = JSON.stringify([session?.runId ?? report.publishedReport?.revision, phase, state?.round, kind]);
      const dot = kind === 'complete' ? Boolean(report.notified) : report.seenStatus !== key;
      return {kind, detail, key, dot};
    }
    if (phase === 'cancelled') return status('cancelled', '已取消');
    if (finishedWriting(report)) return status('complete', '已完成');

    if (phase === 'executing' || (!session && Number.isFinite(progress) && progress < 100 && (progress > 0 || report.generated))) {
      const percent = Number.isFinite(progress) ? Math.min(99, Math.max(0, Math.floor(progress))) : null;
      const detail = percent == null ? '' : ' · ' + percent + '%';
      if (snapshot?.timeline?.tail) {
        return snapshot.time >= snapshot.timeline.end - 1e-9
          ? status('stopped', '已停止' + detail)
          : status('stopping', '正在停止' + detail);
      }
      if (session?.executionPausedAt != null) return status('paused', '生成已暂停' + detail);
      return {...status('running', '报告生成中' + detail), progress:percent};
    }
    switch (phase) {
      case 'processing':
        return status('running', '正在分析研究需求');
      case 'questions':
        return status('input', '待补充研究需求');
      case 'round-review':
        return status('review', '待确认本轮澄清结果');
      case 'final-review':
      case 'final-edit':
        return status('review', '待确认研究需求');
      case 'outline-review': {
        // The interactive flow stores timeline time, the classic flow a wall-clock deadline.
        const outline = snapshot?.timeline?.segs?.find(segment => segment.ev === 'outline');
        const preparing = outline && snapshot.time < outline.t0 + (outline.t1 - outline.t0) * .6;
        if (state.definition?.outlineConfirmed) return status('running', '正在启动报告生成');
        if (preparing || state.outlineReadyAt > now) return status('running', '正在生成报告大纲');
        return status('review', '待确认报告大纲');
      }
      default:
        return null;
    }
  }
  function markStatusRead(id, key) {
    if (!key) return;
    const workspace = load(), report = row(workspace, id);
    const status = report && sidebarStatus(report);
    if (!status?.dot || status.key !== key) return;
    report.seenStatus = key;
    report.notified = false;
    // Opening a report must not change its position in "最近报告".
    try { write(workspace); } catch { /* Leave the reminder intact if storage is full. */ }
  }
  function sameRequest(input,report,workspace) {
    const fileKeys = files => files.map(file=>[file.id || '',file.name || '',file.text || '',file.source || '']);
    const previous = makeLaunch(workspace,report);
    if (!previous || input.prompt.trim() !== previous.prompt.trim()) return false;
    if ((input.expertId || input.expertDraft?.expertId || null) !== previous.expertId) return false;
    if (['type','model','template','template_id','template_version'].some(key=>input[key] != null && input[key]!==previous[key])) return false;
    const researchKey = (value = {}) => JSON.stringify([
      value.focusDomain || '', value.autoCall !== false,
      value.autoScopes?.official !== false, value.autoScopes?.personal !== false,
      ...(value.knowledgeBases || []).map(base => [base.scope,base.id]).sort(),
      ...(value.knowledgeFiles || []).map(file => [file.scope,file.baseId,file.id]).sort()
    ]);
    return researchKey(input.research) === researchKey(previous.research) &&
      JSON.stringify(window.WorkbenchSkills.validTaskSkills(input.skills)) === JSON.stringify(previous.skills) &&
      JSON.stringify(fileKeys(input.attachments || [])) === JSON.stringify(fileKeys(previous.attachments));
  }
  function makeLaunch(workspace, report) {
    if (!report || !folder(workspace, report)) return null;
    return {
      prompt: report.prompt ?? report.draft?.prompt ?? report.title,
      attachments: filesFor(report), folderId: report.folderId, project: folder(workspace, report).name,
      research: report.research || report.draft?.research,
      type: report.type, model: report.model || report.draft?.model || 'GLM 5.2',
      template: report.template || report.draft?.template || '不使用模板', templateSpec: report.templateSpec,
      template_id: report.template_id, template_version: report.template_version,
      ...window.WorkbenchSkills.taskSkillFields(report.skills, report.skillSnapshots),
      sourceTaskId: report.id, sessionId: report.id, runId: report.session?.runId,
      expertId:report.expertId || null, expertResult:report.expertResult || null,
      agentVisualization: report.session?.agentVisualization
    };
  }
  function answerText(answer) {
    if (!answer || answer.skipped) return '未作答 / 已跳过';
    return [answer.option, answer.text?.trim()].filter(Boolean).join('；补充：');
  }
  function timeline(report, state) {
    const session = report.session || {};
    const history = [...(session.historyBefore || [])];
    const prompt = state?.material?.prompt || report.prompt || report.draft?.prompt;
    if (prompt || filesFor(report).length) history.push({
      role:'user', title:history.length ? '再次澄清 · 写作需求' : '写作需求',
      text:prompt, items: filesFor(report).map(file => file.name).filter(Boolean)
    });
    for (const round of state?.history || []) {
      for (const question of round.questions) {
        history.push({role:'assistant',title:'第 '+round.round+' 轮澄清',text:question.title});
        history.push({role:'user',text:answerText(round.answers[question.id])});
      }
    }
    for (const edit of session.edits || []) history.push({role:'user',title:'调整任务信息',text:edit});
    const definition = state?.definition || (!session.runId && report.draft?.taskDefinition);
    if (definition?.consent) history.push({role:'user',title:'已确认研究任务',items:definition.fields.map(f => f.name+'：'+(f.value || f.unresolved || '未提供'))});
    if (definition?.outlineConfirmed && Array.isArray(definition.outline)) history.push({role:'user',title:'已确认报告大纲',items:definition.outline.map(section=>section.title)});
    for (const text of definition?.supplements || []) history.push({role:'user',title:'补充写作要求',text});
    if (state?.phase === 'complete' || (!session.runId && report.draft)) history.push({role:'assistant',title:'报告已生成',text:report.draft?.title || report.title});
    return history;
  }
  function begin(input, confirmedState) {
    const workspace = load();
    let project = workspace.folders.find(item => item.id === input.folderId);
    if (!project && input.folderId === 'independent') {
      project = {id:'independent',name:'独立报告'};
      workspace.folders.push(project);
    }
    if (!project) throw new Error('所属项目已不存在');
    const candidate = row(workspace, input.sourceTaskId || input.sessionId);
    const source = candidate?.folderId === project.id ? candidate : null;
    if (source && writingLocked(source) && sameRequest(input,source,workspace)) return makeLaunch(workspace,source);
    const previous = source && !writingLocked(source) ? source : null;
    const id = previous?.id || 'report-' + crypto.randomUUID();
    const ts = Date.now();
    const caption = input.prompt.trim().split(/\n/)[0] || input.attachments?.[0]?.name || '写作会话';
    const files = input.attachments || [];
    const report = {
      ...previous, ...input, expertId:input.expertId || null, expertResult:input.expertResult || null,
      id, type:input.type || source?.type || '战略分析报告', title:previous?.title || caption.slice(0,40),
      folderId:project.id, progress:0, notified:false, updatedAt:ts,
      attachments:files.filter(file=>file.source!=='knowledge'),
      knowledgeFiles:files.filter(file=>file.source==='knowledge'),
      session:{runId:crypto.randomUUID(), startedAt:ts, edits:[], historyBefore:previous ? timeline(previous,previous.session?.state) : []}
    };
    delete report.sourceTaskId;
    delete report.sessionId;
    delete report.runId;
    delete report.agentVisualization;
    delete report.seenStatus;
    if (input.agentVisualization) report.session.agentVisualization = input.agentVisualization;
    if (confirmedState) {
      if (confirmedState.phase !== 'outline-review' || !confirmedState.definition?.consent) throw new Error('研究需求尚未确认');
      report.session.state = pack(confirmedState);
      const fields = confirmedState.definition.fields;
      if (!report.customTitle) report.title = (fields.find(field=>field.id==='F01')?.value || report.title).slice(0,80);
      report.session.edits = Object.entries(confirmedState.material.edits || {}).map(([id,value])=>
        (fields.find(field=>field.id===id)?.name || id)+'：'+value);
    }
    if (previous) workspace.reports[workspace.reports.indexOf(previous)] = report;
    else workspace.reports.push(report);
    write(workspace);
    return makeLaunch(workspace, report);
  }
  function launchFor(id) {
    finishElapsed(id);
    const workspace = load();
    return makeLaunch(workspace, row(workspace, id));
  }
  // Store file text once on the report. The reducer receives its original shape on resume.
  function pack(state) {
    return {...state, material:{...state.material,attachments:[]},
      definition:state.definition ? {...state.definition,attachments:[]} : null};
  }
  function restore(launch) {
    if (!launch?.sessionId) return null;
    const report = row(load(),launch.sessionId), state = report?.session?.state;
    if (!state || launch.runId !== report.session.runId) return null;
    const files = filesFor(report);
    return {...state,material:{...state.material,attachments:files},
      definition:state.definition ? {...state.definition,attachments:files} : null};
  }
  // Replay an existing walkthrough at the quality step. Only an explicit
  // graph URL starts a replay. Returning from its report keeps the decision.
  const replay = new URLSearchParams(location.search).get('review')==='progress';
  const replayRoute = replay && readRoute(location.hash);
  const replayStart = Date.now();
  function getReport(id) {
    const workspace = load(), report = row(workspace,id);
    if (!report) return null;
    const projectTitle = folder(workspace,report)?.name;
    const released = report.publishedReport;
    if (released) {
      const result={...released,type:released.type || report.type,sessionId:id,projectId:report.folderId,projectTitle};
      if(replay && (id==='sample-low-altitude-logistics'||report.outlineExample)){
        result.reviewPreview=true;
        if(replayRoute?.kind==='graph' && replayRoute.id===id)result.replayStart=replayStart;
      }
      return result;
    }
    if (!hasReport(report)) return null;
    const content = window.buildSessionReportContent({report, draft:report.draft,project:projectTitle});
    return {...content,sessionId:id,projectId:report.folderId,projectTitle,type:report.type,
      date:report.updatedAt || null,revision:'original',history:timeline(report,null)};
  }
  function visualizationSnapshot(launch) {
    const session = row(load(), launch.sessionId)?.session;
    return session?.runId === launch.runId ? session.visualizationSnapshot : null;
  }
  function save(launch,state,visualizationSnapshot,queueVersion) {
    if (!launch?.sessionId || !launch.runId) return true;
    const workspace = load(), report = row(workspace,launch.sessionId);
    if (!report || report.session?.runId !== launch.runId) return false;
    const session = report.session;
    const before = session.state;
    if (finishedWriting(report)) return state.phase === 'complete';
    if (before?.phase === 'cancelled') return false;
    if (visualizationSnapshot && session.agentVisualization) {
      if (queueVersion !== undefined && queueVersion !== (session.visualizationSnapshot?.queueVersion || '')) return false;
      if (['executing','complete'].includes(state.phase) && !state.definition?.outlineConfirmed) return false;
      if (before?.phase === 'executing' && !['executing','complete'].includes(state.phase)) return false;
      session.visualizationSnapshot = visualizationSnapshot;
      if (report.expertId && report.expertId === launch.expertId && visualizationSnapshot.expertResult)
        report.expertResult = visualizationSnapshot.expertResult;
      if (state.phase === 'complete') session.executionDurationMs = visualizationSnapshot.executionDurationMs;
      if (state.phase === 'executing' && !session.executionStartedAt) session.executionStartedAt = Date.now();
    } else if (before?.phase === 'executing') {
      if (!['executing','complete'].includes(state.phase) || !isGenerating(report)) return false;
      const clock = runningClock(report, Date.now());
      const steps = window.sessionOutline.writingSteps(before.definition).length || 1;
      const toStep = percent => Math.floor(percent * steps / 100);
      if (session.pendingMessages?.length && (clock.progress >= 100 || toStep(clock.progress) > toStep(before.executionProgress || 0))) {
        if (queueHolds.get(report.id)?.()) return true;
        consumeMessage(report, 0, clock);
        write(workspace);
        return true;
      }
      if (clock.progress <= (before.executionProgress || 0) && clock.progress < 100) return true;
      session.executionStartedAt = clock.startedAt;
      // A running job is immutable. Use its saved definition even if an old tab sends a stale snapshot.
      launch = makeLaunch(workspace,report);
      const files = filesFor(report);
      state = {...before, phase:clock.progress === 100 ? 'complete' : 'executing', executionProgress:clock.progress,
        material:{...before.material,attachments:files}, definition:{...before.definition,attachments:files}};
    } else if (state.phase === 'executing') {
      if (before?.phase !== 'outline-review' || !state.definition?.consent || state.definition.outlineConfirmed !== true) return false;
      session.executionStartedAt = Date.now();
      session.executionDurationMs = generationDuration;
      state = {...state, executionProgress:0};
    } else if (state.phase === 'complete') return false;
    const next = pack(state);
    if (!visualizationSnapshot && JSON.stringify(before) === JSON.stringify(next)) return true;
    if (before?.phase === 'outline-review' && !['outline-review','executing'].includes(state.phase)) return false;
    if (before?.phase === 'final-edit' && state.phase === 'processing' && state.processReason === 'edit') {
      const label = before.fields.find(f=>f.id===before.editId)?.name || '任务信息';
      report.session.edits.push(label+'：'+before.editText);
    }
    report.session.state = next;
    report.updatedAt = state.phase === 'complete' && !session.agentVisualization
      ? session.executionStartedAt + (session.executionDurationMs || oldGenerationDuration) : Date.now();
    report.progress = state.executionProgress || 0;
    if (state.definition?.consent && (before?.phase !== 'executing' || state.phase === 'complete')) {
      const definition = {...state.definition,skills:launch.skills,skillSnapshots:launch.skillSnapshots,
        template:launch.template,templateSpec:launch.templateSpec};
      const documentTitle = definition.outlineSettings?.title?.trim() || definition.fields.find(field=>field.id==='F01')?.value || report.title;
      if (!report.customTitle && before?.phase !== 'executing') report.title = documentTitle.slice(0,80);
      if (state.phase === 'complete') {
        const draft = {id:report.id,title:documentTitle,prompt:definition.prompt,type:report.type,
          project:folder(workspace,report).name,model:launch.model,template:launch.template,templateSpec:launch.templateSpec,
          skills:launch.skills,skillSnapshots:launch.skillSnapshots,taskDefinition:definition};
        report.draft = draft;
        const content = window.buildSessionReportContent({report,draft,definition,launch,phase:'complete',project:draft.project});
        const previous=report.publishedReport;
        const qualityStartedAt=previous?.revision===launch.runId ? previous.qualityStartedAt || previous.date || report.updatedAt : report.updatedAt;
        report.publishedReport = {...content,revision:launch.runId,date:report.updatedAt,qualityStartedAt,type:report.type,
          history:timeline(report,state),sourceDetails:[...filesFor(report), ...(definition.outlineSettings?.files || [])].map(file=>({title:file.name,text:file.text || ''}))};
        report.generated = true;
        report.notified = true;
      }
    }
    if (report.seenStatus && report.seenStatus !== sidebarStatus(report)?.key) delete report.seenStatus;
    try { write(workspace); }
    catch { return false; }
    if (state.phase === 'executing' && !session.agentVisualization) scheduleClock();
    // Background progress on a seeded example must not replace the user's last task.
    if (!session.historyExample && state.definition?.consent && (before?.phase !== 'executing' || state.phase === 'complete')) {
      try {
        localStorage.setItem('wrx3.1:gkx-writing-prototype:confirmed-task',JSON.stringify({id:report.id,...state.definition}));
        if(state.phase==='complete') localStorage.setItem('wrx3.1:gkx-writing-prototype:last-draft',JSON.stringify({id:report.id,workspaceDraft:true}));
      } catch {}
    }
    return true;
  }
  function cancelOutline(launch) {
    const workspace = load(), report = row(workspace,launch?.sessionId);
    if (!report || report.session?.runId !== launch.runId || report.session.state?.phase !== 'outline-review') return false;
    report.session.state = {...report.session.state, phase:'cancelled'};
    delete report.seenStatus;
    report.updatedAt = Date.now();
    try { write(workspace); return true; }
    catch { return false; }
  }
  function isGenerating(report) {
    const session = report.session;
    const state = session?.state;
    return !session?.agentVisualization && !finishedWriting(report) && state?.phase === 'executing' && state.definition?.consent === true &&
      (state.definition.outlineConfirmed === true ||
       (session.executionDurationMs == null && state.definition.outlineConfirmed == null));
  }
  function runningClock(report, now) {
    const session = report.session;
    const stored = session.state.executionProgress || 0;
    const durationMs = session.executionDurationMs || oldGenerationDuration;
    const startedAt = session.executionStartedAt ?? (report.updatedAt || now) - stored * durationMs / 100;
    const elapsed = Math.floor(((session.executionPausedAt ?? now) - startedAt) * 100 / durationMs);
    return {startedAt,durationMs,progress:Math.min(100,Math.max(0,stored,elapsed))};
  }
  function consumeMessage(report, index, clock) {
    const session = report.session, state = session.state;
    const [message] = session.pendingMessages.splice(index, 1);
    const progress = Math.min(99, clock.progress);
    state.definition.supplements = [...(state.definition.supplements || []), message.text];
    state.executionProgress = report.progress = progress;
    session.replanUntil = Date.now() + 2200;
    session.executionStartedAt = session.replanUntil - progress * clock.durationMs / 100;
    delete session.executionPausedAt;
  }
  function changeQueue(id, runId, items, immediateId) {
    const workspace = load(), report = row(workspace, id);
    if (report?.session?.runId !== runId || !isGenerating(report)) return false;
    const session = report.session;
    if (immediateId) {
      const index = (session.pendingMessages || []).findIndex(item => item.id === immediateId);
      if (index < 0) return false;
      consumeMessage(report, index, runningClock(report, Date.now()));
    } else session.pendingMessages = items;
    write(workspace);
    scheduleClock();
    return true;
  }
  function holdQueue(id, getHold) {
    if (getHold) queueHolds.set(id, getHold);
    else queueHolds.delete(id);
  }
  function generationFor(id) {
    const report = row(load(),id);
    if (!report) return null;
    const session = report.session;
    const phase = finishedWriting(report) ? 'complete' : session?.state?.phase || (session ? 'processing' : 'idle');
    const clock = isGenerating(report) ? runningClock(report,Date.now()) : null;
    return {id, runId:session?.runId || null, phase, paused: Boolean(clock && session.executionPausedAt != null),
      pendingMessages:session?.pendingMessages || [], supplements:session?.state?.definition?.supplements || [],
      replanning:clock && Date.now() < session.replanUntil,
      progress:clock ? Math.min(99,clock.progress) : phase === 'complete' ? 100 : report.progress || 0,
      startedAt:clock?.startedAt ?? session?.executionStartedAt ?? null,
      durationMs:clock?.durationMs ?? session?.executionDurationMs ?? (session?.executionStartedAt ? oldGenerationDuration : null)};
  }
  function finishElapsed(id) {
    const workspace = load();
    for (const report of workspace.reports) {
      if ((id && report.id !== id) || report.session?.executionPausedAt != null || !isGenerating(report)) continue;
      const state = report.session.state;
      const progress = runningClock(report,Date.now()).progress;
      if (progress === 100 || progress > (state.executionProgress || 0)) {
        save(makeLaunch(workspace,report),state);
      }
    }
  }
  let clockTimer = null;
  async function setGenerationPaused(id, runId, paused) {
    function update() {
      const workspace = load(), report = row(workspace,id), session = report?.session;
      if (!session || session.runId !== runId || !isGenerating(report)) return false;
      if ((session.executionPausedAt != null) === paused) return true;
      const now = Date.now(), clock = runningClock(report,now);
      if (clock.progress >= 100) { finishElapsed(id); return false; }
      session.executionStartedAt = clock.startedAt;
      if (paused) session.executionPausedAt = now;
      else {
        session.executionStartedAt += Math.max(0, now - session.executionPausedAt);
        delete session.executionPausedAt;
      }
      report.progress = session.state.executionProgress = clock.progress;
      delete report.seenStatus;
      report.updatedAt = now;
      write(workspace);
      if (!paused) scheduleClock();
      return true;
    }
    return navigator.locks ? navigator.locks.request(workspaceKey + ':generation',update) : update();
  }
  function updateClocks() {
    if (!navigator.locks) { finishElapsed(); return; }
    return navigator.locks.request(workspaceKey + ':generation', {ifAvailable:true}, lock => {
      if (lock) finishElapsed();
    });
  }
  function scheduleClock() {
    if (clockTimer !== null || !load().reports.some(report => report.session?.executionPausedAt == null && isGenerating(report))) return;
    clockTimer = window.setTimeout(async () => {
      try {
        await updateClocks();
      } finally {
        clockTimer = null;
        scheduleClock();
      }
    }, 400);
  }
  async function resumeClock() {
    await updateClocks();
    scheduleClock();
  }
  // The status reference renders fixed examples and never loads the user's workspace.
  if (document.currentScript.dataset?.statusPreview !== undefined) {
    window.sessionReports = {sidebarStatus};
    return;
  }
  window.addEventListener('DOMContentLoaded',resumeClock,{once:true});
  window.addEventListener('pageshow',resumeClock);
  document.addEventListener('visibilitychange',() => { if (!document.hidden) resumeClock(); });
  window.addEventListener('storage',event => {
    if (event.key !== workspaceKey) return;
    scheduleClock();
    window.dispatchEvent(new Event('gkx-report-updated'));
  });
  function sessionHash(id) { return '#/clarification/'+encodeURIComponent(id); }
  function routeId(hash) {
    const prefix='#/clarification/';
    if(!hash.startsWith(prefix)) return null;
    try { return decodeURIComponent(hash.slice(prefix.length)); } catch { return null; }
  }
  function readRoute(hash) {
    const match = /^#\/(clarification|generating|report|graph|review|history|session|compose|project)\/([^/]+)$/.exec(hash);
    if (!match) return null;
    try { return {kind:match[1], id:decodeURIComponent(match[2])}; } catch { return null; }
  }
  function hashFor(kind,id) { return '#/'+kind+'/'+encodeURIComponent(id); }
  function sessionView(id) {
    const generation=generationFor(id);
    if (!generation) return null;
    if (generation.phase === 'executing') return row(load(), id)?.session?.agentVisualization ? 'clarification' : 'generating';
    if (generation.phase === 'complete') return 'report';
    if (generation.phase === 'cancelled') return 'compose';
    if (generation.phase === 'idle') return getReport(id) ? 'report' : null;
    return 'clarification';
  }
  function navigate(kind,id) {
    const hash=hashFor(kind,id);
    if(document.getElementById('root')) {
      if(location.hash !== hash) location.hash=hash;
    } else {
      const url=new URL(home); url.hash=hash; location.assign(url.href);
    }
    return true;
  }
  function returnToSession(id) { return openSession(id); }
  function showGraph(id) {
    return getReport(id) ? navigate('graph',id) : false;
  }
  function reviewFinished(report) {
    return window.QualityCycle.delivered(window.QualityCycle.connect(report,report.sessionId,report.html).get());
  }
  function showReview(id) { return navigate('review',id); }
  function showReport(id) {
    const report=getReport(id);
    return report ? navigate(reviewFinished(report)?'report':'review',id) : false;
  }
  function openSession(id) {
    finishElapsed(id);
    const kind=sessionView(id);
    if (kind==='report') return showReport(id);
    return kind ? navigate(kind,id) : false;
  }
  function openProject(id) { return navigate('project',id); }
  function embeddedUrl(id,kind) {
    const url=new URL(detail);
    url.searchParams.set('embedded','1');
    if (kind==='graph') url.searchParams.set('view','graph');
    // 会话编号放在 # 后面：每份报告取的都是同一个网址，先取好的那份才用得上
    url.hash=new URLSearchParams({session:id});
    return url.href;
  }
  function again(id) {
    const launch=launchFor(id);
    if(!launch) return false;
    if (['report','generating'].includes(sessionView(id))) return openSession(id);
    sessionStorage.setItem(composerKey,JSON.stringify(launch));
    sessionStorage.removeItem('wrx3.1:gkx-writing-prototype:clarification-launch');
    return navigate('compose',id);
  }
  window.sessionReports = {normalizeWorkspace,resumeGeneration:scheduleClock,setGenerationPaused,changeQueue,holdQueue,begin,save,cancelOutline,restore,visualizationSnapshot,getReport,generationFor,launchFor,openSession,returnToSession,showReport,showGraph,showReview,reviewFinished,again,openProject,embeddedUrl,readRoute,hashFor,sessionView,routeId,sessionHash,writingLocked,finishedWriting,sidebarStatus,markStatusRead,sameRequest,historyFor:timeline};
})();
