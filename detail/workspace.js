(() => {
  'use strict';

  const params=new URLSearchParams(location.search);
  const sessionId=params.get('session');
  const workbench=new URL('../index.html',location.href);
  const host=window.parent;
  let sameOriginHost=false;
  try {sameOriginHost=host!==window && host.location.origin===location.origin;}catch {}
  if(params.get('embedded')!=='1' || !sameOriginHost) {
    if(sessionId) workbench.hash='/report/'+encodeURIComponent(sessionId);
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
  const tocSearch = get('toc-search'), tocEmpty = get('toc-empty');
  const tocToggle = document.querySelector('[data-action="toc"]');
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
  get('detail').hidden=false;
  document.title=report.title+' · 报告详情';
  const revision=String(report.revision || report.date || 'initial');
  const draftKey='gkx-writing-detail:draft:v1:'+JSON.stringify([sessionId,revision]);
  let headings = [], activeLink, activeFrame, clickedScrollTop = null;
  editor.innerHTML=window.reportActions.safeHTML(report.html);

  function filterToc() {
    const query = tocSearch.value.trim().toLowerCase();
    const links = tocItems.children;
    let count = 0;
    for (const link of links) {
      link.hidden = !link.title.toLowerCase().includes(query) && !link.textContent.toLowerCase().includes(query);
      link.toggleAttribute('data-match', !!query && !link.hidden);
      if (!link.hidden) count++;
    }
    // Keep the parent chain visible when a subsection matches.
    if (query) {
      for (let i = links.length - 1; i >= 0; i--) {
        const parent = links[i].dataset.parent;
        if (!links[i].hidden && parent !== undefined) links[Number(parent)].hidden = false;
      }
    }
    tocEmpty.hidden = !query || count > 0;
    tocItems.scrollTop = 0;
    if (!query) revealActiveLink();
  }
  tocSearch.addEventListener('input', filterToc);
  tocSearch.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      const match = tocItems.querySelector('[data-match]') || tocItems.querySelector('button:not([hidden])');
      if (match) {
        match.focus({preventScroll:true});
        match.click();
      }
    }
  });

  function renderToc() {
    clickedScrollTop = null;
    headings = [...editor.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(el => el.textContent.trim());
    const parents = [];
    const buttons = headings.map((heading, index) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.title = heading.textContent.trim();
      const level = Number(heading.tagName.slice(1));
      const isStart = index === 0 && level === 1 && b.title === report.title;
      b.textContent = isStart ? '报告开头' : b.title;
      while (parents.length && parents.at(-1).level >= level) parents.pop();
      b.dataset.depth = String(parents.length);
      b.style.setProperty('--toc-indent', (10 + parents.length * 14) + 'px');
      if (parents.length) b.dataset.parent = String(parents.at(-1).index);
      if (!isStart) parents.push({level,index});
      b.addEventListener('click', () => {
        if (tocSearch.value) {
          tocSearch.value = '';
          filterToc();
        }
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
    tocSearch.hidden = buttons.length < 16;
    if (tocSearch.hidden) tocSearch.value = '';
    if (tocSearch.value) filterToc();
    else tocEmpty.hidden = true;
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
    if (toc.hidden || !headings.length) return;
    if (clickedScrollTop !== null && Math.abs(reader.scrollTop - clickedScrollTop) < 1) return;
    clickedScrollTop = null;
    const start = reader.getBoundingClientRect().top + 24;
    let index = 0;
    for (let i=1; i<headings.length; i++) {
      if(headings[i].getBoundingClientRect().top > start) break;
      index = i;
    }
    selectLink(tocItems.children[index]);
  }
  function setToc(open) {
    if (!open && tocSearch.value) {
      tocSearch.value = '';
      filterToc();
    }
    toc.hidden = !open;
    tocToggle.setAttribute('aria-expanded', String(open));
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
  get('report-tools').addEventListener('click', e => {
    const button = e.target.closest('button[data-action]');
    if(!button) return;
    if(button.dataset.action === 'toc') {
      setToc(toc.hidden);
      if (!toc.hidden) (activeLink || get('close-toc')).focus();
    } else window.reportActions.run(button.dataset.action,button);
  });
  get('close-toc').addEventListener('click', () => { setToc(false); tocToggle.focus(); });
  document.addEventListener('keydown', e => {
    if(e.key==='Escape' && !document.querySelector('dialog[open]') && !toc.hidden) {
      if (tocSearch.value) {
        e.preventDefault();
        tocSearch.value = '';
        filterToc();
        tocSearch.focus();
        return;
      }
      setToc(false); tocToggle.focus();
    }
  });
})();
