import {findTemplateSlots} from './report-template-state.js?v=68da91ca8934';
import {createTemplateBrowser} from './report-template-browser.js?v=7547fae62d25';

const focusable = 'button:not(:disabled),input:not(:disabled),[tabindex="0"]';

export function createTemplatePanel(React) {
  const h = React.createElement;

  const TemplateBrowser = createTemplateBrowser(React);

  return function TemplatePanel({model, onApply, onCancel}) {
    const {draft, templates, dispatch} = model;
    const {tplMode, panelOpen, narrow} = draft;
    const visible = tplMode && draft.view === 'home';
    const opened = visible && panelOpen;
    const modal = opened && narrow;
    const panel = React.useRef(null);
    const search = React.useRef(null);
    const trigger = React.useRef(null);
    const [scrolled,setScrolled] = React.useState(false);
    const [query,setQuery] = React.useState('');
    const [width,setWidth] = React.useState(400);
    const drag = React.useRef(null);
    const searchFirst = React.useRef(false);
    const count = draft.tpl ? findTemplateSlots(draft.prompt).length : 0;
    const notify = action => dispatch({type:action});
    function fold(reason) {
      notify('COLLAPSE_PANEL');
      if (reason === 'escape') {
        panel.current?.closest('.template-workspace')?.querySelector('textarea[aria-label="报告需求"]')?.focus({preventScroll:true});
      } else {
        trigger.current?.focus({preventScroll:true});
      }
    }

    React.useLayoutEffect(() => {
      if (!opened) {
        searchFirst.current = false;
        return;
      }
      if (!searchFirst.current) {
        search.current?.focus({preventScroll:true});
        searchFirst.current = true;
      }
    },[opened]);

    React.useEffect(() => {
      const main = trigger.current?.closest('.template-workspace')?.querySelector('[data-node-id="1:69"]');
      if (!visible || !main) return;
      const update = () => setScrolled(main.scrollTop > 8);
      update();
      main.addEventListener('scroll',update,{passive:true});
      return () => main.removeEventListener('scroll',update);
    },[visible]);

    React.useEffect(() => {
      if (!opened) return;
      function keydown(event) {
        if (event.defaultPrevented || event.isComposing || event.target.closest?.('[role="menu"],[role="listbox"],[aria-haspopup][aria-expanded="true"]')) return;
        if (document.querySelector('dialog[open],[role="dialog"][aria-modal="true"]:not(.rt-panel-layer),[data-radix-popper-content-wrapper]')) return;
        if (event.key === 'Escape') {
          if (event.target === search.current && query) {
            event.preventDefault(); setQuery(''); return;
          }
          event.preventDefault();
          fold('escape');
        } else if (modal && event.key === 'Tab') {
          const targets = [...panel.current.querySelectorAll(focusable)].filter(el => el.tabIndex >= 0 && el.getClientRects().length && !el.closest('[inert]'));
          const active = document.activeElement;
          const next = event.shiftKey ? targets.at(-1) : targets[0];
          if (next && (!targets.includes(active) || active === (event.shiftKey ? targets[0] : targets.at(-1)))) {
            event.preventDefault();
            next.focus();
          }
        }
      }
      document.addEventListener('keydown',keydown);
      return () => document.removeEventListener('keydown',keydown);
    });

    function limitWidth(proposed) {
      const host = panel.current?.closest('.template-workspace');
      if (!host) return 400;
      const sidebar = host.querySelector('#writing-project-panel');
      const sideWidth = sidebar?.getClientRects().length ? 248 : 0;
      const max = Math.max(340, Math.min(560,host.clientWidth - sideWidth - 560));
      return Math.min(max,Math.max(340,proposed));
    }

    function changeWidth(proposed) {
      const value = limitWidth(proposed);
      setWidth(value);
      panel.current?.closest('.template-workspace')?.style.setProperty('--template-panel-width', value+'px');
    }

    function endDrag() {
      const host = panel.current?.closest('.template-workspace');
      if (host) delete host.dataset.resizingTemplate;
      drag.current = null;
    }
    React.useLayoutEffect(() => {
      const host = panel.current?.closest('.template-workspace');
      if (!host || !opened || narrow) return;
      const observer = new ResizeObserver(() => changeWidth(width));
      observer.observe(host);
      return () => { observer.disconnect(); delete host.dataset.resizingTemplate; };
    },[opened,narrow,width]);

    React.useLayoutEffect(() => {
      if (!opened || narrow) return;
      const dock = panel.current;
      if (!dock.ownerDocument.querySelector(".cf-controls-host .cf-demo-panel")) return;
      const root = dock.ownerDocument.documentElement;
      // The floating console lives outside this grid. Follow the actual track
      // edge throughout its opening transition and during a manual resize.
      const alignConsole = () => root.style.setProperty('--rt-console-inset',
        (root.clientWidth - dock.getBoundingClientRect().left + 12) + 'px');
      const observer = new ResizeObserver(alignConsole);
      alignConsole();
      observer.observe(dock);
      window.addEventListener('resize',alignConsole);
      return () => {
        observer.disconnect();
        window.removeEventListener('resize',alignConsole);
        root.style.removeProperty('--rt-console-inset');
      };
    },[opened,narrow]);

    if (!visible) return null;
    const tabButtons = h('button',{type:'button',id:'rt-tab-templates',role:'tab','aria-selected':true,
      'aria-controls':'rt-panel-body',onClick:()=>search.current?.focus({preventScroll:true})},
      '模板',h('small',null,templates.length));
    const buttonLabel = opened?'收起模板面板':count?'展开模板面板 · 还有 '+count+' 处待填写':'展开模板面板';

    return h(React.Fragment,null,
      modal && h('div',{className:'rt-backdrop','aria-hidden':true,onClick:()=>fold('button')}),
      h('div',{className:'rt-panel-layer',ref:panel,role:modal?'dialog':undefined,'aria-label':modal?'模板面板':undefined,
        'aria-modal':modal?true:undefined,'data-open':opened},
        h('aside',{id:'rt-template-panel',className:'rt-sheet','aria-label':'模板面板','aria-hidden':!opened,inert:!opened},
          h('header',{className:'rt-panel-head'},h('div',{className:'rt-tabs',role:'tablist','aria-label':'模板面板'},tabButtons),
            h('button',{type:'button',className:'rt-open-library',title:'在模板库中查看全部','aria-label':'在模板库中查看全部',onClick:model.openLibrary},
              h('svg',{viewBox:'0 0 20 20',width:16,height:16,fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
                h('path',{d:'M11.5 4H16v4.5m0-4.5-5 5M8.5 16H4v-4.5m0 4.5 5-5'})))),
          h('div',{id:'rt-panel-body',className:'rt-body',role:'tabpanel','aria-labelledby':'rt-tab-templates'},
            h(TemplateBrowser,{model,query,setQuery,searchRef:search,onApply,onCancel}))),
        opened && !narrow && h('div',{className:'rt-resize',role:'separator',tabIndex:0,'aria-label':'调整模板面板宽度',
          'aria-orientation':'vertical','aria-valuemin':340,'aria-valuemax':560,'aria-valuenow':width,
          onDoubleClick:()=>changeWidth(400),onKeyDown:event=>{
            if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
            event.preventDefault();changeWidth(width+(event.key==='ArrowLeft'?16:-16));
          },onPointerDown:event=>{
            if (event.button!==0) return;
            const host = panel.current.closest('.template-workspace');
            drag.current={x:event.clientX,width:panel.current.getBoundingClientRect().width};
            host.dataset.resizingTemplate='true';
            event.currentTarget.setPointerCapture(event.pointerId);
          },onPointerMove:event=>{if (drag.current) changeWidth(drag.current.width + drag.current.x-event.clientX);},
          onPointerUp:endDrag,onLostPointerCapture:endDrag,onPointerCancel:endDrag}),
        h('button',{type:'button',className:'rt-panel-toggle',ref:trigger,'aria-controls':'rt-template-panel','aria-expanded':opened,
          'aria-label':buttonLabel,title:opened?'收起模板面板（Esc）':buttonLabel,
          'data-scroll':!opened&&scrolled,'data-pending':!opened&&count>0,onClick:()=>opened?fold('button'):notify('OPEN_PANEL')},
          h('i',{'aria-hidden':true},h('span',{className:'rt-glyph-open'}),h('span',{className:'rt-glyph-closed'})))));
  };
}
