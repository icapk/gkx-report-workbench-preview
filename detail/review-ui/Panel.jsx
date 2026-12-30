import React from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { ConfirmedOutline } from './ConfirmedOutline.jsx';
import { ReportGraph, ReviewTask } from './ReportGraph.jsx';
import { useReviewControls } from './ReviewProgress.jsx';
import { Select } from './arco.js';

const changeStates=[
  {value:'all',label:'全部状态'},
  {value:'active',label:'生效中'},
  {value:'undone',label:'已撤回'}
];

function WritingReview({review,cycle,openReport,inspect,card,hud,expanded,toggle}){
  const controls=useReviewControls(review,cycle,openReport,inspect);
  return <>
    <ReviewTask review={review} expanded={expanded} retry={()=>cycle.retry()} toggle={toggle}/>
    {createPortal(controls.hud,hud)}
    {createPortal(controls.metadata,card.querySelector('.cx'))}
    {createPortal(controls.progress,card)}
  </>;
}

window.GkxQualityUI = {
  mountChangeFilters(host,onChange) {
    host.classList.add('qa-arco');
    const root=createRoot(host);
    // The native dialog is in the top layer. Keep the popups and Escape handling inside it.
    const props={
      getPopupContainer:()=>host,
      onKeyDown(event) {
        if(event.key==='Escape'&&event.currentTarget.getAttribute('aria-expanded')==='true')event.preventDefault();
      }
    };
    return {
      render(status) {
        root.render(<>
          <Select {...props} className="change-state" aria-label="修改状态"
            options={changeStates} value={status} onChange={onChange}/>
        </>);
      },
      unmount(){root.unmount();}
    };
  },
  mountConfirmedOutline(host,outline,initialOpen,onToggle) {
    const root=createRoot(host);
    root.render(<ConfirmedOutline outline={outline} initialOpen={initialOpen} onToggle={onToggle}/>);
    return ()=>root.unmount();
  },
  mountWritingReview(step, hud, card, cycle, openReport, reveal, onState) {
    const root=createRoot(step);
    let expanded=false;
    function inspect() { expanded=true;reveal();draw(cycle.get()); }
    function draw(s) {
      onState(s,expanded);
      step.toggleAttribute('data-open',expanded);
      step.toggleAttribute('data-run',s.phase==='reviewing');
      root.render(<WritingReview review={s} {...{card,hud,cycle,openReport,inspect,expanded}}
        toggle={()=>{expanded=!expanded;draw(cycle.get());}}/>);
    }
    const unsubscribe=cycle.subscribe(draw);
    return {inspect,unmount(){unsubscribe();root.unmount();}};
  },
  mountReportGraph(host,report,cycle,openReport,writing) {
    host.classList.add('qa-arco');
    const root=createRoot(host);
    root.render(<ReportGraph report={report} cycle={cycle} openReport={openReport} writing={writing}/>);
    return ()=>root.unmount();
  }
};
