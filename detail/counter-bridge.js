// All positions refer to the visible Word report, never to the generated HTML or PPT views.
(() => {
  'use strict';
  const expertNames = {industry: '产业研究专家', policy: '政策研究专家', risk: '风险评估专家', compete: '竞争格局分析专家'};
  const fail = message => ({ok: false, message});
  const version = () => document.getElementById('rw-version-label').textContent.trim();
  const notify = (text, tone) => window.reportActions.notify(text, tone);
  const list = items => Array.isArray(items) ? items : [];
  const byId = id => document.getElementById(id);

  function mount({editor, reader, api, sessionId, revision, report, cycle, draftKey, entries, showReviewDetail}) {
    const review = window.CounterReview;
    if (!review) return;
    const launch = api.launchFor(sessionId) || {};
    const definition = api.restore(launch)?.definition || {};
    const outline = list(definition.outline || report.outline);
    const paragraphs = () => [...editor.querySelectorAll(':scope > p')];
    const safe = window.reportActions.safeHTML;
    const versionKey = 'gkx-writing-detail:versions:v1:' + JSON.stringify([sessionId, revision]) + ':currentVersion';

    function readKey(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    }
    // The selection toolbar adds CSS classes on mouseup. Ignore these display-only changes.
    function stamp() {
      const value = JSON.stringify([sessionId, revision, version(), readKey(versionKey), safe(editor.innerHTML)]);
      let hash = 2166136261;
      for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
      return 'report-' + value.length + '-' + (hash >>> 0).toString(36);
    }
    function draftMatches() {
      const saved = readKey(draftKey);
      return saved === null || safe(saved) === safe(editor.innerHTML);
    }

    // Persist offsets rather than DOM Range objects. A Range cannot survive a page reload.
    function target(block, index, range) {
      if (!block || index < 0) return {};
      const raw = block.textContent;
      let start = 0, text = raw;
      if (range && !range.collapsed && block.contains(range.commonAncestorContainer)) {
        const prefix = document.createRange();
        prefix.selectNodeContents(block);
        prefix.setEnd(range.startContainer, range.startOffset);
        start = prefix.toString().length;
        text = range.toString();
      }
      start += text.length - text.trimStart().length;
      text = text.trim();
      if (!text) return {};
      return {text, selection: {paragraph: index, start, end: start + text.length}};
    }
    function sectionTitle(block) {
      let heading = block.previousElementSibling;
      while (heading && !/^H[2-6]$/.test(heading.tagName)) heading = heading.previousElementSibling;
      return heading?.textContent.trim() || '报告正文';
    }
    function selectedTarget(block, range) {
      const position = target(block, paragraphs().indexOf(block), range);
      if (!position.text) return null;
      const whole = target(block, position.selection.paragraph);
      const before = block.textContent.slice(0, position.selection.start).trimEnd();
      const after = block.textContent.slice(position.selection.end).trimStart();
      const fragment = !!((before && !/[。？！.!?][”’」』）)]*$/.test(before)) ||
        (after && !/^[。？！.!?]/.test(after) && !/[。？！.!?][”’」』）)]*$/.test(position.text)));
      return {...position, title: sectionTitle(block), fragment,
        containingText: whole.text, containingSelection: whole.selection};
    }
    // Badges are part of the paragraph text. Blanked out, offsets stay the same and a badge ends a sentence.
    const badges = '[data-source],button,[contenteditable="false"]';
    function sentencesIn(block) {
      let text = block.textContent;
      for (const el of block.querySelectorAll(badges)) {
        const before = document.createRange();
        before.selectNodeContents(block);
        before.setEndBefore(el);
        const from = before.toString().length, size = el.textContent.length;
        text = text.slice(0, from) + '\n'.repeat(size) + text.slice(from + size);
      }
      return window.ReportClaims.sentences(text);
    }
    // Neighbouring sentences form one passage. A badge in between ends it, so a replacement never touches the badge.
    function passageOf(block, rows) {
      const start = rows[0].start;
      let end = rows[0].end;
      for (const row of rows.slice(1)) {
        const gap = rangeFor(block, {start, end:row.end});
        if (!gap || [...block.querySelectorAll(badges)].some(el => gap.intersectsNode(el))) break;
        end = row.end;
      }
      return {text:block.textContent.slice(start, end), start, end};
    }
    // The sources a paragraph cites, for a sentence that only reports a fact.
    function cited(selection) {
      const block = paragraphs()[selection?.paragraph];
      const ids = new Set([...(block?.querySelectorAll('[data-source]') || [])].map(el => el.dataset.source));
      return [...ids].map(id => {
        const entry = entries.find(item => item?.id != null && String(item.id) === id) || entries[Number(id) - 1];
        if (!entry) return null;
        return typeof entry === 'string' ? {title:'[' + id + '] ' + entry} :
          {title:'[' + id + '] ' + (entry.title || entry.name || '引用材料'), source:entry.location || entry.source, excerpt:entry.excerpt || entry.text || entry.summary};
      }).filter(Boolean);
    }
    // 同时选中多段时逐段保存锚点，引用和链接始终留在原处。
    window.CounterReport.rewriteTarget = range => {
      if(!range||range.collapsed||!editor.contains(range.commonAncestorContainer))return null;
      const parts=[];
      paragraphs().forEach((block, paragraph)=>{
        if(!range.intersectsNode(block))return;
        const inside=document.createRange();
        inside.selectNodeContents(block);
        if(block.contains(range.startContainer))inside.setStart(range.startContainer,range.startOffset);
        if(block.contains(range.endContainer))inside.setEnd(range.endContainer,range.endOffset);
        const chunk=inside.cloneRange();
        const push=()=>{
          if(chunk.collapsed)return;
          const {text,selection}=target(block,paragraph,chunk);
          if(text)parts.push({original:text,selection});
        };
        for(const marker of block.querySelectorAll(reserved)){
          if(!inside.intersectsNode(marker)||marker.parentElement.closest(reserved))continue;
          if(marker.contains(inside.startContainer)){chunk.setStartAfter(marker);continue;}
          chunk.setEndBefore(marker);
          push();
          if(marker.contains(inside.endContainer)){chunk.collapse(false);return;}
          chunk.setStartAfter(marker);
        }
        chunk.setEnd(inside.endContainer,inside.endOffset);
        push();
      });
      if(!parts.length){notify('请选择引用和链接以外的正文。','info');return null;}
      return {parts,stamp:stamp()};
    };
    window.CounterReport.commitRewrite = apply;

    // Generic report scaffolding is not a claim, even when it appears under 核心结论.
    const promptLine = /^(?:本章(?:回答|要求|目标|任务|说明)|研究(?:主题|目标|范围|对象|问题|方法|维度|背景|目的)|报告(?:主题|类型|名称|标题|说明)|写作(?:补充)?(?:要求|说明|指令)|目标(?:读者|受众)|本节分析重点|本次委托|仍需明确|统计口径|数据来源|参考资料|作者|日期|委托目标|时间范围|地域范围|关键词|所属项目)\s*[：:]/;
    const scaffold = /本章回答|建议先选择一个可验证的判断|向目标读者呈现结论时|应先从会话材料中提取|明确各方案的责任主体、验证指标|应统一对象类型、统计时点|需在一致口径下比较不同时点|应分别记录原文表述|先梳理现有条件、参与主体|分别梳理各环节的输入、产出|逐项区分已观察到的问题|可对照技术任务、验证环境|需要先明确计算周期、成本边界|可据此检查材料是否覆盖|用于考察“|本节围绕“|本次会话(?:尚未|还缺)|会话材料《|当前首先需要明确|需补充同一统计期、同一范围的原始记录|(?:待补充|请填写|请在此|本示例用于|正文占位|此处填写)|\{\{|【(?:行业|目标|主题|产业|研究|时间|项目|企业|对象|地域|待填)[^】]*】/;
    const advice = /建议|应当|优先|宜先|应先|可先|更适合|不宜|谨慎|暂缓|暂停|再决定|暂不|先行|更应|可考虑/;
    const reserved = '[data-source],button,img,a,[contenteditable="false"]';

    // Suggested passages use the same reading as the toolbar. A passage never contains a badge, so it can be
    // replaced without moving or deleting one.
    function candidateFor(block, index, title) {
      const raw = block.textContent.trim();
      if (!raw || promptLine.test(raw) || scaffold.test(raw) ||
          /(?:数据来源|参考文献|文献目录|研究背景|背景介绍|发展背景|资料来源|研究方法|附录|基本概念|发展概述|^目录$)/.test(title)) return null;
      const hits = sentencesIn(block).filter(row => row.kind === 'claim');
      if (!hits.length) return null;
      const {text, start, end} = passageOf(block, hits);
      if (text.length < 8 || text.length > 360) return null;
      const selection = {paragraph:index, start, end}, range = rangeFor(block, selection);
      if (!range || range.toString() !== text || [...block.querySelectorAll(reserved)].some(el => range.intersectsNode(el))) return null;
      const marked = block.classList.contains('rw-key-point');
      const core = /核心(?:结论|判断|观点)|主要结论|关键(?:结论|判断)|研究结论/.test(title);
      const action = advice.test(text), outcome = /结论|建议|研判|趋势|对策|摘要|结语|机会|挑战/.test(title);
      const score = core ? (marked ? 95 : 90) : marked ? 88 : action ? (outcome ? 85 : 80) : outcome ? 70 : 55;
      return {title, text, selection, key:marked, score,
        reason:core ? '核心结论' : action ? '行动建议' : '研究判断'};
    }
    function getContext() {
      const sections = [], options = [];
      let current, title = '报告正文', index = 0, bestScore = 0;
      for (const el of editor.querySelectorAll(':scope > :is(h2,h3,h4,h5,h6,p)')) {
        const value = el.textContent.trim();
        if (el.tagName === 'H2') {
          title = value;
          bestScore = 0;
          const spec = outline.find(row => row.title === value) || {};
          current = {id: 'chapter-' + sections.length, title: value, children: [],
            skill: list(spec.skills).join('、'), note: spec.writingInstructions || ''};
          sections.push(current);
        } else if (el.tagName !== 'P') {
          title = value;
          if (el.tagName === 'H3') current?.children.push(value);
        } else {
          const candidate = candidateFor(el, index++, title);
          if (!candidate) continue;
          options.push(candidate);
          if (current && candidate.score > bestScore) {
            current.text = candidate.text;
            current.selection = candidate.selection;
            bestScore = candidate.score;
          }
        }
      }
      const unique = new Set();
      const candidates = options.sort((a,b) => b.score - a.score).filter(({text}) => {
        const key = text.normalize('NFKC').replace(/\s+|[。.!！]+$/g,'').toLowerCase();
        if (unique.has(key)) return false;
        unique.add(key);
        return true;
      });
      const main = candidates[0];
      const qualityIssues = cycle.get().issues.filter(item => !item.resolved)
        .map(({id,rule,title,summary,location,quote,impact,needed,suggestion}) => ({id,rule,title,summary,location,quote,impact,needed,suggestion}));
      return {
        id: sessionId, phase: 'report', title: editor.querySelector('h1')?.textContent.trim() || report.title,
        version: version(), stamp: stamp(), text: main?.text || '', selection: main?.selection, candidates, sections,
        template: launch.template || '不使用模板',
        expert: launch.expertResult?.invoke_expert === false ? '' : expertNames[launch.expertId] || '',
        skills: list(launch.skills),
        qualityIssues
      };
    }
    function rangeFor(block, {start, end}) {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let offset = 0;
      while (walker.nextNode()) {
        const n = walker.currentNode, next = offset + n.length;
        if (start >= offset && start < next) range.setStart(n, start - offset);
        if (end > offset && end <= next) {
          range.setEnd(n, end - offset);
          return range;
        }
        offset = next;
      }
      return null;
    }
    // The annotation is paint-only. It never enters the contenteditable DOM,
    // exported document, saved revisions or browser selection.
    const highlightStyle = document.createElement('style');
    highlightStyle.textContent = '#editor ::highlight(counter-focus){background-color:#fff3c9;color:#1d2129}' +
      '@media(forced-colors:active){#editor ::highlight(counter-focus){background-color:Highlight;color:HighlightText}}';
    document.head.append(highlightStyle);
    let mark, overlay, reviewInk, reviewTimer, reviewResize;
    function clearHighlight() {
      clearTimeout(reviewTimer);
      reviewResize?.disconnect();
      reviewInk?.remove();
      reviewInk=null;
      mark = null;
      window.CSS?.highlights?.delete('counter-focus');
      overlay?.remove();
      overlay = null;
    }
    // Both review lists mark the exact rendered lines, including short punctuation
    // and rich-text runs. This layer belongs to the paper, never to the saved HTML.
    function locateReview(block,start,text) {
      clearHighlight();
      if (editor.hidden || !text || !editor.contains(block)) return false;
      const range=rangeFor(block,{start,end:start+text.length});
      if (!range || range.toString()!==text) return false;
      byId('report-inspector').dispatchEvent(new CustomEvent('review-locate',{bubbles:true,detail:{block,range}}));
      mark=block;
      const ink=document.createElement('div');
      ink.className='review-ink';
      ink.setAttribute('aria-hidden','true');
      editor.after(ink);
      reviewInk=ink;
      function paint() {
        if(!ink.isConnected)return;
        const sheet=ink.getBoundingClientRect();
        ink.replaceChildren();
        for(const rect of range.getClientRects()){
          if(!rect.width||!rect.height)continue;
          const line=document.createElement('span');
          Object.assign(line.style,{left:rect.left-sheet.left+'px',top:rect.top-sheet.top+'px',
            width:rect.width+'px',height:rect.height+'px'});
          line.style.setProperty('--i',Math.min(ink.childElementCount,8));
          ink.append(line);
        }
      }
      paint();
      // 要滚过去才看得到的，等滚到了再划；之后因为换行重画，就不再划一遍
      const at=range.getBoundingClientRect(),view=reader.getBoundingClientRect();
      if(at.bottom<view.top+4||at.top>view.bottom-4)ink.style.setProperty('--wait','320ms');
      let ready=false;
      reviewResize=new ResizeObserver(()=>{if(ready){ink.classList.add('is-still');paint();}ready=true;});
      reviewResize.observe(editor);
      reviewTimer=setTimeout(clearHighlight,3600);
      return true;
    }
    function locate(selection, original, scroll = true) {
      clearHighlight();
      if (editor.hidden || !original) return false;
      const block = blocksAt(selection);
      if (!block || block.textContent.slice(selection.start, selection.end) !== original) return false;
      const range = rangeFor(block, selection);
      if (!range || range.toString() !== original) return false;
      mark = block;
      const viewport = reader.getBoundingClientRect();
      const box = range.getBoundingClientRect?.() || block.getBoundingClientRect();
      if (scroll && (box.top < viewport.top + 20 || box.bottom > viewport.bottom - 20)) {
        reader.scrollTop += box.top - viewport.top - Math.max(24, (viewport.height - box.height) / 3);
      }
      if (window.CSS?.highlights && typeof window.Highlight === 'function') {
        window.CSS.highlights.set('counter-focus', new Highlight(range));
      } else if (range.getClientRects) {
        // Older browsers get a fixed, clipped overlay. Dismiss on scroll to avoid drift.
        overlay = document.createElement('div');
        overlay.setAttribute('aria-hidden', 'true');
        overlay.style.cssText = 'position:fixed;pointer-events:none;overflow:hidden;z-index:1;';
        Object.assign(overlay.style, {left: viewport.left+'px',top: viewport.top+'px',width: viewport.width+'px',height: viewport.height+'px'});
        for (const line of range.getClientRects()) {
          const tint = document.createElement('div');
          tint.style.cssText = 'position:absolute;background:#ffd23e66;';
          Object.assign(tint.style, {left: (line.left-viewport.left)+'px', top: (line.top-viewport.top)+'px', width: line.width+'px', height: line.height+'px'});
          overlay.append(tint);
        }
        document.body.append(overlay);
      }
      return true;
    }
    editor.addEventListener('input', clearHighlight);
    editor.addEventListener('pointerdown', event => { if (mark && !mark.contains(event.target)) clearHighlight(); });
    reader.addEventListener('scroll', () => { if (overlay) clearHighlight(); }, {passive:true});
    window.addEventListener('resize', () => { if (overlay) clearHighlight(); });
    window.addEventListener('pagehide', clearHighlight);
    function changed(block, ranges) {
      editor.dispatchEvent(new Event('input', {bubbles: true}));
      const box=block.getBoundingClientRect(), viewport=reader.getBoundingClientRect();
      if(box.top < viewport.top || box.bottom > viewport.bottom) reader.scrollTop+=box.top-viewport.top-52;
      if(ranges&&window.ReviewMotion)window.ReviewMotion.changed(ranges());
      else if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
        block.animate?.([{background: '#d9f2e3'}, {background: getComputedStyle(block).backgroundColor}], {duration: 1100});
    }
    let undo;
    function offerUndo(snapshots) {
      undo?.remove();
      const bar=document.createElement('div');
      bar.setAttribute('role','status');
      bar.className='rw-undo-toast rw-counter-undo';
      bar.innerHTML=window.ReadingIcons.CircleCheck+'<span>已替换选中文字</span><button type="button">撤销</button><button type="button" aria-label="关闭撤销提示">'+window.ReadingIcons.X+'</button>';
      bar.valid=()=>snapshots.every(({block,after})=>block.isConnected&&block.innerHTML===after);
      bar.querySelector('button').onclick=()=>{
        if(editor.hidden)return notify('请回到报告正文后撤销。');
        if(!bar.valid()){bar.remove();return notify('原文已再次编辑，已保留现在的内容。');}
        for(const {block,previous} of snapshots)block.replaceChildren(...previous.childNodes);
        bar.remove();changed(snapshots[0].block);notify('已恢复原文');
      };
      bar.lastElementChild.onclick=()=>bar.remove();
      document.body.append(bar);undo=bar;undo.latest=true;
    }
    // 只写入发生变化的文字。保留未改动文字的粗体、字号等格式。
    function replacePart(block,{start,end},original,value){
      let prefix=0,suffix=0;
      const length=Math.min(value.length,original.length);
      while(prefix<length&&value[prefix]===original[prefix])prefix++;
      while(suffix<length-prefix&&value.at(-1-suffix)===original.at(-1-suffix))suffix++;
      const from=start+prefix,to=end-suffix;
      const r=rangeFor(block,{start:from===to?Math.max(start,from-1):from,end:from===to&&from===start?from+1:to});
      if(from===to)r.collapse(from===start);
      else r.deleteContents();
      const added=value.slice(prefix,value.length-suffix);
      if(added)r.insertNode(document.createTextNode(added));
    }
    function apply({stamp:before,parts,values}) {
      if(editor.hidden||before!==stamp()||!draftMatches())return fail('原文或版本已经变化，请重新选择。');
      if(!parts?.length||values?.length!==parts.length)return fail('请保留原有段落。');
      const snapshots=[], touched=new Set(), edits=[];
      for(const [i,{original,selection}] of parts.entries()){
        const value=values[i]?.trim();
        if(!value)return fail('改写内容不能为空。');
        if(value===original)continue;
        const block=blocksAt(selection);
        const range=block&&rangeFor(block,selection);
        if(!range||range.toString()!==original||[...block.querySelectorAll(reserved)].some(el=>range.intersectsNode(el)))
          return fail('原文位置已变化，请重新选择。');
        if(!touched.has(block)){
          touched.add(block);snapshots.push({block,previous:block.cloneNode(true)});
        }
        edits.push({block,selection,original,value});
      }
      if(!edits.length)return fail('改写内容与原文相同。');
      // 从后向前替换以免前一处的长度变化影响后面的锚点，保存、撤销均只发生一次。
      try {
        for(const edit of edits.reverse())replacePart(edit.block,edit.selection,edit.original,edit.value);
      } catch {
        for(const {block,previous} of snapshots)block.replaceChildren(...previous.childNodes);
        return fail('选区已变化，已保留原文。');
      }
      getSelection()?.removeAllRanges();
      // 只标真正变了的那几个字
      const moved=new Map();
      const marks=window.ReviewMotion&&edits.reverse().map(({block,selection,original,value})=>{
        const start=selection.start+(moved.get(block)||0),[head,tail]=window.ReviewMotion.span(original,value);
        moved.set(block,(moved.get(block)||0)+value.length-original.length);
        const from=start+head,to=start+tail;
        return {block,start:to>from?from:Math.max(0,from-1),end:to>from?to:from+1};
      });
      changed(snapshots[0].block,marks&&(()=>marks.map(({block,...span})=>rangeFor(block,span))));
      for(const snap of snapshots)snap.after=snap.block.innerHTML;
      offerUndo(snapshots);
      return {ok:true};
    }
    function blocksAt(position) {
      if (!position || !Number.isInteger(position.paragraph) || !Number.isInteger(position.start) ||
          !Number.isInteger(position.end) || position.start < 0 || position.end <= position.start) return null;
      const block = paragraphs()[position.paragraph];
      return block && position.end <= block.textContent.length ? block : null;
    }
    const shared = {editor, reader, locate, notify};
    const tools = window.ReportReviewTools.init({...shared, entries, stamp, getContext,
      host:byId('review-tools-panel'), show:title=>showReviewDetail('tools',title)});
    window.CounterReport.clearFocus = clearHighlight;
    window.CounterReport.previewRange = locate;
    window.CounterReport.locateReview = locateReview;
    window.CounterReport.openSource = marker => {
      const id = String(marker?.dataset?.source || '');
      if (!id) return;
      const inEditor = !editor.hidden && marker.closest?.('#editor > p');
      const blocks = paragraphs();
      const block = inEditor || (!editor.hidden && blocks.find(p =>
        [...p.querySelectorAll('[data-source]')].some(el => el.dataset.source === id) ||
        p.textContent.includes('[' + id + ']')
      ));
      if (block) {
        const idx = blocks.indexOf(block);
        const title = sectionTitle(block);
        const clean = candidateFor(block, idx, title);
        if (clean) {
          tools.open('evidence', {
            ...clean,
            fragment: false,
            containingText: block.textContent.trim(),
            containingSelection: {paragraph: idx, start: 0, end: block.textContent.length},
            focusSourceId: id
          });
          return;
        }
        const whole = selectedTarget(block, null);
        if (whole) {
          tools.open('evidence', {...whole, readOnly: true, focusSourceId: id});
          return;
        }
      }
      tools.openSource(id);
    };
    review.mount({rangeFor,reserved,sectionTitle,locateReview,clearHighlight,cited});
    document.addEventListener('keydown', e => {
      if (!undo?.isConnected || !undo.latest || editor.hidden || e.shiftKey || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z') return;
      if (e.target.closest?.('input,textarea')) return;
      e.preventDefault();
      undo.querySelector('button').click();
    });
    // Edits elsewhere keep the button. ⌘Z then belongs to the newer edit, so only the button undoes the replacement.
    editor.addEventListener('input', () => {
      if (!undo) return;
      undo.latest = false;
      if (!undo.valid()) undo.remove();
    });
    window.addEventListener('report-view-change',()=>{if(undo)undo.hidden=editor.hidden});
  }

  window.CounterReport = {mount};
})();
