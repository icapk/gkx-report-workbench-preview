// A per-revision prototype timeline. Only store times and the author's choices.
// Both views derive their versions from the unmodified source document.
(() => {
  'use strict';
  const step = 1400, rewrite = 6500;
  const version = round => 'v1.' + (round - 1);
  function findings(doc, title) {
    const issues = [], blocks = [...doc.querySelectorAll('h1,h2,h3,h4,p')];
    let location = '';
    const rows = blocks.flatMap((el,index)=>{
      if (el.tagName!=='P') { location = el.textContent.trim(); return []; }
      return [{location,index,quote:el.textContent.trim()}];
    });
    function add(row,rule,title,evidence,suggestion,after,impact) {
      if (!row || !row.quote || issues.some(i=>i.index===row.index)) return;
      issues.push({...row,id:'ISS-0'+(issues.length+1),rule,title,evidence,impact,suggestion,after,
        kind:rule==='R1'?'缺项':'证据不足',introduced:1,resolvedRound:null,resolved:false});
    }
    const field = title=>rows.find(p=>p.location===title && !p.quote.startsWith('本章回答'));
    if (rows.some(p=>p.quote.includes('医疗急送')&&p.quote.includes('园区配送'))) {
      const lead=rows.find(p=>p.quote.startsWith('首批试点宜优先选择'));
      const conclusion=rows.find(p=>p.quote.startsWith('先检查试点单位能否提供'));
      add(lead,'R1','摘要未回应试点优先次序',
        '研究目标要求比较两个场景的优先次序。摘要分别列出核查重点，未说明先试哪一类。',
        '分别给出优先条件，并说明证据不足时如何选择。',
        '试点优先次序取决于现有记录。能追溯急件签收、具备地面接续能力的线路，优先试点医疗急送。订单连续、交接点固定的线路，优先试点园区配送。若两类条件均不具备，先补齐配送记录。',
        '主管部门无法据此筛选首批试点。');
      add(conclusion,'R5','扩大试点的依据不够明确',
        '现状分析要求两类场景分别评价时效与连续服务能力。现有材料没有两类线路同一时段的地面配送对照记录。',
        '限定为小范围验证，与地面配送对照后再决定是否扩大。',
        '现阶段只建议开展小范围对照验证。选取相同起讫点及服务时段的地面配送记录，医疗急送比较按时签收率，园区配送比较连续履约率。完成异常改派演练并核实效果后，再决定是否扩大试点。',
        '不同线路的履约表现无法直接比较。');
    } else if (/新能源汽车/.test(title) && field('全国竞争格局') && field('区域对标')) {
      add(field('全国竞争格局'),'R1','缺少行业集中度判断',
        '本章要求判断市场集中程度，正文仅介绍比较方法，缺少市场份额的计算依据。',
        '明确计算口径和现有资料能够支持的判断。',
        '以同期国内新能源乘用车零售量为统一口径，比较前五家企业合计份额的变化。现有材料未提供各企业同口径销量，暂不能判断市场集中度是否上升。','缺少判断依据，无法据此调整竞争策略。');
      add(field('区域对标'),'R1','未说明区域差异',
        '区域对标与全国竞争格局沿用了同一句文字，未区分产业布局与消费市场。',
        '区分生产地和消费地，限定区域比较的适用范围。',
        '生产端按整车产地比较产量，消费端按车辆注册地比较新增登记量。现有资料缺少同一时期的两组区域数据，暂不据此排序区域市场。','以产量代替本地需求会误导布局决策。');
    } else {
      const row=rows.find(p=>/应先从会话材料中提取|应统一对象类型、统计时点|建议先选择一个可验证的判断|再核实这些描述/.test(p.quote));
      if (row) add(row,'R1','章节缺少可核验的回答',
        '「'+row.location+'」只描述了研究方法，未说明现有材料可以回答什么。',
        '写明本节判断边界和待补依据。',
        '现有材料尚不足以对「'+row.location+'」作出确定判断。需补充同一统计期、同一范围的原始记录，核对后再给出比较结论。','读者无法判断结论适用范围。');
    }
    return issues;
  }
  function connect(report,id,source) {
    const key='gkx-v2:quality-cycle:1:'+JSON.stringify([id,report.revision]);
    const doc=document.createElement('template');
    doc.innerHTML=report.html||source||'';
    const issues=findings(doc.content,report.title);
    const auto=report.writingReview?.goal?.enabled ?? (id==='sample-low-altitude-logistics');
    let saved;
    function load() {
      try {saved=JSON.parse(localStorage.getItem(key))||saved;}catch{}
    }
    function store() {
      try{localStorage.setItem(key,JSON.stringify(saved));}catch{}
    }
    load();
    if(!saved){
      saved={start:Date.now(),approvals:[]};
      store();
    }
    function at(time) {
      let start=saved.start;
      const copy=doc.content.cloneNode(true);
      const blocks=copy.querySelectorAll('h1,h2,h3,h4,p');
      const all=issues.map(i=>({...i})),history=[];
      const s={round:1,auto,history,checked:0,issues:[],phase:'reviewing'};
      for(let r=1;r<=3;r++){
        s.round=r; s.version=version(r);
        const wrapper=document.createElement('div');
        wrapper.append(copy.cloneNode(true));
        s.html=wrapper.innerHTML;
        s.checked=Math.min(6,Math.max(0,Math.floor((time-start)/step)));
        s.issues=all.filter(i=>r>1||Number(i.rule.slice(1))<=s.checked);
        if (s.checked<6){
          s.phase='reviewing';
          // A saved change is not a closed issue until its check is complete.
          s.issues=s.issues.map(i=>i.resolvedRound===r && Number(i.rule.slice(1))>s.checked
            ? {...i,resolved:false,resolvedRound:null,awaitingReview:true} : i);
          break;
        }
        const open=all.filter(i=>!i.resolved).map(i=>i.id);
        history.push({round:r,version:s.version,html:s.html,open,added:r===1?open.slice():[],
          resolved:all.filter(i=>i.resolvedRound===r).map(i=>i.id),verdict:open.length?'未通过':'通过'});
        if(!open.length){s.phase='passed';break;}
        if(r===3){s.phase='failed';break;}
        const action=auto?{at:start+step*6,ids:open}:saved.approvals[r-1];
        if(!action){s.phase='decision';break;}
        s.chosen=action.ids;
        start=action.at+rewrite;
        if(time<start){s.phase='rewriting';break;}
        for(const item of all){
          if(!item.resolved && action.ids.includes(item.id)){
            blocks[item.index].textContent=item.after;
            item.resolved=true;item.resolvedRound=r+1;
          }
        }
      }
      return s;
    }
    let current=at(Date.now()),timer;
    const subscribers=new Set();
    function tick(force=false){
      clearTimeout(timer);
      load();
      const next=at(Date.now());
      const change=force||next.round!==current.round||next.checked!==current.checked||next.phase!==current.phase;
      current=next;
      if(change) for(const fn of subscribers) fn(current);
      if(subscribers.size && ['reviewing','rewriting'].includes(current.phase)) timer=setTimeout(tick,300);
    }
    function sync(event){if(event.key===key)tick(true);}
    return {
      get(){return at(Date.now());},
      subscribe(fn){
        subscribers.add(fn);window.addEventListener('storage',sync);
        tick(true);
        return ()=>{subscribers.delete(fn);if(!subscribers.size){clearTimeout(timer);window.removeEventListener('storage',sync);}};
      },
      approve(ids){
        load();const s=at(Date.now());
        if(s.phase!=='decision')return;
        const chosen=s.issues.filter(i=>!i.resolved&&ids.includes(i.id)).map(i=>i.id);
        if(!chosen.length)return;
        saved.approvals[s.round-1]={at:Date.now(),ids:chosen};store();tick(true);
      }
    };
  }
  window.QualityCycle={connect};
})();
