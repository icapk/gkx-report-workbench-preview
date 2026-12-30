// 仅在低空物流的审阅演示链接中启用，普通报告不显示切换器。
(() => {
  'use strict';
  const labels = new Map([['untouched','未处理'], ['pending','待处理'], ['perfect','满分']]);
  const conclusion = '仅在本轮两条示范线路内，建议优先验证医疗急送，园区配送暂不扩围。';
  const evidence = '同期各观察 100 单，医疗急送按时签收 98 单，园区配送按时签收 93 单。';
  const threshold = '进入下一轮的条件为按时签收率不低于 95%，且地面改派演练通过。';
  const reviewed = `<h1>深圳低空物流示范场景研究</h1>
    <blockquote><p>审阅示例 · 以下数据为模拟记录，仅用于演示复审结果。</p></blockquote>
    <h2>摘要</h2><p>医疗急送满足两项试点条件。园区配送尚未达到签收率要求，暂缓扩围，先改善交接流程。</p>
    <h2>核心结论</h2><p>${conclusion}</p>
    <h2>现状分析</h2><p>${evidence}</p>
    <p>按时签收率按约定时间内签收的订单数除以同期全部订单数计算。两条线路的按时签收率分别为 98% 和 93%。</p>
    <h2>趋势洞察</h2><p>两条线路相差 5 个百分点。观察期仅覆盖四周，尚不能据此推断全市全年履约水平。</p>
    <h2>试点安排</h2><p>${threshold}</p>
    <p>两条线路均已通过地面改派演练。医疗急送进入下一轮，园区配送完成交接整改后，按同一口径再观察四周。</p>
    <h3>复核依据</h3><p>本例采用两条示范线路的模拟签收台账、地面改派演练记录与试点准入表。阈值仅用于本例。</p>`;

  function prepare(report, host) {
    const url = new URL(host.location.href);
    const mode = url.searchParams.get('review');
    if (report.sessionId!=='sample-low-altitude-logistics' || !labels.has(mode)) return report;
    const select=document.createElement('select');
    select.className='au-example-picker';
    select.setAttribute('aria-label','审阅案例');
    for (const [key,label] of labels) select.add(new Option(label,key));
    const compact=matchMedia('(max-width: 440px)');
    const fit=()=>{for(const option of select.options) option.text=(compact.matches?'':'案例 · ')+labels.get(option.value);};
    compact.addEventListener('change',fit);
    fit();
    select.value=mode;
    select.addEventListener('change',async()=>{
      const next=select.value;
      select.value=mode;
      if (host.reportLeaveGuard?.dirty() && !await host.reportLeaveGuard.ask()) return;
      url.searchParams.set('review',next);
      host.location.assign(url.href);
    });
    const trigger=document.getElementById('rw-open-review');
    trigger.setAttribute('aria-label','报告审阅');
    trigger.before(select);
    return {...report,reviewCase:mode,revision:report.revision+':review-case:'+mode,
      html:mode==='perfect'?reviewed:report.html};
  }
  // 已复核的结论只对这份示例的原始数据和条件有效。改动后重新走常规审查。
  function verified(report,editor,point) {
    return report.reviewCase==='perfect' && point.before===conclusion &&
      [evidence,threshold].every(text=>editor.textContent.includes(text));
  }
  window.ReviewExamples={prepare,verified};
})();
