(() => {
  'use strict';

  if(location.hash==='#ahead')return;      // 首页提前来取文件的，什么都不用做
  const params=new URLSearchParams(location.search);
  const sessionId=new URLSearchParams(location.hash.slice(1)).get('session')||params.get('session');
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
  // 用户主动收起的目录不应被审查栏开合或视口变化重新打开。
  let docked = false, tocExpanded = true;
  const floatingToc = () => compactToc.matches || (docked && compactDebate.matches);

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
  // 同一份示例报告可单独演示材料状态，草稿、版本和生成内容都与日常预览隔离。
  const previewParams=new URLSearchParams(host.location.search);
  const preview = sessionId === 'sample-battery-reading' && previewParams.get('materials');
  const auditExample = sessionId==='sample-battery-reading' && previewParams.get('review')==='example';
  const namespace = report.reviewPreview ? ':review-preview' : auditExample ? ':audit-example' : ['empty', 'edited'].includes(preview) ? ':materials-' + preview : '';
  const revision = String(report.revision || report.date || 'initial') + namespace;
  const draftKey='gkx-writing-detail:draft:v1:'+JSON.stringify([sessionId,revision]);
  let headings = [], activeLink, activeFrame, clickedScrollTop = null;
  // 正文是质量审查交付的那一版，不是审查前的初稿。本机的修改记着是在哪一版上改的，续写出了新版本，旧修改已经并进去，就不再盖上来
  const delivered=cycle.get(), draftVersionKey=draftKey+':version';
  editor.innerHTML=window.reportActions.safeHTML(delivered.html || report.html);

  let activeContent = editor, tocLinks = [], pointLanding = null;
  function dismissFloatingToc() {
    if (!floatingToc()) return;
    setToc(false);
    tocToggle.focus({preventScroll:true});
  }
  const pointSection = point => headings.findLastIndex(heading =>
    heading.compareDocumentPosition(point) & Node.DOCUMENT_POSITION_FOLLOWING
  );

  // 章节保持原来的定位行为。数量是独立按钮，只使用正文已识别出的观点。
  let activePoint = null;
  const shortcutByPoint = new Map();
  window.addEventListener('report-point-active', ({ detail }) => {
    shortcutByPoint.get(activePoint)?.classList.remove('is-current');
    activePoint = detail;
    shortcutByPoint.get(activePoint)?.classList.add('is-current');
  });
  function syncChapterPoints() {
    shortcutByPoint.clear();
    tocItems.querySelectorAll('.toc-point').forEach(el => el.remove());
    if (activeContent !== editor) return;
    const chapters = tocLinks.filter(link => link.dataset.depth === '0');
    const groups = new Map();
    for (const point of editor.querySelectorAll(':scope > p.rw-key-point')) {
      const index = pointSection(point);
      if (index < 0) continue;
      const chapter = chapters[tocLinks[index].dataset.chapter];
      if (!groups.has(chapter)) groups.set(chapter, []);
      groups.get(chapter).push(point);
    }
    for (const [chapter, points] of groups) {
      const shortcut = document.createElement('button');
      shortcut.type = 'button';
      shortcut.className = 'toc-point';
      shortcut.setAttribute('aria-controls', 'reader');
      const label = points.length + ' 条观点';
      shortcut.textContent = label;
      for (const point of points) shortcutByPoint.set(point, shortcut);
      shortcut.classList.toggle('is-current', points.includes(activePoint));
      shortcut.dataset.tip = points.length > 1 ? '定位本章第一条观点' : '定位本章观点';
      shortcut.setAttribute('aria-label', chapter.textContent + '，' + label + '，' + shortcut.dataset.tip);
      shortcut.addEventListener('click', () => {
        dismissFloatingToc();
        workbenchUI?.locatePoint(points[0]);
      });
      chapter.parentElement.append(shortcut);
    }
  }
  window.addEventListener('report-points-change', syncChapterPoints);
  // 直接选中要读的章节，避免平滑滚动时依次展开途经的所有小节。
  function followDestination(top, point) {
    const index = point ? pointSection(point) : sectionAt(top);
    const moving = 'onscrollend' in reader && Math.abs(reader.scrollTop - top) > 1;
    clickedScrollTop = null;
    pointLanding = { top, index, moving };
    highlightSection();
  }
  // 改在眼前看不到的地方：目录里那一节亮一下
  window.addEventListener('report-text-changed', ({ detail }) => {
    const link = tocLinks[pointSection(detail)];
    if (!link || toc.hidden) return;
    window.ReviewMotion.flash((link.parentElement.hidden ? tocLinks.find(b => b.dataset.chapter === link.dataset.chapter) : link).parentElement);
  });
  window.addEventListener('report-point-locate', ({ detail }) => followDestination(detail.top, detail.point));
  reader.addEventListener('scrollend', () => {
    if (!pointLanding) return;
    pointLanding.moving = false;
    highlightSection();
  });
  function renderToc(rootEl) {
    if (rootEl) activeContent = rootEl;
    pointLanding = null;
    clickedScrollTop = null;
    const slides = [...activeContent.querySelectorAll('.rw-slide')];
    headings = slides.length ? slides
      : [...activeContent.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(el => el.textContent.trim());
    const first = headings[0];
    const hasTitle = first?.tagName === 'H1' && (first.textContent.trim() === report.title || activeContent.querySelectorAll('h1').length === 1);
    if (hasTitle) headings.shift();
    const parents = [];
    let chapter = -1;
    tocLinks = headings.map((heading, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      const slide = slides[i];
      const level = slide ? 2 : Number(heading.tagName.slice(1));
      if (slide) drawThumb(b, slide, i + 1);
      else {
        b.className = 'toc-link';
        b.title = b.textContent = heading.textContent.trim();
      }
      while (parents.length && parents.at(-1) >= level) parents.pop();
      b.dataset.depth = String(parents.length);
      if (!parents.length) chapter++;
      b.dataset.chapter = String(chapter);
      parents.push(level);
      b.addEventListener('click', () => {
        pointLanding = null;
        dismissFloatingToc();
        const box = heading.getBoundingClientRect(), frame = reader.getBoundingClientRect();
        reader.scrollTop += box.top - frame.top - (slide ? Math.max(16, (frame.height - box.height) / 2) : 15);
        // Near the end several headings share the same maximum scroll position.
        clickedScrollTop = reader.scrollTop;
        selectLink(b);
      });
      return b;
    });
    const size = get('rw-toc-size');
    size.textContent = chapter < 0 ? '' : '共 ' + (chapter + 1) + ' 章';
    activeLink = null;
    tocItems.replaceChildren(...tocLinks.map(link => {
      const row = document.createElement('div');
      row.className = 'toc-row';
      if (link.dataset.depth === '0') row.classList.add('toc-chapter');
      row.append(link);
      return row;
    }));
    syncChapterPoints();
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
    for (const [i, b] of tocLinks.entries()) {
      const here = b.dataset.chapter === link?.dataset.chapter;
      if (b.dataset.depth !== '0') b.parentElement.hidden = !here;
      else if (tocLinks[i + 1]?.dataset.depth > '0') b.setAttribute('aria-expanded', String(here));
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
  function sectionAt(top) {
    const frame = reader.getBoundingClientRect();
    // 正文看哪个标题刚滚过顶部；幻灯片看哪一页占着屏幕中间
    const paged = Boolean(headings[0]?.matches('.rw-slide'));
    const start = frame.top + (paged ? frame.height / 2 : 24) + top - reader.scrollTop;
    let index = headings.length ? 0 : -1;
    for (let i=0; i<headings.length; i++) {
      if(headings[i].getBoundingClientRect().top > start) break;
      index = i;
    }
    if (top > 0 && top + reader.clientHeight > reader.scrollHeight - 2) index = headings.length - 1;
    return index;
  }
  function highlightSection() {
    if (toc.hidden) return;
    if (pointLanding?.index >= 0 && (pointLanding.moving || Math.abs(reader.scrollTop - pointLanding.top) <= 1)) {
      selectLink(tocLinks[pointLanding.index]);
      return;
    }
    pointLanding = null;
    if (clickedScrollTop !== null && Math.abs(reader.scrollTop - clickedScrollTop) < 1) return;
    clickedScrollTop = null;
    selectLink(tocLinks[sectionAt(reader.scrollTop)]);
  }
  let workbenchUI = null;
  function setToc(open) {
    // 网页使用内置章节入口，不改变正文和简报共用的目录偏好。
    tocToggle.hidden = workspace.dataset.format === 'html';
    open = open && !tocToggle.hidden;
    toc.hidden = !open;
    tocToggle.setAttribute('aria-expanded',String(open));
    tocToggle.dataset.tip=open?'收起目录':'展开目录';
    tocToggle.setAttribute('aria-label',tocToggle.dataset.tip);
    workbenchUI?.syncTocButton(open);
    if(open) highlightSection();
  }
  function followOutline() {
    if (activeFrame) return;
    activeFrame = requestAnimationFrame(() => {
      activeFrame = 0;
      highlightSection();
    });
  }
  reader.addEventListener('scroll', followOutline, { passive: true });
  const readingSize = new ResizeObserver(followOutline);
  readingSize.observe(reader);
  readingSize.observe(editor.closest('.paper'));
  readingSize.observe(get('mat-notice'));
  editor.addEventListener('input', () => { if (!editor.hidden) followOutline(); });
  window.addEventListener('report-view-change', followOutline);
  function draftEntries(html) {
    return [[draftVersionKey, delivered.version], [draftKey, html]];
  }
  // 手动保存（12-28）：改了正文不自动存，点「保存」才存。页面不对用户说“有修改”：它只比得出两份正文一不一样，
  // 看不出改了什么、改完没有。所以只在离开的那一刻比一下，一样就直接走，不一样才问要不要保存。
  // savedHTML 是上次存好的正文；known 是这个页面最后一次读到或写入的那份存稿，别的页面改过就对不上
  const safeNow = () => window.reportActions.safeHTML(editor.innerHTML);
  const storedDraft = () => { try { return localStorage.getItem(draftKey); } catch { return null; } };
  let savedHTML = null, known = null, dirty = false, dropped = false;
  const whenClean = [], whenDiscarded = [];
  const differs = () => !dropped && savedHTML !== null && safeNow() !== savedHTML;
  function settle(html) {                 // 正文和存好的一样了
    savedHTML = html; known = storedDraft(); dirty = false;
    for (const fn of whenClean) fn();
  }
  function saveDraft(event) {
    if (savedHTML !== null) {
      if (event.detail?.draftSaved) settle(safeNow());   // 恢复历史版本时，正文已经和版本一起存好
      else if (differs() !== dirty) {     // 只给审查记录用：正文改回去了，记录也算存好
        dirty = !dirty;
        if (!dirty) for (const fn of whenClean) fn();
      }
    }
    renderToc();
  }
  function saveNow() {
    const html = safeNow();
    if (html !== savedHTML) {
      try { for (const [key, value] of draftEntries(html)) localStorage.setItem(key, value); }
      catch { window.ReportFeedback.saved(false); return false; }
      settle(html);
    }
    return true;
  }
  function pressSave() { if (saveNow()) window.ReportFeedback.saved(true); }
  function discardDraft() {               // 不保存就离开：没存的这段时间做的审查处理一并作废
    if (!differs()) return;
    dropped = true;
    for (const fn of whenDiscarded) fn();
  }
  // 交付前自动审查的几稿，最后一稿是交付的那一版（final）
  function deliveredVersions() {
    const state = cycle.get();
    const rows = [...(state.previous || []), state].flatMap(task => {
      const drafts = (task.history || []).filter(row => row.version && row.html);
      return drafts.map((row, i) => ({ ...row, final: i === drafts.length - 1 }));
    });
    if (!rows.length) rows.push({ version: delivered.version || 'v1.0', html: delivered.html || report.html, final: true });
    const base = Number(report.date) || Date.now();
    return rows.map((row, i) => ({ name: row.version, final: row.final, html: row.html, builtin: true,
      date: row.date || row.at || base - (rows.length - 1 - i) * 12 * 60000 }));
  }
  window.ReportDraft = {
    dirty: () => dirty, save: saveNow, intact: () => storedDraft() === known,
    matches: html => window.reportActions.safeHTML(html) === safeNow(),   // 现在的正文是不是就是这一份
    onClean(fn) { whenClean.push(fn); }, onDiscard(fn) { whenDiscarded.push(fn); }
  };
  window.addEventListener('gkx-draft-saved', () => settle(safeNow()));   // 创建新版本时，正文也一起存好了
  const entries=(Array.isArray(report.sources)?report.sources:[]).map(source=>{
    if(typeof source!=='string')return source;
    return report.sourceDetails?.find(item=>item?.title===source) || source;
  });
  window.reportActions.init({editor,sessionId,revision,title:report.title,date:report.date,sources:entries,draftEntries,deliveredVersions,hasDraft:() => storedDraft() !== null,onChange:saveDraft});
  let exampleParagraph;
  try {
    const draft = localStorage.getItem(draftKey), safe = window.reportActions.safeHTML;
    // 以前存的修改没记版本：和送审的内容一样，说明已经并进新版本；不一样就还是现在这一版的修改
    const madeOn = localStorage.getItem(draftVersionKey) ?? (delivered.task>1 && draft!==null && safe(draft)===safe(cycle.submittedSource()) ? 'merged' : delivered.version);
    // 仅在第一次打开「正文已修改」示例时建立旧稿，已有草稿始终优先。
    if (auditExample && draft===null) {
      // 在同一份示例报告里演示人工核实与自动更正。测试文字不进入日常草稿或汇报材料。
      const body=[...editor.querySelectorAll(':scope > p')];
      const add=(match,text)=>body.find(p=>p.textContent.includes(match))?.append(document.createTextNode(text));
      add('评估一个项目','首批试点拟覆盖6个场景。。');
      add('本报告按电解质','需核对样品的转运时问。');
      add('回看近五年','试用方案应结合行业发发展情况进一步进一步细化。');
      add('从材料到电芯','首批试点拟覆盖8个场景，仍需核实供应商“全国领先”的说法。');
    } else if (preview === 'edited' && draft === null) {
      const p = editor.querySelector('p');
      const lead = '完成中试验证的固态电池适合先做小批试用。';
      if (p?.textContent.startsWith(lead)) {
        p.textContent = p.textContent.replace(lead, '固态电池通过中试验证后，建议先在单一场景开展小批试用。');
        exampleParagraph = p;
      }
    }
    if(draft !== null && madeOn === delivered.version) editor.innerHTML = safe(draft);
    else if(draft !== null) { localStorage.removeItem(draftKey); localStorage.removeItem(draftVersionKey); }
  } catch {}
  renderToc();
  setToc(!compactToc.matches);
  followOutline();
  compactToc.addEventListener('change', () => {
    if (!docked) setToc(tocExpanded && !compactToc.matches);
  });
  document.addEventListener('pointerdown', event => {
    if (floatingToc() && !toc.hidden && !toc.contains(event.target) && !tocToggle.contains(event.target)
      && !event.target.closest('#rw-open-review,#report-inspector')) setToc(false);
  });
  // Keep pasted material local and preserve the current document's formatting.
  editor.addEventListener('paste', event => {
    if(event.target.closest('input,textarea'))return;
    event.preventDefault();
    const plain = event.clipboardData?.getData('text/plain');
    if(plain && editor.isContentEditable) document.execCommand('insertText',false,plain);
    else if(plain) window.reportActions.notify('请返回报告正文后再粘贴文字。','info');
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
  // ---------- 右栏：质量审查、对抗审查、查看依据共用一个位置，一次开一个。三个面板都不拆，切换不会丢进度 ----------
  const inspector=get('report-inspector'), ui=window.ReadingIcons;
  const panels={quality:get('quality-area'),debate:get('debate-panel'),tools:get('review-tools-panel')};
  const names={quality:'质量审查',debate:'对抗审查'};
  const openers={quality:get('open-quality-review'),debate:get('open-debate')};
  const reviewEntry=get('rw-open-review'), panelHeading=get('ins-detail-head');
  const backBtn=get('ins-back'), rulesBtn=get('ins-rules'), closeBtn=get('ins-close');
  const changesBtn=get('ins-changes');
  rulesBtn.innerHTML=ui.SlidersHorizontal;
  changesBtn.innerHTML=ui.History;
  backBtn.innerHTML=ui.ArrowLeft;
  closeBtn.innerHTML=ui.PanelRightClose;
  let mode='quality', returnTab='quality', activity='', detailTitle='';
  let reviewDismissed=false;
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
    reviewEntry.hidden=editor.hidden;
    reviewEntry.setAttribute('aria-expanded',String(visible));
    panelHeading.hidden=!tools;
    const head=tools?{title:detailTitle,back:'返回'+names[returnTab]}:{title:names[mode]};
    get('ins-detail-title').textContent=head.title;
    get('ins-detail-note').textContent=head.note||'';
    backBtn.hidden=!head.back;
    if(head.back){backBtn.dataset.tip=head.back;backBtn.setAttribute('aria-label',head.back)}
    changesBtn.hidden=tools;
    rulesBtn.hidden=mode!=='quality';
    for(const [key,panel] of Object.entries(panels))panel.hidden=!visible||mode!==key;
    for(const [key,button] of Object.entries(openers)){
      const on=visible&&mode===key;
      const note=key==='debate'?activity||'核对观点依据、论证逻辑与适用条件':'查看正文问题与修正建议';
      button.setAttribute('aria-expanded',String(on));
      button.dataset.tip=names[key]+' · '+note;
      button.setAttribute('aria-description',button.dataset.tip);
    }
    const pending=!!activity&&!(visible&&mode==='debate');
    openers.debate.toggleAttribute('data-active',pending);
    reviewEntry.toggleAttribute('data-active',pending&&!visible);
    reviewEntry.dataset.tip=visible?'收起报告审阅':pending?'对抗审查 · '+activity:'展开报告审阅 · 质量审查与对抗审查';
    reviewEntry.setAttribute('aria-description',reviewEntry.dataset.tip);
  }
  function setInspector(next, reason='user', focus=false){
    if (next && editor.hidden) return;
    if (reason==='user') reviewDismissed=!next;
    // 自适应收放审阅栏时，正文的选区浮层会自行重新定位。
    if(reason!=='auto')workbenchUI?.hideTools();
    const visible=!inspector.hidden, show=!!next, prev=visible?mode:'';
    if(next==='tools'&&prev!=='tools'&&reason!=='auto')returnTab=prev||'debate';
    // Measure before hiding a panel. A hidden scroll container reports zero.
    const leave=()=>{if(prev==='debate'&&next!=='debate')window.CounterReview?.suspend?.()};
    const apply=()=>{leave();if(next)mode=next;else if(mode==='tools')mode=returnTab;};
    const motion=window.ReviewMotion, change=()=>keepReading(()=>{
      apply();
      inspector.hidden=!show;
      workspace.classList.toggle('inspecting',show);
      docked = show;
      setToc(tocExpanded && !floatingToc());
      repaint();
    });
    if(visible!==show)motion&&reason!=='auto'?motion.panes(change):change();
    else {
      apply();repaint();
      if(prev&&prev!==mode)motion?.appear(panels[mode]);
    }
    if(prev==='tools'&&next!=='tools')window.CounterReport?.clearFocus?.();
    if(prev==='quality'&&next!=='quality')window.CounterReport?.clearFocus?.();
    if(focus)(next?(mode==='tools'&&!backBtn.hidden?backBtn:panels[mode]):reviewEntry).focus({preventScroll:true});
  }
  // 栏内按钮只切换审阅方式，顶栏入口常驻并控制右栏开合。
  function openReview(key){
    if(inspector.hidden || mode!==key) setInspector(key,'user');
    openers[key].focus({preventScroll:true});
  }
  reviewEntry.addEventListener('click',()=>{
    setInspector(inspector.hidden ? mode : null, 'user');
  });
  window.ReportDebateLayout={
    setOpen(on){
      if(on)setInspector('debate','direct');
      else if(!inspector.hidden&&mode!=='quality')setInspector(null,'direct');
    },
    setActivity(label){if(activity===label)return;activity=label;repaint()}
  };
  backBtn.onclick=()=>setInspector(returnTab,'user',true);
  closeBtn.onclick=()=>setInspector(null,'user',true);
  changesBtn.onclick=()=>window.CounterReview.edits();
  rulesBtn.onclick=()=>window.CounterReview.rules();
  inspector.addEventListener('review-locate',({detail})=>{
    if(mode==='quality'?narrowReview.matches:narrowDebate.matches)setInspector(null);
    if(!detail?.range)return;
    // Match the clicked paragraph, even if the previous heading is still visible above it.
    const box=detail.range.getBoundingClientRect(), frame=reader.getBoundingClientRect();
    // 原句已经在眼前，就不动
    const y=box.top-frame.top;
    if(y<32||y+box.height>frame.height*.74)reader.scrollTop+=y-Math.max(24,(frame.height-box.height)/3);
    followDestination(reader.scrollTop,detail.block);
  });
  // 离开正文时暂存右栏，只在返回正文时恢复。材料之间互切不改变记录。
  let parked='';
  window.addEventListener('report-view-change',()=>{
    if(editor.hidden && !inspector.hidden){
      parked=mode;
      setInspector(null,'auto');
    } else if(!editor.hidden && parked){
      const restore=parked;
      parked='';
      setInspector(restore,'auto');
    } else {
      setToc(tocExpanded && !floatingToc());
      repaint();
    }
  });
  compactDebate.addEventListener('change',()=>{
    if(docked)keepReading(()=>setToc(tocExpanded && !compactDebate.matches));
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
      if (!floatingToc()) tocExpanded = open;
      const change=()=>keepReading(()=>setToc(open));
      window.ReviewMotion?window.ReviewMotion.panes(change):change();
    },
    onOpenQuality: () => openReview('quality'),
    onOpenDebate: () => openReview('debate')
  });
  if (exampleParagraph && workbenchUI) {
    // 保存两份材料的原始快照，再通过正文编辑流程使其进入待更新状态。
    workbenchUI.generateMissingMaterials();
    exampleParagraph.textContent = exampleParagraph.textContent.replace('单一场景', '两个典型场景');
    editor.dispatchEvent(new Event('input', { bubbles: true }));
  }
  window.ReportAudit.init({editor,report,cycle,sessionId,revision,draftKey,auditExample});
  window.CounterReport?.mount({editor, reader, api, sessionId, revision, report, cycle, draftKey, entries,
    showReviewDetail(_panel,title){detailTitle=title;setInspector('tools','user',true)}
  });
  const stopSync = cycle.subscribe(() => workbenchUI?.showRevisionList());
  settle(safeNow());                      // 以打开时的正文为准
  get('rw-save').addEventListener('click', pressSave);
  document.addEventListener('keydown', event => {
    if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey || event.key.toLowerCase() !== 's') return;
    event.preventDefault();
    pressSave();
  });
  // 离开这一页（切到别的会话、返回图谱、新建报告……）之前，外壳先来问要不要保存
  let asking = null;
  const leaveGuard = {
    hash: api.hashFor('report', sessionId),
    dirty: () => !!window.frameElement && differs(),
    ask: () => asking ||= window.reportActions.confirmLeave().then(choice => {
      asking = null;
      if (choice === 'save') return saveNow();          // 没存上就留在这一页
      if (choice === 'discard') { discardDraft(); return true; }
      return false;
    })
  };
  host.reportLeaveGuard = leaveGuard;
  // 关掉或刷新整个网页时，只能用浏览器自带的提示
  window.addEventListener('beforeunload', event => {
    if (differs()) { event.preventDefault(); event.returnValue = ''; }
  });
  window.addEventListener('pagehide', event => {
    if (host.reportLeaveGuard === leaveGuard) delete host.reportLeaveGuard;
    if (!event.persisted) discardDraft();
  });
  window.addEventListener('pagehide', e => { if (!e.persisted) stopSync(); });
  // 打开报告时，质量审查默认开着；窗口窄就先收起，正文优先
  repaint();
  if(!narrowReview.matches)setInspector('quality','auto');
  // 示例可直接打开真实的修改记录，未采纳过建议时展示空状态。
  if((auditExample||sessionId==='sample-low-altitude-logistics')&&previewParams.get('history')==='1')window.CounterReview.edits();
  narrowReview.addEventListener('change',()=>{
    if(!narrowReview.matches){if(!reviewDismissed&&inspector.hidden&&!editor.hidden)setInspector('quality','auto')}
    else if(!inspector.hidden&&mode==='quality')setInspector(null,'auto');
    repaint();
  });
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.key!=='Escape'||document.querySelector('dialog[open], .qa-portals [role="dialog"][aria-modal="true"]'))return;
    if(!toc.hidden&&floatingToc()){setToc(false);tocToggle.focus()}
    else if(!inspector.hidden&&mode==='tools')backBtn.hidden?setInspector(null,'user',true):backBtn.click();
  });
})();
