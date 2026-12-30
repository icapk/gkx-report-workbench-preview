// 报告正文选区工具。面板始终放在可编辑区域之外，不进入草稿、审查文本或导出文件。
(() => {
  'use strict';
  const styles = ['一键润色','正式汇报风格','咨询报告风格','领导讲话风格','简洁摘要风格'];
  const actions = ['润色','扩写','缩写'];
  const shorten = t => t.replace(/需要说明的是[，,]|总体来看[，,]|从总体上看[，,]|值得注意的是[，,]/g,'')
    .replace(/应当|应该/g,'应').replace(/可以/g,'可').replace(/进行核对/g,'核对').replace(/是否能够/g,'能否')
    .replace(/适合先做/g,'宜先').replace(/是否扩大生产/g,'能否扩产').replace(/还要看连续多批的/g,'取决于连续多批的')
    .replace(/应共同确认/g,'须共同确认').replace(/拟进入重点清单的企业/g,'拟入选企业')
    .replace(/一条可复查的入选依据/g,'可核查的入选依据').replace(/首先要分清|先要分清/g,'先分清')
    .replace(/若既有验证未覆盖/g,'若验证未覆盖').replace(/再决定是否交付试用/g,'再决定是否试用')
    .replace(/进行(分析|判断|评价|评估|检查|测试|验证|比较)/g,'$1').replace(/在此基础上，/g,'');
  const polish = t => t.replace(/先检查/g,'先核查').replace(/要验证的是/g,'应重点验证')
    .replace(/适合先做/g,'可先开展').replace(/还要看/g,'还需考察').replace(/单位成本与可靠性/g,'单位成本和可靠性')
    .replace(/应共同确认/g,'应共同明确').replace(/先补做验证/g,'应先补充验证')
    .replace(/拟进入重点清单的企业/g,'拟列入重点清单的企业').replace(/需附一条可复查的/g,'应提供一条可核查的')
    .replace(/首先要分清|先要分清/g,'需先明确').replace(/有一项不同/g,'有一项存在差异')
    .replace(/可以/g,'可').replace(/进行分析/g,'分析').replace(/暂不归类/g,'暂不分类');
  const report = t => polish(t).replace(/完成中试验证的固态电池可先开展小批试用/g,'建议对已完成中试验证的固态电池先行开展小批试用')
    .replace(/是否扩大生产，还需考察/g,'是否扩大生产，仍需综合评估')
    .replace(/应共同明确/g,'应共同核定').replace(/再决定是否交付试用/g,'再就交付试用作出决定')
    .replace(/应提供一条可核查的/g,'应逐一提交可供核查的').replace(/需先明确/g,'应首先明确');
  // 本地预览仅调整措辞，不向外部服务发送选区。未识别的要求交给用户在建议稿中编辑。
  function suggest(text, mode, instruction='') {
    const q=instruction.trim();
    if(q) {
      const explicit=/^(?:改为|改成|替换为|替换成|写成)[：:]\s*(.+)$/.exec(q);
      if(explicit)return explicit[1];
      if(/讲话|发言|口语/.test(q))mode=styles[3];
      else if(/咨询|研报/.test(q))mode=styles[2];
      else if(/摘要|总结|提炼/.test(q))mode=styles[4];
      else if(/正式|汇报|公文/.test(q))mode=styles[1];
      else if(/精简|缩写|缩短|简洁|精炼|简短/.test(q))mode='缩写';
      else if(/扩写|展开|细化|详细/.test(q))mode='扩写';
      else if(/润色|优化|通顺|流畅/.test(q))mode=styles[0];
      else return text;
    }
    const brief=shorten(text);
    const sentence=/[。！？]$/.test(text);
    switch(mode) {
      case '缩写': return brief;
      case '扩写': {
        const added=/中试|小批试用/.test(text)?'建议记录各批次的试用条件、测试结果和异常情况，以便判断是否具备进一步扩大试用的条件':
          /工况|客户|交付/.test(text)?'双方可将这些要求写入试用方案，逐项明确验收方法与责任人':
          /入选|清单/.test(text)?'可在清单中一并标明依据的来源、形成时间和核验方式，方便后续复核':
          '可结合具体案例，进一步说明判断依据、适用范围和需要核实的条件';
        return text+(sentence?'':'，')+added+(sentence?'。':'');
      }
      case styles[1]: {
        const result=report(text);
        return result!==text?result:sentence?'现将有关情况报告如下。'+text:text;
      }
      case styles[2]:
        return (sentence?'分析判断：':'')+polish(text).replace(/可先开展/g,'适宜先开展').replace(/还需考察/g,'取决于')
          .replace(/应共同明确/g,'需共同界定').replace(/可核查/g,'可追溯');
      case styles[3]:
        return (sentence?'我们要把握好这一点：':'')+text.replace(/完成中试验证的固态电池适合先做小批试用/g,'固态电池完成中试验证后，可以先小批试用')
          .replace(/是否扩大生产/g,'能不能扩大生产').replace(/应共同确认/g,'要一起确认').replace(/应当/g,'要')
          .replace(/拟进入重点清单的企业/g,'企业要进重点清单，就').replace(/需附一条可复查的/g,'要拿出一条经得起核查的');
      case styles[4]: return brief.replace(/完成中试验证的固态电池宜先小批试用/g,'固态电池中试通过后宜先小批试用')
        .replace(/试用前，企业与客户须共同确认/g,'试用前，双方须确认').replace(/拟入选企业需附/g,'入选须附')
        .replace(/。(?=.+。)/g,'；');
      default: return polish(text);
    }
  }

  const drawings={
    polish:'<path d="M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4M12 21h9"/>',
    expand:'<path d="M10 5h11M10 12h11M10 19h11M2 8l3-3 3 3M5 5v14m-3-3 3 3 3-3"/>',
    shrink:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
    wand:'<path d="m4 20 12-12 3 3L7 23M13 11l3 3M6 3v5M3.5 5.5h5M17 1v4m-2-2h4m1 4h3m-1.5-1.5v3"/>',
    file:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 11h8M8 15h8M8 19h5"/>',
    case:'<rect x="2.5" y="7" width="19" height="14" rx="2"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 12c6 2 12 2 18 0M12 12v3"/>',
    mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/>',
    lines:'<path d="M3 4h18M3 9h13M3 14h18M3 19h10"/>',
    right:'<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>',
    copy:'<path d="M5 3h12v15H5zM8 7h6M8 10h6M8 13h4M20 6v15H8"/>',
    send:'<path fill="currentColor" stroke="none" d="M2 10.3 21.4 2a.5.5 0 0 1 .7.7L14 22l-3.6-7.5 7.7-8.3-9.4 7z"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    down:'<path d="m6 9 6 6 6-6" stroke-width="2"/>',
    size:'<path d="M5 7V4h14v3M12 4v16m-3 0h6" stroke-width="2.1"/>',
    bold:'<path d="M7.2 4v16h6.4a4.2 4.2 0 0 0 0-8.4H7.2h5.4a3.8 3.8 0 0 0 0-7.6z" stroke-width="2.65"/>',
    italic:'<path d="M11 4h7M6 20h7M14.5 4 9.5 20" stroke-width="2"/>',
    underline:'<path d="M6.5 4v7.5a5.5 5.5 0 0 0 11 0V4M5 21h14" stroke-width="2"/>',
    strikeThrough:'<path d="M17 7c-.5-4-10-4-10 0 0 2 1.6 2.8 3.5 3.3M17 14.5c2.5 6.6-9 7.3-10 2M3 12h18" stroke-width="2"/>'
  };
  const icon=name=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+drawings[name]+'</svg>';
  const stars='<svg class="rw-stars" viewBox="0 0 28 28" aria-hidden="true"><path fill="currentColor" d="M11 0c1.9 7.8 2.8 9 9.4 11C13.8 13 12.9 14.2 11 22 9 14.2 8.2 13 1.6 11 8.2 9 9 7.8 11 0Z"/><path fill="currentColor" d="M21 12c1.2 5.2 1.8 6.2 6.2 7.4-4.4 1.3-5 2.2-6.2 7.5-1.2-5.3-1.8-6.2-6.2-7.5 4.4-1.2 5-2.2 6.2-7.4ZM6 20l1.1 3L10 24l-2.9 1L6 28l-1-3-3-1 3-1Z"/></svg>';
  const formats={bold:'加粗',italic:'斜体',underline:'下划线',strikeThrough:'删除线'};
  const tool=(op,title,attrs='')=>'<button type="button" data-op="'+op+'" aria-label="'+title+'" data-tip="'+title+'" '+attrs+'>'+icon(op)+'</button>';
  const choice=(label,symbol,attr='',more='')=>'<button type="button" class="rw-menu-item" role="menuitem" data-choice="'+label+'" '+attr+'>'+icon(symbol)+'<span>'+label+'</span>'+more+'</button>';
  const sep='<span class="rw-float-sep" aria-hidden="true"></span>';
  const toolbar='<div class="rw-float-bar" role="toolbar" aria-label="选区操作">'+
    '<button type="button" data-op="direct" class="rw-ai-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="rw-direct">'+stars+'直接改写'+icon('down')+'</button>'+
    '<form class="rw-own">'+stars+'<textarea rows="1" aria-label="告诉 AI 怎么改" placeholder=" "></textarea>'+
      '<span class="rw-own-hint" aria-hidden="true"><i>告诉 AI 怎么改</i><i>例如：语气再正式一点，数据不要动</i></span>'+
      '<button type="submit" aria-label="让 AI 改" data-tip="让 AI 改 · Enter" disabled>'+icon('send')+'</button></form>'+
    '<div class="rw-tools">'+sep+
    tool('size','文字样式','aria-controls="rw-text-sizes" aria-expanded="false"')+
    Object.entries(formats).map(([op,title])=>tool(op,title,'aria-pressed="false"')).join('')+sep+tool('copy','复制')+'</div>'+
    '<button type="button" class="rw-review-btn" data-op="review" hidden>审查此观点</button></div>';
  const typeMenu='<div id="rw-text-sizes" class="rw-type-menu" role="group" aria-label="文字样式" hidden>'+
    '<span>字号</span>'+[14,16,18,20].map((n,i)=>'<button type="button" data-size="'+(2+i)+
      '" aria-label="'+['小号','正文','大号','特大'][i]+' '+n+' px">'+n+'</button>').join('')+
    sep+'<button type="button" data-op="removeFormat">清除格式</button></div>';
  // 两种用法一眼不一样：直接改写是按钮，点开是菜单，点哪个就改；告诉 AI 怎么改是输入框，写好发送再改
  const direct='<div id="rw-direct" class="rw-menu rw-direct" role="menu" aria-label="直接改写" hidden><div class="rw-sub">'+
      choice(actions[0],'polish','aria-haspopup="menu" aria-expanded="false"',icon('right'))+
      '<div class="rw-menu rw-submenu rw-styles" role="menu" aria-label="润色风格" hidden>'+
        styles.map((a,i)=>choice(a,['wand','file','case','mic','lines'][i])).join('')+'</div></div>'+
    choice(actions[1],'expand')+choice(actions[2],'shrink')+'</div>';
  const rewrite='<section class="rw-rewrite-card" role="dialog" aria-label="AI 改写" tabindex="-1" hidden>'+
    '<div class="rw-proposal"><div class="rw-proposal-title">'+tool('left','返回')+
      '<strong></strong><small>本地示例</small>'+tool('close','关闭改写')+'</div>'+
      '<div class="rw-proposal-content report-scrollbar"><div class="rw-rewrite-diff" aria-live="polite"></div>'+
      '<textarea hidden aria-label="编辑建议稿"></textarea></div>'+
      '<div class="rw-proposal-bottom"><small role="status"></small><button type="button" data-op="edit">编辑建议</button>'+
      '<button type="button" data-op="apply">采纳并替换</button></div></div></section>';

  function init({editor,reader,highlights,canEdit,multiLevel,closeSubs}) {
    const root=document.createElement('div');
    root.className='rw-selection-tools';
    root.innerHTML='<div class="rw-edit-bar">'+toolbar+typeMenu+'</div>'+direct+rewrite;
    root.hidden=true;
    document.body.append(root);
    const get=sel=>root.querySelector(sel);
    const bar=get('.rw-edit-bar'), sizes=get('.rw-type-menu'), sizeBtn=get('[data-op="size"]');
    const card=get('.rw-rewrite-card'), menu=get('.rw-direct'), polishBtn=get('[data-choice="润色"]');
    const own=get('.rw-own'), input=get('.rw-own textarea'), send=get('[type="submit"]');
    const directBtn=get('[data-op="direct"]'), tools=get('.rw-tools');
    const reviewBtn=get('[data-op="review"]');
    let point=null;
    const calm=matchMedia('(prefers-reduced-motion: reduce)'), still=()=>calm.matches||document.hidden;
    const proposal=get('.rw-proposal'), diff=get('.rw-rewrite-diff'), area=get('.rw-proposal textarea');
    const apply=get('[data-op="apply"]'), edit=get('[data-op="edit"]'), count=get('.rw-proposal-bottom small');
    const notify=(msg,tone='info')=>window.reportActions.notify(msg,tone);
    let range, source, target, formatting=false, frame, side, edge=0, from='direct';
    let writing=0;                         // AI 在写的那一小会儿
    let step='bar';                        // bar 只有工具条；direct 直接改写的菜单；own 正在写要求；result 看结果
    multiLevel(menu);
    const valid=()=>range&&!range.collapsed&&editor.contains(range.commonAncestorContainer)&&range.toString()===source&&canEdit();
    const focus=el=>el?.focus({preventScroll:true});
    function go(next) {
      step=root.dataset.step=next;
      clearTimeout(writing);writing=0;
      proposal.classList.remove('is-writing');
      edit.disabled=false;
      if(next==='bar'||next==='direct'){input.style.height='';input.scrollTop=0;}   // 平时只露第一行，写过的留着
      bar.hidden=next==='result';
      menu.hidden=next!=='direct';
      card.hidden=next!=='result';
      // 点出来的结果下面没有输入框；写要求的，框跟到结果下面，改一改能再发
      if(next==='result'&&from==='own'){if(own.parentElement!==card)card.append(own);}
      else if(own.parentElement===card)directBtn.after(own);
      directBtn.setAttribute('aria-expanded',String(next==='direct'));
      closeSubs();
    }
    // 换成卡片、返回、关掉时，原来那样在原地淡掉，不是一下没了
    function leave() {
      if(root.hidden||still()||root.style.visibility==='hidden')return;
      const shade=root.cloneNode(true);
      shade.classList.add('is-leaving');
      shade.inert=true;
      document.body.append(shade);
      shade.querySelector('.rw-proposal-content').scrollTop=get('.rw-proposal-content').scrollTop;
      shade.animate([{opacity:1},{opacity:0}],{duration:100,easing:'ease-out',fill:'forwards'});
      setTimeout(()=>shade.remove(),110);
    }
    function hide() {
      if(root.hidden)return;
      leave();
      root.hidden=true;
      go('bar');
      root.style.visibility='';
      window.CSS?.highlights?.delete('rw-rewrite-selection');
      range=target=side=point=null;
      bar.removeAttribute('data-point');
      reviewBtn.hidden=true;
      source='';
      input.value=area.value='';
      diff.replaceChildren();
      send.disabled=true;
      setSizeMenu(false);
    }
    // 记住工具条和格式按钮的自然宽度：写要求时一个收、一个长，总宽不变
    function measure() {
      bar.style.width='';
      root.style.removeProperty('--tools');
      position();
      if(root.hidden||bar.hidden)return;
      root.style.setProperty('--tools',tools.offsetWidth+'px');
      bar.style.width=bar.offsetWidth+'px';
    }
    function restore() {
      if(!valid()){ hide();notify('选中文字已变化，请重新选择。');return false; }
      const selection=getSelection();
      focus(editor);
      selection.removeAllRanges();
      selection.addRange(range.cloneRange());
      return true;
    }
    function setSizeMenu(open){
      sizes.hidden=!open;
      sizeBtn.setAttribute('aria-expanded',String(open));
      if(!root.hidden&&!bar.hidden)position();
    }
    function position() {
      if(root.hidden)return;
      if(!valid())return hide();
      const rect=range.getBoundingClientRect(),box=reader.getBoundingClientRect();
      if(!box.width||!box.height)return;
      if(rect.bottom<=box.top||rect.top>=box.bottom){
        if(step==='bar'||step==='direct')return hide();
        // 保留指令与未提交的修改，滚回所选文字后继续。
        root.style.visibility='hidden';
        return;
      }
      root.style.visibility='visible';
      const gap=9, gutter=10;
      const text=editor.getBoundingClientRect();
      const available=box.width-2*gutter;
      const above=rect.top-box.top-gap-gutter, below=box.bottom-rect.bottom-gap-gutter;
      const room=Math.max(above,below);
      root.style.maxWidth=available+'px';
      const extra=point&&!bar.hasAttribute('data-point')?90:0;
      root.toggleAttribute('data-tight',available<(step==='result'?380:610+extra)||room<(step==='result'?260:90));
      root.toggleAttribute('data-tiny',available<430+extra);
      root.toggleAttribute('data-wrap-review',!!extra&&available<470);
      // 给建议稿独立的滚动区域，操作和指令框保持可见。优先沿用当前一侧，避免切换风格时跳动。
      const minHeight=Math.min(236,box.height-2*gutter);
      if(step==='result'&&(!side||(side==='above'?above:below)<minHeight)){
        // 工具条在哪边，结果就在哪边；那边放不下整张卡片，再挑宽敞的一边
        root.style.setProperty('--room','999px');
        const near=bar.hasAttribute('data-above');
        side=((near?above:below)>=root.offsetHeight?near:above>=below)?'above':'below';
      }
      const space=step!=='result'?room:side==='above'?above:below;
      root.style.setProperty('--room',Math.max(minHeight,Math.floor(space))+'px');
      const w=root.offsetWidth,h=root.offsetHeight;
      const start=Math.max(box.left+gutter,Math.min(text.left,box.right-w-gutter));
      const end=Math.max(start,Math.min(text.right-w,box.right-w-gutter));
      // 结果从工具条的左边长出来，不跳到别处
      const left=Math.max(start,Math.min(end,step==='result'?rect.left+edge:rect.left+(rect.width-w)/2));
      const up=step!=='result' ? above>=h||(below<h&&above>below) : side==='above';
      const top=Math.max(box.top+gutter,Math.min(box.bottom-h-gutter,up?rect.top-h-gap:rect.bottom+gap));
      root.style.left=Math.round(left)+'px';
      root.style.top=Math.round(top)+'px';
      bar.toggleAttribute('data-above',up);
      // 菜单挂在工具条外侧，工具条自己不动；外侧放不下再换到另一边
      if(step!=='direct')return;
      const b=bar.getBoundingClientRect(), need=menu.offsetHeight+gap, over=b.top-box.top, under=box.bottom-b.bottom;
      menu.toggleAttribute('data-up',up ? over>=need||over>under : under<need&&over>under);
    }
    function updateTools(){
      for(const cmd of Object.keys(formats)){
        const state=document.queryCommandIndeterm(cmd)?'mixed':String(document.queryCommandState(cmd));
        get('[data-op="'+cmd+'"]').setAttribute('aria-pressed',state);
      }
      const el=range.startContainer.nodeType===1?range.startContainer:range.startContainer.parentElement;
      const pixels=Math.round(parseFloat(getComputedStyle(el).fontSize));
      for(const item of sizes.querySelectorAll('[data-size]')){
        item.setAttribute('aria-pressed',String(pixels===Number(item.dataset.size)*2+10));
      }
    }
    // 点击只显示审查入口，划选仍保留原来的改写与排版工具。
    editor.addEventListener('report-point-offer',({detail})=>{
      if(!canEdit())return;
      hide();
      point=detail;range=detail.range.cloneRange();source=range.toString();
      bar.setAttribute('data-point','');
      root.hidden=reviewBtn.hidden=false;
      go('bar');measure();
    });
    function offer(){
      const selection=getSelection();
      if(!canEdit()||!selection.rangeCount||selection.isCollapsed||!selection.toString().trim())return hide();
      const selected=selection.getRangeAt(0);
      if(!editor.contains(selected.commonAncestorContainer))return hide();
      if(![...editor.querySelectorAll(':scope > p')].some(p=>selected.intersectsNode(p)))return hide();
      hide();
      range=selected.cloneRange();source=range.toString();
      point=highlights.pointIn(range);
      reviewBtn.hidden=!point;
      root.hidden=false;
      go('bar');
      updateTools();measure();
    }
    function format(command,value) {
      if(!restore())return;
      if([...editor.querySelectorAll('[data-source],a,button,[contenteditable="false"]')].some(el=>range.intersectsNode(el))){
        notify('请避开引用和链接后设置文字格式。');return;
      }
      formatting=true;
      try {
        const done=document.execCommand(command,false,value);
        if(!done)notify('当前选区无法修改格式。');
      } finally { formatting=false; }
      const selected=getSelection();
      if(!selected.rangeCount||selected.isCollapsed||!editor.contains(selected.anchorNode))return hide();
      range=selected.getRangeAt(0).cloneRange();
      source=range.toString();
      updateTools();setSizeMenu(false);
    }
    async function copy(){
      if(!restore())return;
      // 原生复制会同时写入纯文本和格式，浏览器不支持时再尝试纯文本。
      try {
        if(!document.execCommand('copy'))await navigator.clipboard.writeText(getSelection().toString());
        hide();notify('已复制选中文字','success');
      } catch {notify('请使用键盘快捷键复制选中文字。');}
    }
    function fit(){                        // 写多了自己长高，最多四行
      input.style.height='auto';
      input.style.height=Math.min(input.scrollHeight,88)+'px';
    }
    // 点开直接改写的菜单（再点一下收起），或者点进框里开始写
    function start(op,byKey){
      if(!valid())return hide();
      if(step===op){ if(op==='direct'){go('bar');position();} return; }
      target=window.CounterReport.rewriteTarget(range);
      if(!target)return op==='own'?restore():undefined;
      setSizeMenu(false);
      if(window.CSS?.highlights&&window.Highlight)CSS.highlights.set('rw-rewrite-selection',new Highlight(range.cloneRange()));
      if(op==='direct'&&root.contains(document.activeElement)&&!byKey)restore();   // 从框里换过来，光标还给正文
      go(op);
      if(op==='own'){send.disabled=!input.value.trim();fit();}
      else if(byKey)focus(polishBtn);
      position();
    }
    function back(){                       // 从结果退回到刚才那种用法
      leave();go(from);position();
      if(from==='own'){fit();focus(input);}else focus(polishBtn);
    }
    const lines=()=>area.value.split('\n').map(s=>s.trim());
    function updatePreview(){
      const after=lines(), before=target.parts.map(p=>p.original), value=after.join('\n');
      const empty=after.some(t=>!t), mismatch=after.length!==before.length;
      const equal=before.join('\n')===value;
      apply.disabled=empty||mismatch||equal;
      count.textContent=mismatch?'请保留原有的 '+before.length+' 段文字':empty?'请输入改写内容':equal?'与原文相同，可手动编辑':
        before.join('').length+' 字 → '+after.join('').length+' 字';
      if(!diff.hidden)diff.innerHTML=before.map((text,i)=>window.ReviewDiff.html(text,after[i]||'')).join('');
    }
    function preview(mode, q=''){
      if(!target||!valid())return hide();
      const original=target.parts.map(p=>p.original);
      const values=original.map(t=>suggest(t,mode,q));
      if(original.length>1 && /^(?:改为|改成|替换为|替换成|写成)[：:]/.test(q)){
        notify('直接替换时请每次选择一段正文。');return;
      }
      if(step!=='result')edge=root.getBoundingClientRect().left-range.getBoundingClientRect().left;
      from=q?'own':'direct';
      if(step!=='result')leave();
      go('result');
      if(q)fit();
      proposal.querySelector('strong').textContent=q?'按要求改写':mode;
      area.value=values.join('\n');
      const same=values.every((t,i)=>t===original[i]);
      area.hidden=!same;diff.hidden=same;
      edit.textContent=same?'查看对比':'编辑建议';
      updatePreview();
      proposal.querySelector('.rw-proposal-content').scrollTop=0;
      position();
      if(same||still())focus(same?area:apply);
      else write();
    }
    // AI 在写：先有「原来」，「改成」那几行一道亮光扫过，写好了字淡进来，改过的地方再亮起来。
    // 大小从一开始就定好，卡片不跳。正式接上模型以后，亮光一直扫到写完为止
    function write(){
      for(const p of diff.querySelectorAll('.is-after p')){
        const line=document.createElement('span');
        line.className='rw-writing';
        line.append(...p.childNodes);p.append(line);
      }
      proposal.classList.add('is-writing');
      const done=count.textContent;
      count.textContent='AI 正在改';
      apply.disabled=edit.disabled=true;
      focus(card);
      writing=setTimeout(()=>{
        writing=0;
        proposal.classList.remove('is-writing');
        count.textContent=done;
        window.ReviewMotion?.appear(count,200);
        apply.disabled=edit.disabled=false;
        if(document.activeElement===card)focus(apply);
      },620);
    }
    function commit(){
      if(apply.disabled||!target)return;
      const result=window.CounterReport.commitRewrite({...target,values:lines()});
      if(!result.ok){notify(result.message,'warning');return;}
      hide();
    }
    own.addEventListener('submit',e=>{
      e.preventDefault();
      const q=input.value.trim().replace(/\s*\n\s*/g,' ');
      if(q)preview('',q);
    });
    input.addEventListener('focus',()=>{if(step!=='own'&&step!=='result')start('own')});
    own.addEventListener('mousedown',e=>{if(!e.target.closest('textarea,button')){e.preventDefault();focus(input);}});   // 点到星星、边上也算点进框里
    input.addEventListener('input',()=>{send.disabled=!input.value.trim();fit();position()});
    // 回车发送，Shift + 回车换行；拼音没选完的回车不算
    input.addEventListener('keydown',e=>{
      if(e.key!=='Enter'||e.shiftKey||e.isComposing||e.keyCode===229)return;
      e.preventDefault();own.requestSubmit();
    });
    area.addEventListener('input',updatePreview);
    root.addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b||b.disabled)return;
      if(b===polishBtn)return;             // 有下一级，开合归多级菜单管
      if(b.dataset.choice)return preview(b.dataset.choice);
      const op=b.dataset.op;
      if(op==='review'){
        const selected=point;
        hide();
        if(selected)highlights.reviewPoint(selected);
        return;
      }
      if(op==='direct')return start(op,e.detail===0);
      if(bar.contains(b)&&step!=='bar')go('bar');
      if(b.dataset.size)return format('fontSize',b.dataset.size);
      if(op==='size')return setSizeMenu(sizes.hidden);
      if(op==='copy')return copy();
      if(op==='left')return back();
      if(op==='close')return hide();
      if(op==='apply')return commit();
      if(op==='edit'){
        area.hidden=!area.hidden;diff.hidden=!area.hidden;
        edit.textContent=area.hidden?'编辑建议':'查看对比';
        updatePreview();position();if(!area.hidden)focus(area);
      }
      if(op==='removeFormat'||Object.hasOwn(formats,op))format(op);
    });
    root.addEventListener('keydown',e=>{
      if(e.isComposing||e.defaultPrevented)return;
      const b=e.target.closest('button');
      const group=b?.closest('.rw-type-menu,.rw-float-bar');
      if(b===directBtn&&e.key==='ArrowDown'){e.preventDefault();if(step==='direct')focus(polishBtn);else start('direct',true);return;}
      const controls=group?[...group.querySelectorAll('button:enabled,textarea')].filter(el=>el.offsetWidth):[];
      let next;
      if(b===sizeBtn&&['ArrowDown','ArrowUp'].includes(e.key)){
        setSizeMenu(true);
        next=sizes.querySelector('[aria-pressed="true"]')||sizes.querySelector('button');
      }
      else if(group===sizes&&['ArrowDown','ArrowUp'].includes(e.key))next=sizeBtn;
      else if(group){
        const keys=['ArrowLeft','ArrowRight'];
        if(keys.includes(e.key))next=controls[(controls.indexOf(b)+(e.key===keys[0]?-1:1)+controls.length)%controls.length];
      }
      if(next){e.preventDefault();focus(next);}
    });
    document.addEventListener('keydown',e=>{
      if(root.hidden||e.defaultPrevented||e.isComposing)return;
      if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();
        if(!sizes.hidden){setSizeMenu(false);focus(sizeBtn);}
        else if(step==='result')back();
        else if(step!=='bar'){
          const btn=menu.contains(document.activeElement)&&directBtn;
          go('bar');position();
          if(btn)focus(btn);else restore();
        }
        else {if(!bar.hasAttribute('data-point'))restore();hide();}
      } else if(e.key==='Tab'&&!e.shiftKey&&e.target===editor&&!bar.hidden){
        e.preventDefault();focus(bar.hasAttribute('data-point')?reviewBtn:directBtn);
      }
    },true);
    document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))hide()},true);
    document.addEventListener('focusin',e=>{
      if(e.target!==document.body&&!root.contains(e.target)&&!editor.contains(e.target))hide();
    });
    document.addEventListener('selectionchange',()=>{
      if(!root.hidden&&!formatting&&!bar.hidden&&!root.contains(document.activeElement)){
        const selection=getSelection();
        if(bar.hasAttribute('data-point')&&selection.isCollapsed&&selection.anchorNode&&range.isPointInRange(selection.anchorNode,selection.anchorOffset))return;
        if(selection.isCollapsed||!editor.contains(selection.anchorNode))hide();
      }
    });
    editor.addEventListener('mouseup',e=>{if(e.button===0&&!e.target.closest('a,button,[data-source]'))offer()});
    editor.addEventListener('pointerup',e=>{if(e.pointerType==='touch')requestAnimationFrame(offer)});
    editor.addEventListener('input',()=>{if(!formatting)hide()});
    editor.addEventListener('keyup',e=>{
      if(e.isComposing||e.key==='Escape'||getSelection().isCollapsed||!(e.shiftKey||e.key==='Shift'||e.ctrlKey||e.metaKey))return;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{if(document.activeElement===editor)offer()});
    });
    const track=()=>{if(!root.hidden){cancelAnimationFrame(frame);frame=requestAnimationFrame(position)}};
    reader.addEventListener('scroll',track,{passive:true});
    new ResizeObserver(()=>{if(!root.hidden&&step==='bar')measure();else track()}).observe(reader);
    window.addEventListener('report-view-change',hide);
    return {hide};
  }
  window.ReportEditing={init};
})();
