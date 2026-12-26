/* ===== 页面：把某一时刻的状态画到网络和右侧对话列上 ===== */
(function () {
  'use strict';
  var C = Core;
  var hasRoundtable = Boolean(C.EV.roundtable);
  var query = new URLSearchParams(location.search);
  var sessionId = query.get('session');
  var host = null, launch = null;
  if (sessionId && window.parent !== window) {
    try {
      host = window.parent.sessionReports;
      launch = host?.launchFor(sessionId);
      if (launch?.runId !== query.get('run') || !launch?.agentVisualization) { host = null; launch = null; }
    } catch (error) { host = null; }
  }
  if (sessionId && !host) {
    document.getElementById('task').hidden = true;
    const status = document.getElementById('loadError');
    status.textContent = '这次会话未能加载，请从写作项目重新打开。';
    status.hidden = false;
    return;
  }
  var linked = !!host;
  if (linked) window.QualityCycle = window.parent.QualityCycle;
  var quality = null, qualityUI = null, qualityStepAt = 0, qualityChapters = [], qualityExpanded = false;
  var reviewNodeRound = null, reviewNodeStart = 0;
  var saved = linked ? host.visualizationSnapshot(launch) : null;
  var example = !linked || launch.agentVisualization === 'outline-example';
  /* 衔接动效（12-26）。entry：外壳正把首页那句话送过来，气泡还在路上，先按住时间；finale：成稿那一刻，光走完各章 → 初稿变成稿 → 交到报告卡片 */
  var entry = linked && !saved && window.VizMotion ? window.parent.WorkbenchMotion?.entering() : null, held = !!entry, painted = false;
  var finale = null, FINALE = { arrive: .75 };
  const experts = !example && window.parent.reportExperts;
  const expert = experts && launch.expertResult && experts.expertById(launch.expertId);
  const relevanceLabels = { high: '高度相关', partial: '部分相关', unrelated: '不相关', unclear: '待澄清' };
  if (!example) {
    C.NEED = launch.prompt;
    C.TITLE = Array.from(launch.prompt.trim().split(/\n/)[0] || '研究报告').slice(0, 25).join('');
    C.REQS[0].value = C.TITLE;
    C.REQS[1].value = '未限定';
    C.REQS[2].value = '未限定';
  }
  // Keep the original question on reload even after its answer has changed the judgment.
  const askObject = expert && (saved?.askObject ?? launch.expertResult.relevance === 'unclear');
  if (askObject) {
    const subject = { industry: '产业', risk: '项目', policy: '政策', compete: '竞争领域' }[expert.id];
    C.ASK.q = '你希望研究哪个' + subject + '？';
    C.ASK.opts = {
      industry: ['低空经济产业链', '固态电池市场规模', '新能源汽车产业发展趋势'],
      risk: ['供应链中断风险', '新项目技术风险', '市场扩张合规风险'],
      policy: ['产业扶持政策', '地方补贴政策', '项目申报政策'],
      compete: ['竞品定位', '主要竞争对手', '市场份额变化']
    }[expert.id].concat('填写其他答案');
    ownReq().name = '研究对象';
    C.ASK.pick = 0;
    ownReq().value = C.ASK.opts[0];
  }
  const initialRequirements = C.REQS.map(r => r.value);
  if (saved) {
    C.REQS.forEach(r => {
      const value = saved.requirements?.[r.id];
      if (typeof value === 'string' && value.trim()) r.value = value;
    });
    C.ASK.pick = saved.pick;
    C.REQS[C.REQS.length - 1].value = saved.answer;
  }
  function $(id) { return document.getElementById(id); }
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var ICON = {
    'pencil': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'grip': '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>',
    'sliders': '<line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/><line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="22"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'trash': '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'library': '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    'folder': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    'layers': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    'template': '<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>',
    'puzzle': '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
    'search': '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    'book-open': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    'brain': '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
    'list-todo': '<rect x="3" y="5" width="6" height="6" rx="1"/><path d="m3 17 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    'pen-line': '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
    'terminal': '<path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>',
    'file-plus': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M12 18v-6"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    'alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'stop-fill': '<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none"/>',
    'landmark': '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'download': '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    'circle-stop': '<circle cx="12" cy="12" r="10"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
    'message': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'play': '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor"/>',
    'pause': '<rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
    'restart': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'panel-right': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'messages-square': '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  function ico(name, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (size >= 22 ? 1.6 : 1.75) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
  }
  function hydrate(root) {
    var list = root.querySelectorAll('[data-i]');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      el.innerHTML = ico(el.getAttribute('data-i'), +(el.getAttribute('data-s') || 14));
      el.removeAttribute('data-i');
    }
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }
  function fmtClock(t) { var s = Math.floor(t + 1e-6), m = Math.floor(s / 60); s = s % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function fmtDur(t, final) { var s = Math.max(0, final ? Math.round(t) : Math.floor(t + 1e-6)), m = Math.floor(s / 60); s = s % 60; return m ? m + ' 分 ' + s + ' 秒' : s + ' 秒'; }
  function toggleAttr(el, name, on) { if (on) el.setAttribute(name, ''); else el.removeAttribute(name); }

  /* ===== 状态 ===== */
  var app = $('app'), stage = $('stage'), viz = null;
  var hist = $('hist'), sideEl = $('side'), sideScroll = $('sideScroll'), ta = $('ta'), sendBtn = $('send'), sendIco = $('sendIco');
  var tipEl = $('tip'), nowEl = $('now');
  var tl = C.build(), T = 0, playing = true, speed = 1, view = 'layered';
  var hov = { ev: null, node: null }, sel = null, selT = 0, selList = false; var PTR = { x: 0, y: 0, on: false }, MAG = null, HV = { id: null, a: 0, t: 0, keep: null }, NAV = { vx: 0, vy: 0, zl: 0, ax: 0, ay: 0 }, lastKeep = '', lastLean = [], lastZL = [], STAT = null;      /* PTR：鼠标在画面里的位置；MAG：鼠标靠近的是哪个点；HV：悬停溯源亮着的是谁、亮到几成；NAV：拖动的惯性、还没走完的缩放 */      /* sel：下钻选中的材料 / 章节 / 报告；selT：下钻那一刻；selList：这次选中是不是在清单里点出来的（只有这样清单才标出那一行） */
  var openL4 = {}, pgOv = null, olderOpen = false, moreOpen = {};
  var S = null, M = null, ML = null, P = {};
  var animT = 0, animRate = 1, animDt = 0, wall = 0, lastNow = 0, dirty = true, busy = false, jump = true;
  var W = 0, H = 0, dpr = 1, cam = { x: 0, y: 0, tx: 0, ty: 0 };
  var doneAt = -1e9, prevMode = '', lastForm = '', lastPaths = [], lastFlows = [], lastMarks = 0, lastWorn = 0;
  var stick = true, pendingReveal = null, wantFocus = false;
  var CAP = {
    layered: '输入在左，章节在右，都连着中间的核',
    growth: '资料和章节绕着核转，找到一份长出一份'
  };

  /* ===== 节点：页面上只放命中区和文字；纤维、光点都画在画布上 ===== */
  var ND = {}, TIPD = {}, FOUND_ORDER = [], FIRST = {}, SRCIDX = {};
  var STATE_NAME = { pending: '未开始', ready: '已就绪', feed: '进行中', active: '进行中', done: '已完成', final: '已完成', stopped: '已停止', skip: '已跳过' };
  /* 资料按类分成四片。tips 是这一类的资料（s 开头是采用的，u 开头是找到没采用的，f1 是没访问到的），found 是检索时找到的先后；a0、a1 是这一片在画面上的方向 */
  var DEND = [
    { id: 'k', name: '知识库', a0: 222, a1: 276, tips: ['u0', 's8', 's2', 'u1', 's9', 'u2', 's10', 'u3'], found: ['s8', 'u0', 's9', 'u1', 's10', 'u2', 'u3'] },
    { id: 'l', name: '本地上传与案例', a0: 192, a1: 222, tips: ['s1', 's12', 's3'], found: ['s12'] },
    { id: 'p', name: '政策文件', a0: 150, a1: 192, tips: ['u4', 's4', 'u5', 's6', 'u6'], found: ['s4', 'u4', 's6', 'u5', 'u6'] },
    { id: 'o', name: '公开数据', a0: 98, a1: 150, tips: ['u7', 's5', 'u8', 's7', 'f1', 'u9', 's11', 'u10'], found: ['s5', 'u7', 's7', 'u8', 's11', 'u9', 'u10'] }
  ];
  var CITE = { c1: ['s1', 's6', 's2'], c2: ['s2', 's5', 's6'], c3: ['s8', 's9', 'r1'], c4: ['s10', 's11', 's4'], c5: ['s4', 's12', 's11'], c6: ['s7', 's3', 's1'] };
  /* 下钻后看到的更细一级（演示数据）：材料=提取的要点；章节=小节 + 引用 + 待核查；外部系统=查到的三家 */
  var CHCITES = { c1: 7, c2: 7, c3: 9, c4: 6, c5: 6, c6: 5 };
  var CITEW = { c1: [3, 2, 2], c2: [3, 2, 2], c3: [3, 3, 3], c4: [2, 2, 2], c5: [2, 2, 2], c6: [2, 2, 1] };      /* 每一章的引用，分到它引的三份材料上各几处（和 CITE 的顺序对应，加起来是 CHCITES） */
  function citesOf(id) {      /* 这份材料到现在被引用了几处 */
    var n = 0;
    C.CHAPTERS.forEach(function (c, i) { var j = CITE[c.id].indexOf(id); if (j >= 0) n += CITEW[c.id][j] * S.chProg[i]; });
    return n;
  }
  var DET = {
    s1: ['研究范围', '三个问题', '交付要求'], s2: ['补贴退坡时间表', '双积分口径', '地方补贴清单'], s3: ['电池企业案例', '整车企业案例', '出海案例'],
    s4: ['2027 年目标', '支持方向', '准入条件'], s5: ['1–10 月销量', '渗透率 48%', '出口数据'], s6: ['2035 愿景', '渗透率目标', '基建规划'],
    s7: ['装机 TOP10', '磷酸铁锂占比', '月度趋势'], s8: ['产能分布', '整零配套', '用工与成本'], s9: ['车企布局', '出口口岸', '供应链短板'],
    s10: ['政策依赖度', '产线利用率', '协同机制'], s11: ['车桩比', '高速覆盖率', '运营商格局'], s12: ['泰国建厂', '欧洲合规', '渠道模式'],
    c1: ['研究背景', '对象界定'], c2: ['产业链全景', '关键环节'], c3: ['全国竞争格局', '区域对标', '海外市场'],
    c4: ['问题诊断', '机会识别'], c5: ['研究结论', '发展建议'], c6: ['证据清单', '数据来源'],
    x: ['企业 A · 126 件', '企业 B · 89 件', '企业 C · 64 件']
  };
  /* 核验发现的三处待核查（演示数据，和“核验证据”那一步点开看到的三条对得上）：在哪一章、出在哪份材料上（来源缺失的那一处没有材料）、是哪一类问题。
     图上的记号是一小段橙色虚线加一个空心圈，挂在那一章旁边、留在图上。挂在哪个方向、名字写在哪边不在这里定：
     画布按排布的规则挑空着的地方（不压别的点和线、不挡这一章的序号），见画布那一段的“排布的规则” */
  var ISSUES = [
    { id: 'w:c2', ch: 'c2', src: ['s5'], kind: '资料过期', text: '引用的产销数据为 2024 年口径' },
    { id: 'w:c3', ch: 'c3', src: [], kind: '来源缺失', text: '区域产能数据缺少直接来源' },
    { id: 'w:c4', ch: 'c4', src: ['s4', 's11'], kind: '口径冲突', text: '两份资料对“渗透率”的口径不一致' }
  ], ISSUE = {};
  var SAMPLE_CITE = CITE, SAMPLE_CITEW = CITEW, SAMPLE_CHCITES = CHCITES, SAMPLE_ISSUES = ISSUES;
  var DETN = {}, DETOF = {}, chapterBySource = {}, comparisonChapter = null;

  function syncOutlineGraph(outline) {
    var chapters = outline.chs.map(function (chapter, index) {
      var id = 'c' + (index + 1);
      var sourceId = example && !chapter.basis?.startsWith('按「') ? chapter.id : '';
      var sampleIssue = SAMPLE_ISSUES.find(function (issue) { return issue.ch === sourceId; });
      return {
        id: id, n: index + 1, name: chapter.t.trim(), sections: chapter.subs.map(function (title) { return title.trim(); }),
        sourceId: sourceId, citations: SAMPLE_CHCITES[sourceId] || 0,
        issue: sampleIssue ? Object.assign({}, sampleIssue, { id: 'w:' + id, ch: id }) : null
      };
    });
    C.setOutline(chapters, outline.title.trim() || C.TITLE, example);

    CITE = {}; CITEW = {}; CHCITES = {}; ISSUES = []; ISSUE = {}; chapterBySource = {};
    DETN = {}; DETOF = {};
    Object.keys(DET).filter(function (id) { return id === 'x'; }).forEach(function (id) {
      addDetails(id, DET[id]);
    });
    chapters.forEach(function (chapter) {
      var id = chapter.id;
      CITE[id] = SAMPLE_CITE[chapter.sourceId] || [];
      CITEW[id] = SAMPLE_CITEW[chapter.sourceId] || [];
      CHCITES[id] = chapter.citations;
      if (chapter.sourceId) chapterBySource[chapter.sourceId] = id;
      if (chapter.issue) {
        ISSUES.push(chapter.issue);
        ISSUE[id] = ISSUE[chapter.issue.id] = chapter.issue;
      }
      addDetails(id, chapter.sections);
      if (chapter.citations) {
        DETN['d:' + id + ':cite'] = { label: '引用', parent: id, kind: 'cite' };
        DETOF[id].push('d:' + id + ':cite');
      }
    });
    comparisonChapter = chapterBySource.c3;
    syncReportDrops();

    $('nodes').replaceChildren();
    ND = {}; FOUND_ORDER = []; P = {}; lastRings.length = 0;
    SPEC = buildNodes();
    if (viz) {
      sel = null; selList = false;
      setHov(null, null, null, null);
      hideTip();
      FIN.plans = {};
      mkViz();
      viz.resize(W, H, dpr);
      viz.pad(padNow);
      jump = true;
      dirty = true;
    }
  }

  function addDetails(parent, labels) {
    DETOF[parent] = labels.map(function (label, index) {
      var id = 'd:' + parent + ':' + index;
      DETN[id] = { label: label, parent: parent, kind: 'item' };
      return id;
    });
  }
  /* 圆桌讨论（多 Agent）：主持在中间（rt），四个 Agent 围着（rt.xxx）；说过的话是各自外侧的小点（rs.xxx），下钻才看得到。
     这里只说有谁、各是什么角色、说过哪几句；坐在哪、话挂在哪一侧不在这里定——画布按排布的规则算（放在章节臂梢和资料臂根之间的空当里；
     座位排在背着核的那一段弧上，质疑和立论各在一头，佐证、补充在中间；说过的话挑不互相压的方向，名字写在外侧）。
     算出来的结果（side：名字写在左还是右；w、w0、cam：这一簇多宽、下钻时镜头怎么对）在画布建好以后由 layoutMeta() 填回来 */
  var RT = (function () {
    var T = C.TABLE, seats = [], says = [], SAY = {}, SEAT = {};
    T.agents.forEach(function (a) { if (a.id !== 'host') { SEAT[a.id] = { id: 'rt.' + a.id, role: a.role, alt: !!a.alt, agent: a, says: [] }; seats.push(SEAT[a.id]); } });
    T.says.forEach(function (s) {
      var cl = null, y;
      if (!s.node || !SEAT[s.who]) return;
      T.claims.forEach(function (c) { if (c.id === s.node) cl = c; });
      y = { id: 'rs.' + s.node, side: 'r', role: s.role, at: s.at, who: s.who, job: s.job, text: s.text, short: s.short, claim: cl,
        re: s.re ? 'rs.' + s.re : null, no: cl ? T.claims.indexOf(cl) + 1 : s.re ? +s.re.slice(1) : 0 };      /* re：这句话说的是哪条判断；no：是第几条判断（或者它说的是第几条） */
      says.push(y); SAY[y.id] = y; SEAT[s.who].says.push(y);
    });
    return { seats: seats, says: says, SAY: SAY, who: null, fx: { on: false, t: -9 },      /* who：点开的是哪个 Agent；fx：下钻进去 / 退出来的那一刻，说过的话跟着长出来 / 收回去 */
      w: 1.86, w0: .99, cam: { dy: .08, hide: 1.8, up: .6 } };      /* 这一簇连说过的话有多宽、只算座位有多宽；下钻时镜头怎么对（中心比主持低多少、核在主持上方多远、上沿比主持高多少）。画布建好以后按算出来的填 */
  })();
  function isRt(id) { return /^(rt|rs)(\.|$)/.test(id); }
  function rtZoom() {      /* 下钻圆桌拉多近：按右边让出来以后剩下的宽度定，两边的名字不被盖住、不被边缘切掉。
                              剩下的宽度不够把每个人说过的话也摆开时（RT.tight），图上只拉近到五个 Agent，说过的话在右边的对话里看 */
    var free = W - padFor().pad;
    RT.tight = free < 560;
    return RT.tight ? C.clamp((free - 150) / (RT.w0 + .11), 110, 240) : C.clamp((free - 256) / RT.w, 130, 240);
  }
  function mkNode(host, id, kind, d) {
    var el = document.createElement('button');
    el.type = 'button'; el.className = 'n';
    el.setAttribute('data-id', id); el.setAttribute('data-kind', kind);
    el.style.setProperty('--d', d + 'px');
    el.innerHTML = '<span class="n-num"></span><span class="n-label"><b></b><small></small></span>';
    host.appendChild(el);
    return { el: el, id: id, kind: kind, d: d, num: el.querySelector('.n-num'), b: el.querySelector('b'), small: el.querySelector('small'), c: {} };
  }
  function buildNodes() {
    var host = $('nodes');
    C.SOURCES.forEach(function (s, j) { SRCIDX[s.id] = j; });
    DEND.forEach(function (d) {
      d.tips.forEach(function (id) { TIPD[id] = d.id; ND[id] = mkNode(host, id, 'src', 22); });
      FIRST[d.id] = FOUND_ORDER.length; FOUND_ORDER = FOUND_ORDER.concat(d.found);
      ND['D:' + d.id] = mkNode(host, 'D:' + d.id, 'cap', 8);
    });
    C.CHAPTERS.forEach(function (c) { ND[c.id] = mkNode(host, c.id, 'ch', 30); ND[c.id].num.textContent = c.n; });
    Object.keys(DETN).forEach(function (id) { ND[id] = mkNode(host, id, 'det', 18); });
    ND['in'] = mkNode(host, 'in', 'in', 24); C.REQS.forEach(function (r) { ND[r.id] = mkNode(host, r.id, 'req', 22); });
    if (linked) {
      ND.rv = mkNode(host, 'rv', 'rv', 28);
      ND.rv.el.hidden = true;
    }
    ND.rep = mkNode(host, 'rep', 'rep', 34); ND.x = mkNode(host, 'x', 'ext', 24); ND.r1 = mkNode(host, 'r1', 'bud', 22);
    if (hasRoundtable) {
      ND.rt = mkNode(host, 'rt', 'hub', 26); RT.seats.forEach(function (s) { ND[s.id] = mkNode(host, s.id, 'seat', 24); });
      RT.says.forEach(function (y) { ND[y.id] = mkNode(host, y.id, 'say', 18); }); ND['D:rt'] = mkNode(host, 'D:rt', 'cap', 8);
    }
    ISSUES.forEach(function (x) { ND[x.id] = mkNode(host, x.id, 'flag', 18); });
    ND.core = mkNode(host, 'core', 'core', 90);
    /* 交给画布的只有“有什么”：几项研究需求、哪几类资料、按找到的先后排的资料、几章各几节、外部系统、测算结果、待核查挂在哪一章、圆桌上有谁说过什么。
       摆在哪由画布按排布的规则算。wide（横着还是竖着）和 view（内容区多大）在建画布的时候填 */
    return {
      wide: false, view: null, reqs: C.REQS.length, tail:linked ? {review:"rv"} : null,
      groups: DEND.map(function (d) { return { id: d.id, name: d.name }; }),
      sources: ['s1', 's2', 's3'].concat(FOUND_ORDER, ['f1']).map(function (id) { return { id: id, group: TIPD[id], given: id === 's1' || id === 's2' || id === 's3', late: id === 'f1' }; }),
      chapters: C.CHAPTERS.map(function (c) { return { id: c.id, sections: c.sections.length }; }),
      exts: [{ id: 'x', tips: 3, name: '科技专题服务系统' }], buds: [{ id: 'r1' }],
      details: Object.keys(DETOF).map(function (pid) { return { parent: pid, items: DETOF[pid], r: /^c\d+$/.test(pid) ? .4 : .42 }; }),
      flags: ISSUES.map(function (x) { return { id: x.id, parent: x.ch }; }),
      tables: hasRoundtable ? [{ id: 'rt', seats: RT.seats.map(function (s) { return { id: s.id, role: s.role, alt: s.alt, says: s.says.map(function (y) { return { id: y.id, role: y.role }; }) }; }) }] : []
    };
  }
  /* 画布建好以后，把它按规则算出来的东西取回来：名字写在点的哪一侧（说过的话、待核查的记号、挤在一起的外部系统），圆桌这一簇有多大、下钻时镜头怎么对 */
  function layoutMeta() {
    var M = viz.meta || {}, c = viz.cluster ? viz.cluster('rt') : null;
    Object.keys(ND).forEach(function (id) { var s = M[id] && M[id].side; if (s) ND[id].el.setAttribute('data-lab', s); else ND[id].el.removeAttribute('data-lab'); });
    RT.says.forEach(function (y) { if (M[y.id]) y.side = M[y.id].side; });
    if (c) { RT.w = Math.max(1.2, c.w); RT.w0 = Math.max(.6, c.w0); RT.cam = { dy: c.dy, hide: c.hide, up: c.up }; }
  }
  /* 朝向（排布的规则第六条）：图能用的地方宽，整张图横过来放得更大（资料在左下、章节在右上、报告在最右）；窄或者接近方的，竖着。
     “能用的地方”= 内容区去掉对话卡片占的宽度：卡片收着时宽，展开时窄。所以朝向跟着它走——卡片展开 / 收起、内容区大小变了，就重新定；
     换方向时整张图绕着核转过去（和卡片的滑动同时走），不是一下跳过去。按 H 可以手动切换，手动切过以后就听手动的。要回到“一直竖着”，把 WIDE_AUTO 改成 false */
  var WIDE_AUTO = true, wideNow = false, wideUser = false, wideSet = true;      /* wideUser：手动切过方向，之后不再自动；wideSet：朝向定过了没有 */
  function wantWide() {      /* （宽 − 96 − 卡片占的宽度）÷（高 − 252）：到 1.2 就横着；已经横着的，降到 1.1 以下才转回去（在临界的宽度附近不来回转） */
    var r = stage.getBoundingClientRect(), pad = sideEl.hasAttribute('data-fold') ? 0 : Math.min(452, Math.round(r.width * .55)), q = (r.width - 96 - pad) / Math.max(1, r.height - 252);
    return wideNow ? q >= 1.1 : q >= 1.2;
  }
  function autoWide(jump) { var w; if (!WIDE_AUTO || wideUser || !wideSet || !viz) return; w = wantWide(); if (w !== wideNow) setWide(w, jump); }
  function mkViz(V) {
    var r = stage.getBoundingClientRect();
    SPEC.wide = wideNow; SPEC.view = { w: Math.max(320, Math.round(r.width)), h: Math.max(440, Math.round(r.height)) };
    viz = (V || VIZ).create($('cv'), SPEC); layoutMeta();
  }
  function setWide(v, jump) {      /* 换方向：画布里两个朝向都排好了，这里只是让它转过去（jump：一下到位）；名字写在哪一侧、圆桌那一簇多大跟着换 */
    v = !!v; if (v === wideNow) return;
    wideNow = v; viz.orient(v, !!jump || reduce); layoutMeta();
    if (sel && sel.kind === 'rt') viz.focusOn('rt', rtZoom(), RT.cam);
    dirty = true;
  }
  function applyNode(nd, p, x, y, k) {
    var c = nd.c, el = nd.el, v, relabel = false;
    if (c.state !== p.state) { el.setAttribute('data-state', p.state); c.state = p.state; relabel = true; }
    v = !p.label; if (c.nolabel !== v) { toggleAttr(el, 'data-nolabel', v); c.nolabel = v; }
    v = p.b || ''; if (c.b !== v) { nd.b.textContent = v; c.b = v; relabel = true; }
    v = p.small || ''; if (c.small !== v) { nd.small.textContent = v; c.small = v; }
    v = k > .3; if (c.shown !== v) { el.style.visibility = v ? '' : 'hidden'; el.tabIndex = v && nd.kind !== 'cap' ? 0 : -1; c.shown = v; }
    v = 'translate(' + (x - nd.d / 2).toFixed(1) + 'px,' + (y - nd.d / 2).toFixed(1) + 'px)';
    if (c.tf !== v) { el.style.transform = v; c.tf = v; }
    v = !!p.warn; if (c.warn !== v) { toggleAttr(el, 'data-warn', v); c.warn = v; relabel = true; }
    v = !!p.hl; if (c.hl !== v) { toggleAttr(el, 'data-hl', v); c.hl = v; }
    if (relabel) el.setAttribute('aria-label', (p.name || p.b || '') + '，' + STATE_NAME[p.state] + (p.warn ? '，需留意' : ''));
  }

  /* ===== 尺寸 ===== */
  function resize() {
    var r = stage.getBoundingClientRect();
    if (!wideSet && r.width >= 320) wideSet = true;      /* 打开的那一刻内容区还没有大小（页面在后台加载）：第一次有了大小再定朝向 */
    autoWide(true);      /* 内容区大小变了：朝向重新定（改窗口大小时一下到位，不转） */
    W = Math.max(320, Math.round(r.width)); H = Math.max(440, Math.round(r.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    viz.resize(W, H, dpr);
    syncPad();
    jump = true; dirty = true;
  }
  /* 悬浮卡片盖住的宽度：网络、读数、下方那句话都按剩下的区域居中；收起就是整个画面。
     收起 / 展开时这个宽度不是一下跳过去：跟卡片用同一条曲线、同样的时长走完（样式里的 --fold、--fold-ease），网络和文字就和卡片一起动。改窗口大小时直接到位 */
  var FOLD_T = .36, foldEase = bezier(.2, 0, 0, 1), padNow = 0, padLow = 0, padAnim = null;
  function bezier(x1, y1, x2, y2) {      /* 和样式里的 cubic-bezier 是同一条曲线 */
    return function (x) {
      var s = x, i, f, d;
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      for (i = 0; i < 12; i++) {
        f = 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s - x;
        if (Math.abs(f) < 1e-6) break;
        d = 3 * (1 - s) * (1 - s) * x1 + 6 * (1 - s) * s * (x2 - x1) + 3 * s * s * (1 - x2);
        if (Math.abs(d) < 1e-6) break;
        s = C.clamp(s - f / d, 0, 1);
      }
      return 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
    };
  }
  function applyPad(px, pxb) {
    padNow = px; padLow = pxb == null ? px : pxb;
    viz.pad(px);
    stage.style.setProperty('--padr', (Math.round(px * 10) / 10) + 'px');
    stage.style.setProperty('--padb', (Math.round(padLow * 10) / 10) + 'px');
  }
  /* 右边被占掉多宽：卡片开着，是卡片；卡片收着、点开了圆桌，是“圆桌对话”（内容区太窄就不放）。
     卡片收着、已经开始执行时，右上角还有“生成的内容”那几条短线——它们不占地方，网络不用让 */
  function padFor() {
    var full = Math.min(452, Math.round(W * .55)), folded = sideEl.hasAttribute('data-fold'), exec = folded && !!S && !S.pre, talk = exec && !!sel && sel.kind === 'rt' && W >= 600, pad = !folded ? full : talk ? 344 : 0;
    /* low：右边是“圆桌对话”，剩下的宽度又放不下一排智能体时——下方那一块不跟着让位，按整个内容区居中；对话只占上半截，不压住它 */
    return { pad: pad, outs: exec && !talk, talk: talk, low: talk && W - pad < 600 };
  }
  function syncPad(anim) {
    var full = Math.min(452, Math.round(W * .55)), PF = padFor(), pad = PF.pad, free = W - pad;
    toggleAttr(stage, 'data-outs', PF.outs); toggleAttr(stage, 'data-talk', PF.talk); toggleAttr(stage, 'data-low', PF.low);
    if (PF.low) free = Math.max(free, 721);      /* 下方那一块按整个内容区排的时候，进度条、提示不用再收窄 */
    /* 卡片让出来的地方有多宽：窄了就收掉左下角的提示、把进度条缩短，不和左下角的按钮挤在一起 */
    toggleAttr(stage, 'data-nohint', free <= 720);
    toggleAttr(stage, 'data-short', free <= 620);
    /* 走到一半又点回去：只走剩下的那一段，时长按比例缩短（浏览器对卡片的过渡也是这么处理的），两边才对得上 */
    var padb = PF.low ? 0 : pad, far = Math.max(Math.abs(pad - padNow), Math.abs(padb - padLow)), prog = 1, r1, r2;
    /* 时长跟卡片滑动的一样：卡片滑完整一趟就是 FOLD_T（右边换成别的东西时，让出的宽度变得少，时长也不缩）；走到一半又反过来，按已经走了多少缩短 */
    if (padAnim && padAnim.hold == null) { r1 = Math.abs(padAnim.b - padAnim.a); r2 = Math.abs(padAnim.b2 - padAnim.a2); prog = C.clamp(r1 >= r2 ? (r1 > 1 ? Math.abs(padNow - padAnim.a) / r1 : 1) : Math.abs(padLow - padAnim.a2) / r2, .1, 1); }
    if (anim && !reduce && far > .5) padAnim = { a: padNow, b: pad, a2: padLow, b2: padb, t: 0, dur: FOLD_T * prog, fresh: true, hold: null };
    else { padAnim = null; applyPad(pad, padb); }
    if (sel && sel.kind === 'rt') viz.focusOn('rt', rtZoom(), RT.cam);
  }

  /* ===== 右侧对话列 ===== */
  var execution, sideC = {};
  function expertAvatar() {
    return '<span class="expert-avatar" data-portrait="' + esc(expert.id) + '" aria-hidden="true"></span>';
  }
  function showExpertDecision() {
    const result = launch.expertResult;
    const rel = result.relevance;
    const title = {
      high: expert.name + '已接手', partial: expert.name + '负责部分内容',
      unrelated: '本次没有调用' + expert.name, unclear: '先确认需求，再决定是否调用' + expert.name
    }[rel];
    const card = PE.recog.querySelector('.expert-result');
    card.dataset.relevance = rel;
    card.innerHTML = '<div class="expert-head">' + expertAvatar() + '<strong>' + esc(title) + '</strong>' +
      '<span class="expert-badge">' + relevanceLabels[rel] + '</span></div>' +
      '<p class="expert-message">' + esc(result.display_message) + '</p>' +
      (rel === 'partial' ? '<div class="expert-tasks"><b>专家负责</b>' +
        result.applicable_tasks.map(task => '<span>' + esc(task) + '</span>').join('') + '</div>' : '') +
      (rel === 'unrelated' ? '<button class="expert-force" type="button">仍使用该专家</button>' : '') +
      (launch.templateSpec ? '<p class="expert-note">已使用「' + esc(launch.templateSpec.name || launch.template) +
        '」：大纲和技能以模板为准，专家负责问清需求、统一写作规范和交付前自查。</p>' : '');
    $('dockAsk').querySelector('.expert-source').hidden = rel === 'unrelated';
    PE.sums[0] = expert.name + ' · ' + relevanceLabels[rel] + (rel === 'unrelated' ? '，未调用' : '');
    PE.rc[0] = null;
    dirty = true;
  }
  function reconsiderExpert(answer, force) {
    if (!expert || (force && !S?.pre) || (!force && (!answer || launch.expertResult.relevance !== 'unclear'))) return;
    launch.expertResult = experts.judge({expertId:expert.id, query:launch.prompt, answer, force,
      templateSpec:launch.templateSpec, skills:launch.skills});
    showExpertDecision();
    // Recompute only before the outline editor opens. Never replace an edited outline.
    if (!launch.templateSpec && S.pre && S.ev.id !== 'outline') OLX.refreshExpert();
    persistVisualization(true);
  }
  function rowHtml(ev) {
    return '<li class="l3-item" data-key="' + ev.id + '" data-ev="' + ev.id + '">' +
      '<button class="l3-row" type="button" aria-expanded="false"><span class="ico ti"></span><span class="txt"><span class="line"><span class="ev"></span><span class="sum"></span>' +
      (ev.badge ? '<span class="skill">' + ev.badge + '</span>' : '') +
      '<span class="ico x" data-i="chevron-right" data-s="12"></span></span><span class="det"></span></span></button>' +
      '<div class="l4-wrap"><div class="l4"><div class="l4-in"></div></div></div></li>';
  }
  function bindReportIcon(card) {
    const icon = card.querySelector('report-hover-icon');
    let hovered = false;
    const sync = () => icon.toggleAttribute('expanded', hovered || !!card.querySelector(':focus-visible'));
    card.addEventListener('pointerenter', event => { hovered = event.pointerType === 'mouse'; sync(); });
    card.addEventListener('pointerleave', () => { hovered = false; sync(); });
    card.addEventListener('focusin', sync);
    card.addEventListener('focusout', () => queueMicrotask(sync));
  }
  var unmountConfirmedOutline=null;
  function buildSide() {
    const retainedOutline=unmountConfirmedOutline && OLX._state().confirmed && PE?.outlineSlot;
    if (unmountConfirmedOutline && !retainedOutline) { unmountConfirmedOutline(); unmountConfirmedOutline=null; }
    if (qualityUI) {
      qualityUI.unmount();qualityUI=null;quality=null;
      $('task').removeAttribute('data-quality-active');
      delete $('task').dataset.reviewPhase;
      delete execution.card.dataset.reviewPhase;
    }
    var metas = ['本地上传 · 2 KB', '知识库 · 政策', '案例广场'];
    var attachments = example ? null : (launch.attachments || []);
    var reportType = example ? '战略分析报告' : launch.type;
    var template = example ? '产业研究报告模板' : launch.template;
    const steps = [
      ['book-open', '阅读输入材料', '任务描述与 ' + (expert ? attachments.length : 3) + ' 份资料'],
      ['brain', '识别四项研究需求', '已识别 3 项，' + ownReq().name + '待确认'],
      ['shield-check', '确定需要补充的信息', '还需要确认 1 项']
    ];
    if (expert) steps.unshift(['search', '判断专家适用范围', '']);
    var longNeed = C.NEED.length > 96 || (C.NEED.match(/\n/g) || []).length >= 3;
    var chosenSkills = !example && Array.isArray(launch?.skills) ? launch.skills : [];
    var skillMeta = chosenSkills.length
      ? '<span class="mi"><svg class="ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5a2 2 0 1 1 4 0v1h3.5A1.5 1.5 0 0 1 19 6v3.5h-1a2 2 0 1 0 0 4h1V17a1.5 1.5 0 0 1-1.5 1.5H14v-1a2 2 0 1 0-4 0v1H6.5A1.5 1.5 0 0 1 5 17v-3.5h1a2 2 0 1 0 0-4H5V6a1.5 1.5 0 0 1 1.5-1.5H10Z"/></svg>' +
        esc(chosenSkills.length === 1 ? chosenSkills[0] : chosenSkills[0] + ' 等 ' + chosenSkills.length + ' 个技能') + '</span>'
      : '';
    var h = '<div class="u-turn" data-pre="user"><div class="u-files">' + (attachments ? attachments.map(function (file) {
      var icon = file.source === 'knowledge' ? 'library' : 'file-text';
      return '<div class="tile"><span class="ti">' + ico(icon, 16) + '</span><span class="tt"><span class="tn">' + esc(file.name || '') + '</span></span></div>';
    }).join('') : C.SOURCES.slice(0, 3).map(function (s, i) {
      return '<div class="tile" data-node="g:' + s.id + '"><span class="ti"><span class="ico" data-i="' + s.icon + '" data-s="16"></span></span><span class="tt"><span class="tn">' + s.name + '</span><span class="tm">' + metas[i] + '</span></span></div>';
    }).join('')) + '</div>' +
      '<div class="bubble" data-node="need"' + (longNeed ? ' data-collapsible="true" data-collapsed="true"' : '') + '><div class="bubble-text">' + esc(C.NEED) + '</div>' +
      (longNeed ? '<button type="button" class="bubble-toggle" aria-expanded="false">展开全文</button>' : '') + '</div>' +
      '<div class="u-meta"><span class="mi"><span class="ico" data-i="layers" data-s="14"></span>' + esc(reportType) + '</span>' +
      '<span class="mi"' + (example ? ' data-node="i:tpl"' : '') + '><span class="ico" data-i="template" data-s="14"></span>' + esc(template) + '</span>' +
      skillMeta +
      (expert ? '<span class="mi expert-tag">' + expertAvatar() + esc(expert.name) + '</span>' : '') + '</div></div>' +
      '<div class="a-turn" data-pre="recog">' + (expert ? '<section class="expert-result" aria-label="专家调用" aria-live="polite"></section>' : '') +
      '<div class="pg" data-open><button class="pg-head" type="button" aria-expanded="true"><span class="pg-lead"><canvas class="orb" width="40" height="40"></canvas></span><span class="pg-title"></span><span class="pg-now"></span><span class="pg-meta"></span><span class="ico chev" data-i="chevron-down" data-s="16"></span></button>' +
      '<div class="pg-body"><div><ol class="l3-list">' + steps.map(function (r) {
        return '<li class="l3-item" hidden><div class="l3-row"><span class="ico" data-i="' + r[0] + '" data-s="14"></span><span class="txt"><span class="line"><span class="ev">' + r[1] + '</span><span class="sum"></span></span></span></div></li>';
      }).join('') + '</ol></div></div></div><p class="ptext" hidden>还需要确认 1 项研究信息，请在下方补充。</p></div>' +
      '<div class="divider" data-pre="divider" hidden>已确认并提交研究需求</div>' +
      '<div class="a-turn" data-pre="ol" hidden><p class="ptext">报告大纲已生成，请核对后确认。</p>' + OLX.cardHtml() +
      '<div class="olx-runs"></div>' +
      '<div data-confirmed-outline-slot hidden></div></div>';
    const cardTitle = esc(OLX._state().confirmed ? OLX._state().title : C.TITLE);
    const cardText = '<span class="ct">' + cardTitle + '</span><span class="cm"></span>';
    const cardMain = linked
      ? '<button type="button" class="cx card-open" aria-label="打开报告：' + cardTitle + '" disabled>' + cardText + '</button>'
      : '<span class="cx">' + cardText + '</span>';
    h += '<div class="a-turn" data-execution hidden><div class="pg" data-open>' +
        '<button class="pg-head" type="button" aria-expanded="true"><span class="pg-lead"><canvas class="orb" width="40" height="40"></canvas></span><span class="pg-title"></span><span class="pg-now"></span><span class="pg-meta"></span><span class="ico chev" data-i="chevron-down" data-s="16"></span></button>' +
        '<div class="pg-body"><div><ol class="l3-list">' +
        '<li class="l3-item older" hidden><button class="l3-row older-row" type="button" aria-expanded="false"><span class="ico" data-i="chevron-right" data-s="14"></span><span class="txt"><span class="line"><span class="ev"></span></span></span></button></li>' +
        '</ol></div></div></div>' +
        '<div class="card" hidden><span class="ci"><report-hover-icon aria-hidden="true"></report-hover-icon></span>' + cardMain +
        '<button class="cb" type="button" title="下载 Markdown" aria-label="下载 Markdown" hidden>' + ico('download', 16) + '</button><span class="prog"></span></div>' +
        '<div class="smr" hidden><p class="smr-h">核心结论</p><ol class="smr-ol">' + C.SUMMARY.map(function (x) { return '<li>' + x.t + '<span class="cite">' + x.c + '</span></li>'; }).join('') + '</ol></div>' +
        '<p class="ptext closing" hidden>报告初稿已生成。模拟执行中有 3 处待核查<span class="cite">3</span>。</p></div>';
    hist.innerHTML = h;
    hydrate(hist);
    const bubbleToggle = hist.querySelector('.bubble-toggle');
    if (bubbleToggle) {
      bubbleToggle.addEventListener('click', event => {
        event.stopPropagation();
        const bubble = bubbleToggle.closest('.bubble');
        const collapsed = bubble.getAttribute('data-collapsed') === 'true';
        bubble.setAttribute('data-collapsed', collapsed ? 'false' : 'true');
        bubbleToggle.setAttribute('aria-expanded', collapsed ? 'true' : 'false');
        bubbleToggle.textContent = collapsed ? '收起' : '展开全文';
      });
    }
    const at = hist.querySelector('[data-execution]');
    execution = {
      aturn: at, pg: at.querySelector('.pg'), head: at.querySelector('.pg-head'), title: at.querySelector('.pg-title'), now: at.querySelector('.pg-now'), meta: at.querySelector('.pg-meta'),
      orb: at.querySelector('canvas.orb'), olderLi: at.querySelector('.l3-item.older'), olderBtn: at.querySelector('.older-row'), olderEv: at.querySelector('.older-row .ev'),
      card: at.querySelector('.card'), cardTitle: at.querySelector('.ct'), openCard: at.querySelector('.card-open'), cm: at.querySelector('.cm'), cb: at.querySelector('.cb'), prog: at.querySelector('.prog'), closing: at.querySelector('.closing'), sum: at.querySelector('.smr'),
      rows: new Map(), messages: [], c: {}
    };
    bindReportIcon(execution.card);
    PE = { user: hist.querySelector('[data-pre="user"]'), recog: hist.querySelector('[data-pre="recog"]'), divider: hist.querySelector('[data-pre="divider"]'), rc: [], sums: steps.map(step => step[2]) };
    PE.steps = steps;
    if (expert) showExpertDecision();
    PE.pg = PE.recog.querySelector('.pg'); PE.title = PE.recog.querySelector('.pg-title'); PE.meta = PE.recog.querySelector('.pg-meta'); PE.orb = PE.recog.querySelector('canvas.orb'); PE.list = PE.recog.querySelector('.l3-list'); PE.rows = PE.list.querySelectorAll('.l3-item'); PE.text = PE.recog.querySelector('.ptext');
    PE.opts = $('dockAsk').querySelectorAll('.qopt'); PE.next = $('qNext'); PE.ok = $('cfOk');
    PE.olTurn = hist.querySelector('[data-pre="ol"]'); PE.outlineSlot = PE.olTurn.querySelector('[data-confirmed-outline-slot]'); PE.olRuns = PE.olTurn.querySelector('.olx-runs'); PE.olText = PE.olTurn.querySelector('.ptext');
    if (retainedOutline) { PE.outlineSlot.replaceWith(retainedOutline);PE.outlineSlot=retainedOutline; }
    OLX.rebind();
    dockC = {}; sideC = {};
    dirty = true;
  }
/* ===== 文章大纲（左卡片） =====
     设计稿：docs/大纲生成与确认-设计需求.md。分工：左边这张卡片管“看、自己改”，右边对话管“让 AI 改、留记录”。
     列表的结构、检查文案、光标落点照现有产品的 outline-review；上移下移换成悬停才出现的拖拽手柄（PRD），Alt + 上下也能移。
     演示数据：六章 = 产业研究报告模板；小节名和图上下钻的小节一字不差；“依据”只用这一步真实有的东西（四项研究需求、模板、三份资料）。 */
  var OLX = (function () {
    var HOLD_P = .66, GEN_P = .6;      /* GEN_P 之前是“正在拟定大纲”（图上章节在长），之后出卡片；HOLD_P 停住等确认 */
    var DONE_TXT = '报告大纲已生成，请核对后确认。';      /* 用户一动手，时间轴就停在这里等他确认 */
    var ORIG = C.CHAPTERS.map(function (c) { return { id: c.id, name: c.name }; });
    var SUBN = { c1: ['研究背景', '对象界定'], c2: ['产业链全景', '关键环节'], c3: ['全国竞争格局', '区域对标', '海外市场'], c4: ['问题诊断', '机会识别'], c5: ['研究结论', '发展建议'], c6: ['证据清单', '数据来源'] };
    var NOTE = {
      c1: '界定研究对象、范围和评价口径，说明数据来源。', c2: '拆解产业链结构，找出决定竞争力的关键环节。', c3: '全国格局与区域对标，看集中度和份额走向。',
      c4: '从现状和对标里诊断问题、识别机会。', c5: '给企业管理层的结论与分阶段建议。', c6: '报告引用的证据清单与数据来源。'
    };
    var BASIS = {
      c1: '研究范围「中国市场；未来三年」 · 模板第 1 章', c2: '研究主题「新能源汽车行业」 · 模板第 2 章 · 政策汇编',
      c3: '研究目标「重点看竞争格局和区域差异」 · 模板第 3 章 · 对标案例', c4: '研究目标「判断发展趋势」 · 模板第 4 章',
      c5: '目标读者「企业管理层；业务规划」 · 模板第 5 章', c6: '模板第 6 章 · 技能「引用核验」'
    };
    var SK0 = { c2: ['七链产业分析'], c3: ['企业检索与诊断'], c4: ['观点论证'], c6: ['证据核验'] };
    /* 写作指令的默认问题（照截图那版的写法：“本章回答：……”） */
    /* 预填只给一条核心问题（12-10 定的：尾句那类全局原则不在每章重复）；一行一条，逐条注入、逐条回检 */
    var INSTR0 = {
      c1: '本章回答：研究对象和口径怎么界定？',
      c2: '本章回答：哪些环节决定产业链上的竞争力？',
      c3: '本章回答：全国格局向头部集中到什么程度，区域差异在哪里？',
      c4: '本章回答：主要问题和机会各是什么？',
      c5: '本章回答：给管理层的建议分几步走？',
      c6: '本章回答：全部引用的出处是否齐备？'
    };
    /* Keep the outline-specific tools and resolve renamed catalog skills by their earlier labels. */
    const catalog = (window.WorkbenchSkills?.catalog || []).filter(skill => skill.tab === '业务' || expert);
    const catalogByName = new Map();
    for (const skill of catalog) {
      catalogByName.set(skill.name, skill);
      if (skill.legacyName) catalogByName.set(skill.legacyName, skill);
      if (skill.id === 'industry') catalogByName.set('七链产业分析', skill);
    }
    function skillName(name) { return catalogByName.get(name)?.name ?? name; }
    function outlineSkillNames(names) {
      return Array.isArray(names) ? [...new Set(names.map(skillName))] : [];
    }
    const skillDefinitions = new Map([
      ['证据核验', '逐条核对报告中的可验证主张，标记为已核对、存疑或缺来源'],
      ['报告写作', '优先用你给的材料和已有结果，关键结论缺支撑时按主题补查'],
      ['区域创新活力与协同', '按地区和年份查活力、要素或协同指标'],
      ['技术研判', '结合产业链路线图、关键节点和企业技术评价做初步研判'],
      ['观点论证', '把观点拆成可检验的主张，梳理支持证据、反例和待验证假设'],
      ['七链产业分析', '按产业定位产业链，分析周期、关键节点、瓶颈和竞争力'],
      ['政策检索与适配', '按关键词、行业或层级检索政策，匹配主体、做区域推演'],
      ['科技服务机构分析', '查科技服务机构的指标和模型结果'],
      ['企业检索与诊断', '定位企业，查技术、经营或竞争力评价和诊断排名'],
      ['产业招引与培育', '按目标查候选企业，整理推荐依据']
    ].filter(([name]) => !catalogByName.has(name)));
    for (const skill of catalog) skillDefinitions.set(skill.name, skill.description);
    const skillGroups = [
      ['检索与分析', ['七链产业分析', '企业检索与诊断', '政策检索与适配', '区域创新活力与协同', '科技服务机构分析', '产业招引与培育']],
      ['研判与论证', ['技术研判', '观点论证']],
      ['写作与核验', ['报告写作', '证据核验']]
    ].map(([group, names]) => [group, names.filter(name => !catalogByName.has(name))])
      .filter(([, names]) => names.length);
    if (catalog.length) skillGroups.push(['技能广场', catalog.map(skill => skill.name)]);
    var LINE0 = [{ t: '现状界定', at: 0 }, { t: '产业链拆解', at: 1 }, { t: '竞争对标', at: 2 }, { t: '结论建议', at: 4 }];
    var grow = null;      /* 拟定大纲：n 落下了几章，sent 送出了几粒光，done 全部落完（12-26） */
    var EL = null, CHIPSEL = null, ST = null, KN = 0, runGen = 0, RUNLOG = [], cache = {}, drag = null, TA_PH0 = '', GATES = {};

    function cp(o) { return JSON.parse(JSON.stringify(o)); }
    function stageW() { try { return stage.getBoundingClientRect().width || 1200; } catch (e) { return 1200; } }
    function mkCh(id, name, note, subs, sk) {
      return { key: 'k' + (++KN), id: id || '', t: name || '', note: '', basis: id ? BASIS[id] : '按你的修改要求补充 · 原依据见相邻章节', subs: (subs || []).slice(), sm: (subs || []).map(function () { return ''; }), ssk: (subs || []).map(function () { return []; }), sk: outlineSkillNames(sk), instr: (id && INSTR0[id]) || '', mark: '' };      /* 写作指令预填“本章回答：…”（现有版行为，12-09 他定回来的） */
    }
    function addSub(ch, t, mark) { ch.subs.push(t || ''); ch.sm.push(mark || ''); if (!ch.ssk) ch.ssk = []; ch.ssk.push([]); }
    function skTarget(ch, j) { if (j == null) return ch.sk; if (!ch.ssk) ch.ssk = []; while (ch.ssk.length < ch.subs.length) ch.ssk.push([]); return ch.ssk[j]; }
    const specificSkillTopics = {
      '市场规模与增长分析': /市场规模|市场容量|市场份额|市场增速|市场增长|规模与增速/,
      '重点企业对标分析': /企业对标|企业布局|竞争者(?:产品|能力|对比)|竞品对比|重点企业对比/,
      '产学研合作网络分析': /产学研|(?:高校|科研机构|研究团队).*(?:合作|布局)|合作(?:网络|机构)|技术创新与科研布局/
    };
    // Prefer a specific chapter match within either the manual or recommended choices.
    const skillTopics = {
      '产业链与七链分析': /产业链|企业布局|区域产业|竞争者概览/,
      '技术路线识别': /技术|风险识别|产品与能力/,
      '政策匹配与比对': /政策|申报/,
      '战略选项比较': /机会|对比|应对|措施|竞争|差异化/,
      '观点结构化': /影响|风险|情景|短板/,
      '引用核验': /市场|证据|条款|评估对象/,
      '深度研究编排': /概述|背景|范围|市场|企业布局|趋势/,
      '报告结构编排': /概述|建议|结语/
    };
    function specificChapterSkill(names, title) {
      return names.find(name => specificSkillTopics[name]?.test(title));
    }
    function matchChapterSkill(names, title) {
      return specificChapterSkill(names, title) || names.find(name => skillTopics[name]?.test(title));
    }
    function applyExpertOutline() {
      const result = launch.expertResult;
      if (result.relevance === 'high') {
        ST.chs = expert.outline.map((title, i) => {
          const chapter = mkCh('c' + (i + 1), title, '', expert.sections?.[i]);
          chapter.basis = expert.name + ' · 默认大纲';
          chapter.instr = '';
          return chapter;
        });
      }
      if (!result.invoke_expert) return;
      const chosen = outlineSkillNames(launch.skills);
      const recommended = outlineSkillNames(result.recommended_skills);
      ST.chs.concat(ST.concl).forEach(chapter => {
        const match = matchChapterSkill(chosen, chapter.t) || matchChapterSkill(recommended, chapter.t);
        if (match) chapter.sk = [match];
      });
    }
    function refreshExpert() {
      baseState();
      syncOutlineGraph(ST);
      render(null);
    }
    function baseState() {
      grow = { n: 0, sent: 0, done: false };
      ST = {
        title: C.TITLE,
        chs: ORIG.map(function (c) { return mkCh(c.id, c.name, NOTE[c.id], SUBN[c.id], SK0[c.id]); }),
        concl: { key: 'concl', t: '结语', note: '三句话收束：趋势判断、竞争选择、下一步动作。', sk: [] },
        rem: [], line: cp(LINE0),
        vers: [], cur: 0, confirmed: false, viewing: false, busy: false, hold: false, fold: false,
        openSubs: {}, cfg: '', pop: null
      };
      if (linked && !example && Array.isArray(launch.templateSpec?.outline)) {
        var sections = window.parent.sessionOutline.normalize(launch.templateSpec.outline);
        var ending = sections.length > 1 && sections[sections.length - 1].title === '结语' ? sections.pop() : null;
        if (sections.length) ST.chs = sections.map(function (section, index) {
          var chapter = mkCh(ORIG[index]?.id, section.title, '', section.children);
          chapter.instr = section.writingInstructions || '';
          chapter.templateSection = section;
          if (expert) {
            chapter.sk = outlineSkillNames(section.skills);
            chapter.ssk = section.children.map((_, j) => outlineSkillNames(section.childSkills?.[j]));
          }
          return chapter;
        });
        if (ending) ST.concl.templateSection = ending;
        if (expert && ending) ST.concl.sk = outlineSkillNames(ending.skills);
      } else if (expert) applyExpertOutline();
      else if (!example) {
        const chosen = outlineSkillNames(launch.skills);
        ST.chs.forEach(chapter => {
          const match = specificChapterSkill(chosen, chapter.t);
          if (match) chapter.sk = [match];
        });
      }
      if (expert) DONE_TXT = '报告大纲已生成，共 ' + ST.chs.length + ' 章，请核对后确认。';
      ST.vers = [{ name: 'V1 · 初稿', snap: snap() }];
    }
    function snap() { return cp({ title: ST.title, chs: ST.chs, concl: ST.concl, rem: ST.rem, line: ST.line }); }
    function load(s) {
      var d = cp(s);
      d.chs.concat(d.concl).forEach(chapter => {
        chapter.sk = outlineSkillNames(chapter.sk);
        if (chapter.ssk) chapter.ssk = chapter.ssk.map(outlineSkillNames);
      });
      ST.title = d.title; ST.chs = d.chs; ST.concl = d.concl; ST.rem = d.rem; ST.line = d.line || cp(LINE0);
    }
    function chOf(key) { if (key === 'concl') return ST.concl; for (var i = 0; i < ST.chs.length; i++) if (ST.chs[i].key === key) return ST.chs[i]; return null; }
    function idxOf(key) { for (var i = 0; i < ST.chs.length; i++) if (ST.chs[i].key === key) return i; return -1; }
    function firstSent(s) { s = String(s || ''); var i = s.indexOf('。'); return i > 0 ? s.slice(0, i + 1) : s; }
    function clearMarks() { ST.chs.forEach(function (c) { c.mark = ''; c.sm = c.subs.map(function () { return ''; }); }); ST.rem = []; }

    /* ===== 让 AI 改：几套写好的改法（演示数据） ===== */
    function P_region() {
      return {
        v: '强化区域对标', step2: '第 3 章 +1 小节',
        sum: '第 3 章加了「海外市场对比（欧洲、东南亚）」，执行时会补充海外检索；其余章节沿用。',
        apply: function () {
          var ch = ST.chs[Math.min(2, ST.chs.length - 1)];
          addSub(ch, '海外市场对比（欧洲、东南亚）', 'new');
          ch.mark = 'adj';
        }
      };
    }
    function P_action() {
      return {
        v: '偏重实操建议', step2: '第 5 章改成落地导向',
        sum: '第 5 章改成「结论与落地行动计划」：每条建议给动作、责任和时间，加了 90 天路线图。',
        apply: function () {
          var ch = ST.chs[Math.min(4, ST.chs.length - 1)];
          ch.t = '结论与落地行动计划'; ch.mark = 'adj';
          addSub(ch, '落地路线图（90 天）', 'new');
        }
      };
    }
    function P_slim() {
      return {
        v: '精简为 4 章', step2: '6 章并成 4 章',
        sum: '并成 4 章：产业链并进竞争格局，诊断并进发展建议；并掉的章节内容都保留在新章里。',
        apply: function () {
          var old = ST.chs;
          ST.chs = [
            old[0] || mkCh('c1', ORIG[0].name, NOTE.c1, SUBN.c1, []),
            mkCh('', '产业链与竞争格局', '产业链结构并入竞争分析，一章讲清格局和位置。', ['产业链全景', '关键环节', '全国竞争格局', '区域对标'], ['七链产业分析']),
            mkCh('', '问题诊断与发展建议', '诊断、机会和建议放在一起，读起来直接。', ['问题诊断', '机会识别', '发展建议'], []),
            old[old.length - 1] && old[old.length - 1].id === 'c6' ? old[old.length - 1] : mkCh('c6', ORIG[5].name, NOTE.c6, SUBN.c6, SK0.c6)
          ];
          ST.chs[1].mark = 'adj'; ST.chs[2].mark = 'adj';
          ST.rem = ['产业链结构与关键环节（并入第 2 章）', '竞争格局与区域对标（并入第 2 章）', '问题诊断与机会识别（并入第 3 章）', '结论与发展建议（并入第 3 章）'];
          ST.line = [{ t: '现状界定', at: 0 }, { t: '产业链与格局', at: 1 }, { t: '诊断与建议', at: 2 }, { t: '证据来源', at: 3 }];
        }
      };
    }
    function P_view(name, titles, notes, subs, lineArr, keepIdx) {
      return {
        v: '换成' + name, step2: '按「' + name + '」重排', preview: titles.join(' · '),
        sum: '按「' + name + '」重拟了 ' + titles.length + ' 章；替换前的版本在左上角随时能切回。',
        apply: function () {
          ST.chs = titles.map(function (t, i) {
            var id = 'c' + (i + 1), keep = keepIdx.indexOf(i) >= 0;
            var ch = mkCh(id, t, notes[i] || '', subs[i] || [], i === titles.length - 1 ? SK0.c6 : []);
            ch.mark = keep ? '' : 'adj';
            ch.basis = keep ? BASIS[id] : '按「' + name + '」重拟 · ' + (BASIS[id] || '');
            return ch;
          });
          ST.line = lineArr;
        }
      };
    }
    var VPS = [
      {
        key: 'invest', name: '投资价值视角', desc: '按投资决策的逻辑重排：评价框架 → 测算 → 风险 → 结论',
        get: function () {
          return P_view('投资价值视角',
            ['项目概况与评价框架', '市场与竞争分析', '财务与回报测算', '风险与敏感性分析', '投资结论与建议', '附录与数据说明'],
            ['界定评价对象，给出投资评价的框架和口径。', '市场空间、竞争格局与份额走向。', '收益、成本与回收期的测算。', '主要风险和敏感性检验。', '给投资机构的结论与建议。', '证据与数据来源。'],
            [[], [], ['收益与回收期测算'], ['主要风险与敏感性'], [], []],
            [{ t: '评价框架', at: 0 }, { t: '市场与竞争', at: 1 }, { t: '测算与风险', at: 2 }, { t: '投资结论', at: 4 }], [5]);
        }
      },
      {
        key: 'region2', name: '区域对标视角', desc: '以区域为主线：总览 → 重点区域深度对标 → 进入策略',
        get: function () {
          return P_view('区域对标视角',
            ['研究背景与对象界定', '全国区域格局总览', '重点区域深度对标', '区域选择与进入策略', '结论与发展建议', '证据与数据来源'],
            ['界定研究对象、范围和评价口径。', '各区域的体量、增速和角色。', '长三角、珠三角、京津冀逐个对标。', '选哪里、怎么进、投入节奏。', '给企业管理层的结论与建议。', '报告引用的证据清单与数据来源。'],
            [[], [], ['长三角', '珠三角', '京津冀'], [], [], []],
            [{ t: '定界', at: 0 }, { t: '区域总览', at: 1 }, { t: '深度对标', at: 2 }, { t: '进入策略', at: 3 }], [0, 4, 5]);
        }
      },
      {
        key: 'policy', name: '政策与风险视角', desc: '从政策环境出发：趋势 → 合规与准入 → 红利与窗口',
        get: function () {
          return P_view('政策与风险视角',
            ['研究背景与对象界定', '政策环境与演变趋势', '准入与合规风险', '政策红利与窗口期', '结论与发展建议', '证据与数据来源'],
            ['界定研究对象、范围和评价口径。', '政策从补贴驱动转向市场驱动的轨迹。', '准入、双积分与数据合规的硬约束。', '还在窗口期里的支持方向。', '给企业管理层的结论与建议。', '报告引用的证据清单与数据来源。'],
            [[], [], [], [], [], []],
            [{ t: '定界', at: 0 }, { t: '政策趋势', at: 1 }, { t: '合规风险', at: 2 }, { t: '红利窗口', at: 3 }], [0, 4, 5]);
        }
      }
    ];
    var CHIPQ = { region: P_region, slim: P_slim, action: P_action };
    /* 行业报告的高频章节维度（12-09 调研：对公开的动力电池 / 新能源汽车行业研究报告目录的统计——
       前瞻产业研究院、51行业报告网、共研咨询的报告目录和 EVTank 白皮书章节都含：市场规模与预测、
       政策与发展环境、产业链、竞争格局、技术（成本）路线、风险、投资 / 战略建议。出处见 PRD 4.1。
       快捷指令 = 当前大纲缺了哪个高频维度，就给哪条“补◯◯” */
    var DIMS = [
      ['market', /市场|规模|需求|销量/, '补市场规模与预测', '市场规模与预测', ['总量与增速', '未来三年预测']],
      ['policy', /政策|法规|合规|环境/, '补政策环境分析', '政策与发展环境', ['国家与地方政策要点', '准入与补贴变化']],
      ['tech', /技术|路线/, '补技术路线与趋势', '技术路线与趋势', ['主流技术路线对比', '迭代节奏与成本曲线']],
      ['risk', /风险|威胁|对策/, '补风险与对策', '风险与对策', ['主要风险识别', '应对建议']]
    ];
    function P_dim(k) {
      var D = null;
      DIMS.forEach(function (x) { if (x[0] === k) D = x; });
      if (!D) return null;
      return {
        v: D[2], step2: '+1 章',
        sum: '新增「' + D[3] + '」一章；其余章节沿用。',
        apply: function () {
          var ch = mkCh('', D[3], '', D[4], []);
          ch.mark = 'new'; ch.sm = ch.subs.map(function () { return 'new'; });
          var at = ST.chs.length;
          for (var i = 0; i < ST.chs.length; i++) if (/结论|建议|证据|来源/.test(ST.chs[i].t)) { at = i; break; }
          ST.chs.splice(at, 0, ch);
        }
      };
    }
    function P_expand() {
      var EXP = { c1: '术语与口径说明', c2: '成本结构拆解', c4: '驱动因素分析', c5: '分阶段推进路线', c6: '数据口径说明' };
      return {
        v: '扩写大纲', step2: '各章补子标题',
        sum: '每章补了一条子标题，纲要更细一层；原有内容不动。',
        apply: function () {
          ST.chs.forEach(function (ch) {
            var t = (ch.id && EXP[ch.id]) || (ch.subs.length < 2 ? '要点展开' : '');
            if (t) { addSub(ch, t, 'new'); if (!ch.mark) ch.mark = 'adj'; }
          });
        }
      };
    }
    /* 重新生成：同样的输入，产出一版组织方式不同于当前版的大纲（“换个思路”并入这里，12-10 他定的）。
       演示里按顺序轮换几种组织方式，跳过和当前一样的那种 */
    var REGEN_N = 0;
    function P_regen() {
      var cur = ST.chs.map(function (c) { return c.t; }).join(' · '), alts = [VPS[1], VPS[2], VPS[0]], V = null, pv = null, i, k;
      for (i = 0; i < alts.length && !V; i++) {
        k = alts[(REGEN_N + i) % alts.length];
        pv = k.get();
        if (pv.preview !== cur) { V = k; REGEN_N = (REGEN_N + i + 1) % alts.length; }
      }
      if (!V) { V = alts[0]; pv = V.get(); }
      return {
        v: '重新生成', step2: '换一种组织方式',
        sum: '按「' + V.name.replace('视角', '') + '」重拟了 ' + pv.preview.split(' · ').length + ' 章。',
        apply: pv.apply
      };
    }
    var CHIPLBL = { slim: '精简大纲', expand: '扩写大纲', regen: '重新生成', region: '强化区域对标', action: '偏重实操建议' };
    DIMS.forEach(function (x) { CHIPLBL[x[0]] = x[2]; });
    CHIPQ.expand = P_expand; CHIPQ.regen = P_regen;
    /* 快捷指令跟着大纲生成的规则（PRD 4.x）：命中才显示，最多 3 条；每次大纲变化重算，改完自然换一批。
       ① 章节数 > 5（来源：大纲统计）→ 精简；
       ② 研究目标点名的重点「区域差异」在章节和子标题里的落点 < 4 处（来源：研究需求 × 大纲）→ 强化区域对标；
       ③ 目标读者是管理层，但大纲里没有行动、落地类内容（来源：研究需求 × 大纲）→ 偏重实操建议 */
    /* 快捷指令（12-10 他定的：做成通用的）：正常报告工具里都有的三个大纲操作——
       精简（橙篇“缩写”、Gamma 合并删卡）、扩写（橙篇“扩写”、Gamma 加卡/密度）、重新生成（讯飞智文大纲页按钮、WPS AIPPT 单页重新生成）。
       行业维度的“补◯◯”退到自由输入的路由里。出处见 PRD 附录 A */
    function chipList() {
      return ['slim', 'expand', 'regen'];
    }
    function renderChips() {
      if (!CHIPSEL || !ST) return;
      var qs = ST.confirmed ? [] : chipList();
      CHIPSEL.innerHTML = qs.map(function (q) { return '<button type="button" class="olx-chip" data-q="' + q + '">' + CHIPLBL[q] + '</button>'; }).join('');
    }

    /* ===== 渲染 ===== */
    function counts() { var n = 0; ST.chs.forEach(function (c) { n += c.subs.length; }); return { ch: ST.chs.length, sub: n }; }
    function skTags(list) { return list.map(function (s) { return '<span class="olx-sk">' + esc(s) + '</span>'; }).join(''); }
    /* 入口和结果合一：绑了 Skill 显示标签（点标签换），没绑才显示“配置 Skill”字样——用样式代替说明 */
    function skEntry(key, list, j) {
      var jj = j == null ? '' : '" data-j="' + j;
      if (list && list.length) return '<button type="button" class="olx-skt" data-act="skill" data-k="' + key + jj + '" title="点击更换 Skill"><span class="ico" data-i="puzzle" data-s="12"></span>' + esc(list[0]) + '</button>';
      return '<button type="button" class="olx-lnk" data-act="skill" data-k="' + key + jj + '">配置 Skill</button>';
    }
    function rowHtml(ch, i) {
      var name = '第 ' + (i + 1) + ' 章', subsOpen = !!ST.openSubs[ch.key], cfgOpen = ST.cfg === ch.key;
      var h = '<li class="olc-ch olx-ch" data-k="' + ch.key + '" data-ci="' + i + '"' + (ch.id ? ' data-nid="' + ch.id + '"' : '') + (subsOpen ? ' data-subs' : '') + (cfgOpen ? ' data-cfgon' : '') + (ch.mark ? ' data-chg' : '') + '>';
      h += '<div class="olc-ch-head">' +
        '<span class="olx-no"><span class="olc-no num">' + (i + 1) + '</span><button type="button" class="olx-handle" data-act="drag" title="拖动排序" tabindex="-1"><span class="ico" data-i="grip" data-s="14"></span></button></span>' +      /* 手柄放在序号块里：悬停时序号换成拖拽点阵，不另占一列 */
        '<input class="olc-in" type="text" maxlength="25" value="' + esc(ch.t) + '" placeholder="章节标题" aria-label="' + name + '标题" data-k="' + ch.key + '" data-f="t" data-olf="c-' + i + '">' +
        '<span class="olc-tools">' +
        '<button type="button" class="olc-tool" data-act="del" data-k="' + ch.key + '" title="删除' + name + '"><span class="ico" data-i="trash" data-s="16"></span></button>' +
        '</span></div>';
      h += '<div class="olx-metaRow"><button type="button" class="olx-subn" data-act="subs" data-k="' + ch.key + '"><span class="ico chev" data-i="chevron-right" data-s="12"></span>' + (ch.subs.length ? ch.subs.length + ' 节' : '小节') + '</button>' +
        skEntry(ch.key, ch.sk, null) +
        '<button type="button" class="olx-lnk" data-act="cfg" data-k="' + ch.key + '"><span class="ico chev" data-i="chevron-right" data-s="12"></span>本章要求</button></div>';
      if (subsOpen) {
        h += '<ol class="olc-subs">' + ch.subs.map(function (s, j) {
          var nm = name + '第 ' + (j + 1) + ' 个子标题';
          return '<li class="olc-sub"><span class="olc-branch" aria-hidden="true"></span>' +
            '<input class="olc-in" type="text" maxlength="25" value="' + esc(s) + '" placeholder="子标题" aria-label="' + nm + '" data-k="' + ch.key + '" data-f="s" data-j="' + j + '" data-olf="s-' + i + '-' + j + '">' +
            skEntry(ch.key, (ch.ssk || [])[j] || [], j) +
            '<button type="button" class="olc-tool" data-act="dels" data-k="' + ch.key + '" data-j="' + j + '" title="删除' + nm + '"><span class="ico" data-i="trash" data-s="16"></span></button></li>';
        }).join('') + '</ol>' +
          '<button type="button" class="olc-addsub" data-act="adds" data-k="' + ch.key + '" data-olf="as-' + i + '"><span class="ico" data-i="plus" data-s="12"></span>添加子标题</button>';
      }
      if (cfgOpen) {
        h += '<div class="olx-cfg">' +
          '<textarea class="olx-ta" data-k="' + ch.key + '" data-f="instr" rows="2" placeholder="一行一条，如：回答◯◯？／口径按◯◯／附◯◯图表"></textarea></div>';
      }
      return h + '</li>';
    }
    function conclHtml() {
      var c = ST.concl;
      return '<li class="olc-ch olx-ch olx-concl" data-k="concl"><div class="olc-ch-head">' +
        '<span class="olx-no"><span class="olc-no">结</span></span>' +
        '<input class="olc-in" type="text" maxlength="25" value="' + esc(c.t) + '" placeholder="结语" aria-label="结语" data-k="concl" data-f="t"></div>' +
        '<div class="olx-metaRow">' + skEntry('concl', c.sk, null) + '</div></li>';
    }
    function render(focus) {
      if (!EL) return;
      var sc = sideScroll.scrollTop, cn = counts(), el;
      EL.title.value = ST.title;
      EL.sum.textContent = cn.ch + ' 章 · ' + cn.sub + ' 节';      /* 预计字数、用时不展示（12-09 他定的） */
      EL.list.innerHTML = ST.chs.map(rowHtml).join('');
      showGrown();
      EL.conclBox.innerHTML = conclHtml();
      EL.rem.hidden = true;      /* “不再保留”一行和“已调整”标签一起停用（12-10 他定的：不加额外标签）；删了的看版本切换 */
      hydrate(EL.list); hydrate(EL.conclBox);
      Array.prototype.forEach.call(EL.card.querySelectorAll('input.olc-in'), function (el2) { el2.value = el2.getAttribute('value') || ''; });
      Array.prototype.forEach.call(EL.card.querySelectorAll('textarea.olx-ta'), function (t2) {
        var ch = chOf(t2.getAttribute('data-k')); if (ch) t2.value = ch.instr || '';
      });
      EL.add.disabled = ST.chs.length >= 12; toggleAttr(EL.add, 'disabled', ST.chs.length >= 12);
      EL.add.title = ST.chs.length >= 12 ? '最多 12 章' : '';
      var ro = ST.confirmed || ST.viewing || ST.busy;
      Array.prototype.forEach.call(EL.card.querySelectorAll('input.olc-in,textarea.olx-ta,.olx-title'), function (el2) { el2.readOnly = ro; if (ro) el2.setAttribute('readonly', ''); else el2.removeAttribute('readonly'); });
      EL.ok.textContent = '确认大纲，开始写作'; EL.save.textContent = !linked || saveSucceeded ? '已自动保存' : '未保存'; check();
      renderChips();
      EL.ver.hidden = ST.vers.length < 2;
      EL.ver.innerHTML = esc(ST.vers[ST.cur].name) + ' ' + ico('chevron-down', 12);
      sideScroll.scrollTop = sc;
      if (focus != null) { el = EL.card.querySelector('[data-olf="' + focus + '"]'); if (el) try { el.focus({ preventScroll: true }); } catch (e) { /* 测试环境没有焦点 */ } }
      dirty = true;
    }
    function check() {
      if (!EL || ST.viewing) return '';
      var msg = '', i, j;
      if (!ST.title.trim()) msg = '请填写报告标题。';
      if (!msg && !ST.chs.length) msg = '请至少添加一个章节。';
      for (i = 0; i < ST.chs.length && !msg; i++) {
        if (!ST.chs[i].t.trim()) msg = '请填写第 ' + (i + 1) + ' 章的标题。';
        else for (j = 0; j < ST.chs[i].subs.length; j++) if (!ST.chs[i].subs[j].trim()) { msg = '请补全或删除第 ' + (i + 1) + ' 章的第 ' + (j + 1) + ' 个子标题。'; break; }
      }
      EL.err.textContent = msg;
      var dis = !!msg || ST.busy || waiting();
      EL.ok.disabled = dis; toggleAttr(EL.ok, 'disabled', dis);
      toggleAttr(EL.title, 'data-bad', !ST.title.trim());
      Array.prototype.forEach.call(EL.list.querySelectorAll('input.olc-in'), function (el) { toggleAttr(el, 'data-bad', !(el.value || '').trim()); });
      return msg;
    }
    function flashRows() {
      Array.prototype.forEach.call(EL.list.querySelectorAll('.olx-ch'), function (li) {
        var ch = chOf(li.getAttribute('data-k'));
        if (ch && ch.mark) { li.classList.remove('flash'); void li.offsetWidth; li.classList.add('flash'); }
      });
    }
    function scrollToRow(i, on) {
      var rows = EL.list.querySelectorAll('.olx-ch'), li = rows[Math.max(0, Math.min(i, rows.length - 1))];
      if (!li) return;
      try { li.scrollIntoView({ block: 'nearest' }); } catch (e) { /* 测试环境 */ }
      if (on !== false) { li.classList.remove('flash'); void li.offsetWidth; li.classList.add('flash'); }
    }

    /* ===== 对话里的“AI 改大纲”过程（墙钟驱动，不进时间轴） ===== */
    function utBubble(text) { return '<div class="olx-ut"><div class="bubble">' + esc(text) + '</div></div>'; }
    function runHtml(utext) {
      return utBubble(utext) +
        '<div class="pg" data-open><button class="pg-head" type="button" aria-expanded="true"><span class="pg-lead"></span><span class="pg-title shimmer">正在调整大纲</span><span class="pg-now"></span><span class="pg-meta"></span><span class="ico chev" data-i="chevron-down" data-s="16"></span></button>' +
        '<div class="pg-body"><div><ol class="l3-list">' +
        [['brain', '理解修改要求'], ['list-todo', '调整大纲']].map(function (r) {
          return '<li class="l3-item" hidden><div class="l3-row"><span class="ico" data-i="' + r[0] + '" data-s="14"></span><span class="txt"><span class="line"><span class="ev">' + r[1] + '</span><span class="sum"></span></span></span></div></li>';
        }).join('') + '</ol></div></div></div>' +
        '<p class="ptext olx-res" hidden></p>';
    }
    function addRunEl(utext) {
      if (!PE || !PE.olRuns) return null;
      var d = document.createElement('div');
      d.className = 'olx-run'; d.innerHTML = runHtml(utext);
      PE.olRuns.appendChild(d); hydrate(d);
      stick = true; dirty = true;
      return d;
    }
    function setBusy(v) {
      ST.busy = v; toggleAttr(EL.card, 'data-busy', v);
      if (EL.chips) toggleAttr(EL.chips, 'data-busy', v);
      check(); syncSend(); dirty = true;
    }
    function run(p, utext) {
      if (!p || ST.busy || ST.confirmed) return;
      ST.hold = true; setBusy(true); closePop();
      var gen = ++runGen, live = addRunEl(utext);
      if (!live) { setBusy(false); return; }
      var rows = live.querySelectorAll('.l3-item');
      rows[0].hidden = false; rows[0].querySelector('.ev').classList.add('shimmer');
      setTimeout(function () {
        if (gen !== runGen) return;
        rows[0].querySelector('.ev').classList.remove('shimmer'); rows[0].querySelector('.sum').textContent = '要求已明确';
        rows[1].hidden = false; rows[1].querySelector('.ev').classList.add('shimmer'); dirty = true;
      }, 900);
      setTimeout(function () {
        if (gen !== runGen) return;
        rows[1].querySelector('.ev').classList.remove('shimmer'); rows[1].querySelector('.sum').textContent = p.step2 || '改好了';
        clearMarks(); p.apply();
        ST.vers.push({ name: 'V' + (ST.vers.length + 1) + ' · ' + p.v, snap: snap() });
        ST.cur = ST.vers.length - 1;
        var pg = live.querySelector('.pg');
        pg.removeAttribute('data-open'); pg.setAttribute('data-done', '');
        var tt = pg.querySelector('.pg-title'); tt.classList.remove('shimmer'); tt.textContent = '已调整大纲';
        pg.querySelector('.pg-head').setAttribute('aria-expanded', 'false');
        pg.querySelector('.pg-meta').textContent = '2 个步骤 · 3 秒';
        var res = live.querySelector('.olx-res');
        res.hidden = false;
        res.textContent = p.sum;      /* 回退走头部的版本切换，不另加“撤回”（12-10 他定的：不加没让加的功能） */
        RUNLOG.push({ html: live.innerHTML });
        setBusy(false); render(null); flashRows();
        /* 改完把视线带回改动处：滚到第一处带标记的章节（没有就卡片顶），不用往上翻（12-09 他提的） */
        stick = false;
        window.requestAnimationFrame(function () {
          try {
            var li = EL.list.querySelector('.olx-ch[data-chg]');
            var r = (li || EL.card).getBoundingClientRect(), s = sideScroll.getBoundingClientRect();
            sideScroll.scrollTop += (r.top - s.top) - 12;
          } catch (e) { /* 测试环境 */ }
          dirty = true;
        });
        dirty = true;
      }, 2400);
    }
    function runLite(text) {
      ST.hold = true;
      var gen = ++runGen, live = addRunEl(text);
      if (!live) return;
      var rows = live.querySelectorAll('.l3-item');
      rows[0].hidden = false; rows[0].querySelector('.ev').classList.add('shimmer');
      setTimeout(function () {
        if (gen !== runGen) return;
        rows[0].querySelector('.ev').classList.remove('shimmer'); rows[0].querySelector('.sum').textContent = '已记下';
        var pg = live.querySelector('.pg');
        pg.removeAttribute('data-open'); pg.setAttribute('data-done', '');
        var tt = pg.querySelector('.pg-title'); tt.classList.remove('shimmer'); tt.textContent = '已记下要求';
        pg.querySelector('.pg-meta').textContent = '1 个步骤';
        var res = live.querySelector('.olx-res');
        res.hidden = false;
        res.textContent = '已记下：「' + (text.length > 40 ? text.slice(0, 40) + '…' : text) + '」，会带进写作。';
        RUNLOG.push({ html: live.innerHTML });
        stick = true; dirty = true;
      }, 1100);
    }
    function undo(vi) {
      if (ST.busy || ST.confirmed || !(vi > 0) || vi >= ST.vers.length) return;
      ST.cur = vi - 1; load(ST.vers[ST.cur].snap); clearMarks();
      Array.prototype.forEach.call(PE.olRuns.querySelectorAll('.olx-undo'), function (b) {
        if (+b.getAttribute('data-v') === vi) { b.disabled = true; b.setAttribute('disabled', ''); b.textContent = '已撤回'; }
      });
      RUNLOG = RUNLOG.map(function (r) { return r; });
      render(null); dirty = true;
    }
    function think() {
      if (ST.busy || ST.confirmed || !PE || !PE.olRuns) return;
      ST.hold = true;
      var old = PE.olRuns.querySelector('.olx-think'); if (old) old.remove();
      var d = document.createElement('div');
      d.className = 'olx-think';
      d.innerHTML = utBubble('换个思路') +
        '<div class="olx-vps">' +
        VPS.map(function (v) {
          return '<button type="button" class="olx-vp" data-vp="' + v.key + '"><b>' + v.name + '</b><small>' + v.desc + '</small><span class="olx-vp-sk">' + v.get().preview + '</span></button>';
        }).join('') + '</div>';      /* 不套 qpanel 外框（12-10：卡片超出错位） */
      PE.olRuns.appendChild(d); hydrate(d);
      stick = true; dirty = true;
    }
    function thinkClick(e) {
      var vp = e.target.closest ? e.target.closest('.olx-vp') : null;
      if (!vp) return false;
      var key = vp.getAttribute('data-vp'), V = null;
      VPS.forEach(function (v) { if (v.key === key) V = v; });
      if (!V) return true;
      var blk = vp.closest('.olx-think'); if (blk) blk.remove();
      run(V.get(), '换成「' + V.name + '」');
      return true;
    }
    function runClick(e) {
      var b = e.target.closest ? e.target.closest('.olx-undo') : null;
      if (!b || b.disabled || b.hasAttribute('disabled')) return !!b;
      undo(+b.getAttribute('data-v'));
      return true;
    }
    function free(text) {
      if (ST.confirmed || ST.busy || ST.gen) return;
      ST.hold = true;
      ta.value = ''; autosize(); syncSend();
      if (/重新生成|重拟|换一版/.test(text)) run(P_regen(), text);
      else if (/扩写|更详细|丰富|展开/.test(text)) run(P_expand(), text);
      else if (/精简|合并|压缩|砍/.test(text)) run(P_slim(), text);
      else if (/海外|欧洲|东南亚|出海|国际|对标|区域/.test(text)) run(P_region(), text);
      else if (/市场|规模|需求|销量/.test(text)) run(P_dim('market'), text);
      else if (/政策|法规/.test(text)) run(P_dim('policy'), text);
      else if (/技术|路线/.test(text)) run(P_dim('tech'), text);
      else if (/风险|对策/.test(text)) run(P_dim('risk'), text);
      else if (/落地|实操|行动|执行/.test(text)) run(P_action(), text);
      else if (/投资/.test(text)) run(VPS[0].get(), text);
      else runLite(text);
    }
    function chip(q) {
      if (ST.confirmed || ST.busy) return;
      ST.hold = true;
      if (q === 'think') { think(); return; }
      var P = CHIPQ[q] ? CHIPQ[q]() : P_dim(q);
      if (!P) return;
      run(P, CHIPLBL[q] || q);
    }

    /* ===== 弹出层：版本、技能 ===== */
    function closePop() { if (EL && !EL.pop.hidden) { EL.pop.hidden = true; ST.pop = null; dirty = true; } }
    function openVerPop() {
      ST.pop = { kind: 'ver' };
      EL.pop.removeAttribute('data-kind');
      EL.pop.style.maxHeight = '';
      EL.pop.innerHTML = '<p class="olx-pop-h">版本</p>' + ST.vers.map(function (v, i) {
        return '<button type="button" class="olx-pop-i olx-pop-v' + (i === ST.cur ? ' on' : '') + '" data-ver="' + i + '"><span>' + esc(v.name) + '</span>' + (i === ST.cur ? ico('check', 14) : '') + '</button>';
      }).join('');
      EL.pop.style.width = '224px';
      EL.pop.style.left = '14px'; EL.pop.style.right = 'auto'; EL.pop.style.top = '40px';
      EL.pop.hidden = false; dirty = true;
    }
    function openSkillPop(key, j) {
      var ch = chOf(key); if (!ch) return;
      if (ch === ST.concl || j == null || !(j >= 0 && j < ch.subs.length)) j = null;
      ST.pop = { kind: 'skill', key: key, q: '', j: j };
      EL.pop.setAttribute('data-kind', 'skill');
      EL.pop.innerHTML = '<input class="olx-pop-s" type="text" placeholder="搜索 Skill" aria-label="搜索 Skill" data-popq>' +
        '<div class="olx-pop-results"></div>';
      EL.pop.style.width = '';
      EL.pop.style.left = '';
      EL.pop.style.right = '';
      EL.pop.hidden = false;
      renderSkillResults();
      var row = EL.card.querySelector('[data-k="' + key + '"]');
      var cardTop = EL.card.getBoundingClientRect().top + EL.card.clientTop;
      var viewport = sideScroll.getBoundingClientRect();
      EL.pop.style.maxHeight = Math.min(380, viewport.height - 16) + 'px';
      var preferredTop = row ? row.getBoundingClientRect().top + 34 : cardTop + 80;
      EL.pop.style.top = (C.clamp(preferredTop, viewport.top + 8, viewport.bottom - 8 - EL.pop.offsetHeight) - cardTop) + 'px';
      EL.pop.querySelector('[data-popq]').focus({ preventScroll: true });
      dirty = true;
    }
    function renderSkillResults() {
      var ch = chOf(ST.pop.key), j = ST.pop.j;
      var cur = ch === ST.concl ? ch.sk : skTarget(ch, j);
      function skItem(name) {
        var on = cur.includes(name);
        return '<button type="button" class="olx-pop-i" data-sk="' + esc(name) + '" aria-pressed="' + on + '"><span class="nm">' + esc(name) + '</span><small>' + esc(skillDefinitions.get(name)) + '</small></button>';
      }
      var html = '';
      if (ST.pop.q) {
        const q = ST.pop.q.trim().toLocaleLowerCase();
        const matches = new Set();
        for (const [name, skill] of catalogByName) {
          if (name.toLocaleLowerCase().includes(q) || skill.category.includes(q)) matches.add(skill.name);
        }
        for (const [name, description] of skillDefinitions) {
          if (name.toLocaleLowerCase().includes(q) || description.toLocaleLowerCase().includes(q)) matches.add(name);
        }
        html += matches.size ? [...matches].map(skItem).join('') : '<p class="olx-pop-h">没有对得上的 Skill</p>';
      } else {
        /* 推荐组已去掉（12-10 他定的：没有推荐逻辑就不摆）；全量按功能分组 */
        skillGroups.forEach(function ([group, names]) {
          html += '<p class="olx-pop-g">' + group + '</p>' + names.map(skItem).join('');
        });
      }
      EL.pop.querySelector('.olx-pop-results').innerHTML = html;
      dirty = true;
    }
    function switchVer(i) {
      if (i === ST.cur || !ST.vers[i] || ST.busy || ST.confirmed) { closePop(); return; }
      ST.cur = i; load(ST.vers[i].snap); clearMarks();
      closePop(); render(null); dirty = true;
    }

    /* ===== 增删改、拖拽 ===== */
    function act(e) {
      var b = e.target.closest ? e.target.closest('[data-act],#olxAdd') : null, a, ch, i, j;
      if (!b) return;
      if (b.id === 'olxAdd') {
        if (ST.viewing || ST.confirmed || ST.busy || ST.chs.length >= 12) return;
        ST.chs.push(mkCh('', '', '', [], []));
        render('c-' + (ST.chs.length - 1));
        return;
      }
      a = b.getAttribute('data-act');
      if (a === 'drag') return;
      if (ST.viewing || ST.confirmed || ST.busy) return;
      ch = chOf(b.getAttribute('data-k')); i = idxOf(b.getAttribute('data-k'));
      if (a === 'subs' && ch) { ST.openSubs[ch.key] = !ST.openSubs[ch.key]; render(null); return; }
      if (a === 'cfg' && ch) { ST.cfg = ST.cfg === ch.key ? '' : ch.key; render(null); return; }
      if (a === 'skill' && ch) { var sj = b.getAttribute('data-j'); openSkillPop(ch.key, sj == null ? null : +sj); return; }
      if (a === 'del' && ch && i >= 0) {
        ST.chs.splice(i, 1);
        if (ST.chs.length) render('c-' + Math.min(i, ST.chs.length - 1));
        else { render(null); try { EL.add.focus({ preventScroll: true }); } catch (e2) { /* */ } }
        return;
      }
      if (a === 'dels' && ch) {
        j = +b.getAttribute('data-j');
        ch.subs.splice(j, 1); ch.sm.splice(j, 1); if (ch.ssk) ch.ssk.splice(j, 1);
        render(ch.subs.length ? 's-' + i + '-' + Math.min(j, ch.subs.length - 1) : 'as-' + i);
        return;
      }
      if (a === 'adds' && ch) { addSub(ch, '', ''); ST.openSubs[ch.key] = true; render('s-' + i + '-' + (ch.subs.length - 1)); return; }
    }
    function onInput(e) {
      var el = e.target, k, f, ch, j;
      if (!el || !el.getAttribute) return;
      if (el.hasAttribute('data-popq')) {
        if (ST.pop && ST.pop.kind === 'skill') {
          ST.pop.q = el.value;
          renderSkillResults();
          EL.pop.querySelector('.olx-pop-results').scrollTop = 0;
        }
        return;
      }
      if (el === EL.title) { ST.title = el.value || ''; check(); dirty = true; return; }
      k = el.getAttribute('data-k'); f = el.getAttribute('data-f');
      if (!k || !f) return;
      ch = chOf(k); if (!ch) return;
      if (f === 't') ch.t = el.value || '';
      else if (f === 's') { j = +el.getAttribute('data-j'); ch.subs[j] = el.value || ''; }
      else if (f === 'instr') ch.instr = el.value || '';
      if (f === 't' || f === 's') check();
      dirty = true;
    }
    function move(i, d) {
      var j = i + d;
      if (ST.busy || ST.confirmed || i < 0 || j < 0 || j >= ST.chs.length) return;
      var ch = ST.chs.splice(i, 1)[0];
      ST.chs.splice(j, 0, ch);
      render('c-' + j);
    }
    function rowsEls() { return Array.prototype.filter.call(EL.list.children, function (li) { return li.hasAttribute && li.hasAttribute('data-ci'); }); }
    function dragMove(e) {
      if (!drag) return;
      var rows = rowsEls(), y = e.clientY, to = 0;
      rows.forEach(function (li, i) {
        if (i === drag.from) return;
        var r = li.getBoundingClientRect();
        if (y > r.top + r.height / 2) to++;
      });
      drag.to = to;
      rows.forEach(function (li, i) { toggleAttr(li, 'data-over', i === (to >= drag.from ? to + 1 : to) && i !== drag.from); });
    }
    function dragUp() {
      if (!drag) return;
      var from = drag.from, to = drag.to;
      rowsEls().forEach(function (li) { li.removeAttribute('data-over'); li.removeAttribute('data-drag'); });
      document.removeEventListener('pointermove', dragMove);
      document.removeEventListener('pointerup', dragUp);
      drag = null;
      if (to !== from) { var ch = ST.chs.splice(from, 1)[0]; ST.chs.splice(to, 0, ch); render('c-' + to); }
    }

    /* ===== 确认、取消、只读回看 ===== */
    function commitConfirm(auto) {
      if (ST.confirmed) return;
      var shrink = auto || !window.VizMotion ? null : VizMotion.ghost(EL.card, sideScroll);
      ST.confirmed = true; ST.hold = false; ST.viewing = false;
      clearMarks(); closePop();
      C.TITLE = ST.title.trim() || C.TITLE;
      syncOutlineGraph(ST);
      execution.cardTitle.textContent = C.TITLE;
      execution.openCard?.setAttribute('aria-label', '打开报告：' + C.TITLE);
      showConfirmedOutline();
      if (!auto) jumpTo('outline', 1);
      cache.show = null; dirty = true;
      if (shrink) shrink(function () { return PE.outlineSlot.querySelector('.confirmed-outline'); });
    }
    function showConfirmedOutline() {
      if (!PE?.outlineSlot) return;
      PE.outlineSlot.hidden=false;
      PE.olText.hidden=true;
      if (unmountConfirmedOutline) return;
      const outline={
        title:ST.title,chapters:ST.chs,conclusion:ST.concl,
        version:ST.vers.length>1 ? ST.vers[ST.cur].name : ''
      };
      unmountConfirmedOutline=window.GkxQualityUI.mountConfirmedOutline(PE.outlineSlot,outline,ST.viewing,open=>{
        ST.viewing=open;stick=false;dirty=true;
      });
    }

    /* ===== 拟定大纲时一章一章出现（12-26）：图上长出一章，一粒光飞到右边，落下那一行才出来 ===== */
    function waiting() { return !grow.done && !ST.confirmed; }
    function growing() { return !!S && S.pre && S.ev.id === 'outline' && waiting() && !(jump && S.p >= GEN_P); }
    function growText() {
      var i = Math.min(ST.chs.length, Math.floor(S.p / GEN_P * ST.chs.length) + 1), ch = ST.chs[i - 1];
      return ch ? '正在拟第 ' + i + ' 章：' + ch.t : '';
    }
    function showGrown(born) {
      var on = waiting(), rows = EL.list.children, sub = 0;
      Array.prototype.forEach.call(rows, function (li, i) { toggleAttr(li, 'data-wait', on && i >= grow.n); });
      toggleAttr(EL.card, 'data-gen', on);
      if (born != null && rows[born]) rows[born].classList.add('born');
      if (!on) { if (born != null) { sub = counts(); EL.sum.textContent = sub.ch + ' 章 · ' + sub.sub + ' 节'; } return; }
      ST.chs.slice(0, grow.n).forEach(function (c) { sub += c.subs.length; });
      EL.sum.textContent = grow.n ? grow.n + ' 章 · ' + sub + ' 节' : '\u00a0';
    }
    function rowSpot(i) {      /* 落在那一行的序号上；那一行在下面看不见，就落在看得见的最下沿；卡片收着、或者盖满了整个内容区，就不飞 */
      var li = EL.list.children[i], no = li && li.querySelector('.olx-no'), r = no && no.getBoundingClientRect(), s = sideScroll.getBoundingClientRect(), o = stage.getBoundingClientRect();
      if (!r || !r.width || sideEl.hasAttribute('data-fold') || s.left - o.left < 120) return null;
      return [r.left + r.width / 2 - o.left, C.clamp(r.top + r.height / 2, s.top + 8, s.bottom - EL.foot.offsetHeight - 10) - o.top];
    }
    function launchRow(i) {
      var g = grow, id = 'c' + (i + 1);
      function land() { if (g !== grow) return; g.n = Math.max(g.n, i + 1); showGrown(i); dirty = true; }
      if (!window.VizMotion || reduce) { land(); return; }
      VizMotion.fly({ from: function () { var p = viz && viz.pos[id]; return p ? [p.x, p.y] : null; }, to: function () { return rowSpot(i); }, dur: 320, bend: 60, land: land });
    }
    function growStep(olp) {
      var total = ST.chs.length, due = 0, i;
      if (!(olp > 0) || !waiting()) return;
      for (i = 0; i < total; i++) if (S.since('outline', (i + .2) / total * GEN_P) >= .42) due = i + 1;
      if (jump && due > grow.n) { grow.sent = grow.n = due; showGrown(); }      /* 打开时已经拟到一半、拟完了：直接给 */
      while (grow.sent < due) launchRow(grow.sent++);
      if (olp >= GEN_P - 1e-9 && grow.n >= total) { grow.done = true; showGrown(); check(); }
    }

    /* ===== 和页面的衔接 ===== */
    function sync(olp, ph) {
      if (!ST || !EL) return;
      if (PE && PE.olTurn) { var tv = olp > 0; if (cache.turn !== tv) { PE.olTurn.hidden = !tv; cache.turn = tv; } }
      growStep(olp);
      var gen = olp > 0 && waiting();
      if (cache.gen !== gen) {
        cache.gen = gen; ST.gen = gen;
        if (PE && PE.olText) { PE.olText.textContent = gen ? '正在拟定大纲' : DONE_TXT; PE.olText.classList.toggle('shimmer', gen); }
        syncSend(); dirty = true;
      }
      var show = olp > 0 && !ST.confirmed;
      if (cache.show !== show) {
        cache.show = show; EL.card.hidden = !show;
        if (!show) closePop();
        else {
          try {
            var r = EL.card.getBoundingClientRect(), s = sideScroll.getBoundingClientRect();
            if (r.height > s.height - 24) { stick = false; sideScroll.scrollTo({ top: sideScroll.scrollTop + (r.top - s.top) - 12, behavior: reduce || (jump && olp >= GEN_P) ? 'auto' : 'smooth' }); }
            else stick = true;
          } catch (e) { stick = true; }
        }
        dirty = true;
      }
      var chips = ph === 'outline' && !ST.confirmed;
      if (cache.chips !== chips && EL.chips) { EL.chips.hidden = !chips; cache.chips = chips; }
      if (cache.rest !== gen && EL.chips) { toggleAttr(EL.chips, 'data-wait', gen); cache.rest = gen; }      /* 拟定时先把快捷指令的位置占上，拟完再亮出来，按钮不往上跳 */
    }
    function gate(ev) { GATES[ev] = 1; }
    function clampT(t) {
      /* 自动走全关（12-09 他定的）：澄清停在答题前、确认停在按钮前、大纲停住等“确认大纲，开始写作”。
         用户点了对应按钮（gate）才放行；键盘 → 按步跳是演示和测试的后门，跳过去不拦 */
      if (!ST) return t;
      var g = [['ask', C.ASK.at - .001], ['confirm', .72]], i, a, b;
      for (i = 0; i < g.length; i++) {
        if (GATES[g[i][0]]) continue;
        a = C.timeOf(tl, g[i][0], g[i][1]); b = C.timeOf(tl, g[i][0], .999);
        if (t > a && t < b) return a;
      }
      a = C.timeOf(tl, 'ask', C.ASK.at + .02); b = C.timeOf(tl, 'ask', .999);
      if (t > a && t < b) return a;      /* 澄清选中后停住，点「继续」才进确认（12-10 他定的；卡片的选项和处理函数不动） */
      if (ST.confirmed) return t;
      a = C.timeOf(tl, 'outline', HOLD_P); b = C.timeOf(tl, 'outline', .995);
      return (t > a && t < b) ? a : t;
    }
    function mountChips(foot) {
      if (CHIPSEL || !foot) return;
      var d = document.createElement('div');
      d.className = 'olx-chips'; d.id = 'olxChips'; d.hidden = true;
      foot.insertBefore(d, $('messageComposerGroup'));
      d.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.olx-chip') : null;
        if (b && !d.hasAttribute('data-busy')) chip(b.getAttribute('data-q'));
      });
      CHIPSEL = d;
      if (EL) EL.chips = d;
    }
    function cardHtml() {
      return '<div class="olz" id="olx" aria-label="文章大纲" hidden>' +
        '<div class="olx-head"><h4>文章大纲</h4><button type="button" class="olx-ver num" id="olxVer" hidden></button><span class="olx-gap"></span></div>' +
        '<div class="olx-scroll" id="olxScroll">' +
        '<input class="olx-title" id="olxTitle" type="text" maxlength="25" aria-label="报告标题" placeholder="报告标题">' +
        '<p class="olx-sum" id="olxSum"></p>' +
        '<ol class="olc-list olx-list" id="olxList"></ol>' +
        '<button type="button" class="olc-add" id="olxAdd"><span class="ico" data-i="plus" data-s="14"></span>添加章节</button>' +
        '<p class="olx-rem" id="olxRem" hidden></p>' +
        '<ol class="olc-list olx-concl-box" id="olxConclBox"></ol></div>' +
        '<div class="olx-foot"><p class="olc-err olx-errline" id="olxErr" role="status" aria-live="polite"></p><div class="olx-foot-r1"><span class="olx-gap"></span><span class="olx-save" id="olxSave">已自动保存</span></div>' +
        '<button type="button" class="olc-ok olx-okw" id="olxOk">确认大纲，开始写作</button></div>' +
        '<div class="olx-pop" id="olxPop" hidden></div></div>';
    }
    function rebind() {
      if (!PE || !PE.olRuns) return;
      runGen++;
      ST.busy = false;
      EL = {
        card: $('olx'), scroll: $('olxScroll'), title: $('olxTitle'), sum: $('olxSum'),
        list: $('olxList'), add: $('olxAdd'), rem: $('olxRem'), conclBox: $('olxConclBox'),
        save: $('olxSave'), err: $('olxErr'), ok: $('olxOk'),
        ver: $('olxVer'), pop: $('olxPop'), foot: $('olx').querySelector('.olx-foot'), chips: CHIPSEL
      };
      hydrate(EL.card);
      bindCard();
      PE.olRuns.innerHTML = RUNLOG.map(function (r) { return '<div class="olx-run">' + r.html + '</div>'; }).join('');
      hydrate(PE.olRuns);
      if (ST.confirmed) showConfirmedOutline();
      cache = { chips: cache ? cache.chips : null };
      render(null);
    }
    function reset() {
      runGen++; RUNLOG = []; cache = {}; GATES = {}; REGEN_N = 0;
      baseState();
      syncOutlineGraph(ST);
      if (CHIPSEL) { CHIPSEL.hidden = true; CHIPSEL.removeAttribute('data-busy'); }
    }
    function bindCard() {
      EL.card.addEventListener('click', function (e) {
        if (ST.confirmed) return;
        if (e.target.closest && e.target.closest('#olxOk')) {
          if (ST.busy || EL.ok.disabled || EL.ok.hasAttribute('disabled')) return;
          if (check()) return;
          commitConfirm(false);
          return;
        }
        if (e.target.closest && e.target.closest('#olxVer')) { if (EL.pop.hidden) openVerPop(); else closePop(); return; }
        if (e.target.closest && e.target.closest('.olx-pop')) {
          var b = e.target.closest('[data-ver],[data-sk]');
          if (b && b.hasAttribute('data-ver')) switchVer(+b.getAttribute('data-ver'));
          else if (b && b.hasAttribute('data-sk') && ST.pop && ST.pop.kind === 'skill') {
            var ch = chOf(ST.pop.key), s = b.getAttribute('data-sk');
            var tgt = ch === ST.concl ? ch.sk : skTarget(ch, ST.pop.j);
            var at = tgt.indexOf(s);
            tgt.length = 0;
            if (at < 0) tgt.push(s);      /* 一章 / 一个子节点只挂一个 Skill（12-09 他定的）：选新的替换旧的，点已选的取消 */
            render(null);
            EL.pop.querySelectorAll('[data-sk]').forEach(function (item) {
              item.setAttribute('aria-pressed', String(tgt.includes(item.dataset.sk)));
            });
          }
          return;
        }
        act(e);
      });
      EL.card.addEventListener('input', onInput);
      EL.card.addEventListener('keydown', function (e) {
        if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
        var el = e.target, k = el && el.getAttribute && el.getAttribute('data-k');
        if (!k || el.getAttribute('data-f') !== 't' || k === 'concl') return;
        e.preventDefault();
        move(idxOf(k), e.key === 'ArrowUp' ? -1 : 1);
      });
      EL.card.addEventListener('pointerdown', function (e) {
        if (!ST.confirmed && !ST.viewing) ST.hold = true;
        var h = e.target.closest ? e.target.closest('.olx-handle') : null;
        if (!h || ST.confirmed || ST.viewing || ST.busy) return;
        var li = h.closest('.olx-ch');
        if (!li || !li.hasAttribute('data-ci')) return;
        if (e.preventDefault) e.preventDefault();
        drag = { from: +li.getAttribute('data-ci'), to: +li.getAttribute('data-ci') };
        li.setAttribute('data-drag', '');
        document.addEventListener('pointermove', dragMove);
        document.addEventListener('pointerup', dragUp);
      });
      EL.card.addEventListener('mouseover', function (e) {
        var li = e.target.closest ? e.target.closest('[data-nid]') : null;
        if (li) { setHov(null, li.getAttribute('data-nid'), 'side', null); if (e.stopPropagation) e.stopPropagation(); }
      });
      EL.card.addEventListener('mouseleave', function () { setHov(null, null, null, null); });
    }
    function init() {
      TA_PH0 = ta.getAttribute('placeholder') || '';
      document.addEventListener('pointerdown', function (e) {
        if (!EL || EL.pop.hidden || !e.target.closest) return;
        if (e.target.closest('.olx-pop') || e.target.closest('[data-act="skill"]') || e.target.closest('#olxVer')) return;
        closePop();
      });
      baseState();
    }
    init();
    return {
      growing: growing, growText: growText, footH: function () { return EL && !EL.card.hidden ? EL.foot.offsetHeight : 0; },
      reset: reset, rebind: rebind, refreshExpert: refreshExpert, sync: sync, clampT: clampT, free: free, chip: chip, cardHtml: cardHtml, gate: gate,
      runClick: runClick, thinkClick: thinkClick, mountChips: mountChips,
      taPh: function () { return TA_PH0; },
      info: function () {
        var cn = counts();
        return {
          on: !!ST.viewing || (EL ? !EL.card.hidden : false), fold: ST.fold, confirmed: ST.confirmed, busy: ST.busy, hold: ST.hold,
          viewing: ST.viewing, ver: ST.cur, vers: ST.vers.map(function (v) { return v.name; }),
          chs: cn.ch, subs: cn.sub, marks: ST.chs.filter(function (c) { return c.mark; }).length,
          rem: ST.rem.length, chips: ST.confirmed ? [] : chipList(),
          err: EL ? EL.err.textContent : '', runs: RUNLOG.length, title: ST.title,
          names: ST.chs.map(function (c) { return c.t; })
        };
      },
      snapshot: function () {
        return { current: snap(), versions: ST.vers, version: ST.cur, confirmed: ST.confirmed,
          openSubs: ST.openSubs, gates: GATES, runs: RUNLOG, sequence: KN, regenerate: REGEN_N };
      },
      restore: function (state) {
        load(state.current);
        ST.vers = state.versions; ST.cur = state.version;
        ST.confirmed = state.confirmed; ST.openSubs = state.openSubs;
        GATES = state.gates; RUNLOG = state.runs; KN = state.sequence; REGEN_N = state.regenerate;
        if (ST.confirmed) C.TITLE = ST.title.trim() || C.TITLE;
      },
      _move: move, _state: function () { return ST; }
    };
  })();

  /* 底部那一块在提交之前的样子：澄清的问题、最后的确认。内容固定，只建一次 */
  function buildDock() {
    $('dockAsk').innerHTML = (expert ? '<div class="expert-source">' + expertAvatar() + esc(expert.name) + '需要先确认</div>' : '') +
      '<p class="qhead">' + C.ASK.q + '</p><div class="qopts">' + C.ASK.opts.slice(0, -1).map(function (o, i) { return '<button type="button" class="qopt"><kbd>' + (i + 1) + '</kbd><span>' + o + '</span></button>'; }).join('') +
      '<label class="qopt-own"><span class="ico" data-i="pencil" data-s="16"></span><textarea id="qOwn" rows="1" placeholder="' + C.ASK.opts[C.ASK.opts.length - 1] + '" aria-label="自定义回答"></textarea></label>' +      /* 第 4 行照现有产品（cf-dock-custom）：铅笔图标 + 输入框，不是选项 */
      '</div><div class="qfoot"><button type="button" class="btn" id="qNext">继续</button></div>';
    $('dockConfirm').innerHTML = '<p class="qhead">确认研究需求</p><p class="qsub">点击任一项可修改，提交后开始研究。</p>' +
      '<div class="cf-req-list">' + C.REQS.map(function (r, i) {
        return '<button type="button" class="cf-row" aria-label="修改'+esc(r.name)+'" data-field="'+i+'"><span class="k">'+esc(r.name)+'</span>'+
          '<span class="v" id="cf-value-'+i+'">'+esc(r.value)+'</span>'+(r.ask?'<span class="tag">刚补充</span>':'')+
          '<span class="ico" data-i="pencil" data-s="14" aria-hidden="true"></span></button>';
      }).join('') + '</div><div class="qfoot"><button type="button" class="btn on" id="cfOk">确认并提交</button></div>';
    bindRequirementFields();
    OLX.mountChips($('foot'));
    hydrate($('foot'));
    $('cfOk').addEventListener('click', function () { if (S && S.pre) { OLX.gate('confirm'); jumpTo('confirm', 1); } });
    bindOwn();
  }
  /* 澄清卡片第 4 行“填写其他答案”，照现有产品：填了字「继续」可点；回车或点「继续」提交（Shift + 回车换行）；
     自己填的答案进确认卡片的那一项。前 3 个选项按钮的处理不动 */
  function bindRequirementFields() {
    const list = $('dockConfirm').querySelector('.cf-req-list');
    const rows = [...list.querySelectorAll('.cf-row')];
    rows.forEach((row, i) => {
      row.setAttribute('aria-describedby', 'cf-value-' + i);
      row.addEventListener('click', () => {
        if (!S?.pre || S.ev.id !== 'confirm' || row.disabled) return;
        const req = C.REQS[i];
        const form = document.createElement('form');
        form.className = 'cf-req-edit';
        form.innerHTML = '<label>' + esc(req.name) + '<textarea rows="2" aria-describedby="cf-req-error"></textarea></label>' +
          '<small id="cf-req-error" role="alert" hidden></small><div><button type="button">取消</button><button type="submit">保存</button></div>';
        const field = form.querySelector('textarea'), error = form.querySelector('small');
        field.value = req.value;
        row.hidden = true;
        rows.forEach(other => other.disabled = true);
        $('cfOk').disabled = true;
        row.after(form);
        const finish = () => {
          form.remove();
          row.hidden = false;
          rows.forEach(other => other.disabled = false);
          $('cfOk').disabled = false;
          row.focus({preventScroll:true});
          row.scrollIntoView({block:'nearest'});
        };
        form.querySelector('[type=button]').onclick = finish;
        field.oninput = () => { error.hidden = true; field.removeAttribute('aria-invalid'); };
        field.onkeydown = e => {
          if (e.isComposing || e.keyCode === 229) return;
          if (e.key === 'Escape') { e.preventDefault(); finish(); }
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
        };
        form.onsubmit = e => {
          e.preventDefault();
          const value = field.value.trim();
          if (!value) {
            error.textContent = '请填写' + req.name + '。';
            error.hidden = false;
            field.setAttribute('aria-invalid', 'true');
            field.focus();
            return;
          }
          if (value !== req.value) {
            if (req.ask) {
              C.ASK.pick = C.ASK.opts.length - 1;
              $('qOwn').value = value;
              ownSet(value);
              reconsiderExpert(value, false);
            } else req.value = value;
            row.querySelector('.v').textContent = value;
            dirty = true;
            if (linked) persistVisualization(true);
          }
          finish();
        };
        field.focus();
        field.select();
        form.scrollIntoView({block:'nearest'});
      });
    });
  }
  var OWN0 = null;
  function ownText() { var el = $('qOwn'); return el ? (el.value || '').trim() : ''; }
  function ownReq() { var r = null; C.REQS.forEach(function (x) { if (x.ask) r = x; }); return r; }
  function ownSet(v) {
    var r = ownReq(), row;
    if (!r) return;
    if (OWN0 == null) OWN0 = r.value;
    r.value = v;
    row = $('dockConfirm').querySelectorAll('.cf-row')[C.REQS.indexOf(r)];
    if (row) row.querySelector('.v').textContent = v;
  }
  function ownSubmit() {
    if (!S?.pre || S.ev.id !== 'ask') return;
    if (C.ASK.pick === C.ASK.opts.length - 1) {
      const value = ownText();
      if (!value) return;
      ownSet(value);
    } else if (S.prog('ask') < C.ASK.at) return;
    OLX.gate('ask'); jumpTo('ask', 1);
    reconsiderExpert(ownReq().value, false);
  }
  function ownClear() {
    var el = $('qOwn');
    if (el) { el.value = ''; el.style.height = ''; toggleAttr(el.closest('.qopt-own'), 'data-filled', false); }
  }
  /* 单选（12-10 他定的）：选项亮的只能是选中的那一个；第 4 行有字时选项都不亮 */
  function ownPaint() {
    const custom = C.ASK.pick === C.ASK.opts.length - 1;
    const picked = T >= C.timeOf(tl, 'ask', C.ASK.at);
    PE.opts.forEach((el, j) => {
      const selected = !custom && picked && j === C.ASK.pick;
      toggleAttr(el, 'data-on', selected);
      el.setAttribute('aria-pressed', String(selected));
    });
    toggleAttr($('qOwn').closest('.qopt-own'), 'data-on', custom);
    const ready = custom ? !!ownText() : picked;
    PE.next.disabled = !ready;
    PE.next.classList.toggle('on', ready);
  }
  var PICK0 = null;
  function ownReset() {
    if (OWN0 != null) { ownSet(OWN0); OWN0 = null; }
    if (PICK0 != null) C.ASK.pick = PICK0;
    $('dockConfirm').querySelector('.cf-req-edit [type=button]')?.click();
    C.REQS.forEach((r,i) => {
      r.value = initialRequirements[i];
      $('cf-value-' + i).textContent = r.value;
    });
    ownClear();
  }
  function bindOwn() {
    var box = $('dockAsk');
    if (PICK0 == null) PICK0 = C.ASK.pick;
    const input = $('qOwn'), custom = C.ASK.opts.length - 1;
    if (saved && C.ASK.pick === custom) {
      input.value = saved.answer || '';
      toggleAttr(input.closest('.qopt-own'), 'data-filled', !!ownText());
    }
    function chooseCustom() {
      if (!S?.pre || S.ev.id !== 'ask') return;
      C.ASK.pick = custom;
      ownSet(ownText());
      ownPaint(); dirty = true;
    }
    input.addEventListener('focus', chooseCustom);
    input.addEventListener('input', () => {
      input.style.height = 'auto'; input.style.height = Math.min(88, input.scrollHeight) + 'px';
      toggleAttr(input.closest('.qopt-own'), 'data-filled', !!ownText());
      chooseCustom();
    });
    box.addEventListener('click', e => {
      const option = e.target.closest('.qopt');
      if (!option || !S?.pre || S.ev.id !== 'ask') return;
      const k = Array.prototype.indexOf.call(PE.opts, option);
      if (k < 0) return;
      C.ASK.pick = k; ownClear(); ownSet(C.ASK.opts[k]);
      if (S.prog('ask') < C.ASK.at) { OLX.gate('ask'); jumpTo('ask', C.ASK.at); }
      ownPaint(); dirty = true;
    });
    box.addEventListener('keydown', function (e) {
      if (!e.target || e.target.id !== 'qOwn' || e.key !== 'Enter' || e.shiftKey || e.isComposing || e.keyCode === 229 || !ownText()) return;
      e.preventDefault(); ownSubmit();
    });
    $('qNext').addEventListener('click', ownSubmit);
  }
  function jumpTo(evId, p) { var x = C.timeOf(tl, evId, p); if (x < Infinity) { T = Math.min(tl.end, x + .02); jump = true; dirty = true; } }
  /* 可用材料清单：图谱上收集到的材料，按来源归成四类。内容固定，状态跟着时间轴走 */
  var MATE = null;
  function buildMat() {
    $('matList').innerHTML = DEND.map(function (d) {
      return '<li class="mg" data-g="' + d.id + '" hidden><p class="mg-h">' + d.name + '<span class="num"></span></p><ol>' + d.tips.filter(function (id) { return /^s\d+$/.test(id); }).map(function (id) {
        var s = C.SRC[id];
        return '<li class="mat" data-mid="' + id + '"><span class="ico" data-i="' + s.icon + '" data-s="14"></span><span class="mt"><b>' + esc(s.name) + '</b><small>' + esc(s.kind + (s.date ? ' · ' + s.date : '')) + '</small></span><span class="ms"></span></li>';
      }).join('') + '</ol></li>';
    }).join('');
    hydrate($('matList'));
    MATE = { g: {}, rows: {}, n: -1, empty: null };
    DEND.forEach(function (d) {
      var el = $('matList').querySelector('[data-g="' + d.id + '"]');
      MATE.g[d.id] = { el: el, cnt: el.querySelector('.num'), c: -1 };
      el.querySelectorAll('.mat').forEach(function (li) { li.hidden = true; MATE.rows[li.getAttribute('data-mid')] = { li: li, ms: li.querySelector('.ms'), c: {} }; });
    });
    $('matScroll').addEventListener('click', function (e) {
      var li = e.target.closest ? e.target.closest('.mat') : null;
      if (li && !li.hidden) setSel({ kind: 'src', id: li.getAttribute('data-mid') }, true);
    });
    $('matScroll').addEventListener('mouseover', function (e) {
      var li = e.target.closest ? e.target.closest('.mat') : null;
      if (li && !li.hidden) setHov(null, li.getAttribute('data-mid'), 'side', null);
    });
    $('matScroll').addEventListener('mouseleave', function () { setHov(null, null, null, null); });
  }
  function updateMat(node) {
    var usable = 0, shown = 0, b, f, selMap = {};
    if (selList) selSrcs().forEach(function (sid) { selMap[sid] = 1; });      /* 图上点出来的选中，清单不跟着标 */
    DEND.forEach(function (d) {
      var g = MATE.g[d.id], n = 0;
      d.tips.forEach(function (id) {
        var R = MATE.rows[id]; if (!R) return;
        var q = node[id], vis = !!q && q.g > .01, st = vis ? q.st : 0, lab, cls, done = [], liveCh = 0, v2;
        if (R.c.vis !== vis) {
          R.li.hidden = !vis;
          if (vis && MATE.n >= 0) { R.li.classList.remove('in'); void R.li.offsetWidth; R.li.classList.add('in'); }
          R.c.vis = vis;
        }
        if (!vis) return;
        n++; shown++;
        if (st >= 2) usable++;
        if (st === 4) { lab = '正在读取'; cls = 'shimmer'; }
        else {
          C.CHAPTERS.forEach(function (c, i) {
            if (CITE[c.id].indexOf(id) < 0) return;
            if (S.chProg[i] >= 1) done.push(c.n); else if (S.chProg[i] > 0 && node[c.id] && node[c.id].st === 2) liveCh = c.n;
          });
          if (liveCh) { lab = '→ 第 ' + liveCh + ' 章'; cls = 'ch shimmer'; }      /* 正在被写进哪一章 */
          else if (done.length) { lab = '第 ' + done.join('、') + ' 章引用'; cls = 'ch'; }
          else if (st === 3) { lab = '已读取'; cls = ''; }
          else if (st === 2) { lab = '已采用'; cls = ''; }
          else { lab = '已找到'; cls = 'dim'; }
        }
        if (R.c.lab !== lab) { R.ms.textContent = lab; R.c.lab = lab; }
        if (R.c.cls !== cls) { R.ms.className = 'ms' + (cls ? ' ' + cls : ''); R.c.cls = cls; }
        v2 = !!selMap[id]; if (R.c.sel !== v2) { toggleAttr(R.li, 'data-sel', v2); R.c.sel = v2; }
      });
      if (g.c !== n) { g.el.hidden = !n; g.cnt.textContent = n; g.c = n; }
    });
    if (MATE.n !== usable) { b = $('matN'); b.hidden = !usable; b.textContent = usable; MATE.n = usable; }
    if (MATE.empty !== !shown) { $('matEmpty').hidden = !!shown; MATE.empty = !shown; }
    if (MATE.flow !== !S.pre) { $('matFlow').hidden = S.pre; MATE.flow = !S.pre; }
    f = S.stat.adopted + '|' + S.stat.data + '|' + S.stat.cites + '|' + S.chDone;
    if (!S.pre && MATE.f !== f) { $('mfSrc').textContent = S.stat.adopted; $('mfData').textContent = S.stat.data; $('mfCite').textContent = S.stat.cites; $('mfCh').textContent = S.chDone; MATE.f = f; }
  }
  var PE = null, dockC = {};
  function updatePre() {
    var prc = S.prog('recog'), ph = S.pre ? S.ev.id : 'exec', picked = S.prog('ask') >= C.ASK.at, i, st, v;
    v = !(S.prog('confirm') >= 1 - 1e-9);      /* 分隔线在确认研究需求之后就出来（后面还有大纲这一段） */
    if (dockC.div !== v) { PE.divider.hidden = v; dockC.div = v; }
    {
      const count = PE.rows.length;
      for (i = 0; i < count; i++) {
        st = prc >= (i + 1) / count ? 'done' : prc >= i / count ? 'run' : 'wait';
        if (PE.rc[i] !== st) { PE.rows[i].hidden = st === 'wait'; toggleAttr(PE.rows[i], 'data-run', st === 'run'); PE.rows[i].querySelector('.ev').classList.toggle('shimmer', st === 'run'); PE.rows[i].querySelector('.sum').textContent = st === 'done' ? PE.sums[i] : ''; PE.rc[i] = st; }
      }
      v = prc < 1;
      if (dockC.rlive !== v) { toggleAttr(PE.pg, 'data-done', !v); toggleAttr(PE.pg, 'data-open', v); PE.pg.querySelector('.pg-head').setAttribute('aria-expanded', String(v)); PE.title.classList.toggle('shimmer', v); PE.title.textContent = v ? '正在识别研究需求' : '已识别研究需求'; PE.meta.textContent = v ? '' : count + ' 个步骤 · ' + Math.round(C.EV.recog.dur) + ' 秒'; PE.text.hidden = v; dockC.rlive = v; }
      if (v) drawOrb(PE);
    }
    /* 大纲这一段：左边滑出“文章大纲”卡片，右边是说明、快捷指令和输入框（让 AI 改）；确认（或自动走完）后卡片收走，对话里留一行 */
    OLX.sync(S.prog('outline'), ph);
    if (dockC.exec !== !S.pre) {
      PE.recog.hidden = !S.pre && !expert;
      PE.pg.hidden = !S.pre;
      PE.text.hidden = !S.pre || prc < 1;
      PE.olRuns.querySelectorAll('.pg').forEach(pg => { pg.hidden = !S.pre; });
      if (S.pre) {
        PE.list.append(...PE.rows);
        PE.rows.forEach(row => row.removeAttribute('data-old'));
      } else {
        execution.olderLi.after(...PE.rows);
      }
      dockC.exec = !S.pre;
    }
    if (dockC.ph !== ph) {      /* 底部：识别中 → 问一个问题 → 确认 → 大纲（快捷指令 + 输入框）→ 执行时的输入框 */
      $('messageComposerGroup').hidden = ph !== 'exec' && ph !== 'outline'; $('dockStatus').hidden = ph !== 'recog'; $('dockAsk').hidden = ph !== 'ask'; $('dockConfirm').hidden = ph !== 'confirm';
      sideEl.setAttribute('data-dock', ph === 'outline' ? 'exec' : ph); dockC.ph = ph; dockC.send = null; dockC.txt = null; sideC.mode = null;      /* 旧样式会把 data-dock="outline" 的输入区压扁；这一步要用输入框让 AI 改，映射成 exec */
      ta.placeholder = ph === 'outline' ? '想怎么改大纲？' : OLX.taPh();
      if (ph === 'outline') { sendIco.innerHTML = ico('arrow-up', 16); sendBtn.setAttribute('aria-label', '发送'); }
      if (ph === 'exec' || ph === 'outline') {
        if (ta.dataset.phase !== ph) ta.value = '';
        ta.dataset.phase = ph; autosize(); syncSend();
      }
    }
    if (ph === 'ask') {
      if (dockC.pick !== picked) { ownPaint(); dockC.pick = picked; }
    } else if (ph === 'confirm') { v = S.prog('confirm') >= .8; if (dockC.cf !== v) { PE.ok.classList.toggle('press', v); dockC.cf = v; } }
  }
  function taskState() {
    if (S.mode === 'done' && quality && !window.QualityCycle.delivered(quality)) return 'quality';
    return S.mode;
  }

  function syncExecutionHistory(G) {
    if (G.timeline === tl && G.revision === tl.rev && G.stepIndex === S.k) return;
    G.timeline = tl; G.revision = tl.rev; G.stepIndex = S.k;

    // Continuations belong to the same step. Display its latest segment in execution order.
    const started = new Map();
    for (let i = 0; i <= S.k; i++) {
      const seg = tl.segs[i];
      if (seg.ev.pre) continue;
      started.delete(seg.ev.id);
      started.set(seg.ev.id, seg);
    }
    for (const [id, row] of G.rows) {
      if (started.has(id)) continue;
      row.li.remove();
      G.rows.delete(id);
    }
    let previous = PE.rows[PE.rows.length - 1];
    G.orderedRows = [];
    for (const [id, seg] of started) {
      let row = G.rows.get(id);
      if (!row) {
        const template = document.createElement('template');
        template.innerHTML = rowHtml(seg.ev);
        const li = template.content.firstElementChild;
        hydrate(li);
        if (G.c.init) li.classList.add('in');
        row = { li, btn: li.querySelector('.l3-row'), ico: li.querySelector('.ti'), ev: li.querySelector('.ev'),
          sum: li.querySelector('.sum'), det: li.querySelector('.det'), l4in: li.querySelector('.l4-in'), c: {} };
        G.rows.set(id, row);
      }
      row.seg = seg;
      G.orderedRows.push(row);
      if (row.li.previousElementSibling !== previous) previous.after(row.li);
      previous = row.li;
    }

    const messages = tl.runs.slice(1, S.run.i + 1);
    while (G.messages.length > messages.length) G.messages.pop().remove();
    messages.forEach((run, index) => {
      let turn = G.messages[index];
      if (!turn) {
        turn = document.createElement('div');
        turn.className = 'u-turn';
        turn.dataset.u = run.i;
        turn.innerHTML = '<div class="bubble"></div>';
        G.aturn.before(turn);
        G.messages.push(turn);
      }
      const bubble = turn.firstElementChild;
      if (bubble.textContent !== run.userText) bubble.textContent = run.userText || '';
    });
    G.c.shown = null;
  }
  var orbPre = null;
  function drawOrb(G) {
    try {
      if (!orbPre) orbPre = SL('working', 20);
      var c2 = G.orbCtx || (G.orbCtx = G.orb.getContext('2d')), k = Math.min(2, window.devicePixelRatio || 1);
      if (G.orb.width !== 20 * k) { G.orb.width = 20 * k; G.orb.height = 20 * k; }
      c2.setTransform(k, 0, 0, k, 0, 0); c2.clearRect(0, 0, 20, 20);
      dL[orbPre.mode](c2, 20, (reduce ? .6 : animT * .7) * orbPre.speed, false, orbPre.opts);
    } catch (e) { /* 思考球画不出来不影响其他内容 */ }
  }

  function updateSide() {
    updatePre();
    const G = execution, c = G.c;
    if (c.visible !== !S.pre) {
      G.aturn.hidden = S.pre;
      G.messages.forEach(turn => { turn.hidden = S.pre; });
      c.visible = !S.pre;
    }
    if (!S.pre) {
      syncExecutionHistory(G);
      const state = taskState();
      const reviewWorking = state === 'quality' && quality.phase !== 'incomplete';
      const live = state === 'running' || state === 'stopping' || reviewWorking;
      G.orderedRows.forEach(function (R) {
        const g = R.seg, rc = R.c, id = g.ev.id;
        const segEnded = S.T >= g.t1 - 1e-9;
        const p = segEnded ? g.p1 : S.prog(id);
        const st = !segEnded ? 'run' : g.stopped ? 'stop' : 'done';
        const warn = !!g.ev.warn && p >= g.ev.warnAt;
        if (rc.st !== st) { toggleAttr(R.li, 'data-run', st === 'run'); toggleAttr(R.li, 'data-stop', st === 'stop'); R.ev.classList.toggle('shimmer', st === 'run'); rc.st = st; }
        if (rc.warn !== warn) { toggleAttr(R.li, 'data-warn', warn); rc.warn = warn; }
        const icon = st === 'stop' ? 'circle-stop' : warn ? 'alert' : C.TYPE[g.ev.type].icon;
        if (rc.icon !== icon) { R.ico.innerHTML = ico(icon, 14); rc.icon = icon; }
        if (rc.title !== g.ev.title) { R.ev.textContent = g.ev.title; rc.title = g.ev.title; }
        const sum = st === 'stop' ? g.ev.stop(p) : g.ev.sum(p);
        if (rc.sum !== sum) { R.sum.textContent = sum; rc.sum = sum; }
        const det = st === 'run' ? S.det : '';
        if (rc.det !== det) { R.det.textContent = det; rc.det = det; }
        const l4 = g.ev.l4(p, st);
        if (rc.l4 !== l4) {
          R.l4in.innerHTML = l4; hydrate(R.l4in); rc.l4 = l4;
          if (moreOpen[id]) { var mb = R.l4in.querySelector('.more'), ml = mb && mb.querySelector('.lbl'); if (mb) { toggleAttr(mb, 'data-open', true); if (ml) ml.textContent = mb.querySelector('.l4-more').getAttribute('data-less'); } }
        }
        const open = !!openL4[id];
        if (rc.op !== open) { toggleAttr(R.li, 'data-open', open); R.btn.setAttribute('aria-expanded', String(open)); rc.op = open; }
        const link = hov.node != null && hov.from === 'net' && hov.key === id;
        if (rc.link !== link) { toggleAttr(R.li, 'data-link', link); rc.link = link; }
      });
      c.init = true;

      const title = reviewWorking ? '任务记录' : state === 'running' ? '正在思考' : state === 'quality' ? '任务中断' : state === 'stopping' ? '正在停止…' : state === 'stopped' ? '已停止' : '思考完成';
      if (c.live !== live) { toggleAttr(G.pg, 'data-done', !live); G.title.classList.toggle('shimmer', live); c.live = live; }
      if (c.title !== title) { G.title.textContent = title; c.title = title; }
      const shown = PE.rows.length + G.orderedRows.length;
      const reviewing = S.mode === 'done' && !!quality;
      const elapsed = S.T - C.PRE_T + C.EV.recog.dur;
      const meta = reviewing ? (shown + 1) + ' 个步骤' : S.atEnd ? shown + ' 个步骤 · ' + fmtDur(elapsed, true) : fmtDur(elapsed);
      if (c.meta !== meta) { G.meta.textContent = meta; c.meta = meta; }
      const nowText = reviewWorking ? '第 '+quality.round+' 轮' : live ? S.ev.title : '';
      if (c.now !== nowText) { G.now.textContent = nowText; c.now = nowText; }
      const open = pgOv?.state === state ? pgOv.open : live || state === 'quality' || state === 'stopped';
      if (c.open !== open) { toggleAttr(G.pg, 'data-open', open); G.head.setAttribute('aria-expanded', String(open)); c.open = open; }

      const nOld = live ? Math.max(0, shown - (reviewWorking ? 3 : 6)) : 0;
      if (c.nOld !== nOld || c.shown !== shown) {
        const list = [...PE.rows, ...G.orderedRows.map(row => row.li)];
        list.forEach((li, i) => toggleAttr(li, 'data-old', i < nOld));
        G.olderLi.hidden = !nOld;
        G.olderEv.textContent = '更早的 ' + nOld + ' 条';
        c.nOld = nOld; c.shown = shown;
      }
      if (c.olderOpen !== olderOpen) {
        toggleAttr(G.pg, 'data-older-open', olderOpen);
        G.olderBtn.setAttribute('aria-expanded', String(olderOpen));
        c.olderOpen = olderOpen;
      }
      if (live && open) drawOrb(G);

      const cardVisible = S.T >= C.timeOf(tl, 'write12', 0) - 1e-9;
      if (c.cardVisible !== cardVisible) { G.card.hidden = !cardVisible; c.cardVisible = cardVisible; }
      if (cardVisible) {
        const done = S.mode === 'done';
        const stopped = S.mode === 'stopped';
        const delivered = reviewing && window.QualityCycle.delivered(quality);
        const ready = done && (!linked || delivered);
        const text = reviewing ? ''
          : done ? '报告初稿 · Markdown · ' + C.CHAPTERS.length + ' 章 · ' + S.stat.adopted + ' 个来源 · ' + S.stat.warns + ' 处待核查'
          : stopped ? (S.chDone ? '已停止 · 前 ' + S.chDone + ' 章已保存' : '已停止 · 还没有写完的章节')
          : '正在' + S.ev.title + '…';
        if (c.cardMode !== S.mode) {
          G.card.classList.toggle('stopped', stopped);
          G.cm.classList.toggle('shimmer', !done && !stopped);
          G.prog.hidden = done;
          c.cardMode = S.mode;
        }
        if (c.ready !== ready) { G.cb.hidden = !ready; if (G.openCard) G.openCard.disabled = !ready; c.ready = ready; }
        if (c.cardText !== text) { G.cm.textContent = text; c.cardText = text; }
        if (c.pct !== S.pct) { G.prog.style.width = S.pct + '%'; c.pct = S.pct; }
      }
      const closing = S.mode === 'done';
      if (c.closing !== closing) { G.sum.hidden = !closing; G.closing.hidden = !closing; c.closing = closing; }
    }

    /* 执行中补充要求进入队列，完成后收起输入区。 */
    if (!S.pre && sideC.mode !== S.mode) {
      var m = S.mode;
      sideC.mode = m;
      sideEl.setAttribute('data-mode', m);
      sendBtn.classList.toggle('busy', m === 'stopping');
      if (m === 'running') { sendIco.innerHTML = ico('arrow-up', 16); sendBtn.setAttribute('aria-label', '加入队列'); ta.placeholder = '补充写作要求…'; }
      else if (m === 'stopping') { sendIco.innerHTML = '<span class="spin"></span>'; sendBtn.setAttribute('aria-label', '正在停止'); }
      else if (m === 'stopped') { sendIco.innerHTML = ico('arrow-up', 16); sendBtn.setAttribute('aria-label', '发送'); ta.placeholder = '补充新要求，我会从停下的地方接着做'; if (wantFocus) { wantFocus = false; try { ta.focus({ preventScroll: true }); } catch (e) { ta.focus(); } } }
      else { ta.value = ''; autosize(); }
      ta.tabIndex = m === 'done' ? -1 : 0; sendBtn.tabIndex = m === 'done' ? -1 : 0;
      syncSend();
    }

    if (pendingReveal) {
      var R2 = execution.rows.get(pendingReveal);
      pendingReveal = null;
      if (R2 && !R2.li.hidden) {
        try { R2.li.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { R2.li.scrollIntoView(); }
        R2.li.classList.remove('flash'); void R2.li.offsetWidth; R2.li.classList.add('flash');
      }
    } else if (stick) {
      var mx = sideScroll.scrollHeight - sideScroll.clientHeight;
      if (Math.abs(sideScroll.scrollTop - mx) > 1) sideScroll.scrollTop = mx;
    }
    if (pendingCard) {      /* 默认贴着底（卡片、四条核心结论、待核查那一句都在）；地方矮、卡片被顶出上边界的话，改成把卡片放在最上面 */
      pendingCard = false;
      var cd = execution.card, r1, r2;
      if (!execution.aturn.hidden && !cd.hidden) {
        try { r1 = cd.getBoundingClientRect(); r2 = sideScroll.getBoundingClientRect(); if (r1 && r2 && r1.height > 0 && r1.top < r2.top + 8) { sideScroll.scrollTop = Math.max(0, sideScroll.scrollTop + r1.top - r2.top - 12); stick = false; } } catch (e2) { /* 测试环境量不出位置 */ }
        cd.classList.remove('flash'); void cd.offsetWidth; cd.classList.add('flash');
      }
    }
    var tb = !stick;
    if (sideC.tb !== tb) { $('toBottom').hidden = !tb; sideC.tb = tb; }
    if (tb) { var fh = Math.max(16, ($('foot').offsetHeight || 0) + OLX.footH() + 12) + 'px'; if (sideC.tbB !== fh) { $('toBottom').style.bottom = fh; sideC.tbB = fh; } }      /* 在输入区（含快捷指令）上方 12，不压快捷指令 */
  }
  function syncSend() { var ol = !!S && S.pre && S.ev.id === 'outline', st = typeof OLX !== 'undefined' && OLX && OLX._state ? OLX._state() : null, busy = ol && !!st && (st.busy || st.gen); sendBtn.classList.toggle('off', !!S && (busy || (!ta.value.trim() && (ol || (!S.pre && (S.mode === 'stopped' || S.mode === 'running')))))); }
  function autosize() {
    ta.style.height = '';
    if (ta.value) ta.style.height = Math.min(112, Math.max(28, ta.scrollHeight)) + 'px';
  }

  /* ===== 核下面的一句话：当前在做什么；左上角的读数 ===== */
  var nowC = {};
  function setText(el, key, v) { if (nowC[key] !== v) { el.textContent = v; nowC[key] = v; return true; } return false; }
  function stat(id, v) {
    var el = $(id), d;
    if (setText(el, id, String(v)) && nowC.inited) { d = el.parentNode; d.classList.remove('tick'); void d.offsetWidth; d.classList.add('tick'); }
  }
  function updateNow() {
    var mode = S.mode, title, obj = '', det = '', saved, h, pct, v;
    if (S.pre) {      /* 提交之前：识别、澄清、确认（输入在首页上）。问题和选项在对话里，这里不再重复 */
      mode = 'pre'; h = S.ev.id;
      if (h === 'recog') { title = '正在识别研究需求'; det = PE.steps[Math.min(PE.steps.length - 1, Math.floor(S.p * PE.steps.length))][1]; }
      else if (h === 'ask') { title = '还差一项：' + ownReq().name; det = S.p < C.ASK.at ? '请在对话里回答' : '已补充，继续确认'; }
      else if (h === 'confirm') { title = '确认四项研究需求'; det = S.p < .8 ? '请在对话里确认' : '已确认，正在生成大纲'; }
      else if (OLX.growing()) { title = '正在拟定大纲'; det = OLX.growText(); }
      else { title = '确认报告大纲'; det = S.p < .8 ? '请在对话里确认' : '已确认，开始研究'; }      /* 大纲那一段 */
    }
    else if (mode === 'running') {
      title = '正在' + S.ev.title; obj = S.ev.obj || ''; det = S.det;
      if (S.ev.id === 'roundtable') { v = C.tableAt(S.p); det = v.back ? '结论交回主 Agent，开始动笔' : ['主 Agent 召集四个 Agent', '第 1 轮 · 立论', '第 2 轮 · 交锋', '第 3 轮 · 裁决'][v.round]; }      /* 谁说了什么，在每个机器人头上 */
    }
    else if (mode === 'stopping') { title = '正在停止…'; det = S.det; }
    else if (mode === 'stopped') {
      saved = S.chDone ? '前 ' + S.chDone + ' 章已保存' : '已经做完的步骤都保留';
      title = '已停止'; det = S.seg.stopped ? '停在“' + S.ev.title + '”，' + saved : saved;
    } else { title = '报告初稿已生成'; det = C.CHAPTERS.length + ' 章 · 用时 ' + fmtDur(S.T - C.PRE_T, true); }      /* 来源数、待核查数在左上角的读数里 */
    if (nowC.mode !== mode) { nowEl.setAttribute('data-mode', mode); stage.setAttribute('data-mode', mode); nowC.mode = mode; }
    if (nowC.title !== title) {
      $('nowTitle').textContent = title; nowC.title = title;
      h = $('nowHead'); h.classList.remove('in'); void h.offsetWidth; h.classList.add('in');
    }
    setText($('nowObj'), 'obj', obj);
    setText($('nowDet'), 'det', det);
    v = mode === 'done';
    if (nowC.fin !== v) { $('fin').hidden = !v; $('finNav').hidden = !v; $('nowGo').hidden = !v; nowC.fin = v; nowC.fk = null; nowC.fp = null; if (!v) $('nowDet').removeAttribute('data-on'); }
    if (v) {
      h = FIN.show + '|' + FIN.i;
      if (nowC.fk !== h) {
        nowC.fk = h;
        toggleAttr($('nowDet'), 'data-on', FIN.show === -1);
        FINEL.rows.forEach(function (el, i) { toggleAttr(el, 'data-on', FIN.show === i); });
        FINEL.ticks.forEach(function (el, i) { toggleAttr(el, 'data-on', FIN.i === i); });
        Array.prototype.forEach.call(hist.querySelectorAll('.smr-ol'), function (ol) { Array.prototype.forEach.call(ol.children, function (li, i) { toggleAttr(li, 'data-on', FIN.i === i); }); });      /* 卡片里“核心结论”对应的那一条 */
      }
      h = FIN.i + ':' + Math.round(FIN.p * 100);
      if (nowC.fp !== h) { nowC.fp = h; FINEL.fills.forEach(function (el, i) { el.style.width = i === FIN.i ? Math.round(FIN.p * 100) + '%' : '0%'; }); }
    }
    pct = S.pct + '%';
    if (nowC.pct !== pct) { $('nowPct').textContent = pct; $('nowBar').style.width = pct; nowC.pct = pct; }
    setText($('nowTime'), 'time', fmtClock(Math.max(0, S.T - C.PRE_T)));
    v = S.pre || mode === 'done'; if (nowC.noMeter !== v) { $('nowMeter').hidden = v; nowC.noMeter = v; }      /* 进度和用时：执行中、停下时才有 */
    v = !!S.pre; if (nowC.noStats !== v) { $('stats').hidden = v; nowC.noStats = v; }                           /* 读数：开始执行以后才有 */
    stat('stSrc', S.stat.adopted); setText($('stFound'), 'found', '/' + S.stat.found);
    stat('stData', S.stat.data); stat('stCite', S.stat.cites); stat('stWarn', S.stat.warns);
    nowC.inited = true;
  }

  /* ===== 播放状态（演示条已拿掉；空格暂停 / 继续、左右箭头步进、做完按空格重播，都走键盘） ===== */
  var demoC = {};
  function updateDemo() {
    var paused = !playing && !S.atEnd;
    if (demoC.paused !== paused) { toggleAttr(app, 'data-paused', paused); demoC.paused = paused; }
  }

  /* ===== 页面底部的智能体：用首页的那个机器人，五个各用各的颜色 =====
     只在圆桌讨论的时候出现：讨论一开始，主 Agent 先到，另外四个入场——两个在左、两个在右；讨论一结束，五个一起退场，把地方还给画面。
     讨论之前、讨论之后都没有（讨论到一半被停下，它们还在；接着讨论完才走）。
     谁发言谁亮；每个人头上露一句自己刚说的话。点哪个机器人，就是点开圆桌看它（见 openTable） */
  var CREW = null;
  function buildCrew() {
    var el = $('crew');
    el.innerHTML = C.TABLE.agents.map(function (a) {
      return '<button type="button" class="bot" data-agent="' + a.id + '" style="--ac:' + a.rgb + '" tabindex="-1" aria-label="' + a.full + '，' + a.job + '">' +
        '<span class="bot-line"><span></span></span><span class="bot-av"><img src="' + robotImages[a.id] + '" width="48" height="48" alt=""></span><span class="bot-nm">' + a.name + '</span></button>';
    }).join('');
    CREW = { el: el, c: {} };
    CREW.bots = C.TABLE.agents.map(function (a, j) { var b = el.querySelectorAll('.bot')[j]; return { a: a, el: b, line: b.querySelector('.bot-line'), txt: b.querySelector('.bot-line span'), c: {} }; });
    el.addEventListener('mouseover', function (e) {
      var b = e.target.closest ? e.target.closest('.bot') : null, id = b && b.getAttribute('data-agent');
      if (b && S && CREW.c.on && S.prog('roundtable') > .1) setHov(null, id === 'host' ? 'rt' : 'rt.' + id, 'crew', null); else setHov(null, null, null, null);
    });
    el.addEventListener('mouseleave', function () { setHov(null, null, null, null); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.bot') : null;
      if (b && S && CREW.c.on && S.prog('roundtable') > .1) openTable(b.getAttribute('data-agent'));
    });
  }
  function updateCrew() {
    var prt = S.prog('roundtable'), on = !S.pre && prt > 0 && prt < 1, RA = C.tableAt(prt), rtOn = S.active && S.ev.id === 'roundtable', run = S.mode === 'running', c = CREW.c, v;
    if (c.on !== on) { toggleAttr(CREW.el, 'data-off', !on); c.on = on; }
    v = on ? 118 : finDock(); if (c.dock !== v) { viz.dock(v); c.dock = v; }      /* 画面下方多留出多高：讨论的时候是机器人一排加头上那一句；做完以后是结论换行多出来的 */
    v = sel && sel.kind === 'rt' && RT.who ? RT.who : '';
    if (c.pk !== v) { hist.setAttribute('data-pick', v); c.pk = v; }      /* 点开的是谁：卡片里的发言记录把它说的话标出来 */
    CREW.bots.forEach(function (B) {
      var id = B.a.id, host = id === 'host', inn = on && (host || prt >= (id === 'data' || id === 'pol' ? .06 : .072)),      /* 里面两个先到，外面两个后到：左右一起进，主 Agent 留在正中 */
        act = on && run && (rtOn ? (RA.cur ? RA.cur.who === id : host) : host),
        pick = on && !!sel && sel.kind === 'rt' && RT.who === id, line = on ? C.lineOf(id, prt) : '', bc = B.c, tt;
      if (bc.inn !== inn) { toggleAttr(B.el, 'data-in', inn); B.el.tabIndex = inn ? 0 : -1; bc.inn = inn; }
      if (bc.act !== act) { toggleAttr(B.el, 'data-on', act); bc.act = act; }
      if (bc.pick !== pick) { toggleAttr(B.el, 'data-pick', pick); bc.pick = pick; }
      if (bc.line !== line) {
        if (line) { B.txt.textContent = line; if (c.init) { B.line.classList.remove('in'); void B.line.offsetWidth; B.line.classList.add('in'); } }      /* 换了一句：新的这句淡进来 */
        toggleAttr(B.el, 'data-say', !!line);
        tt = B.a.full + ' · ' + B.a.job + (line ? '：' + line : ''); B.el.title = tt;
        bc.line = line;
      }
    });
    c.init = true;
  }

  /* ===== 生成的内容：对话卡片收起时，在页面右上角（“对话”胶囊的下面）。每个文件是一条很短、很细的线，平时不显眼；
     鼠标移上去才变长、变蓝——蓝的那一截就是生成到哪了，左边同时出一句说明。卡片一展开，这一块就消失。不占地方：网络、读数还是按整个内容区居中 =====
     它和流程是连着的：流程里每生成一点东西，就有一道光从图上做这件事的那个点飞到这条线的位置（光画在画布上，见 VIZ 的 comets）；
     第一道光落下，这条线才画出来；之后每落下一道，线里的那一截长一段。哪一刻出发，都是从时间轴上算出来的（可以回拖）：
       圆桌结论 —— 每落下一条裁决，从圆桌上的主 Agent 出发一道；
       报告初稿 —— 开始动笔时，从圆桌出发一道（内容是从讨论的结果过去的）；每写完一章，从那一章出发一道；最后汇总成文件，从“报告初稿”那个点再出发一道；
       对比表 —— 开始生成、生成完，各从第 3 章出发一道（对比表是给第 3 章做的）
     drops 里：from 从图上哪个点出发；ev、p 哪一步做到多少的时候出发；add 落下以后这一截长多少 */
  var OUT = (function () {
    var files = [
      { k: 'rt', name: '圆桌结论', ev: 'roundtable', drops: C.TABLE.claims.map(function (c) { return { from: 'rt', ev: 'roundtable', p: c.vat, add: 1 / 3 }; }) },
      { k: 'rep', name: '报告初稿', ev: 'report', drops: [] },
      { k: 'tab', name: '三大区域产能对比表', ev: 'table', drops: [] }
    ];
    if (!hasRoundtable) files = files.filter(function (file) { return file.k !== 'rt'; });
    /* TOP、RIGHT：这一块在内容区里的位置；PITCH：一条占多高；REST、LONG：平时多长、悬停时多长；SEED：刚画出来、还没有东西落进去时，先露一个小点；
       FLY：一道光飞多久（秒）；TAIL：落下以后尾巴再收多久（按 FLY 的几分之几）；GROW：落下以后那一截用多久长出来；GLOW：落下的地方亮多久 */
    return { files: files, TOP: 72, RIGHT: 24, PITCH: 10, REST: 14, LONG: 40, SEED: .14, FLY: .85, TAIL: .25, GROW: .45, GLOW: .5, F: {}, st: {}, fly: [], c: {}, el: null, hov: null };
  })();
  function syncReportDrops() {
    var total = C.CHAPTERS.length;
    var chapterDrops = C.EVENTS.filter(function (event) { return event.type === 'write'; }).flatMap(function (event) {
      return event.outs.map(function (out) { return { from: out[0], ev: event.id, p: out[2], add: 1 / total }; });
    });
    OUT.files.find(function (file) { return file.k === 'rep'; }).drops = [
      { from: hasRoundtable ? 'rt' : 'core', ev: 'write12', p: 0, add: 0 },
      ...chapterDrops,
      { from: 'rep', ev: 'report', p: .6, add: 0 }
    ];
    OUT.files.find(function (file) { return file.k === 'tab'; }).drops = [
      { from: comparisonChapter || 'core', ev: 'table', p: .3, add: 0 },
      { from: comparisonChapter || 'core', ev: 'table', p: 1, add: 1 }
    ];
  }
  /* 这一刻：每个文件的线画出来没有、里面那一截多长、有哪几道光在飞。只看时间轴，不碰页面元素；每一帧在画画布之前算一次 */
  function outState() {
    var live = (S.mode === 'running' || S.mode === 'stopping') && !reduce, show = stage.hasAttribute('data-outs'), fly = [];
    OUT.files.forEach(function (f, i) {
      var st = OUT.st[f.k] || (OUT.st[f.k] = {}), frac = 0, n = 0, adds = 0, last = 1e9, air = [], lands = [], y = OUT.TOP + i * OUT.PITCH + OUT.PITCH / 2, x;
      f.drops.forEach(function (d) {
        var age = S.since(d.ev, d.p);
        if (!(age >= 0)) return;      /* 还没到出发的时候 */
        if (!live) age = 1e9;         /* 停下了、做完了、或者系统要求减少动效：不飞，直接算落下了 */
        if (age < OUT.FLY * (1 + OUT.TAIL)) air.push({ k: f.k, from: d.from, u: age / OUT.FLY });
        if (age < OUT.FLY) return;
        age -= OUT.FLY; n++; frac += d.add * C.easeOut(age / OUT.GROW);
        if (d.add > 0) adds++;
        if (age < last) last = age;
        if (age < OUT.GLOW) lands.push({ k: f.k, land: age / OUT.GLOW });
      });
      st.n = n; st.adds = adds; st.born = n > 0; st.frac = Math.min(1, frac); st.last = last; st.air = air.length;
      x = W - OUT.RIGHT - OUT.REST + st.frac * OUT.REST;      /* 光落在哪：这条线里那一截现在的头上（线还没画出来时，就是它的左端） */
      if (show) air.concat(lands).forEach(function (a) { a.x = x; a.y = y; fly.push(a); });
    });
    return (OUT.fly = fly);
  }
  function buildOuts() {
    var el = $('outs');
    el.innerHTML = OUT.files.map(function (f, i) {
      return '<button type="button" class="of" data-k="' + f.k + '" tabindex="-1" style="top:' + (i * OUT.PITCH) + 'px"><i class="of-t"><i class="of-f"></i></i></button>';
    }).join('');
    OUT.el = el;
    el.querySelectorAll('.of').forEach(function (e, i) { OUT.F[OUT.files[i].k] = { el: e, fill: e.querySelector('.of-f'), i: i, d: OUT.files[i], c: {}, tip: ['', ''] }; });
    function over(e) { var b = e.target.closest ? e.target.closest('.of') : null; outHover(b ? b.getAttribute('data-k') : null); }
    el.addEventListener('mouseover', over); el.addEventListener('focusin', over);
    el.addEventListener('mouseleave', function () { outHover(null); }); el.addEventListener('focusout', function () { outHover(null); });
  }
  function outHover(k) {      /* 悬停一条线：它变长、变蓝（样式里做）；左边出一句说明；图上对应的点带一圈光环（和在对话里指到那一步一样） */
    if (OUT.hov === k) return;
    OUT.hov = k; OUT.c.tip = null;
    if (!k) { setHov(null, null, null, null); hideTip(); }
    dirty = true;
  }
  function showTipAt(a, b, xr, ym) {      /* 悬停说明放在某个位置的左边 */
    tipEl.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : '');
    tipEl.setAttribute('data-on', ''); tipEl.removeAttribute('data-warn'); TIP.id = null; TIP.html = null;
    var w = tipEl.offsetWidth || 160, h = tipEl.offsetHeight || 28;
    tipEl.style.transform = 'translate(' + Math.round(Math.max(8, xr - w)) + 'px,' + Math.round(ym - h / 2) + 'px)';
  }
  function updateOuts() {
    var c = OUT.c, run = S.mode === 'running', act = S.active && run ? S.ev : null, wr = !!act && act.type === 'write', prt = S.prog('roundtable'), pt = S.prog('table'), any = false, cur = 0, n = 0, v, F;
    function file(key, on, t2) {
      var F2 = OUT.F[key], s2 = OUT.st[key], fc = F2.c, vis = !!s2.born, f = Math.round(Math.max(s2.frac, vis ? OUT.SEED : 0) * 1000) / 10, hit = vis && s2.last < OUT.GLOW, lab = F2.d.name + '，' + t2;
      on = vis && on;
      if (fc.vis !== vis) { toggleAttr(F2.el, 'data-v', vis); F2.el.tabIndex = vis ? 0 : -1; fc.vis = vis; }
      if (fc.f !== f) { F2.fill.style.width = f + '%'; fc.f = f; }
      if (fc.on !== on) { toggleAttr(F2.el, 'data-on', on); fc.on = on; }      /* 正在生成：淡蓝 */
      if (fc.hit !== hit) { toggleAttr(F2.el, 'data-hit', hit); fc.hit = hit; }      /* 刚有一道光落下：亮一下 */
      if (fc.lab !== lab) { F2.el.setAttribute('aria-label', lab); fc.lab = lab; }
      F2.tip = [F2.d.name, t2];
      if (vis) any = true;
    }
    /* 说明里写的是流程真实做到哪了；线里那一截要等光落下才长，会晚不到一秒 */
    /* 圆桌结论：落下一条裁决，长三分之一 */
    if (hasRoundtable) {
      C.TABLE.claims.forEach(function (cl) { if (prt >= cl.vat - 1e-9) n++; });
      file('rt', !!act && act.id === 'roundtable', prt >= 1 ? '2 条一致，1 条保留分歧' : (run ? '裁决中 · ' : '没讨论完 · ') + n + ' / 3 条');
    }
    /* 报告初稿：开始动笔时画出来；写完一章，长六分之一；最后汇总成文件时再亮一次 */
    C.CHAPTERS.forEach(function (ch) { if (!cur && wr && ML.nodes[ch.id].state === 'feed') cur = ch.n; });
    var progress = '已写完 ' + S.chDone + ' / ' + C.CHAPTERS.length + ' 章';
    v = S.mode === 'done' ? 'Markdown · ' + C.CHAPTERS.length + ' 章' : !!act && act.id === 'report' ? '正在汇总成文件' : wr && cur ? '正在写第 ' + cur + ' 章 · ' + progress
      : S.mode === 'stopped' ? '已停止 · ' + (S.chDone ? '前 ' + S.chDone + ' 章已保存' : '还没有写完的章节') : progress;
    file('rep', wr || (!!act && act.id === 'report'), v);
    /* 对比表 */
    file('tab', !!act && act.id === 'table', pt >= 1 ? '已生成' : !!act && act.id === 'table' ? '生成中' : '没生成完');
    if (c.any !== any) { toggleAttr(OUT.el, 'data-has', any); c.any = any; }
    /* 悬停着某一条：说明跟着状态更新 */
    if (OUT.hov && (F = OUT.F[OUT.hov])) {
      v = OUT.hov === 'rep' && wr ? act.id : F.d.ev;      /* 报告初稿：正在写哪几章，图上哪几章带光环 */
      if (hov.ev !== v || hov.from !== 'side') setHov(v, null, 'side', null);
      v = F.tip.join('|');
      if (c.tip !== v) { showTipAt(F.tip[0], F.tip[1], W - OUT.RIGHT - OUT.LONG - 8, OUT.TOP + F.i * OUT.PITCH + OUT.PITCH / 2); c.tip = v; }
    }
  }

  /* ===== 圆桌对话：点开圆桌以后，卡片又是收着的，所有对话就列在页面右边（卡片开着时，在卡片里那一步的发言记录里看）=====
     说到哪列到哪；点开的是哪个 Agent，它说的话标出来、滚到眼前；点某一行，换成看那个 Agent */
  var TALK = null;
  function buildTalk() {
    var el = $('talk');
    el.innerHTML = '<div class="talk-h"><b>圆桌对话</b><span class="num" id="talkN"></span><button type="button" class="talk-x" id="talkX" title="关闭" aria-label="关闭圆桌对话">' + ico('x', 16) + '</button></div>' +
      '<ol class="talk-list" id="talkList">' + C.TABLE.says.map(function (s) {
        var a = C.AGENT[s.who];
        return '<li class="tk" data-who="' + s.who + '" hidden><img src="' + robotImages[s.who] + '" width="28" height="28" alt=""><div class="tk-b"><p class="tk-h"><b>' + a.name + '</b><span class="tag rt-' + s.role + '">' + s.job + '</span>' + (s.re ? '<span class="tk-re">' + (s.role === 'doubt' ? '针对' : '支持') + '判断 ' + s.re.slice(1) + '</span>' : '') + '</p><p class="tk-t">' + s.text + '</p></div></li>';
      }).join('') + '</ol><p class="talk-e" id="talkE">还没有人发言</p>';
    TALK = { el: el, list: $('talkList'), rows: el.querySelectorAll('.tk'), c: {}, n: -1 };
    $('talkX').addEventListener('click', function () { setSel(null); });
    TALK.list.addEventListener('click', function (e) {
      var li = e.target.closest ? e.target.closest('.tk') : null, who = li && li.getAttribute('data-who');
      if (who && sel && sel.kind === 'rt' && RT.who !== who) openTable(who);
    });
  }
  function updateTalk() {
    var on = stage.hasAttribute('data-talk'), c = TALK.c, n = C.tableAt(S.prog('roundtable')).n, i, r, v, first = null, grew = false;
    if (c.on !== on) { c.on = on; c.who = null; TALK.el.setAttribute('aria-hidden', String(!on)); }
    if (!on) return;
    if (TALK.n !== n) {
      for (i = 0; i < TALK.rows.length; i++) {
        r = TALK.rows[i]; v = i < n;
        if (r.hidden === v) { r.hidden = !v; if (v && TALK.n >= 0 && i >= TALK.n) { r.classList.remove('in'); void r.offsetWidth; r.classList.add('in'); grew = true; } }
      }
      $('talkN').textContent = n ? n + ' 条' : ''; $('talkE').hidden = n > 0;
      TALK.n = n;
    }
    if (c.who !== RT.who) {
      for (i = 0; i < TALK.rows.length; i++) { r = TALK.rows[i]; v = r.getAttribute('data-who') === RT.who; toggleAttr(r, 'data-pick', v); if (v && !r.hidden && !first) first = r; }
      if (first && first.offsetTop >= 0) TALK.list.scrollTop = Math.max(0, first.offsetTop - 6);      /* 它说的第一句滚到眼前 */
      c.who = RT.who;
    } else if (grew && TALK.list.scrollHeight) TALK.list.scrollTop = TALK.list.scrollHeight;      /* 讨论还在进行：新说的一句跟到底 */
  }

  /* ===== 做完以后：图自己把核心结论一条一条讲出来（12-08；取代原来“信号一章一章空转”的循环——做完也在动，而且动的是内容） =====
     下面那句话：标题还是“报告初稿已生成”，旁边多一个“查看报告”；标题下面那一行在“6 章 · 用时 …”和四条核心结论之间轮——
       先歇一下（FIN_W0 秒，让“已生成”这一刻站住）→ 第 1 条 → … → 第 4 条（每条 FIN_D 秒）→ 歇一下（FIN_R 秒：整张图亮着，六章一起往报告传一次）→ 从第 1 条再来。
     讲到哪一条，图上亮出它的来路（Core.SUMMARY 里的 from / calc / claim）：用到的材料 → 出自的章节 → 报告，带上名字；
       结论里的数是测算出来的，那个测算结果也亮；经过圆桌裁决的，圆桌到那一章的路也亮、圆桌下面那行小字换成“判断 n + 裁决”。别的轻轻退后（FIN_DIM，比悬停淡得少）。
       每一条开头，信号照这条路走一遍：材料（和圆桌的裁决、测算的结果）先汇过去——远的先出发、近的后出发，同时到；再从章节传到报告。之后链上只剩那个慢慢走的光点。
     让开：鼠标指着别的点 / 读数 / 右边的某一步时，图让给它，下面那一行照常往下讲（鼠标随手停在图上某个点旁边，结尾不会像卡住了一样），移开以后图上接着亮当前这一条；点开某个点（下钻）时，下面那一行回到“6 章 · 用时 …”，退出以后这一条从头讲。
     鼠标停在这一行或那四小段上、或者在卡片的“核心结论”里指着某一条：停在这一条不往下走（已经亮起来的照常亮着）；点哪一小段就跳到哪一条。
     减少动效：不自动换、没有信号在走，停在第 1 条，点小段可以换。
     时钟是循环动效的那一个（animT）——暂停、已停止时不走。FIN.t 是“已经讲了多久” */
  var lastDust = 1, lastFx = null, lastMarkC = [0, 0, 0], lastRings = [], lastSoft = false, lastSides = {}, sideOff = {}, pendingCard = false;
  var FIN = { on: false, t: 0, last: 0, i: -1, tau: 0, a: 0, y: 1, p: 0, show: -1, rest: -1, hold: false, hold2: false, pick: 0, pick2: -1, plans: {} }, FINEL = null;
  var FIN_W0 = 1.6, FIN_D = 7, FIN_R = 3, FIN_IN = .45, FIN_OUT = .4, FIN_DIM = .5, FIN_SP = 2.8, FIN_MANUAL = true;      /* FIN_MANUAL：不自动轮播，点下方四小段切换（12-10 他定的） */      /* FIN_SP：信号一秒走几格 */
  function finSm(v) { v = C.clamp(v, 0, 1); return v * v * (3 - 2 * v); }
  function buildFin() {
    var rows = '', ticks = '';
    C.SUMMARY.forEach(function (x, i) {
      rows += '<p class="fin-i" data-k="' + i + '"><b class="num">' + (i + 1) + '</b>' + x.t + '</p>';
      ticks += '<button type="button" class="fin-tk" data-k="' + i + '" title="第 ' + (i + 1) + ' 条结论" aria-label="第 ' + (i + 1) + ' 条结论"><i><s></s></i></button>';
    });
    $('fin').innerHTML = rows; $('finNav').innerHTML = ticks;
    $('nowGo').innerHTML = '<span>查看报告</span>' + ico('chevron-right', 14);
    FINEL = { rows: Array.prototype.slice.call($('fin').querySelectorAll('.fin-i')), ticks: Array.prototype.slice.call($('finNav').querySelectorAll('.fin-tk')), fills: Array.prototype.slice.call($('finNav').querySelectorAll('s')) };
    $('finNav').addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('.fin-tk') : null; if (b) finGo(+b.getAttribute('data-k')); });
    [$('fin'), $('finNav')].forEach(function (el) {
      el.addEventListener('mouseenter', function () { FIN.hold = true; });
      el.addEventListener('mouseleave', function () { FIN.hold = false; dirty = true; });
    });
    $('nowGo').addEventListener('click', openReport);
  }
  function finDock() {      /* 宽度按样式里的算：这一块最宽 600，卡片开着时扣掉卡片；字号窄的时候 14、平时 15 */
    var avail, fs, n = 1;
    if (graphSuggestionHeight) return graphSuggestionHeight;
    if (!S || S.mode !== 'done') return 0;
    avail = Math.max(120, Math.min(600, W - padLow - 40)); fs = stage.hasAttribute('data-short') ? 14 : 15;
    C.SUMMARY.forEach(function (x) { var w = 24, k; for (k = 0; k < x.t.length; k++) w += x.t.charCodeAt(k) > 255 ? fs : fs * .56; n = Math.max(n, Math.ceil(w / avail)); });
    return Math.max(0, 32 + n * (fs === 14 ? 22 : 24) + 2 + 22 - 86);
  }
  function finGo(k) { if (!FIN.on || !(k >= 0 && k < C.SUMMARY.length)) return; FIN.pick = k; FIN.t = FIN_W0 + k * FIN_D; dirty = true; }      /* 跳到第 k 条，从头讲 */
  function finPick(k) {      /* 在卡片的“核心结论”里指着第 k 条（-1：没指着）：图上讲这一条，指着的时候不往下走 */
    if (k === FIN.pick2) return;
    FIN.pick2 = k; FIN.hold2 = k >= 0; if (k >= 0 && FIN.i !== k) finGo(k); dirty = true;
  }
  /* “查看报告”：卡片展开（收着的话）、回到对话页签、停在报告卡片上，卡片闪一下。卡片下面紧跟着就是四条核心结论 */
  function openReport() {
    if (!S || S.mode !== 'done') return;
    if (sideEl.hasAttribute('data-fold')) setFold(false);
    setTab('chat'); stick = true; pendingCard = true; dirty = true;
  }
  function finStep(dt) {      /* 每一帧先算好：现在讲到第几条（i，-1 是歇着）、这一条讲了多久（tau）、它的来路亮到几成（a）、下面那一行该显示谁（show：-1 是“6 章 · 用时 …”，-2 是正在换） */
    var n = C.SUMMARY.length, loop = n * FIN_D + FIN_R, adv, away, e, k, tau, left;
    function where() { k = -1; tau = FIN.t; left = FIN_W0 - FIN.t; e = FIN.t - FIN_W0; if (e >= 0) { e %= loop; k = Math.floor(e / FIN_D); if (k >= n) { tau = e - n * FIN_D; left = FIN_R - tau; k = -1; } else { tau = e - k * FIN_D; left = FIN_D - tau; } } }
    if (!S || S.mode !== 'done' || quality) { if (FIN.on) { FIN.on = false; FIN.i = -1; FIN.a = 0; FIN.p = 0; FIN.show = -1; FIN.rest = -1; FIN.hold = FIN.hold2 = false; FIN.pick2 = -1; } return; }
    if (!FIN.on) { FIN.on = true; FIN.t = 0; FIN.last = animT; FIN.y = 1; FIN.pick = 0; FIN.plans = {}; }
    adv = Math.max(0, animT - FIN.last); FIN.last = animT;
    away = !!sel || !!hov.ev || (!!HV.id && HV.a > 0);      /* 鼠标扫过去不算：停住了、溯源亮起来了才让 */
    e = away ? 0 : 1;
    if (jump || reduce) FIN.y = e; else { FIN.y += (e - FIN.y) * (1 - Math.exp(-dt * (away ? 16 : 5))); if (Math.abs(e - FIN.y) < .004) FIN.y = e; }
    if (FIN.y !== e) dirty = true;
    if (reduce) { FIN.i = sel ? -1 : FIN.pick; FIN.tau = FIN_D / 2; FIN.p = sel ? 0 : 1; FIN.a = sel ? 0 : FIN.y; FIN.show = FIN.i; FIN.rest = -1; return; }
    where();
    if (sel) { if (k >= 0) FIN.t = FIN_W0 + k * FIN_D; FIN.i = -1; FIN.tau = 0; FIN.p = 0; FIN.a = 0; FIN.show = -1; FIN.rest = -1; return; }
    if ((FIN.hold || FIN.hold2 || FIN_MANUAL) && k >= 0) adv = Math.min(adv, Math.max(0, left - 1));      /* 停在这一条：走到离换下一条还有一秒的地方就不走了 */
    FIN.t += adv; where();      /* 图让给别的点的时候，表照常走（见上面“让开”） */
    FIN.i = k; FIN.tau = tau; FIN.p = k < 0 ? 0 : C.clamp(tau / FIN_D, 0, 1);
    FIN.a = k < 0 ? 0 : (playing ? finSm(tau / FIN_IN) * finSm(left / FIN_OUT) : 1) * FIN.y;      /* 暂停着（键盘步进到最后）点了某一小段：表不走，这一条直接亮着 */
    FIN.show = left < .2 ? -2 : k;
    FIN.rest = k < 0 && FIN.t >= FIN_W0 ? tau : -1;
  }
  /* 第 k 条结论的来路。marks：要亮的几条路；keep：这些路上的点（别的轻轻退后）；fix：出自的章节（名字一定带上）；ends：用到的材料（名字放得下就带上） */
  function finTrace(k, node) {
    var X = C.SUMMARY[k], mk = [], keep = { core: 1, rep: 1 }, fix = [], ends = [], ch, calc = null, claim = null;
    function ok(a) { return !!node[a] && node[a].g > .3; }
    function path(a, b, o) { var n = viz.chain(a, b), q = { n: n }, j; for (j = 0; j < n.length; j++) keep[n[j]] = 1; if (o) for (j in o) q[j] = o[j]; mk.push(q); }
    for (var source in X.from) {
      ch = chapterBySource[source];
      if (!ch || !ok(ch)) continue;
      X.from[source].forEach(function (sid) { if (!ok(sid)) return; path(sid, ch); ends.push(sid); keep['D:' + TIPD[sid]] = 1; });
      path(ch, 'rep'); fix.push(ch);
      ISSUES.forEach(function (w2) { if (w2.ch === ch) keep[w2.id] = 1; });      /* 这一章有待核查的，记号留着——这条结论用的时候要知道 */
    }
    if (X.calc && ok(X.calc)) { path('core', X.calc, { nodot: true }); calc = X.calc; }
    if (X.claim && ok('rt') && chapterBySource[X.to] && ok(chapterBySource[X.to])) {
      path('rt', chapterBySource[X.to]); keep['D:rt'] = 1; RT.seats.forEach(function (s) { if (ok(s.id)) keep[s.id] = 1; });
      C.TABLE.claims.forEach(function (c2, i) { if (c2.id === X.claim) claim = { no: i + 1, vname: c2.vname }; });
    }
    return { marks: mk, keep: keep, fix: fix, ends: ends, calc: calc, claim: claim };
  }
  function finPlan(k) {      /* 这一条开头信号怎么走：先汇（ins，同时到），再从章节传到报告（outs） */
    var X = C.SUMMARY[k], P = FIN.plans[k], ch;
    if (P) return P;
    P = FIN.plans[k] = { ins: [], outs: [], tA: 0 };
    function add(list, a, b) { list.push({ n: viz.chain(a, b), d: Math.max(.3, viz.len(a, b) / FIN_SP) }); }
    for (var source in X.from) {
      ch = chapterBySource[source];
      if (!ch) continue;
      X.from[source].forEach(function (sid) { add(P.ins, sid, ch); });
      add(P.outs, ch, 'rep');
    }
    if (hasRoundtable && X.claim && chapterBySource[X.to]) add(P.ins, 'rt', chapterBySource[X.to]);
    if (X.calc) add(P.ins, 'core', X.calc);
    P.ins.forEach(function (x) { if (x.d > P.tA) P.tA = x.d; });
    return P;
  }
  function finFlows(flows) {
    var P, tau;
    if (!FIN.on || reduce || sel || FIN.y < .5) return;
    if (FIN.i >= 0) {
      P = finPlan(FIN.i); tau = FIN.tau - .5; if (tau < 0) return;
      if (tau < P.tA) P.ins.forEach(function (x) { var st = P.tA - x.d; if (tau >= st) flows.push({ n: x.n, u: (tau - st) / x.d }); });
      else P.outs.forEach(function (x) { var u = (tau - P.tA) / x.d; if (u < 1) flows.push({ n: x.n, u: u }); });
    } else if (FIN.rest >= .4) {      /* 两轮之间歇的那一下：六章一起往报告传一次 */
      C.CHAPTERS.forEach(function (c) { var u = (FIN.rest - .4) / Math.max(.3, viz.len(c.id, 'rep') / FIN_SP); if (u < 1) flows.push({ n: viz.chain(c.id, 'rep'), u: u }); });
    }
  }

  /* ===== 每一帧：把工作流的状态换成“长出了什么、信号在往哪传” ===== */
  var hudC = {};
  function pop(a) { a = C.clamp(a, 0, 1); return 1 + 2.70158 * Math.pow(a - 1, 3) + 1.70158 * Math.pow(a - 1, 2); }      /* 冒出来时略微过头再回来 */
  function buildScene(dt) {
    var mode = S.mode, ev = S.ev, p = S.p, act = S.active, ps = S.prog('search'), pr = S.prog('read'), p2 = S.prog('search2'), pp = S.prog('plan'), pol = S.prog('outline'), pt = S.prog('tool'), pc = S.prog('calc'), prep = S.prog('report');
    var prc = S.prog('recog'), pa = S.prog('ask'), pcf = S.prog('confirm'), prt = S.prog('roundtable'), RA = C.tableAt(prt), rtOn = act && ev.id === 'roundtable', drill = !!(sel && sel.kind === 'rt'), rtLab = false;
    var node = {}, lg = {}, flows = [], fresh = {}, hl = {}, mark = {}, marks = [], wear = {}, work = [], nNew = C.clamp(C.EV.search.found(ps) - 3, 0, 20), i, j, id, q, st, age, m, src, lab, pz, v;
    var total = C.CHAPTERS.length;
    function flow(a, b) { flows.push({ n: viz.chain(a, b) }); }
    var motes = [], scans = [], sweep = null, think = 0, lp, cid;      /* 四种动法各自要的东西：阅读的数据点、核验的回扫、检索的弧朝哪、思考时核收拢了多少 */

    /* 中间的几个小点和两根主线：主线跟着资料、章节一节一节往外长 */
    viz.arms.S.forEach(function (id, i) { v = i < 2 ? C.clamp((prc - .01 - i * .03) / .07, 0, 1) : C.clamp((S.since('search', (viz.first[id] - 3 + 3.5) / 23 * .8) + .9) / .5, 0, 1); node[id] = { g: v, lg: v }; });      /* 接点有几个由画布按规则定：臂长到哪，接到哪 */
    viz.arms.C.forEach(function (id, i) { v = C.clamp((S.since('outline', Math.max(0, i - .6) / total * .6) + .1) / .45, 0, 1); node[id] = { g: v, lg: v }; });      /* 章节臂在大纲那一步长出来 */
    /* 资料：用户在首页带上的三份，到这一页时最先长出来；检索时顺着这条臂一路往外，找到一份长出一个点 */
    ['s1', 's2', 's3'].forEach(function (id, j) { v = C.clamp((prc - (.02 + j * .03)) / .07, 0, 1); node[id] = { g: pop(v), lg: v, st: 2 }; });
    /* 提交之前：用户的研究需求是一个点；识别出来的四项研究需求贴着中间长出来，还缺的那一项是个虚线圈，补上以后变实 */
    node['in'] = { g: pop(prc / .07), lg: C.clamp(prc / .07, 0, 1), on: S.pre && ev.id === 'recog' && prc < 1 / 3 };
    C.REQS.forEach(function (r, j) { v = C.clamp((prc - (.36 + j * .07)) / .08, 0, 1); node[r.id] = { g: pop(v), lg: v, st: pcf >= .8 ? 3 : r.ask ? (pa >= C.ASK.at ? 3 : 2) : 1, on: S.pre && !!r.ask && pa < C.ASK.at && prc >= .66 }; });
    for (i = 0; i < nNew; i++) {
      id = FOUND_ORDER[i]; age = S.since('search', (i + 3.5) / 23 * .8);
      node[id] = { g: pop(age / .35), lg: C.clamp((age + .3) / .45, 0, 1), st: 1 };
      if (act && ev.id === 'search' && age < 1.1) fresh[id] = 1;
    }
    C.SOURCES.forEach(function (s, j) {
      var q = node[s.id]; if (!q) return;
      if (q.st === 1 && ps >= .82 + j * .012) { q.st = 2; if (act && ev.id === 'search' && S.since('search', .82 + j * .012) < .9) fresh[s.id] = 1; }
      if (pr >= 1 || pr * 12 >= j + 1 - 1e-9) q.st = 3;
    });
    if (p2 > .05) node.f1 = { g: pop((p2 - .3) / .2), lg: C.clamp((p2 - .05) / .3, 0, 1), st: p2 >= .6 ? 5 : 6, on: p2 < .6 };

    /* 章节：制定计划时一章一章长出来；写到哪一节，哪一节长出来 */
    C.CHAPTERS.forEach(function (c, i) {
      var q = S.chProg[i], age = S.since('outline', (i + .2) / total * .6), on = ML.nodes[c.id].state === 'feed', m = c.sections.length, j, v;
      if (on) work.push(i);
      /* ring：外面那圈进度弧还剩多少。写的时候是 1；写完以后 1.4 秒里淡掉（12-07 他定的：“让它写完后淡掉”），做完的章节只剩它自己那个点和序号 */
      node[c.id] = { g: pop((age - .35) / .35), lg: C.clamp(age / .5, 0, 1), st: on ? 2 : q >= 1 ? 3 : q > 0 && mode === 'stopped' ? 4 : 1, prog: q, ring: q >= 1 ? 1 - C.clamp(S.chSince[i] / 1.4, 0, 1) : 1, glint: q >= 1 ? 1 - C.clamp(S.chSince[i] / .9, 0, 1) : 0, warn: S.chWarn[i] };
      lastRings[i] = +node[c.id].ring.toFixed(3);
      for (j = 0; j < m; j++) { v = C.clamp(q * m - j, 0, 1); node[c.id + '.' + j] = { g: v, lg: v, st: v > 0 && v < 1 && on ? 2 : 3 }; }
    });
    node.rep = { g: pop((prep - .35) / .2), lg: C.clamp(prep / .4, 0, 1), st: 1 };
    if (linked) {
      var reviewed = quality && window.QualityCycle.delivered(quality), shownVersion = quality ? quality.version : '';
      if (finale) {      /* 光从中间出发，沿着章节臂走到报告；经过哪一章，哪一章闪一下；走到了，初稿才变成成稿，再飞到右边的报告卡片 */
        age = wall - finale.t;
        if (age < FINALE.arrive) {
          v = C.clamp(age / FINALE.arrive, 0, 1);
          reviewed = false; shownVersion = finale.version;
          flows.push({ n: viz.chain('core', 'rep'), u: v * v * (3 - 2 * v) });
        }
        C.CHAPTERS.forEach(function (c, i2) { var a2 = age - FINALE.arrive * (.2 + .66 * (i2 + .5) / total); if (a2 > 0 && a2 < .9) { node[c.id].glint = 1 - a2 / .9; if (a2 < .3) fresh[c.id] = 1; } });
        if (age >= FINALE.arrive && age < FINALE.arrive + .9) { node.rep.glint = 1 - (age - FINALE.arrive) / .9; if (age < FINALE.arrive + .3) fresh.rep = 1; }
        if (age >= FINALE.arrive + .08 && !finale.sent) {
          finale.sent = true;
          VizMotion.fly({ from: function () { return [viz.pos.rep.x, viz.pos.rep.y]; }, to: cardSpot, dur: 420, bend: 90, land: settleFinale });
        }
        if (finale.settled && age > FINALE.arrive + 1) finale = null; else dirty = true;
      }
      const reviewing = quality?.phase === 'reviewing' || quality?.phase === 'rewriting';
      const round = reviewing ? quality.task + ':' + quality.round : null;
      if (round !== reviewNodeRound) {
        reviewNodeRound = round;
        reviewNodeStart = wall;
        if (!reviewing) {
          if (TIP.id === 'rv') hideTip();
          if (hov.node === 'rv') setHov(null,null,null,null);
          if (MAG === 'rv') { MAG=null; stage.removeAttribute('data-near'); }
          if (document.activeElement === ND.rv.el) ND.rv.el.blur();
        }
      }
      const growth = reviewing ? (reduce ? 1 : C.clamp((wall-reviewNodeStart)/.45,0,1)) : 0;
      if (reviewing && growth<1) dirty=true;
      node.rv = {g:pop(growth), lg:growth, st:2, on:reviewing};
      if (ND.rv.el.hidden === reviewing) ND.rv.el.hidden = !reviewing;
      node.rep.st = reviewed ? 3 : 1;
      if (quality) {
        qualityChapters.forEach(id => { if(node[id]) node[id].flag=1; });
        const age=wall-qualityStepAt;
        if (!reduce && reviewing) {
          const fromDraft=quality.checked===0 && age<.5;
          flows.push({n:viz.chain(fromDraft?'rep':'rv',fromDraft?'rv':'rep'),u:C.clamp(age/1.2,0,1)});
        }
        if (!reduce && reviewing && qualityChapters.length && age<1.2) {
          flows.push({n:viz.chain('rep',qualityChapters[0]),warn:true,u:C.clamp((age-.25)/.9,0,1)});
        }
        if (reviewing && (qualityExpanded || hov.node==='rv')) {
          marks.push({n:viz.chain('rep','rv'),nodot:true});hl.rv=hl.rep=1;
          qualityChapters.forEach(id => {marks.push({n:viz.chain('rep',id),c:1,dash:true,nodot:true});hl[id]=1;});
        }
      }
    }
    /* 外部系统、测算结果 */
    node.x = { g: pop((pt - .25) / .12), lg: C.clamp(pt / .3, 0, 1), on: act && ev.id === 'tool' };
    for (j = 0; j < 3; j++) node['x.' + j] = { g: C.clamp((pt - (.3 + j * .2)) / .12, 0, 1), lg: C.clamp((pt - (.3 + j * .2)) / .12, 0, 1) };
    node.r1 = { g: pop((pc - .55) / .15), lg: C.clamp((pc - .2) / .4, 0, 1) };
    if (hasRoundtable) {
      /* 圆桌讨论（多 Agent）：从核上伸出去一支，主持先到，四个 Agent 一个个入座；谁在发言谁亮，裁决时是主持亮 */
      node.rt = { g: pop((prt - .035) / .025), lg: C.clamp(prt / .045, 0, 1), on: rtOn && (RA.round === 0 || RA.back || (!!RA.cur && RA.cur.who === 'host')) };
      RT.seats.forEach(function (s, j) {      /* 先伸过去一条线，线到了，点才冒出来 */
        v = prt - (.05 + j * .008);
        node[s.id] = { g: pop((v - .01) / .025), lg: C.clamp(v / .02, 0, 1), on: rtOn && !!RA.cur && RA.cur.who === s.agent.id };
      });
      RT.says.forEach(function (y, k2) {      /* 说过的话：下钻了才长出来，退出时收回去；判断带着裁决的结果（1 讨论中 2 成立 3 修正后成立 4 保留分歧），va 是裁决落下来了多少 */
        var cl = y.claim, said = prt >= y.at - 1e-9, g2 = 0, live = playing && rtOn && !jump && !reduce;
        if (said && RT.fx.on && !RT.tight) g2 = reduce || jump ? 1 : Math.min(C.clamp((wall - RT.fx.t - k2 * .05) / .3, 0, 1), live ? C.clamp(S.since('roundtable', y.at) / .3, .02, 1) : 1);
        else if (said && !RT.fx.on && !reduce && !jump) g2 = 1 - C.clamp((wall - RT.fx.t) / .18, 0, 1);
        if (g2 > 0 && g2 < 1) dirty = true;
        node[y.id] = { g: RT.fx.on ? pop(g2) : g2, lg: g2, st: !cl || prt < cl.vat - 1e-9 ? 1 : cl.verdict === 'ok' ? 2 : cl.verdict === 'fix' ? 3 : 4,
          va: !cl || prt < cl.vat - 1e-9 ? 0 : live ? C.clamp(S.since('roundtable', cl.vat) / .4, 0, 1) : 1 };
      });
    }

    /* 核验留下的痕迹：扫到有问题的地方，那一章旁边长出一个橙色的记号，之后一直留在图上 */
    ISSUES.forEach(function (x) { age = S.since('verify', (+x.ch.slice(1) - 1 + .8) / total); node[x.id] = { g: pop(age / .3), lg: C.clamp(age / .25, 0, 1) }; });

    /* 这一步，信号往哪传 */
    if (act && S.pre) {
      if (ev.id === 'recog') {
        if (p < 1 / 3) { if (p >= .12) { flow('in', 'core'); flow('s1', 'core'); flow('s2', 'core'); flow('s3', 'core'); } }
        else if (p < 2 / 3) flow('core', 'q' + Math.min(4, Math.floor((p - 1 / 3) * 12) + 1));
        else flow('core', 'q4');
      }
      else if (ev.id === 'ask') { if (p < C.ASK.at) flow('core', 'q4'); else flow('in', 'q4'); }
      else if (ev.id === 'confirm') { if (p < .8) C.REQS.forEach(function (r) { flow(r.id, 'core'); }); }
      else if (ev.id === 'outline') C.CHAPTERS.forEach(function (c, i2) { var a2 = S.since('outline', (i2 + .2) / total * .6); if (a2 > 0 && a2 < .55) flow('core', c.id); });      /* 大纲：信号跟着长出来的那一章走 */
    } else if (act) {
      if (ev.synthetic) { if (p >= .5) C.CHAPTERS.forEach(function (c, i) { if (S.chProg[i] < 1) flow('core', c.id); }); }
      else if (ev.id === 'understand') { flow('s1', 'core'); flow('s3', 'core'); flow('s2', 'core'); }
      else if (ev.id === 'plan') {
        if (p < .85) { m = C.activeChapter(p, .85); flow('core', 'c' + m); }
        else C.CHAPTERS.forEach(function (c) { flow('core', c.id); });
      }
      else if (ev.id === 'search') { if (ps < .8 && nNew > 0) flow('core', FOUND_ORDER[nNew - 1]); }
      else if (ev.id === 'tool') { if (p < .55) flow('core', 'x'); else flow('x', 'core'); }
      else if (ev.id === 'read') { id = C.SOURCES[Math.min(11, Math.floor(p * 12))].id; node[id].st = 4; node[id].on = true; flows.push({ n: viz.chain(id, 'core'), quiet: true }); }      /* 这条路亮着；跑在上面的是数据点（见下面的 motes） */
      else if (ev.id === 'calc') { if (p < .55) { flow('s5', 'core'); flow('s2', 'core'); } else flow('core', 'r1'); }
      else if (ev.id === 'insight') { if (comparisonChapter && p > .6) flow('core', comparisonChapter); }
      else if (ev.id === 'roundtable') {      /* 一句话一道光：从发言的 Agent 出来，对着谁说就经过主持传到谁那里，对全桌说就传到中间，说完正好传到；
                                                 质疑是橙色的；裁决从主持传给每一个人；最后结论顺着来的那一支交回核。召集的时候只是长出来，不另外传 */
        if (RA.back) flows.push({ n: viz.chain('rt', 'core'), u: RA.u });
        else if (RA.cur && RA.cur.who === 'host') RT.seats.forEach(function (s) { flows.push({ n: viz.chain('rt', s.id), u: RA.u }); });
        else if (RA.cur) flows.push({ n: viz.chain('rt.' + RA.cur.who, RA.cur.to ? 'rt.' + RA.cur.to : 'rt'), u: RA.u, warn: RA.cur.role === 'doubt' });
      }
      else if (ev.id === 'table' && comparisonChapter) { flow('s8', comparisonChapter); flow('s9', comparisonChapter); }
      else if (ev.type === 'write') work.forEach(function (i) { CITE['c' + (i + 1)].forEach(function (id) { flow(id, 'c' + (i + 1)); }); if (prt >= 1) flow('rt', 'c' + (i + 1)); });      /* 圆桌的结论也传到正在写的这一章 */
      else if (ev.id === 'search2') { if (p < .6) flow('core', 'f1'); }
      else if (ev.id === 'verify') {      /* 核验的动法：从正在核的这一章出发，沿着它每一条引用的路逆着扫回材料；扫到有问题的那一份，那条路闪一下橙色、那份材料也跟着变一下橙 */
        i = Math.min(total - 1, Math.floor(p * total)); lp = p * total - i; cid = C.CHAPTERS[i].id;
        CITE[cid].forEach(function (sid) {
          var bad = !!ISSUE[cid] && ISSUE[cid].src.indexOf(sid) >= 0;
          scans.push({ n: viz.chain(cid, sid), u: lp / .8, warn: bad, hit: (lp - .8) / .2 });
          if (lp >= .8 && node[sid]) { if (bad) node[sid].flag = 1 - (lp - .8) / .2; else fresh[sid] = 1; }
        });
      }
      else if (ev.id === 'report') {      /* 收尾：先材料汇入章节，再六章汇入报告，整条链走一遍 */
        if (p < .45) C.CHAPTERS.forEach(function (c) { CITE[c.id].forEach(function (sid) { flow(sid, c.id); }); });
        else C.CHAPTERS.forEach(function (c) { flow(c.id, 'rep'); });
      }
    } else if (mode === 'done' && !quality) finFlows(flows);      /* 做完以后：讲到哪条结论，信号照它的来路走一遍（正看着某条溯源链时让开） */
    /* 检索的动法：弧朝着最新找到的那份资料扫出去（画布的 sweeps） */
    if (act && !S.pre && ev.id === 'search' && ps < .8) sweep = { to: FOUND_ORDER[Math.max(0, nNew - 1)] };
    else if (act && ev.id === 'search2' && p < .6) sweep = { to: 'f1' };
    /* 思考的动法：核慢慢收拢，每 2.4 秒放开一次——放开的那一刻，正好是从核荡出去一圈的时候 */
    if (act && !S.pre && ev.type === 'think' && mode === 'running') { v = C.clamp((S.stepT % 2.4 - .9) / 1.4, 0, 1); think = v * v * (3 - 2 * v); }
    /* 阅读的动法：读到哪份材料，就有三个数据点从它那里流回核（一份材料提三条数据）。每一粒走 0.8 秒，所以读下一份的时候，上一份的还在路上 */
    if (!S.pre && pr > 0 && (mode === 'running' || mode === 'stopping') && !reduce) for (i = 0; i < 12; i++) {
      age = S.since('read', i / 12); if (age < 0) break; if (age > 1.1) continue;
      for (j = 0; j < 3; j++) { v = (age - j * .1) / .8; if (v > 0 && v < 1) motes.push({ n: viz.chain(C.SOURCES[i].id, 'core'), u: v }); }
    }

    /* 鼠标指着右边某一行时，对应的点加一个框 */
    if (hov.node) hl[hov.node] = 1;
    if (hov.ev) {
      if (C.EV[hov.ev]) { (C.EV[hov.ev].outs || []).forEach(function (o) { hl[o[0]] = 1; }); if (hov.ev === 'tool') hl.x = 1; if (hov.ev === 'calc') hl.r1 = 1; if (hov.ev === 'search2') hl.f1 = 1; if (hov.ev === 'report') hl.rep = 1; if (hov.ev === 'roundtable') hl.rt = 1; }
      else C.CHAPTERS.forEach(function (c, i) { if (S.chProg[i] < 1) hl[c.id] = 1; });
    }

    /* 材料到报告走过的路：按时间轴算每段纤维被用过多少次（纯时间函数，可以回拖） */
    function worn(a, b, w) {
      if (!(w > 0)) return;
      var n2 = viz.chain(a, b), j2, k2;
      for (j2 = 0; j2 + 1 < n2.length; j2++) { k2 = n2[j2] + '>' + n2[j2 + 1]; wear[k2] = (wear[k2] || 0) + Math.min(1, w); }
    }
    var pu = S.prog('understand');
    ['s1', 's2', 's3'].forEach(function (sid, j2) { worn(sid, 'core', pu * 3 - j2); });
    for (i = 0; i < 12; i++) worn(C.SOURCES[i].id, 'core', pr * 12 - i);
    worn('s5', 'core', pc / .55); worn('s2', 'core', pc / .55); worn('core', 'r1', (pc - .55) / .45);
    if (comparisonChapter) {
      worn('core', comparisonChapter, (S.prog('insight') - .6) / .4);
      ['s8', 's9'].forEach(function (sid) { worn(sid, comparisonChapter, S.prog('table')); });
    }
    worn('core', 'rt', prt / .1); worn('rt', 'core', (prt - C.TABLE.back) / (1 - C.TABLE.back));
    C.CHAPTERS.forEach(function (c, i2) {
      CITE[c.id].forEach(function (sid) { worn(sid, c.id, S.chProg[i2]); });
      if (prt >= 1) worn('rt', c.id, S.chProg[i2]);
      worn(c.id, 'core', S.prog('verify') * 6 - i2);
      worn(c.id, 'rep', prep);
    });

    /* 材料被引用得越多越亮：按写到哪了算 */
    C.SOURCES.forEach(function (s) { if (node[s.id]) node[s.id].cite = citesOf(s.id); });

    /* 下钻：选中的点居中，四周长出更细一级的节点；原来的小点先收起来，免得两圈叠着 */
    if (sel && DETOF[sel.id]) {
      m = /^c\d+$/.test(sel.id) ? C.CHAPTERS[+sel.id.slice(1) - 1].sections.length : 0;
      for (j = 0; j < m; j++) if (node[sel.id + '.' + j]) node[sel.id + '.' + j].g = 0;
      if (sel.id === 'x') for (j = 0; j < 3; j++) if (node['x.' + j]) node['x.' + j].g = 0;
      DETOF[sel.id].forEach(function (did, k2) {
        var dn = DETN[did], w2 = dn.kind === 'warn', i2, on2 = true, g2;
        if (w2) { i2 = +sel.id.slice(1) - 1; on2 = !!S.chWarn[i2]; }
        g2 = !on2 ? 0 : reduce || jump ? 1 : C.clamp((wall - selT - k2 * .05) / .3, 0, 1);
        if (on2 && g2 < 1) dirty = true;      /* 还没长完：下一帧接着画（暂停、停止时别的动效是静止的） */
        node[did] = { g: pop(g2), lg: g2, warn: w2, st: 1 };
      });
    }

    /* 溯源：选中的材料 / 章节 / 报告，整条链和两端一起亮 */
    function markPath(a, b) { mark[a] = hl[a] = 1; mark[b] = hl[b] = 1; marks.push({ n: viz.chain(a, b) }); }
    if (sel) {
      if (sel.kind === 'src' && node[sel.id] && node[sel.id].g > .01) {
        mark[sel.id] = hl[sel.id] = 1;
        C.CHAPTERS.forEach(function (c) { if (CITE[c.id].indexOf(sel.id) >= 0 && node[c.id] && node[c.id].g > .3) markPath(sel.id, c.id); });
      } else if (sel.kind === 'ch' && node[sel.id] && node[sel.id].g > .3) {
        mark[sel.id] = hl[sel.id] = 1;
        CITE[sel.id].forEach(function (sid) { if (node[sid] && node[sid].g > .01) markPath(sid, sel.id); });
      } else if (sel.kind === 'x') {
        mark.x = hl.x = 1;
      } else if (sel.kind === 'rt') {
        mark.rt = 1; hl[!RT.who || RT.who === 'host' ? 'rt' : 'rt.' + RT.who] = 1;      /* 点开的是谁，谁带一圈光环 */
      } else if (sel.kind === 'rep' && node.rep.g > .01) {
        mark.rep = hl.rep = 1;
        C.CHAPTERS.forEach(function (c) {
          if (!(node[c.id] && node[c.id].g > .3)) return;
          markPath(c.id, 'rep');
          CITE[c.id].forEach(function (sid) { if (node[sid] && node[sid].g > .01) marks.push({ n: viz.chain(sid, c.id) }); });      /* 看整个报告时，来源只亮路径，不把 12 个名字都堆出来 */
        });
      }
    }

    /* 待核查：指着那个记号、或者点开了那一章——有问题的那条引用（从这一章到那份材料）亮成橙色虚线，那份材料自己变成橙的、带上名字 */
    ISSUES.forEach(function (x) {
      if (!(node[x.id].g > .5) || !(hov.node === x.id || (sel && sel.kind === 'ch' && sel.id === x.ch))) return;
      x.src.forEach(function (sid) { if (!node[sid]) return; marks.push({ n: viz.chain(x.ch, sid), c: 1, dash: true, nodot: true }); node[sid].flag = 1; mark[sid] = 1; });
    });
    /* 圆桌里“谁针对谁”：点开圆桌以后，每一条佐证 / 补充 / 质疑，顺着桌上的线连到它说的那条判断上。
       从说话的人到主 Agent 这一段是这句话自己的颜色（支持 = 蓝；质疑 = 橙，裁决了结以后变灰，保留分歧的一直是橙），
       从主 Agent 到那条判断是蓝的（立论方）；一个同色的光点慢慢顺着走，提示方向。指着某一句或某条判断时，只留和它有关的 */
    if (drill && RT.tight) RT.seats.forEach(function (s) {      /* 内容区窄、图上只摆得下五个 Agent 的时候：关系画到 Agent 这一层——谁支持、谁质疑立论的那一方 */
      var open = false, any = false, c2;
      if (s.agent.id === 'ind' || !(node[s.id].g > .5)) return;
      s.says.forEach(function (y) { var cl = y.re && RT.SAY[y.re]; if (!cl || prt < y.at - 1e-9) return; any = true; if (y.role === 'doubt' && !(node[cl.id].st === 2 || node[cl.id].st === 3)) open = true; });
      if (!any || (/^rt\./.test(hov.node || '') && hov.node !== s.id && hov.node !== 'rt.ind')) return;
      c2 = s.role !== 'doubt' ? 0 : open ? 1 : 2;
      marks.push({ n: [s.id, 'rt'], c: c2, nodot: true }, { n: ['rt', 'rt.ind'], c: 0, nodot: true }, { n: [s.id, 'rt', 'rt.ind'], c: c2, noline: true });
    });
    if (drill && !RT.tight) [0, 1].forEach(function (pass) {
      RT.says.forEach(function (y) {
        var cl = y.re && RT.SAY[y.re], c2;
        if (!cl || (pass === 0) !== (y.role !== 'doubt') || !(node[y.id].g > .5) || !(node[cl.id].g > .5)) return;
        if (RT.SAY[hov.node] && hov.node !== y.id && hov.node !== cl.id) return;
        c2 = y.role !== 'doubt' ? 0 : node[cl.id].st === 2 || node[cl.id].st === 3 ? 2 : 1;
        marks.push({ n: [y.id, 'rt.' + y.who, 'rt'], c: c2, nodot: true }, { n: ['rt', 'rt.ind', cl.id], c: 0, nodot: true }, { n: [y.id, 'rt.' + y.who, 'rt', 'rt.ind', cl.id], c: c2, noline: true });
      });
    });
    /* 悬停即溯源：鼠标指着（或靠近）一个点，它的来龙去脉亮出来，无关的点、线、名字退后；移开就恢复。
       画法和点开（下钻）是同一种，只是不拉近。已经点开了某个点时不叠这一层——点开的那一层自己会让无关的退后。
       HV：现在亮着的是谁、亮到几成：停 60 毫秒才亮（鼠标扫过去不会一路闪），移开淡掉，淡得差不多了才换下一个 */
    var hid = sel ? null : STAT ? 'stat:' + STAT : hov.node && hov.node !== 'core' && node[hov.node] && node[hov.node].g > .3 ? hov.node : null, keep = null, hmark = {}, hends = [], dimOn = false, tr = null;
    if (HV.id !== hid && (!HV.id || HV.a <= .12)) { HV.id = hid; HV.t = wall; HV.a = 0; if (!hid) HV.keep = null; }
    if (reduce || jump) HV.a = HV.id && HV.id === hid ? 1 : 0;
    else if (HV.id && HV.id === hid) { if (wall - HV.t > .06) HV.a = Math.min(1, HV.a + dt / .16); }
    else HV.a = Math.max(0, HV.a - dt / .14);
    if (HV.id !== hid || (HV.id && HV.a < 1)) dirty = true;
    if (HV.id && HV.a > 0) tr = /^stat:/.test(HV.id) || (node[HV.id] && node[HV.id].g > .3) ? hoverTrace(HV.id, node) : null;
    if (HV.id && HV.a > 0 && !tr) HV.keep = null;
    else if (HV.id && !tr && HV.keep) { HV.keep[HV.id] = 1; keep = HV.keep; dimOn = true; }      /* 正从一个点换到旁边另一个点的那几十毫秒：先照上一个的留着（加上新指着的这个），免得整张图亮一下又暗下去 */
    if (tr) {
      tr.marks.forEach(function (m2) { m2.a = HV.a; marks.push(m2); });
      if (HV.a > .4) for (id in tr.ends) if (node[id] && node[id].g > .3) { hl[id] = 1; hends.push(id); }      /* 另一头的点亮起来；带不带名字，等下面排名字的时候看放不放得下 */
      keep = HV.keep = tr.keep; dimOn = true;
      if (HV.id === 'stat:warn') ISSUES.forEach(function (x) { if (node[x.id].g > .5) x.src.forEach(function (sid) { if (node[sid]) node[sid].flag = Math.max(node[sid].flag || 0, HV.a); }); });      /* 指着“待核查”：有问题的那几份材料变橙 */
    }
    /* 做完以后讲结论：这一条的来路亮着、带名字，别的轻轻退后。鼠标指着别的东西时，这几条路跟着 FIN.a 淡掉、让给它（见 finStep） */
    var soft = false, hfix = [], ft = null, rtCap = '圆桌讨论 · 5 个 Agent';
    if (FIN.on && FIN.i >= 0 && !sel && !hov.ev) {      /* 不看亮到几成：一条讲完换下一条的那一瞬间（亮度过零），“退后”不断开，直接换成下一条的 */
      ft = finTrace(FIN.i, node);
      ft.marks.forEach(function (m2) { m2.a = FIN.a; marks.push(m2); });
      if (!dimOn) {
        if (FIN.a > .4) {
          ft.fix.forEach(function (id2) { hl[id2] = 1; hfix.push(id2); });
          ft.ends.forEach(function (id2) { hl[id2] = 1; hends.push(id2); });
          if (ft.calc) hl[ft.calc] = mark[ft.calc] = 1;
          if (ft.claim) { hl.rt = 1; rtCap = '圆桌讨论 · 判断 ' + ft.claim.no + ' ' + ft.claim.vname; }
        }
        keep = ft.keep; dimOn = soft = true;
      }
    }
    if (sel) {      /* 点开了：留下选中的、它的链、它四周更细一级的点 */
      keep = { core: 1 }; keep[sel.id] = 1;
      for (id in mark) keep[id] = 1;
      marks.forEach(function (m2) { m2.n.forEach(function (x) { keep[x] = 1; }); });
      (DETOF[sel.id] || []).forEach(function (x) { keep[x] = 1; });
      ISSUES.forEach(function (x) { if (x.ch === sel.id) keep[x.id] = 1; });
      if (sel.kind === 'rt') for (id in node) if (isRt(id)) keep[id] = 1;
      dimOn = true;
    } else if (!keep && hov.ev) {      /* 在右边指着某一步：这一步动过的点留着 */
      keep = { core: 1 }; v = 0; for (id in hl) { keep[id] = 1; v++; }
      dimOn = v > 0; if (!dimOn) keep = null;
    }
    v = dimOn && keep ? Object.keys(keep).sort().join() : '';
    if (v !== lastKeep || soft !== lastSoft) { lastKeep = v; lastSoft = soft; if (v) $('nodes').setAttribute('data-dim', soft ? 'soft' : ''); else $('nodes').removeAttribute('data-dim'); for (id in ND) toggleAttr(ND[id].el, 'data-keep', !!v && !!keep[id]); }
    /* 镜头朝哪偏：正在做的那一块（讨论 → 圆桌；查系统 → 外部系统；测算 → 结果；生成报告 → 报告；写哪一章 → 那一章；检索 → 刚找到的那份；阅读 / 访问 → 正在读的那份；核验 → 正在查的那一章） */
    var lean = [];
    if (act && !S.pre && !sel) {
      if (ev.id === 'roundtable') lean.push('rt');
      else if (ev.id === 'tool') lean.push('x');
      else if (ev.id === 'calc') lean.push('r1');
      else if (ev.id === 'report') lean.push('rep');
      else if (work.length) work.forEach(function (i2) { lean.push(C.CHAPTERS[i2].id); });
      else if (sweep) lean.push(sweep.to);
      else if (scans.length) lean.push(scans[scans.length - 1].n[0]);
      else for (id in node) if (node[id].st === 4 || node[id].st === 6) lean.push(id);
    }
    lastLean = lean;
    lastPaths = flows.map(function (f) { return f.n.join('>'); }); lastFlows = flows.map(function (f) { return { n: f.n.join('>'), u: f.u == null ? null : f.u, warn: !!f.warn }; });
    lastMarks = marks.length; lastWorn = 0; for (i in wear) lastWorn++;
    lastMarkC = [0, 0, 0]; marks.forEach(function (m2) { if (!m2.noline) lastMarkC[m2.c || 0]++; });
    outState().forEach(function (f) { if (f.from && f.u < .3) fresh[f.from] = 1; });      /* 有光从这个点出发：它亮一下 */
    lastDust = C.clamp(.28 + .12 * prc + .1 * ps + .3 * pr + .2 * S.stat.cites / 40, 0, 1);      /* 星云长到多少：一开始稀，读到的数据、写进去的引用越多越密，做完正好长满 */
    lastFx = { sweep: sweep ? sweep.to : null, think: think, motes: motes.length, scans: scans.map(function (f) { return { n: f.n.join('>'), u: f.u, warn: f.warn }; }) };
    TIP.keep = keep;
    busy = viz.frame({ ptr: PTR, lean: lean, dim: dimOn && soft ? FIN_DIM : dimOn, keep: keep, burst: mode === 'done' && animRate > .5 ? animT - doneAt : -1, fly: OUT.fly, dust: lastDust, think: think, sweep: sweep, motes: motes, scans: scans, t: animT, dt: dt, jump: jump, reduce: reduce, mode: S.pre ? 'running' : mode, node: node, lg: lg, flows: flows, fresh: fresh, hl: hl, wear: wear, marks: marks, markMap: mark, wake: .4 + .6 * C.clamp(prc / .15, 0, 1),
      pulse: !act || S.pre ? -1 : ev.type === 'think' ? S.stepT % 2.4 : S.stepT });
    pz = viz.pos;
    /* 图上临时出现的名字互相让着：常驻的那几个（四类资料、外部系统、报告、圆桌）和悬停的卡片先占位；
       然后是悬停溯源另一头的名字；最后是“放大以后自己出来的名字”——用滚轮放大到 1.3 倍，先是章节的名字，到 1.55 倍是采用了的材料的名字（被引用得多的先出）。
       谁也不压谁，放不下的就不出（卡片里本来也写着）；出了画面的不算，拉远就收回去 */
    var ZL = {}, ZS = {}, ZD = {}, zk = viz.scale(), zu = viz.view().z, zb = [], zname, zput = function (id, text, size, fixed, sides, force) {      /* fixed：true = 常驻的小字（贴得近、不管出不出画面）；2 = 要紧的名字（和 false 一样找位置；放不下时带不带由调用的地方定）。sides：下面放不下时再试右边、左边、上面（讲结论时用到的材料、出自的章节，名字尽量都带上、互相不压；给 'rl' 就不试上面——章节上面是序号）；放在了哪一侧记在 ZS 里（放回下面的记在 ZD 里），上一帧在哪一侧就先试哪一侧（不来回跳） */
      var p = pz[id], d = ND[id] ? ND[id].d : 8, w = 0, k2, x0, y0, b2, s2, hit, opts = !sides ? [''] : (lastSides[id] ? [lastSides[id]] : []).concat(sides === 'rl' ? ['', 'r', 'l'] : ['', 'r', 'l', 't']);
      if (!p) return false;
      for (k2 = 0; k2 < text.length; k2++) w += text.charCodeAt(k2) > 255 ? size : size * .56;
      for (s2 = 0; s2 < opts.length; s2++) {
        if (opts[s2] === 'r') { x0 = p.x + d / 2 + 3; y0 = p.y - 9; }
        else if (opts[s2] === 'l') { x0 = p.x - d / 2 - 9 - w; y0 = p.y - 9; }
        else if (opts[s2] === 't') { x0 = p.x - w / 2 - 3; y0 = p.y - d / 2 - 6 - 18; }
        else { x0 = p.x - w / 2 - 3; y0 = p.y + d / 2 + (fixed === true ? 2 : 8); }
        if (fixed !== true && (x0 < 4 || x0 + w + 6 > W - padNow - 4 || y0 < 96 || y0 + 18 > H - 150)) continue;
        for (hit = false, k2 = 0; k2 < zb.length && !hit; k2++) { b2 = zb[k2]; hit = x0 < b2[2] && x0 + w + 6 > b2[0] && y0 < b2[3] && y0 + 18 > b2[1]; }
        if (hit) continue;
        zb.push([x0, y0, x0 + w + 6, y0 + 18]); if (opts[s2]) ZS[id] = opts[s2]; else if (sides) ZD[id] = 1; return true;
      }
      if (!force) return false;
      x0 = p.x - w / 2 - 3; y0 = p.y + d / 2 + 8; zb.push([x0, y0, x0 + w + 6, y0 + 18]); ZD[id] = 1; return true;      /* force：哪儿都放不下也带上，写在下面，并且占上位置（后面的名字让着它） */
    };
    if (!sel) {
      DEND.forEach(function (d) { zput('D:' + d.id, d.name, 11, true); });
      if (node.rep.g > .5) zput('rep', '报告初稿', 12, true);
      if (node.x.g > .5) zput('x', '科技专题服务系统', 11, true);
      if (node.rt?.g > .5) zput('D:rt', rtCap, 11, true);
      if (S.pre && pol > 0) C.CHAPTERS.forEach(function (c2, i2) { if (node[c2.id] && node[c2.id].g > .5 && zput(c2.id, c2.name, 12, 2, 'rl', !i2)) ZL[c2.id] = 1; });      /* 大纲那一步：长出来的章节带名字（和四类的名字、彼此避让，放不下试左右；第 1 章一定带） */
      if (TIP.id && TIP.w) zb.push([TIP.x - 6, TIP.y - 6, TIP.x + TIP.w + 6, TIP.y + TIP.h + 6]);
      zname = function (id) { var c2 = /^c\d+$/.test(id) ? C.CHAPTERS[+id.slice(1) - 1] : null, s2 = C.SRC[id]; return c2 ? c2.name : s2 ? s2.short : id === 'r1' ? '复合增长率' : ''; };
      if (hov.from !== 'net' && hov.node && hl[hov.node] && zname(hov.node)) { zput(hov.node, zname(hov.node), 12, true); hmark[hov.node] = 1; }      /* 在右边指着的那个点：它自己的名字一定带上 */
      if (soft) {      /* 讲结论时：亮着的点自己先占位（名字不压在别的亮着的点上）；先放出自的那几章的名字；测算结果的名字是两行，也占上 */
        hfix.concat(hends, ft.calc ? [ft.calc] : []).forEach(function (id) { var p2 = pz[id]; if (p2) zb.push([p2.x - 7, p2.y - 7, p2.x + 7, p2.y + 7]); });
        C.CHAPTERS.forEach(function (c) { var p2 = pz[c.id]; if (p2 && node[c.id].g > .5) zb.push([p2.x - 7, p2.y - ND[c.id].d / 2 - 17, p2.x + 7, p2.y - ND[c.id].d / 2 - 1]); });      /* 章节的序号也占着位置：名字不压序号 */
        hfix.forEach(function (id, j) { if (zput(id, zname(id), 12, 2, 'rl', !j)) hmark[id] = 1; });      /* 出自的章节：名字互相不压；第一章哪儿都放不下也带上（写在下面），后面的放不下就只留序号 */
        if (ft.calc && hl[ft.calc] && pz[ft.calc]) zb.push([pz[ft.calc].x - 36, pz[ft.calc].y + 17, pz[ft.calc].x + 36, pz[ft.calc].y + 53]);
      }
      hends.forEach(function (id) { if (!hmark[id] && zput(id, zname(id), 12, false, soft)) hmark[id] = 1; });      /* 讲结论时用到的材料：下面放不下就试右边、左边 */
      if (!S.pre && zu >= 1.3 && zk >= 120) {      /* 看的是用户自己放大了多少：自动取景时不出这些名字，画面还是原来那么干净 */
        C.CHAPTERS.forEach(function (c) { if (node[c.id].g > .5 && !hmark[c.id] && !(hov.from === 'net' && hov.node === c.id) && zput(c.id, c.name, 12)) ZL[c.id] = 1; });
        if (zu >= 1.55) C.SOURCES.slice().sort(function (a, b) { return (node[b.id] ? node[b.id].cite || 0 : 0) - (node[a.id] ? node[a.id].cite || 0 : 0); }).forEach(function (s) {
          var q2 = node[s.id]; if (q2 && q2.g > .5 && q2.st >= 2 && C.SRC[s.id] && !hmark[s.id] && !(hov.from === 'net' && hov.node === s.id) && zput(s.id, C.SRC[s.id].short, 12)) ZL[s.id] = 1;
        });
      }
    }
    lastZL = Object.keys(ZL);
    /* 名字写在哪一侧：放上去的那一帧就写到点上；不再带名字了，记号晚 0.25 秒再撤——名字是淡出去的（200ms），马上撤会看到它淡到一半跳回下面 */
    for (id in ZS) { if (ND[id] && ND[id].c.lab2 !== ZS[id]) { ND[id].el.setAttribute('data-lab2', ZS[id]); ND[id].c.lab2 = ZS[id]; } delete sideOff[id]; }
    for (id in ZD) { if (ND[id] && ND[id].c.lab2) { ND[id].el.removeAttribute('data-lab2'); ND[id].c.lab2 = ''; } delete sideOff[id]; }
    for (id in lastSides) if (!ZS[id] && !ZD[id] && sideOff[id] == null) sideOff[id] = wall;
    for (id in sideOff) if (wall - sideOff[id] > .25) { if (ND[id] && ND[id].c.lab2) { ND[id].el.removeAttribute('data-lab2'); ND[id].c.lab2 = ''; } delete sideOff[id]; }
    lastSides = ZS;

    /* 命中区和文字跟着点走。常驻的名字只有：四类资料、章节序号、外部系统、报告初稿；提交之前再加上研究需求和四项。
       正在做的那个点不另外标名字（下面那句话已经说了）；鼠标在右边指到某一步时，对应的点才临时带上名字（指在点上时出的是悬停说明） */
    var byHl = hov.from !== 'net';
    C.CHAPTERS.forEach(function (c, i) {
      q = node[c.id]; st = q.st;
      applyNode(ND[c.id], { state: ['', 'ready', 'feed', 'done', 'stopped'][st], warn: q.warn, b: c.name, small: '',
        name: '第 ' + c.n + ' 章 ' + c.name, label: !!mark[c.id] || !!hmark[c.id] || !!ZL[c.id] || (byHl && !!hl[c.id] && !hends.length), hl: !!hl[c.id] }, pz[c.id].x, pz[c.id].y, q.g);
      P[c.id] = pz[c.id];
    });
    DEND.forEach(function (d) {
      d.tips.forEach(function (id) {
        q = node[id] || { g: 0, st: 1 }; st = q.st; src = C.SRC[id];
        lab = !!mark[id] || !!hmark[id] || !!ZL[id] || (byHl && !!hl[id] && !hends.length);
        applyNode(ND[id], { state: ['', 'ready', 'ready', 'done', 'active', 'skip', 'active'][st], b: src ? src.short : id === 'f1' ? (st === 5 ? '无法访问，已跳过' : '某地方统计局统计公报') : '没有采用的资料', small: '',
          name: src ? src.name : id === 'f1' ? '某地方统计局 2025 年统计公报' : '找到但没有采用的资料', label: lab, hl: !!hl[id] }, pz[id].x, pz[id].y, q.g);
        P[id] = pz[id];
      });
      v = d.tips.filter(function (id) { return node[id] && node[id].g > .5; }).length >= 3 ? 1 : 0;
      applyNode(ND['D:' + d.id], { state: 'ready', b: d.name, name: d.name, label: !!v }, pz['D:' + d.id].x, pz['D:' + d.id].y, v);
    });
    for (id in DETN) {
      q = node[id];
      applyNode(ND[id], { state: 'ready', warn: q && q.warn, b: DETN[id].kind === 'cite' ? '引用' : DETN[id].label, small: DETN[id].kind === 'cite' && q && q.g > .2 ? Math.round(CHCITES[DETN[id].parent] * S.chProg[+DETN[id].parent.slice(1) - 1]) + ' 处' : '',
        name: DETN[id].label, label: !!q && q.g > .25 }, pz[id] ? pz[id].x : -99, pz[id] ? pz[id].y : -99, q ? q.g : 0);
      if (pz[id]) P[id] = pz[id];
    }
    ISSUES.forEach(function (x) {      /* 待核查的记号：平时不带字（悬停有说明）；点开那一章、或者在右边指到它的时候带上名字 */
      q = node[x.id]; v = (!!sel && sel.kind === 'ch' && sel.id === x.ch) || (byHl && !!hl[x.id]);
      applyNode(ND[x.id], { state: 'ready', warn: true, b: x.kind, small: '待核查', name: '第 ' + x.ch.slice(1) + ' 章待核查：' + x.text, label: v, hl: !!hl[x.id] }, pz[x.id].x, pz[x.id].y, q.g); P[x.id] = pz[x.id];
    });
    applyNode(ND['in'], { state: 'ready', b: '研究需求', small: '', name: '用户输入的研究需求', label: (S.pre && !(pol > 0)) || (byHl && !!hl['in']), hl: !!hl['in'] }, pz['in'].x, pz['in'].y, node['in'].g); P['in'] = pz['in'];
    C.REQS.forEach(function (r) {
      q = node[r.id];
      applyNode(ND[r.id], { state: q.st === 2 ? 'active' : q.st === 3 ? 'done' : 'ready', b: r.name, small: q.st === 2 ? '待确认' : S.pre ? r.value : '', name: r.name + '：' + r.value, label: (S.pre && !(pol > 0)) || (byHl && !!hl[r.id]), hl: !!hl[r.id] }, pz[r.id].x, pz[r.id].y, q.g);
      P[r.id] = pz[r.id];
    });
    applyNode(ND.x, { state: node.x.on ? 'active' : 'done', b: '科技专题服务系统', small: '', name: '科技专题服务系统', label: node.x.g > .5, hl: !!hl.x }, pz.x.x, pz.x.y, node.x.g); P.x = pz.x;
    applyNode(ND.r1, { state: 'done', b: '复合增长率', small: pc >= 1 ? '18.2%' : '测算中', name: '测算结果：复合增长率', label: !!mark.r1 || (byHl && !!hl.r1), hl: !!hl.r1 }, pz.r1.x, pz.r1.y, node.r1.g); P.r1 = pz.r1;
    applyNode(ND.rep, { state: (quality ? reviewed : mode === 'done') ? 'final' : 'feed', b: reviewed ? '成稿' : '报告初稿', small: quality ? shownVersion : '', name: reviewed ? '成稿' : '报告初稿', label: node.rep.g > .5, hl: !!hl.rep }, pz.rep.x, pz.rep.y, node.rep.g); P.rep = pz.rep;
    if (linked && pz.rv) {
      const note=quality?.phase==='rewriting'?'退回修改':node.rv.on ? '已查 '+quality.checked+' / '+window.GkxQR2Data.rules.length+' 项' : '';
      applyNode(ND.rv,{state:'active', b:'质量审查',small:note,name:'质量审查',label:node.rv.g>.45,hl:!!hl.rv},pz.rv.x,pz.rv.y,node.rv.g);
      if (node.rv.g>.3) P.rv=pz.rv;
      else delete P.rv;
    }
    if (hasRoundtable) {
      /* 圆桌：平时只有下面一行小灰字的名字（谁在说什么，下方那句话已经说了，这里不重复）；下钻以后，主持、各个 Agent 和说过的话才各自带上名字。
         在右边的发言记录里指到某个 Agent，它临时带上名字，这时那行小灰字先让开 */
      q = node.rt; v = drill || (byHl && hov.node === 'rt'); if (v && !drill) rtLab = true;
      applyNode(ND.rt, { state: q.on ? 'active' : prt >= 1 ? 'done' : 'ready', b: '主 Agent', small: '主持 · 裁决', name: '圆桌讨论，5 个 Agent', label: v, hl: !!hl.rt }, pz.rt.x, pz.rt.y, q.g); P.rt = pz.rt;
      RT.seats.forEach(function (s) {
        q = node[s.id]; v = drill || (byHl && !!hl[s.id]); if (v && !drill) rtLab = true;
        applyNode(ND[s.id], { state: q.on ? 'active' : prt >= 1 ? 'done' : 'ready', b: s.agent.name, small: s.agent.job, name: s.agent.full + '，' + s.agent.job, label: v, hl: !!hl[s.id] }, pz[s.id].x, pz[s.id].y, q.g); P[s.id] = pz[s.id];
      });
      RT.says.forEach(function (y) {
        q = node[y.id];
        applyNode(ND[y.id], { state: 'ready', warn: q.st === 4, b: y.short, small: y.claim ? '判断 ' + y.no + ' · ' + (q.st > 1 ? y.claim.vname : '立论') : y.job + (y.re ? ' → 判断 ' + y.no : ''), name: y.text, label: q.g > .25, hl: !!hl[y.id] }, pz[y.id].x, pz[y.id].y, q.g); P[y.id] = pz[y.id];
      });
      v = !drill && !rtLab && node.rt.g > .5 ? 1 : 0;
      applyNode(ND['D:rt'], { state: 'ready', b: rtCap, small: '', name: '圆桌讨论', label: !!v }, pz['D:rt'].x, pz['D:rt'].y, v);      /* 讲到经过圆桌裁决的那条结论时，这行小字换成“判断 n + 裁决” */
    }
    q = pz.core;
    if (ND.core.d !== Math.round(q.r * 2)) { ND.core.d = Math.round(q.r * 2); ND.core.el.style.setProperty('--d', ND.core.d + 'px'); }
    applyNode(ND.core, { state: mode === 'done' ? 'final' : mode === 'stopped' ? 'stopped' : 'active', b: '', name: 'Agent', label: false }, q.x, q.y, 1); P.core = q;
    updateMat(node);
    if (TIP.id) showTip(TIP.id);      /* 悬停的卡片：点在动（镜头、视差），卡片每一帧跟着；状态变了，字也跟着变 */
    v = sel ? 'back' : viz.moved() ? 'rec' : '';      /* 镜头按钮：下钻优先，其次是拖动过 */
    if (hudC.cam !== v) {
      toggleAttr($('camBtn'), 'data-on', !!v);      /* 显隐交给样式淡入淡出；消失时字先不清，淡完为止 */
      if (v) { $('camBtn').innerHTML = v === 'back' ? ico('arrow-left', 14) + '返回全图' : '回到跟随'; $('camBtn').setAttribute('aria-label', v === 'back' ? '返回全图' : '回到跟随'); }
      hudC.cam = v;
    }
    lastForm = act ? ev.type : mode;
  }

  /* ===== 每一帧 ===== */
  function render(now, dt) {
    S = C.snap(tl, T);
    ML = C.layeredModel(S, hov);
    if (S.mode !== prevMode) { if (S.mode === 'done') doneAt = animT; prevMode = S.mode; }      /* 哪一刻做完的：做完以后的信号从这一刻起算 */
    finStep(dt);
    autoFold();
    syncRecommendation();
    updateNow();
    updateSide();
    buildScene(dt);
    if (hasRoundtable) { updateCrew(); updateTalk(); }
    else viz.dock(finDock());
    updateOuts();
    jump = false;
    updateDemo();
    if (linked && persistVisualization(false) && S.mode==='done' && !qualityUI) attachReview();
  }
  function frame(now) {
    window.requestAnimationFrame(frame);
    var dt = lastNow ? Math.min(.1, (now - lastNow) / 1000) : 0, moved = false, mode = S ? S.mode : 'running', rate, u;
    lastNow = now;
    wall += dt;      /* 不受暂停、停止影响的时钟：用户自己点出来的过渡（下钻）按它走 */
    if (NAV.zl > 1e-4 || NAV.zl < -1e-4) {      /* 滚轮缩放：分几帧走完，一直对着鼠标所在的那一点 */
      u = Math.abs(NAV.zl) < .004 ? NAV.zl : NAV.zl * (1 - Math.exp(-dt * 14)); viz.zoom(Math.exp(u), NAV.ax, NAV.ay); NAV.zl -= u;
      u = viz.view().z; if (u <= .4501 || u >= 2.999) NAV.zl = 0;
      dirty = true;
    }
    if (NAV.vx || NAV.vy) { viz.pan(NAV.vx * dt, NAV.vy * dt); u = Math.exp(-dt * 4.2); NAV.vx *= u; NAV.vy *= u; if (NAV.vx * NAV.vx + NAV.vy * NAV.vy < 64) NAV.vx = NAV.vy = 0; dirty = true; }      /* 松手以后带着惯性再滑一段 */
    if (padAnim) {      /* 卡片正在收起 / 展开：盖住的宽度跟着走。第一帧不动，和卡片的过渡同一帧起步；hold 是手动看某一刻用的，停在那个进度上 */
      if (padAnim.hold == null) { if (padAnim.fresh) padAnim.fresh = false; else padAnim.t += dt; }
      u = padAnim.hold != null ? padAnim.hold : Math.min(1, padAnim.t / padAnim.dur);
      applyPad(padAnim.a + (padAnim.b - padAnim.a) * foldEase(u), padAnim.a2 + (padAnim.b2 - padAnim.a2) * foldEase(u));
      if (padAnim.hold == null && u >= 1) padAnim = null;
      dirty = true;
    }
    if (playing && !held && T < tl.end) {
      var nextTime = Math.min(tl.end, T + dt * speed);
      if (S && !S.pre && S.mode === 'running' && !tl.tail && messageQueue.first && nextTime >= S.seg.t1 && T < S.seg.t1) {
        if (messageQueue.held) {
          // Finish other steps while the user edits. Keep the final report open until the queue drains.
          if (S.seg.t1 === tl.end) nextTime = Math.max(T, tl.end - 0.0001);
        }
        else {
          var nextMessage = messageQueue.first;
          if (C.absorb(tl, T, nextMessage.text)) {
            T = S.seg.t1;
            nextTime = T;
            messageQueue.remove(nextMessage.id);
          }
        }
      }
      T = nextTime; moved = true;
    }
    T = OLX.clampT(T);
    /* 画面里循环的动效：做事时全速，收尾时慢下来，停下就静止；做完以后不减速——画面接着动（12-07 他定的） */
    rate = !playing || reduce || mode === 'stopped' ? 0 : mode === 'stopping' ? .55 : 1;
    animRate += (rate - animRate) * (1 - Math.exp(-dt * 4)); if (Math.abs(rate - animRate) < .003) animRate = rate;
    animDt = dt * animRate; animT += animDt;
    if (!(moved || dirty || busy || animRate > 0)) return;
    dirty = false;
    render(now, dt);
    if (!painted) { painted = true; firstPaint(); }
  }
  /* 第一帧画好了：告诉外壳可以把这一页淡进来；正从首页过来的话，交出气泡和光点的位置，等气泡落下再开始走 */
  function firstPaint() {
    var task = $('task'), bubble = hist.querySelector('.u-turn .bubble'), at, core;
    function begin() { task.removeAttribute('data-arriving'); if (!held) return; held = false; dirty = true; }
    if (entry && bubble) {
      at = bubble.getBoundingClientRect(); core = viz.pos.core;
      task.setAttribute('data-arriving', 'card');
      window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { if (held) task.setAttribute('data-arriving', ''); }); });
      entry({ bubble: { left: at.left, top: at.top, width: at.width, height: at.height }, core: [core.x, core.y], begin: begin });
      setTimeout(begin, 2500);      /* 外壳没回话也别卡住 */
    } else held = false;
    window.frameElement?.setAttribute('data-ready', '');
  }

  /* ===== 网络和对话列的联动 ===== */
  function lastStarted(pred) {
    for (var i = tl.segs.length - 1; i >= 0; i--) if (tl.segs[i].t0 <= T + 1e-9 && pred(tl.segs[i])) return tl.segs[i];
    return null;
  }
  function segFor(id) {         /* 画面上的一个点，对应右边的哪一步 */
    var m;
    function by(evId) { return lastStarted(function (g) { return g.ev.id === evId; }); }
    if ((m = /^(c\d)(?:\.\d)?$/.exec(id))) return lastStarted(function (g) { return g.ev.type === 'write' && g.ev.outs.some(function (o) { return o[0] === m[1]; }); }) || by('plan');
    if (id === 'f1') return by('search2');
    if (/^w:/.test(id)) return by('verify');
    if (isRt(id)) return by('roundtable');
    if (/^s\d+$/.test(id)) return (S.prog('read') > 0 && by('read')) || by('search');
    if (/^u\d+$/.test(id)) return by('search');
    if (id.charAt(0) === 'x') return by('tool');
    if (id === 'r1') return by('calc');
    if (id === 'rep') return by('report');
    if (id === 'core') return lastStarted(function () { return true; });
    return null;
  }
  function viewNode(id) {      /* 右边某一行里提到的东西，对应画面上的哪个点 */
    var m;
    if (!id) return null;
    if ((m = /^g:(s\d+|f1)$/.exec(id))) return m[1];
    if (/^c\d+$/.test(id)) return id;
    if (ISSUE[id] && /^w:/.test(id)) return id;      /* “核验证据”里的一条待核查 → 图上那个记号 */
    if (id === 'need') return 'core';
    if ((m = /^rt:(\w+)$/.exec(id))) return m[1] === 'host' ? 'rt' : /^j\d$/.test(m[1]) ? (sel && sel.kind === 'rt' ? 'rs.' + m[1] : 'rt.ind') : 'rt.' + m[1];      /* 发言记录里的一行 → 说话的那个 Agent；一条判断 → 下钻时是那条判断，平时是提出它的 Agent */
    return null;
  }
  function tipFor(id) {
    if (id==='rv') return quality && window.QualityCycle.running(quality) ? ['质量审查','第 '+quality.round+' 轮 · '+quality.version+' · '+window.GkxQR2Data.status[quality.phase]] : null;

    var m, ci, c, q, s;
    if ((m = /^c(\d+)$/.exec(id))) {
      ci = +m[1] - 1; c = C.CHAPTERS[ci]; q = S.chProg[ci];
      return ['第 ' + c.n + ' 章　' + c.name, q >= 1 ? (S.chWarn[ci] ? '已写完，1 处待核查' : '已写完') : q > 0 ? '已写 ' + Math.round(q * 100) + '%' : '还没开始写'];
    }
    if ((s = C.SRC[id])) { q = Math.round(citesOf(id)); return [s.name, s.kind + (s.date ? ' · ' + s.date : '') + (q ? ' · 引用 ' + q + ' 处' : '')]; }
    if (/^u\d+$/.test(id)) return ['找到但没有采用的资料', ''];
    if (id === 'f1') return ['某地方统计局 2025 年统计公报', S.prog('search2') >= .6 ? '无法访问，已跳过' : '正在访问'];
    if (id === 'x') return ['科技专题服务系统', '外部系统'];
    if (/^w:/.test(id) && ISSUE[id]) return [ISSUE[id].kind + '：' + ISSUE[id].text, '第 ' + ISSUE[id].ch.slice(1) + ' 章 · 待核查'];
    if (id === 'rt') { q = S.prog('roundtable'); return ['主 Agent', '主持圆桌讨论' + (q >= 1 ? ' · 2 条一致，1 条保留分歧' : q > 0 ? ' · 讨论中' : '')]; }
    if ((m = /^rt\.(\w+)$/.exec(id)) && C.AGENT[m[1]]) { q = C.lineOf(m[1], S.prog('roundtable')); return [C.AGENT[m[1]].full, C.AGENT[m[1]].job + (q ? '：' + q : '')]; }      /* 悬停一个智能体：它是谁、它刚说的那一句（底部的机器人讨论完就走了，这里还能看到） */
    if (RT.SAY[id]) { s = RT.SAY[id]; q = !!s.claim && S.prog('roundtable') >= s.claim.vat - 1e-9; return [q && s.claim.after ? s.claim.after : s.text, C.AGENT[s.who].name + ' · ' + (s.claim ? '判断 ' + s.no + ' · ' : '') + (q ? s.claim.vname : s.job) + (s.re ? ' → 判断 ' + s.no : '')]; }
    if (id === 'in') return ['研究需求', '用户输入'];
    if (DETN[id]) { s = DETN[id]; return [s.label, s.parent === 'x' ? '科技专题服务系统' : (C.SRC[s.parent] ? C.SRC[s.parent].name : '第 ' + s.parent.slice(1) + ' 章')]; }
    if (/^q\d$/.test(id)) { q = C.REQS[+id.slice(1) - 1]; return [q.name, S.pre && q.ask && S.prog('ask') < C.ASK.at ? '待确认' : q.value]; }
    if (id === 'r1') return ['复合增长率', S.prog('calc') >= 1 ? '2023–2026 年，18.2%' : '测算中'];
    if (id === 'rep' && quality) return [window.QualityCycle.delivered(quality)?'成稿':'报告初稿',quality.version+' · '+window.GkxQR2Data.status[quality.phase]];
    if (id === 'rep') return ['报告初稿', S.mode === 'done' ? 'Markdown · ' + C.CHAPTERS.length + ' 章 · ' + S.stat.adopted + ' 个来源' : '正在生成'];
    if (id === 'core') return S.mode === 'done' ? ['报告初稿已生成', C.CHAPTERS.length + ' 章 · ' + S.stat.adopted + ' 个来源'] : ['Agent', '已完成 ' + S.pct + '%'];
    return null;
  }
  /* 悬停说明：一张浅色的小卡片（原来是一条黑底的提示）。第一行是名字，第二行是它的状态；材料、章节、报告多一行“到哪去 / 从哪来”。
     卡片放在这个点背着核的那一侧——它通往核的那条路正亮着，不去压它；那一侧出了画面、或者压着亮着的点，就换一侧。点在动（镜头、视差），卡片每一帧跟着 */
  var TIP = { id: null, html: null, w: 0, h: 0, x: 0, y: 0, keep: null };
  function tipMore(id) {
    var m, ci, a;
    if (/^s\d+$/.test(id)) {
      a = []; C.CHAPTERS.forEach(function (c, i) { if (CITE[c.id].indexOf(id) >= 0 && S.chProg[i] > 0) a.push(c.n); });
      return a.length ? '写进了第 ' + a.join('、') + ' 章' : '';
    }
    if ((m = /^c(\d+)$/.exec(id))) {
      ci = +m[1] - 1; if (!(S.chProg[ci] > 0)) return '';
      a = CITE[id].map(function (sid) { return C.SRC[sid] ? C.SRC[sid].short : sid === 'r1' ? '测算结果' : ''; }).filter(Boolean);
      return a.length ? '来自 ' + a.join('、') : '';
    }
    if (id === 'rep' && S.mode === 'done') return S.stat.cites + ' 处引用 · ' + S.chWarn.filter(Boolean).length + ' 处待核查';
    if (id === 'x' && S.prog('tool') >= 1) return '查到 3 家企业，近三年专利 1,284 件';
    if (id === 'r1' && S.prog('calc') >= 1) return '用 ' + C.SRC.s5.short + '、' + C.SRC.s2.short + ' 算的';
    return '';
  }
  function showTip(id) {
    var t = S ? tipFor(id) : null, more, html;
    if (!t || !P[id]) return hideTip();
    more = tipMore(id);
    html = '<b>' + esc(t[0]) + '</b>' + (t[1] ? '<span>' + esc(t[1]) + '</span>' : '') + (more ? '<em>' + esc(more) + '</em>' : '');
    if(id==='rv' && quality?.phase==='reviewing') {
      html += '<div class="qr-tip-checks">'+window.GkxQualityUI.reviewChecks(quality).map(c=>
        '<div data-state="'+c.status+'">'+esc(c.name)+'<em>'+esc(c.label)+'</em></div>').join('')+'</div>';
    }
    if (TIP.html !== html) { tipEl.innerHTML = html; TIP.html = html; TIP.w = 0; toggleAttr(tipEl, 'data-warn', /^w:/.test(id) || id === 'f1'); }
    tipEl.setAttribute('data-on', ''); TIP.id = id;
    placeTip();
  }
  function placeTip() {
    var pos = P[TIP.id], core = P.core, nd = ND[TIP.id], g = 12, free = W - padNow, w, h, dx, dy, hz, cand, best = null, bs = 1e9, i, c, x, y, sc, id, p, pv = viz.pos, set = TIP.keep, labB, numT, side;
    if (!pos) return;
    if (!TIP.w) { TIP.w = tipEl.offsetWidth || 168; TIP.h = tipEl.offsetHeight || 46; }
    w = TIP.w; h = TIP.h;
    dx = pos.x - (core ? core.x : free / 2); dy = pos.y - (core ? core.y : H / 2); hz = Math.abs(dx) >= Math.abs(dy);
    side = nd ? nd.el.getAttribute('data-lab') : null;
    labB = nd && !nd.c.nolabel && !side ? (nd.c.small ? 44 : 28) : 0;      /* 这个点下面带着名字：卡片放下面时让开 */
    numT = nd && nd.kind === 'ch' ? 16 : 0;                                /* 章节上面有序号 */
    if (nd && nd.kind === 'hub' && !(sel && sel.kind === 'rt')) g += .62 * viz.scale();      /* 圆桌的主持：四周围着一圈座位，卡片放到座位外面去 */
    /* 右、左、下、上。第三个数是“有多不想放这”：背着核的那一侧 0，同一条轴的另一侧 3，另一条轴的两侧 1 和 2 */
    y = labB ? pos.y + nd.d / 2 - h : pos.y - h / 2;      /* 放左右两侧时：这个点下面带着名字，卡片就往上提，底边和点的下沿对齐，不压名字 */
    cand = [[pos.x + pos.r + g, y, hz ? (dx >= 0 ? 0 : 3) : (dx >= 0 ? 1 : 2) + (side === 'r' ? 4 : 0)],
            [pos.x - pos.r - g - w, y, hz ? (dx < 0 ? 0 : 3) : (dx < 0 ? 1 : 2) + (side === 'l' ? 4 : 0)],
            [pos.x - w / 2, pos.y + pos.r + g + labB, hz ? (dy >= 0 ? 1 : 2) : (dy >= 0 ? 0 : 3)],
            [pos.x - w / 2, pos.y - pos.r - g - h - numT, hz ? (dy < 0 ? 1 : 2) : (dy < 0 ? 0 : 3)]];
    for (i = 0; i < 4; i++) {
      c = cand[i]; x = c[0]; y = c[1]; sc = c[2];
      if (x < 8 || x + w > free - 8) { sc += 8; x = C.clamp(x, 8, Math.max(8, free - w - 8)); }
      if (y < 8 || y + h > H - 8) { sc += 8; y = C.clamp(y, 8, Math.max(8, H - h - 8)); }
      if (x < free / 2 + 170 && x + w > free / 2 - 170 && y < 76) sc += 8;                 /* 不压上面的读数 */
      if (x < free / 2 + 300 && x + w > free / 2 - 300 && y + h > H - 136) sc += 8;      /* 不压下面那句话 */
      for (id in (set || P)) {                     /* 压着亮着的那条路上的点（没有在溯源时：压着任何一个看得见的点） */
        if (id === TIP.id) continue;
        p = pv[id]; if (!p || (!set && !(ND[id] && ND[id].c.shown))) continue;
        if (p.x > x - 6 && p.x < x + w + 6 && p.y > y - 6 && p.y < y + h + 6) sc += id === 'core' ? 12 : 3;
      }
      if (sc < bs) { bs = sc; best = [x, y]; }
    }
    TIP.x = Math.round(best[0]); TIP.y = Math.round(best[1]);
    tipEl.style.transform = 'translate(' + TIP.x + 'px,' + TIP.y + 'px)';
  }
  function hideTip() { tipEl.removeAttribute('data-on'); TIP.id = null; }
  /* 一个点的来龙去脉：它顺着哪些线连到核，又去了哪（材料 → 引用它的章节；章节 ← 它引的材料、→ 报告；报告 ← 各章）。
     marks：要亮的几条路；keep：这些路上的点（别的退后）；ends：另一头要带上名字的点 */
  function hoverTrace(id, node) {
    var mk = [], keep = {}, ends = {}, m, ci, x;
    function ok(a) { return !!node[a] && node[a].g > .3; }
    function path(a, b, end, o) { var n = viz.chain(a, b), q = { n: n }, k; for (k = 0; k < n.length; k++) keep[n[k]] = 1; if (o) for (k in o) q[k] = o[k]; mk.push(q); if (end) ends[end] = 1; }
    if ((m = /^stat:(\w+)$/.exec(id))) {      /* 顶上的四个读数：这个数说的是图上的哪些点 */
      keep.core = 1;
      if (m[1] === 'src') C.SOURCES.forEach(function (s) { if (ok(s.id) && node[s.id].st >= 2) { keep[s.id] = 1; keep['D:' + TIPD[s.id]] = 1; x = 1; } });      /* 资料：采用了的留着，没采用的退后——12 / 23 一眼看得出 */
      else if (m[1] === 'data') C.SOURCES.forEach(function (s) { if (ok(s.id) && (node[s.id].st === 3 || node[s.id].st === 4)) { path(s.id, 'core', null, { nodot: true }); x = 1; } });      /* 数据：读过的材料，到核的路亮着 */
      else if (m[1] === 'cite') C.CHAPTERS.forEach(function (c, i) { if (ok(c.id) && S.chProg[i] > 0) CITE[c.id].forEach(function (sid) { if (ok(sid)) { path(sid, c.id, null, { nodot: true }); x = 1; } }); });      /* 引用：每一章到它引的材料 */
      else if (m[1] === 'warn') ISSUES.forEach(function (w2) { if (!ok(w2.id)) return; keep[w2.id] = keep[w2.ch] = 1; x = 1; w2.src.forEach(function (sid) { if (node[sid]) path(w2.ch, sid, null, { c: 1, dash: true, nodot: true }); }); });      /* 待核查：三个记号、它们的章节、有问题的那条引用 */
      return x ? { marks: mk, keep: keep, ends: ends } : null;      /* 这个数还是 0：不动 */
    }
    keep[id] = 1; keep.core = 1;
    if (/^s\d+$/.test(id)) {
      path(id, 'core'); keep['D:' + TIPD[id]] = 1;
      C.CHAPTERS.forEach(function (c, i) { if (CITE[c.id].indexOf(id) >= 0 && ok(c.id) && S.chProg[i] > 0) path('core', c.id, c.id); });
    } else if (/^u\d+$/.test(id) || id === 'f1') {
      path(id, 'core', null, { c: 2, nodot: true }); keep['D:' + TIPD[id]] = 1;      /* 没用上的：一条灰线，没有光点在走 */
    } else if ((m = /^c(\d+)$/.exec(id))) {
      ci = +m[1] - 1;
      if (S.chProg[ci] > 0) CITE[id].forEach(function (sid) { if (ok(sid)) path(sid, id, C.SRC[sid] ? sid : null); });
      if (!mk.length) path('core', id, null, { nodot: true });
      if (ok('rep') && S.chProg[ci] >= 1) path(id, 'rep');
      ISSUES.forEach(function (w2) { if (w2.ch === id) keep[w2.id] = 1; });
    } else if (id === 'rep') {
      C.CHAPTERS.forEach(function (c, i) { if (ok(c.id) && S.chProg[i] > 0) path(c.id, 'rep'); });
      if (!mk.length) path('core', 'rep', null, { nodot: true });
    } else if (id === 'x') {
      path('core', 'x');
    } else if (id === 'r1') {
      if (S.prog('calc') >= .55 && ok('s5') && ok('s2')) { path('s5', 'core', 's5'); path('s2', 'core', 's2'); }
      path('core', 'r1');
      C.CHAPTERS.forEach(function (c, i) { if (CITE[c.id].indexOf('r1') >= 0 && ok(c.id) && S.chProg[i] > 0) path('core', c.id, c.id); });
    } else if (/^q\d$/.test(id) || id === 'in') {
      path('core', id, null, { nodot: true });
    } else if (id === 'rt' || (/^rt\./.test(id) && !RT.SAY[id])) {
      path('core', 'rt'); keep['D:rt'] = 1;
      RT.seats.forEach(function (s) { if (ok(s.id)) keep[s.id] = 1; });
      if (id !== 'rt') path('rt', id, null, { nodot: true });
    } else if (/^w:/.test(id) && ISSUE[id]) {      /* 待核查的记号：有问题的那条引用已经另外亮成橙色了，这里只管谁留着 */
      x = ISSUE[id]; keep[x.ch] = 1; x.src.forEach(function (sid) { if (node[sid]) viz.chain(x.ch, sid).forEach(function (a) { keep[a] = 1; }); });
    } else return null;
    return { marks: mk, keep: keep, ends: ends };
  }
  function setHov(ev, node, from, key) {
    if (hov.ev === ev && hov.node === node && hov.from === from && hov.key === key) return;
    hov = { ev: ev, node: node, from: from, key: key };
    dirty = true;
  }
  function reveal(seg) {
    if (!S || S.pre || seg.ev.pre) return;
    pgOv = { open: true, state: taskState() };
    olderOpen = true; openL4[seg.ev.id] = true;
    stick = false; pendingReveal = seg.ev.id; dirty = true;
  }
  function flashInput(id) {
    var key = id === 'i:need' ? 'need' : { 'i:note': 'g:s1', 'i:policy': 'g:s2', 'i:case': 'g:s3' }[id] || id;
    var el = hist.querySelector('[data-node="' + key + '"]');
    if (!el) return;
    stick = false; dirty = true;
    sideScroll.scrollTop = 0;
    var box = el.closest('.tile') || el.closest('.bubble') || el.closest('.mi') || el;
    box.classList.remove('flash'); void box.offsetWidth; box.classList.add('flash');
  }

  function nodeOf(t) { return t && t.closest ? t.closest('.n') : null; }
  stage.addEventListener('mouseover', function (e) {
    var n = nodeOf(e.target);
    if (!n) return;
    var id = n.getAttribute('data-id'), seg = segFor(id);
    setHov(null, id, 'net', seg ? seg.ev.id : null);
    showTip(id);
  });
  stage.addEventListener('mouseout', function (e) {
    var n = nodeOf(e.target);
    if (!n || (e.relatedTarget && n.contains(e.relatedTarget))) return;
    if (MAG && MAG === n.getAttribute('data-id')) return;      /* 鼠标从点上挪开了、但还在它附近：还算指着它 */
    setHov(null, null, null, null); hideTip();
  });
  stage.addEventListener('focusin', function (e) {
    var n = nodeOf(e.target);
    if (!n) return;
    var id = n.getAttribute('data-id'), seg = segFor(id);
    setHov(null, id, 'net', seg ? seg.ev.id : null);
    showTip(id);
  });
  stage.addEventListener('focusout', function (e) { if (nodeOf(e.target)) { setHov(null, null, null, null); hideTip(); } });
  stage.addEventListener('click', function (e) {
    var n = nodeOf(e.target);
    if (n) activate(n.getAttribute('data-id'));
  });
  function activate(id) {      /* 点一个点：直接点中它，或者点在它附近（见下面“无限画布”那一段的就近吸附） */
    if (id==='rv') {if (quality && window.QualityCycle.running(quality)) qualityUI?.inspect();return;}
    if (id === 'in') return flashInput('i:need');
    if (/^s\d+$/.test(id)) return setSel({ kind: 'src', id: id });
    if (/^c\d+$/.test(id)) return setSel({ kind: 'ch', id: id });
    if (id === 'rep') return setSel({ kind: 'rep', id: 'rep' });
    if (id === 'x') return setSel({ kind: 'x', id: 'x' });
    if (/^w:/.test(id) && ISSUE[id]) return setSel({ kind: 'ch', id: ISSUE[id].ch });      /* 点待核查的记号：点开它所在的那一章 */
    if (isRt(id)) return openTable(id === 'rt' ? 'host' : RT.SAY[id] ? RT.SAY[id].who : id.slice(3));      /* 圆桌上的点：点开看这个 Agent 和所有对话 */
    var seg = segFor(id);
    if (seg) reveal(seg);
  }

  /* 顶上的四个读数也能指：指着哪个数，图上这个数说的那些点留着、别的退后（资料 = 采用了的；数据 = 读过的材料到核的路；引用 = 每一章到它引的材料；待核查 = 三个记号和有问题的引用） */
  $('stats').addEventListener('mouseover', function (e) { var st = $('stats'), d = e.target.closest ? e.target.closest('div') : null, k = d && d.parentNode === st ? ['src', 'data', 'cite', 'warn'][Array.prototype.indexOf.call(st.children, d)] : null; if (STAT !== (k || null)) { STAT = k || null; dirty = true; } });
  $('stats').addEventListener('mouseleave', function () { if (STAT) { STAT = null; dirty = true; } });
  hist.addEventListener('mouseover', function (e) {
    var t = e.target, nodeEl = t.closest('[data-node]'), li = t.closest('.l3-item[data-ev]'), sm = t.closest('li');
    finPick(sm && sm.parentNode && sm.parentNode.classList && sm.parentNode.classList.contains('smr-ol') ? Array.prototype.indexOf.call(sm.parentNode.children, sm) : -1);
    if (nodeEl) setHov(null, viewNode(nodeEl.getAttribute('data-node')), 'side', null);
    else if (li) setHov(li.getAttribute('data-ev'), null, 'side', null);
    else setHov(null, null, null, null);
  });
  hist.addEventListener('mouseleave', function () { setHov(null, null, null, null); finPick(-1); });
  hist.addEventListener('click', function (e) {
    var t = e.target, el;
    if (t.closest('.expert-force')) { reconsiderExpert('', true); return; }
    if (t.closest('.confirmed-outline')) return;
    if (t.closest && t.closest('.olx-run')) { if (OLX.runClick(e)) return; }
    if (t.closest && t.closest('.olx-think')) { if (OLX.thinkClick(e)) return; }
    if ((el = t.closest('.l4-more'))) {
      var box = el.closest('.more'), open = !box.hasAttribute('data-open'), lbl = el.querySelector('.lbl');
      toggleAttr(box, 'data-open', open);
      if (lbl) lbl.textContent = open ? el.getAttribute('data-less') : el.getAttribute('data-more');
      var mli = el.closest('.l3-item'); if (mli && mli.getAttribute('data-key')) moreOpen[mli.getAttribute('data-key')] = open;
      stick = false; dirty = true;
      return;
    }
    if ((el = t.closest('.card-open:enabled'))) {
      if (persistVisualization(true)) openReportPage();
      return;
    }
    if ((el = t.closest('.cb'))) { download(el); return; }
    if (t.closest('.older-row')) { olderOpen = !olderOpen; stick = false; dirty = true; return; }
    if ((el = t.closest('.l3-row'))) { var li = el.closest('.l3-item'), key = li.getAttribute('data-key'); if (key) { openL4[key] = !openL4[key]; stick = false; dirty = true; } return; }
    if ((el = t.closest('.pg-head'))) {
      const pg = el.closest('.pg'), open = !pg.hasAttribute('data-open');
      if (pg === execution.pg) pgOv = { open, state: taskState() };
      else { toggleAttr(pg, 'data-open', open); el.setAttribute('aria-expanded', String(open)); }
      stick = false; dirty = true;
    }
  });
  async function download(btn) {
    var outline = OLX._state();
    var title = outline.title.trim() || C.TITLE;
    var md = '# ' + title + '\n\n> 交互原型生成的报告结构，未执行真实研究，内容待补充。\n\n## 研究需求\n\n' +
      C.REQS.map(function (req) { return '- ' + req.name + '：' + req.value; }).join('\n') +
      tl.runs.filter(run => run.userText && run.t0 <= T).map(run => '\n- 补充要求：' + run.userText).join('') +
      '\n\n## 报告结构\n\n' +
      outline.chs.concat([outline.concl]).map(function (c, i) {
        return (i + 1) + '. ' + c.t + (c.subs?.length ? '\n' + c.subs.map(function (s) { return '   - ' + s; }).join('\n') : '');
      }).join('\n') + '\n';
    try {
      if (quality) {
        if (!window.QualityCycle.delivered(quality)) return;
        const {markdownFromReport}=await import('../assets/research-review.js?v=2d7d02850e33');
        md=markdownFromReport({title,html:quality.html});
      }
      var blob = new Blob([md], { type: 'text/markdown;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = title + '.md'; document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } catch (err) { btn.title='下载失败，请重试';return; }
    btn.innerHTML = ico('check', 16);
    setTimeout(function () { btn.innerHTML = ico('download', 16); }, 1600);
  }

  /* ===== 输入区 ===== */
  var storedQueueVersion = saved?.queueVersion || '', queueVersion = storedQueueVersion;
  var messageQueue = window.createGenerationQueue($('messageQueue'), {
    initial: saved?.pendingMessages || [],
    onChange: function () {
      dirty = true;
      S = C.snap(tl, T);
      queueVersion = crypto.randomUUID();
      if (linked) {
        const ok = persistVisualization(true);
        if (ok) $('queueNotice').textContent = '';
        else if (!syncSavedQueue()) $('queueNotice').textContent = '队列暂未保存到浏览器';
        return ok;
      }
    },
    onImmediate: function (item) {
      if (!S || S.pre || S.mode === 'done') return false;
      if (T < tl.end && !C.stop(tl, T, 0)) return false;
      if (!C.resend(tl, item.text)) return false;
      playing = true; stick = true; dirty = true; return true;
    }
  });
  const suggestion = $('writingSuggestion');
  const graphSuggestion = $('graphSuggestion');
  const composerGroup = $('messageComposerGroup');
  let graphSuggestionHeight = 0;
  let lastRecommendationStep = '';
  function mountRecommendations() {
    return window.WritingRecommendations.mount(suggestion, {
      sessionId,runId:launch?.runId,
      enqueue(message,id) {
        if (!S || S.pre || S.mode !== 'running' || !OLX._state().confirmed || T >= tl.end) return false;
        if (linked) {
          const clock = host.generationFor(sessionId);
          if (clock?.runId !== launch.runId || clock.phase !== 'executing') return false;
          syncSavedQueue();
          if (S.mode !== 'running') return false;
        }
        const added = messageQueue.add(message,id);
        if (added && sideEl.hasAttribute('data-fold')) {
          $('sideOpen').textContent = '已加入队列';
          setTimeout(() => { $('sideOpen').innerHTML = '<span class="ico">' + ico('panel-right', 16) + '</span>对话'; }, 1500);
        }
        return added;
      }
    });
  }
  let recommendations = mountRecommendations();
  const suggestionObserver = new ResizeObserver(() => {
    graphSuggestionHeight = graphSuggestion.offsetHeight ? graphSuggestion.offsetHeight + 12 : 0;
    dirty = true;
  });
  suggestionObserver.observe(graphSuggestion);
  function placeRecommendation() {
    const folded = sideEl.hasAttribute('data-fold');
    if (folded) graphSuggestion.append(suggestion);
    else composerGroup.insertBefore(suggestion, $('composer'));
  }
  function syncRecommendation() {
    const outline = OLX._state();
    const active = outline.confirmed && !S.pre && S.mode === 'running' && !S.atEnd;
    const output = active && S.ev.type === 'write' && S.ev.outs.find(([,from,to]) => S.p >= from && S.p < to);
    const step = active ? (output?.[0] || 'running') : 'inactive';
    if (step === lastRecommendationStep) return;
    lastRecommendationStep = step;
    if (!output) {
      recommendations.update({active,writing:false});
      return;
    }
    const chapters = outline.chs.map(ch => ({
      title:ch.t.trim(), children:ch.subs, writingInstructions:ch.instr, body:ch.templateSection?.body
    }));
    const chapter = chapters[Number(output[0].slice(1))-1];
    const supplements = tl.runs.filter(run => run.userText && run.t0 <= T).map(run => run.userText);
    recommendations.update({active,writing:true,context:{
      chapter,chapters,fields:C.REQS,prompt:C.NEED,
      supplements:supplements.concat(messageQueue.items.map(item => item.text))
    }});
  }
  function doStop() {
    if (!S || S.pre || S.mode !== 'running') return;
    if (C.stop(tl, T)) { playing = true; wantFocus = true; dirty = true; }
  }
  function doSend() {
    var text = ta.value.trim();
    if (!S || !text) return;
    if (S.pre || !['running','stopped'].includes(S.mode)) return;
    if (!messageQueue.add(text)) return;
    ta.value = ''; autosize(); syncSend();
    if (S.mode === 'stopped') {
      var first = messageQueue.first;
      if (C.resend(tl, first.text)) {
        playing = true; stick = true; messageQueue.remove(first.id);
      }
    }
  }
  sendBtn.addEventListener('click', function () {
    if (!S) return;
    if (S.pre) { if (S.ev.id === 'outline') { if (ta.value.trim()) OLX.free(ta.value.trim()); else ta.focus(); } return; }
    if (S.mode === 'running' || S.mode === 'stopped') { if (ta.value.trim()) doSend(); else ta.focus(); }
  });
  ta.addEventListener('input', function () { autosize(); syncSend(); });
  ta.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    if (!S) return;
    if (S.pre) { if (S.ev.id === 'outline' && ta.value.trim()) OLX.free(ta.value.trim()); return; }
    if (S.mode === 'stopped' || S.mode === 'running') doSend();
  });
  sideScroll.addEventListener('scroll', function () {
    var near = sideScroll.scrollHeight - sideScroll.scrollTop - sideScroll.clientHeight < 40;
    if (near !== stick) { stick = near; dirty = true; }
  });
  $('toBottom').addEventListener('click', function () { stick = true; dirty = true; });
  $('toBottom').innerHTML = ico('arrow-down', 16);

  /* ===== 重播、暂停和步进（键盘） ===== */
  function restart() {
    recommendations.destroy();
    recommendations = mountRecommendations();
    lastRecommendationStep = '';
    messageQueue.reset(); $('queueNotice').textContent = '';
    NAV.vx = NAV.vy = NAV.zl = 0; HV = { id: null, a: 0, t: 0, keep: null };
    tl = C.build(); T = 0; playing = true; sel = null; selList = false; viz.focusOn(null); openL4 = {}; pgOv = null; olderOpen = false; moreOpen = {}; RT.fx = { on: false, t: -9 }; RT.who = null; FIN.on = false; FIN.hold = FIN.hold2 = false; FIN.pick2 = -1; foldUser = false; lastPre = null; stick = true; doneAt = -1e9; prevMode = ''; jump = true; viz.resetView();
    ta.value = ''; autosize(); OLX.reset(); ownReset(); buildSide();
  }
  function togglePlay() {
    if (!S) return;
    if (S.atEnd) { if (!linked && S.mode === 'done') restart(); return; }
    playing = !playing; dirty = true;
  }
  function step(dir) {
    if (!S) return;
    var k = S.k, segs = tl.segs, t;
    if (dir > 0) t = k + 1 < segs.length ? segs[k + 1].t0 : tl.end;
    else t = (T - segs[k].t0 > .35 || k === 0) ? segs[k].t0 : segs[k - 1].t0;
    T = t; jump = true; dirty = true;
  }
  document.addEventListener('keydown', function (e) {
    var t = e.target, tag = t && t.tagName;
    if (tag === 'TEXTAREA' || tag === 'INPUT' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ' && tag !== 'BUTTON') { e.preventDefault(); togglePlay(); }
    else if (!linked && e.key === 'ArrowRight') step(1);
    else if (!linked && e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'Escape') setSel(null);
    else if (e.key === 'h' || e.key === 'H') { wideUser = true; setWide(!wideNow, false); }      /* 横着 / 竖着切换着看（排布的规则第六条，还没定成自动） */
  });

  /* 给产品和开发手动看状态用：AgentViz.go({ view: 'growth', t: 38, play: false }) */
  window.AgentViz = {
    go: function (o) {
      o = o || {};
      if (o.t != null && (!linked || (S && !S.pre && OLX._state().confirmed))) {
        T = C.clamp(+o.t, linked ? T : 0, tl.end);
        jump = true;
      }
      if (o.play != null) playing = !!o.play;
      dirty = true;
    },
    view: function (dx, dy, z) { viz.resetView(); viz.pan(dx || 0, dy || 0); if (z) viz.zoom(z, W / 2, H / 2); dirty = true; },
    stop: doStop,
    send: function (text) { ta.value = text || '继续'; doSend(); },
    restart: function () { if (!linked) restart(); },
    fold: function (on, hold) { setFold(!!on, hold); },      /* 收起 / 展开卡片；hold（0–1）让让位的过程停在那个进度上 */
    renderer: function (V) { mkViz(V); resize(); },
    wide: function (v, anim) { wideUser = true; setWide(v == null ? !wideNow : v, !anim); },      /* 横着 / 竖着（不给参数就是切换；anim：转过去，不给就是一下到位）。之后不再自动。键盘 H 也行 */
    autoWide: function () { wideUser = false; autoWide(true); },      /* 回到自动 */
    fin: function (k, tau) { finGo(k); if (tau != null) FIN.t += Math.max(0, +tau); dirty = true; },      /* 做完以后：跳到第 k 条结论（tau：这一条已经讲了几秒） */
    report: openReport,      /* “查看报告” */
    info: function () { return S ? { olx: OLX.info(), t: S.T, end: S.end, mode: S.mode, event: S.ev.id, step: S.k + 1, pct: S.pct, form: lastForm, paths: lastPaths, pre: C.PRE_T, phase: S.pre ? S.ev.id : 'exec', sel: sel ? sel.kind + ':' + sel.id : null, selList: selList, rt: S.prog('roundtable'), who: RT.who, foldUser: foldUser, outs: stage.hasAttribute('data-outs'), talk: stage.hasAttribute('data-talk'), talkN: TALK ? TALK.n : 0, fly: OUT.fly.map(function (f) { return { k: f.k, from: f.from || null, u: f.land != null ? null : f.u, land: f.land != null ? f.land : null, x: f.x, y: f.y }; }),
        files: OUT.files.map(function (f) { var st = OUT.st[f.k] || {}; return f.k + ':' + (st.born ? 'born' : '-') + '@' + Math.round((st.frac || 0) * 100) + '/' + (st.adds || 0) + (st.air ? '+' + st.air : ''); }), outHov: OUT.hov, dust: lastDust, rings: lastRings.slice(), wide: wideNow, rot: viz.rot(), near: MAG, hv: HV.id, hva: +HV.a.toFixed(3), keep: lastKeep ? lastKeep.split(',') : [], lean: lastLean.slice(), zl: lastZL.slice(), view: viz.view(), nav: { vx: NAV.vx, vy: NAV.vy, zl: NAV.zl }, scale: viz.scale(), hov: hov.node, tip: TIP.id, fx: lastFx, markc: lastMarkC, rate: animRate, dock: CREW ? CREW.c.dock || 0 : 0, fin: FIN.on ? { i: FIN.i, show: FIN.show, tau: +FIN.tau.toFixed(3), a: +FIN.a.toFixed(3), y: +FIN.y.toFixed(3), p: +FIN.p.toFixed(3), t: +FIN.t.toFixed(3), rest: +FIN.rest.toFixed(3), hold: FIN.hold || FIN.hold2 } : null, soft: lastSoft, crewOn: !!(CREW && CREW.c.on),
        crew: CREW ? CREW.bots.map(function (B) { return B.a.id + ':' + (B.c.inn ? 'in' : '-') + (B.c.act ? ',on' : '') + (B.c.pick ? ',pick' : '') + '|' + (B.c.line || ''); }) : [], flows: lastFlows, fold: sideEl.hasAttribute('data-fold'), pad: padNow, runEnds: tl.runs.map(function (r2) { return r2.endKind; }), marks: lastMarks, worn: lastWorn } : null; }
  };

  var lastSaved = '', lastSaveTime = 0, lastStage = '', saveSucceeded = true;
  function packTimeline() {
    function pack(entry) { return Object.assign({}, entry, { ev: entry.ev.id }); }
    return Object.assign({}, tl, { segs: tl.segs.map(pack), tail: tl.tail?.map(pack) || null });
  }
  function restoreTimeline(snapshot) {
    var data = snapshot.timeline;
    var removed = hasRoundtable ? [] : data.segs.filter(function (entry) { return entry.ev === 'roundtable'; });
    // Existing sessions retain their progress through all remaining steps.
    function withoutRoundtable(time) {
      return removed.reduce(function (shifted, entry) {
        return shifted - C.clamp(time - entry.t0, 0, entry.t1 - entry.t0);
      }, time);
    }
    var events = Object.assign({}, C.EV);
    var timeline = { segs: [], runs: data.runs.map(function (run) {
      return Object.assign({}, run, { t0: withoutRoundtable(run.t0), t1: withoutRoundtable(run.t1),
        stopFrom: run.stopFrom == null ? null : withoutRoundtable(run.stopFrom) });
    }), end: 0, tail: null, rev: data.rev };
    data.segs.forEach(function (entry, i) {
      if (!events[entry.ev] && /^adjust\d+$/.test(entry.ev)) {
        var next = data.segs.slice(i + 1).find(function (item) { return C.EV[item.ev]; });
        var first = next ? { ev: C.EV[next.ev], p0: next.p0 } : { ev: C.EV.plan, p0: 0 };
        timeline.end = withoutRoundtable(entry.t0);
        events[entry.ev] = C.makeAdjust(timeline, first, entry.run, timeline.runs[entry.run]?.userText);
      }
      if (events[entry.ev]) timeline.segs.push(Object.assign({}, entry, { ev: events[entry.ev],
        t0: withoutRoundtable(entry.t0), t1: withoutRoundtable(entry.t1) }));
    });
    timeline.end = withoutRoundtable(data.end);
    timeline.tail = data.tail?.filter(function (entry) { return events[entry.ev]; }).map(function (entry) {
      return Object.assign({}, entry, { ev: events[entry.ev] });
    }) || null;
    return { timeline: timeline, time: withoutRoundtable(snapshot.time) };
  }
  function persistVisualization(force) {
    if (!linked || !S) return false;
    var phase = S.pre ? { recog: 'processing', ask: 'questions', confirm: 'final-review', outline: 'outline-review' }[S.ev.id]
      : S.mode === 'done' ? 'complete' : 'executing';
    var saveStage = phase + ':' + S.mode + ':' + tl.rev;
    if (!force && saveStage === lastStage && wall - lastSaveTime < .65) return true;
    lastSaveTime = wall;
    var snapshot = { time: T, timeline: packTimeline(), pendingMessages:messageQueue.items, queueVersion, outline: OLX.snapshot(), pick: C.ASK.pick, answer: ownReq().value,
      requirements: Object.fromEntries(C.REQS.map(r => [r.id,r.value])),
      executionDurationMs: Math.round(Math.max(0, T - C.PRE_T) * 1000) };
    if (expert) {
      const override = PE.recog.querySelector('.expert-force');
      if (override) override.disabled = !S.pre;
      snapshot.expertResult = launch.expertResult;
      snapshot.askObject = askObject;
    }
    var json = JSON.stringify(snapshot);
    if (json === lastSaved) return true;
    var outline = OLX._state();
    var fields = C.REQS.map(function (req, i) {
      return { id: ['F01', 'F03', 'F04', 'F02'][i], name: req.name, value: req.value };
    });
    var confirmed = S.prog('confirm') >= 1 - 1e-9;
    var answered = S.prog('ask') >= 1 - 1e-9 && !!ownReq().value;
    var state = {
      phase: phase, material: { prompt: C.NEED, attachments: launch.attachments, edits: {} },
      executionProgress: S.pct, fields: fields,
      history: answered ? [{
        round: 1, questions: [{ id: 'research-goal', title: C.ASK.q }],
        answers: { 'research-goal': { text: ownReq().value } },
      }] : [],
      definition: confirmed ? {
        prompt: C.NEED, fields: fields, attachments: launch.attachments, consent: true, outlineConfirmed: outline.confirmed,
        outlineSettings: { title: outline.title.trim() || C.TITLE },
        supplements: tl.runs.filter(run => run.userText && run.t0 <= T).map(run => run.userText),
        outline: outline.chs.concat([outline.concl]).map(function (ch) {
          return { ...ch.templateSection, title: ch.t.trim(), children: (ch.subs || ch.templateSection?.children || []).map(function (s) { return s.trim(); }),
            body: ch.templateSection?.body || ch.instr || '', writingInstructions: ch.instr || '',
            skills: ch.sk || [], childSkills: ch.ssk || [] };
        }).filter(function (ch) { return ch.title; }),
      } : null,
    };
    try { saveSucceeded = host.save(launch, state, snapshot, storedQueueVersion); } catch (error) { saveSucceeded = false; }
    if (saveSucceeded) { lastSaved = json; storedQueueVersion = queueVersion; }
    lastStage = saveStage;
    var saveLabel = $('olxSave');
    if (saveLabel && !outline.viewing) saveLabel.textContent = saveSucceeded ? '已自动保存' : '未保存';
    return saveSucceeded;
  }
  /* 报告卡片在内容区里的位置（落在那张小报告上）；卡片收着、滚出去了就不飞 */
  function cardSpot() {
    var r = execution.card.querySelector('.ci').getBoundingClientRect(), s = sideScroll.getBoundingClientRect(), o = stage.getBoundingClientRect();
    if (!r.width || sideEl.hasAttribute('data-fold') || r.bottom < s.top || r.top > s.bottom || s.left - o.left < 120) return null;
    return [r.left + r.width * .6 - o.left, r.top + r.height * .55 - o.top];
  }
  function startFinale(was) {
    if (!window.VizMotion || VizMotion.off() || reduce) return;
    finale = { t: wall, version: was.version, sent: false, settled: false };
    var hold = document.createElement('span');      /* 光还没到，卡片先不改口 */
    hold.className = 'qflow-meta held'; hold.textContent = '报告初稿 · ' + was.version + ' · 第 ' + was.round + ' 轮';
    execution.card.querySelector('.cx').appendChild(hold);
    $('liveQualityHud').setAttribute('data-finale', '');
    setTimeout(settleFinale, 2600);
  }
  function settleFinale() {
    if (!finale || finale.settled) return;
    finale.settled = true;
    execution.card.querySelector('.held')?.remove();
    execution.card.classList.add('handed');
    $('liveQualityHud').removeAttribute('data-finale');
  }
  /* 打开报告：卡片上的小报告放大成整页（外壳来画）；量不到位置、没有外壳时直接打开 */
  function openReportPage() {
    const go = () => host.showReport(sessionId), motion = window.parent.WorkbenchMotion, frame = window.frameElement;
    if (!motion || !frame) return go();
    const at = frame.getBoundingClientRect(), r = execution.card.querySelector('report-hover-icon').getBoundingClientRect(), p = viz.pos.rep;
    const icon = cardSpot() ? r : { left: p.x - 16, top: p.y - 13, width: 32, height: 26 };
    return motion.toReport({ left: at.left + icon.left, top: at.top + icon.top, width: icon.width, height: icon.height }, go);
  }
  function attachReview() {
    const report=host.getReport(sessionId);
    if (!report || report.revision!==launch.runId) return;
    const group=execution, slot=document.createElement('li');
    slot.className='l3-item';
    slot.setAttribute('data-quality-step','');
    group.pg.querySelector('.l3-list').append(slot);
    const cycle=window.QualityCycle.connect(report,sessionId,report.html);
    $('task').setAttribute('data-quality-active','');
    /* 图下那句话换了，和写作时一样扫一道光；只是换到下一项检查时轻轻换一下。卡片下半截的进度出现、收走时，高度跟着过渡 */
    const hud=$('liveQualityHud'), card=group.card;
    let said='', spoke='', cardHeight=card.offsetHeight;
    new MutationObserver(()=>{
      const line=hud.querySelector('h2');
      if (!line || line.textContent===said) return;
      const step=quality ? quality.phase+quality.task : '';
      said=line.textContent;
      line.classList.remove('in','next'); void line.offsetWidth;
      line.classList.add(step===spoke ? 'next' : 'in');
      spoke=step;
    }).observe(hud,{childList:true,subtree:true,characterData:true});
    new MutationObserver(()=>{
      const before=cardHeight;
      cardHeight=card.offsetHeight;
      window.VizMotion?.resize(card,before);
    }).observe(card,{childList:true});
    qualityUI=window.GkxQualityUI.mountWritingReview(slot,$('liveQualityHud'),group.card,cycle,
      openReportPage, ()=>{
        setTab('chat'); if(sideEl.hasAttribute('data-fold'))setFold(false);
        pgOv={state:taskState(),open:true};
        toggleAttr(group.pg,'data-open',true);group.head.setAttribute('aria-expanded','true');
        group.c.open=true;stick=true;dirty=true;
      },(next,expanded)=>{
        if (!quality || quality.phase!==next.phase || quality.round!==next.round || quality.checked!==next.checked || quality.task!==next.task) qualityStepAt=wall;
        if (expanded && !qualityExpanded) stick=true;
        if (quality?.task===next.task && window.QualityCycle.running(quality) && (next.phase==='passed' || next.phase==='failed')) startFinale(quality);      /* 审完了；用户自己终止的不演，直接给成稿 */
        quality=next;qualityExpanded=expanded;
        group.card.dataset.reviewPhase=next.phase;
        $('task').dataset.reviewPhase=next.phase;
        const names=new Set(next.issues.filter(issue=>!issue.resolved).flatMap(issue=>[issue.location,...(issue.locations||[])]));
        qualityChapters=C.CHAPTERS.filter(ch=>names.has(ch.name)||ch.sections.some(name=>names.has(name))).map(ch=>ch.id);
        dirty=true;
      });
  }
  window.addEventListener('pagehide',event=>{if(!event.persisted)qualityUI?.unmount();});
  function syncSavedQueue() {
    const latest = host.visualizationSnapshot(launch);
    if (!latest || (latest.queueVersion || '') === storedQueueVersion) return false;
    const restored = restoreTimeline(latest);
    tl = restored.timeline; T = C.clamp(restored.time, 0, tl.end);
    storedQueueVersion = queueVersion = latest.queueVersion || '';
    messageQueue.reset(latest.pendingMessages || []);
    S = C.snap(tl, T); dirty = true;
    $('queueNotice').textContent = '已同步此会话的消息队列';
    return true;
  }
  if (linked) window.addEventListener('storage', function(event) {
    if (event.key === 'gkx-writing-prototype:workspace-v1') syncSavedQueue();
  });
  if (linked) window.addEventListener('pagehide', function () { persistVisualization(true); });

  /* ===== 开始 ===== */
  buildFin();
  var SPEC;
  /* 右边的卡片：对话 / 可用材料两个页签；可以收起成右上角的小胶囊，收起后网络占满 */
  function setTab(tab) {
    if (sideEl.getAttribute('data-tab') === tab) return;
    sideEl.setAttribute('data-tab', tab);
    $('tabChat').setAttribute('aria-selected', String(tab === 'chat'));
    $('tabMat').setAttribute('aria-selected', String(tab === 'mat'));
    if (tab === 'chat') stick = true;
    dirty = true;
  }
  /* 溯源和下钻：点一份材料看它去了哪几章，点一章 / 报告看它来自哪些材料；再点一次或 Esc 取消。
     在图上点节点，只在图上起作用（拉近、长出更细一级、链路亮）——右边的卡片不切页签，清单也不标；
     只有在清单里点某一行（fromList），那一行才在清单里标出来 */
  function setSel(s, fromList) {
    var same = !!(sel && s && sel.kind === s.kind && sel.id === s.id);
    if (same && fromList && !selList) { selList = true; flashSelRows(); dirty = true; return; }      /* 图上已经选着这份材料，又在清单里点了它：清单里标上，图不动 */
    sel = same ? null : s;
    selList = !!(sel && fromList);
    selT = wall;
    if (!(sel && sel.kind === 'rt')) RT.who = null;
    if (RT.fx.on !== !!(sel && sel.kind === 'rt')) { RT.fx = { on: !RT.fx.on, t: wall }; syncPad(true); }      /* 点开 / 退出圆桌：右边在“生成的内容”和“圆桌对话”之间换 */
    viz.focusOn(sel && sel.kind !== 'rep' ? sel.id : null, 0);      /* 材料、章节：拉近看更细一级；报告不拉太近 */
    if (sel && sel.kind === 'rep') viz.focusOn('rep', 150);
    const record=$('sourceRecord'), src=sel?.kind==='src' && C.SRC[sel.id];
    record.hidden=!src;
    if (src) {
      viz.focusOn(sel.id, viz.scale()/viz.view().z);
      record.innerHTML='<h3>'+esc(src.name)+'</h3><p>'+esc([src.kind,src.date].filter(Boolean).join(' · '))+'</p><p>'+esc(tipMore(sel.id))+'</p>';
      setTab('mat'); if(sideEl.hasAttribute('data-fold')) setFold(false);
      $('matScroll').scrollTop=0;
    }
    if (sel && sel.kind === 'ch') viz.focusOn(sel.id, 340);
    if (sel && sel.kind === 'rt') viz.focusOn('rt', rtZoom(), RT.cam);      /* 圆桌比一章铺得开，拉得没那么近 */
    NAV.vx = NAV.vy = NAV.zl = 0; viz.resetView(true);      /* 拖出去的、放大的那一部分滑回来 */
    if (selList) flashSelRows();
    dirty = true;
  }
  /* 点开圆桌上的某个节点（图上的点、底部的机器人、右边对话里的一行）：拉近圆桌，这个 Agent 带一圈光环，它说的话标出来。
     所有对话在哪看：卡片收着，列在页面右边；卡片开着，就在卡片里把这一步的发言记录展开。再点同一个是退出 */
  function openTable(who) {
    var seg;
    if (!C.AGENT[who]) who = 'host';
    if (sel && sel.kind === 'rt') { if (RT.who === who) return setSel(null); RT.who = who; dirty = true; }
    else { RT.who = who; setSel({ kind: 'rt', id: 'rt' }); }
    if (!sideEl.hasAttribute('data-fold') && (seg = segFor('rt'))) {
      setTab('chat'); moreOpen[seg.ev.id] = true;
      const row = execution.rows.get(seg.ev.id);
      if (row) row.c.l4 = null;
      reveal(seg);
    }      /* 卡片开着：切到“对话”，把这一步的发言记录展开 */
  }
  function selSrcs() {
    var u2 = {};
    if (!sel) return [];
    if (sel.kind === 'src') return [sel.id];
    if (sel.kind === 'x' || sel.kind === 'rt') return [];
    if (sel.kind === 'ch') return CITE[sel.id].filter(function (id) { return /^s\d/.test(id); });
    C.CHAPTERS.forEach(function (c) { CITE[c.id].forEach(function (id) { if (/^s\d/.test(id)) u2[id] = 1; }); });
    return Object.keys(u2);
  }
  function flashSelRows() {
    selSrcs().forEach(function (id) {
      var R = MATE.rows[id];
      if (R && !R.li.hidden) { R.li.classList.remove('flash'); void R.li.offsetWidth; R.li.classList.add('flash'); }
    });
  }
  /* 生成中保留消息入口，并尊重用户手动收起对话的选择。 */
  var foldUser = false, lastPre = null;
  function autoFold() {
    if (lastPre === S.pre) return;
    lastPre = S.pre;
    if (foldUser) syncPad(true); else setFold(false, null, true);
  }
  function setFold(f, hold, auto) {
    toggleAttr(sideEl, 'data-fold', f);
    placeRecommendation();
    syncPad(true); dirty = true;
    autoWide(false);      /* 卡片展开 / 收起，图能用的地方变了：朝向重新定，要换就和卡片一起转过去 */
    if (sel && sel.kind === 'rt') viz.focusOn('rt', rtZoom(), RT.cam);
    if (auto) return;      /* 自动收起 / 展开：不抢焦点 */
    foldUser = true;
    if (padAnim && hold != null) padAnim.hold = C.clamp(+hold, 0, 1);
    /* 焦点跟过去，但不许滚动页面：展开的这一刻卡片还在右边界外面，浏览器会为了露出焦点把整个内容区横着滚过去 */
    try { (f ? $('sideOpen') : $('sideFold')).focus({ preventScroll: true }); } catch (e) { /* 测试环境没有焦点 */ }
  }
  $('sideFold').innerHTML = ico('panel-right', 16);
  $('camBtn').addEventListener('click', function () { if (sel) setSel(null); else { NAV.vx = NAV.vy = NAV.zl = 0; viz.resetView(true); dirty = true; } });
  $('sideOpen').innerHTML = '<span class="ico">' + ico('panel-right', 16) + '</span>对话';
  $('tabChat').addEventListener('click', function () { setTab('chat'); });
  $('tabMat').addEventListener('click', function () { setTab('mat'); });
  $('sideFold').addEventListener('click', function () { setFold(true); });
  $('sideOpen').addEventListener('click', function () { setFold(false); });
  buildMat();
  var initialOutline = OLX.snapshot().current;
  if (saved) {
    OLX.restore(saved.outline);
    syncOutlineGraph(saved.outline.confirmed ? OLX._state() : initialOutline);
    var restored = restoreTimeline(saved);
    tl = restored.timeline;
    T = C.clamp(restored.time, 0, tl.end);
  } else {
    syncOutlineGraph(initialOutline);
    if (launch?.agentVisualization === 'outline-example') {
      OLX.gate('ask'); OLX.gate('confirm'); jumpTo('outline', .68);
    }
  }
  buildDock();
  buildSide();
  if (hasRoundtable) { buildCrew(); buildTalk(); }
  else { $('crew').remove(); $('talk').remove(); }
  buildOuts();
  wideSet = stage.getBoundingClientRect().width >= 320; wideNow = WIDE_AUTO && wideSet && wantWide(); mkViz();
  /* 无限画布：拖动平移（松手以后带着惯性再滑一段），滚轮缩放（分几帧平滑走完，对准鼠标），双击或点“回到跟随”滑回自动取景。
     鼠标不用正好压在点上：离哪个点近（26 像素以内）就算指着它——悬停、点击都认；鼠标的位置也交给画布（视差、附近的点微微亮） */
  (function () {
    var drag = null, tr = [];
    function free(t) { return !nodeOf(t) && !(t.closest && t.closest('.stats,.now,.cambtn,.outs,.talk')); }
    function near(x, y) {      /* 离鼠标最近的、能点的点 */
      var best = null, bd = 26 * 26, id, p, d, nd;
      for (id in P) { p = P[id]; nd = ND[id]; if (!p || !nd || !nd.c.shown || nd.kind === 'cap' || nd.kind === 'core') continue; d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y); if (d < bd) { bd = d; best = id; } }
      return best;
    }
    function unMag(clear) { if (MAG == null) return; MAG = null; stage.removeAttribute('data-near'); if (clear && hov.from === 'net') { setHov(null, null, null, null); hideTip(); } }
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, id, seg;
      PTR.x = x; PTR.y = y; PTR.on = !reduce && e.pointerType !== 'touch'; dirty = true;
      if (drag || nodeOf(e.target)) return unMag(false);      /* 正在拖，或者鼠标本来就压在一个点上（那个点自己会响应） */
      if (!free(e.target)) return unMag(true);
      id = near(x, y);
      if (id === MAG && hov.node === id && hov.from === 'net') return;
      if (!id) return unMag(true);
      MAG = id; stage.setAttribute('data-near', '');
      seg = segFor(id); setHov(null, id, 'net', seg ? seg.ev.id : null); showTip(id);
    });
    stage.addEventListener('pointerleave', function () { PTR.on = false; dirty = true; unMag(true); });
    stage.addEventListener('pointerdown', function (e) {
      if (!free(e.target)) return;
      NAV.vx = NAV.vy = 0;
      var r0 = stage.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, m: false, near: MAG || near(e.clientX - r0.left, e.clientY - r0.top) }; tr = [[e.timeStamp || 0, e.clientX, e.clientY]];      /* 触屏没有“先靠近”这一步：按下的那一刻再找一次 */
      stage.classList.add('grabbing');
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!drag.m && Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) < 4) return;      /* 手抖的那一两个像素不算拖 */
      if (!drag.m) { unMag(true); }
      viz.pan(e.clientX - drag.x, e.clientY - drag.y); drag.x = e.clientX; drag.y = e.clientY; drag.m = true;
      tr.push([e.timeStamp || 0, e.clientX, e.clientY]); if (tr.length > 6) tr.shift();
      dirty = true;
    });
    function up(e) {
      var a, b, s;
      if (!drag) return;
      if (!drag.m) { if (drag.near && ND[drag.near] && ND[drag.near].c.shown) activate(drag.near); else if (sel) setSel(null); }      /* 没拖动：点在一个点附近 = 点它；点在空白处 = 退出下钻 */
      else if (!reduce && tr.length > 1) {      /* 松手：按最后这一小段的速度接着滑 */
        a = tr[0]; b = tr[tr.length - 1]; s = (b[0] - a[0]) / 1000;
        if (s > .012 && (e.timeStamp || 0) - b[0] < 70) { NAV.vx = C.clamp((b[1] - a[1]) / s, -2400, 2400); NAV.vy = C.clamp((b[2] - a[2]) / s, -2400, 2400); if (NAV.vx * NAV.vx + NAV.vy * NAV.vy < 140 * 140) NAV.vx = NAV.vy = 0; }
      }
      drag = null; stage.classList.remove('grabbing'); dirty = true;
    }
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    stage.addEventListener('wheel', function (e) { var r = stage.getBoundingClientRect(); if (e.target.closest && e.target.closest('.talk')) return;      /* 在圆桌对话里滚动，是翻对话，不是缩放画面 */
      e.preventDefault(); NAV.vx = NAV.vy = 0;
      if (reduce) viz.zoom(Math.exp(-e.deltaY * .0015), e.clientX - r.left, e.clientY - r.top);
      else { NAV.zl = C.clamp(NAV.zl - e.deltaY * (e.deltaMode ? .05 : .0015), -1.4, 1.4); NAV.ax = e.clientX - r.left; NAV.ay = e.clientY - r.top; }
      dirty = true; }, { passive: false });
    stage.addEventListener('dblclick', function (e) { if (free(e.target) && MAG == null) { NAV.vx = NAV.vy = NAV.zl = 0; viz.resetView(true); dirty = true; } });
  })();
  resize();
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  window.requestAnimationFrame(frame);
})();
