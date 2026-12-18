(() => {
  'use strict';
  const libraryBase = new URL('vendor/', document.currentScript?.src || location.href);
  const libraries = new Map();
  let editor, title, sources, changed, storagePrefix, original, dialog, body, footer, menu, selectionBar, selectedRange;
  let lastInvoker, messageBox, messageTimer, sessionId, revision, created;
  const node = (tag, cls, value) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value != null) el.textContent = value;
    return el;
  };
  function button(label, handler, cls = 'ra-button') {
    const el = node('button', cls, label);
    el.type = 'button'; el.addEventListener('click', handler);
    return el;
  }
  function loadLibrary(file, name) {
    if (window[name]) return Promise.resolve(window[name]);
    if (!libraries.has(file)) {
      libraries.set(file, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = new URL(file, libraryBase).href;
        script.onload = () => resolve(window[name]);
        script.onerror = () => { libraries.delete(file); reject(Error('本地组件未加载，请重新打开预览。')); };
        document.head.append(script);
      }));
    }
    return libraries.get(file);
  }
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback; }
    catch { return fallback; }
  }
  function write(key, value) {
    localStorage.setItem(storagePrefix + key, JSON.stringify(value));
  }
  function notify(msg) {
    messageBox ||= node('div', 'ra-toast');
    messageBox.setAttribute('role','status'); messageBox.textContent = msg;
    (dialog?.open ? dialog : document.body).append(messageBox);
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => messageBox.remove(), 2800);
  }
  function removeMenu() { menu?.remove(); menu = null; }
  function dismiss() {
    if (dialog?.open) dialog.close();
    dialog?.remove(); dialog = null;
    if (lastInvoker?.isConnected) lastInvoker.focus({preventScroll:true});
  }
  function modal(name, {wide = false, onCancel = dismiss} = {}) {
    removeMenu(); hideSelection(); dialog?.remove();
    dialog = node('dialog', 'ra-dialog' + (wide ? ' ra-wide' : ''));
    dialog.setAttribute('aria-label', name);
    const header = node('header', 'ra-head');
    const close = button('×', onCancel, 'ra-close'); close.setAttribute('aria-label','关闭');
    header.append(node('h2', '', name), close);
    body = node('div', 'ra-body'); footer = node('footer', 'ra-foot');
    dialog.append(header, body, footer); document.body.append(dialog); dialog.showModal();
    dialog.addEventListener('cancel', e => { e.preventDefault(); onCancel(); });
    dialog.addEventListener('click', e => { if (e.target === dialog) {
      const r=dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onCancel();
    } });
    return dialog;
  }
  function keepReportFormatting(element) {
    const {fontFamily, fontSize, lineHeight, textAlign} = element.style;
    element.removeAttribute('style');
    if (!element.matches('h1,h2,h3,p,td,th')) return;
    const families = (fontFamily || '').split(',').map(name => name.trim().replace(/^["']|["']$/g, ''));
    if (families.length && families.every(name => /^[A-Za-z\u3400-\u9fff][A-Za-z0-9 \u3400-\u9fff-]{0,48}$/.test(name))) {
      element.style.fontFamily = fontFamily;
    }
    const size = /^(\d+(?:\.\d+)?)(pt|px)$/.exec(fontSize);
    const pixels = size ? Number(size[1]) * (size[2] === 'pt' ? 4/3 : 1) : 0;
    if (pixels >= 1 && pixels <= 200) element.style.fontSize = fontSize;
    if (/^\d+(?:\.\d+)?$/.test(lineHeight) && Number(lineHeight) >= 0.1 && Number(lineHeight) <= 10) element.style.lineHeight = lineHeight;
    if (['left','center','right','justify'].includes(textAlign)) element.style.textAlign = textAlign;
  }
  function sanitiseHTML(html) {
    const temp = document.createElement('template'); temp.innerHTML = html;
    const allowed=new Set('h1 h2 h3 h4 h5 h6 p br hr div span small strong b em i u s sub sup ul ol li blockquote table caption colgroup col thead tbody tfoot tr th td figure figcaption img a button pre code dl dt dd'.split(' '));
    temp.content.querySelectorAll('script,style,iframe,object,embed,link,form,svg,math,template').forEach(el=>el.remove());
    for (const el of [...temp.content.querySelectorAll('*')]) {
      if(!allowed.has(el.localName)){el.replaceWith(...el.childNodes);continue;}
      for (const attr of [...el.attributes]) {
        const {name,value}=attr;
        if (name === 'style') { keepReportFormatting(el); continue; }
        if(['alt','title','rowspan','colspan','data-source','aria-label','start'].includes(name)) continue;
        if (name==='src' && el.localName==='img') {
          try { const url=new URL(value,document.baseURI);
            if ((url.origin===location.origin && ['http:','https:'].includes(url.protocol)) || /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(value)) continue;
          } catch {}
        }
        if (name==='href' && el.localName==='a') {
          try { const url=new URL(value,document.baseURI); if(['https:','http:'].includes(url.protocol))continue; } catch {}
        }
        el.removeAttribute(name);
      }
      if(el.localName==='img'&&!el.hasAttribute('src')){el.replaceWith(document.createTextNode(el.alt||''));continue;}
      if(el.localName==='button'){el.type='button';el.contentEditable='false';}
    }
    return temp.innerHTML;
  }
  function preview(html) {
    const box = node('article','ra-preview'); box.innerHTML = sanitiseHTML(html);
    box.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
    return box;
  }
  function timeLabel(value) { const date=new Date(value); return value && !isNaN(date) ? date.toLocaleString('zh-CN',{hour12:false}) : '未记录'; }
  function versions() { return read('versions', [{name:'原始版本', date:created, html:original}]); }
  function saveVersion() {
    const history = versions(); const name = 'V' + history.length;
    history.push({name,date:new Date().toISOString(),html:editor.innerHTML});
    write('versions',history); write('currentVersion',name); notify('已创建版本 ' + name);
  }
  function listVersions() {
    modal('版本管理');
    body.append(node('p','ra-hint','查看本轮报告的历史保存记录，支持预览或恢复到指定版本。'),node('h3','ra-section-label','版本记录'));
    const current = read('currentVersion','原始版本');
    for (const record of versions().reverse()) {
      const row = node('div','ra-version-row'), info = node('div');
      const heading = node('div','ra-ver-title');
      heading.append(node('b','',record.name),node('span',record.name === current ? 'ra-current' : 'ra-past',record.name === current ? '当前' : '历史'));
      info.append(heading,node('small','','更新时间 ' + timeLabel(record.date)));
      const actions = node('div','ra-row-actions'); actions.append(button('预览',() => {
        modal('版本预览 · ' + record.name,{wide:true}); body.append(preview(record.html)); footer.append(button('返回版本管理',listVersions));
      },'ra-link'));
      actions.append(button('恢复',()=> {
        modal('恢复版本'); body.append(node('p','','将当前报告正文恢复为「' + record.name + '」的内容。'));
        footer.append(button('取消',listVersions),button('确认恢复',() => {
          try {
            const restored = sanitiseHTML(record.html);
            write('currentVersion',record.name); editor.innerHTML = restored;
            editor.dispatchEvent(new Event('input',{bubbles:true})); dismiss(); notify('已恢复至' + record.name);
          } catch { notify('恢复失败，请检查浏览器存储空间后重试。'); }
        },'ra-primary'));
      },'ra-link'));
      row.append(info, actions); body.append(row);
    }
  }
  function sourceName(id) {
    const value = sources?.[id-1];
    return (typeof value === 'string' ? value : value?.title || value?.name) || '系统素材 ' + id;
  }
  function showSource(anchor) {
    const key=String(anchor?.dataset.source || '');
    const entry=sources.find(source=>typeof source==='object'&&String(source.id)===key) || sources[Number(key)-1];
    modal('数据来源');
    if(!entry){body.append(node('p','ra-hint','此引用未附来源记录。'));return;}
    const label=typeof entry==='string'?entry:entry.title||entry.name;
    body.append(node('h3','ra-source-title',label || '引用材料'));
    if(typeof entry==='object') {
      for(const value of [entry.location,entry.excerpt||entry.text||entry.summary]) {
        if(typeof value==='string' && value.trim())body.append(node('p','',value));
      }
    }
    footer.append(button('关闭',dismiss));
  }
  function savedCopies(catalog) {
    return catalog.flatMap(lib=>lib.files.filter(f=>f.reportSessionId===sessionId).map(file=>({lib:lib.name,file})))
      .sort((a,b)=>b.file.added-a.file.added);
  }
  function wordCopyHTML(name) {
    const snapshot=preview(editor.innerHTML);
    const heading=snapshot.querySelector('h1');
    if (heading) heading.textContent=name;
    return snapshot.innerHTML;
  }
  async function knowledge(draft={name:title.slice(0,80),query:'',selected:''}) {
    const host=modal('保存至知识库'); dialog.classList.add('ra-kb-dialog');
    body.append(node('p','ra-hint','正在读取知识库…'));
    const kb=await import('../assets/knowledge-library.js?v=t1ui20261218');
    const catalog=await kb.listCollections();
    if(!host.isConnected) return;
    body.replaceChildren();
    const label=node('label','ra-label ra-required','报告名称'); label.htmlFor='ra-kb-report';
    const nameWrap=node('div','ra-kb-name'), name=node('input','ra-field'), count=node('small','ra-kb-counter');
    name.id='ra-kb-report'; name.required=true; name.maxLength=80; name.value=draft.name;
    nameWrap.append(name,count);
    const group=node('fieldset','ra-kb-group'), legend=node('legend','ra-label ra-required','目标知识库');
    const tools=node('div','ra-kb-tools'), query=node('input','ra-field');
    query.type='search';query.placeholder='搜索知识库名称';query.setAttribute('aria-label','搜索知识库名称');query.value=draft.query;
    tools.append(query,button('新建知识库',()=>newLibrary(draft)));
    const list=node('div','ra-kb-options');
    group.append(legend,tools,list);
    const hint=node('p','ra-hint ra-kb-copy-hint'); body.append(label,nameWrap,group,hint);
    let busy=false;
    const records=savedCopies(catalog);
    const confirm=button('确认保存',async()=>{
      if(busy || confirm.disabled) return;
      const copyName=draft.name.trim(), libraryId=draft.selected, host=dialog;
      busy=true; confirm.disabled=true; confirm.textContent='保存中…';
      try {
        const html=wordCopyHTML(copyName);
        const file=await wordBlob(html,copyName);
        const target=(await kb.listCollections()).find(lib=>lib.id===libraryId);
        if(!target) throw Error('目标知识库已变更，请重新选择。');
        const fileName=copyName+'.docx';
        const error=kb.checkBatch(target.files.length,[{name:fileName,size:file.size}]);
        if(error) throw Error(error);
        if(!host.isConnected) return;
        const snapshot=preview(html), text=snapshot.textContent || '';
        const entry={id:crypto.randomUUID(),name:fileName,blob:file,size:file.size,source:'我的创作任务',text,status:'已解析',
          added:Date.now(),reportSessionId:sessionId,reportRevision:revision,reportTitle:copyName,reportHTML:html};
        await kb.persist({...target,files:[...target.files,entry]});
        if(host.isConnected){await knowledgeList();notify('已保存至'+target.name);}
      } catch(e) {
        if(host.isConnected) notify(e?.message || '副本保存失败，请检查本地空间后重试。');
      } finally { busy=false; confirm.textContent='确认保存'; updateForm(); }
    },'ra-primary');
    function updateForm() {
      count.textContent=name.value.length+' / 80';
      hint.textContent='保存后将以「'+(draft.name.trim()||'报告名称')+'.docx」生成当前报告的 Word 独立副本。';
      confirm.disabled=busy || !draft.name.trim() || !draft.selected;
    }
    function renderOptions() {
      list.replaceChildren();
      const matches=catalog.filter(lib=>lib.name.toLocaleLowerCase().includes(draft.query.trim().toLocaleLowerCase()));
      if(!matches.length) list.append(node('div','ra-kb-empty',catalog.length?'未找到匹配的知识库':'暂无知识库，可先新建知识库。'));
      for(const lib of matches) {
        const copies=lib.files;
        const updated=copies.reduce((date,copy)=>Math.max(date,copy.added||0),lib.created);
        const row=node('label','ra-kb-option'),radio=node('input'); radio.type='radio';radio.name='ra-kb-library';radio.value=lib.id;
        radio.checked=draft.selected===lib.id;
        const info=node('span','ra-kb-info');info.append(node('strong','',lib.name));
        if (lib.summary) info.append(node('span','ra-kb-note',lib.summary));
        info.append(node('small','','本地文档 '+copies.length+' 份 · 更新于 '+timeLabel(updated)));
        radio.addEventListener('change',()=>{draft.selected=lib.id;updateForm();});
        row.append(radio,info); list.append(row);
      }
    }
    name.addEventListener('input',()=>{draft.name=name.value;updateForm();});
    query.addEventListener('input',()=>{
      draft.query=query.value;
      if(!catalog.find(lib=>lib.id===draft.selected)?.name.toLocaleLowerCase().includes(draft.query.trim().toLocaleLowerCase())) draft.selected='';
      renderOptions();updateForm();
    });
    renderOptions();updateForm();
    if(records.length) body.append(button('查看已保存的报告（'+records.length+'）',knowledgeList,'ra-link'));
    footer.append(button('取消',dismiss),confirm);
  }
  function newLibrary(draft) {
    const back=()=>knowledge(draft);
    modal('新建知识库',{onCancel:back});
    const nameLabel=node('label','ra-label ra-required','知识库名称'), name=node('input','ra-field');
    name.id='ra-library-name';name.maxLength=120;nameLabel.htmlFor=name.id;name.required=true;name.placeholder='请输入知识库名称';
    const noteLabel=node('label','ra-label','内容简述'), note=node('textarea','ra-field');
    note.id='ra-library-note';noteLabel.htmlFor=note.id;note.placeholder='请输入内容简述';
    const error=node('p','ra-kb-error');error.setAttribute('role','alert');
    let creating=false;
    const create=button('创建知识库',async()=>{
      const value=name.value.trim(); if(!value || creating) return;
      creating=true; create.disabled=true;
      try {
        const kb=await import('../assets/knowledge-library.js?v=t1ui20261218');
        const catalog=await kb.listCollections();
        if(catalog.some(lib=>lib.name.toLocaleLowerCase()===value.toLocaleLowerCase())) { error.textContent='该知识库名称已存在';name.focus();return; }
        const id=crypto.randomUUID();await kb.persist({id,version:0,created:Date.now(),name:value,summary:note.value.trim(),files:[]});
        draft.query=''; draft.selected=id; await knowledge(draft);notify('已创建知识库');
      } catch {error.textContent='知识库未能保存，请检查本地存储空间后重试。';}
      finally {creating=false;create.disabled=!name.value.trim();}
    },'ra-primary');
    create.disabled=true;name.addEventListener('input',()=>{create.disabled=!name.value.trim();error.textContent='';});
    body.append(nameLabel,name,noteLabel,note,error);footer.append(button('取消',back),create);name.focus();
  }
  async function knowledgeList() {
    const host=modal('已保存的报告'),kb=await import('../assets/knowledge-library.js?v=t1ui20261218');
    const records=savedCopies(await kb.listCollections());if(!host.isConnected)return;
    if(!records.length)body.append(node('p','ra-hint','此会话暂无已保存的副本。'));
    for (const {lib,file} of records) {
      const row=node('div','ra-version-row'),info=node('div');info.append(node('b','',file.reportTitle),node('small','',lib+' · '+timeLabel(file.added)));
      const group=node('div','ra-row-actions');
      group.append(button('预览',()=>{
        modal(file.reportTitle,{wide:true});body.append(preview(file.reportHTML));footer.append(button('返回',knowledgeList));
      },'ra-link'),button('下载',()=>download(file.blob,file.name),'ra-link'));
      row.append(info,group);body.append(row);
    }
  }
  function download(blob, filename) {
    const url=URL.createObjectURL(blob), a=document.createElement('a'); a.href=url; a.download=filename;
    document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),45000);
  }
  async function copyReport() {
    const text=editor.innerText;
    try { await navigator.clipboard.writeText(text); }
    catch {
      const field=node('textarea'); field.value=text; field.className='ra-clipboard'; document.body.append(field);
      field.select(); const copied=document.execCommand('copy'); field.remove(); if(!copied) throw Error('复制失败，请选中正文后复制。');
    }
    notify('已复制报告正文');
  }
  function exportRoot(html, includeReportSources = true) {
    const paper=preview(html); paper.classList.add('ra-export');
    const refs=node('div','ra-references');
    const hasSourceSection=[...paper.querySelectorAll('h1,h2,h3,h4,strong')].some(el=>el.textContent.trim()==='数据来源与参考文献');
    const names=includeReportSources ? (sources||[]).map((_,i)=>sourceName(i+1)) : [];
    if (names.length && !(hasSourceSection && names.every(name=>paper.textContent.includes(name)))) {
      const label=node('p'); label.append(node('strong','','数据来源与参考文献')); refs.append(label);
      names.forEach((name,i)=>refs.append(node('p','',(i+1)+'. '+name)));
      paper.append(refs);
    }
    document.body.append(paper); return paper;
  }
  async function imageBytes(element) {
    const image=element.tagName==='IMG'?element:element.querySelector('img');
    let canvas;
    if(image) {
      await image.decode();
      canvas=document.createElement('canvas'); canvas.width=image.naturalWidth; canvas.height=image.naturalHeight;
      canvas.getContext('2d').drawImage(image,0,0);
    } else {
      const raster = await loadLibrary('html-to-image.js','htmlToImage');
      canvas=await raster.toCanvas(element,{pixelRatio:1.3,backgroundColor:'#ffffff',skipFonts:true});
    }
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('图表转换失败。')),'image/png'));
    return {bytes:new Uint8Array(await blob.arrayBuffer()), ratio:canvas.height/canvas.width};
  }
  async function wordBlob(html, documentTitle, includeReportSources = true) {
    const D=await loadLibrary('docx.js','docx'); const paper=exportRoot(html,includeReportSources);
    try {
      function runs(element,styles = {}) {
        if(element.nodeType===Node.TEXT_NODE) return [new D.TextRun({text:element.nodeValue,...styles})];
        if(element.nodeType!==Node.ELEMENT_NODE) return [];
        if(element.tagName==='BR') return [new D.TextRun({break:1})];
        const next={...styles}; if(/^(STRONG|B)$/.test(element.tagName)) next.bold=true; if(/^(EM|I)$/.test(element.tagName)) next.italics=true;
        if(element.tagName==='U') next.underline={};
        if(element.tagName==='SUP' || element.matches('[data-source]')) {next.superScript=true;next.color='3862D8';}
        return [...element.childNodes].flatMap(c=>runs(c,next));
      }
      function formattedParagraph(el) {
        const {fontFamily, fontSize, lineHeight, textAlign} = el.style;
        const run = {};
        const font = (fontFamily || '').split(',')[0].trim().replace(/^["']|["']$/g, '');
        if (font) run.font = font;
        if (fontSize) run.size = Math.round(parseFloat(fontSize) * (fontSize.endsWith('px') ? 1.5 : 2));
        if (el.tagName === 'TH') run.bold = true;
        const paragraph = {children:runs(el, run)};
        if (/^H[1-6]$/.test(el.tagName)) paragraph.heading = D.HeadingLevel['HEADING_' + el.tagName[1]];
        if (textAlign) paragraph.alignment = textAlign === 'justify' ? D.AlignmentType.BOTH : textAlign;
        if (lineHeight) paragraph.spacing = {line:Math.round(240 * Number(lineHeight)), lineRule:D.LineRuleType.AUTO};
        return new D.Paragraph(paragraph);
      }
      async function blocks(element) {
        let children=[];
        for(const el of [...element.children]) {
          const tag=el.tagName, heading=/^H[1-6]$/.test(tag);
          if (tag==='TABLE') {
            const rows=[...el.rows].map(r=>new D.TableRow({children:[...r.cells].map(c=>new D.TableCell({children:[formattedParagraph(c)]}))}));
            if(rows.length) children.push(new D.Table({rows,width:{size:100,type:D.WidthType.PERCENTAGE}}));
          } else if (tag==='OL'||tag==='UL') {
            [...el.children].forEach((item,i)=>children.push(new D.Paragraph({children:[new D.TextRun(tag==='OL'?(i+1)+'. ':'• '),...runs(item)]})));
          } else if (el.matches('figure,svg,img,canvas,.chart') || (tag==='P'&&el.querySelector('img,svg,canvas'))) {
            const target=el.matches('figure,.chart')?el:(el.querySelector('img,svg,canvas')||el);
            const {bytes,ratio}=await imageBytes(target); const w=550;
            children.push(new D.Paragraph({children:[new D.ImageRun({type:'png',data:bytes,transformation:{width:w,height:Math.round(w*ratio)}})]}));
            const caption = el.tagName === 'FIGURE' && el.querySelector('img') && el.querySelector('figcaption');
            if (caption) children.push(new D.Paragraph({children:runs(caption),alignment:D.AlignmentType.CENTER}));
          } else if (heading || ['P','BLOCKQUOTE','LI'].includes(tag)) {
            children.push(formattedParagraph(el));
          } else if (el.children.length && el.querySelector('p,table,h1,h2,h3,figure,svg,img,ol,ul,div')) children.push(...await blocks(el));
          else if(el.textContent.trim()) children.push(new D.Paragraph({children:runs(el)}));
        }
        return children;
      }
      const doc=new D.Document({title:documentTitle,creator:'智能报告创作',styles:{default:{document:{run:{font:'Microsoft YaHei',size:22}}}},sections:[{children:await blocks(paper)}]});
      return await D.Packer.toBlob(doc);
    } finally { paper.remove(); }
  }
  async function makeWord(html = editor.innerHTML, documentTitle = title) {
    const blob=await wordBlob(html,documentTitle); download(blob,documentTitle+'.docx'); notify('已生成 Word 文档');
  }
  async function downloadQualitySnapshot(html, documentTitle) {
    try {
      const blob=await wordBlob(html,documentTitle,false);
      download(blob,documentTitle+'.docx');
      notify('已生成 Word 文档');
    } catch(error) { notify(error.message || '文件下载未完成，请重试。'); }
  }
  async function capturePages(html = editor.innerHTML) {
    const raster=await loadLibrary('html-to-image.js','htmlToImage'), paper=exportRoot(html);
    try {
      await Promise.all([...paper.querySelectorAll('img')].map(img=>img.decode?.().catch(()=>{}))); await document.fonts?.ready;
      const width=paper.clientWidth, pageHeight=Math.round(width*297/210), margin=52;
      const content=pageHeight-margin*2, height=paper.scrollHeight, scale=1.4;
      const lines=[], walker=document.createTreeWalker(paper,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const range=document.createRange(); range.selectNodeContents(walker.currentNode);
        for(const r of range.getClientRects()) if(r.height) lines.push({top:r.top-paper.getBoundingClientRect().top,bottom:r.bottom-paper.getBoundingClientRect().top});
      }
      for(const el of paper.querySelectorAll('figure,svg,img,tr')) {
        const r=el.getBoundingClientRect(), top=r.top-paper.getBoundingClientRect().top;
        if(r.height < content) lines.push({top,bottom:top+r.height});
      }
      const whole=await raster.toCanvas(paper,{width,height,pixelRatio:scale,backgroundColor:'#ffffff',skipFonts:true,
        style:{position:'static',left:'auto',top:'auto',margin:'0',opacity:'1',overflow:'visible'}});
      const ratio=whole.width/width, pages=[];
      for(let y=0; y<height-1;) {
        let cut=Math.min(y+content,height);
        if(cut < height) {
          let old;
          do {
            old=cut;
            for(const r of lines) if(r.top < cut-0.5 && r.bottom > cut && r.top > y+36) cut=Math.floor(r.top);
          } while(old!==cut);
        }
        const canvas=document.createElement('canvas'); canvas.width=whole.width; canvas.height=Math.round(pageHeight*ratio);
        const ctx=canvas.getContext('2d'); ctx.fillStyle='white'; ctx.fillRect(0,0,canvas.width,canvas.height);
        const a=Math.round(y*ratio), b=Math.round(cut*ratio);
        ctx.drawImage(whole,0,a,whole.width,b-a,0,Math.round(margin*ratio),whole.width,b-a);
        pages.push(canvas); y=cut;
      }
      return pages;
    } finally { paper.remove(); }
  }
  function pdfFromPages(pages) {
    const enc=new TextEncoder(), parts=[], offsets=[0]; let size=0;
    const add=v=>{const b=typeof v==='string'?enc.encode(v):v;parts.push(b);size+=b.length;};
    const obj=(id,fn)=>{offsets[id]=size;add(id+' 0 obj\n');fn();add('\nendobj\n');};
    add('%PDF-1.4\n');
    obj(1,()=>add('<< /Type /Catalog /Pages 2 0 R >>'));
    obj(2,()=>add('<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>'));
    pages.forEach((canvas,i)=>{
      const id=3+i*3, jpg=atob(canvas.toDataURL('image/jpeg',0.93).split(',')[1]), bytes=Uint8Array.from(jpg,c=>c.charCodeAt(0));
      obj(id,()=>add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /PageImage '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>'));
      obj(id+1,()=>{add('<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n');add(bytes);add('\nendstream');});
      const draw='q 595.28 0 0 841.89 0 0 cm /PageImage Do Q\n';
      obj(id+2,()=>add('<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream'));
    });
    const xref=size;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
    offsets.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'));
    add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});
  }
  function editorExport() {
    const label=editor.dataset.exportLabel;
    if (!label) return [editor.innerHTML,title];
    const copy=editor.cloneNode(true);
    if (!copy.querySelector('h1')) copy.prepend(node('h1','',title));
    const heading=copy.querySelector('h1');
    if (label.includes('质审未通过') && !heading.textContent.includes('质审未通过')) heading.append('（质审未通过）');
    heading.after(node('p','',label));
    return [copy.innerHTML,title+' · '+label];
  }
  async function makePDF() {
    const [html,docTitle]=editorExport();
    notify('正在生成 PDF…'); const pages=await capturePages(html); download(pdfFromPages(pages),docTitle+'.pdf'); notify('已生成 PDF 文档');
  }
  function hideSelection() { selectionBar?.remove(); selectionBar=null; }
  function showSelection() {
    hideSelection(); if(dialog?.open) return;
    const selection=getSelection();
    if(!selection?.rangeCount || selection.isCollapsed) return;
    const range=selection.getRangeAt(0);
    const owner=range.startContainer.parentElement?.closest('.fmt-slide [contenteditable],.fmt-brief')||editor;
    if(!owner.contains(range.startContainer)||!owner.contains(range.endContainer)||!selection.toString().trim())return;
    selectedRange=range.cloneRange();
    const box=range.getBoundingClientRect(); selectionBar=node('div','ra-selection'); selectionBar.setAttribute('aria-label','选中文字操作');
    selectionBar.addEventListener('mousedown',e=>e.preventDefault());
    if(owner===editor)for(const [text,command] of [['加粗','bold'],['斜体','italic'],['下划线','underline']]){
      const b=button(text,()=>{const s=getSelection();s.removeAllRanges();s.addRange(selectedRange);document.execCommand(command);hideSelection();},'ra-selection-btn');selectionBar.append(b);
    }
    selectionBar.append(button(owner===editor?'AI改写':'✦ AI 修改',()=>rewrite(selectedRange.cloneRange(),owner),'ra-selection-btn ra-rewrite-btn'));
    document.body.append(selectionBar);
    const width=selectionBar.offsetWidth; selectionBar.style.left=Math.max(8,Math.min(innerWidth-width-8,box.left))+'px';
    selectionBar.style.top=(box.top>52?box.top-43:Math.min(innerHeight-50,box.bottom+5))+'px';
  }
  function rewrite(range,owner) {
    const before=range.toString(); modal('局部改写');
    const excerpt=node('blockquote','ra-quote',before); const label=node('label','ra-label','改写指令');
    const instruction=node('textarea','ra-field');instruction.id='ra-instruction';instruction.placeholder='请输入优化文本的指令';label.htmlFor=instruction.id;
    body.append(excerpt,label,instruction);
    const note=node('p','ra-hint','本地演示可精简表述，或输入“改为：新文本”指定替换内容。');body.append(note);
    footer.append(button('取消',dismiss),button('生成改写',()=>{
      const directive=instruction.value.trim(); if(!directive){instruction.focus();notify('请输入优化文本的指令');return;}
      const explicit=directive.match(/^(?:替换[成为]|改[成为]|写成|替换为)[：:\s]*(.+)$/s);
      const shorter=before.replace(/^(?:本报告|本节)(?:以|将)?/,'').replace(/(?:数据显示[，,]?|需要说明的是[，,]?|总体来看[，,]?|从走势看[，,]?)/g,'').trim();
      let proposal=explicit?.[1] || shorter;
      if(!explicit && proposal===before) {const first=before.indexOf('。'); if(first>7 && first<before.length-1) proposal=before.slice(0,first+1);}
      modal('改写结果'); body.append(node('h3','ra-section-label','原文'),node('blockquote','ra-quote',before));
      const result=node('textarea','ra-field ra-result'); result.value=proposal;const resultLabel=node('label','ra-label','改写结果（可编辑）');result.id='ra-result';resultLabel.htmlFor=result.id;body.append(resultLabel,result);
      if(proposal===before) body.append(node('p','ra-hint','本地示例保留了原句，可在上方编辑后替换。'));
      footer.append(button('取消',dismiss),button('替换原文',()=>{
        if(!result.value.trim()){notify('改写结果不能为空');return;}
        if(!owner.contains(range.commonAncestorContainer)||range.toString()!==before){notify('选中的内容已变化，请重新选择。');return;}
        const resultText=result.value; dismiss(); const sel=getSelection(); sel.removeAllRanges();sel.addRange(range);
        owner.focus({preventScroll:true});sel.removeAllRanges();sel.addRange(range);
        if(!document.execCommand('insertText',false,resultText)){
          range.deleteContents();range.insertNode(document.createTextNode(resultText));
          owner.dispatchEvent(new Event('input',{bubbles:true}));
        } hideSelection();notify('已替换选中文本');
      },'ra-primary'));
    },'ra-primary'));
    instruction.focus();
  }
  function reportSections() {
    const root=preview(editor.innerHTML);
    const groups=[];
    let heading=title;
    for(const el of root.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,tr,blockquote,div,figcaption')){
      if(el.matches('tr')===false && (el.closest('tr') || el.querySelector('p,li,div,h1,h2,h3,h4,table')))continue;
      const text=(el.matches('tr')?[...el.children].map(c=>c.textContent).join(' · '):el.textContent).trim();
      if(!text)continue;
      if(/^H[1-6]$/.test(el.tagName)){heading=text;continue;}
      if(groups.at(-1)?.heading!==heading)groups.push({heading,lines:[]});
      groups.at(-1).lines.push(text);
    }
    if(!groups.length && root.textContent.trim())groups.push({heading:title,lines:[root.textContent.trim()]});
    return groups;
  }

  const formatDrafts=new Map();
  function buildFormat(kind,pane,bar,override){
    const historical=override!==undefined;
    let fingerprint=2166136261;
    for(const ch of editor.innerHTML)fingerprint=Math.imul(fingerprint^ch.codePointAt(0),16777619);
    const key='draft:'+kind+':'+fingerprint;
    const draft=historical?override:formatDrafts.get(storagePrefix+key)??read(key,null);
    function persist(value){
      formatDrafts.set(storagePrefix+key,value);
      try{write(key,value);}catch{notify('当前修改仅在本页保留，请及时下载');}
    }
    const label={ppt:'PPT',html:'HTML',brief:'领导汇报版'}[kind];
    const snapshot=()=>formatDrafts.get(storagePrefix+key)??read(key,null);
    const history=()=>read(key+':history',[{name:'原始版本',date:created,data:null}]);
    function create(){
      const records=history(),name='V'+records.length;
      records.push({name,date:Date.now(),data:snapshot()});
      try{write(key+':history',records);notify(label+' 已创建版本 '+name);}
      catch{notify('本地存储不足，未能创建版本');}
    }
    function manage(){
      modal(label+' · 版本管理');
      for(const record of history().reverse()){
        const row=node('div','ra-version-row'),info=node('div');
        info.append(node('b','',record.name),node('small','',timeLabel(record.date)));
        const actions=node('div','ra-row-actions');
        actions.append(button('预览',()=>{
          modal(label+' · '+record.name,{wide:true});
          const view=node('div','fmt-history'),tools=node('div');
          buildFormat(kind,view,tools,record.data);
          view.querySelectorAll('[contenteditable]').forEach(x=>x.contentEditable='false');
          body.append(tools,view);footer.append(button('返回版本管理',manage));
        },'ra-link'),button('恢复',()=>{
          modal('恢复版本');
          body.append(node('p','','将当前'+label+'替换为「'+record.name+'」，未保存为版本的修改将被覆盖。'));
          footer.append(button('取消',manage),button('确认恢复',()=>{
            persist(record.data);dismiss();presentation(kind);notify('已恢复 '+record.name);
          },'ra-primary'));
        },'ra-link'));
        row.append(info,actions);body.append(row);
      }
    }
    if(!historical)bar.append(button('新建版本',create),button('版本管理',manage));
    const groups=reportSections();
    if(!groups.length && kind!=='html')throw Error('请先补充报告正文');
    const demo=sessionId==='t1-demo';
    const demoMarks=demo || sessionId==='sample-low-altitude-logistics' || title.includes('深圳低空经济产业链战略研究');
    const reportDate=new Date(created||Date.now()).toLocaleDateString('zh-CN');
    let save;
    if(kind==='ppt'){
      const slides=[{heading:title,lines:[]}];
      for(const {heading,lines} of groups){
        let current, size=0;
        for(const line of lines){
          for(const part of line.match(/[\s\S]{1,90}/gu)||[]){
            if(!current || current.lines.length>=4 || size+part.length>200){
              current={heading,lines:[]};slides.push(current);size=0;
            }
            current.lines.push(part);size+=part.length;
          }
        }
      }
      if(Array.isArray(draft)&&draft.length===slides.length)slides.splice(0,slides.length,...draft);
      let i=0;
      const coverMeta='基于报告内容自动生成 · '+reportDate+' · 共 '+slides.length+' 页';
      const page=node('section','fmt-slide'),count=node('span','fmt-count');
      const prev=button('上一页',()=>show(i-1)),next=button('下一页',()=>show(i+1));
      const stage=node('div','fmt-stage'),rail=node('aside','fmt-rail'),main=node('div','fmt-main');
      const toggle=button('◧',()=>{
        rail.hidden=!rail.hidden;
        toggle.setAttribute('aria-expanded',String(!rail.hidden));
        if(!rail.hidden)reveal();
      });
      toggle.className='fmt-toggle';toggle.title='展开目录';toggle.setAttribute('aria-label','展开目录');
      toggle.setAttribute('aria-expanded','true');
      rail.setAttribute('aria-label','幻灯片缩略图');
      const head=node('div','fmt-rail-head');
      const collapse=button('◧',()=>toggle.click(),'ra-link');
      collapse.title='收起目录';collapse.setAttribute('aria-label','收起目录');head.append(collapse);rail.append(head);
      function paint(el,n){
        const kicker=n?'报告要点  /  '+String(n).padStart(2,'0'):(demoMarks?'领导汇报 · 示意稿':'报告演示');
        el.classList.toggle('fmt-cover',n===0);
        if(!n){
          el.replaceChildren(node('span','fmt-cover-badge',demoMarks?'智能汇报 · 示意稿':'智能汇报'),node('span','fmt-cover-line'));
          el.append(node('h2','',slides[n].heading),node('div','fmt-cover-meta',coverMeta));
        }else{
          const points=node('div','fmt-points');
          slides[n].lines.forEach(line=>points.append(node('p','',line)));
          el.replaceChildren(node('small','',kicker),node('h2','',slides[n].heading),points);
          el.append(node('span','fmt-page-no',(n+1)+' / '+slides.length));
        }
        if(demoMarks && (n===0 || /[0-9]/.test(slides[n].heading+slides[n].lines.join(' '))))
          el.append(node('span','fmt-demo-tag','示意数据'));
        if(el===page)el.querySelectorAll('h2,.fmt-points p').forEach((field,j)=>{
          field.setAttribute('contenteditable','plaintext-only');
          field.setAttribute('aria-label',j?'编辑正文 '+j:'编辑幻灯片标题');
          field.oninput=()=>{
            const value=field.innerText??field.textContent;
            if(j)slides[n].lines[j-1]=value;
            else slides[n].heading=value;
            const thumb=thumbs[n];
            paint(thumb.firstChild,n);
            thumb.lastChild.textContent=(n+1)+'  '+slides[n].heading;
            thumb.setAttribute('aria-label','第 '+(n+1)+' 页 '+slides[n].heading);
            persist(slides);
          };
        });
      }
      const thumbs=slides.map((slide,n)=>{
        const b=button('',()=>show(n),'fmt-thumb');
        const mini=node('span','fmt-mini');paint(mini,n);
        b.setAttribute('aria-label','第 '+(n+1)+' 页 '+slide.heading);
        b.append(mini,node('span','',String(n+1)+'  '+slide.heading));rail.append(b);return b;
      });
      function reveal(){
        const b=thumbs[i];
        if(b.offsetTop<rail.scrollTop+44 || b.offsetTop+b.offsetHeight>rail.scrollTop+rail.clientHeight)
          rail.scrollTop=Math.max(0,b.offsetTop-48);
      }
      function show(n){
        i=n;prev.disabled=!i;next.disabled=i===slides.length-1;
        count.textContent='第 '+(i+1)+' / '+slides.length+' 页';
        paint(page,i);main.scrollTop=0;
        thumbs.forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));reveal();
      }
      const pager=node('div','fmt-pager');
      pager.append(prev,count,next);
      main.append(page,pager);stage.append(rail,toggle,main);pane.append(stage);show(0);
      save=async()=>{
        const Deck=await loadLibrary('pptxgen.bundle.js','PptxGenJS');
        const deck=new Deck();deck.layout='LAYOUT_WIDE';deck.title=title;
        slides.forEach(({heading,lines},idx)=>{
          const slide=deck.addSlide();
          slide.background={color:'0A1628'};
          const text=(value,opts={})=>slide.addText(value,{fontFace:'Microsoft YaHei',align:'left',valign:'middle',fit:'shrink',margin:0,...opts});
          slide.addShape(deck.ShapeType.rect,{x:0,y:0,w:13.33,h:7.5,fill:{color:'0A1628'},line:{transparency:100}});
          slide.addShape(deck.ShapeType.rect,{x:0,y:0,w:13.33,h:0.1,fill:{color:'22D3EE'},line:{transparency:100}});
          slide.addShape(deck.ShapeType.rect,{x:0,y:7.4,w:13.33,h:0.1,fill:{color:'3B82F6'},line:{transparency:100}});
          const kicker=idx?'报告要点  /  '+String(idx).padStart(2,'0'):(demoMarks?'领导汇报 · 示意稿':'报告演示');
          if(idx){
            slide.addShape(deck.ShapeType.rect,{x:0,y:0,w:.08,h:7.5,fill:{color:'22D3EE'},line:{transparency:100}});
            slide.addShape(deck.ShapeType.roundRect,{x:.9,y:.62,w:2.15,h:.44,rectRadius:.12,fill:{color:'22D3EE',transparency:88},line:{color:'22D3EE',transparency:60}});
            text(kicker,{x:.9,y:.62,w:2.15,h:.44,fontSize:11,color:'22D3EE',bold:true,align:'center'});
            text(heading,{x:.9,y:1.2,w:11.5,h:.95,fontSize:27,color:'F1F5F9',bold:true});
            slide.addShape(deck.ShapeType.line,{x:.9,y:2.32,w:11.5,h:0,line:{color:'22D3EE',width:1}});
            lines.forEach((line,j)=>{
              const unit=4.6/lines.length;
              slide.addShape(deck.ShapeType.roundRect,{x:1,y:2.58+j*unit,w:11.15,h:.68,rectRadius:.1,fill:{color:'22D3EE',transparency:92},line:{color:'22D3EE',transparency:82}});
              text(String(j+1).padStart(2,'0'),{x:1.18,y:2.58+j*unit,w:.55,h:.68,fontSize:13,color:'22D3EE',bold:true});
              text(line,{x:1.82,y:2.58+j*unit,w:10.1,h:.68,fontSize:16,color:'E2E8F0',lineSpacing:26});
            });
          }else{
            slide.addShape(deck.ShapeType.rect,{x:0,y:0,w:13.33,h:7.5,fill:{color:'0D1F3C',transparency:45},line:{transparency:100}});
            slide.addShape(deck.ShapeType.ellipse,{x:8.2,y:-2.6,w:9.5,h:9.5,fill:{color:'22D3EE',transparency:86},line:{transparency:100}});
            slide.addShape(deck.ShapeType.ellipse,{x:9.5,y:4.2,w:5.5,h:5.5,fill:{color:'3B82F6',transparency:84},line:{transparency:100}});
            slide.addShape(deck.ShapeType.rect,{x:.9,y:1.42,w:.62,h:.07,fill:{color:'22D3EE'},line:{transparency:100}});
            slide.addShape(deck.ShapeType.roundRect,{x:.9,y:1.92,w:2.35,h:.48,rectRadius:.12,fill:{color:'22D3EE',transparency:88},line:{color:'22D3EE',transparency:60}});
            text(demoMarks?'智能汇报 · 示意稿':'智能汇报',{x:.9,y:1.92,w:2.35,h:.48,fontSize:13,color:'22D3EE',bold:true,align:'center'});
            text(heading,{x:.9,y:2.62,w:9.7,h:2.1,fontSize:34,color:'FFFFFF',bold:true,lineSpacing:46});
            text('基于报告内容自动生成',{x:.9,y:5.18,w:6.4,h:.4,fontSize:16,color:'E2E8F0'});
            text(reportDate+' · 共 '+slides.length+' 页',{x:.9,y:5.62,w:6.4,h:.35,fontSize:12,color:'94A3B8'});
            slide.addShape(deck.ShapeType.line,{x:.9,y:6.42,w:4.4,h:0,line:{color:'22D3EE',width:1}});
          }
          if(demoMarks && (idx===0 || /[0-9]/.test(heading+lines.join(' ')))) slide.addText('示意数据',{x:11.65,y:6.78,w:1.25,h:.3,fontSize:10,color:'F59E0B',bold:true,fontFace:'Microsoft YaHei',fit:'shrink',margin:0});
          text((idx+1)+' / '+slides.length,{x:11.8,y:6.92,w:.85,h:.25,fontSize:10,color:'94A3B8',align:'right'});
        });
        download(await deck.write({outputType:'blob'}),title+'.pptx');
      };
    }else if(kind==='brief'){
      const sheet=node('article','ra-preview fmt-brief');
      sheet.append(node('h1','',title),node('small','','领导汇报版 · 原文摘录'));
      if(demo){
        sheet.lastChild.textContent='领导汇报版 · 模拟决策材料 · 以下数值均为演示假设';
        for(const [name,text] of [
          ['一、提请审议','建议批准六周验证计划，优先验证医疗急送的全程时效，同步采集园区真实订单。请指定一名跨部门负责人，协调院区、园区和运营方。本轮暂不采购设备，不承诺常态运营。'],
          ['二、医疗急送优先的依据','按地面配送 45 分钟、飞行 12 分钟、交接 15 分钟测算，每次可节省 18 分钟。若交接增至 25 分钟，优势将缩至 8 分钟。应以请求至签收的全程数据验收，重点压缩取送、复核与签收等待。'],
          ['三、园区扩点需要满足的条件','假设每日固定费用 1,200 元、每票变动费用 8 元，地面每票 20 元，日均 100 单才持平。60 单时每票多支出 8 元，150 单时每票节省 4 元。请园区先核实可承接订单，并将返程和异常转运计入成本。'],
          ['四、风险与暂停条件','验证阶段仅用模拟件，保留地面配送。许可条件不满足、交接记录缺失或温控异常时立即暂停。若连续两周时效改善不足 15 分钟，先核查交接和调度，再决定是否继续。'],
          ['五、六周后的决策依据','前两周核实合规条件并建立地面基线，中间两周开展同路段、同时段配对测试，最后两周复核成本与时效。第六周提交逐单记录、异常台账、成本复核表及继续、调整或终止建议，由主管部门决定是否扩点。']
        ])sheet.append(node('h2','',name),node('p','',text));
      }else{
      const pools=[[],[],[]];
      for(const {heading,lines} of groups){
        if(/参考文献|数据来源与/.test(heading))continue;

        const index=/建议|措施|行动|对策|提请决策/.test(heading)?2:/风险|挑战|问题/.test(heading)?1:0;
        const excerpt=lines.join(' ').slice(0,230)+(lines.join(' ').length>230?'…':'');
        const item={heading,excerpt};
        if(/结论|摘要|核心观点/.test(heading))pools[index].unshift(item);
        else pools[index].push(item);
      }
      pools.forEach((items,i)=>{
        if(!items.length)return;
        sheet.append(node('h2','',['核心要点','风险与挑战','行动建议与待决事项'][i]));
        for(const {heading,excerpt} of items.slice(0,i?3:5)){
          const p=node('p');if(heading!==title)p.append(node('strong','',heading+'　'));
          p.append(excerpt);sheet.append(p);
        }
      });
      }
      if(typeof draft==='string')sheet.innerHTML=sanitiseHTML(draft);
      sheet.setAttribute('contenteditable','true');
      sheet.setAttribute('aria-label','编辑领导汇报版');
      sheet.oninput=()=>persist(sheet.innerHTML);
      pane.append(sheet);save=()=>makeWord(sheet.innerHTML,title+'-领导汇报版');
    }else{
      const paper=exportRoot(editor.innerHTML);paper.remove();paper.classList.remove('ra-export');
      paper.classList.add('fmt-web','fmt-web-tech');
      if(!paper.querySelector('h1'))paper.prepend(node('h1','',title));
      const header=paper.querySelector('h1');
      const config=draft||{};
      if(config.title)header.textContent=config.title;
      if(config.compact)paper.classList.add('web-compact');
      if(config.color==='青绿')paper.classList.add('web-green');
      if(!historical)bar.prepend(button('✦ AI 修改',()=>{
        modal('AI 修改 HTML');
        const field=node('textarea','ra-field');
        field.placeholder='例如：切换为青绿主题，精简正文';
        body.append(node('p','ra-hint','本地演示 · 修改整页，不需要选中文字。可组合下列指令，或输入“标题改为：新标题”。'),field);
        for(const option of ['精简正文','完整正文','青绿主题','蓝色主题']){
          body.append(button(option,()=>{field.value+=(field.value?'，':'')+option;}));
        }
        footer.append(button('取消',dismiss),button('应用修改',()=>{
          const text=field.value.trim(),name=text.match(/标题改为[：:]\s*(.+)/);
          if(!name&&!/精简|完整|青绿|蓝色/.test(text)){field.placeholder='请选择支持的指令';body.append(node('p','ra-hint','请使用上方示例指令。'));return;}
          const next={...config};
          if(name)next.title=name[1];
          if(/精简|完整/.test(text))next.compact=text.includes('精简');
          if(/青绿|蓝色/.test(text))next.color=text.includes('青绿')?'青绿':'蓝色';
          persist(next);dismiss();presentation('html');
        },'ra-primary'));field.focus();
      },'ra-link'));

      const controls=node('div','web-controls');
      const search=node('input');search.type='search';search.placeholder='搜索章节或正文';search.setAttribute('aria-label',search.placeholder);
      controls.append(search,node('button','','全部收起'),node('small'));
      const chapters=node('div','web-chapters');
      let section;
      for(const child of [...paper.childNodes]){
        if(child.nodeType===3&&!child.textContent.trim()){child.remove();continue;}
        if(child.matches?.('h2,h3,h4') || (child.matches?.('h1') && child!==header)){
          section=node('details');section.open=true;
          section.append(node('summary','',child.textContent));chapters.append(section);child.remove();
        }else if(child!==header){
          if(!section){section=node('details');section.open=true;section.append(node('summary','','报告概览'));chapters.append(section);}
          section.append(child);
        }
      }
      paper.prepend(header);
      if(demo||sessionId==='sample-low-altitude-logistics'){
        const calc=node('section','web-calc');
        calc.innerHTML='<strong>园区配送 · 单票成本模拟</strong><label>每日订单量 <output></output><input aria-label="每日订单量" type="range" min="30" max="200" step="5" value="100"></label><div>低空配送 <b></b><meter min="0" max="50"></meter></div><div>地面配送 20 元 / 票<meter min="0" max="50" value="20"></meter></div><p></p><small>模拟假设 · 每日固定费用 1,200 元，单票变动费用 8 元</small>';
        const extra=node('label','', '每日固定费用 ');
        extra.innerHTML+=' <output></output><input type="range" min="600" max="1800" step="60" value="1200" aria-label="每日固定费用">';
        calc.querySelector('label').after(extra);
        calc.querySelector('small').textContent='模拟假设 · 单票变动费用 8 元，非实测数据';
        calc.querySelector('meter').max=70;calc.querySelectorAll('meter')[1].max=70;
        paper.append(calc);
      }
      const nav=node('nav');
      [...chapters.children].forEach((x,i)=>{
        x.id='section-'+i;
        const link=node('a','',x.firstChild.textContent);link.href='#'+x.id;nav.append(link);
      });
      const modes=node('div','web-modes');
      for(const name of ['阅读','对比','全文'])modes.append(node('button','',name));
      controls.prepend(modes);
      const grid=node('div','web-grid');grid.append(nav,chapters);
      paper.append(controls,grid);
      const hero=node('header','web-hero');
      const heroMeta=node('div','web-hero-meta');
      heroMeta.append(node('span','',groups.length+' 个章节'),node('span','','生成 '+reportDate),node('span','','搜索 / 对比 / 全屏'));
      if(demoMarks)hero.append(node('span','fmt-demo-tag','示意数据'));
      hero.append(node('small','web-kicker','智能报告 · HTML 交互稿'),paper.querySelector('h1'),heroMeta);
      paper.prepend(hero);
      const screen=button('⛶ 全屏展示',async()=>{
        if(document.fullscreenElement){await document.exitFullscreen();return;}
        try{await paper.requestFullscreen();}
        catch{paper.classList.toggle('web-max');screen.textContent=paper.classList.contains('web-max')?'退出全屏':'⛶ 全屏展示';}
      },'web-screen');
      paper.onfullscreenchange=()=>{screen.textContent=document.fullscreenElement?'退出全屏':'⛶ 全屏展示';};
      hero.append(screen);
      function interact(root){
        const input=root.querySelector('.web-controls input'),btn=root.querySelector('.web-controls > button');
        const items=[...root.querySelectorAll('.web-chapters > details')];
        const links=[...root.querySelectorAll('nav a')];
        const modes=root.querySelector('.web-modes');
        let mode='阅读',active=[0];
        function display(){
          const term=input.value.trim().toLowerCase();
          root.classList.toggle('web-compare',mode==='对比');
          links.forEach((link,i)=>{
            const match=items[i].textContent.toLowerCase().includes(term);
            link.hidden=!match;
            link.setAttribute('aria-current',String(active.includes(i)));
            items[i].hidden=!match||(!term&&mode!=='全文'&&!active.includes(i));
            items[i].open=!items[i].hidden;
          });
          modes.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===mode)));
          root.querySelector('.web-chapters').scrollTop=0;
          sync();
        }
        modes.querySelectorAll('button').forEach(b=>b.onclick=()=>{
          mode=b.textContent;input.value='';
          active=mode==='对比'?[active[0],active[0]===0?1:0]:[active[0]];display();
        });
        links.forEach((link,i)=>link.onclick=e=>{
          e.preventDefault();input.value='';
          if(mode==='对比'){
            if(!active.includes(i))active=[active[1],i];
          }else{mode='阅读';active=[i];}
          display();
        });
        function sync(){
          const visible=items.filter(x=>!x.hidden);
          btn.textContent=visible.some(x=>x.open)?'全部收起':'全部展开';
          btn.disabled=!visible.length;
          root.querySelector('.web-controls small').textContent=visible.length?(mode==='对比'&&!input.value?'点左侧章节切换对比':'显示 '+visible.length+' 节'):'没有匹配章节';
        }
        input.oninput=display;
        btn.onclick=()=>{const open=btn.textContent==='全部展开';items.forEach(x=>{if(!x.hidden)x.open=open});sync()};
        items.forEach(x=>x.ontoggle=sync);input.oninput();
        const range=root.querySelector('.web-calc input');
        if(range){
          const fixed=root.querySelectorAll('.web-calc input')[1];
          fixed.oninput=range.oninput=()=>{
            const cost=Number(fixed.value)/Number(range.value)+8;
            root.querySelectorAll('.web-calc output')[1].textContent=fixed.value+' 元';
            root.querySelector('output').textContent=range.value+' 单';
            root.querySelector('.web-calc b').textContent=cost.toFixed(2)+' 元 / 票';
            root.querySelector('meter').value=cost;
            root.querySelector('.web-calc p').textContent=cost===20?'两种方式成本持平':('每票比地面配送'+(cost>20?'多支出':'节省')+Math.abs(cost-20).toFixed(2)+' 元');
            root.querySelector('.web-calc p').textContent+=' · 持平需 '+Math.ceil(fixed.value/12)+' 单 / 日';
          };range.oninput();
        }
      }
      interact(paper);
        paper.querySelectorAll('img').forEach(img=>img.src=img.src);
        save=async()=>{
          const copy=paper.cloneNode(true);copy.querySelector('.web-screen').remove();copy.classList.remove('web-max');
          const [css,runtimeCss,runtimeJs]=await Promise.all(['report-actions.css','html-runtime.css','html-runtime.js'].map((file,i)=>{
            const url=new URL(file,i?libraryBase:new URL('../',libraryBase)).href;
            return fetch(url).then(r=>{if(!r.ok)throw Error('HTML 样式组件读取失败');return r.text()});
          }));
          copy.querySelectorAll('h1,.web-grid :is(h2,h3,h4,p,li,figcaption)').forEach((field,i)=>{
            if(!field.closest('.web-controls,.web-calc,.web-screen'))field.dataset.editId='report-'+i;
          });
          const html='<!doctype html><html lang="zh-CN" data-edit-key="t1-report-html" data-export-name="'+encodeURIComponent(title)+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+node('span','',title).innerHTML+'</title><style>'+css+'\n'+runtimeCss+'</style><body>'+copy.outerHTML+'<script>('+interact.toString()+')(document.querySelector(".fmt-web"))</script><script>'+runtimeJs+'</script></body></html>';
          download(new Blob([html],{type:'text/html;charset=utf-8'}),title+'.html');
        };

      pane.append(paper);
    }
    return save;
  }
  function presentation(kind){
    const uiTab=document.querySelector('#rw-format-switch [data-format="'+kind+'"]');
    if(uiTab){uiTab.click();return;}
    const word=kind==='word';
    const pane=document.getElementById('format-preview');
    const bar=document.getElementById('format-tools');
    const content=node('div'), tools=node('div');
    if(!word){
      const save=buildFormat(kind,content,tools);
      const btn=button('下载 '+({ppt:'PPT',html:'HTML',brief:'汇报版 Word'}[kind]),async()=>{
        btn.disabled=true;
        try{await save();}catch(e){notify(e.message||'下载失败，请重试');}
        finally{btn.disabled=false;}
      },'ra-link');
      tools.append(btn);
    }
    pane.replaceChildren(...content.childNodes);
    bar.replaceChildren(...tools.childNodes);
    const tabs=document.getElementById('format-switch');
    const row=document.getElementById('report-tools').parentElement;
    if(!word){
      tabs.append(bar);
      const close=document.getElementById('close-report');if(close)tabs.append(close);
    }else{
      row.append(bar);
      const close=document.getElementById('close-report');if(close)row.append(close);
    }
    row.hidden=!word;
    pane.scrollTop=0;
    pane.hidden=bar.hidden=word;
    document.getElementById('reading-layout').hidden=!word;
    document.getElementById('report-tools').hidden=!word;
    document.querySelectorAll('#format-switch [data-format]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.format===kind)));
  }
  function downloadMenu(anchor) {
    if(menu){removeMenu();return;}
    menu=node('div','ra-menu');menu.setAttribute('role','menu');
    for(const [label,key] of [['Word 文档（.docx）','docx'],['PPT 演示','ppt'],['HTML 网页','html'],['领导汇报版','brief'],['PDF 文档（.pdf）','pdf']]){
      const b=button(label,()=>{removeMenu();run(key,anchor);},'ra-menu-item'); b.setAttribute('role','menuitem');menu.append(b);
    }
    document.body.append(menu);
    const rect=anchor?.getBoundingClientRect()||{left:innerWidth/2,bottom:60,top:60};
    menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-8,rect.left))+'px';
    menu.style.top=(rect.bottom+menu.offsetHeight+8<innerHeight?rect.bottom+5:rect.top-menu.offsetHeight-5)+'px';menu.firstChild.focus({preventScroll:true});
  }
  async function run(action, anchor) {
    if(anchor)lastInvoker=anchor;
    if(action!=='download') removeMenu();
    try{
      switch(action){
        case 'copy':return await copyReport();
        case 'download':return downloadMenu(anchor);
        case 'ppt':case 'html':case 'brief':return await buildFormat(action,node('div'),node('div'))();
        case 'docx':return await makeWord(...editorExport());
        case 'pdf':return await makePDF();
        case 'new-version':return saveVersion();
        case 'versions':return listVersions();
        case 'knowledge':return await knowledge();
        case 'source':return showSource(anchor);
      }
    } catch(e){notify(e.name==='QuotaExceededError'?'浏览器存储空间不足，请释放空间后重试。':e.message||'操作未完成，请重试。');}
  }
  function init(options) {
    const legacySwitch=document.getElementById('format-switch');
    if(legacySwitch)legacySwitch.onclick=e=>{
      const target=e.target.closest('[data-format]');
      if(!target || target.getAttribute('aria-pressed')==='true')return;
      try{hideSelection();presentation(target.dataset.format);}catch(error){notify(error.message);}
    };
    editor=options.editor;title=options.title;sources=options.sources||[]; changed=options.onChange;
    sessionId=options.sessionId;revision=options.revision;created=options.date;
    storagePrefix='gkx-writing-detail:versions:v1:'+JSON.stringify([sessionId,revision])+':';original=editor.innerHTML;
    if(!read('baseline',null)){try{write('baseline',original);}catch{}}
    else original=read('baseline',original);
    editor.addEventListener('input',e=>{hideSelection();changed?.(e);});
    const previewPane=document.getElementById('format-preview');
    previewPane?.addEventListener('mouseup',showSelection);
    previewPane?.addEventListener('keyup',e=>{if(e.shiftKey)showSelection();});
    previewPane?.addEventListener('input',hideSelection);
    editor.addEventListener('mouseup',showSelection);
    editor.addEventListener('keyup',e=>{if(e.shiftKey) showSelection();else if(e.key==='Escape') hideSelection();});
    document.addEventListener('pointerdown',e=>{
      if(menu&&!menu.contains(e.target)&&!lastInvoker?.contains(e.target))removeMenu();
      if(selectionBar&&!selectionBar.contains(e.target)&&!editor.contains(e.target))hideSelection();
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){removeMenu();hideSelection();}});
    document.addEventListener('scroll',e=>{if(!selectionBar?.contains(e.target))hideSelection();if(menu)removeMenu();},true);
    window.addEventListener('resize',()=>{removeMenu();hideSelection();});
  }
  window.reportActions={init,run,notify,download,wordBlob,downloadQualitySnapshot,safeHTML:sanitiseHTML,loadLibrary,renderFormat:buildFormat};
})();
