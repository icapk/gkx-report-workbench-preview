// Standalone files contain the selected view, with no editor chrome or runtime dependencies.
(() => {
  'use strict';
  const offlineStyle=`
*{box-sizing:border-box}html{scroll-behavior:smooth}body{color:#202c37;background:#f1f4f6;margin:0;font:16px/1.85 system-ui,"PingFang SC","Microsoft YaHei",sans-serif}.sheet{max-width:920px;margin:32px auto;background:white;padding:clamp(20px,5vw,64px);border:1px solid #dee4e8;border-radius:8px}.view-name{color:#415e74;font-size:14px;font-weight:600}h1{font-size:clamp(25px,4vw,36px);line-height:1.35;margin:12px 0 22px}h2{font-size:22px;margin:26px 0 12px;border-bottom:1px solid #dce4eb;padding-bottom:6px}h3{font-size:18px}p{margin:7px 0}a{color:#245bc4;text-underline-offset:3px}nav{padding:12px 16px;background:#f4f7f9}nav summary{cursor:pointer;font-weight:600}nav ul{margin:6px 0}table{border-collapse:collapse;width:100%;font-size:14px}th,td{border:1px solid #dce4eb;padding:7px 10px;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{background:#f4f7fa}img{max-width:100%;height:auto}blockquote{color:#526677;margin:12px 0;padding-left:12px;border-left:2px solid #b0c1d1}.pv-block+.pv-block{margin-top:12px}.pv-origin,.pv-citation,.pv-slide-meta{display:block;color:#556a77;font-size:12px}.pv-section-slide{padding:14px 0}.pv-lead{font-weight:600}.pv-table-wrap{overflow-x:auto}sup{font-size:.72em}.view-data{margin:0;padding-left:20px}.view-data li{margin-block:6px}@media(max-width:680px){.sheet{margin:0;border:0;border-radius:0}}@media print{html{scroll-behavior:auto}body,.sheet{background:white;margin:0;border:0}.sheet{padding:0}nav{display:none}h2,h3{break-after:avoid}.pv-section-slide{break-inside:avoid}tr{break-inside:avoid}@page{margin:18mm}}
`;
  function element(tag,text){const n=document.createElement(tag);if(text!=null)n.textContent=text;return n;}
  function sourceKey(value){return typeof value==='string'?value:(value?.title||value?.name||'');}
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
  async function html({title,label,body,entries,filename}) {
    const doc=document.implementation.createHTMLDocument(title+' · '+label);
    doc.documentElement.lang='zh-CN';
    const charset=doc.createElement('meta');charset.setAttribute('charset','utf-8');doc.head.prepend(charset);
    const viewport=doc.createElement('meta');viewport.name='viewport';viewport.content='width=device-width, initial-scale=1';doc.head.append(viewport);
    const policy=doc.createElement('meta');policy.httpEquiv='Content-Security-Policy';policy.content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'";doc.head.append(policy);
    const style=doc.createElement('style');style.textContent=offlineStyle;doc.head.append(style);
    const main=element('main');main.className='sheet';doc.body.append(main);
    const view=element('div',label);view.className='view-name';main.append(view);
    const content=body.cloneNode(true);
    // Originals arrive sanitized, and the derived views are built from text nodes.
    content.querySelectorAll('[contenteditable]').forEach(n=>n.removeAttribute('contenteditable'));
    content.querySelectorAll('[data-source]').forEach(marker=>{
      const key=marker.dataset.source;
      let i=entries.findIndex(e=>e&&typeof e==='object'&&String(e.id)===key);
      if(i<0&&/^\d+$/.test(key))i=Number(key)-1;
      const sup=element('sup');
      if(i>=0&&i<entries.length){const a=element('a','['+(i+1)+']');a.href='#ref-'+(i+1);sup.append(a);}
      else sup.textContent=marker.textContent;
      marker.replaceWith(sup);
    });
    content.querySelectorAll('button').forEach(n=>n.replaceWith(document.createTextNode(n.textContent||'')));
    await Promise.all([...content.querySelectorAll('img')].map(offlineImage));
    main.append(...content.childNodes);
    if(!main.querySelector('h1'))main.insertBefore(element('h1',title),view.nextSibling);
    if(entries.length){
      main.append(element('h2','数据来源与参考文献'));
      const list=element('ol');list.className='view-data';
      entries.forEach((entry,i)=>{const li=element('li');li.id='ref-'+(i+1);
        const name=sourceKey(entry)||('材料 '+(i+1));const href=typeof entry==='string'?entry:entry.url||entry.href;
        if(typeof href==='string'&&/^https?:\/\//i.test(href)){const a=element('a',name);a.href=href;a.rel='noopener noreferrer';li.append(a);}else li.textContent=name;
        list.append(li);
      });main.append(list);
    }
    const headings=[...main.querySelectorAll('h2,h3')];
    if(headings.length){const nav=element('nav'),details=element('details'),list=element('ul');details.append(element('summary','目录'),list);nav.append(details);
      headings.forEach((h,i)=>{h.id='section-'+(i+1);const li=element('li'),a=element('a',h.textContent);a.href='#'+h.id;li.append(a);list.append(li);});main.querySelector('h1').after(nav);}
    window.reportActions.download(new Blob(['<!doctype html>\n',doc.documentElement.outerHTML],{type:'text/html;charset=utf-8'}),filename+'.html');
  }
  async function pptx(projection,filename) {
    if(!projection.slides.length)throw Error('当前正文没有可导出的汇报内容。');
    const Pptx=await window.reportActions.loadLibrary('pptxgen.bundle.js','PptxGenJS');
    const deck=new Pptx();deck.layout='LAYOUT_WIDE';deck.author='报告工作台';deck.subject='汇报提纲';deck.title=projection.title;
    deck.theme={headFontFace:'Microsoft YaHei',bodyFontFace:'Microsoft YaHei',lang:'zh-CN'};
    for(const [index,record] of projection.slides.entries()){
      const slide=deck.addSlide();slide.background={color:'FFFFFF'};
      const font={fontFace:'Microsoft YaHei',margin:0,breakLine:false,fit:'shrink',valign:'mid'};
      slide.addText(record.role,{...font,x:.72,y:.5,w:8,h:.36,fontSize:13,color:'335D86',bold:true});
      slide.addText(record.headline,{...font,x:.72,y:1.03,w:11.9,h:1.22,fontSize:31,bold:true,color:'192D40'});
      const points=record.bullets.map(b=>b.detail?b.text+'。'+b.detail:b.text);
      if(record.table){for(const row of record.table.slice(1))points.push(row.filter(Boolean).join('　·　'));}
      const height=3.88/Math.max(points.length,1);
      points.forEach((text,i)=>slide.addText(text,{...font,x:1.02,y:2.42+i*height,w:11.45,h:height-.09,fontSize:20,color:'354B5F',bullet:{indent:19},valign:'top'}));
      const provenance=[...new Set([record.origin?.section,...record.bullets.map(b=>b.record?.section || (b.version?'审查稿 '+b.version:''))].filter(Boolean))].join('、');
      slide.addText(provenance?'依据：'+provenance:projection.title,{...font,x:.72,y:6.78,w:10.6,h:.3,fontSize:10,color:'596D7E'});
      slide.addText(String(index+1)+' / '+projection.slides.length,{...font,x:11.4,y:6.78,w:1.2,h:.3,fontSize:11,align:'right',color:'596D7E'});
      slide.addNotes([projection.title,...points].join('\n'));
    }
    await deck.writeFile({fileName:filename+'.pptx'});
  }
  window.ReportViewExport={html,pptx};
})();
