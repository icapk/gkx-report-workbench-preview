import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import IconArrowLeft from '@arco-design/web-react/icon/react-icon/IconArrowLeft';
import { reviewChecks } from './reviewModel.js';
import { ConfirmedOutline } from './ConfirmedOutline.jsx';
import { ReportGraph, ReviewHud, ReviewTask } from './ReportGraph.jsx';
import { Badge, Button, Collapse, ConfigProvider, Descriptions, Dropdown, Menu, Select, Statistic, Tabs, Timeline } from './arco.js';
import IconDown from '@arco-design/web-react/icon/react-icon/IconDown';
import IconDownload from '@arco-design/web-react/icon/react-icon/IconDownload';
import MaterialDialog from './MaterialDialog.jsx';

const {rules, tabs, status} = window.GkxQR2Data;
const statusOptions=[{label:'全部状态',value:'all'},{label:'未解决',value:'open'},{label:'已解决',value:'resolved'}];
const ruleOptions=[{label:'全部规则',value:'all'},...rules.map(([value,label])=>({value,label}))];

function DownloadMenu({model, ops, run, busy}) {
  const [open,setOpen]=useState(false);
  const trigger=useRef(null);
  const {s,files}=model;
  function close() {setOpen(false);trigger.current?.focus();}
  const menu=<Menu className="qa-deliverables" selectable={false} onKeyDown={event=>{
    if (event.key==='Escape') {event.stopPropagation();close();}
  }} onClickMenuItem={key=>{
    close();
    void run('delivery',()=>key==='archive'?ops.archive(s):ops.download(s,key));
  }}>
    <Menu.ItemGroup title={'审查稿 '+s.version+' · Word'}>
      {files.map(([key,label])=><Menu.Item key={key} aria-label={'下载'+label}>{label}</Menu.Item>)}
    </Menu.ItemGroup>
    <Menu.Item key="archive">全部原稿及附件 <small>ZIP</small></Menu.Item>
  </Menu>;
  return <Dropdown trigger="click" position="bl" droplist={menu} popupVisible={open} onVisibleChange={setOpen}>
    <Button ref={trigger} className="qa-download-trigger" data-qa-files="" icon={<IconDownload/>} loading={busy.has('delivery')}
      aria-haspopup="menu" aria-expanded={open} onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();close();}}}>
      下载审查文件 <IconDown/>
    </Button>
  </Dropdown>;
}

function Standards({model}) {
  const {unresolved}=model;
  const categories = rules.map(([id,name,description])=>{
    const problems=unresolved.filter(issue=>issue.rule===id);
    const passed=problems.length===0;
    return {id,name,description,problems,label:passed?'通过':'未通过',tone:passed?'success':'warning',passed};
  });
  const passed=categories.filter(category=>category.passed).length;
  return <section className="qa-standards" aria-labelledby="qa-standards-title">
    <div className="qa-between"><h3 id="qa-standards-title">审查标准</h3>
      <span className="qa-rule-total">已通过 <strong>{passed}/{rules.length}</strong> 类</span></div>
    <ul className="qa-rule-list">{categories.map(({id,name,description,problems,label,tone})=>
      <li key={id} data-rule={id}>
        <div className="qa-between"><strong>{name}</strong>
          <Badge status={tone} text={problems.length ? label+' · '+problems.length+' 个问题' : label}/></div>
        <p className="qa-meta">{description}</p>
        {problems.length>0 && <ul className="qa-rule-problems" aria-label={name+'的未解决问题'}>
          {problems.map(issue=><li key={issue.id}>{issue.title}</li>)}
        </ul>}
      </li>)}</ul>
  </section>;
}

function Overview({model,ops,showIssues,supplement,run,busy}) {
  const {s,issues,unresolved,note}=model;
  const count=unresolved.length;
  const metrics=[['已审轮次',s.history.length],['涉及问题',issues.length],['已解决',issues.length-count],['待处理',count]];
  const heading = s.phase==='failed' ? `审查未通过，${count} 个问题待处理` : '审查通过，可交付';
  const handleInHeading = s.phase === 'failed' && count > 0;
  const link = handleInHeading ? '去处理' : !count ? '查看修改前后对照'
    : count === 1 ? '查看这个问题' : `查看${count>2?'全部':'这'} ${count} 个问题`;
  const issueAction = issues.length > 0 && <Button type="text" size="small"
    className={handleInHeading?'qa-heading-action':'qa-inline-link'} data-qa-open={count?'open':'resolved'}
    onClick={()=>showIssues(count?'open':'resolved')}>{link}</Button>;
  return <section className="qa-overview">
    <div className="qa-between">
      <h3>{heading}</h3>
      {handleInHeading && issueAction}
    </div>
    {note && <p className="qa-lead">{note}</p>}
    {!handleInHeading && issueAction}
    <div className="qa-action-row qa-report-actions">
      {s.phase==='failed' && <Button type="primary" data-qa-continue="" onClick={()=>supplement(unresolved[0].id)}>补充材料并续写</Button>}
      <DownloadMenu {...{model,ops,run,busy}}/>
    </div>
    <section className="qa-facts" aria-label={ops.taskName(s)+'统计'}>
      <p className="qa-meta qa-stats-context">{ops.taskName(s)}统计 · 第 {s.round} 轮 · {s.version}</p>
      <div className="qa-metrics">{metrics.map(([label,value])=><Statistic key={label} title={label} value={value}/>)}</div>
    </section>
    <Standards model={model}/>
  </section>;
}

function Issues({model,ops,filter,setFilter,rule,setRule,supplement}) {
  const {s,issues}=model;
  const rows=issues.filter(i=>(rule==='all'||i.rule===rule)&&(filter==='all'||i.resolved===(filter==='resolved')));
  if(s.phase==='failed')rows.sort((a,b)=>Number(a.resolved)-Number(b.resolved));
  return <>
    <div className="qa-filters">
      <Select aria-label="问题状态" value={filter} options={statusOptions} onChange={setFilter}/>
      <Select aria-label="审查规则" value={rule} options={ruleOptions} onChange={setRule}/>
    </div>
    {rows.length ? <Collapse key={rule+'/'+filter} defaultActiveKey={[rows[0].id]} className="qa-issues" bordered={false} expandIconPosition="right">
      {rows.map(item=>{
        const resolved=item.resolved;
        const label=resolved?'已解决':'未解决';
        const quote=(text,after)=> <div className={after?'qa-quote qa-after':'qa-quote'}>
          <div className="qa-between"><strong>{after?'修改后 · 第 '+item.resolvedRound+' 轮审查':resolved?'修改前':'原句'}</strong>
            {ops.canLocate(item,text) && <Button type="text" size="mini" {...(after?{'data-qa-after':item.id}:{'data-qa-locate':item.id})}
              onClick={()=>ops.locate(s,item.id,after)}>{after?'定位修订处':'定位原句'}</Button>}
          </div>{!after&&<small>{item.location}</small>}<p>{text}</p></div>;
        return <Collapse.Item key={item.id} name={item.id} data-qa-issue={item.id} header={<div className="qa-issue-heading">
          <strong>{item.title}</strong><small>{[item.id,item.rule,item.kind].filter(Boolean).join(' · ')}</small>
        </div>} extra={<Badge status={resolved?'success':'warning'} text={label}/>}>
          {quote(item.quote,false)}{resolved&&item.after&&quote(item.after,true)}
          <Descriptions className="qa-detail-list" size="small" column={1} colon={null}
            data={ops.issueInfo(item,s.phase==='failed').filter(([,value])=>value).map(([label,value])=>({label,value}))}/>
          {s.phase==='failed'&&!resolved && <Button type="primary" size="small" data-qa-supplement={item.id} onClick={()=>supplement(item.id)}>补充材料并续写</Button>}
        </Collapse.Item>;
      })}
    </Collapse> : <p className="qa-empty">暂无符合条件的问题。</p>}
  </>;
}

function History({model,ops,run,busy}) {
  const {s}=model;
  const tasks=[s,...(s.previous||[]).slice().reverse()];
  const count=tasks.reduce((n,t)=>n+t.history.length,0);
  return <div className="qa-history">
    {!!count && <div className="qa-history-tools">
      <div><strong>全部记录共 {count} 轮审查</strong><p className="qa-meta">按任务和轮次打包为 ZIP</p></div>
      <Button size="small" icon={<IconDownload/>} loading={busy.has('all')} data-qa-archive=""
        onClick={()=>run('all',()=>ops.archive(s))}>下载全部原稿及附件</Button>
    </div>}
    {tasks.map(task=><section className="qa-task-record" key={task.task||1} data-task={task.task||1}>
      <div className="qa-between"><h3>{ops.taskName(task)}</h3><small>{task===s?'当前任务':'历史任务'} · {task.version}</small></div>
      {task.materials?.length>0&&<p className="qa-meta">补充材料　{task.materials.join('、')}</p>}{task.note&&<p className="qa-meta">补充说明　{task.note}</p>}
      {task.history.length ? <Timeline>{task.history.map(row=>{
        const id=(task.task||1)+'-'+row.round;
        const groups=[['新增',row.added],['本轮解决',row.resolved],['仍未解决',row.open.filter(i=>!row.added.includes(i))]];
        return <Timeline.Item key={row.round} dotColor="var(--color-primary-light-4)" className="qa-record">
          <div className="qa-between"><strong>{ops.roundLabel(row)}</strong><Badge status={row.verdict==='通过'?'success':'warning'} text={row.verdict}/></div>
          <p className="qa-meta">{row.carried?.length?'沿用 '+row.carried.length:'新增 '+row.added.length} 项　已解决 {row.resolved.length} 项　未解决 {row.open.length} 项</p>
          {groups.filter(([,ids])=>ids.length).map(([name,ids])=><div className="qa-round-block" key={name}>
            <b>{name}</b>{ids.map(i=><p key={i}>{i}　{task.issues.find(item=>item.id===i)?.title}</p>)}</div>)}
          <div className="qa-round-actions">
            <Button type="text" size="mini" icon={<IconDownload/>} data-qa-round={row.round} loading={busy.has('doc'+id)}
              onClick={()=>run('doc'+id,()=>ops.downloadRound(task,row))}>下载稿件</Button>
            <Button type="text" size="mini" data-qa-bundle={row.round} loading={busy.has('zip'+id)}
              onClick={()=>run('zip'+id,()=>ops.archive(s,task,row))}>下载稿件及附件（ZIP）</Button>
          </div>
        </Timeline.Item>;
      })}</Timeline> : <p className="qa-empty">初审完成后可查看本轮记录。</p>}
    </section>)}
  </div>;
}

function Review({model,ops,portal}) {
  const [tab,setTab]=useState('summary'),[filter,setFilter]=useState('all'),[rule,setRule]=useState('all');
  const [material,setMaterial]=useState(null);
  const [busy,setBusy]=useState(new Set());
  const running=useRef(new Set());
  const dialogOpener=useRef(null);
  const {s}=model;
  const go=(next,kind='all')=>{
    setTab(next);setFilter(kind);setRule('all');ops.resetPosition();
  };
  async function run(key,action) {
    if(running.current.has(key))return;
    running.current.add(key);setBusy(new Set(running.current));
    try {await action();}
    catch(error){ops.notify(error.message||'下载失败，请重试。');}
    finally {running.current.delete(key);setBusy(new Set(running.current));}
  }
  function supplement(id) {
    dialogOpener.current=document.activeElement;
    setMaterial({id,version:s.version,issues:model.unresolved});
  }
  function closeMaterial() {
    setMaterial(null);
    requestAnimationFrame(()=>{
      const target=dialogOpener.current?.isConnected ? dialogOpener.current : document.querySelector('.qa-review [role="tab"][aria-selected="true"]');
      target?.focus({preventScroll:true});
    });
  }
  const controls={model,ops,run,busy,supplement};
  return <ConfigProvider size="default" getPopupContainer={()=>portal}>
    {createPortal(<Button type="text" size="small" icon={<IconArrowLeft/>} onClick={ops.showGraph}>返回可视化图谱</Button>,ops.graphNav)}
    <div className="qa-review" data-phase={s.phase} onKeyDown={event=>{
      if(event.key===' ' && event.target.matches('.arco-collapse-item-header')) {
        event.preventDefault();
        event.target.click();
      }
    }}>
      <Tabs justify activeTab={tab} onChange={next=>go(next)} type="line" headerPadding={false} animation={false} size="default">
        {Object.entries(tabs).map(([key,title])=><Tabs.TabPane key={key} title={title}>
          <div className="qa-view report-scrollbar">
            {key!=='summary'&&<div className="qa-view-meta"><small>{ops.taskName(s)} · {status[s.phase]}</small><small>{s.version}</small></div>}
            {model.dirty&&<p className="qa-notice">正文已修改。本次审查结果对应审查稿 {s.version}。</p>}
            {key==='summary'?<Overview {...controls} showIssues={kind=>go('issues',kind)}/>:
              key==='issues'?<Issues {...controls} {...{filter,setFilter,rule,setRule}}/>:<History {...controls}/>}
          </div>
        </Tabs.TabPane>)}
      </Tabs>
      {material&&<MaterialDialog issues={material.issues} initial={material.id} version={material.version} submit={ops.submit} close={closeMaterial} portal={portal}/>}
    </div>
  </ConfigProvider>;
}

window.GkxQualityUI = {
  reviewChecks,
  mountConfirmedOutline(host,outline,initialOpen,onToggle) {
    const root=createRoot(host);
    root.render(<ConfirmedOutline outline={outline} initialOpen={initialOpen} onToggle={onToggle}/>);
    return ()=>root.unmount();
  },
  mountWritingReview(step, hud, report, cycle, openReport, reveal, onState) {
    const root=createRoot(step);
    let expanded=false;
    function inspect() { expanded=true;reveal();draw(cycle.get()); }
    function draw(s) {
      onState(s,expanded);
      step.toggleAttribute('data-open',expanded);
      step.toggleAttribute('data-run',s.phase==='reviewing');
      root.render(<><ReviewTask review={s} expanded={expanded} retry={()=>cycle.retry()}
        toggle={()=>{expanded=!expanded;draw(cycle.get());}}/>
        {createPortal(<ReviewHud review={s} title={report.title} openReport={openReport} inspect={inspect}/>,hud)}</>);
    }
    const unsubscribe=cycle.subscribe(draw);
    return {inspect,unmount(){unsubscribe();root.unmount();}};
  },
  mountReportGraph(host,report,cycle,openReport,writing) {
    host.classList.add('qa-arco');
    const root=createRoot(host);
    root.render(<ReportGraph report={report} cycle={cycle} openReport={openReport} writing={writing}/>);
    return ()=>root.unmount();
  },
  mount(host,ops) {
    host.classList.add('qa-arco');
    const portal=document.createElement('div');
    portal.className='qa-arco qa-portals';
    document.body.append(portal);
    const root=createRoot(host);
    return {
      render(model) {root.render(<Review model={model} ops={ops} portal={portal}/>);},
      unmount() {root.unmount();portal.remove();}
    };
  }
};
