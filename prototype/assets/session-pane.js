import {mountResearchFlow} from './research-flow-view.js?v=d21227de6d85';

export function createGeneration(React) {
  const el = React.createElement;
  const sessions = window.sessionReports;
  const caret = () => el('span', {className:'generation-caret', 'aria-hidden':true}, '⌄');

  function ConfirmedOutline({sections, title}) {
    return el('details', {className:'generation-outline'},
      el('summary', null, el('strong', null, '文章大纲'),
        el('span', {className:'generation-confirmed'}, '✓ 已确认'), caret()),
      el('div', {className:'generation-outline-body'},
        el('strong', null, title),
        el('ol', null, sections.map((section, i) => el('li', {key:i}, section.title,
          section.body && el('p', null, section.body),
          section.children.length > 0 && el('ul', null, section.children.map((child, j) => el('li', {key:j}, child))))))));
  }

  function AgentMessage({children}) {
    return el('p', {className:'generation-message'},
      el('img', {src:'./detail/assets/agent-logo.svg', alt:'', className:'generation-mark'}), children);
  }

  return function Generation({launch}) {
    const id = launch.sessionId;
    const [clock, setClock] = React.useState(() => sessions.generationFor(id));
    const definition = React.useMemo(() => sessions.restore(launch)?.definition || {}, [id, launch.runId]);
    const sections = React.useMemo(() => window.sessionOutline.normalize(definition.outline), [definition]);
    const steps = React.useMemo(() => window.sessionOutline.writingSteps(definition), [definition]);
    const [showProcess, setShowProcess] = React.useState(true);
    const [pauseError, setPauseError] = React.useState("");
    const toggle = React.useRef(null);
    const planHead = React.useRef(null);
    const processId = React.useId();

    React.useEffect(() => {
      const update = () => setClock(sessions.generationFor(id));
      window.addEventListener('gkx-report-updated', update);
      update();
      return () => window.removeEventListener('gkx-report-updated', update);
    }, [id]);

    const fields = definition.fields || [];
    const title = definition.outlineSettings?.title || fields.find(field => field.id === 'F01')?.value || launch.prompt;
    const goal = fields.find(field => field.id === 'F02')?.value;
    const materialNames = [...new Set([
      ...(definition.attachments || launch.attachments || []),
      ...(definition.outlineSettings?.files || [])
    ].map(file => typeof file === 'string' ? file : file?.name || file?.title).filter(Boolean))];
    const completed = Math.min(steps.length, Math.floor((clock?.progress || 0) * steps.length / 100));
    const current = steps[completed];
    const panelLabel = showProcess ? '关闭思考过程' : '查看思考过程';
    const paused = clock?.paused;
    async function pauseOrResume() {
      try {
        setPauseError('');
        const ok = await sessions.setGenerationPaused(id, launch.runId, !paused);
        if (!ok) setClock(sessions.generationFor(id));
      } catch { setPauseError('当前状态未能保存，请重试。'); }
    }

    function closeProcess() {
      setShowProcess(false);
      const target = toggle.current.closest('details').open ? toggle.current : planHead.current;
      target.focus({preventScroll:true});
    }

    function activity(step, i) {
      const chapter = sections[i - 1];
      const active = i === completed;
      let label, content;
      if (i === 0) {
        label = '读取大纲 · ' + sections.length + ' 个章节';
        content = el(React.Fragment, null,
          el('p', null, '报告标题：' + title),
          el('ol', null, sections.map((item, j) => el('li', {key:j}, item.title))));
      } else if (chapter) {
        label = '整理章节 · ' + chapter.title;
        content = el(React.Fragment, null,
          el('p', null, `大纲中的第 ${i} 章，共 ${sections.length} 章。`),
          chapter.body && el('p', null, '写作要求：' + chapter.body),
          chapter.children.length > 0 && el('ul', {'aria-label':'子标题'}, chapter.children.map((child,j) =>
            el('li', {key:j}, child))));
      } else {
        label = '汇总文档 · ' + title;
        content = el(React.Fragment, null,
          el('p', null, step.detail),
          el('p', null, '报告目录：' + sections.map(item => item.title).join('、')));
      }
      return el('details', {key:i, className:'generation-activity', 'data-current':active, open:active},
        el('summary', null,
          el('span', {className:'generation-activity-state'}, active ? (paused ? '已暂停' : '进行中') : '已完成'),
          el('span', {className:'generation-activity-title'}, label), caret()),
        el('div', {className:'generation-activity-body'}, content,
          i === 0 && materialNames.length > 0 && el('p', null, '任务素材：' + materialNames.join('、'))));
    }

    return el('section', {className:'generation-workspace', 'data-process':showProcess, 'data-paused':paused, 'aria-label':'报告生成中'},
      el('div', {className:'generation-thread'}, el('div', {className:'generation-thread-inner'},
        el('div', {className:'generation-query'}, launch.prompt),
        el(AgentMessage, null, '已收到写作任务，以下是本次确认的文章大纲。'),
        el(ConfirmedOutline, {sections, title}),
        el(AgentMessage, null, '已接收确认的大纲，接下来将制定计划并按章节撰写报告。'),
        el('details', {className:'generation-plan', open:true},
          el('summary', {ref:planHead, className:'generation-plan-head'}, el('strong', null, '计划进度'),
            el('span', {className:'generation-progress-count', 'aria-label':`已完成 ${completed} 项，共 ${steps.length} 项`}, completed + '/' + steps.length), caret()),
          el('ol', {className:'generation-chapters'}, steps.map((step, i) => {
            const state = i < completed ? 'done' : i === completed ? 'current' : 'waiting';
            return el('li', {key:i, 'data-state':state, 'aria-current':state === 'current' ? 'step' : undefined},
              el('span', {className:'generation-dot', 'aria-hidden':true}, state === 'done' ? '✓' : state === 'current' ? '•••' : ''),
              el('span', {className:'generation-step-title'}, step.title),
              el('small', null, state === 'done' ? '已完成' : state === 'current' ? (paused ? '已暂停' : '进行中') : '待开始'));
          })),
          el('button', {type:'button', ref:toggle, className:'generation-status', 'aria-controls':processId,
            'aria-expanded':showProcess, 'aria-label':panelLabel + '，' + (current?.title || '计划已完成'),
            title:panelLabel, onClick:() => setShowProcess(open => !open)},
            el('span', {className:'generation-spinner', 'aria-hidden':true}),
            el('span', {className:'generation-status-label'}, paused ? '生成已暂停' : current?.title || '计划已完成'), caret()),
          el('button', {type:'button', className:'lib-btn research-pause',onClick:pauseOrResume}, paused ? '继续生成' : '暂停生成'),
          pauseError && el('p', {role:'alert'}, pauseError)))),
      el('aside', {id:processId, hidden:!showProcess, className:'generation-process', 'aria-label':'思考过程'},
        el('header', null, el('strong', null, '思考过程'),
          el('button', {type:'button', className:'generation-close', 'aria-label':'关闭思考过程', title:'关闭思考过程', onClick:closeProcess}, '×')),
        el('div', {className:'generation-process-summary'},
          el('p', null, '按已确认的文章大纲撰写《' + title + '》，共 ' + sections.length + ' 个章节。'),
          goal && el('p', null, '研究目标：' + goal)),
        el('div', {className:'generation-process-log'}, steps.slice(0, completed + 1).map(activity)),
        el('p', {className:'generation-executing', role:'status'}, paused ? '生成已暂停' : current ? '正在执行：' + current.title : '执行计划已完成。')));
  };
}

// Group the shared visualization's execution events into user-facing writing stages.
const writingStages = [
  {id:'request', title:'需求澄清', events:['recog','ask','confirm']},
  {id:'outline', title:'生成与确认大纲', events:['outline']},
  {id:'planning', title:'制定写作计划', events:['understand','plan']},
  {id:'research', title:'资料收集与分析', events:['search','tool','read','calc','insight','roundtable','search2']},
  {id:'writing', title:'分章撰写', events:['write12','table','write3','write456']},
  {id:'verify', title:'核验证据', events:['verify']},
  {id:'draft', title:'报告初稿', events:['report']},
];

function makeWritingBoard({launch,definition,clock,snapshot,engine,quality}) {
  const time = snapshot?.time ?? 0;
  const timeline = snapshot?.timeline;
  const segments = timeline?.segs || [];
  const active = segments.find(segment=>time >= segment.t0 && time < segment.t1)?.ev;
  const completed = new Set(segments.filter(segment=>segment.t1 <= time + 1e-6 && segment.p1 >= 1 - 1e-6).map(segment=>segment.ev));
  const planned = new Set([...segments,...(timeline?.tail || [])].map(segment=>segment.ev));
  const reviewOnly = launch.agentVisualization === 'review-only' || quality?.task > 1;
  const stages = reviewOnly ? [] : writingStages.map(({id,title,events})=>{
    const selected = events.filter(event=>planned.has(event));
    if (id === 'planning') selected.push(...[...planned].filter(event=>/^adjust\d+$/.test(event)));
    const finishedCount = selected.filter(event=>completed.has(event)).length;
    const isCurrent = selected.includes(active);
    const done = clock?.phase === 'complete' || (selected.length > 0 && finishedCount === selected.length);
    const state = isCurrent ? 'active' : done ? 'done' : 'pending';
    let summary = selected.length > 0 ? '已完成 '+finishedCount+' / '+selected.length+' 项' : '';
    const label = event => engine?.EV[event]?.title || (/^adjust\d+$/.test(event) ? '调整计划' : '');
    if (isCurrent && label(active)) summary = label(active);
    if (id === 'outline' && definition.outlineConfirmed) summary = '已确认 '+(engine?.CHAPTERS?.length || definition.outline.length)+' 个章节';
    const items = id === 'outline' && definition.outlineConfirmed ? definition.outline.map(section=>section.title) :
      selected.map(event=>label(event) && label(event)+' · '+(completed.has(event) ? '已完成' : event===active ? '进行中' : '待开展')).filter(Boolean);
    return {id,title,state,summary,items};
  });
  if (quality) {
    const rows = window.QualityNetwork.nodes(quality);
    for (const step of rows) {
      const active=step.state==='active';
      const item={id:step.key,title:step.title,
        state:step.state==='blocked'?'done':step.state,
        summary:active?window.QualityNetwork.name(quality):step.status,
        items:active?[window.QualityNetwork.info(quality)]:step.state==='blocked'
          ? quality.issues.filter(issue=>!issue.resolved).map(issue=>issue.title):[]};
      const existing=stages.findIndex(stage=>stage.id===step.key);
      if(existing<0)stages.push(item);
      else stages[existing]=item;
    }
  }
  return {
    title:definition.outlineSettings?.title || launch.prompt,reportId:launch.sessionId,
    progress:clock?.progress || 0,stages,
    progressNote:clock?.paused ? '写作已停止。返回图谱可按对话提示继续。' : '',
  };
}

export function createAgentVisualizationPane(React,ReactDOM) {
  const el = React.createElement;
  const sessions = window.sessionReports;
  function ResearchFlow({model,boardOnly}) {
    const host = React.useRef(null);
    const graph = React.useRef(null);

    React.useLayoutEffect(() => {
      if (graph.current) graph.current.update(model);
      else graph.current = mountResearchFlow(host.current, model, {boardOnly});
    }, [model,boardOnly]);

    React.useLayoutEffect(() => () => {
      graph.current?.destroy();
      graph.current = null;
    }, []);

    return el('div', {ref:host, className:'generation-flow'});
  }

  return function AgentVisualizationPane({launch}) {
    const [slot,setSlot] = React.useState(null);
    const [clock,setClock] = React.useState(()=>launch ? sessions.generationFor(launch.sessionId) : null);
    const [engine,setEngine] = React.useState(null);
    const [showBoard,setShowBoard] = React.useState(false);
    const [frame,setFrame] = React.useState(null);
    const [quality,setQuality] = React.useState(null);
    React.useEffect(()=>{
      setQuality(null);
      if(clock?.phase==='complete' && frame && launch)
        return window.QualityNetwork.attach(frame,launch,setQuality);
    },[frame,launch?.sessionId,launch?.runId,clock?.phase]);
    React.useLayoutEffect(()=>setSlot(document.getElementById('home-workflow-slot')),[]);
    React.useEffect(()=>{
      if (!launch) return;
      const update = ()=>setClock(sessions.generationFor(launch.sessionId));
      window.addEventListener('gkx-report-updated',update);
      update();
      return ()=>window.removeEventListener('gkx-report-updated',update);
    },[launch]);
    if (!slot) return null;

    const url = new URL('../agent-visualization/index.html?v=94dda7d21023',import.meta.url);
    if (launch) {
      url.searchParams.set('session',launch.sessionId);
      url.searchParams.set('run',launch.runId);
    }

    const finished = clock?.phase === 'complete';
    const showWritingTools = clock?.phase === 'executing' || finished;
    const definition = showWritingTools ? sessions.restore(launch)?.definition || {} : {};
    const boardModel = showWritingTools && showBoard ? makeWritingBoard({
      launch,definition,clock,snapshot:sessions.visualizationSnapshot(launch),engine,quality
    }) : null;

    return ReactDOM.createPortal(el('section',{className:'s1-agent-workflow','aria-label':'写作会话'},
      showWritingTools && el('div',{className:'s1-agent-actions'},
        el('div',{className:'s1-agent-views',role:'group','aria-label':'切换图谱和看板'},
          el('button',{type:'button','aria-pressed':!showBoard,onClick:()=>setShowBoard(false)},'神经网络图谱'),
          el('button',{type:'button','aria-pressed':showBoard,onClick:()=>setShowBoard(true)},'写作看板')),
        finished && showBoard && el('button',{type:'button',className:'wg-button wg-primary',
          onClick:()=>sessions.showReport(launch.sessionId)},'打开报告')),
      el('div',{className:'s1-agent-stage'},
        launch?.agentVisualization==='review-only'
          ? el('div',{className:'qnet-standalone',ref:setFrame,hidden:showBoard})
          : el('iframe',{
          className:'workbench-agent-visualization',title:'Agent 可视化与报告创作',src:url.href,
          'aria-hidden':showBoard || undefined,inert:showBoard || undefined,
          onLoad:event=>{
            const frame=event.currentTarget, doc=frame.contentDocument;
            if (!doc?.getElementById('stage')) return;
            const style=doc.createElement('style');
            style.textContent='#hist .a-turn .closing{display:none!important}';
            doc.head.append(style);
            setFrame(frame);setEngine(frame.contentWindow?.Core || null);
          }
        }),
        boardModel && el('div',{className:'s1-writing-board','data-review':quality?.phase},
          quality && el('div',{className:'qnet-board-status'},
            el('strong',null,window.QualityNetwork.name(quality)),el('span',null,quality.version+' · '+window.QualityNetwork.info(quality))),
          el(ResearchFlow,{model:boardModel,boardOnly:true})))),
      slot);
  };
}

export function createSessionPane(React, ReactDOM) {
  const el = React.createElement;
  return function SessionPane({kind,launch,title}) {
    const [slot,setSlot] = React.useState(null);
    React.useLayoutEffect(() => setSlot(document.getElementById('home-workflow-slot')), []);
    if (!slot) return null;
    const report = kind==='report' && launch && window.sessionReports.getReport(launch.sessionId);
    return ReactDOM.createPortal(el('section', {className:'workbench-session-pane', 'data-pane':kind, 'aria-label':title},
      report
        ? el('iframe', {className:'workbench-report-frame', 'data-report-session':launch.sessionId, title:'报告详情', src:window.sessionReports.embeddedUrl(launch.sessionId)})
        : el('div', {className:'workbench-session-empty'}, '当前浏览器中未找到这份报告，请从左侧选择会话。')), slot);
  };
}
