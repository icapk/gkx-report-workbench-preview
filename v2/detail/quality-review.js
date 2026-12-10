/* 当前报告质审模拟。检查和修订只操作送审快照。 */
(() => {
  'use strict';
  const data = window.GkxQR2Data;
  const reviewNames = ['初审', '首次复查', '第二次复查'];
  const reportVersion = index => 'v1.' + index;
  const statLabels = ['审查轮次', '发现问题', '已解决', '遗留项'];
  const el = (tag, className, ...children) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.append(...children);
    return element;
  };
  const button = (label, onClick, className = 'q2-btn') => {
    const element = el('button', className, label);
    element.type = 'button';
    element.addEventListener('click', onClick);
    return element;
  };
  const chip = (label, tone, className = 'q2-chip') => {
    const element = el('span', className, label);
    element.dataset.tone = tone;
    return element;
  };

  function init(host, {report, sessionId, revision, editor, entries}) {
    const ledger = new Map();
    const title = report.title;
    let snapshot, captured, issues;
    const state = {
      scenario: 'revised', phase: 'idle', round: -1, view: 'summary',
      selected: null, statusFilter: '', ruleFilter: '', rulesExpanded: false,
      timer: null, retried: false, history: [],
    };
    const countOpen = () => [...ledger.values()].filter(issue => !issue.resolved).length;
    const leftovers = () => [...ledger].filter(([, issue]) => !issue.resolved);
    const scenario = () => data.scenarios[state.scenario];
    const complete = () => state.phase === 'delivered';
    const version = () => reportVersion(Math.max(0, state.round));
    const verdict = () => countOpen() ? '质审未通过' : '质审通过';
    const statValues = () => [
      state.history.length, ledger.size, ledger.size - countOpen(), complete() ? countOpen() : '—',
    ];

    function reviewRecord(index) {
      const open = snapshot.notes;
      const newIds = open.filter(id => !ledger.has(id));
      const resolved = [...ledger].filter(([id, item]) => !item.resolved && !open.includes(id)).map(([id]) => id);
      for (const item of ledger.values()) item.resolved = true;
      for (const id of open) ledger.set(id, {resolved: false});
      state.history.push({index, open: [...open], newIds, resolved});
    }

    function renderDraft(index) {
      const draft = document.createElement('div');
      draft.innerHTML = captured.html;
      const blocks = [...draft.querySelectorAll(data.anchorSelector)];
      const inserted = scenario().rounds[index].notes.map(id => {
        const issue = issues[id];
        const paragraph = el('p', '', issue.note);
        const block = blocks[issue.blockIndex];
        // 块级注记位于原句之后，表格和列表中的原句则放在对应结构之后。
        const anchor = block?.closest('table,ol,ul,blockquote') || block;
        if (anchor) anchor.after(paragraph);
        else draft.append(paragraph);
        return {id, paragraph};
      });
      snapshot = {
        ...captured,
        html: draft.innerHTML,
        version: reportVersion(index),
        notes: inserted.filter(({paragraph}) => draft.contains(paragraph)).map(({id}) => id),
      };
    }

    const snapshotId = () => snapshot.runId + ' · ' + snapshot.version;
    const filePrefix = () => title.replace(/[\\/:*?"<>|]/g, ' ').trim() + ' · 质审模拟 · ' + snapshotId();
    const artifactMetadata = () => [
      '报告：' + title,
      '报告标识：' + sessionId,
      '送审来源版本：' + snapshot.sourceVersion,
      '质审快照：' + snapshotId(),
      '模拟质审结果，供流程演示使用。',
    ];

    function downloadReport() {
      const deliveryName = countOpen() ? '成稿（质审未通过）' : '成稿';
      const content = document.createElement('div');
      content.innerHTML = snapshot.html;
      const metadata = el('p', '', deliveryName + ' · 质审模拟 · ' + snapshotId());
      const heading = content.querySelector('h1');
      if (heading) heading.after(metadata);
      else content.prepend(el('h1', '', title), metadata);
      metadata.after(...artifactMetadata().map(text => el('p', '', text)));
      const missingSources = snapshot.sources.filter(source => !content.textContent.includes(source));
      if (missingSources.length) content.append(el('h2', '', '送审稿来源索引'),
        el('ol', '', ...missingSources.map(name => el('li', '', name))));
      window.reportActions.downloadQualitySnapshot(content.innerHTML, filePrefix() + ' · ' + deliveryName);
    }

    function finish() {
      state.phase = 'delivered';
    }

    function audit() {
      state.phase = 'reviewing';
      render();
      state.timer = setTimeout(() => {
        const item = scenario().rounds[state.round];
        if (item.timeout && !state.retried) {
          state.phase = 'incomplete';
          render();
          return;
        }
        reviewRecord(state.round);
        if (!countOpen() || state.round === reviewNames.length - 1) {
          finish();
          render();
          return;
        }
        state.phase = 'revising';
        render();
        state.timer = setTimeout(() => {
          state.round += 1;
          renderDraft(state.round);
          audit();
        }, 650);
      }, 650);
    }

    function start(selected) {
      clearTimeout(state.timer);
      ledger.clear();
      snapshot = null;
      const current = data.capture(editor, entries);
      Object.assign(state, {
        scenario: selected, round: 0, view: 'summary', selected: null, retried: false, history: [],
        statusFilter: '', ruleFilter: '',
      });
      if (!current) {
        state.phase = 'empty';
        render();
        return;
      }
      captured = {
        ...current,
        sourceVersion: (revision || '初始版本') + ' / ' + window.reportActions.currentVersionName() + '（界面稿）',
        runId: crypto.randomUUID().slice(0, 8),
      };
      issues = data.issueRecords(captured);
      renderDraft(0);
      audit();
    }

    function showView(view, statusFilter = '') {
      state.view = view;
      state.statusFilter = statusFilter;
      state.ruleFilter = '';
      state.selected = null;
      render();
    }

    function downloadText(filename, body) {
      const url = URL.createObjectURL(new Blob([body], {type: 'text/markdown;charset=utf-8'}));
      const link = el('a');
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }

    function overviewText() {
      if (!countOpen()) return ledger.size ? '模拟注记已按复查结果全部解决。' : '模拟初审通过，报告原句保持原样。';
      return '模拟已达到三轮上限。' + leftovers().map(([id]) => issues[id].title + '，' + issues[id].impact).join('');
    }
    function downloadSummary() {
      const rows = statLabels.map((label, index) => '- ' + label + ' ' + statValues()[index]).join('\n');
      downloadText(filePrefix() + ' · 质量审查结论.md', [
        '# 质量审查结论', ...artifactMetadata(), '模拟判定：' + verdict(),
        overviewText(), rows, countOpen() ? '处理建议详见同版本《遗留项清单》。' : '无遗留项。',
      ].join('\n\n'));
    }
    function downloadLeftovers() {
      const rows = leftovers().map(([id]) => {
        const issue = issues[id];
        return [
          '## ' + id + ' ' + issue.title,
          '- 规则与判定 ' + issue.rule + ' · ' + issue.kind,
          '- 位置 ' + issue.location,
          '- 原句 ' + issue.quote,
          '- 模拟注记 ' + issue.note,
          '- 依据或缺口 ' + issue.evidence,
          '- 影响 ' + issue.impact,
          '- 处理建议 ' + issue.suggestion,
        ].join('\n');
      });
      downloadText(filePrefix() + ' · 遗留项清单.md', ['# 遗留项清单', ...artifactMetadata(), ...rows].join('\n\n'));
    }

    function controls() {
      const group = el('div', 'qa-demo');
      const label = el('label', 'qa-demo-label', '演示情形');
      label.htmlFor = 'qa-scenario';
      const select = el('select', 'qa-select');
      select.id = 'qa-scenario';
      for (const [key, value] of Object.entries(data.scenarios)) {
        const option = el('option', '', value.label);
        option.value = key;
        select.append(option);
      }
      select.value = state.scenario;
      const run = button('开始模拟审查', () => start(select.value), 'q2-btn qa-primary');
      group.append(label, select, run);
      return group;
    }

    function navigation() {
      const nav = el('nav', 'qr2-nav');
      nav.setAttribute('aria-label', '质审面板');
      for (const [key, label] of [['summary', '结论总览'], ['issues', '问题清单'], ['history', '过程记录']]) {
        const item = button(label, () => showView(key), 'q2-tab');
        item.setAttribute('aria-pressed', String(state.view === key));
        nav.append(item);
      }
      return nav;
    }

    function progress() {
      const index = Math.max(0, state.round);
      const caption = state.phase === 'revising' ? '写作智能体修改中'
        : state.phase === 'incomplete' ? '审查未完成' : '质量审查中';
      const box = el('section', 'qa-card qa-progress', el('h3', '', caption));
      box.setAttribute('role', 'status');
      const detail = state.phase === 'revising' ? '第 ' + (index + 1) + ' 次修改，保存后自动送复查。'
        : reviewNames[index] + ' · ' + version();
      box.append(el('p', 'q2-muted', detail));
      if (state.phase === 'incomplete') {
        box.append(el('p', 'qa-warning', '本轮超时，尚未生成判定。重试仍使用这一版稿件。'));
        box.append(button('重试本轮', () => {
          state.retried = true;
          audit();
        }, 'q2-btn qa-primary'));
      } else {
        box.append(el('div', 'qa-progress-track'));
      }
      return box;
    }

    function summary() {
      const box = el('div', 'qa-stack');
      if (state.phase === 'idle' || state.phase === 'empty') {
        const message = state.phase === 'empty' ? '当前报告暂无可送审的正文。' : '开始后会读取当前报告及已载入的草稿，生成独立的模拟审查稿。';
        box.append(el('section', 'qa-card', el('h3', '', '待审查'), el('p', 'q2-muted', message)), ruleSummary());
        return box;
      }
      if (!complete()) box.append(progress());
      const metrics = el('dl', 'qa-metrics');
      statValues().forEach((value, index) => {
        const item = el('div', 'qa-metric', el('dt', '', statLabels[index]), el('dd', '', String(value)));
        item.dataset.stat = ['rounds', 'found', 'resolved', 'leftover'][index];
        metrics.append(item);
      });

      const overview = el('section', 'qa-card');
      const head = el('div', 'qa-section-line', el('h3', '', '质量审查结论'));
      if (complete()) head.append(chip(verdict(), countOpen() ? 'warn' : 'ok', 'q2-verdict'));
      overview.append(head, el('p', 'q2-muted', complete() ? '模拟成稿快照 ' + snapshotId() : '模拟稿版本 ' + snapshot.version), metrics);
      if (complete()) {
        overview.append(el('p', 'qa-decision-note', overviewText()));
        overview.append(countOpen()
          ? button('查看遗留项', () => showView('issues', '遗留项'), 'qa-link') : el('p', 'qa-no-leftovers', '无遗留项'));
      } else {
        overview.append(el('p', 'q2-muted qa-decision-note', '本次审查结束后生成最终结论。'));
      }
      box.append(overview);
      if (complete()) box.append(delivery());
      box.append(ruleSummary());
      return box;
    }

    function delivery() {
      const box = el('section', 'qa-card');
      box.append(el('div', 'qa-section-line', el('h3', '', '模拟交付'), chip('已生成', 'ok')));
      const reportStatus = countOpen() ? '成稿（质审未通过）' : '成稿';
      const files = [
        [reportStatus, 'Word · ' + snapshot.version, downloadReport],
        ['质量审查结论', 'Markdown · ' + snapshot.version, downloadSummary],
      ];
      if (countOpen()) files.push(['遗留项清单', leftovers().length + ' 项 · ' + snapshot.version, downloadLeftovers]);
      for (const [name, detail, download] of files) {
        const row = el('div', 'qa-file',
          el('div', 'qa-file-name', el('b', '', name), el('small', '', detail)),
          button('下载' + name, download, 'q2-btn qa-download'));
        box.append(row);
      }
      return box;
    }

    function ruleStatus(id) {
      if (state.phase === 'reviewing') return ['审查中', 'idle'];
      if (state.phase === 'revising') return ['待复查', 'idle'];
      if (state.phase === 'incomplete') return ['本轮未完成', 'warn'];
      if (!state.history.length) return ['待审查', 'idle'];
      const current = state.history.at(-1).open.map(issueId => issues[issueId]);
      const pending = current.filter(issue => issue.rule === id);
      if (!pending.length) return ['通过', 'ok'];
      return pending.some(issue => issue.kind === '待核验') ? ['待核验', 'warn'] : ['有问题', 'warn'];
    }

    function ruleSummary() {
      const box = el('details', 'qa-card qa-rules', el('summary', '', '六项审查规则'));
      box.open = state.rulesExpanded;
      box.addEventListener('toggle', () => {
        if (box.isConnected) state.rulesExpanded = box.open;
      });
      const scope = el('p', 'q2-muted qa-rule-scope', '覆盖范围：摘要、核心结论、建议和相应依据。');
      const round = el('p', 'q2-muted', complete() ? '末轮判定 · ' + reviewNames[state.round] + ' · ' + version() : '当前审查状态');
      const list = el('dl');
      for (const [id, name, detail] of data.rules) {
        const [status, tone] = ruleStatus(id);
        const line = el('dt', 'qa-rule-state', id + ' ' + name, chip(status, tone));
        line.dataset.rule = id;
        list.append(line, el('dd', '', detail));
      }
      box.append(scope, round, list);
      return box;
    }

    function issueStatus(id, record) {
      if (record.resolved) return '已解决';
      if (complete()) return '遗留项';
      return issues[id].kind === '待核验' ? '待核验' : '待修改';
    }

    function filterSelect(id, label, options, key) {
      const field = el('label', 'qa-filter-field', label);
      const select = el('select', 'qa-select');
      select.id = id;
      for (const [value, text] of options) {
        const option = el('option', '', text);
        option.value = value;
        select.append(option);
      }
      select.value = state[key];
      select.addEventListener('change', () => {
        state[key] = select.value;
        state.selected = null;
        render();
        document.getElementById(id)?.focus();
      });
      field.append(select);
      return field;
    }

    function issueList() {
      const wrap = el('div', 'qa-stack');
      const statusOptions = [['', '全部状态'], ...['已解决', '遗留项', '待修改', '待核验'].map(value => [value, value])];
      const ruleOptions = [['', '全部规则'], ...data.rules.map(([id, name]) => [id, id + ' ' + name])];
      wrap.append(el('div', 'qa-filters',
        filterSelect('qa-status-filter', '状态', statusOptions, 'statusFilter'),
        filterSelect('qa-rule-filter', '规则', ruleOptions, 'ruleFilter')));
      const visible = [...ledger]
        .filter(([id, record]) => (!state.statusFilter || issueStatus(id, record) === state.statusFilter) &&
          (!state.ruleFilter || issues[id].rule === state.ruleFilter))
        .sort(([, first], [, second]) => Number(first.resolved) - Number(second.resolved));
      if (!visible.length) {
        const message = ledger.size ? '没有符合条件的问题' : state.history.length ? '未发现问题' : '暂无审查记录';
        wrap.append(el('section', 'qa-card', el('h3', '', message)));
        return wrap;
      }
      for (const [id, record] of visible) {
        const issue = issues[id];
        const status = issueStatus(id, record);
        const card = el('details', 'qa-card qa-issue');
        card.open = id === state.selected || (state.selected === null && !record.resolved);
        const heading = el('summary', 'qa-issue-title',
          el('span', '', el('small', '', id + ' · ' + issue.rule), el('b', '', issue.title)),
          chip(status, record.resolved ? 'ok' : 'warn'));
        const quoteView = el('div', 'qa-example-quote');
        quoteView.hidden = true;
        const locateButton = button('查看原句和修订', () => {
          const before = el('div', 'qa-revision-side', el('b', '', '修改前'),
            el('blockquote', '', el('mark', '', issue.quote)), el('p', 'q2-muted', issue.note));
          const after = el('div', 'qa-revision-side', el('b', '', '当前模拟稿'),
            el('blockquote', '', el('mark', '', issue.quote)),
            el('p', 'q2-muted', record.resolved ? issue.patch : issue.note));
          quoteView.replaceChildren(el('p', 'q2-muted', title + ' · ' + issue.location), before, after);
          quoteView.hidden = false;
        });
        const actions = el('div', 'qa-issue-tools', locateButton);
        const details = el('dl', 'qa-issue-details');
        for (const [label, text] of [
          ['位置', issue.location], ['注入前原句', issue.quote], ['修改前', issue.note], ['模拟判定', issue.kind],
          ['依据或缺口', issue.evidence], ['影响', issue.impact], ['处理建议', issue.suggestion],
        ]) details.append(el('dt', '', label), el('dd', '', text));
        if (record.resolved) details.append(el('dt', '', '修改后'), el('dd', '', issue.patch));
        else if (complete()) details.append(el('dt', '', '末轮复查'), el('dd', '', '模拟注记仍待核验，保留原稿内容并列入遗留项。'));
        card.append(heading, details, actions, quoteView);
        heading.addEventListener('click', () => { state.selected = id; });
        wrap.append(card);
      }
      return wrap;
    }

    function history() {
      const box = el('section', 'qa-card', el('h3', '', '过程记录'));
      if (!state.history.length) {
        box.append(el('p', 'q2-muted', '暂无已完成审查'));
        return box;
      }
      const rows = el('ol', 'qa-rounds');
      for (const item of state.history) {
        const heading = el('div', 'qa-section-line',
          el('b', '', reviewNames[item.index] + ' · ' + reportVersion(item.index)),
          chip(item.open.length ? '仍有问题' : '通过', item.open.length ? 'warn' : 'ok'));
        const desc = '新增 ' + item.newIds.length + ' · 本轮确认解决 ' + item.resolved.length + ' · 当轮未解决 ' + item.open.length;
        const ids = [...item.newIds.map(id => id + ' 新增'), ...item.resolved.map(id => id + ' 已解决')];
        const card = el('li', '', heading, el('p', 'q2-muted', desc));
        if (ids.length) card.append(el('p', 'qa-round-ids', ids.join('　')));
        rows.append(card);
      }
      box.append(rows);
      return box;
    }

    function render() {
      const body = el('div', 'q2-body', state.view === 'issues' ? issueList() : state.view === 'history' ? history() : summary());
      const panel = el('div', 'qr2', el('p', 'qa-example-label', '模拟质审 · 当前报告'),
        el('p', 'qa-report-title', title),
        el('p', 'q2-muted qa-source-version', snapshot
          ? '送审来源版本 ' + snapshot.sourceVersion : '待送审版本 ' + (revision || '初始版本')),
        controls(), navigation(), body);
      panel.dataset.phase = state.phase;
      host.replaceChildren(panel);
    }

    render();
  }
  window.GkxQualityReview = {init};
})();
