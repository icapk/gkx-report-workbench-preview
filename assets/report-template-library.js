import {cardInteractions,createTemplateUI,restoreTemplateFocus,showTemplateDialog,templateDate} from './report-template-ui.js?v=1229f3ebe44e';
import {TEMPLATE_CATEGORIES} from './report-template-data.js?v=dfea1727ba97';
import {sortTemplateLibrary} from './report-template-state.js?v=a5e2ca6f135b';
import {chapterNumerals} from './report-template-preview.js?v=25d656f6d3ab';

const tabs = {mine:'我的模板',official:'官方模板',favorites:'我的收藏'};
const tabKeys = Object.keys(tabs);
const stages = ['上传中','解析文档结构','生成大纲','配置技能','生成提示词'];
export function createTemplateLibrary(React, LibrarySelect) {
  const h=React.createElement;
  const {CategoryTag,Divider,UploadPrompt,Star} = createTemplateUI(React);
  const btn=(label,props={},...children)=>h('button',{type:'button',...props},label,...children);
  function Paper({item}) {
    const outline=item.outline;
    if (!outline || item.status!=='ready') return h('div',{className:'rtl-paper rtl-placeholder','aria-hidden':true},
      [65,100,88,99,80,70].map((width,i)=>h('i',{key:i,style:{width:width+'%'}})));
    return h('div',{className:'rtl-paper','aria-hidden':true},h('b',null,outline.title.name),
      outline.chapters.slice(0,4).map((node,i)=>h('div',{key:node.id},h('strong',null,chapterNumerals[i]+'、'+node.name),h('i'),h('i'))));
  }

  function More({item,onEditor,onDelete}) {
    const [open,setOpen]=React.useState(false);
    const host=React.useRef(null), trigger=React.useRef(null);
    const close=()=>{setOpen(false);trigger.current?.focus({preventScroll:true});};
    React.useEffect(()=>{
      if(!open)return;
      host.current.querySelector('[role=menuitem]')?.focus();
      const outside=e=>{if(!host.current?.contains(e.target))setOpen(false);};
      document.addEventListener('pointerdown',outside);
      return ()=>document.removeEventListener('pointerdown',outside);
    },[open]);
    return h('div',{className:'rtl-more',ref:host,'data-open':open,onBlur:e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}},
      btn(h('svg',{width:16,height:16,viewBox:'0 0 16 16',fill:'currentColor','aria-hidden':true},
        [3,8,13].map(cy=>h('circle',{key:cy,cx:8,cy,r:1.25}))),{className:'rtl-more-trigger',title:'更多操作','aria-label':'更多操作','aria-haspopup':'menu','aria-expanded':open,ref:trigger,onClick:()=>setOpen(!open),
        onKeyDown:e=>{if(e.key==='ArrowDown'){e.preventDefault();setOpen(true);}}}),
      open&&h('div',{className:'rtl-card-menu',role:'menu','aria-label':item.name+'的操作',onKeyDown:e=>{
        if(e.key==='Escape'){e.stopPropagation();e.preventDefault();setOpen(false);restoreTemplateFocus(trigger.current);return;}
        if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
          e.preventDefault();
          const options=[...e.currentTarget.querySelectorAll('[role=menuitem]')];
          const pos=options.indexOf(document.activeElement);
          options[e.key==='Home'?0:e.key==='End'?options.length-1:(pos+(e.key==='ArrowUp'?-1:1)+options.length)%options.length].focus();
        }
      }},btn('编辑',{role:'menuitem',onClick:()=>{close();onEditor(item);}}),
      btn('删除',{role:'menuitem',className:'rtl-danger',onClick:()=>{close();onDelete([item]);}})));
  }

  function DeleteDialog({items,inUse,onCancel,onRemove,afterDelete,notify}) {
    const dialog=React.useRef(null),pending=React.useRef(false);
    const [busy,setBusy]=React.useState(false),[error,setError]=React.useState('');
    React.useLayoutEffect(()=>showTemplateDialog(dialog.current),[]);
    const many=items.length>1;
    async function commit() {
      if(pending.current)return;
      pending.current=true;setBusy(true);
      try {
        await onRemove(items.map(t=>t.id));
        afterDelete();
        notify(many?'已删除 '+items.length+' 个模板':'已删除「'+items[0].name+'」');
      } catch(e) { setError(e.message); }
      finally { pending.current=false;setBusy(false); }
    }
    return h('dialog',{className:'lib-dialog rtl-delete-dialog',ref:dialog,'aria-labelledby':'rtl-delete-title','aria-describedby':'rtl-delete-info',
      onCancel:e=>{e.preventDefault();if(!pending.current)onCancel();}},
      h('header',{className:'lib-head'},h('h2',{id:'rtl-delete-title'},many?'删除选中的 '+items.length+' 个模板？':'删除模板「'+items[0].name+'」？')),
      h('p',{id:'rtl-delete-info'},'删除后不可恢复。',inUse?'其中有模板正在当前报告中使用，删除后将同时取消使用。':''),
      error&&h('p',{role:'alert',className:'rtl-danger'},error),
      h('footer',{className:'lib-foot'},btn('取消',{className:'lib-btn',autoFocus:true,disabled:busy,onClick:onCancel}),
        btn(many?'删除 '+items.length+' 个':'删除',{className:'lib-btn rtl-destructive',disabled:busy,onClick:commit})));
  }

  function Card({item,model,onApply,onCancel,onPreview,onProgress,onEditor,onDelete,checked,setChecked,selecting,category,query,favorites,showMine,onFavorite}) {
    const {name,status}=item, ready=status==='ready', used=model.draft.tpl===item.id;
    const target=React.useRef(null);
    const match=query&&name.toLocaleLowerCase().indexOf(query);
    const title=query&&match>=0?[name.slice(0,match),h('mark',{key:'hit'},name.slice(match,match+query.length)),name.slice(match+query.length)]:name;
    const date=templateDate(item.updatedAt || item.uploadedAt);
    const go=()=>ready?onPreview(item):status==='review'?onEditor(item):status==='failed'?onDelete([item]):onProgress(item);
    const stateLabel=status==='review'?'解析完成，待确认':status==='failed'?(item.err||'解析失败'):stages[item.stage]||stages[0];
    return h('article',{...cardInteractions,className:'rtl-card',
      onClick:selecting ? event=>{
        if (!event.target.closest('.rtl-card-check')) setChecked(item.id);
      } : undefined,
      'data-template-id':item.id,'data-checked':checked,'data-used':used,'data-status':status},
      h('div',{className:'rtl-cover',ref:target},h(Paper,{item}),
        btn(null,{className:'rtl-cover-hit',inert:selecting,'aria-label':(ready?'预览模板':status==='review'?'确认解析结果':status==='failed'?'删除模板':'查看解析进度')+'「'+name+'」',onClick:go}),
        ready&&used&&h('span',{className:'rtl-state-badge'},'✓ 已使用'),
        ready&&item.isNew&&!used&&h('span',{className:'rtl-state-badge'},'New'),
        (!item.official||favorites)&&h('input',{type:'checkbox',className:'rtl-card-check',checked,'aria-label':'勾选 '+name,onChange:()=>setChecked(item.id)}),
        ready&&h('div',{className:'rtl-card-tools',inert:selecting},
          btn(item.fav?'★':'☆',{className:'rtl-card-tool rtl-favorite',title:item.fav?'取消收藏':'收藏','aria-label':item.fav?'取消收藏':'收藏','aria-pressed':item.fav,onClick:()=>onFavorite(item)})),
        ready?h('div',{className:'rtl-actions',inert:selecting},
          btn(used?h(React.Fragment,null,h('span',{className:'rtl-used-idle'},'✓ 已使用'),h('span',{className:'rtl-used-active'},'取消选择')):'使用模板',
            {className:'lib-btn '+(used?'rtl-cancel':'lib-primary'),onClick:()=>used?onCancel():onApply(item,target.current?.querySelector('.rtl-paper'))}),
          btn('预览',{className:'lib-btn',onClick:()=>onPreview(item)})):
          h('div',{className:'rtl-processing',inert:selecting},h('span',null,stateLabel),
            status==='processing'?h(React.Fragment,null,h('b',null,(item.pct||0)+'%'),h('progress',{max:100,value:item.pct||0,'aria-label':stateLabel})):
              btn(status==='review'?'去确认':'删除',{className:'lib-btn '+(status==='review'?'lib-primary':'rtl-danger'),onClick:go}))),
      h('div',{className:'rtl-title'},h('h3',{title:name},title),
        ready&&!item.official&&!selecting&&h(More,{item,onEditor,onDelete})),
      h('div',{className:'rtl-meta'},ready?h(React.Fragment,null,
        h(CategoryTag,{item,category,showMine}),
        date && h(React.Fragment,null,(item.updatedAt?'更新于 ':'上传于 ')+date,h(Divider)),
        item.outline.chapters.length+' 章'):
        status==='review'?h(React.Fragment,null,'待确认',h(Divider),'确认后可使用'):status==='failed'?'解析失败':item.file?.name));
  }

  return function TemplateLibrary({model,onApply,onCancel,onUpload,onPreview,onEditor,onProgress,onRemove,notify}) {
    const [tab,setTab]=React.useState('mine'),[category,setCategory]=React.useState('全部');
    const [source,setSource]=React.useState('全部');
    const [orders,setOrders]=React.useState({mine:'default',official:'default',favorites:'favoritedAt'}),[query,setQuery]=React.useState('');
    const [selected,setSelected]=React.useState([]),[deleting,setDeleting]=React.useState(null),[drag,setDrag]=React.useState(false);
    const tabRefs=React.useRef({}),search=React.useRef(null),grid=React.useRef(null);
    const mine=tab==='mine',favorites=tab==='favorites',order=orders[tab],needle=query.trim().toLocaleLowerCase();
    const custom=model.templates.filter(t=>!t.official),saved=model.templates.filter(t=>t.fav);
    const counts={mine:custom.length,official:model.templates.length-custom.length,favorites:saved.length};
    const empty=favorites && saved.length===0 && !needle;
    const filters=favorites?['全部','我的','官方']:['全部',...TEMPLATE_CATEGORIES];
    const sortOptions=favorites?[{value:'favoritedAt',label:'收藏时间'}]:
      [{value:'default',label:mine?'上传时间':'默认'},{value:'favorite',label:'收藏优先'}];
    sortOptions.push({value:'recent',label:'最近使用'});
    const list=sortTemplateLibrary((favorites?saved:model.templates).filter(item=>{
      if (!item.name.toLocaleLowerCase().includes(needle)) return false;
      if (favorites) return source==='全部' || item.official===(source==='官方');
      return mine ? !item.official : item.official && (category==='全部'||item.cat===category);
    }),order);
    function viewTemplates(key){
      setCategory('全部');setSource('全部');changeTab(key);
      tabRefs.current[key]?.focus();
    }
    function noTemplates(){
      if (needle) {
        const matching=model.templates.filter(item=>item.name.toLocaleLowerCase().includes(needle));
        const target=favorites&&matching.some(t=>t.fav)?'favorites':matching.some(t=>t.official)?'official':'mine';
        const count=matching.filter(item=>target==='favorites'?item.fav:item.official===(target==='official')).length;
        return h('wb-empty',{pose:'seek',heading:count?'当前范围内没有匹配的模板':'没有找到与「'+query.trim()+'」相关的模板',
          note:count?'「'+tabs[target]+'」中有 '+count+' 个匹配的模板。':'试试模板名称中的其他关键词。'},
          count>0&&btn('查看'+tabs[target],{'data-primary':'',onClick:()=>viewTemplates(target)}),
          btn('清除搜索',{'data-link':count?'':undefined,onClick:clearSearch}));
      }
      if (empty) return h('wb-empty',{pose:'star',heading:'还没有收藏的模板',
        note:'点击模板卡片右上角的星标，收藏的模板会出现在这里。'},
        btn('查看官方模板',{'data-primary':'',onClick:()=>viewTemplates('official')}));
      if (mine) {
        const {onClick,...drop}=uploadProps;
        return h('div',{className:'rtl-empty-upload','data-over':drag,...drop},
          h('wb-empty',{pose:'listen',heading:drag?'松开即可上传':'还没有自己的模板',
            note:'上传或拖入 Word、Markdown、JSON 或 TXT 文件，单个不超过 50 MB。'},
            btn('上传模板',{'data-primary':'',onClick}),btn('查看官方模板',{'data-link':'',onClick:()=>viewTemplates('official')})));
      }
      const hasOthers=counts[tab]>0;
      return h('wb-empty',{pose:favorites?'star':hasOthers?'sift':'listen',
        heading:favorites?(source==='我的'?'还没有收藏自己的模板':'还没有收藏官方模板'):'该分类暂无模板'},
        hasOthers?btn('清除筛选',{onClick:()=>viewTemplates(tab)}):btn('查看我的模板',{onClick:()=>viewTemplates('mine')}));
    }
    const selectedItems=(favorites?saved:custom).filter(t=>selected.includes(t.id));

    async function unfavorite(items,batch=false) {
      const records=items.map(({id,favAt})=>({id,favAt}));
      const ids=new Set(records.map(record=>record.id));
      const cards=[...grid.current.children].filter(card=>ids.has(card.dataset.templateId));
      if (cards.some(card=>card.inert)) return;
      const effects=[];
      try {
        for (const card of cards) {
          card.inert=true;
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            effects.push(card.animate({opacity:[1,0]},{duration:180,fill:'forwards'}));
          }
        }
        await Promise.allSettled(effects.map(effect=>effect.finished));
        await model.setFavorites(records,false);
        setSelected(previous=>previous.filter(id=>!ids.has(id)));
        const message=batch?'已取消收藏 '+items.length+' 个模板':'已取消收藏「'+items[0].name+'」';
        notify(h('span',{className:'rtl-favorite-notice','data-duration':4000},
          h('span',{'aria-hidden':true},'✓'),message,btn('撤销',{onClick:async()=>{
            notify('');
            try { await model.setFavorites(records,true); }
            catch(error) { notify(error.message); }
          }})));
      } catch(error) { notify(error.message); }
      finally {
        effects.forEach(effect=>effect.cancel());
        cards.forEach(card=>card.inert=false);
      }
    }
    function changeTab(key){setTab(key);setSelected([]);setDrag(false);}
    function clearSearch(){
      setQuery('');
      (favorites&&!saved.length?tabRefs.current.favorites:search.current)?.focus();
    }
    function toggle(id){setSelected(ids=>ids.includes(id)?ids.filter(i=>i!==id):[...ids,id]);}
    const uploadProps={onClick:()=>onUpload(),onDragOver:e=>{if([...e.dataTransfer.types].includes('Files')){e.preventDefault();e.dataTransfer.dropEffect='copy';setDrag(true);}},
      onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))setDrag(false);},
      onDrop:e=>{e.preventDefault();setDrag(false);const files=e.dataTransfer.files;if(files.length>1)notify('一次导入一个模板，已选取第一个文件');if(files.length)onUpload(files[0]);}};
    const clearDeleted=()=>{
      const removed=new Set(deleting.map(t=>t.id));setSelected(ids=>ids.filter(id=>!removed.has(id)));setDeleting(null);
    };
    return h('section',{className:'rtl-library lib-panel','aria-label':'模板库'},
      h('header',{className:'rtl-heading'},h('h2',{tabIndex:-1,className:'rt-library-heading'},'模板库')),
      h('div',{className:'rtl-tabs',role:'tablist','aria-label':'模板来源'},tabKeys.map(key=>btn(tabs[key]+(model.loaded?'·'+counts[key]:''),
        {role:'tab',id:'rtl-tab-'+key,'aria-controls':'rtl-results','aria-selected':tab===key,key,ref:el=>tabRefs.current[key]=el,tabIndex:tab===key?0:-1,
          onClick:()=>changeTab(key),onKeyDown:e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();
            const offset=e.key==='ArrowRight'?1:-1;
            const next=e.key==='Home'?tabKeys[0]:e.key==='End'?tabKeys.at(-1):tabKeys[(tabKeys.indexOf(tab)+offset+tabKeys.length)%tabKeys.length];
            changeTab(next);tabRefs.current[next].focus();}}))),
      h('div',{id:'rtl-results',role:'tabpanel','aria-labelledby':'rtl-tab-'+tab,className:'rtl-results'},
        !empty&&h('div',{className:'rtl-toolbar'},!mine&&
          h('div',{className:'rtl-categories',role:'group','aria-label':favorites?'收藏来源':'官方模板分类'},filters.map(cat=>
            btn(cat,{key:cat,'aria-pressed':(favorites?source:category)===cat,onClick:()=>favorites?setSource(cat):setCategory(cat)}))),
          h('div',{className:'rtl-filter library-filter-controls',role:'group','aria-label':'模板筛选'},
            h(LibrarySelect,{label:'模板排序',value:order,hideHeading:true,
              onValueChange:value=>setOrders(previous=>({...previous,[tab]:value})),
              options:sortOptions}),
            h('div',{className:'rtl-search'},
              h('input',{className:'lib-field',type:'search',ref:search,value:query,placeholder:'搜索模板名称','aria-label':'搜索模板',onChange:e=>setQuery(e.target.value)}),
              query&&btn('×',{'aria-label':'清除搜索',onClick:clearSearch})))),
        model.loadError&&h('wb-empty',{pose:'cut',size:model.loaded?'inline':undefined,
          heading:model.loaded?'刷新失败，保留上次加载的模板。':'模板列表加载失败'},
          btn('重新加载',{onClick:model.retry})),
        !model.loaded?!model.loadError&&h('div',{className:'rtl-grid',role:'status','aria-label':'正在加载模板'},h('wb-skeleton',{layout:'templates'})):
          !list.length?noTemplates():h('div',{className:'rtl-grid',ref:grid,key:tab,'data-selecting':selectedItems.length>0},
          mine&&btn(h(UploadPrompt,{dragging:drag,compact:true}),
            {className:'rtl-upload-card','aria-label':'上传模板','data-over':drag,...uploadProps}),
          list.map(item=>h(Card,{key:item.id,item,model,onApply,onCancel,onEditor,onProgress,onPreview,onDelete:setDeleting,checked:selected.includes(item.id),setChecked:toggle,selecting:selectedItems.length>0,
            favorites,showMine:favorites&&source!=='我的',category:favorites?'全部':category,query:needle,
            onFavorite:favorites?item=>unfavorite([item]):model.favorite})))),
      (mine||favorites)&&selectedItems.length>0&&h('div',{className:'rtl-batch',role:'group','aria-label':'批量操作'},h('span',{className:'rtl-batch-label'},h('span',{'aria-hidden':true},'✓'),h('span',null,'已选 ',h('b',null,selectedItems.length),' 个模板')),
        btn('取消选择',{className:'lib-btn',onClick:()=>setSelected([])}),
        favorites?btn(h(Star,{filled:true}),{className:'lib-btn rtl-unfavorite',onClick:()=>unfavorite(selectedItems,true)},'取消收藏'):
          btn(h('svg',{'aria-hidden':true,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'},h('path',{d:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6m4-6v6'})),{className:'lib-btn rtl-destructive',onClick:()=>setDeleting(selectedItems)},'删除')),
      deleting&&h(DeleteDialog,{items:deleting,inUse:deleting.some(t=>t.id===model.draft.tpl),onCancel:()=>setDeleting(null),onRemove,afterDelete:clearDeleted,notify}));
  };
}
