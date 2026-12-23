(() => {
  'use strict';

  const params=new URLSearchParams(location.search);
  const sessionId=params.get('session');
  const showGraph=params.get('view')==='graph';
  const workbench=new URL('../index.html',location.href);
  const host=window.parent;
  let sameOriginHost=false;
  try {sameOriginHost=host!==window && host.location.origin===location.origin;}catch {}
  if(params.get('embedded')!=='1' || !sameOriginHost) {
    if(sessionId) workbench.hash=(showGraph?'/graph/':'/report/')+encodeURIComponent(sessionId);
    const navigation=sameOriginHost ? host.location : window.location;
    navigation.replace(workbench.href);
    return;
  }
  const api=host.sessionReports;

  const paths = {
    list:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.5M3 12h.5M3 18h.5" stroke-width="2.8"/>',
    copy:'<rect x="8" y="7" width="12" height="15" rx="2"/><path d="M15 7V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    plus:'<path d="M12 4v16M4 12h16"/>',
    history:'<path d="M3 11a9 9 0 1 1 2.5 7M3 5v6h6"/><path d="M12 7v6l4 2"/>',
    upload:'<path d="M7 18H6a4 4 0 0 1-1-7.9 7 7 0 0 1 13.5-.4A4.3 4.3 0 0 1 18 18h-1M12 20V11m-3 3 3-3 3 3"/>'
  };
  document.querySelectorAll('i[data-icon]').forEach(el => {
    el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + paths[el.dataset.icon] + '</svg>';
  });
  const get = id => document.getElementById(id);
  const reader = get('reader'), editor = get('editor'), toc = get('toc'), tocItems = get('toc-items');
  const tocToggle = get('rw-open-toc');
  const compactToc = window.matchMedia('(max-width: 860px)');
  const narrowDebate = window.matchMedia('(max-width: 819px)');
  const narrowReview = window.matchMedia('(max-width: 900px)');
  const compactDebate = window.matchMedia('(max-width: 1100px)');
  const workspace = get('detail').parentElement;
  let docked = null;   // 右栏开着时，记住打开之前目录是展开还是收起
  const floatingToc = () => compactToc.matches || Boolean(docked && compactDebate.matches);

  let report;
  try {if(sessionId)report=api?.getReport(sessionId);}catch {}
  if(!report || report.sessionId!==sessionId || !report.html || !report.title) {
    get('unavailable').hidden=false;
    let known=false;try{known=Boolean(sessionId && api?.launchFor(sessionId));}catch {}
    if(known) {
      get('unavailable-message').textContent='此会话暂未生成报告，可返回会话继续写作。';
      get('return-home').textContent='返回会话';
    }
    get('return-home').addEventListener('click',()=>{
      if(known)api.openSession(sessionId);else host.location.assign(workbench.href);
    });
    return;
  }
  const cycle=window.QualityCycle.connect(report,sessionId,report.html);
  if (showGraph) {
    // 图谱页还用原来那几份样式，报告页的关掉
    for (const id of ['graph-layout-style','writing-graph-style']) get(id).media='all';
    document.querySelectorAll('link[data-page="report"]').forEach(link=>{link.disabled=true});
    document.title=report.title+' · 可视化图谱';
    const launch=api.launchFor(sessionId);
    const sameRun=launch && (report.revision===launch.runId || (!launch.runId && report.revision==='original'));
    const writing=sameRun ? {prompt:launch.prompt,template:launch.template,attachments:launch.attachments,definition:api.restore(launch)?.definition} : null;
    const unmount=window.GkxQualityUI.mountReportGraph(document.querySelector('.workspace'),report,cycle,()=>api.showReport(sessionId),writing);
    window.addEventListener('pagehide',event=>{if (!event.persisted) unmount();});
    return;
  }
  function openReviewGraph() {
    get('detail').hidden=true;
    get('report-inspector').hidden=true;
    get('workspace-toolbar').hidden=true;
    api.showReview(sessionId);
  }
  if (!window.QualityCycle.delivered(cycle.get())) {
    openReviewGraph();
    return;
  }
  get('detail').hidden=false;
  get('workspace-toolbar').hidden=false;
  document.title=report.title+' · 报告详情';
  const revision=String(report.revision || report.date || 'initial');
  const draftKey='gkx-writing-detail:draft:v1:'+JSON.stringify([sessionId,revision]);
  let headings = [], activeLink, activeFrame, clickedScrollTop = null;
  // 正文是质量审查交付的那一版，不是审查前的初稿。本机的修改记着是在哪一版上改的，续写出了新版本，旧修改已经并进去，就不再盖上来
  const delivered=cycle.get(), draftVersionKey=draftKey+':version';
  editor.innerHTML=window.reportActions.safeHTML(delivered.html || report.html);

  let activeContent = editor;
  function renderToc(rootEl) {
    if (rootEl) activeContent = rootEl;
    clickedScrollTop = null;
    const slides = [...activeContent.querySelectorAll('.rw-slide')];
    headings = slides.length ? slides
      : [...activeContent.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(el => el.textContent.trim());
    const first = headings[0];
    const hasTitle = first?.tagName === 'H1' && (first.textContent.trim() === report.title || activeContent.querySelectorAll('h1').length === 1);
    if (hasTitle) headings.shift();
    const parents = [];
    let chapter = -1;
    const buttons = headings.map((heading, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      const slide = slides[i];
      const level = slide ? 2 : Number(heading.tagName.slice(1));
      if (slide) drawThumb(b, slide, i + 1);
      else b.title = b.textContent = heading.textContent.trim();
      while (parents.length && parents.at(-1) >= level) parents.pop();
      b.dataset.depth = String(parents.length);
      if (!parents.length) chapter++;
      b.dataset.chapter = String(chapter);
      parents.push(level);
      b.addEventListener('click', () => {
        if (floatingToc()) {
          setToc(false);
          tocToggle.focus({preventScroll:true});
        }
        const box = heading.getBoundingClientRect(), frame = reader.getBoundingClientRect();
        reader.scrollTop += box.top - frame.top - (slide ? Math.max(16, (frame.height - box.height) / 2) : 15);
        // Near the end several headings share the same maximum scroll position.
        clickedScrollTop = reader.scrollTop;
        selectLink(b);
      });
      return b;
    });
    activeLink = null;
    tocItems.replaceChildren(...buttons);
    highlightSection();
  }
  // PPT 的目录是一页页缩略图：把中间那一页复制过来再缩小，不另画一份
  function drawThumb(button, slide, page) {
    const no = document.createElement('span'), sheet = document.createElement('span');
    const copy = slide.cloneNode(true);
    copy.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
    no.className = 'rw-thumb-no';
    no.textContent = page;
    sheet.className = 'rw-thumb-page';
    sheet.append(copy);
    button.className = 'rw-thumb';
    button.setAttribute('aria-label', '第 ' + page + ' 页，' + copy.querySelector('.rw-slide-title').textContent.trim());
    button.replaceChildren(no, sheet);
  }
  // 在幻灯片上改字，缩略图马上跟着变
  get('format-content').addEventListener('input', () => {
    tocItems.querySelectorAll('.rw-thumb').forEach((b, i) => drawThumb(b, headings[i], i + 1));
  });
  function selectLink(link) {
    if (activeLink === link) return;
    activeLink?.removeAttribute('aria-current');
    link?.setAttribute('aria-current','location');
    activeLink = link;
    // Only the chapter being read shows its sections, so the whole outline fits without scrolling.
    for (const b of tocItems.children) {
      const here = b.dataset.chapter === link?.dataset.chapter;
      if (b.dataset.depth !== '0') b.hidden = !here;
      else if (b.nextElementSibling?.dataset.depth > '0') b.setAttribute('aria-expanded', String(here));
    }
    revealActiveLink();
  }
  function revealActiveLink() {
    if (!activeLink || activeLink.hidden || toc.hidden) return;
    const item = activeLink.getBoundingClientRect();
    const list = tocItems.getBoundingClientRect();
    if (item.top < list.top) tocItems.scrollTop += item.top - list.top;
    else if (item.bottom > list.bottom) tocItems.scrollTop += item.bottom - list.bottom;
  }
  function highlightSection() {
    if (toc.hidden) return;
    if (clickedScrollTop !== null && Math.abs(reader.scrollTop - clickedScrollTop) < 1) return;
    clickedScrollTop = null;
    const frame = reader.getBoundingClientRect();
    // 正文看哪个标题刚滚过顶部；幻灯片看哪一页占着屏幕中间
    const paged = Boolean(headings[0]?.matches('.rw-slide'));
    const start = frame.top + (paged ? frame.height / 2 : 24);
    let index = headings.length ? 0 : -1;
    for (let i=0; i<headings.length; i++) {
      if(headings[i].getBoundingClientRect().top > start) break;
      index = i;
    }
    if (paged && reader.scrollTop > 0 && reader.scrollTop + reader.clientHeight > reader.scrollHeight - 2) index = headings.length - 1;
    selectLink(tocItems.children[index]);
  }
  let workbenchUI = null;
  function setToc(open) {
    toc.hidden = !open;
    // 开关一直在顶栏同一个位置，展开、收起都点它
    tocToggle.setAttribute('aria-expanded',String(open));
    tocToggle.dataset.tip=open?'收起目录':'展开目录';
    tocToggle.setAttribute('aria-label',tocToggle.dataset.tip);
    workbenchUI?.syncTocButton(open);
    if(open) highlightSection();
  }
  reader.addEventListener('scroll', () => {
    if (activeFrame || toc.hidden) return;
    activeFrame = requestAnimationFrame(() => { activeFrame=0; highlightSection(); });
  }, {passive:true});
  function saveDraft() {
    try {
      localStorage.setItem(draftKey,window.reportActions.safeHTML(editor.innerHTML));
      localStorage.setItem(draftVersionKey,delivered.version);
      window.ReportFeedback.saved(true);
    } catch { window.ReportFeedback.saved(false); }
    renderToc();
  }
  const entries=(Array.isArray(report.sources)?report.sources:[]).map(source=>{
    if(typeof source!=='string')return source;
    return report.sourceDetails?.find(item=>item?.title===source) || source;
  });
  window.reportActions.init({editor,sessionId,revision,title:report.title,date:report.date,sources:entries,onChange:saveDraft});
  try {
    const draft = localStorage.getItem(draftKey), safe = window.reportActions.safeHTML;
    // 以前存的修改没记版本：和送审的内容一样，说明已经并进新版本；不一样就还是现在这一版的修改
    const madeOn = localStorage.getItem(draftVersionKey) ?? (delivered.task>1 && draft!==null && safe(draft)===safe(cycle.submittedSource()) ? 'merged' : delivered.version);
    if(draft !== null && madeOn === delivered.version) editor.innerHTML = safe(draft);
    else if(draft !== null) { localStorage.removeItem(draftKey); localStorage.removeItem(draftVersionKey); }
  } catch {}
  renderToc();
  setToc(!compactToc.matches);
  compactToc.addEventListener('change', () => {
    if (!docked) setToc(!compactToc.matches);
  });
  document.addEventListener('pointerdown', event => {
    if (floatingToc() && !toc.hidden && !toc.contains(event.target) && !tocToggle.contains(event.target)
      && !event.target.closest('.rw-panel-btn,#report-inspector,[data-op=counter]')) setToc(false);
  });
  // Keep pasted material local and preserve the current document's formatting.
  editor.addEventListener('paste', event => {
    if(event.target.closest('input,textarea'))return;
    event.preventDefault();
    const plain = event.clipboardData?.getData('text/plain');
    if(plain && editor.isContentEditable) document.execCommand('insertText',false,plain);
    else if(plain) window.reportActions.notify('请切回 Word「全文」后再粘贴文字。','info');
  });
  editor.addEventListener('drop', e => e.preventDefault());
  function showSource(e) {
    const marker = e.target.closest('[data-source]');
    if(!marker)return;
    e.preventDefault();
    if(window.CounterReport?.openSource) window.CounterReport.openSource(marker);
    else window.reportActions.run('source',marker);
  }
  editor.addEventListener('click', showSource);
  const sources = get('sources');
  get('references').hidden=entries.length===0;
  get('source-count').textContent='引用材料（'+entries.length+'）';
  entries.forEach((source, index) => {
    const name=typeof source==='string'? source : (source?.title || source?.name || '来源 '+(index+1));
    const item = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.textContent = name; b.dataset.source = String(index+1);
    item.append(b); sources.append(item);
  });
  sources.addEventListener('click',showSource);
  // ---------- 右栏：质量审查、对抗论证、查看依据共用一个位置，一次开一个。三个面板都不拆，切换不会丢进度 ----------
  const inspector=get('report-inspector'), ui=window.ReadingIcons;
  const panels={quality:get('review-panel'),debate:get('debate-panel'),tools:get('review-tools-panel')};
  const names={quality:'质量审查',debate:'对抗论证'};
  const openers={quality:get('open-quality-review'),debate:get('open-debate')};
  const backBtn=get('ins-back'), historyBtn=get('ins-history'), closeBtn=get('ins-close');
  openers.quality.querySelector('.ins-icon').innerHTML=ui.ListChecks;
  openers.debate.querySelector('.ins-icon').innerHTML='<img src="../agent-visualization/images/risk.webp" alt="">';
  backBtn.innerHTML=ui.ArrowLeft;
  historyBtn.innerHTML=ui.History;
  closeBtn.innerHTML=ui.PanelRightClose;
  let mode='debate', returnTab='debate', activity='', debateHead=null, detailTitle='';
  // Anchor to the current selection or a visible block. A raw scrollTop refers
  // to different text after the available line width changes. Do this in one
  // layout pass, without a delayed scroll that would fight a subsequent locate.
  function keepReading(change) {
    const frame = reader.getBoundingClientRect();
    const visible = target => {
      const box = target?.getBoundingClientRect?.();
      return box && box.bottom > frame.top && box.top < frame.bottom;
    };
    const selection = window.getSelection();
    const selected = selection?.rangeCount && activeContent.contains(selection.anchorNode)
      ? selection.getRangeAt(0).cloneRange() : null;
    const marked = window.CSS?.highlights?.get('counter-focus')?.values().next().value;
    // 幻灯片会跟着变大变小，按正看着的那一页对齐
    const middle = frame.top + frame.height / 2;
    const page = Array.from(activeContent.querySelectorAll('.rw-page')).find(el => el.getBoundingClientRect().bottom >= middle);
    const anchor = [selected, marked, page, activeContent.querySelector('.rw-active-block')]
      .find(visible) || Array.from(activeContent.children).find(visible);
    const top = anchor?.getBoundingClientRect().top;
    const atStart = reader.scrollTop < 1;
    const previous = reader.style.overflowAnchor;
    reader.style.overflowAnchor = 'none';
    change();
    if (atStart) reader.scrollTop = 0;
    else if (anchor && anchor.getBoundingClientRect().height > 0) {
      reader.scrollTop += anchor.getBoundingClientRect().top - top;
    }
    reader.style.overflowAnchor = previous;
    if (!toc.hidden) highlightSection();
  }
  function repaint(){
    const visible=!inspector.hidden, tools=mode==='tools';
    // 只有一行标题：面板的第一页写面板的名字，往后写当前这一页的名字，左边带返回
    const head=tools?{title:detailTitle,back:'返回'+names[returnTab]}:mode==='quality'?{title:names.quality}:debateHead||{title:names.debate};
    get('ins-detail-title').textContent=head.title;
    get('ins-detail-note').textContent=head.note||'';
    // 研究版里也能点开参考文献，那时没有对抗论证可以返回
    backBtn.hidden=!head.back||(editor.hidden&&!(tools&&returnTab==='quality'));
    if(head.back){backBtn.dataset.tip=head.back;backBtn.setAttribute('aria-label',head.back)}
    historyBtn.hidden=mode!=='debate'||debateHead?.history===false;
    for(const [key,panel] of Object.entries(panels))panel.hidden=!visible||mode!==key;
    for(const [key,button] of Object.entries(openers)){
      const on=visible&&mode===key;
      const note=key==='debate'?activity||'让反方帮你挑一句话的毛病':'系统写完后自己查的整份结果';
      button.setAttribute('aria-expanded',String(on));
      button.dataset.tip=(on?'收起':'打开')+names[key]+' · '+note;
      button.setAttribute('aria-description',button.dataset.tip);
    }
    openers.debate.toggleAttribute('data-active',!!activity&&!(visible&&mode==='debate'));
  }
  function setInspector(next, reason='user', focus=false){
    workbenchUI?.hideTools();
    const visible=!inspector.hidden, show=!!next, prev=visible?mode:'';
    if(next==='tools'&&prev!=='tools')returnTab=prev||'debate';
    // Measure before hiding a panel. A hidden scroll container reports zero.
    const leave=()=>{if(prev==='debate'&&next!=='debate')window.CounterReview?.suspend?.()};
    const apply=()=>{leave();if(next)mode=next;else if(mode==='tools')mode=returnTab;};
    if(visible!==show)keepReading(()=>{
      apply();
      inspector.hidden=!show;
      workspace.classList.toggle('inspecting',show);
      if(show){
        docked={toc:!toc.hidden};
        if(compactDebate.matches)setToc(false);
      }else{
        const before=docked;docked=null;
        if(before)setToc(before.toc&&!compactToc.matches);
      }
      repaint();
    });
    else {apply();repaint()}
    if(prev==='tools'&&next!=='tools')window.CounterReport?.clearFocus?.();
    if(prev==='quality'&&next!=='quality')window.CSS?.highlights?.delete('qa-locate');
    if(next==='debate'&&reason!=='direct'&&prev!=='debate')window.CounterReview?.resume?.();
    if(focus)(next?(mode==='tools'&&!backBtn.hidden?backBtn:panels[mode]):openers[mode]).focus({preventScroll:true});
  }
  // 点一下打开，再点一下收起；开着另一个就直接换过来
  function toggle(key){
    if(!inspector.hidden&&mode===key)setInspector(null,'user',true);
    else setInspector(key,'user',true);
  }
  window.ReportDebateLayout={
    setOpen(on){
      if(on)setInspector('debate','direct');
      else if(!inspector.hidden&&mode!=='quality')setInspector(null,'direct');
    },
    setActivity(label){if(activity===label)return;activity=label;repaint()},
    setHead(head){debateHead=head;repaint()}
  };
  backBtn.onclick=()=>{
    if(mode==='tools')return setInspector(returnTab,'user',true);
    window.CounterReview?.back();
    if(backBtn.hidden)panels.debate.focus({preventScroll:true});
  };
  closeBtn.onclick=()=>setInspector(null,'user',true);
  historyBtn.onclick=()=>window.CounterReview?.history();
  inspector.addEventListener('review-locate',()=>{if(narrowDebate.matches)setInspector(null)});
  // 对抗论证要在能改的 Word「全文」里用，换到别的视图就隐藏，右栏一起收起，回来再恢复。
  // 质量审查看的是整份报告，换个视图照样能用；只有 PPT 要留出宽度看大页，先把它收起，按钮还在。
  let parked='';
  window.addEventListener('report-view-change',()=>{
    const away=editor.hidden, slides=workspace.dataset.format==='ppt';
    const leaving=away&&!openers.debate.hidden;
    if(leaving)parked='';
    if(away&&!inspector.hidden&&(mode!=='quality'||slides)){
      if(leaving||mode==='quality')parked=mode;
      setInspector(null,'auto');
    }
    openers.debate.hidden=away;
    const back=!away||(parked==='quality'&&!slides)?parked:'';
    if(back)parked='';
    if(back&&(inspector.hidden||mode!=='quality'))setInspector(back,'auto');
    else repaint();
  });
  compactDebate.addEventListener('change',()=>{
    if(docked)keepReading(()=>setToc(!compactDebate.matches&&docked.toc));
  });
  window.GkxQualityReview.init(get('quality-review-slot'),{
    report, sessionId, editor, entries, cycle, openReviewGraph, readDraft:() => localStorage.getItem(draftKey), showGraph:()=>api.showGraph(sessionId)
  });
  workbenchUI = window.ReportWorkbench?.init({
    editor, reader, report, entries, cycle, sessionId, revision, draftKey,
    onTocRefresh: target => renderToc(target),
    onShowGraph: () => api.showGraph(sessionId),
    onToggleToc: () => {
      const open=toc.hidden;
      if(open&&narrowDebate.matches&&!inspector.hidden)setInspector(null);
      keepReading(()=>setToc(open));
    },
    onOpenQuality: () => toggle('quality'),
    onOpenDebate: () => toggle('debate')
  });
  window.CounterReport?.mount({editor, reader, api, sessionId, revision, report, cycle, draftKey, entries,
    showReviewDetail(_panel,title){detailTitle=title;setInspector('tools','user',true)}
  });
  const stopSync = cycle.subscribe(state => workbenchUI?.showRevisionList(state));
  window.addEventListener('pagehide', e => { if (!e.persisted) stopSync(); });
  // 质量审查里的「定位原句」要在全文里看。正在看别的视图时，先切回全文再定位。
  panels.quality.addEventListener('click',e=>{
    if(editor.hidden&&e.target.closest('[data-qa-locate],[data-qa-after]'))workbenchUI?.showFullText();
  },true);
  panels.quality.addEventListener('click',e=>{
    if(narrowReview.matches&&e.target.closest('[data-qa-locate],[data-qa-after]'))setInspector(null);
  });
  // 打开报告时，质量审查默认开着；窗口窄就先收起，正文优先
  repaint();
  if(!narrowReview.matches)setInspector('quality','auto');
  narrowReview.addEventListener('change',()=>{
    if(!narrowReview.matches){if(inspector.hidden&&!editor.hidden)setInspector('quality','auto')}
    else if(!inspector.hidden&&mode==='quality')setInspector(null,'auto');
  });
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.key!=='Escape'||document.querySelector('dialog[open], .qa-portals [role="dialog"][aria-modal="true"]'))return;
    if(!toc.hidden&&floatingToc()){setToc(false);tocToggle.focus()}
    else if(!inspector.hidden&&mode==='tools')backBtn.hidden?setInspector(null,'user',true):backBtn.click();
  });
})();
