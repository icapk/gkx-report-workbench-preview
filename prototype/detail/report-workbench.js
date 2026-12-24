(() => {
  'use strict';

  const PRESETS = {
    '精简': t => t
      .replace(/需要说明的是[，,]|总体来看[，,]|从总体上看[，,]/g, '')
      .replace(/应当|应该/g, '宜')
      .replace(/可以开展/g, '可开展')
      .replace(/进行核对/g, '核对')
      .replace(/通过这些检查的场景可以/g, '通过检查后可'),
    '润色': t => t
      .replace(/先检查/g, '应先核查')
      .replace(/要验证的是/g, '应重点验证')
      .replace(/可以/g, '宜')
      .replace(/建议为/g, '建议针对'),
    '扩写': t => t.endsWith('。')
      ? t + '同时需明确阶段性考核节点与责任主体，确保各项数据口径可复核、可追溯。'
      : t + '，并进一步明确执行口径与责任边界。'
  };

  function makeSuggestion(text, mode, instruction) {
    if (instruction && instruction.trim()) {
      const q = instruction.trim();
      const explicit = /^(?:改为|替换为|写成)[：:]\s*([\s\S]+)$/.exec(q);
      if (explicit) return explicit[1];
      if (/精简|缩短|简洁/.test(q)) mode = '精简';
      else if (/扩写|展开|细化/.test(q)) mode = '扩写';
      else if (/润色|正式|汇报/.test(q)) mode = '润色';
    }
    const fn = PRESETS[mode];
    const next = fn ? fn(text) : text;
    if (next !== text) return next;
    if (mode === '精简') return text.replace(/，[^，。]{2,8}(?=。)/, '');
    if (mode === '润色') return '总体而言，' + text;
    return text + '建议同步建立常态化监测与复盘机制，保障方案稳步落地。';
  }

  function init({ editor, reader, report, entries, cycle, sessionId, revision, draftKey, onTocRefresh, onShowGraph, onToggleToc, onOpenReview }) {
    const workspace = document.querySelector('.workspace');
    const storageKey = 'rw-points:v1:' + JSON.stringify([sessionId, revision]);
    const perspectiveHost = document.getElementById('perspective-content');
    const refsSection = document.getElementById('references');
    let currentView = 'full';

    // 1. 观点高亮开关状态
    let highlightsOn = true;
    let jumpBar = null, jumpIndex = 0;
    // 关键结论导航与「生成汇报材料」合并在右上角一张悬浮卡片上，可展开/收起
    const genKey = 'rw-next:v1:' + JSON.stringify([sessionId, revision]);
    // 悬浮卡片默认展开，用户展开/收起的选择按报告记住
    let genCollapsed = false;
    try { genCollapsed = localStorage.getItem(genKey + ':collapsed') === '1'; } catch {}
    let artifacts = null;
    try {
      const saved = localStorage.getItem(storageKey + ':on');
      if (saved !== null) highlightsOn = saved === '1';
    } catch {}
    const highlightBtn = document.getElementById('rw-toggle-highlights');
    function syncHighlights() {
      workspace.dataset.highlights = highlightsOn ? 'on' : 'off';
      highlightBtn.setAttribute('aria-pressed', String(highlightsOn));
      if (jumpBar) updateJumpBar();
    }
    syncHighlights();

    // 关键结论自动识别：query（标题 + 提问）与正文双约束打分，段首带电灯泡
    function queryKeywords(){
      const raw=[report?.title||"",report?.draft?.prompt||""].join(" ");
      const stop=/的|和|与|及|或|在|对|从|是|一个|进行|分析|研究|报告|如何|什么|哪些|请|帮我|写|生成|需要|关于|根据|以及|并|等|为|以|中|上|下|内|外/g;
      const counts={};
      (raw.replace(stop," ").match(/[\u4e00-\u9fa5]{2,8}|[A-Za-z]{3,}/g)||[]).forEach(seg=>{
        if(/^[\u4e00-\u9fa5]+$/.test(seg)&&seg.length>4){for(let i=0;i+2<=seg.length;i++){const w=seg.slice(i,i+2);counts[w]=(counts[w]||0)+1;}}
        else counts[seg]=(counts[seg]||0)+1;
      });
      return Object.entries(counts).sort((x,y)=>y[1]-x[1]).slice(0,14).map(e=>e[0]);
    }
    function conclusionScore(text,heading,keywords){
      const judge=(text.match(/建议|应|优先|结论|判断|综上|因此|表明|说明|意味着|更合适|关键在于|可以进入|不宜|总体上|由此/g)||[]).length;
      let score=Math.min(judge*0.7,2.8);
      if(/结论|建议|决策|发现|判断|路径|提请/.test(heading))score+=1.5;
      let q=0;for(const k of keywords){if(k&&text.includes(k))q+=0.4;}
      score+=Math.min(q,1.6);
      if(text.length>=40&&text.length<=160)score+=0.3;
      return score;
    }
    // 关键结论只取「结论/建议」章节里的段落；没有该章节时退回全文打分
    function detectKeyPoints(){
      const keywords=queryKeywords();
      const paragraphs=[...editor.querySelectorAll(":scope > p")].filter(p=>p.textContent.trim().length>=20);
      const limit=Math.max(3,Math.min(8,Math.round(paragraphs.length*0.1)));
      // 找到结论章节：以正文一级章节标题（除 h1 外最浅的标题层级）为准
      const counts={};
      [...editor.children].forEach(el=>{if(/^H[2-4]$/.test(el.tagName))counts[el.tagName]=(counts[el.tagName]||0)+1;});
      const sectionTag=["H2","H3","H4"].find(tag=>counts[tag])||"H2";
      const inConclusion=/结论|建议|总结|结语|下一步|提请|决策/;
      const rows=[];let heading="",conclusion=false;
      [...editor.children].forEach(el=>{
        if(el.tagName===sectionTag){heading=el.textContent.trim();conclusion=inConclusion.test(heading.split(/[（(]/)[0]);return;}
        if(el.tagName==="P"&&conclusion&&el.textContent.trim().length>=20)rows.push({el,section:"结论",score:conclusionScore(el.textContent.trim(),heading,keywords)});
      });
      let picked;
      if(rows.length){
        // 章节内按分数排序；分数达标的优先，不足 limit 时补齐该章节内的段落
        const strong=rows.filter(r=>r.score>=1.2).sort((a,b)=>b.score-a.score);
        const rest=rows.filter(r=>r.score<1.2).sort((a,b)=>b.score-a.score);
        picked=strong.concat(rest).slice(0,Math.max(limit,Math.min(3,rows.length)));
      }else{
        const all=[];let h="";
        [...editor.children].forEach(el=>{
          if(/^H[1-4]$/.test(el.tagName)){h=el.textContent.trim();return;}
          if(el.tagName!=="P")return;
          const text=el.textContent.trim();if(text.length<20)return;
          const score=conclusionScore(text,h,keywords);
          if(score>=1.4)all.push({el,section:h.split(/[（(]/)[0],score});
        });
        all.sort((a,b)=>b.score-a.score);
        const per={};picked=[];
        for(const row of all){if(picked.length>=limit)break;if((per[row.section]||0)>=2)continue;per[row.section]=(per[row.section]||0)+1;picked.push(row);}
      }
      return picked;
    }
    // 段内句子级高亮：把结论段落里的判断句包成 <mark>，与手动选中文字高亮共用同一套样式
    function unwrapMark(mark){ mark.replaceWith(...mark.childNodes); }
    function clearInlineMarks(root,autoOnly){
      root.querySelectorAll("mark.rw-kp-mark").forEach(m=>{ if(!autoOnly||m.dataset.kpAuto) unwrapMark(m); });
      if(root.normalize) root.normalize();
    }
    function wrapRange(range,auto){
      const mark=document.createElement("mark");mark.className="rw-kp-mark";if(auto)mark.dataset.kpAuto="1";
      try{ mark.appendChild(range.extractContents()); range.insertNode(mark); }catch{ return null; }
      return mark;
    }
    function textSegments(p){
      const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT,{acceptNode:n=>(n.parentElement&&n.parentElement.closest("mark.rw-kp-mark"))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
      const segs=[];let n;while((n=walker.nextNode()))segs.push({node:n});
      let offset=0;segs.forEach(x=>{x.start=offset;offset+=x.node.data.length;x.end=offset;});
      return segs;
    }
    function wrapText(p,start,end,auto){
      const segs=textSegments(p);const total=segs.length?segs[segs.length-1].end:0;
      start=Math.max(0,start);end=Math.min(total,end);if(end-start<2)return false;
      const locate=pos=>{for(const x of segs){if(pos>=x.start&&pos<=x.end)return[x.node,pos-x.start];}return null;};
      const from=locate(start),to=locate(end);if(!from||!to)return false;
      const range=document.createRange();range.setStart(from[0],from[1]);range.setEnd(to[0],to[1]);
      return !!wrapRange(range,auto);
    }
    function markKeySentences(p,keywords){
      const text=p.textContent;if(text.length<40)return;
      const parts=text.match(/[^。！？；]+[。！？；]?/g)||[text];
      const scored=[];let pos=0;
      parts.forEach(sent=>{const t=sent.trim();if(t.length>=8){let sc=(t.match(/建议|应|优先|结论|判断|综上|因此|表明|意味着|更合适|关键在于|可以进入|不宜|总体上|由此/g)||[]).length*0.7;for(const k of keywords){if(k&&t.includes(k))sc+=0.4;}if(sc>0)scored.push({start:pos,end:pos+sent.length,score:sc});}pos+=sent.length;});
      const chosen=scored.sort((a,b)=>b.score-a.score).slice(0,2).sort((a,b)=>a.start-b.start);
      let made=0;for(let i=chosen.length-1;i>=0;i--){ if(wrapText(p,chosen[i].start,chosen[i].end,true)) made++; }
      return made;
    }
    // 灯泡放在段落右侧页边、与第一句高亮同一行；整段都算结论（没有可拆的句子）时才用整段底色
    function positionBulb(p){
      const bulb=p.querySelector(":scope > .rw-kp-bulb"), first=p.querySelector("mark.rw-kp-mark");
      if(!bulb||!first) return;
      const r=first.getBoundingClientRect(), b=p.getBoundingClientRect();
      bulb.style.top=Math.max(0,Math.round(r.top-b.top+4))+"px";
    }
    function attachBulb(p){
      const bulb=document.createElement("span"); bulb.className="rw-kp-bulb"; bulb.setAttribute("aria-hidden","true");
      p.appendChild(bulb);
      requestAnimationFrame(()=>positionBulb(p));
    }
    let bulbObserver=null;
    function watchBulbs(){
      if(bulbObserver||typeof ResizeObserver==="undefined") return;
      // 阅读区宽度变化（如打开/收起质量审查）时重新停靠右上角的悬浮卡片
      bulbObserver=new ResizeObserver(()=>{ editor.querySelectorAll("p.rw-key-point").forEach(positionBulb); if(jumpBar&&!jumpBar.hidden){ placeJumpBar(); if(genPanel&&!genPanel.hidden) placeGenPanel(); } });
      bulbObserver.observe(editor);
      window.addEventListener("resize",()=>editor.querySelectorAll("p.rw-key-point").forEach(positionBulb));
    }
    function applyKeyPoint(p){p.classList.add("rw-key-point");}
    function clearKeyPoint(p){p.classList.remove("rw-key-point","rw-kp-whole");p.querySelectorAll(".rw-kp-bulb").forEach(b=>b.remove());clearInlineMarks(p,false);}
    function decorateBlocks() {
      const paragraphs=[...editor.querySelectorAll(":scope > p")];
      paragraphs.forEach(clearKeyPoint);
      detectKeyPoints().forEach(row=>{ applyKeyPoint(row.el); if(markKeySentences(row.el,queryKeywords())) attachBulb(row.el); else row.el.classList.add("rw-kp-whole"); });
    }
    // 生成后的「关键结论」跳转提示条：悬浮在阅读区顶部居中，查看 / 上一条 / 下一条，跳到对应段落并闪烁定位
    function keyPoints(){ return [...editor.querySelectorAll(":scope > p.rw-key-point")]; }
    function flash(p){ p.classList.remove("rw-kp-flash"); void p.offsetWidth; p.classList.add("rw-kp-flash"); setTimeout(()=>p.classList.remove("rw-kp-flash"),1400); }
    function jumpTo(i){
      const list=keyPoints(); if(!list.length) return updateJumpBar();
      jumpIndex=(i+list.length)%list.length;
      const target=list[jumpIndex]; const box=reader.getBoundingClientRect();
      reader.scrollTo({ top: reader.scrollTop + target.getBoundingClientRect().top - box.top - Math.max(28, (box.height - target.offsetHeight) / 2 - 40), behavior: "smooth" });
      flash(target);
      jumpBar.querySelector(".rw-kp-jump-count").textContent=(jumpIndex+1)+" / "+list.length;
    }
    function pendingArtifacts(){ return artifacts?['brief','ppt','html'].filter(id=>!artifacts[id].generated||artifacts[id].stale):[]; }
    // 挂在工具栏下沿的悬浮条：收起时只剩一行标签，展开后是结论导航 + 三种材料的竖排面板
    function setCollapsed(value){ genCollapsed=value; try{ localStorage.setItem(genKey+":collapsed",value?"1":"0"); }catch{} updateJumpBar(); }
    function updateJumpBar(){
      if(!jumpBar) return;
      const list=keyPoints();
      const pending=pendingArtifacts();
      // 关键结论导航不随高亮开关消失：关闭高亮时改为「识别到 N 条」并提供「开启高亮」
      const kp=list.length>0;
      // 全文页始终显示：展开态一直带着三种材料的竖排面板，生成后保留「去查看」入口（产物状态初始化前先隐藏）
      const show=currentView==="full"&&!!artifacts;
      jumpBar.hidden=!show;
      genPanel.hidden=!show||genCollapsed;
      // 面板不在眼前时也同步刷新，切回全文即可看到最新状态
      if(!show){ if(artifacts) renderGenPanel(); reader.classList.remove("rw-kp-pad"); return; }
      jumpBar.querySelector(".rw-kp-jump-go").hidden=genCollapsed||!kp;
      jumpBar.querySelector(".rw-kp-jump-nav").hidden=genCollapsed||!kp;
      jumpBar.querySelector(".rw-kp-jump-collapse").hidden=genCollapsed;
      const tag=jumpBar.querySelector(".rw-kp-collapsed");
      tag.hidden=!genCollapsed;
      jumpBar.classList.toggle("rw-kp-dock",genCollapsed);
      jumpBar.classList.toggle("rw-kp-stack",!genCollapsed);
      if(genCollapsed){
        tag.querySelector("b").textContent=String(list.length);
        tag.querySelector(".rw-kp-c-kp").hidden=!kp;
        tag.querySelector(".rw-kp-c-sep").hidden=!kp||!pending.length;
        tag.querySelector(".rw-kp-c-gen").hidden=!pending.length;
        tag.querySelector("em").textContent=(artifacts?['brief','ppt','html'].filter(id=>artifacts[id].generated).length:0)+"/3";
        tag.classList.toggle("has-pending",pending.length>0);
        reader.classList.remove("rw-kp-pad");
      }else{
        if(kp){
          jumpBar.querySelector(".rw-kp-jump-text").innerHTML=highlightsOn?"已标出 <b>"+list.length+"</b> 条关键结论":"识别到 <b>"+list.length+"</b> 条关键结论";
          jumpBar.querySelector(".rw-kp-jump-hint").textContent=highlightsOn?"点击查看":"可逐条定位";
          jumpBar.querySelector(".rw-kp-hl-toggle").hidden=highlightsOn;
          jumpIndex=Math.min(jumpIndex,list.length-1);
          jumpBar.querySelector(".rw-kp-jump-count").textContent=(jumpIndex+1)+" / "+list.length;
        }
        renderGenPanel();
      }
      placeJumpBar();
      if(!genCollapsed) placeGenPanel();
    }
    // 卡片固定在阅读区右上角、悬浮在正文之上，展开收起都不推挤正文
    function placeJumpBar(){
      const box=reader.getBoundingClientRect();
      const toolbar=document.getElementById("workspace-toolbar");
      const hang=toolbar&&!toolbar.hidden?toolbar.getBoundingClientRect().bottom-1:box.top+12;
      jumpBar.style.left=Math.round(Math.max(box.left+8,box.right-12-jumpBar.offsetWidth))+"px";
      jumpBar.style.top=Math.round(hang)+"px";
    }
    window.addEventListener("resize",()=>{ if(jumpBar&&!jumpBar.hidden){ placeJumpBar(); if(!genPanel.hidden) placeGenPanel(); } });
    jumpBar=document.createElement("div");
    jumpBar.className="rw-kp-jump"; jumpBar.hidden=true; jumpBar.setAttribute("role","status");
    jumpBar.innerHTML='<button type="button" class="rw-kp-jump-go"><span class="rw-kp-jump-bulb" aria-hidden="true"></span><span class="rw-kp-jump-text">已标出 <b>0</b> 条关键结论</span><span class="rw-kp-jump-hint">点击查看</span></button><button type="button" class="rw-kp-hl-toggle" hidden title="重新开启观点高亮">开启高亮</button><span class="rw-kp-jump-nav"><button type="button" data-jump="prev" aria-label="上一条关键结论">‹</button><span class="rw-kp-jump-count">1 / 1</span><button type="button" data-jump="next" aria-label="下一条关键结论">›</button></span><button type="button" class="rw-kp-jump-collapse" aria-label="收起" title="收起"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg></button><button type="button" class="rw-kp-collapsed" aria-label="展开关键结论与汇报材料" title="点击展开"><span class="rw-kp-jump-bulb" aria-hidden="true"></span><span class="rw-kp-c-kp"><b>0</b> 条关键结论</span><span class="rw-kp-c-sep" aria-hidden="true"></span><span class="rw-kp-c-gen">汇报材料 <em>0/3</em></span><svg class="rw-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>';
    jumpBar.addEventListener("click",event=>{
      const nav=event.target.closest("[data-jump]");
      if(nav){ jumpTo(jumpIndex+(nav.dataset.jump==="next"?1:-1)); return; }
      if(event.target.closest(".rw-kp-jump-collapse")){ setCollapsed(true); return; }
      if(event.target.closest(".rw-kp-collapsed")){ setCollapsed(false); return; }
      if(event.target.closest(".rw-kp-jump-go")) jumpTo(jumpIndex);
      if(event.target.closest(".rw-kp-hl-toggle")) setHighlights(true);
    });
    document.body.appendChild(jumpBar);

    // 悬浮条正下方的竖排面板：三种材料各一行，一直保留；按钮按状态显示 生成 / 生成中 / 去查看
    const GEN_NAMES={brief:'决策简报',ppt:'PPT',html:'HTML'};
    let genPanel=null;
    function placeGenPanel(){
      const r=jumpBar.getBoundingClientRect();
      const width=Math.max(300,Math.round(r.width));
      genPanel.style.width=width+"px";
      genPanel.style.left=Math.round(Math.max(reader.getBoundingClientRect().left+8,Math.min(r.right-width,window.innerWidth-8-width)))+"px";
      genPanel.style.top=Math.round(r.bottom-1)+"px";
    }
    function renderGenPanel(){
      if(!genPanel) return;
      genPanel.querySelectorAll("[data-gen-row]").forEach(row=>{
        const id=row.dataset.genRow, state=artifacts[id];
        const busy=!!state.busy, viewable=state.generated&&!state.stale;
        const btn=row.querySelector("[data-gen]");
        btn.disabled=busy;
        btn.className="rw-kp-gen-btn"+(viewable?"":" is-primary")+(busy?" is-busy":"");
        const update=id==="ppt"&&state.stale&&!busy;
        btn.textContent=busy?"生成中":update?"更新":state.stale?"重新生成":viewable?"去查看":"生成";
        btn.dataset.act=busy?"":update?"update":viewable?"view":"gen";
        row.classList.toggle("is-stale",!!state.stale&&!busy);
        row.querySelector("small").textContent=busy?"":update?"正文已更新 · 影响 "+pptImpactCount()+" 页":state.stale?"正文已更新，需重新生成":state.generated?artifactStatus(id):VIEWS.find(v=>v.id===id).desc;
      });
    }
    async function runGenerate(id,stay){
      artifacts[id].busy=true; renderGenPanel();
      // 让「生成中」先渲染出来，再执行同步构建
      await new Promise(r=>setTimeout(r,280));
      try{ generateArtifact(id,stay); } finally{ artifacts[id].busy=false; renderGenPanel(); }
    }
    genPanel=document.createElement("div");
    genPanel.className="rw-kp-gen-panel"; genPanel.hidden=true; genPanel.setAttribute("role","group"); genPanel.setAttribute("aria-label","生成汇报材料");
    genPanel.innerHTML=['brief','ppt','html'].map(id=>'<div class="rw-kp-gen-row" data-gen-row="'+id+'"><div class="rw-kp-gen-info"><b>'+GEN_NAMES[id]+'</b><small></small></div><button type="button" class="rw-kp-gen-btn is-primary" data-gen="'+id+'">生成</button></div>').join("");
    genPanel.addEventListener("click",event=>{
      const btn=event.target.closest("[data-gen]");
      if(!btn||btn.disabled) return;
      const id=btn.dataset.gen;
      if(btn.dataset.act==="view"){ switchView(id); return; }
      if(btn.dataset.act==="update"){ requestPptUpdate(); return; }
      runGenerate(id,true);
    });
    document.body.appendChild(genPanel);

    decorateBlocks();
    updateJumpBar();
    watchBulbs();

    function setHighlights(on) {
      highlightsOn = on;
      try { localStorage.setItem(storageKey + ':on', highlightsOn ? '1' : '0'); } catch {}
      syncHighlights();
      window.reportActions?.notify(highlightsOn ? '已开启观点高亮' : '已关闭观点高亮');
    }
    highlightBtn.addEventListener('click', () => setHighlights(!highlightsOn));

    // 2. 返回图谱与收起目录后重开入口
    document.getElementById('rw-back-graph')?.addEventListener('click', () => onShowGraph?.());
    document.getElementById('rw-open-toc')?.addEventListener('click', () => onToggleToc?.());
    document.getElementById('open-quality-review')?.addEventListener('click', () => onOpenReview?.());

    // 3. 通用下拉菜单管理（含「导出」项左侧的二级菜单）
    const exportMenu = document.getElementById('rw-export-menu');
    const exportTrigger = document.getElementById('rw-version-menu')?.querySelector('[data-version-action="download"]');
    function closeExportMenu() {
      if (!exportMenu || exportMenu.hidden) return;
      exportMenu.hidden = true;
      exportTrigger?.setAttribute('aria-expanded', 'false');
    }
    function closeAllMenus() {
      document.querySelectorAll('.rw-dropdown-trigger[aria-expanded="true"]').forEach(btn => {
        btn.setAttribute('aria-expanded', 'false');
        const menu = document.getElementById(btn.getAttribute('aria-controls'));
        if (menu) menu.hidden = true;
      });
      closeExportMenu();
    }
    document.querySelectorAll('.rw-dropdown-trigger').forEach(btn => {
      btn.addEventListener('click', event => {
        event.stopPropagation();
        const menu = document.getElementById(btn.getAttribute('aria-controls'));
        const willOpen = menu.hidden;
        closeAllMenus();
        menu.hidden = !willOpen;
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.rw-dropdown')) closeAllMenus();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { closeAllMenus(); hideFloatBar(); closeGenerateDialog(); closeSyncChoice(); }
    });

    // 4. 视图切换：全文 / 决策简报 / PPT / HTML。后三者是报告完成后按需生成的产物：未生成时页签浅色带加号，点击即生成
    let currentProjection = null;
    const formatHost = document.getElementById('format-content');
    const viewSwitch = document.getElementById('rw-view-switch');
    const engine = window.ReportPerspectives;
    const VIEWS = [
      {id:'full', label:'全文'},
      {id:'brief', label:'决策简报', desc:'8 个决策入口，高层速览', title:'查看决策简报'},
      {id:'ppt', label:'PPT', desc:'完整版汇报稿，含各章要点与数据表', title:'查看 PPT 演示稿'},
      {id:'html', label:'HTML', desc:'可交互网页，含全文', title:'查看 HTML 网页'}
    ];
    // 产物状态：生成后缓存节点与正文快照；正文改动后标记过期，由用户重新生成或一键更新
    // PPT 暂不区分简版/完整版，统一按完整版生成
    artifacts = {
      brief:{generated:false, stale:false, busy:false, node:null, snapshot:''},
      ppt:{generated:false, stale:false, busy:false, node:null, snapshot:'', variant:'full', slideSources:[], impact:null},
      html:{generated:false, stale:false, busy:false, node:null, snapshot:''}
    };
    function refreshSyncButtons() {
      const btn = formatHost.querySelector('[data-fmt-sync]');
      if (!btn || !(currentView === 'ppt' || currentView === 'html')) return;
      const state = artifacts[currentView];
      btn.classList.toggle('rw-sync-stale', !!state.stale);
      btn.disabled = !state.stale;
      if (currentView === 'ppt') btn.textContent = state.stale ? '更新 ' + pptImpactCount() + ' 页' : '已是最新';
    }
    function pptImpactCount() {
      const impact = artifacts.ppt.impact ||= computePptImpact();
      return impact.changed + impact.added;
    }
    editor.addEventListener('input', () => {
      artifacts.ppt.impact = null;
      Object.keys(artifacts).forEach(id => {
        if (artifacts[id].generated && editor.innerHTML !== artifacts[id].snapshot) artifacts[id].stale = true;
      });
      refreshSyncButtons();
      renderArtifactState();
      updateBriefBar();
    });
    function tocTitleFor(id) {
      return ({full:'报告目录', brief:'简报目录', ppt:'幻灯片页次', html:'网页目录'})[id] || '报告目录';
    }
    function refreshToc(id) {
      const tocTitle = document.querySelector('#toc .toc-heading strong');
      if (tocTitle) tocTitle.textContent = tocTitleFor(id);
      if (id === 'full') onTocRefresh?.(editor);
      else if (id === 'brief') onTocRefresh?.(perspectiveHost);
      else if (id === 'html') {
        const cards = [...formatHost.querySelectorAll('.fmt-web-story .story-card')];
        onTocRefresh?.(cards.length ? cards.map(card => ({
          label: card.dataset.title || card.querySelector('h3')?.textContent.trim() || card.textContent.trim(),
          depth: 0,
          activate: () => card.click()
        })) : [...formatHost.querySelectorAll('.web-grid nav a')].map(link => ({label: link.textContent.trim(), depth: 0, activate: () => link.click()})));
      } else onTocRefresh?.(formatHost);
    }

    function buildArtifactNode(id) {
      const state = artifacts[id];
      state.node = id === 'brief' ? buildBrief() : id === 'ppt' ? buildPptDeck() : buildT1Format();
      state.snapshot = editor.innerHTML;
      state.stale = false;
      state.generated = true;
      if (id !== 'brief') bindSyncButton(id);
    }
    // 页内「一键更新」：HTML 按最新正文整份重建；PPT 走增量更新，只动受影响的页
    function bindSyncButton(id) {
      artifacts[id].node.querySelector('[data-fmt-sync]')?.addEventListener('click', () => {
        if (id === 'ppt') { requestPptUpdate(); return; }
        buildArtifactNode(id);
        formatHost.replaceChildren(artifacts[id].node);
        refreshToc(id);
        reader.scrollTop = 0;
        refreshSyncButtons();
        renderArtifactState();
        window.reportActions?.notify('已按最新正文更新 HTML 网页');
      });
    }

    // ---- PPT 增量更新 ----
    // 每页记录来源段落（引用 + 生成时的文字）；正文改动后据此判断哪些页受影响
    function sourcesOf(slide) {
      const els = [slide.origin?.el, ...(slide.bullets || []).map(b => b.record?.el)].filter(Boolean);
      return [...new Set(els)].map(el => ({ el, text: el.textContent }));
    }
    function sourceChanged(src) { return !editor.contains(src.el) || src.el.textContent !== src.text; }
    function classifySlides() { return (artifacts.ppt.slideSources || []).map(srcs => srcs.some(sourceChanged)); }
    // 新旧页按来源段落配对：返回每个新页命中的旧页索引（undefined = 新增页）
    function matchSlides(newSources) {
      const oldIndexByEl = new Map();
      (artifacts.ppt.slideSources || []).forEach((srcs, i) => srcs.forEach(src => { if (!oldIndexByEl.has(src.el)) oldIndexByEl.set(src.el, i); }));
      const used = new Set();
      const result = newSources.map(srcs => {
        for (const src of srcs) { const i = oldIndexByEl.get(src.el); if (i !== undefined && !used.has(i)) { used.add(i); return i; } }
        return undefined;
      });
      // 没有来源段落的页（如封面）按顺序与同样没有来源的旧页配对
      const bare = (artifacts.ppt.slideSources || []).map((srcs, i) => i).filter(i => !(artifacts.ppt.slideSources[i] || []).length);
      newSources.forEach((srcs, n) => {
        if (srcs.length || result[n] !== undefined) return;
        const i = bare.find(idx => !used.has(idx));
        if (i !== undefined) { used.add(i); result[n] = i; }
      });
      return result;
    }
    // 影响 = 来源段落被改/被删的旧页 + 由新增内容产生的页
    function computePptImpact() {
      if (!artifacts.ppt.generated) return { changed: 0, added: 0 };
      const changed = classifySlides().filter(Boolean).length;
      const added = matchSlides(deckSlides('full').map(sourcesOf)).filter(i => i === undefined).length;
      return { changed, added };
    }
    // 用户点「更新」：列出所有受影响的页，由用户勾选要更新的页；含手工调整的页可逐项选择
    function requestPptUpdate() {
      if (!artifacts.ppt.generated || !artifacts.ppt.stale) return;
      const cards = [...artifacts.ppt.node.querySelectorAll('.rw-slide')];
      const flags = classifySlides();
      const fresh = deckSlides('full');
      const matched = matchSlides(fresh.map(sourcesOf));
      const changed = cards.map((card, idx) => ({ card, idx })).filter(x => flags[x.idx]);
      const added = matched.map((oldIdx, newIdx) => ({ oldIdx, newIdx })).filter(x => x.oldIdx === undefined);
      if (!changed.length && !added.length) {
        applyPptUpdate({ pages: new Map(), items: new Map(), added: new Set() }, fresh);
        window.reportActions?.notify('正文改动不涉及 PPT 内容，已是最新');
        return;
      }
      if (currentView !== 'ppt') switchView('ppt');
      showPptUpdate({ changed, added, fresh, matched }, sel => applyPptUpdate(sel, fresh));
    }
    function applyPptUpdate(sel, freshSlides) {
      const oldNode = artifacts.ppt.node;
      const oldCards = [...oldNode.querySelectorAll('.rw-slide')];
      const flags = classifySlides();
      const matched = matchSlides((freshSlides || deckSlides('full')).map(sourcesOf));
      const fresh = buildPptDeck();                       // 同时写入新的 slideSources
      let updated = 0, keptCount = 0;
      [...fresh.querySelectorAll('.rw-slide')].forEach((card, idx) => {
        const oldIdx = matched[idx];
        if (oldIdx === undefined) {                        // 新增内容产生的页
          if (sel.added.has(idx)) updated++; else card.remove();
          return;
        }
        const oldCard = oldCards[oldIdx];
        // 来源未变、或用户未勾选：整页原样保留（含手工修改）
        if (!flags[oldIdx] || !sel.pages.get(oldIdx)) { card.replaceWith(oldCard); return; }
        updated++;
        const keep = sel.items.get(oldIdx);
        if (!keep || !oldCard) return;                     // 按用户逐项选择套回手工内容
        let keptAny = false;
        const title = card.querySelector('.rw-slide-title'), oldTitle = oldCard.querySelector('.rw-slide-title');
        if (keep.title && title && oldTitle) { title.textContent = oldTitle.textContent; keptAny = true; }
        const lis = [...card.querySelectorAll('.rw-slide-bullets li')], oldLis = [...oldCard.querySelectorAll('.rw-slide-bullets li')];
        (keep.bullets || []).forEach((on, j) => { if (on && lis[j] && oldLis[j]) { lis[j].textContent = oldLis[j].textContent; keptAny = true; } });
        if (keptAny) {
          const chip = oldCard.querySelector('.rw-slide-manual');
          if (chip) { const head = card.querySelector('.rw-slide-head'), num = head?.querySelector('.rw-slide-num'); if (head && num) head.insertBefore(chip.cloneNode(true), num); }
          card.dataset.manual = '1';
          keptCount++;
        }
      });
      // 重排页码与封面标记
      const total = [...fresh.querySelectorAll('.rw-slide')].length;
      [...fresh.querySelectorAll('.rw-slide')].forEach((card, idx) => {
        card.dataset.slideIdx = String(idx);
        card.classList.toggle('rw-slide-cover', idx === 0);
        const num = card.querySelector('.rw-slide-num');
        if (num) num.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
      });
      const meta = fresh.querySelector('.rw-format-meta');
      if (meta) meta.innerHTML = 'PPT 演示稿 · 共 <strong>' + total + '</strong> 页（16:9）';
      artifacts.ppt.node = fresh;
      artifacts.ppt.snapshot = editor.innerHTML;
      artifacts.ppt.stale = false;
      artifacts.ppt.impact = null;
      bindSyncButton('ppt');
      if (currentView === 'ppt') { formatHost.replaceChildren(fresh); refreshToc('ppt'); }
      refreshSyncButtons();
      renderArtifactState();
      window.reportActions?.notify(updated ? '已按最新正文更新 ' + updated + ' 页' + (keptCount ? '，其中 ' + keptCount + ' 页保留了部分手工修改' : '') : '已保留全部原样，未更新任何页');
    }

    // 更新选择弹窗：受影响的页逐页勾选；含手工调整的页可按 标题 / 每条要点 选择「保留手工」或「用新正文」
    let syncChoicePop = null, syncReturnPill = null;
    function closeSyncChoice() {
      syncChoicePop?.remove(); syncChoicePop = null;
      syncReturnPill?.remove(); syncReturnPill = null;
    }
    function showPptUpdate(plan, onConfirm) {
      closeSyncChoice();
      const { changed, added, fresh, matched } = plan;
      const sources = artifacts.ppt.slideSources || [];
      const manualCount = changed.filter(x => x.card.dataset.manual === '1').length;
      const clip = t => { t = (t || '').replace(/\s+/g, ' '); return t.length > 110 ? t.slice(0, 110) + '…' : t; };
      syncChoicePop = document.createElement('div');
      syncChoicePop.className = 'rw-sync-pop';
      syncChoicePop.setAttribute('role', 'dialog');
      syncChoicePop.setAttribute('aria-modal', 'true');
      syncChoicePop.setAttribute('aria-labelledby', 'rw-sync-title');
      syncChoicePop.innerHTML =
        '<div class="rw-sync-card">' +
          '<strong id="rw-sync-title">更新 PPT：正文有改动</strong>' +
          '<p>共 ' + (changed.length + added.length) + ' 页受影响' + (manualCount ? '，其中 ' + manualCount + ' 页含手工调整' : '') + '。勾选的页按最新正文更新，未勾选的保持原样；含手工调整的页可按标题、每条要点逐项选择。</p>' +
          '<div class="rw-sync-list-head"><span>受影响的页面</span><label class="rw-sync-check"><input type="checkbox" data-role="all" aria-label="全选">全选</label></div>' +
          '<div class="rw-sync-list"></div>' +
          '<div class="rw-sync-footer">' +
            '<button type="button" class="rw-sync-cancel" data-role="cancel">取消</button>' +
            '<button type="button" class="rw-sync-confirm" data-role="confirm">确认更新</button>' +
          '</div>' +
        '</div>';
      const list = syncChoicePop.querySelector('.rw-sync-list');
      const syncRowState = row => {
        const skip = !row.querySelector('input[type="checkbox"]').checked;
        row.classList.toggle('skip', skip);
        const small = row.querySelector('.rw-sync-page-info > small');
        if (row.dataset.manual === '1') small.textContent = skip ? '含手工调整 · 保持原样' : '含手工调整 · 默认全部保留，可逐项改用新正文';
        else if (row.dataset.new !== undefined) small.textContent = '正文新增内容' + (skip ? ' · 本次不加入' : '');
        else small.textContent = skip ? '来源段落已修改 · 保持原样' : '来源段落已修改 · 将按新正文重建';
      };
      changed.forEach(({ card, idx }) => {
        const manual = card.dataset.manual === '1';
        const newIdx = matched.indexOf(idx);
        const row = document.createElement('div');
        row.className = 'rw-sync-row';
        row.dataset.idx = String(idx);
        if (manual) row.dataset.manual = '1';
        row.innerHTML =
          '<label class="rw-sync-check"><input type="checkbox"' + (manual ? '' : ' checked') + ' aria-label="更新第 ' + (idx + 1) + ' 页"><span class="rw-sync-page-num">' + String(idx + 1).padStart(2, '0') + '</span></label>' +
          '<div class="rw-sync-page-info"><b></b><small></small>' +
            '<div class="rw-sync-diff" hidden><del></del><ins></ins></div>' +
            '<div class="rw-sync-items"' + (manual ? '' : ' hidden') + '></div>' +
          '</div>' +
          '<div class="rw-sync-page-actions">' +
            '<button type="button" class="rw-sync-mini" data-role="diff" hidden>看改动</button>' +
            '<button type="button" class="rw-sync-mini" data-role="locate">定位</button>' +
          '</div>';
        row.querySelector('b').textContent = card.querySelector('.rw-slide-title')?.textContent.trim() || ('第 ' + (idx + 1) + ' 页');
        const src = (sources[idx] || []).find(sourceChanged);
        const diffBtn = row.querySelector('[data-role="diff"]');
        if (src && editor.contains(src.el)) {
          row.querySelector('del').textContent = '原文：' + clip(src.text);
          row.querySelector('ins').textContent = '现为：' + clip(src.el.textContent);
          diffBtn.hidden = false;
        }
        if (manual && newIdx >= 0 && fresh[newIdx]) {
          const items = row.querySelector('.rw-sync-items');
          const addItem = (label, oldText, newText) => {
            if (!oldText || oldText === newText) return;
            const item = document.createElement('div');
            item.className = 'rw-sync-item';
            item.dataset.on = '1';
            item.innerHTML = '<span class="lab"></span><div class="texts"><del></del><ins></ins></div><button type="button" class="rw-sync-mini rw-sync-item-btn" data-role="item">保留当前</button>';
            item.querySelector('.lab').textContent = label;
            item.querySelector('del').textContent = '当前页：' + clip(oldText);
            item.querySelector('ins').textContent = '新正文：' + clip(newText);
            items.append(item);
          };
          addItem('标题', card.querySelector('.rw-slide-title')?.textContent.trim(), fresh[newIdx].headline);
          const oldLis = [...card.querySelectorAll('.rw-slide-bullets li')].map(li => li.textContent.trim());
          const newBullets = (fresh[newIdx].bullets || []).map(b => b.text);
          for (let j = 0; j < Math.max(oldLis.length, newBullets.length); j++) addItem('要点 ' + (j + 1), oldLis[j], newBullets[j]);
        }
        list.append(row);
        syncRowState(row);
      });
      added.forEach(({ newIdx }) => {
        const row = document.createElement('div');
        row.className = 'rw-sync-row';
        row.dataset.new = String(newIdx);
        row.innerHTML =
          '<label class="rw-sync-check"><input type="checkbox" checked aria-label="加入新增页"><span class="rw-sync-page-num is-new">新</span></label>' +
          '<div class="rw-sync-page-info"><b></b><small></small></div>';
        row.querySelector('b').textContent = fresh[newIdx]?.headline || '新增页';
        list.append(row);
        syncRowState(row);
      });
      const rowChecks = () => [...syncChoicePop.querySelectorAll('.rw-sync-row input[type="checkbox"]')];
      const setAll = checked => rowChecks().forEach(input => { input.checked = checked; syncRowState(input.closest('.rw-sync-row')); });
      // 表头「全选」跟随各行勾选状态：全选 / 部分选中（半选）/ 未选
      const syncMaster = () => {
        const master = syncChoicePop.querySelector('[data-role="all"]');
        const checks = rowChecks(), on = checks.filter(i => i.checked).length;
        master.checked = on > 0 && on === checks.length;
        master.indeterminate = on > 0 && on < checks.length;
      };
      const locateSlide = row => {
        const card = artifacts.ppt.node.querySelector('.rw-slide[data-slide-idx="' + row.dataset.idx + '"]');
        if (!card) return;
        if (currentView !== 'ppt') switchView('ppt');
        syncChoicePop.hidden = true;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('rw-slide-locate');
        setTimeout(() => card.classList.remove('rw-slide-locate'), 2600);
        syncReturnPill = document.createElement('button');
        syncReturnPill.type = 'button';
        syncReturnPill.className = 'rw-sync-return';
        syncReturnPill.textContent = '返回更新选择';
        syncReturnPill.addEventListener('click', () => { syncReturnPill?.remove(); syncReturnPill = null; if (syncChoicePop) syncChoicePop.hidden = false; });
        document.body.append(syncReturnPill);
      };
      syncChoicePop.addEventListener('change', e => {
        if (e.target.matches('[data-role="all"]')) { setAll(e.target.checked); return; }
        if (e.target.matches('.rw-sync-row input[type="checkbox"]')) { syncRowState(e.target.closest('.rw-sync-row')); syncMaster(); }
      });
      syncChoicePop.addEventListener('click', e => {
        if (e.target === syncChoicePop) { closeSyncChoice(); return; }
        const row = e.target.closest('.rw-sync-row');
        const btn = e.target.closest('[data-role]');
        const role = btn?.dataset.role;
        if (role === 'diff' && row) { const d = row.querySelector('.rw-sync-diff'); d.hidden = !d.hidden; return; }
        if (role === 'locate' && row) { locateSlide(row); return; }
        if (role === 'item' && row) {
          const item = btn.closest('.rw-sync-item');
          const on = item.dataset.on === '1';
          item.dataset.on = on ? '0' : '1';
          btn.textContent = on ? '用新正文' : '保留当前';
          return;
        }
        if (role === 'cancel') { closeSyncChoice(); return; }
        if (role === 'confirm') {
          const sel = { pages: new Map(), items: new Map(), added: new Set() };
          syncChoicePop.querySelectorAll('.rw-sync-row').forEach(row => {
            const checked = row.querySelector('input[type="checkbox"]').checked;
            if (row.dataset.new !== undefined) { if (checked) sel.added.add(Number(row.dataset.new)); return; }
            const idx = Number(row.dataset.idx);
            sel.pages.set(idx, checked);
            if (!checked || row.dataset.manual !== '1') return;
            const keep = { title: false, bullets: [] };
            row.querySelectorAll('.rw-sync-item').forEach(item => {
              const on = item.dataset.on === '1';
              if (item.querySelector('.lab').textContent === '标题') keep.title = on; else keep.bullets.push(on);
            });
            sel.items.set(idx, keep);
          });
          closeSyncChoice();
          onConfirm(sel);
        }
      });
      syncMaster();
      document.body.append(syncChoicePop);
      syncChoicePop.querySelector('[data-role="confirm"]')?.focus({ preventScroll: true });
    }

    function openSourceBlock(el) {
      if (currentView !== 'full') switchView('full');
      if (el?.isConnected) {
        const b = reader.getBoundingClientRect();
        reader.scrollTop += el.getBoundingClientRect().top - b.top - 28;
        el.classList.add('rw-active-block');
        setTimeout(() => el.classList.remove('rw-active-block'), 1200);
      }
    }

    const lead = (text, max) => {
      const parts = String(text || '').match(/[^。！？；]+[。！？；]?/g) || [String(text || '')];
      let out = '';
      for (const part of parts) {
        if (out && (out + part).length > max) break;
        out += part;
        if (out.length >= max) break;
      }
      out = out.trim();
      return out.length > max ? out.slice(0, max - 1) + '…' : out;
    };
    // 按正文一级章节（除 h1 外最浅的标题层级）分组：段落、列表项、表格
    function chapterGroups() {
      const counts = {};
      [...editor.children].forEach(el => { if (/^H[2-4]$/.test(el.tagName)) counts[el.tagName] = (counts[el.tagName] || 0) + 1; });
      const sectionTag = ['H2', 'H3', 'H4'].find(tag => counts[tag]) || 'H2';
      const groups = [];
      let group = null;
      const ensure = () => group || (group = {heading:'导语', el:null, paragraphs:[], listItems:[], tables:[]}, groups.push(group), group);
      for (const el of editor.children) {
        if (/^H[1-6]$/.test(el.tagName)) {
          if (el.tagName === 'H1') continue;
          if (el.tagName === sectionTag) { group = {heading: el.textContent.trim(), el, paragraphs:[], listItems:[], tables:[]}; groups.push(group); }
          else ensure().paragraphs.push({el, text: el.textContent.trim()});
          continue;
        }
        if (el.tagName === 'FIGURE') continue;
        if (el.tagName === 'TABLE') { ensure().tables.push({el, rows:[...el.rows].map(row => [...row.cells].map(cell => cell.textContent.trim()))}); continue; }
        if (/^(UL|OL)$/.test(el.tagName)) {
          [...el.querySelectorAll(':scope > li')].forEach(li => { const text = li.textContent.trim(); if (text) ensure().listItems.push({el: li, text}); });
          continue;
        }
        const nodes = el.tagName === 'P' ? [el] : [...el.querySelectorAll('p,li')].filter(n => !n.closest('table'));
        nodes.forEach(n => { const text = n.textContent.trim(); if (text) ensure().paragraphs.push({el: n, text}); });
      }
      return groups.filter(g => g.paragraphs.length || g.listItems.length || g.tables.length);
    }
    // 幻灯片数据：简版 = 封面 + 核心结论 + 8 个模块要点 + 关键数据（10–14 页）；完整版 = 封面 + 各章细节与表格
    function deckSlides(variant) {
      const title = editor.querySelector('h1')?.textContent.trim() || report.title || '研究报告';
      const m = engine ? engine.collect(editor, report, entries, cycle) : null;
      const goal = m && (m.meta['研究目标'] || m.meta['委托目标'] || m.meta['报告目标']);
      const scope = m && m.meta['研究范围'];
      const cover = {role:'汇报议题', headline:title, bullets:[goal, scope].filter(Boolean).slice(0, 2).map(r => ({text: lead(r.text, 70), record: r})), origin:{el: editor.querySelector('h1')}};
      if (!m) return [cover];
      const slides = [cover];
      const rowsOf = (rows, max) => rows.slice(0, max).map(row => row.slice(0, 4));
      if (variant === 'lite') {
        const brief = engine.makeProjection('brief', m);
        for (const section of brief.sections) {
          const bullets = [], tables = [];
          for (const b of section.blocks) {
            if (b.type === 'table') tables.push(rowsOf(b.rows, 6));
            else if (b.text) bullets.push({text: lead(b.text, 120), record: b.record});
          }
          slides.push({role: section.question || '模块要点', headline: section.title, bullets: bullets.slice(0, 3), origin: section.blocks.find(b => b.record)?.record});
          tables.forEach(rows => slides.push({role:'关键数据', headline: section.title + ' · 对照表', bullets: [], table: rows, origin: section.blocks.find(b => b.record)?.record}));
        }
        const used = new Set(slides.flatMap(s => (s.bullets || []).map(b => b.record)));
        const data = m.records.filter(r => /\d+(\.\d+)?\s*(%|％|万|亿|元|架|条|个|吨|公里|千米|分钟|小时|天|周|月|年|人|家|次|分|倍)/.test(r.text) && !used.has(r)).slice(0, 3);
        if (data.length) slides.push({role:'数据速览', headline:'关键数据', bullets: data.map(r => ({text: lead(r.text, 120), record: r})), origin: data[0]});
        if (!slides.some(s => s.table) && m.tables.length) slides.push({role:'关键数据', headline:'关键数据 · 对照表', bullets: [], table: rowsOf(m.tables[0].rows, 6), origin: m.tables[0]});
        return slides;
      }
      const groups = chapterGroups();
      if (!groups.length) return deckSlides('lite');
      for (const [index, g] of groups.entries()) {
        const chunks = [];
        let current = null, size = 0;
        const push = (text, el) => {
          for (const part of text.match(/[\s\S]{1,90}/gu) || []) {
            if (!current || current.bullets.length >= 4 || size + part.length > 200) {
              current = {role: '章节 ' + (index + 1), headline: g.heading + (chunks.length ? '（续）' : ''), bullets: [], origin: {el: g.el || el}};
              chunks.push(current); size = 0;
            }
            current.bullets.push({text: part, record: {el}}); size += part.length;
          }
        };
        g.paragraphs.forEach(p => push(p.text, p.el));
        g.listItems.forEach(li => push(li.text, li.el));
        slides.push(...chunks);
        g.tables.forEach(t => slides.push({role: '章节 ' + (index + 1), headline: g.heading + ' · 数据表', bullets: [], table: rowsOf(t.rows, 7), origin: t}));
      }
      return slides;
    }

    function buildPptDeck() {
      const variant = artifacts.ppt.variant;
      const slides = deckSlides(variant);
      artifacts.ppt.slideSources = slides.map(sourcesOf);
      const title = editor.querySelector('h1')?.textContent.trim() || report.title || '研究报告';
      const total = slides.length;
      const wrap = document.createElement('div');
      wrap.className = 'rw-ppt-deck';

      const bar = document.createElement('div');
      bar.className = 'rw-format-bar';
      bar.innerHTML =
        '<span class="rw-format-meta">PPT 演示稿 · 共 <strong>' + total + '</strong> 页（16:9）</span>' +
        '<button type="button" class="rw-format-action rw-sync-btn" data-fmt-sync>已是最新</button>';
      wrap.append(bar);

      const deck = document.createElement('div');
      deck.className = 'rw-ppt-deck';

      const markSlideManual = card => {
        card.dataset.manual = '1';
        if (!card.querySelector('.rw-slide-manual')) {
          const chip = document.createElement('span');
          chip.className = 'rw-slide-manual';
          chip.textContent = '已手工调整';
          const head = card.querySelector('.rw-slide-head');
          const pageNo = head?.querySelector('.rw-slide-num');
          if (head && pageNo) head.insertBefore(chip, pageNo);
          else head?.append(chip);
        }
      };
      const bindTextEditing = el => {
        el.contentEditable = 'true';
        el.setAttribute('spellcheck', 'false');
        el.addEventListener('input', () => markSlideManual(el.closest('.rw-slide')));
        el.addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });
      };

      slides.forEach((slide, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const tot = String(total).padStart(2, '0');
        const card = document.createElement('section');
        card.className = 'rw-slide' + (idx === 0 ? ' rw-slide-cover' : '');
        card.dataset.slideIdx = String(idx);

        const head = document.createElement('div');
        head.className = 'rw-slide-head';
        const badge = document.createElement('span');
        badge.className = 'rw-slide-role';
        badge.textContent = slide.role || ('第 ' + (idx + 1) + ' 页');
        const pageNo = document.createElement('span');
        pageNo.className = 'rw-slide-num';
        pageNo.textContent = num + ' / ' + tot;
        head.append(badge, pageNo);

        const h2 = document.createElement('h2');
        h2.className = 'rw-slide-title';
        h2.textContent = slide.headline || title;
        bindTextEditing(h2);

        const body = document.createElement('div');
        body.className = 'rw-slide-body';
        if (slide.bullets?.length) {
          const ul = document.createElement('ul');
          ul.className = 'rw-slide-bullets';
          slide.bullets.forEach(b => {
            const li = document.createElement('li');
            li.textContent = typeof b === 'string' ? b : b.text;
            bindTextEditing(li);
            ul.append(li);
          });
          body.append(ul);
        }
        if (slide.table?.length) {
          const tableWrap = document.createElement('div');
          tableWrap.className = 'pv-table-wrap';
          const tbl = document.createElement('table');
          tbl.className = 'pv-table';
          slide.table.forEach((row, rIdx) => {
            const tr = document.createElement('tr');
            row.forEach(cell => {
              const td = document.createElement(rIdx === 0 ? 'th' : 'td');
              td.textContent = cell;
              tr.append(td);
            });
            tbl.append(tr);
          });
          tableWrap.append(tbl);
          body.append(tableWrap);
        }

        const foot = document.createElement('div');
        foot.className = 'rw-slide-foot';
        const brand = document.createElement('span');
        brand.textContent = '战略咨询 · 智能创作报告';
        foot.append(brand);
        const originEl = slide.origin?.el || slide.bullets?.[0]?.record?.el;
        if (originEl) {
          const jump = document.createElement('button');
          jump.type = 'button';
          jump.className = 'rw-slide-jump';
          jump.textContent = '定位原文';
          jump.setAttribute('aria-haspopup', 'dialog');
          // 先在本页预览原文，由用户决定是否跳到全文
          jump.addEventListener('click', event => {
            event.stopPropagation();
            if (card.querySelector('.rw-src-pop')) { closeSourcePop(); return; }
            openSourcePop(card, originEl, jump);
          });
          foot.append(jump);
        }

        card.append(head, h2, body, foot);
        deck.append(card);

      });

      wrap.append(deck);
      wrap.addEventListener('paste', e => {
        e.preventDefault();
        const text = e.clipboardData?.getData('text/plain');
        if (text) document.execCommand('insertText', false, text);
      });
      return wrap;
    }

    function buildT1Format() {
      const wrap=document.createElement('div');
      wrap.className='t1-format-workspace';
      const tools=document.createElement('div');
      tools.className='rw-format-bar t1-format-tools';
      const pane=document.createElement('div');
      pane.className='t1-format-preview';
      window.reportActions.renderFormat('html',pane,tools);
      const sync=document.createElement('button');
      sync.type='button';sync.className='rw-format-action rw-sync-btn';sync.dataset.fmtSync='';
      sync.textContent='一键更新';
      tools.prepend(sync);
      wrap.append(tools,pane);
      const fileName=(pane.querySelector('.fmt-web h1')?.textContent.trim() || report.title || '报告') + '.html';
      const fileBtn=document.createElement('button');
      fileBtn.type='button';fileBtn.className='rw-web-file';fileBtn.textContent=fileName;
      fileBtn.title='点击铺满页面预览';
      const focusBar=document.createElement('div');
      focusBar.className='rw-web-focus-bar';focusBar.hidden=true;
      focusBar.innerHTML='<button type="button" class="rw-web-close" data-web-focus-close aria-label="退出网页预览">✕</button><span class="rw-web-focus-name">'+fileName+'</span>';
      let parentDoc=null;
      try {
        if (window.parent && window.parent !== window) parentDoc = window.parent.document;
      } catch {}
      if (parentDoc && !parentDoc.getElementById('t1-page-focus-style')) {
        const pageStyle=parentDoc.createElement('style');
        pageStyle.id='t1-page-focus-style';
        pageStyle.textContent='html.t1-page-focus,html.t1-page-focus body{overflow:hidden!important}' +
          'html.t1-page-focus main{backdrop-filter:none!important;filter:none!important;transform:none!important}' +
          'html.t1-page-focus .workbench-report-frame{position:fixed;inset:0;z-index:99999;width:100vw;height:100vh;max-width:none;border-radius:0;box-shadow:none}';
        parentDoc.head.append(pageStyle);
      }
      const setParentFocus=on=>{try{parentDoc?.documentElement.classList.toggle('t1-page-focus',on);}catch{}};
      window.addEventListener('pagehide',()=>setParentFocus(false));
      const onKey=e=>{if(e.key==='Escape')setFocus(false);};
      const setFocus=on=>{
        wrap.classList.toggle('rw-web-focus',on);
        setParentFocus(on);
        focusBar.hidden=!on;
        if(on)pane.scrollTop=0;
        if(on)document.addEventListener('keydown',onKey);
        else document.removeEventListener('keydown',onKey);
      };
      fileBtn.addEventListener('click',()=>setFocus(true));
      focusBar.querySelector('[data-web-focus-close]').addEventListener('click',()=>setFocus(false));
      tools.prepend(fileBtn);
      wrap.append(focusBar);
      return wrap;
    }

    // 简报页：顶部说明 + 正文更新后的重新生成入口；正文复用规则抽取的简报投影，「原文」先在本页预览
    function buildBrief() {
      const wrap = document.createElement('div');
      wrap.className = 'rw-brief';
      const bar = document.createElement('div');
      bar.className = 'rw-brief-bar';
      bar.innerHTML =
        '<span class="rw-brief-note">由报告正文自动抽取，点「原文」可先预览对应段落</span>' +
        '<span class="rw-brief-actions">' +
          '<button type="button" class="rw-format-action rw-brief-regen" data-brief-regen>重新生成</button>' +
        '</span>';
      bar.querySelector('[data-brief-regen]').addEventListener('click', () => generateArtifact('brief'));
      wrap.append(bar);
      if (!engine) { wrap.append(Object.assign(document.createElement('p'), {textContent:'简报组件未加载，请刷新页面重试。'})); return wrap; }
      currentProjection = engine.makeProjection('brief', engine.collect(editor, report, entries, cycle));
      wrap.append(engine.renderProjection(currentProjection, true, (el, btn) => {
        const host = btn?.parentElement || wrap;
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        openSourcePop(host, el, btn);
      }));
      return wrap;
    }
    function updateBriefBar() {
      const bar = artifacts.brief.node?.querySelector('.rw-brief-bar');
      if (!bar) return;
      const stale = artifacts.brief.stale;
      bar.classList.toggle('is-stale', stale);
      bar.querySelector('.rw-brief-note').textContent = stale ? '正文已更新，当前简报可能已过期' : '由报告正文自动抽取，点「原文」可先预览对应段落';
    }

    // 切换视图；未生成的产物先走生成流程（PPT 先弹窗选简版 / 完整版）
    // PPT 页「定位原文」：先在本页弹出原文预览，用户点「在全文中查看」才跳转
    function closeSourcePop() { document.querySelectorAll('.rw-src-pop').forEach(p => p.remove()); }
    function sourcePreviewNode(el) {
      if (el.tagName === 'TABLE') {
        const clone = el.cloneNode(true);
        clone.querySelectorAll('[contenteditable]').forEach(n => n.removeAttribute('contenteditable'));
        clone.querySelectorAll('button, .rw-kp-bulb').forEach(n => n.remove());
        return clone;
      }
      let text = el.textContent.trim();
      // 来源是章节标题时，把该章节下的正文一并带出来，预览才有内容
      if (/^H[1-4]$/.test(el.tagName)) {
        let n = el.nextElementSibling;
        while (n && !/^H[1-4]$/.test(n.tagName) && text.length < 600) { text += '\n' + n.textContent.trim(); n = n.nextElementSibling; }
      }
      const p = document.createElement('p'); p.textContent = text; return p;
    }
    function openSourcePop(card, el, anchor) {
      closeSourcePop();
      const pop = document.createElement('div');
      pop.className = 'rw-src-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', '原文预览');
      const head = document.createElement('div'); head.className = 'rw-src-pop-head';
      head.textContent = el.tagName === 'TABLE' ? '来源表格' : '原文预览';
      const body = document.createElement('div'); body.className = 'rw-src-pop-body';
      body.append(sourcePreviewNode(el));
      const actions = document.createElement('div'); actions.className = 'rw-src-pop-actions';
      const cancel = document.createElement('button'); cancel.type = 'button'; cancel.className = 'rw-src-pop-cancel'; cancel.textContent = '关闭';
      cancel.addEventListener('click', closeSourcePop);
      const go = document.createElement('button'); go.type = 'button'; go.className = 'rw-src-pop-go'; go.textContent = '在全文中查看 →';
      go.addEventListener('click', () => { closeSourcePop(); openSourceBlock(el); });
      actions.append(cancel, go);
      pop.append(head, body, actions);
      // 幻灯片卡片沿用右下角定位；简报等普通段落容器则挂在「原文」按钮正下方
      if (!card.classList.contains('rw-slide') && anchor) {
        pop.classList.add('is-inline');
        pop.style.top = (anchor.offsetTop + anchor.offsetHeight + 6) + 'px';
      }
      card.append(pop);
      if (anchor) anchor.setAttribute('aria-expanded', 'true');
    }
    document.addEventListener('pointerdown', event => {
      if (!event.target.closest('.rw-src-pop, .rw-slide-jump')) closeSourcePop();
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeSourcePop(); });

    function switchView(id) {
      closeSourcePop();
      if (!VIEWS.some(v => v.id === id)) return;
      // 未生成的产物：先弹窗说明再生成；busy 时直接进入页面展示「生成中」占位
      if (id !== 'full' && !artifacts[id].generated && !artifacts[id].busy) { openGenerateDialog(id); return; }
      currentView = id;
      workspace.dataset.view = id;
      viewSwitch?.querySelectorAll('[data-view]').forEach(btn => {
        btn.setAttribute('aria-selected', String(btn.dataset.view === id));
      });
      hideFloatBar();
      closeRewriteCard();
      closeAllMenus();
      const isFull = id === 'full';
      editor.hidden = !isFull;
      refsSection.hidden = !isFull || entries.length === 0;
      highlightBtn.hidden = !isFull;
      perspectiveHost.hidden = id !== 'brief';
      perspectiveHost.replaceChildren(...(id === 'brief' ? [artifacts.brief.node || generatingNode()] : []));
      formatHost.hidden = !(id === 'ppt' || id === 'html');
      formatHost.replaceChildren(...(id === 'ppt' || id === 'html' ? [artifacts[id].node || generatingNode()] : []));
      refreshToc(id);
      reader.scrollTop = 0;
      refreshSyncButtons();
      updateBriefBar();
      updateJumpBar();
      renderArtifactState();
    }
    viewSwitch?.addEventListener('click', event => {
      const btn = event.target.closest('[data-view]');
      if (!btn) return;
      switchView(btn.dataset.view);
    });

    // 生成入口：顶部页签点击「+」先弹窗说明将生成什么，确认后进入页面并展示「生成中」
    const GEN_INTRO = {
      brief: { title: '生成决策简报', body: '从报告全文抽取 8 个决策模块的要点，形成一页式高层速览，每条都可预览原文。生成后直接进入决策简报页面。' },
      ppt: { title: '生成 PPT 演示稿', body: '按报告章节生成完整版汇报稿：封面、核心结论、各章要点与数据表，共 16:9 幻灯，标题和要点可编辑。生成后直接进入 PPT 页面。' },
      html: { title: '生成 HTML 网页', body: '把报告生成为可交互的独立网页（含全文、目录与参考文献），可在线浏览或下载分享。生成后直接进入 HTML 页面。' }
    };
    let genDialog = null;
    function closeGenerateDialog() { genDialog?.remove(); genDialog = null; }
    function openGenerateDialog(id) {
      const info = GEN_INTRO[id];
      if (!info) return;
      closeGenerateDialog();
      genDialog = document.createElement('div');
      genDialog.className = 'rw-sync-pop rw-gen-dialog';
      genDialog.setAttribute('role', 'dialog');
      genDialog.setAttribute('aria-modal', 'true');
      genDialog.setAttribute('aria-labelledby', 'rw-gen-title');
      genDialog.innerHTML =
        '<div class="rw-sync-card">' +
          '<strong id="rw-gen-title">' + info.title + '</strong>' +
          '<p>' + info.body + '</p>' +
          '<div class="rw-sync-footer">' +
            '<button type="button" class="rw-sync-cancel" data-role="cancel">暂不</button>' +
            '<button type="button" class="rw-sync-confirm" data-role="confirm">生成</button>' +
          '</div>' +
        '</div>';
      document.body.append(genDialog);
      genDialog.addEventListener('click', event => {
        if (event.target === genDialog) { closeGenerateDialog(); return; }
        const role = event.target.closest('[data-role]')?.dataset.role;
        if (role === 'cancel') closeGenerateDialog();
        else if (role === 'confirm') { closeGenerateDialog(); generateFromTab(id); }
      });
      genDialog.querySelector('[data-role="confirm"]')?.focus({ preventScroll: true });
    }
    // 「生成中」占位：进入目标页面后先显示，产物构建完成再替换
    function generatingNode() {
      const box = document.createElement('div');
      box.className = 'rw-generating';
      box.setAttribute('role', 'status');
      box.innerHTML = '<span class="rw-generating-spinner" aria-hidden="true"></span><span>正在由报告全文生成…</span>';
      return box;
    }
    async function generateFromTab(id) {
      artifacts[id].busy = true;
      switchView(id);
      await new Promise(resolve => setTimeout(resolve, 480));
      try { generateArtifact(id); } finally { artifacts[id].busy = false; renderArtifactState(); }
    }
    // stay=true：从全文页悬浮面板触发时留在全文页，按钮变为「去查看」由用户自行打开
    function generateArtifact(id, stay) {
      buildArtifactNode(id);
      if (stay) renderArtifactState(); else switchView(id);
      const pages = id === 'ppt' ? artifacts.ppt.node.querySelectorAll('.rw-slide').length : id === 'brief' ? artifacts.brief.node.querySelectorAll('.pv-section').length : 0;
      const detail = {brief:'，共 ' + pages + ' 个模块', ppt:'（完整版，共 ' + pages + ' 页）', html:'，含报告全文'}[id];
      window.reportActions?.notify('已生成' + ({brief:'决策简报', ppt:' PPT 演示稿', html:' HTML 网页'})[id] + detail);
    }

    // 产物状态体现在顶部页签与关键结论提示条的竖排面板上，不占用质量审查面板
    function artifactStatus(id) {
      const state = artifacts[id];
      const count = id === 'html' ? 0 : state.node?.querySelectorAll(id === 'ppt' ? '.rw-slide' : '.pv-section').length;
      return id === 'ppt' ? '已生成 · 完整版 · ' + count + ' 页'
        : id === 'brief' ? '已生成 · ' + count + ' 个模块' : '已生成 · 含全文';
    }
    function renderArtifactState() {
      renderTabs();
      updateJumpBar();
    }
    function renderTabs() {
      viewSwitch?.querySelectorAll('[data-view]').forEach(btn => {
        const id = btn.dataset.view, state = artifacts[id];
        const empty = id !== 'full' && !state.generated;
        btn.classList.toggle('rw-tab-empty', empty);
        btn.title = id === 'full' ? '返回报告全文'
          : empty ? '尚未生成，点击生成'
          : VIEWS.find(v => v.id === id).title;
      });
    }

    workspace.dataset.view = 'full';
    renderArtifactState();

    // 5. 当前版本 & 文档操作菜单（版本切换、新建版本、版本管理、导出、复制、存知识库）
    const versionMenu = document.getElementById('rw-version-menu');
    const versionLabel = document.getElementById('rw-version-label');
    // 导出二级菜单贴在「导出」项左侧展开；下方放不下时整体上移
    function openExportMenu() {
      const dropdown = versionMenu.closest('.rw-dropdown');
      exportMenu.hidden = false;
      exportTrigger.setAttribute('aria-expanded', 'true');
      const menuRect = versionMenu.getBoundingClientRect(), dropRect = dropdown.getBoundingClientRect();
      const maxTop = innerHeight - exportMenu.offsetHeight - 8 - dropRect.top;
      exportMenu.style.top = Math.max(0, Math.min(menuRect.top + exportTrigger.offsetTop - dropRect.top, maxTop)) + 'px';
      exportMenu.style.right = (dropRect.right - menuRect.left + 6) + 'px';
    }
    versionMenu?.addEventListener('click', async event => {
      const btn = event.target.closest('[data-version-action]');
      if (!btn) return;
      const act = btn.dataset.versionAction;
      if (act === 'download') { if (exportMenu.hidden) openExportMenu(); else closeExportMenu(); return; }
      closeAllMenus();
      if (act === 'select-ver') {
        versionLabel.textContent = btn.dataset.ver;
        versionMenu.querySelectorAll('[data-version-action="select-ver"]').forEach(el => {
          el.setAttribute('aria-checked', String(el === btn));
        });
        window.reportActions?.notify('已切换至版本 ' + btn.dataset.ver);
        return;
      }
      window.reportActions?.run(act, document.getElementById('rw-version-trigger'));
    });
    // 导出：报告正文 / 决策简报 → Word 或 PDF；PPT、HTML 直接导出
    function reportTitle() { return editor.querySelector('h1')?.textContent.trim() || report.title || '研究报告'; }
    // 决策简报按当前正文即时抽取；去掉页内的「原文」回查标记，保留引用材料说明
    function briefExport() {
      if (!engine) throw Error('简报组件未加载，请刷新页面重试。');
      const projection = engine.makeProjection('brief', engine.collect(editor, report, entries, cycle));
      const host = engine.renderProjection(projection, false);
      host.querySelectorAll('.pv-origin').forEach(n => n.remove());
      const name = projection.title + ' · 决策简报';
      const heading = host.querySelector('h1');
      if (heading) heading.textContent = name;
      return [host.innerHTML, name];
    }
    // PPT 以页内当前展示的幻灯片（含手工修改）为准；尚未生成时按完整版规则即时生成
    function pptExportProjection() {
      const cards = [...(artifacts.ppt.node?.querySelectorAll('.rw-slide') || [])];
      const slides = cards.length ? cards.map(card => ({
        role: card.querySelector('.rw-slide-role')?.textContent.trim(),
        headline: card.querySelector('.rw-slide-title')?.textContent.trim(),
        bullets: [...card.querySelectorAll('.rw-slide-bullets li')].map(li => ({ text: li.textContent.trim() })),
        table: card.querySelector('table') ? [...card.querySelectorAll('table tr')].map(tr => [...tr.children].map(cell => cell.textContent.trim())) : undefined
      })) : deckSlides(artifacts.ppt.variant);
      return { title: reportTitle(), slides };
    }
    async function runExport(kind, format) {
      const actions = window.reportActions;
      try {
        if (kind === 'report') return await actions.run(format === 'pdf' ? 'pdf' : 'docx', exportTrigger);
        if (kind === 'brief') {
          const [html, name] = briefExport();
          if (format === 'pdf') return await actions.makePDF(html, name);
          actions.notify('正在生成 Word…');
          actions.download(await actions.wordBlob(html, name), name + '.docx');
          return actions.notify('已生成决策简报 Word 文档');
        }
        if (kind === 'ppt') {
          if (!window.ReportViewExport) throw Error('导出组件未加载，请刷新页面重试。');
          actions.notify('正在生成 PPT…');
          return await window.ReportViewExport.pptx(pptExportProjection(), reportTitle());
        }
        if (kind === 'html') return await actions.run('html', exportTrigger);
      } catch (error) { actions?.notify(error?.message || '导出未完成，请重试。'); }
    }
    exportMenu?.addEventListener('click', event => {
      const btn = event.target.closest('[data-export]');
      if (!btn) return;
      closeAllMenus();
      runExport(btn.dataset.export, btn.dataset.format);
    });
    // 「新建版本」独立放在工具栏上，不藏在当前版本菜单里
    document.getElementById('rw-new-version')?.addEventListener('click', event => {
      closeAllMenus();
      window.reportActions?.run('new-version', event.currentTarget);
    });

    // 6. 选区浮层工具栏 & 内联 AI 改写交互
    const floatBar = document.createElement('div');
    floatBar.className = 'rw-float-bar';
    floatBar.hidden = true;
    floatBar.setAttribute('role', 'toolbar');
    floatBar.setAttribute('aria-label', '段落与选区操作');
    floatBar.innerHTML =
      '<button type="button" class="rw-ai-btn" data-op="rewrite">✦ AI 改写</button>' +
      '<span class="rw-float-sep"></span>' +
      '<button type="button" data-op="bold" title="加粗"><b>B</b></button>' +
      '<button type="button" data-op="italic" title="斜体"><i>I</i></button>' +
      '<button type="button" data-op="underline" title="下划线"><u>U</u></button>';
    document.body.append(floatBar);

    let activeBlock = null;
    let rewriteCard = null;
    let lastUndo = null;
    let undoToast = null;

    function hideFloatBar() {
      floatBar.hidden = true;
      editor.querySelectorAll('.rw-active-block').forEach(el => el.classList.remove('rw-active-block'));
    }

    function closeRewriteCard() {
      if (rewriteCard) { rewriteCard.remove(); rewriteCard = null; }
    }

    function showFloatBarFor(block, anchorRect) {
      if (!block || currentView !== 'full' || rewriteCard) return;
      activeBlock = block;
      editor.querySelectorAll('.rw-active-block').forEach(el => el.classList.remove('rw-active-block'));
      block.classList.add('rw-active-block');
      floatBar.hidden = false;
      const w = floatBar.offsetWidth;
      const h = floatBar.offsetHeight;
      const rr = reader.getBoundingClientRect();
      const left = Math.max(rr.left + 8, Math.min(rr.right - w - 8, anchorRect.left + (anchorRect.width - w) / 2));
      const top = Math.max(rr.top + 6, anchorRect.top - h - 8);
      floatBar.style.left = left + 'px';
      floatBar.style.top = top + 'px';
    }

    function openRewriteCard(block) {
      closeRewriteCard();
      hideFloatBar();
      activeBlock = block;
      block.classList.add('rw-active-block');
      const originalText = block.textContent.trim();
      let mode = '润色';

      const card = document.createElement('div');
      card.className = 'rw-rewrite-card';
      card.setAttribute('contenteditable', 'false');
      card.innerHTML =
        '<div class="rw-rewrite-head">' +
          '<input type="text" placeholder="输入 AI 改写要求，如「更正式」「精简为两句」，回车生成" aria-label="改写指令">' +
        '</div>' +
        '<div class="rw-rewrite-modes">' +
          ['精简', '润色', '扩写'].map(m => '<button type="button" class="rw-mode-chip" data-mode="' + m + '" aria-pressed="' + (m === mode) + '">' + m + '</button>').join('') +
        '</div>' +
        '<div class="rw-rewrite-body"><textarea aria-label="建议稿">' + makeSuggestion(originalText, mode) + '</textarea></div>' +
        '<div class="rw-rewrite-foot">' +
          '<small>原文 ' + originalText.length + ' 字</small>' +
          '<button type="button" class="rw-rewrite-cancel">取消</button>' +
          '<button type="button" class="rw-rewrite-apply">替换原文</button>' +
        '</div>';

      const input = card.querySelector('input');
      const textarea = card.querySelector('textarea');
      const countEl = card.querySelector('small');
      const updateCount = () => { countEl.textContent = '原文 ' + originalText.length + ' → ' + textarea.value.trim().length + ' 字'; };
      updateCount();

      card.querySelectorAll('.rw-mode-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          mode = chip.dataset.mode;
          card.querySelectorAll('.rw-mode-chip').forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
          textarea.value = makeSuggestion(originalText, mode, '');
          updateCount();
        });
      });
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          textarea.value = makeSuggestion(originalText, mode, input.value);
          updateCount();
        }
      });
      textarea.addEventListener('input', updateCount);
      card.querySelector('.rw-rewrite-cancel').addEventListener('click', () => {
        closeRewriteCard();
        block.classList.remove('rw-active-block');
      });
      card.querySelector('.rw-rewrite-apply').addEventListener('click', () => {
        const nextText = textarea.value.trim();
        if (!nextText) return;
        lastUndo = { block, prevText: block.textContent };
        block.textContent = nextText;
        closeRewriteCard();
        block.classList.remove('rw-active-block');
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        showUndoToast();
      });

      block.after(card);
      rewriteCard = card;
      input.focus({ preventScroll: true });
    }

    function showUndoToast() {
      if (undoToast) undoToast.remove();
      undoToast = document.createElement('div');
      undoToast.className = 'rw-undo-toast';
      undoToast.innerHTML = '<span>已替换为 AI 改写内容</span><button type="button">撤销</button>';
      undoToast.querySelector('button').addEventListener('click', () => {
        if (lastUndo?.block?.isConnected) {
          lastUndo.block.textContent = lastUndo.prevText;
          editor.dispatchEvent(new Event('input', { bubbles: true }));
          window.reportActions?.notify('已恢复原文');
        }
        undoToast?.remove();
        undoToast = null;
        lastUndo = null;
      });
      document.body.append(undoToast);
      setTimeout(() => { undoToast?.remove(); undoToast = null; }, 6000);
    }

    floatBar.addEventListener('mousedown', e => e.preventDefault());
    floatBar.addEventListener('click', event => {
      const btn = event.target.closest('button[data-op]');
      if (!btn || !activeBlock) return;
      const op = btn.dataset.op;
      if (op === 'rewrite') {
        openRewriteCard(activeBlock);
        return;
      }
      document.execCommand(op);
      hideFloatBar();
    });

    editor.addEventListener('mouseup', () => {
      if (currentView !== 'full') return;
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      const node = range.commonAncestorContainer;
      const el = node.nodeType === 1 ? node : node.parentElement;
      const block = el?.closest('#editor > p');
      if (!block) { hideFloatBar(); return; }
      if (!range.collapsed && range.toString().trim()) {
        showFloatBarFor(block, range.getBoundingClientRect());
      } else {
        showFloatBarFor(block, block.getBoundingClientRect());
      }
    });

    reader.addEventListener('scroll', () => { if (!floatBar.hidden) hideFloatBar(); }, { passive: true });
    document.addEventListener('pointerdown', event => {
      if (!event.target.closest('#editor, .rw-float-bar, .rw-rewrite-card')) hideFloatBar();
    });

    return {
      activeContent: () => (currentView === 'full' ? editor : currentView === 'brief' ? perspectiveHost : formatHost),
      syncTocButton(tocOpen) {
        const btn = document.getElementById('rw-open-toc');
        if (btn) btn.hidden = tocOpen;
      }
    };
  }

  window.ReportWorkbench = { init };
})();
