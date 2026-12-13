// The composer and review panel share the same acceptance rules.
(() => {
  'use strict';
  const rules = [
    ['R1', '委托完成', '回答委托的关键问题，交齐必交内容，并说明判断边界。'],
    ['R2', '引用可回查', '主要事实和数据能定位到具名来源与原文，引用与来源条目一致。'],
    ['R3', '事实与数据准确', '正文引用的时间、单位、对象和统计口径与原文相符。'],
    ['R4', '关键计算正确', '合计、占比和单位换算可以按提供的数据重新计算。'],
    ['R5', '证据支撑结论和建议', '结论和建议的适用范围与证据相符，证据不足时列明待验证事项。'],
    ['R6', '全文口径一致', '摘要、正文、图表和建议对同一事项使用一致的统计口径。'],
  ];
  const criterionLimit = 160;

  function normalize(value) {
    const criteria = Object.fromEntries(rules.map(([id, , fallback]) => {
      const custom = value?.criteria?.[id];
      return [id, typeof custom === 'string' && custom.trim() ? custom.trim().slice(0, criterionLimit) : fallback];
    }));
    return {enabled: value?.enabled === true, criteria};
  }

  function createControl(React) {
    const el = React.createElement;
    return function WritingGoal({value, onChange}) {
      const dialog = React.useRef(null);
      const trigger = React.useRef(null);
      const titleId = React.useId();
      const [draft, setDraft] = React.useState(() => normalize(value));
      function open() {
        setDraft(normalize(value));
        dialog.current.showModal();
      }
      function save(event) {
        event.preventDefault();
        if (draft.enabled && Object.values(draft.criteria).some(text => !text.trim())) return;
        onChange(normalize(draft));
        dialog.current.close();
      }
      return el(React.Fragment, null,
        el('button', {
          ref: trigger, className: 'wg-trigger', type: 'button', 'aria-haspopup': 'dialog',
          'data-enabled': value.enabled, onClick: open
        },
          el('svg', {viewBox:'0 0 18 18', width:16, height:16, fill:'none', 'aria-hidden':true},
            el('circle', {cx:9, cy:9, r:6.25, stroke:'currentColor', strokeWidth:1.4}),
            el('circle', {cx:9, cy:9, r:2.5, stroke:'currentColor', strokeWidth:1.4})),
          '目标托管', value.enabled && el('span', {className:'wg-trigger-status'}, '已开启')),
        el('dialog', {
          className:'wg-dialog', ref:dialog, 'aria-labelledby':titleId,
          onClose:() => trigger.current?.focus({preventScroll:true})
        }, el('form', {onSubmit:save},
          el('div', {className:'wg-dialog-header'},
            el('h2', {id:titleId}, '目标托管'),
            el('button', {className:'wg-close', type:'button', 'aria-label':'关闭目标托管设置',
              onClick:() => dialog.current.close()}, '×')),
          el('div', {className:'wg-dialog-body'},
            el('label', {className:'wg-switch-row'},
              el('span', null, el('strong', null, '开启目标托管'),
                el('small', null, draft.enabled ? '写作完成后按下方标准审查，发现必须修改项时自动修订并复查。'
                  : '写作完成后照常审查，由你确认采用哪些意见。')),
              el('input', {type:'checkbox', role:'switch', 'aria-label':'开启目标托管', checked:draft.enabled,
                onChange:event => setDraft({...draft, enabled:event.target.checked})})),
            draft.enabled && el('div', {className:'wg-criteria'},
              el('h3', null, '本次报告的验收标准'),
              ...rules.map(([id, label]) => el('label', {className:'wg-criterion', key:id},
                el('span', null, label),
                el('textarea', {required:true, rows:2, maxLength:criterionLimit, value:draft.criteria[id],
                  onChange:event => setDraft({...draft, criteria:{...draft.criteria, [id]:event.target.value}})}))))),
          el('div', {className:'wg-dialog-footer'},
            draft.enabled && el('button', {className:'wg-text-button', type:'button',
              onClick:() => setDraft(normalize({enabled:true}))}, '恢复默认标准'),
            el('button', {className:'wg-button', type:'button', onClick:() => dialog.current.close()}, '取消'),
            el('button', {className:'wg-button wg-primary', type:'submit',
              disabled:draft.enabled && Object.values(draft.criteria).some(text => !text.trim())},
              draft.enabled ? '确认验收标准' : '保存设置')))));
    };
  }

  window.GkxWritingGoal = {rules, normalize, createControl};
})();
