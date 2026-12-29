import {illustration,motion,watchRobot} from '../assets/state-illustrations.js?v=53d33e258b5d';

// HTML 网页以生成时的正文为准。沙箱内由工作台绑定交互，离线文件内嵌同一份交互逻辑。
(() => {
  'use strict';
  const element = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  };
  const firstSentence = text => (text || '').trim().match(/^[^。！？\n]+[。！？]?/)?.[0] || text || '';
  const two = n => String(n).padStart(2, '0');
  const sourceKey = entry => typeof entry === 'string' ? entry : entry?.title || entry?.name || '';
  const icons = {
    arrow: 'M5 12h14m-6-6 6 6-6 6',
    upRight: 'M6 18 18 6M7 6h11v11',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.2 5.3L21 21',
    conclusion:'M21 11.5a9 9 0 1 1-5-7.9M8 11.5l3.2 3.2L21 4.5',
    background:'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14',
    findings:'M3 3v17h18M7 15l4-5 4 2 6-7M16 5h5v5',
    problems:'M10.4 4a1.85 1.85 0 0 1 3.2 0l8 14a1.8 1.8 0 0 1-1.6 2.7H4A1.8 1.8 0 0 1 2.4 18ZM12 9v4m0 3v.4',
    compare:'M3 6h17l-4-4m4 4-4 4M21 18H4l4-4m-4 4 4 4',
    action:'M5 21V4c5-5 9 4 15 0v10c-6 4-10-5-15 0',
    limits:'M12 2 3.8 5.2v6c0 5 4.8 9.3 8.2 10.8 3.4-1.5 8.2-5.8 8.2-10.8v-6ZM8.5 11.7l2.5 2.5 4.7-5',
    decision:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 8l-2.4 5.6L8 16l2.4-5.6Z',
    chapters:'M3 4h7v6H3zm11 0h7v6h-7zM3 14h7v6H3zm11 0h7v6h-7z',
    reference:'M6 3h9l4 4v14H5V3Zm8 0v5h5M9 12h6m-6 4h4',
    folder:'M2 8V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8ZM2 9h20'
  };
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('class','icon');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', icons[name] || icons.reference);
    svg.append(path);
    return svg;
  }

  async function offlineImage(img) {
    const src=img.getAttribute('src')||'';
    if(/^data:image\/(png|jpeg|webp|gif);base64,/i.test(src))return;
    try {
      const url=new URL(src,document.baseURI);
      if(url.origin!==location.origin || !/^https?:$/.test(url.protocol))throw Error();
      const image=new Image();image.src=url.href;await image.decode();
      const c=document.createElement('canvas');c.width=image.naturalWidth;c.height=image.naturalHeight;c.getContext('2d').drawImage(image,0,0);
      img.src=c.toDataURL('image/png');
    } catch {img.replaceWith(element('span',img.alt||'图像在离线文件中不可用'));}
  }
  async function prepare(source) {
    const body = element('article');
    body.innerHTML = window.reportActions.safeHTML(source);
    await Promise.all([...body.querySelectorAll('img')].map(offlineImage));
    return body.innerHTML;
  }

  // 按原始顺序分章，保存每个段落、表格的定位关系，避免按重复的章节名猜位置。
  function readReport(body, report, entries, cycle) {
    const engine = window.ReportPerspectives;
    const model = engine.collect(body, report, entries, cycle);
    const modules = engine.makeProjection('brief', model).sections;
    const chapters = [], positions = new Map();
    const rootTitle = body.querySelector('h1');
    const title = rootTitle?.textContent.trim() || report.title;
    const major = body.querySelector('h2') ? 'h2' : 'h3';
    let section;
    for (const child of [...body.childNodes]) {
      if (child === rootTitle || (child.nodeType === 3 && !child.textContent.trim())) continue;
      const heading = child.matches?.(major);
      if (!section || heading) {
        section = { name: (heading && child.textContent.trim()) || '报告导览', nodes: [], records: [], index: chapters.length };
        chapters.push(section);
      }
      positions.set(child, section);
      if (!heading) section.nodes.push(child);
    }
    const records = [...model.records, ...model.tables, ...Object.values(model.meta)];
    for (const [index,record] of records.entries()) {
      let top = record.el;
      while (top && top.parentNode !== body) top = top.parentNode;
      const origin = positions.get(top) || chapters[0];
      if (!origin) continue;
      record.chapter = origin.index;
      record.ref = 'r' + index;
      record.el.dataset.ref = record.ref;
      origin.records.push(record);
    }
    const recordByElement = new Map(records.map(r => [r.el,r]));
    const used = new Set();
    // 简报和网页共用八个主题。优先取对应段落，缺少直接结论时只展示原文已有的内容。
    const picks = {
      conclusion: /核心结论|摘要|核心判断|研究结论/,
      background: /研究背景|产业发展背景|目标|研究目的|范围|概述/,
      findings: /主要发现|核心发现|现状分析|研究发现|技术创新|发展情况/,
      problems: /差距|痛点|挑战|技术瓶颈|主要问题|问题分析/,
      compare: /对比|方案比较|优先级|策略建议|比较|方案选择|决策建议/,
      action: /实施路径|行动计划|推进路径|^技术发展趋势$|下一步|落地方案/,
      limits: /风险|保障|退出机制|产业发展面临的挑战/,
      decision: /决策事项|需要领导|请示|结语|结论与建议/
    };
    for (const mod of modules) {
      const specific = model.records.filter(r => r.trail.some(heading => picks[mod.kind]?.test(heading)));
      const matched = mod.blocks.map(b => recordByElement.get(b.record?.el)).filter(r => r?.text);
      const candidates = [...specific, ...matched, ...model.records.filter(r => picks[mod.kind]?.test(r.text))];
      const row = candidates.find(r => !used.has(r)) || candidates[0];
      if (row) used.add(row);
      mod.record = row;
    }
    return { title, chapters, modules, records: model.records };
  }

  function referenceIndex(entries, key) {
    const i = entries.findIndex(e => e && typeof e === 'object' && String(e.id) === key);
    return i >= 0 ? i : /^\d+$/.test(key) ? Number(key) - 1 : -1;
  }
  function formatContent(body, entries) {
    body.querySelectorAll('[contenteditable], [style]').forEach(el => {
      el.removeAttribute('contenteditable');
      el.removeAttribute('style');
    });
    body.querySelectorAll('a').forEach(link => { link.rel='noopener noreferrer'; link.target='_blank'; });
    body.querySelectorAll('[data-source]').forEach(marker => {
      const i = referenceIndex(entries, marker.dataset.source);
      const sup = element('sup');
      if (i >= 0 && i < entries.length) {
        const link = element('a', '', '[' + (i+1) + ']');
        link.href = '#ref-' + (i+1);
        sup.append(link);
      } else sup.textContent = marker.textContent;
      marker.replaceWith(sup);
    });
    body.querySelectorAll('button').forEach(n => n.replaceWith(document.createTextNode(n.textContent || '')));
  }

  function factsFor(records) {
    const result = [], seen = new Set();
    const values = /(?:19|20)\d{2}\s*年(?:\s*\d{1,2}\s*月)?|(?:近|未来|过去|连续)?[一二三四五六七八九十两]+\s*(?:年|个月|周|天|阶段|类|个维度|个阶段|个场景)|(?:\d+(?:[.,]\d+)*)\s*(?:%|％|亿元|万元|元|万吨|吨|分钟|小时|公里|个月|年|周|天|个|项|倍|万|GWh|kWh|Wh|km)/gi;
    for (const record of records) {
      for (const match of record.text.matchAll(values)) {
        const value = match[0].replace(/\s+/g, '');
        if (seen.has(value) || record.text[match.index-1] === '第' || /^(?:一个|一类|一年|两类|一天)$/.test(value)) continue;
        const label = /^(近|过去)/.test(value) ? '回溯周期'
          : /展望/.test(record.text) && value.endsWith('年') ? '展望年份'
          : value.endsWith('月') && record.text.includes('报道') ? '报道时间'
          : value.endsWith('个阶段') ? '推进阶段' : record.trail.at(-1);
        seen.add(value);
        result.push({ label:label || record.section, value, record });
        break;
      }
      if (result.length === 3) break;
    }
    return result;
  }
  function evidenceFor(records, entries) {
    const items = [], headings = new Set();
    const cited = records.filter(r => r.refs?.length);
    const supporting = records.filter(r => /记录|验证|样本|测试|达标|依据|数据/.test(r.text));
    for (const record of [...cited, ...supporting]) {
      const label = record.trail.at(-1) || record.section;
      if (headings.has(label)) continue;
      const index = record.refs?.length ? referenceIndex(entries,record.refs[0]) : -1;
      const entry = entries[index];
      items.push({label, value:firstSentence(record.text), record, entry});
      headings.add(label);
      if (items.length === 3) break;
    }
    return items;
  }

  // 封面是随网页一同保存的矢量插图，无外部图片请求。
  function coverArt(title) {
    const art = element('div','illustration');
    art.setAttribute('aria-hidden','true');
    const battery = /电池|电芯/.test(title);
    const plate = (y, top, edge, opacity) =>
      '<g transform="translate(0 '+y+')" opacity="'+opacity+'">'+
      '<path d="M89 66v12q0 5 8 8l116 46q8 3 16 0l94-39q7-3 7-7V74L220 123Z" fill="url(#'+edge+')" stroke="#effaff" stroke-width="1.2"/>'+
      '<path d="M93 61l92-38q9-4 18 0l122 46q10 5 0 10l-96 41q-8 4-16 0L94 72q-11-5-1-11Z" fill="url(#'+top+')" stroke="#fff" stroke-width="1.6"/>'+
      '<path d="M105 66l89-36 121 44-94 40Z" fill="none" stroke="#fff" opacity=".65"/></g>';
    art.innerHTML = '<svg viewBox="0 0 414 248" fill="none" xmlns="http://www.w3.org/2000/svg">'+
      '<defs><linearGradient id="face" x2="1" y2=".8"><stop stop-color="#c3eaff"/><stop offset=".5" stop-color="#77baff"/><stop offset="1" stop-color="#3380f8"/></linearGradient>'+
      '<linearGradient id="foil" x2="1" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#acd5ff"/></linearGradient>'+
      '<linearGradient id="rim"><stop stop-color="#689fe9"/><stop offset=".53" stop-color="#3c76e5"/><stop offset=".56" stop-color="#2260d4"/><stop offset="1" stop-color="#649ffa"/></linearGradient>'+
      '<linearGradient id="silver"><stop stop-color="#c3e1ff"/><stop offset="1" stop-color="#79aeff"/></linearGradient>'+
      '<pattern id="mesh" width="36" height="16" patternUnits="userSpaceOnUse"><path d="M0 0l36 16M0 16 36 0" stroke="#638dde" opacity=".22" stroke-width=".72"/></pattern></defs>'+
      '<path d="M0 170 217 70l197 91-195 85Z" fill="url(#mesh)"/>'+
      '<g stroke="#6497ed" stroke-width="1.2" stroke-dasharray="3 4" opacity=".68"><path d="M89 67v102m241-96v103m-109-51v104M27 121l62-25m240 40 65-27m-349 45 47 19 102 40m136-35 57 22"/></g>'+
      '<path d="M71 171 195 119l155 60-128 53Z" fill="#457ede" opacity=".12"/>'+
      plate(86,'face','rim',1)+plate(57,'foil','silver',.95)+plate(30,'face','rim',.84)+plate(0,'foil','silver',1)+
      '<path d="M106 66l88-36 120 44-94 40Z" fill="url(#face)"/>'+
      (battery ? '<path d="m215 48-44 25 34-1-9 21 52-29-35 1 12-17Z" fill="white" opacity=".96"/><g stroke="white" stroke-width="2.4" stroke-linecap="round"><path d="m133 64 13 5m0-5-13 5m145 8 13-5"/></g>'
        : '<g stroke="white" stroke-width="4" stroke-linecap="round"><path d="m174 58 53 20m-69-14 53 20m-38-37 65 25"/></g>')+
      '<g fill="#518bf4" stroke="white" stroke-width="2"><circle cx="28" cy="121" r="4"/><circle cx="394" cy="109" r="4"/><circle cx="387" cy="200" r="4"/><circle cx="45" cy="154" r="4"/></g></svg>';
    return art;
  }

  function cover(data, entries) {
    const wrap=element('header','cover');
    const text=element('div','intro');
    const title=element('h1','',data.title);
    const meta=element('div','meta');
    const stat=(name,label)=>{
      const item=element('span');
      item.append(icon(name), label);
      meta.append(item);
    };
    stat('chapters',data.chapters.length+' 个章节');
    if(entries.length)stat('reference',entries.length+' 份参考资料');
    const lead=data.records.find(r=>r.trail.some(h=>/核心结论|摘要|核心判断/.test(h))) || data.records[0];
    text.append(element('div','kicker','智能决策阅读'),title);
    if(lead)text.append(element('p','lead',lead.text));
    text.append(meta);
    wrap.append(text,coverArt(data.title));
    return wrap;
  }
  function openButton(cls,record) {
    const b=element('button',cls);
    b.type='button';
    if(record && record.chapter!=null){
      b.dataset.chapter=record.chapter;
      b.dataset.ref=record.ref;
    }
    return b;
  }
  function section(title,cls) {
    const block=element('section',cls);
    const header=element('header','section-head');
    header.append(element('h2','',title));
    block.append(header);
    return block;
  }
  function decisionGrid(modules) {
    const area=section('决策简报','decisions');
    area.firstChild.append(element('span','hint','选择主题，查看对应原文'));
    const grid=element('div','decision-grid');
    for(const {kind,title,record,question} of modules) {
      const b=openButton('decision',record);
      const heading=element('span','card-title');
      heading.append(icon(kind),element('strong','',title));
      if(record)heading.append(icon('upRight'));
      else b.disabled=true;
      b.append(heading,element('span','summary',record ? firstSentence(record.text) : '正文暂未涉及该主题。'));
      b.title=record ? question+' 查看「'+record.section+'」' : '暂无对应原文';
      grid.append(b);
    }
    area.append(grid);
    return area;
  }

  function folder(kind,items) {
    const data=kind==='data';
    const label=data ? '关键数据' : '关键证据';
    const area=section(label,'folder '+kind);
    area.firstChild.append(element('span','hint',items.length+' 项'));
    const shelf=element('div','shelf');
    for(const {label:name, value, record, entry} of items) {
      const card=openButton('slip',record);
      card.dataset.kind=label;
      card.append(element('strong','',data?value:name),element('span','',data?name:value));
      const detail=element('template');
      const contents=detail.content;
      if(data)contents.append(element('p','measure',value));
      contents.append(element('h3','',data?'对应原文':'正文表述'),element('blockquote','',record.text));
      if(entry) {
        contents.append(element('h3','','原始出处'),element('p','',sourceKey(entry)));
        if(entry.location)contents.append(element('p','location',entry.location));
        if(entry.excerpt)contents.append(element('p','excerpt',entry.excerpt));
      }
      contents.append(element('h3','','原文位置'),element('p','',record.section));
      card.dataset.title=name;
      card.append(detail);
      shelf.append(card);
    }
    const caption=openButton('tray');
    caption.append(icon('folder'),data?'查看数据出处':'查看证据详情',icon('arrow'));
    shelf.append(caption);
    area.append(shelf);
    return area;
  }

  function chapterIndex(chapters) {
    const area=section('章节入口','chapter-index');
    const search=element('label','search');
    const input=element('input');
    input.type='search';
    input.placeholder='搜索章节关键词';
    input.setAttribute('aria-label',input.placeholder);
    search.append(icon('search'),input);
    const result=element('span','total');
    result.setAttribute('role','status');
    area.firstChild.append(result,search);
    const grid=element('div','chapters');
    for(const chapter of chapters) {
      const card=openButton('chapter');
      card.dataset.chapter=chapter.index;
      const name=element('strong','',chapter.name);
      const lead=chapter.records.find(r=>r.text);
      card.append(element('span','number',two(chapter.index+1)),name,icon('arrow'));
      if(lead)card.append(element('span','summary',firstSentence(lead.text)));
      grid.append(card);
    }
    const empty=element('div','empty');
    const art=element('div','empty-art');
    art.setAttribute('aria-hidden','true');
    art.innerHTML=illustration('seek');
    const heading=element('strong','','未找到相关章节');
    heading.setAttribute('role','status');
    empty.append(art,heading);
    const clear=element('button','','清除搜索');
    clear.type='button';
    empty.append(clear);empty.hidden=true;
    area.append(grid,empty);
    return area;
  }
  function references(entries) {
    const area=section('参考资料','references');
    const list=element('ol');
    entries.forEach((entry,i)=>{
      const li=element('li');
      li.id='ref-'+(i+1);li.tabIndex=-1;
      const href=typeof entry==='string'?entry:entry?.url||entry?.href;
      const name=sourceKey(entry)||'资料 '+(i+1);
      if(typeof href==='string' && /^https?:\/\//i.test(href)){
        const a=element('a','',name);
        a.href=href;a.target='_blank';a.rel='noopener noreferrer';li.append(a);
      }else li.append(name);
      if(entry?.location)li.append(element('span','location',entry.location));
      if(entry?.excerpt)li.append(element('p','excerpt',entry.excerpt));
      list.append(li);
    });
    area.append(list);
    return area;
  }

  function makePage({source,title,report,entries,cycle,preview=false}) {
    const body=element('article');
    body.innerHTML=window.reportActions.safeHTML(source);
    const data=readReport(body,{...report,title},entries,cycle);
    formatContent(body,entries);
    const doc=document.implementation.createHTMLDocument(data.title+' · 交互报告');
    doc.documentElement.lang='zh-CN';
    if (preview) doc.documentElement.classList.add('embedded');
    const charset=doc.createElement('meta');charset.setAttribute('charset','utf-8');doc.head.prepend(charset);
    const viewport=doc.createElement('meta');viewport.name='viewport';viewport.content='width=device-width, initial-scale=1';doc.head.append(viewport);
    const nonce=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
    const policy=doc.createElement('meta');
    policy.httpEquiv='Content-Security-Policy';
    policy.content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; script-src "+(preview?"'none'":"'nonce-"+nonce+"'");
    doc.head.append(policy,element('style','',style));
    const main=element('main');
    main.append(cover(data,entries),decisionGrid(data.modules));
    const shelves=element('div','shelves');
    const facts=factsFor(data.records), evidence=evidenceFor(data.records,entries);
    if(facts.length)shelves.append(folder('data',facts));
    if(evidence.length)shelves.append(folder('evidence',evidence));
    if(shelves.children.length)main.append(shelves);
    main.append(chapterIndex(data.chapters));
    if(entries.length)main.append(references(entries));
    doc.body.append(main);
    // 章节全文仅在阅读详情和打印时出现，不混入概览的外部目录。
    const library=element('div','library');
    for(const chapter of data.chapters) {
      const article=element('article');
      article.dataset.title=chapter.name;
      article.append(...chapter.nodes);
      library.append(article);
    }
    doc.body.append(library);
    const detail=element('dialog','detail');
    detail.setAttribute('aria-labelledby','chapter-title');
    detail.innerHTML='<header class="dialog-head"><span class="number"></span><h2 id="chapter-title"></h2><nav><button class="prev">上一节</button><button class="back">返回概览</button><button class="next">下一节</button></nav></header><div class="reading" tabindex="0"></div>';
    const item=element('dialog','item');
    item.setAttribute('aria-labelledby','item-title');
    item.innerHTML='<header class="dialog-head"><div><small></small><h2 id="item-title"></h2></div><button class="close" aria-label="关闭">×</button></header><div class="fields"></div><footer><div class="switch-item"><button aria-label="上一项">‹</button><span></span><button aria-label="下一项">›</button></div><button class="locate">查看原文</button></footer>';
    item.querySelector('.locate').append(icon('arrow'));
    doc.body.append(detail,item);
    // 预览保持禁用脚本的 iframe；下载仅允许本次生成的本地阅读逻辑。
    if(!preview) {
      const script=doc.createElement('script');
      script.setAttribute('nonce',nonce);
      script.textContent='('+mount.toString()+')(document,'+watchRobot.toString()+');';
      doc.body.append(script);
    }
    return '<!doctype html>\n'+doc.documentElement.outerHTML;
  }

  // 本函数没有外部依赖，可直接嵌入离线文件。报告内容始终作为 DOM 文本或节点处理。
  function mount(doc,watch) {
    const find = selector => doc.querySelector(selector);
    const all = selector => [...doc.querySelectorAll(selector)];
    const library=all('.library > article');
    const detail=find('dialog.detail'), reading=find('.reading');
    const prev=find('.prev'), next=find('.next'), back=find('.back');
    const item=find('dialog.item'), locate=find('.locate');
    const search=find('.search input'), empty=find('.empty'), cards=all('.chapter');
    if(empty?.querySelector('.empty-art'))watch(empty,empty.querySelector('.empty-art'));
    const texts=library.map(a=>(a.dataset.title+' '+a.textContent).toLowerCase());
    let current=0, selected;
    function openChapter(index,ref) {
      const page=library[index];
      if(!page)return;
      current=index;
      find('#chapter-title').textContent=page.dataset.title;
      find('.detail .number').textContent=String(index+1).padStart(2,'0')+' / '+String(library.length).padStart(2,'0');
      reading.replaceChildren(page.cloneNode(true));
      prev.disabled=index===0;
      next.disabled=index===library.length-1;
      if(!detail.open)detail.showModal();
      if(!detail.contains(doc.activeElement) || doc.activeElement.disabled)back.focus({preventScroll:true});
      reading.scrollTop=0;
      if(ref){
        const hit=[...reading.querySelectorAll('[data-ref]')].find(el=>el.dataset.ref===ref);
        if(hit)reading.scrollTop=Math.max(0,hit.getBoundingClientRect().top-reading.getBoundingClientRect().top-28);
      }
    }
    const switcher=find('.switch-item');
    const before=switcher.firstElementChild, after=switcher.lastElementChild;
    function openItem(card) {
      selected=card;
      const siblings=[...card.parentNode.querySelectorAll('.slip')];
      const index=siblings.indexOf(card);
      switcher.hidden=siblings.length<2;
      switcher.querySelector('span').textContent=(index+1)+' / '+siblings.length;
      before.disabled=index===0;
      after.disabled=index===siblings.length-1;
      before.onclick=()=>openItem(siblings[index-1]);
      after.onclick=()=>openItem(siblings[index+1]);
      find('.item small').textContent=card.dataset.kind;
      find('#item-title').textContent=card.dataset.title;
      find('.fields').replaceChildren(card.querySelector('template').content.cloneNode(true));
      if(!item.open)item.showModal();
      find('.fields').scrollTop=0;
    }
    for(const tray of all('.tray'))tray.onclick=()=>openItem(tray.parentNode.querySelector('.slip'));
    find('main').addEventListener('click',event=>{
      const card=event.target.closest('button[data-chapter]');
      if(!card)return;
      if(card.dataset.kind)openItem(card);
      else openChapter(Number(card.dataset.chapter),card.dataset.ref);
    });
    locate.onclick=()=>{
      item.close();
      openChapter(Number(selected.dataset.chapter),selected.dataset.ref);
    };
    find('.close').onclick=()=>item.close();
    prev.onclick=()=>openChapter(current-1);
    next.onclick=()=>openChapter(current+1);
    back.onclick=()=>detail.close();
    for(const box of [detail,item]){
      box.addEventListener('click',event=>{
        if(event.target!==box)return;
        const r=box.getBoundingClientRect();
        if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)box.close();
      });
    }
    reading.addEventListener('click',event=>{
      const link=event.target.closest('a[href^="#ref-"]');
      if(!link)return;
      event.preventDefault();
      detail.close();
      const destination=doc.getElementById(link.getAttribute('href').slice(1));
      destination?.focus({preventScroll:true});
      destination?.scrollIntoView({block:'center'});
    });
    function filter() {
      const query=search.value.trim().toLowerCase();
      let count=0;
      for(const [i,card] of cards.entries()){
        card.hidden=!!query && !texts[i].includes(query);
        if(!card.hidden)count++;
      }
      empty.hidden=!!count;
      find('.total').textContent=query ? count+' / '+cards.length+' 个章节' : '';
    }
    search.addEventListener('input',filter);
    find('.empty button').onclick=()=>{search.value='';filter();search.focus();};
    search.addEventListener('keydown',e=>{
      if(e.key==='Enter' && !e.isComposing)cards.find(b=>!b.hidden)?.click();
    });
  }

  const style = `
:root{color-scheme:light;--ink:#152844;--soft:#556781;--blue:#235eca;--edge:#d8e3f3;--pad:clamp(24px,2.6vw,48px);font:14px/1.7 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:var(--ink);background:#f5f8fd}
*{box-sizing:border-box}
body,h1,h2,h3,p,blockquote{margin:0}
.embedded{scrollbar-width:thin;scrollbar-color:#b5c4d7 transparent}
body{background:linear-gradient(#e3f0ff 0,#f0f6ff 450px,#f5f8fd 950px);min-height:100vh}
[hidden],.library{display:none!important}
:root:has(dialog[open]){overflow:hidden}
button,input{font:inherit;color:inherit}
button{background:none;border:none;padding:0;text-align:left;cursor:pointer}
button:disabled{cursor:default}
a{color:var(--blue);text-decoration:none}
a:hover{text-decoration:underline}
:focus-visible{outline:2px solid #3169d4;outline-offset:3px}
button:focus-visible{outline-offset:2px}
.icon{display:inline-block;flex:none;vertical-align:middle;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round}
main{margin:auto;max-width:1410px;padding:0 var(--pad) 58px}
h2{font-size:21px;line-height:1.45;font-weight:650;scroll-margin-top:22px}
h1,h2,h3,button,article{overflow-wrap:anywhere}
.cover{position:relative;isolation:isolate;display:flex;align-items:center;padding:clamp(22px,2.1vw,34px) var(--pad);margin-inline:calc(0px - var(--pad));overflow:hidden;background:linear-gradient(117deg,#f9fcff 0%,#e8f3ff 54%,#cfe4ff 100%);border-bottom:1px solid #d6e6fa}
.cover::before{content:"";position:absolute;inset:0;z-index:-1;background-image:radial-gradient(#85b2f55e 1px,transparent 1.4px);background-size:17px 17px;mask-image:linear-gradient(100deg,transparent 46%,black 100%)}
.intro{width:70%;position:relative}
.kicker{display:flex;align-items:center;gap:11px;font-size:13px;letter-spacing:.12em;font-weight:600;color:var(--blue)}
.kicker::after{content:"";width:54px;height:1px;background:linear-gradient(90deg,#649bf7,transparent)}
h1{font-size:clamp(29px,3.15vw,43px);line-height:1.28;letter-spacing:-.025em;margin:9px 0 12px;font-weight:700;color:#102543;text-wrap:balance;scroll-margin-top:100px}
.lead,.decision .summary{text-wrap:balance}
.lead{max-width:730px;line-height:1.8;font-size:clamp(15px,1.32vw,17px);color:#394f6d}
.meta,.meta span{display:flex;align-items:center;gap:7px}
.meta{margin-top:18px;gap:20px;color:var(--soft);font-size:13px}
.meta .icon{width:15px;height:15px;color:#5576aa}
.illustration{position:absolute;right:1.6%;height:100%;width:32%;z-index:-1}
.illustration svg{width:100%;height:100%;display:block;filter:drop-shadow(0 8px 11px #3973dc20)}
.section-head{display:flex;align-items:center;gap:14px;margin:27px 0 14px}
.hint,.total{font-size:13px;color:var(--soft)}
.total{margin-left:auto}
.decision-grid,.chapters,.shelves{display:grid;gap:14px}
.decision-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.decision,.chapter{display:flex;flex-direction:column;align-items:stretch;gap:11px;background:#ffffffed;border:1px solid #dae5f3;box-shadow:0 2px 5px #1a3d7305;border-radius:12px;padding:18px;min-width:0}
.card-title{display:flex;align-items:center;gap:8px}
.card-title strong,.chapter strong{font-size:16px;font-weight:600;line-height:1.45}
.card-title .icon:first-child{color:#336ed9;width:19px;height:19px;stroke-width:1.85}
.card-title .icon:last-child{width:16px;height:16px;color:#8194ae;margin-left:auto}
.summary,.slip span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;color:#485c76;line-height:1.72}
.decision:disabled{opacity:.72}
.decision:enabled:hover,.chapter:hover{border-color:#90b6f4;box-shadow:0 6px 17px #214b9312;transform:translateY(-2px)}
.decision:hover .icon:last-child,.decision:hover strong,.chapter:hover strong,.chapter:hover .icon{color:var(--blue)}
.shelves{grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:22px}
.folder{display:flex;flex-direction:column}.folder .section-head{gap:10px}
.shelf{position:relative;display:flex;flex:1;isolation:isolate;gap:8px;padding:16px 17px 24px;border-radius:14px;background:linear-gradient(130deg,#dbeaff,#cde1fc);border:1px solid #c5dafa}
.shelf::before{content:"";position:absolute;left:0;top:-6px;width:29%;height:16px;background:inherit;border-radius:10px 12px 0 0;z-index:-1;transform:skewX(18deg);transform-origin:bottom}
.slip{display:flex;flex-direction:column;align-items:stretch;flex:1;min-width:0;gap:5px;min-height:136px;padding:17px 14px 30px;background:linear-gradient(#fff,#f6faff);border:1px solid #fff;border-radius:10px;box-shadow:0 6px 14px #2f579c18}
.slip:first-child{transform:translateY(4px) rotate(-2deg)}
.slip:nth-last-child(2){transform:translateY(4px) rotate(2deg)}
.slip:first-child:nth-last-child(2){transform:none}
.slip strong{font-size:15px;line-height:1.45;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.data .slip strong{color:#235ac5;font-size:clamp(18px,1.76vw,25px);font-variant-numeric:tabular-nums}
.slip span{font-size:13px;-webkit-line-clamp:2}
.tray{display:flex;align-items:center;gap:7px;position:absolute;bottom:0;left:0;right:0;height:43px;padding:0 18px;border-top:1px solid #ffffffed;background:linear-gradient(135deg,#dfedffd9,#bbd7ffde);color:#24529c;backdrop-filter:blur(10px);border-radius:10px 10px 14px 14px;font-weight:600;font-size:13px}
.tray .icon:last-child{margin-left:auto;width:16px}
.tray:hover .icon:last-child{transform:translateX(3px)}
.tray:hover{text-decoration:underline;text-underline-offset:3px}
.evidence .shelf{background:linear-gradient(135deg,#d8ebfa,#c8e8ef);border-color:#bfe1eb}
.evidence .tray{background:linear-gradient(135deg,#d9f0fcdf,#bce2eced);color:#235f73}
.slip:hover,.slip:focus-visible{transform:translateY(-9px);box-shadow:0 6px 18px #2f579c22}
.chapters{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.chapter{display:grid;align-items:center;grid-template-columns:auto minmax(0,1fr) auto;gap:6px 14px}
.number,.item small{color:#3369c5;font-size:13px;line-height:1.6;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.chapter .icon{color:#7185a3}
.chapter .summary{grid-column:2/4;-webkit-line-clamp:2}
.search{display:flex;align-items:center;gap:8px;width:min(245px,42%);background:#fff;border:1px solid #d0ddef;border-radius:8px;padding:5px 10px;color:var(--soft)}
.search:focus-within{outline:2px solid #729fe6;outline-offset:1px}
.search input{width:100%;outline:none;border:none;background:none;padding:0;min-width:0;color:var(--ink)}
${motion}
.empty{padding:16px 12px 24px;text-align:center}
.empty-art{width:104px;margin:0 auto 6px;pointer-events:none}
.empty-art svg{width:100%;height:auto}
.empty strong{display:block}
.empty button{margin-top:10px;background:white;border:1px solid var(--edge);border-radius:5px;font-size:13px;padding:4px 12px}
.empty button:hover{border-color:var(--soft)}
.references ol{margin:0;padding-left:24px}
.references li{padding:6px 0;scroll-margin-top:25px}
.references li::marker{color:#3562ac}
.location,.excerpt{font-size:13px;color:var(--soft)}
.references .location{margin-left:12px}
.excerpt{margin-top:5px}
dialog{background:#fff;color:inherit;border:1px solid var(--edge);border-radius:16px;padding:0;box-shadow:0 24px 76px #102e592e;max-height:90vh;max-width:calc(100% - 40px);overscroll-behavior:contain}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:rgb(20 43 76 / 30%);backdrop-filter:blur(3px)}
.detail{width:920px;height:88vh}
.dialog-head,dialog footer{display:flex;align-items:center;gap:14px;padding:18px 26px;background:linear-gradient(110deg,#f6faff,#eaf3ff);border-bottom:1px solid var(--edge)}
.dialog-head h2{font-size:20px}
.dialog-head nav{display:flex;align-items:center;gap:6px;margin-left:auto}
.dialog-head button,dialog footer button{display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:6px;white-space:nowrap;font-weight:500}
button.back,.locate{color:var(--blue);background:#fff;border:1px solid #cbdcf6}
.dialog-head button:enabled:hover,.locate:hover{background:#dceaff}
.dialog-head button:disabled{color:#91a1ba}
.reading,.fields{overflow:auto;padding:28px clamp(26px,6vw,72px) 40px;overscroll-behavior:contain;font-size:16px;line-height:1.9}
.reading{flex:1}
.reading:focus-visible{outline-offset:-3px}
.reading p{margin:0 0 16px}
.reading :is(h3,h4,h5,h6){margin:24px 0 8px;line-height:1.45;font-size:17px}
.reading :is(h1,h2,h3,h4):first-child{margin-top:0}
.reading :is(table,figure){margin:14px 0;max-width:100%;overflow:auto}
table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.6}
th,td{border:1px solid var(--edge);text-align:left;padding:8px;vertical-align:top}
th{background:#f1f6fe}
img{max-width:100%;height:auto}
pre{white-space:pre-wrap}
.reading blockquote{color:var(--soft);font-size:14px;border-left:2px solid var(--edge);padding-left:14px}
.item{width:535px}
.dialog-head .close{font-size:23px;line-height:1;margin-left:auto}
.fields{font-size:15px;padding:20px 26px 24px}
.switch-item{display:flex;gap:6px;align-items:center;margin-right:auto;color:var(--soft);font-variant-numeric:tabular-nums;font-size:13px}
.switch-item button{font-size:21px;line-height:20px;padding:5px 10px}
.switch-item button:enabled:hover{background:#eff5ff;color:var(--blue)}
.switch-item button:disabled{opacity:.35}
.measure{font-size:27px;color:var(--blue);font-weight:650}
.fields h3{font-size:13px;margin:18px 0 5px;color:var(--soft);font-weight:500}
.fields h3:first-child{margin-top:0}
dialog footer{background:white;border:0;border-top:1px solid var(--edge);justify-content:flex-end;padding:12px 26px}
@media(prefers-reduced-motion:no-preference){.decision,.chapter,.slip{transition:box-shadow .18s,transform .18s,border-color .18s}dialog[open]{animation:appear .16s ease-out}@keyframes appear{from{opacity:0;transform:translateY(5px)}}}
.embedded main{max-width:none}
@media(min-width:1411px){html:not(.embedded) .cover{border-radius:0 0 22px 22px}}
@media(max-width:1100px){.decision-grid,.shelves{gap:10px}.decision{padding:14px}.card-title{gap:6px}.card-title strong{font-size:15px}.card-title .icon:last-child{display:none}.slip{padding-inline:10px}}
@media(max-width:955px){.decision-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.card-title .icon:last-child{display:block}.intro{width:74%}.illustration{right:0;width:27%}.dialog-head{flex-wrap:wrap}.dialog-head nav{margin-left:0}.shelves{grid-template-columns:1fr}}
@media(max-width:670px){:root{--pad:18px}.illustration{display:none}.intro{width:100%}.chapters{grid-template-columns:1fr}.decision-grid{grid-template-columns:1fr}.shelf{gap:5px;padding-inline:9px}.slip{padding-inline:7px}.slip strong{font-size:13px}.hint,.total{font-size:12px}.section-head{gap:8px}.section-head h2{font-size:18px}.dialog-head{padding:14px;gap:8px}.dialog-head button{padding:5px 8px}.dialog-head h2{font-size:18px}}
@media print{body,:root{background:#fff}main{padding:0}.cover{background:white;border:none}.illustration,.decisions,.shelves,.chapter-index,dialog[open]{display:none}.library{display:block!important}.library article::before{content:attr(data-title);display:block;font-size:20px;font-weight:600;margin-block:20px 8px}h3,tr{break-inside:avoid}p{margin-bottom:8px}}
`;
  window.ReportViewExport={prepare, html:makePage, mount:doc=>mount(doc,watchRobot)};
})();
