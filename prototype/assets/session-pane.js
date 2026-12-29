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

  function GenerationInput({launch, clock, definition, chapters, chapter}) {
    const list = React.useRef(null), controller = React.useRef(null);
    const suggestionSlot = React.useRef(null), recommendations = React.useRef(null);
    const [text, setText] = React.useState('');
    const [error, setError] = React.useState('');
    React.useLayoutEffect(() => {
      function update(items, immediateId) {
        let ok = false;
        try {
          ok = sessions.changeQueue(launch.sessionId, launch.runId, items, immediateId);
          setError(ok ? '' : '生成状态已更新，请重新打开会话');
        } catch { setError('队列暂未保存到浏览器'); }
        if (!ok) {
          queueMicrotask(() => {
            if (controller.current !== queue) return;
            try {
              const current = sessions.generationFor(launch.sessionId);
              queue.reset(current?.runId === launch.runId ? current.pendingMessages : []);
            } catch { /* The browser may still be denying access to storage. */ }
          });
        }
        return ok;
      }
      const queue = window.createGenerationQueue(list.current, {
        initial:sessions.generationFor(launch.sessionId)?.pendingMessages || [],
        onChange:items => update(items),
        onImmediate:item => update(null, item.id)
      });
      controller.current = queue;
      recommendations.current = window.WritingRecommendations.mount(suggestionSlot.current, {
        sessionId:launch.sessionId, runId:launch.runId,
        enqueue(message, messageId) {
          const current = sessions.launchFor(launch.sessionId);
          const status = sessions.generationFor(launch.sessionId);
          if (current?.runId !== launch.runId || status?.phase !== 'executing' ||
              !sessions.restore(current)?.definition?.outlineConfirmed) return false;
          // The execution clock may have consumed an earlier item before this click.
          if (JSON.stringify(queue.items) !== JSON.stringify(status.pendingMessages)) queue.reset(status.pendingMessages);
          return queue.add(message, messageId);
        }
      });
      sessions.holdQueue(launch.sessionId, () => queue.held);
      return () => {
        recommendations.current.destroy();
        controller.current = null;
        sessions.holdQueue(launch.sessionId, null);
      };
    }, [launch.sessionId, launch.runId]);
    React.useEffect(() => {
      const next = clock?.pendingMessages || [];
      if (JSON.stringify(controller.current.items) !== JSON.stringify(next)) controller.current.reset(next);
    }, [clock]);
    React.useEffect(() => {
      const active = clock?.runId === launch.runId && clock.phase === 'executing' && definition.outlineConfirmed === true;
      recommendations.current.update({
        active, writing:active && !!chapter && !clock.paused && !clock.replanning,
        context:{
          prompt:definition.prompt || launch.prompt, fields:definition.fields || [],
          chapters, chapter, supplements:[...(clock?.supplements || []), ...(clock?.pendingMessages || []).map(item=>item.text)]
        }
      });
    }, [clock, definition, chapters, chapter, launch.runId, launch.prompt]);
    function send() {
      if (!text.trim()) return;
      if (controller.current.add(text)) setText('');
    }
    return el('div',{className:'generation-input'},
      el('div',{className:'generation-composer-group'},
        el('section',{ref:list,hidden:true}),
        el('section',{ref:suggestionSlot,hidden:true}),
        el('div',{className:'generation-composer'},
          el('textarea',{rows:1,'aria-label':'补充写作要求',placeholder:'补充写作要求…',value:text,onChange:e=>setText(e.target.value),
            onKeyDown:e=>{if(e.key==='Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode!==229){e.preventDefault();send();}}}),
          el('button',{type:'button','aria-label':'加入队列','data-gq-tip':'',disabled:!text.trim(),onClick:send},
            el('svg',{'aria-hidden':true,width:16,height:16,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'},
              el('path',{d:'m5 12 7-7 7 7M12 19V5'}))))),
      error && el('p',{role:'alert'},error));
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
      el('div', {className:'generation-column'}, el('div', {className:'generation-thread'}, el('div', {className:'generation-thread-inner'},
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
          pauseError && el('p', {role:'alert'}, pauseError)),
        (clock?.supplements || []).map((message,index)=>el('div',{key:index,className:'generation-query'},message)),
        clock?.replanning && el(AgentMessage,null,'正在调整计划：' + clock.supplements.at(-1))))),
      el('aside', {id:processId, hidden:!showProcess, className:'generation-process', 'aria-label':'思考过程'},
        el('header', null, el('strong', null, '思考过程'),
          el('button', {type:'button', className:'generation-close', 'aria-label':'关闭思考过程', title:'关闭思考过程', onClick:closeProcess}, '×')),
        el('div', {className:'generation-process-summary'},
          el('p', null, '按已确认的文章大纲撰写《' + title + '》，共 ' + sections.length + ' 个章节。'),
          goal && el('p', null, '研究目标：' + goal)),
        el('div', {className:'generation-process-log'}, steps.slice(0, completed + 1).map(activity)),
        el('p', {className:'generation-executing', role:'status'}, paused ? '生成已暂停' : clock?.replanning ? '正在按补充要求调整剩余计划' : current ? '正在执行：' + current.title : '执行计划已完成。')),
      el(GenerationInput,{launch,clock,definition,chapters:sections,chapter:sections[completed-1]}));
  };
}

// 新页面画好再淡进来。会话页画好第一帧会自己说；报告页等加载完。
const ready = event => event.currentTarget.setAttribute('data-ready', '');

export function createAgentVisualizationPane(React, ReactDOM) {
  const el = React.createElement;
  return function AgentVisualizationPane({launch}) {
    const [slot, setSlot] = React.useState(null);
    React.useLayoutEffect(() => setSlot(document.getElementById('home-workflow-slot')), []);
    if (!slot) return null;

    // 会话编号放在 # 后面：每个会话取的都是同一个网址，先取好的那份才用得上
    const url = new URL('../agent-visualization/index.html?v=1d29e07cb572', import.meta.url);
    if (launch) {
      url.hash = new URLSearchParams({session: launch.sessionId, run: launch.runId});
    }
    return ReactDOM.createPortal(el('iframe', {
      key: url.hash,
      className: 'workbench-agent-visualization',
      title: 'Agent 可视化与报告创作',
      src: url.href,
      onLoad: ready,
    }), slot);
  };
}

export function createSessionPane(React, ReactDOM) {
  const el = React.createElement;
  return function SessionPane({kind,launch,title}) {
    const [slot,setSlot] = React.useState(null);
    React.useLayoutEffect(() => setSlot(document.getElementById('home-workflow-slot')), []);
    if (!slot) return null;
    const report = (kind==='report' || kind==='graph') && launch && window.sessionReports.getReport(launch.sessionId);
    return ReactDOM.createPortal(el('section', {className:'workbench-session-pane', 'data-pane':kind, 'aria-label':title},
      report
        ? el('iframe', {key:kind+launch.sessionId, className:'workbench-report-frame', title, onLoad:ready, src:window.sessionReports.embeddedUrl(launch.sessionId,kind)})
        : el('wb-empty', {pose:'cut',className:'workbench-session-empty',heading:'当前浏览器中未找到这份报告',note:'请从左侧选择已有报告，或返回工作台重新开始。'},
            el('button',{type:'button',onClick:()=>{window.location.hash='';}},'返回工作台'))), slot);
  };
}

// 首页闲下来时，先把会话页、报告页的文件取好（12-27）。点了发送、查看成稿，不用再等网络。
// 取的时候页面自己什么都不做，取完就拿掉。
const pages = () => [new URL('../agent-visualization/index.html?v=1d29e07cb572', import.meta.url).href, window.sessionReports.embeddedUrl('', 'report').split('#')[0]];
function fetchAhead(list) {
  const [src, ...rest] = list;
  if (!src) return;
  // 正开着的那一页已经在取了
  if ([...document.querySelectorAll('iframe')].some(frame => frame.src.split('#')[0] === src)) return fetchAhead(rest);
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = '';
  frame.setAttribute('aria-hidden', 'true');
  frame.onload = () => { frame.remove(); setTimeout(fetchAhead, 1200, rest); };
  frame.src = src + '#ahead';
  document.body.append(frame);
}
if (typeof document !== 'undefined' && window.sessionReports?.embeddedUrl) {
  const start = () => setTimeout(() => (window.requestIdleCallback || setTimeout)(() => fetchAhead(pages())), 1500);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, {once:true});
}
