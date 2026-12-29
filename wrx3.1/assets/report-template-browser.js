import {cardInteractions,createTemplateUI} from './report-template-ui.js?v=1229f3ebe44e';
import {skillNodes} from './report-template-data.js?v=dfea1727ba97';
import {createPreviewParts} from './report-template-preview.js?v=25d656f6d3ab';
import {TEMPLATE_CATEGORIES, WORD_ENDING} from './report-template-data.js?v=dfea1727ba97';
import {favoriteTemplates, sortPanelMine} from './report-template-state.js?v=05ae835292f5';

const stages = ['上传中','解析文档结构','生成大纲','配置技能','生成提示词'];
const numbers = '零一二三四五六七八九';
function ordinal(n) {
  if (n<10) return numbers[n];
  if (n>=100) return String(n);
  return (n>=20?numbers[Math.floor(n/10)]:'')+'十'+(n%10?numbers[n%10]:'');
}
const phase = item => stages[item.stage] || stages[0];
const scrollBehavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

const glyphs = {
  preview:'M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7-10-7-10-7z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  search:'M16.5 10.5a6 6 0 1 1-12 0 6 6 0 0 1 12 0z M15 15l5 5',
  next:'m9 5 7 7-7 7', down:'m5 9 7 7 7-7', clear:'m6 6 12 12M6 18 18 6'
};

export function createTemplateBrowser(React) {
  const h = React.createElement;
  const {SkillTag} = createPreviewParts(React);
  const {Usage,CategoryTag,FavoriteButton,FileIcon} = createTemplateUI(React);
  function Icon({type}) {
    return h('svg',{viewBox:'0 0 24 24',width:14,height:14,fill:'none',stroke:'currentColor',
      strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:glyphs[type]}));
  }

  function Section({name, count, open, toggle, children}) {
    const id = React.useId();
    return h('section',{className:'rt-group','data-section':name},
      h('div',{className:'rt-group-head'},h('h3',null,h('button',{type:'button','aria-expanded':open,'aria-controls':id,onClick:toggle},
        name,h('small',null,'· '+count),h(Icon,{type:'down'})))),
      h('div',{className:'rt-section-body',id,'data-open':open,inert:!open},h('div',null,children)));
  }

  function Highlight({name,query}) {
    if (!query) return name;
    const parts = [];
    const value = name.toLocaleLowerCase();
    let start = 0;
    for (let at = value.indexOf(query); at !== -1; at = value.indexOf(query,start)) {
      parts.push(name.slice(start,at),h('mark',{key:at},name.slice(at,at+query.length)));
      start = at+query.length;
    }
    return [...parts,name.slice(start)];
  }

  function Snapshot({item}) {
    const outline = item.outline;
    if (!outline || ['processing','failed'].includes(item.status)) {
      return h('div',{className:'rt-paper rt-skeleton','aria-hidden':true},[0,1,2,3,4].map(n=>h('i',{key:n})));
    }
    return h('div',{className:'rt-paper','aria-hidden':true},h('b',null,outline.title.name),
      outline.chapters.slice(0,3).map((chapter,i)=>h('div',{key:chapter.id},
        h('strong',null,ordinal(i+1)+'、'+chapter.name),h('i'),h('i'))));
  }

  function stateAction(item,model) {
    if (item.status==='processing') return () => model.openProgress(item);
    if (item.status==='review') return () => model.openEditor(item);
    if (item.status==='failed') return () => model.removeFailed(item);
  }

  function Carousel({items,model,visible,onApply,onCancel}) {
    const track = React.useRef(null);
    const [edges,setEdges] = React.useState({left:false,right:false});
    const previousCards = React.useRef(null);
    const [arrival,setArrival] = React.useState(null);
    React.useLayoutEffect(()=>{
      if (visible && model.loaded) track.current.scrollTo({left:0,behavior:'instant'});
    },[visible,model.loaded]);
    React.useLayoutEffect(()=>{
      if (!model.loaded) return;
      const previous = previousCards.current;
      previousCards.current = new Map(items.map(item=>[item.id,item.status==='ready' && item.isNew ? 'new' : item.status]));
      if (!previous) return;
      const inserted = items.find(item=>
        (item.status==='processing' && !previous.has(item.id)) ||
        (item.status==='ready' && item.isNew && previous.get(item.id)!=='new'));
      if (!inserted) return;
      setArrival({id:inserted.id,status:inserted.status});
    },[items,model.loaded]);
    React.useLayoutEffect(()=>{
      if (!arrival) return;
      // Scroll after React has placed the arriving card and the browser has recalculated snap positions.
      const frame=requestAnimationFrame(()=>track.current?.scrollTo({left:0,behavior:scrollBehavior()}));
      return ()=>cancelAnimationFrame(frame);
    },[arrival]);
    // Keep a newly confirmed card visible even when several other jobs are still processing.
    const first = items.find(item=>item.id===arrival?.id && item.status===arrival.status &&
      (item.status==='processing' || item.isNew));
    const visibleItems = first ? [first,...items.filter(item=>item!==first)] : items;
    React.useLayoutEffect(()=>{
      const element = track.current;
      function measure() {
        const left = element.scrollLeft>1;
        const right = element.scrollWidth-element.clientWidth-element.scrollLeft>1;
        setEdges(current => current.left===left && current.right===right ? current : {left,right});
      }
      const observer = new ResizeObserver(measure);
      observer.observe(element);
      measure();
      element.addEventListener('scroll',measure,{passive:true});
      return () => { observer.disconnect(); element.removeEventListener('scroll',measure); };
    },[items.length]);
    function page(direction) {
      track.current.scrollBy({left:direction*Math.max(142,Math.floor(track.current.clientWidth/142)*142),behavior:scrollBehavior()});
    }
    function card(item) {
      const ready = item.status==='ready', selected = model.draft.tpl===item.id;
      const badge = {processing:(item.pct || 0)+'%',review:'待确认',failed:'失败',ready:!selected&&item.isNew?'New':''}[item.status];
      const hint = {processing:phase(item),review:'点击确认解析结果',failed:'未能识别文档结构'}[item.status];
      const activate = ready ? event => selected?onCancel():onApply(item,event.currentTarget.closest('.rt-thumbnail').querySelector('.rt-paper')) : stateAction(item,model);
      return h('article',{...cardInteractions,key:item.id,className:'rt-thumbnail','data-status':item.status,'data-selected':selected,title:item.name},
        h('div',{className:'rt-thumb'},h(Snapshot,{item}),
          ready&&h(FavoriteButton,{item,onFavorite:model.favorite,className:'rt-mini-favorite'}),
          badge&&h('span',{className:'rt-card-badge'},badge),
          item.status==='processing'&&h('div',{className:'rt-card-progress',role:'progressbar','aria-label':'解析进度','aria-valuenow':item.pct || 0,'aria-valuemin':0,'aria-valuemax':100},h('i',{style:{width:(item.pct || 0)+'%'}}))),
        h('button',{type:'button',className:'rt-card-hit','aria-label':(ready?(selected?'取消使用':'使用模板'):item.status==='failed'?'移除失败模板':hint)+'「'+item.name+'」',onClick:activate}),
        ready&&h('div',{className:'rt-card-actions'},h('button',{type:'button',onClick:activate},selected?'取消使用':'使用'),
          h('button',{type:'button',title:'预览','aria-label':'预览「'+item.name+'」',onClick:()=>model.openPreview(item)},h(Icon,{type:'preview'}))),
        h('div',{className:'rt-thumbnail-name'},h('b',{title:item.name},item.name),ready&&h('small',{onClick:activate},h(Usage,{item,selected}))),
        hint&&h('small',{className:'rt-card-hint'},hint));
    }
    return h('div',{className:'rt-carousel','data-left':edges.left,'data-right':edges.right},
      h('div',{className:'rt-thumbnail-list',ref:track},visibleItems.length ? visibleItems.map(card) :
        h('wb-empty',{pose:'listen',size:'inline',heading:'还没有自己的模板'},h('button',{type:'button',onClick:model.openLibrary},'去模板库上传'))),
      ['left','right'].map(dir=>edges[dir]&&h('button',{key:dir,type:'button',className:'rt-page-arrow','data-dir':dir,
        'aria-label':dir==='left'?'向左':'向右',onClick:()=>page(dir==='left'?-1:1)},h(Icon,{type:'next'}))));
  }

  function Outline({item,skills}) {
    const {chapters,ending} = item.outline;
    return h('div',{className:'rt-outline'},[...chapters,ending].map((node,i)=>{
      return h('div',{className:'rt-outline-line',key:node.id},h('span',null,
        (i<chapters.length?ordinal(i+1)+'、':'')+node.name,node.children?.length>0&&h('small',null,node.children.length+' 个小节')),
        h(SkillTag,{id:node.skill,skills}));
    }));
  }

  function Row({item,section,category,query,expanded,toggle,hot,model,onApply,onCancel}) {
    const row = React.useRef(null);
    const id = React.useId();
    const {status,outline} = item, ready = status==='ready', review = status==='review';
    const selected = model.draft.tpl===item.id;
    const [retainDetail,setRetainDetail] = React.useState(false);
    const reveal = () => row.current?.scrollIntoView({block:'nearest',behavior:scrollBehavior()});
    React.useLayoutEffect(()=>{
      if (expanded) {
        setRetainDetail(true);
        if (scrollBehavior()==='instant') reveal();
      } else if (scrollBehavior()==='instant') setRetainDetail(false);
    },[expanded]);
    const prompt = item.prompt || '';
    let excerpt = prompt.endsWith(WORD_ENDING) ? prompt.slice(0,-WORD_ENDING.length) : prompt;
    if (review) {
      const nodes=skillNodes(outline);
      excerpt='解析完成：'+outline.chapters.length+' 个章节｜'+nodes.filter(n=>n.skill).length+' 个技能，确认后即可使用';
    } else if (status==='processing') excerpt=phase(item)+' '+(item.pct || 0)+'%';
    else if (status==='failed') excerpt='未能识别文档结构';
    const use = event=>selected?onCancel():onApply(item,event.currentTarget.closest('.rt-row').querySelector('.rt-outline'));
    const trigger = ready?toggle:stateAction(item,model);
    return h('div',{className:'rt-row',ref:row,'data-active':expanded,'data-hot':hot,'data-template-id':item.id},
      h('div',{className:'rt-item-shell'},
        h('button',{type:'button',className:'rt-item','aria-expanded':ready?expanded:undefined,'aria-controls':ready?id:undefined,onClick:trigger},
          review?h('i',{className:'rt-review-icon','aria-hidden':true},'!'):h(FileIcon,{item,badge:section!=='fav'}),
          h('span',{className:'rt-row-copy'},
            h('span',{className:'rt-row-title'},h('b',{title:item.name},h(Highlight,{name:item.name,query})),
              h(CategoryTag,{item,category,showMine:section==='fav'}),
              ready&&h(Usage,{item,selected})),
            h('small',{title:excerpt},excerpt))),
        review&&h('button',{type:'button',className:'rt-review-action',onClick:trigger},'去确认')),
      ready&&h('div',{className:'rt-row-detail',id,'data-open':expanded,'aria-hidden':!expanded,inert:!expanded,
        onTransitionEnd:event=>{
          if (event.target!==event.currentTarget || event.propertyName!=='grid-template-rows') return;
          if (expanded) reveal();
          else setRetainDetail(false);
        }},h('div',null,(expanded || retainDetail)&&h('div',{className:'rt-actions'},h(Outline,{item,skills:model.skillCatalog || []}),
        h('div',{className:'rt-row-actions'},h('button',{type:'button',className:'lib-btn '+(selected?'rt-remove-use':'lib-primary'),onClick:use},selected?'取消使用':'使用模板'),
          h('button',{type:'button',className:'lib-btn',onClick:()=>model.openPreview(item)},h(Icon,{type:'preview'}),'完整预览'),
          h(FavoriteButton,{item,onFavorite:model.favorite,className:'rt-action-link',label:true}))))));
  }

  return function TemplateBrowser({model,query,setQuery,searchRef,onApply,onCancel}) {
    const [closed,setClosed] = React.useState({});
    const [expanded,setExpanded] = React.useState(null);
    const [category,setCategory] = React.useState('全部');
    const [showAll,setShowAll] = React.useState(false);
    const [cursor,setCursor] = React.useState(null);
    const host = React.useRef(null);
    const search = query.trim().toLocaleLowerCase();
    const all = model.templates, mine = React.useMemo(()=>sortPanelMine(all),[all]);
    const official = all.filter(item=>item.official);
    const searchGroups = [['qm','我的模板',mine],['qo','官方模板',official]].map(([key,name,items])=>[key,name,items.filter(t=>t.name.toLocaleLowerCase().includes(search))]);
    const candidates = searchGroups.flatMap(([key,,items])=>closed[key]?[]:items.filter(t=>t.status==='ready'));
    const target = candidates.find(t=>t.id===cursor) || candidates[0];
    function change(value) {setQuery(value);setCursor(null);setExpanded(null);}
    function keydown(e) {
      if (!search || e.nativeEvent.isComposing) return;
      if (e.key==='Escape') {e.preventDefault();e.stopPropagation();change('');return;}
      if (!target) return;
      if (e.key==='Enter') {
        e.preventDefault();
        if (target.id!==model.draft.tpl) onApply(target,host.current.querySelector('.rt-row[data-hot=true] .rt-file'));
      } else if (['ArrowDown','ArrowUp'].includes(e.key)) {
        e.preventDefault();
        const i = candidates.indexOf(target) + (e.key==='ArrowDown'?1:-1);
        const next = candidates[Math.max(0,Math.min(i,candidates.length-1))];
        setCursor(next.id);
        host.current.querySelector('[data-template-id="'+CSS.escape(next.id)+'"]')?.scrollIntoView({block:'nearest'});
      }
    }
    function section(key,name,count,body) {
      return h(Section,{key,name,count,open:!closed[key],toggle:()=>setClosed(prev=>({...prev,[key]:!prev[key]}))},body);
    }
    function rows(key,items) {
      return items.map(item=>{
        const rowId=key+'|'+item.id;
        return h(Row,{key:item.id,item,section:key,category:key==='off'?category:'全部',query:search,model,hot:!!search&&target?.id===item.id,
          expanded:expanded===rowId,toggle:()=>setExpanded(expanded===rowId?null:rowId),onApply,onCancel});
      });
    }
    const pending=mine.filter(t=>t.status==='review'), favorites=favoriteTemplates(all.filter(t=>t.status==='ready'));
    const filtered=category==='全部'?official:official.filter(t=>t.cat===category);
    const groups = search ? searchGroups.filter(([, ,items])=>items.length).map(([key,name,items])=>section(key,name,items.length,rows(key,items))) : [
      section('mine','我的模板',mine.length,h(Carousel,{items:mine,model,visible:model.draft.panelOpen && !closed.mine,onApply,onCancel})),
      ...[['pending','待你确认',pending],['fav','我的收藏',favorites]].filter(([, ,items])=>items.length)
        .map(([key,name,items])=>section(key,name,items.length,rows(key,items))),
      section('off','官方模板',official.length,h(React.Fragment,null,
        h('div',{className:'rt-categories','aria-label':'官方模板分类'},['全部',...TEMPLATE_CATEGORIES].map(name=>
          h('button',{type:'button',key:name,'aria-pressed':category===name,onClick:()=>{setCategory(name);setShowAll(false);setExpanded(null);}},name))),
        filtered.length?rows('off',showAll?filtered:filtered.slice(0,5)):
          h('wb-empty',{pose:'sift',size:'rail',heading:'该分类暂无模板'},
            h('button',{type:'button',onClick:()=>setCategory('全部')},'清除筛选')),filtered.length>5&&h('button',{type:'button',className:'rt-show-more','aria-expanded':showAll,
          onClick:()=>setShowAll(!showAll)},showAll?'收起':'展开其余 '+(filtered.length-5)+' 个',h(Icon,{type:'down'}))))];
    return h('div',{ref:host},h('div',{className:'rt-search-bar'},h('div',{className:'lib-field rt-search'},h(Icon,{type:'search'}),
      h('input',{ref:searchRef,type:'search',placeholder:'搜索模板名称','aria-label':'搜索模板',value:query,onKeyDown:keydown,onChange:e=>change(e.target.value)}),
      query&&h('button',{type:'button',className:'rt-clear-search','aria-label':'清空搜索',onClick:()=>{change('');searchRef.current.focus();}},h(Icon,{type:'clear'})))),
      model.loadError&&h('wb-empty',{pose:'cut',size:model.loaded?'inline':'compact',heading:model.loaded?'刷新失败，已保留上次结果':'模板列表加载失败'},
        h('button',{type:'button',onClick:model.retry},'重新加载')),
      !model.loaded?!model.loadError&&h('wb-skeleton',{layout:'rows',role:'status','aria-label':'正在加载模板'}):
        groups.length?groups:h('wb-empty',{pose:'seek',size:'compact',heading:'没有找到与「'+query.trim()+'」相关的模板'},
          h('button',{type:'button',onClick:()=>{change('');searchRef.current.focus();}},'清除搜索')));
  };
}
