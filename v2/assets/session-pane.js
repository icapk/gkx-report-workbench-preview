import {buildResearchFlow} from './research-flow-model.js?v=6221b239cf02';
import {mountResearchFlow} from './research-flow-view.js?v=s1-ui-flow-20261211';

function createWritingControls(React) {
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

  function ChapterSupplement({launch,sections,entries}) {
    const [chapter,setChapter] = React.useState('');
    const [text,setText] = React.useState('');
    const [busy,setBusy] = React.useState(false);
    const [status,setStatus] = React.useState('');
    async function submit(event) {
      event.preventDefault();
      if (busy || chapter === '' || !text.trim()) return;
      setBusy(true);
      setStatus('');
      try {
        const result = await sessions.addSupplement(launch,Number(chapter),text);
        if (result === 'saved') {
          setText('');
          setStatus('已加入「'+sections[Number(chapter)].title+'」');
        } else {
          setStatus(result === 'closed' ? '本次写作已结束，可在报告正文中补充。' : '保存失败，请检查所填内容后重试。');
        }
      } catch {
        setStatus('保存失败，请稍后重试。');
      } finally {
        setBusy(false);
      }
    }
    const heading = React.useId();
    return el('aside', {className:'wg-supplement','aria-labelledby':heading},
      el('header',null,el('h3',{id:heading},'补充写作要求'),el('p',null,'选择对应章节，写作会继续进行。')),
      el('form',{onSubmit:submit},
        el('label',null,'对应章节',
          el('select',{value:chapter,required:true,onChange:event=>setChapter(event.target.value)},
            el('option',{value:'',disabled:true},'请选择章节'),
            ...sections.map((row,index)=>el('option',{value:String(index),key:row.id || index},row.title)))),
        el('label',null,'问题或要求',
          el('textarea',{value:text,rows:3,required:true,maxLength:sessions.supplementLimit,
            placeholder:'例如：补充该场景的验收口径和所需数据',onChange:event=>setText(event.target.value)})),
        el('button',{type:'submit',className:'wg-button wg-primary',
          disabled:busy || chapter==='' || !text.trim()},busy ? '保存中' : '加入该章节')),
      el('p',{className:'wg-supplement-feedback',role:'status'},status),
      entries.length > 0 && el('section',{className:'wg-supplement-receipts','aria-label':'本次已提交的补充'},
        el('h4',null,'已加入写作队列'),
        el('ul',null,...entries.map((entry,index)=>el('li',{key:index},
          el('strong',null,entry.chapter), el('span',null,entry.text))))));
  }

  return {ResearchFlow,ChapterSupplement};
}

export function createGeneration(React) {
  const el = React.createElement;
  const sessions = window.sessionReports;
  const {ResearchFlow,ChapterSupplement} = createWritingControls(React);
  return function Generation({launch}) {
    const id = launch.sessionId;
    const [clock, setClock] = React.useState(() => sessions.generationFor(id));
    const definition = React.useMemo(() => sessions.restore(launch)?.definition || {}, [id, launch.runId]);
    const sections = React.useMemo(() => window.sessionOutline.normalize(definition.outline), [definition]);
    const steps = React.useMemo(() => window.sessionOutline.writingSteps(definition), [definition]);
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
    const model = buildResearchFlow({
      title, goal, sections, steps, completed, materialNames, definition, sessionId:id,
      progress:clock?.progress || 0, complete:clock?.phase === 'complete',
      writingRun:true
    });

    return el('section', {className:'generation-workspace', 'aria-label':'报告生成中'},
      el('div', {className:'generation-content'},
        el('div',{className:'wg-generation-header'},
          el('h2',{className:'generation-heading'},'报告生成中'),
          el('span',{className:'wg-review-mode'}, '初稿完成后自动审查')),
        el('div',{className:'wg-generation-layout'},
          el(ResearchFlow,{key:launch.runId || id,model}),
          sections.length > 0 && el(ChapterSupplement,{key:launch.runId,launch,sections,entries:clock?.supplements || []}))));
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
  const {ResearchFlow} = createWritingControls(React);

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

    const url = new URL('../../agent-visualization/index.html?v=94dda7d21023',import.meta.url);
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
        el('div',{className:'s1-agent-views',role:'group','aria-label':'切换写作过程视图'},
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
    return ReactDOM.createPortal(el('section', {className:'workbench-session-pane', 'data-pane':kind, 'aria-label':title},
      kind === 'report' && launch
        ? el('iframe', {className:'workbench-report-frame', 'data-report-session':launch.sessionId, title:'报告详情', src:window.sessionReports.embeddedUrl(launch.sessionId)})
        : el('div', {className:'workbench-session-empty'}, '当前浏览器中未找到这份报告，请从左侧选择会话。')), slot);
  };
}
