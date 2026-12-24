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
    upload:'<path d="M7 18H6a4 4 0 0 1-1-7.9 7 7 0 0 1 13.5-.4A4.3 4.3 0 0 1 18 18h-1M12 20V11m-3 3 3-3 3 3"/>',
    'panel-close':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 4v16m7-11-3 3 3 3"/>'
  };
  document.querySelectorAll('i[data-icon]').forEach(el => {
    el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + paths[el.dataset.icon] + '</svg>';
  });
  const get = id => document.getElementById(id);
  const reader = get('reader'), editor = get('editor'), toc = get('toc'), tocItems = get('toc-items');
  const tocToggle = get('rw-open-toc');
  const compactToc = window.matchMedia('(max-width: 860px)');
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
    get('writing-graph-style').media='all';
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
    get('review-panel').hidden=true;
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
  editor.innerHTML=window.reportActions.safeHTML(report.html);

  let activeContent = editor;
  function renderToc(rootEl) {
    if (rootEl && rootEl.nodeType === 1) activeContent = rootEl;
    clickedScrollTop = null;
    if (Array.isArray(rootEl)) {
      headings = [];
      const buttons = rootEl.map(item => {
        const b = document.createElement('button');
        b.type = 'button';
        b.title = item.label;
        b.textContent = item.label;
        const depth = Number(item.depth ?? 0);
        b.dataset.depth = String(depth);
        b.style.setProperty('--toc-indent', (8 + depth * 14) + 'px');
        b.addEventListener('click', () => {
          if (compactToc.matches) {
            setToc(false);
            tocToggle.focus({preventScroll:true});
          }
          item.activate?.();
          selectLink(b);
        });
        return b;
      });
      activeLink = null;
      tocItems.replaceChildren(...buttons);
      highlightSection();
      return;
    }
    headings = [...activeContent.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(el => el.textContent.trim());
    const first = headings[0];
    const hasTitle = first?.tagName === 'H1' && (first.textContent.trim() === report.title || activeContent.querySelectorAll('h1').length === 1);
    if (hasTitle) headings.shift();
    const parents = [];
    const buttons = headings.map(heading => {
      const b = document.createElement('button');
      b.type = 'button';
      b.title = heading.textContent.trim();
      const level = Number(heading.tagName.slice(1));
      b.textContent = b.title;
      while (parents.length && parents.at(-1) >= level) parents.pop();
      b.dataset.depth = String(parents.length);
      b.style.setProperty('--toc-indent', (8 + parents.length * 14) + 'px');
      parents.push(level);
      b.addEventListener('click', () => {
        if (compactToc.matches) {
          setToc(false);
          tocToggle.focus({preventScroll:true});
        }
        reader.scrollTop += heading.getBoundingClientRect().top - reader.getBoundingClientRect().top - 15;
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
  function selectLink(link) {
    if (activeLink === link) return;
    activeLink?.removeAttribute('aria-current');
    link?.setAttribute('aria-current','location');
    activeLink = link;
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
    const start = reader.getBoundingClientRect().top + 24;
    let index = -1;
    for (let i=0; i<headings.length; i++) {
      if(headings[i].getBoundingClientRect().top > start) break;
      index = i;
    }
    selectLink(tocItems.children[index]);
  }
  let workbenchUI = null;
  function setToc(open) {
    toc.hidden = !open;
    if (tocToggle) tocToggle.hidden = open;
    workbenchUI?.syncTocButton(open);
    if(open) highlightSection();
  }
  reader.addEventListener('scroll', () => {
    if (activeFrame || toc.hidden) return;
    activeFrame = requestAnimationFrame(() => { activeFrame=0; highlightSection(); });
  }, {passive:true});
  function saveDraft() {
    try { localStorage.setItem(draftKey,editor.innerHTML); }
    catch { window.reportActions.notify('浏览器存储空间不足，当前修改仅在本页保留。'); }
    renderToc();
  }
  const entries=(Array.isArray(report.sources)?report.sources:[]).map(source=>{
    if(typeof source!=='string')return source;
    return report.sourceDetails?.find(item=>item?.title===source) || source;
  });
  window.reportActions.init({editor,sessionId,revision,title:report.title,date:report.date,sources:entries,onChange:saveDraft});
  try {
    const draft = localStorage.getItem(draftKey);
    if(draft !== null) editor.innerHTML = window.reportActions.safeHTML(draft);
  } catch {}
  renderToc();
  setToc(!compactToc.matches);
  compactToc.addEventListener('change', () => setToc(!compactToc.matches));
  document.addEventListener('pointerdown', event => {
    if (compactToc.matches && !toc.hidden && !toc.contains(event.target) && !tocToggle.contains(event.target)) setToc(false);
  });
  // Keep pasted material local and preserve the current document's formatting.
  editor.addEventListener('paste', event => {
    event.preventDefault();
    const plain = event.clipboardData?.getData('text/plain');
    if(plain) document.execCommand('insertText',false,plain);
  });
  editor.addEventListener('drop', e => e.preventDefault());
  function showSource(e) {
    const marker = e.target.closest('[data-source]');
    if(marker) { e.preventDefault(); window.reportActions.run('source',marker); }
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
  const reviewPanel = get('review-panel');
  const openReview = get('open-quality-review');
  const closeReview = get('close-quality-review');
  const narrowReview = window.matchMedia('(max-width:900px)');
  function setReviewOpen(open, moveFocus = false) {
    reviewPanel.hidden = !open;
    openReview.hidden = open;
    openReview.setAttribute('aria-expanded', String(open));
    reviewPanel.parentElement.classList.toggle('review-open', open);
    if (moveFocus) (open ? closeReview : openReview).focus({preventScroll:true});
  }
  window.GkxQualityReview.init(get('quality-review-slot'),{
    report, sessionId, editor, entries, cycle, openReviewGraph, readDraft:() => localStorage.getItem(draftKey), showGraph:()=>api.showGraph(sessionId)
  });
  workbenchUI = window.ReportWorkbench?.init({
    editor, reader, report, entries, cycle, sessionId, revision, draftKey,
    onTocRefresh: target => renderToc(target),
    onShowGraph: () => api.showGraph(sessionId),
    onToggleToc: () => { setToc(toc.hidden); if (!toc.hidden) (activeLink || get('close-toc')).focus(); },
    onOpenReview: () => setReviewOpen(true, true)
  });
  workbenchUI?.syncTocButton(!toc.hidden);
  setReviewOpen(!narrowReview.matches);
  closeReview.addEventListener('click', () => setReviewOpen(false,true));
  narrowReview.addEventListener('change', () => setReviewOpen(!narrowReview.matches));
  reviewPanel.addEventListener('click', event => {
    if (narrowReview.matches && event.target.closest('[data-qa-locate],[data-qa-after]')) setReviewOpen(false,true);
  });
  get('close-toc').addEventListener('click', () => { setToc(false); tocToggle?.focus(); });
  document.addEventListener('keydown', e => {
    if(!e.defaultPrevented && e.key==='Escape' && !document.querySelector('dialog[open], .qa-portals [role="dialog"][aria-modal="true"], .rw-variant-pop') && !toc.hidden) {
      setToc(false); tocToggle?.focus();
    }
  });
})();
