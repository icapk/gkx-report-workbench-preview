/* 规则和可复现的受控注记。原句、位置与来源索引由当前报告快照提供。 */
(() => {
  const {rules} = window.GkxWritingGoal;
  const levels = {
    required: {label:'必须修改',tone:'critical'},
    suggested: {label:'建议修改',tone:'warn'},
    optional: {label:'可忽略',tone:'idle'},
  };

  const scenarios = {
    revised: {label: '意见分级与修订', rounds: [{notes: ['ISS-01', 'ISS-05', 'ISS-06']}, {notes: []}]},
    first: {label: '初审通过', rounds: [{notes: []}]},
    legacy: {
      label: '证据不足，转阶段稿',
      rounds: [
        {notes: ['ISS-01', 'ISS-02', 'ISS-03']},
        {notes: ['ISS-02', 'ISS-04']},
        {notes: ['ISS-02']},
      ],
    },
    timeout: {
      label: '复查超时后重试',
      rounds: [{notes: ['ISS-01', 'ISS-03']}, {notes: [], timeout: true}],
    },
  };

  const anchorSelector = 'h1,h2,h3,h4,p,li,blockquote,tr';

  function capture(editor, entries = []) {
    const content = document.createElement('div');
    content.innerHTML = window.reportActions.safeHTML(editor.innerHTML);
    content.querySelectorAll('button[data-review-issue]').forEach(button => button.remove());
    const excerpts = [];
    let section = '正文';
    for (const [blockIndex, element] of [...content.querySelectorAll(anchorSelector)].entries()) {
      const text = element.textContent.trim().replace(/\s+/g, ' ');
      if (!text) continue;
      if (element.matches('h1,h2,h3,h4')) section = text;
      else if (text.length >= 10 && !element.querySelector('p,li,tr')) {
        const plain = element.matches('p') && !element.closest('table,ol,ul,blockquote');
        excerpts.push({location: section, quote: text, blockIndex, plain});
      }
    }
    if (!excerpts.length) {
      const quote = content.textContent.trim().replace(/\s+/g, ' ');
      if (!quote) return null;
      excerpts.push({location: section, quote, blockIndex: -1});
    }
    const ordered = [...excerpts.filter(excerpt => excerpt.plain), ...excerpts.filter(excerpt => !excerpt.plain)];
    const anchors = ordered.slice(0, 4).map(excerpt => ({
      location: excerpt.location,
      blockIndex: excerpt.blockIndex,
      quote: excerpt.quote.length > 140 ? excerpt.quote.slice(0, 140) + '…' : excerpt.quote,
    }));
    const sources = [...new Set(entries.map(entry => typeof entry === 'string' ? entry : entry?.title || entry?.name).filter(Boolean))];
    return {html: content.innerHTML, anchors, sources};
  }

  function issueRecords({anchors, sources}) {
    const sourceHint = sources.length ? '当前稿件列有 ' + sources.length + ' 条来源，可从来源索引回查。' : '当前稿件来源索引为空。';
    const reviewedCount = Math.min(2, anchors.length);
    const items = [
      {
        rule: 'R2', level: 'required', kind: '引用错误', title: '演示引用标记缺少条目',
        note: '【演示注记】附加引用「模拟来源 A」，未登记对应条目。',
        evidence: '副本中注入的「模拟来源 A」无条目。' + sourceHint,
        impact: '该演示引用无法回查。',
        suggestion: '撤掉模拟引用标记。如果实际业务需引用，补具名来源和原文位置。',
        patch: '移除模拟引用标记，保留报告原句。',
      },
      {
        rule: 'R5', level: 'required', kind: '待核验', title: '演示证据尚未补齐',
        note: '【演示注记】此段的模拟证据任务尚未取得原始材料。',
        evidence: '受控情形中，模拟证据任务未取得可比对的原文。' + sourceHint,
        impact: '该模拟证据项仍需补证。',
        suggestion: '从报告来源索引或任务资料核对所引论述，补齐原文及页段位置。',
      },
      {
        rule: 'R6', level: 'required', kind: '不一致', title: '演示口径标记前后不一',
        note: '【演示注记】同一原句旁附了两条互斥的模拟口径标签。',
        evidence: '副本注记同时带有互斥的模拟口径；所引原句未改。',
        impact: '该演示注记无法给出唯一口径。',
        suggestion: '合并或移除互斥标签，复查对应位置。',
        patch: '移除两条模拟口径标签，复查原句保持一致。',
      },
      {
        rule: 'R4', level: 'required', kind: '计算错误', title: '修订时引入演示计数错误',
        note: '【演示注记】选段 ' + reviewedCount + ' 段，模拟合计误记为 ' + (reviewedCount + 1) + ' 段。',
        evidence: '按本次选取的原句段落重新清点，共 ' + reviewedCount + ' 段。',
        impact: '该模拟合计与实际选段数不符。',
        suggestion: '按选段数复算后更新演示合计。',
        patch: '复算选段合计并清除错误的模拟注记。',
      },
      {
        rule:'R1', level:'suggested', kind:'验收表述', title:'细化建议的验收记录',
        note:'【演示注记】试点结果以相关记录为准。',
        evidence:'该演示注记指向试点记录，记录字段仍可细化。',
        impact:'明确字段后，后续验收更易执行。',
        suggestion:'列出需要保留的指标名称、采集时段和来源。',
        patch:'补充验收记录所需字段。',
        replacement:'【演示修订】建议随验收记录登记指标名称、采集时段和来源。',
      },
      {
        rule:'R1', level:'optional', kind:'文字表达', title:'删去重复的提示语',
        note:'【演示注记】以下是本段说明，供参阅。',
        evidence:'提示语与原句、结论和来源无关。',
        impact:'删去后文字更简洁。',
        suggestion:'删除这条提示语。',
        patch:'删除重复提示，保留报告原句。',
      },
    ];
    return Object.fromEntries(items.map((item, index) => [
      'ISS-0' + (index + 1), {...item, ...anchors[index % anchors.length]},
    ]));
  }

  window.GkxQR2Data = {rules, levels, scenarios, anchorSelector, capture, issueRecords};
})();
