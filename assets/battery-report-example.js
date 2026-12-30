/* 第二份示例报告：固态电池产业发展研究。和低空物流那份放在一起，用来看对抗审查的四种结论。
   只接在 session-example.js 后面，不改它：第一次打开时两份一起放进「最近报告」；以前打开过的也会补上这一份，删掉以后不再加回来。 */
(() => {
  'use strict';
  const base = window.workbenchExample;
  if (!base) return;
  const id = 'sample-battery-reading';
  const run = 'battery-reading-v3';   // 正文改了就换一个值，浏览器里存着的旧示例会换成新的
  const seenKey = 'gkx-writing-prototype:battery-example';

  function chapter(title, skill, question, children, methods = {}) {
    return {
      title, body: '', writingInstructions: '本章回答：' + question,
      skills: [skill], children, childSkills: children.map(name => methods[name] ? [methods[name]] : [])
    };
  }
  const prompt = [
    '固态电池产业发展研究',
    '请为企业管理层识别固态电池产业化机会与技术瓶颈。以中国为主，兼顾国外，分别分析半固态与全固态电池。',
    '回看近五年，展望至 2030 年。资料缺失时注明可判断范围和证据缺口。'
  ].join('\n');
  const outlineRows = [
    chapter('固态电池产业发展概述', '深度研究编排', '两类电池的研究边界如何界定？',
      ['基本概念及分类', '细分种类及区别', '产业发展背景及总体情况'],
      {'产业发展背景及总体情况': 'PESTEL 宏观环境分析'}),
    chapter('产业链全景分析', '产业链与七链分析', '哪些环节制约固态电池量产？',
      ['产业链结构', '上游关键资源、原材料或基础投入', '中游核心产品与服务、关键工艺及配套能力', '下游应用场景及客户需求', '产业链关键环节及技术瓶颈'],
      {'中游核心产品与服务、关键工艺及配套能力': '价值链与利润池拆解'}),
    chapter('产业企业布局', '重点企业对标分析', '国内外企业分别布局了哪些产业链环节？',
      ['产业链主要企业分布', '上游供应企业布局', '中游核心产品与服务提供商布局', '设备、零部件及专业服务企业布局', '国内外重点企业对比']),
    chapter('技术创新与科研布局', '技术路线识别', '各技术路线已完成哪些验证，成熟度如何？',
      ['主要技术路线', '专利申请及技术发展趋势', '论文及科研成果分布', '重点高校、科研机构和人才团队', '重点企业研发进展'],
      {'主要技术路线': '技术成熟度（TRL）评估'}),
    chapter('区域产业布局', '产学研合作网络分析', '企业、项目和科研资源在哪些区域集聚？',
      ['国内重点省市产业布局', '企业及项目分布', '高校及科研机构分布', '重点区域产业发展特点']),
    chapter('产业政策分析', '政策匹配与比对', '不同地区支持产业化的条件有哪些差异？',
      ['国家层面产业政策', '地方产业政策', '政策支持方向', '不同区域政策对比']),
    chapter('市场与产业化进展', '市场规模与增长分析', '哪些企业已实现从中试到量产的转化？',
      ['市场发展情况', '企业产业化进展', '中试及生产项目布局', '国内外产业化进程对比']),
    chapter('产业发展趋势与机会分析', '战略选项比较', '到 2030 年值得关注哪些产业发展机会？',
      ['技术发展趋势', '产业链发展趋势', '重点材料及设备机会', '区域产业发展机会', '产业发展面临的挑战'],
      {'产业链发展趋势': '情景规划与趋势推演', '产业发展面临的挑战': 'SWOT-TOWS 战略组合'}),
    {title:'结语',body:'',children:[],skills:['报告结构编排'],childSkills:[]}
  ];
  const readingChapters = [
    [
      '评估一个项目是否适合试用，首先要分清电池的技术路线、产品形态和验证阶段。三者有一项不同，两份试验结果就可能无法直接比较。',
      '本报告按电解质组成区分半固态和全固态，保留产品说明中的原始称谓。成分未披露的样品单列，暂不归类。准固态样品与全固态样品的测试条件不同，应分别列出。',
      '半固态样品的交付记录可以说明该产品的客户验证进度。要判断全固态路线的成熟度，还需查看对应电芯的界面稳定性和循环测试记录。',
      '回看近五年，应将实验室样品、中试下线、客户验收和重复交付分别记录。同一项目多次公布进展，只计入相应阶段一次。'
    ],
    [
      '从材料到电芯，再到应用验证，每一次交接都可能放大批次差异。优先排查材料批次与失效记录能否一一对应。',
      '上游提供电解质和电极材料，中游完成电芯制备与测试，下游按具体使用条件验证电芯或电池系统。',
      '同一材料的实验室参数接近，批量供货后表现仍可能不同。采购评估应保留批次、检测条件和异常处置记录。',
      '单件合格只能证明该样品达到要求。生产评估还需要看到同一工艺连续运行时的报废、返工和停线记录。',
      '低频备用和高频循环对产品寿命的要求不同。先确定使用场景，再比较可用能量、维护成本与失效后果。首批验证计划覆盖 3 个场景。',
      '如果性能波动集中在某批材料，先追溯供应端。如果异常跨批次重复出现，再核对制造和测试条件。'
    ],
    [
      '筛选合作方时，可把企业分成提供材料、制造电芯和承担验证的主体。企业自述和客户验收意见应当分开保存。',
      '按项目和生产地点归集记录，可以减少集团总部、子公司和同一条产线重复计入的情况。示例样本共 20 家企业，其中材料企业 8 家、电芯企业 7 家、设备企业 6 家。',
      '上游供应商若能提供不同批次的检测记录，采购方就能判断样品性能能否在交付时复现。',
      '国内已有企业完成固态电池装车测试，已经具备量产条件。[1]',
      '设备验收要结合目标产品考察稳定运行时间和合格品产出。设备的标称节拍只能作为设计参考。',
      '国内外企业若披露的样品规格、验证场景和交付阶段不同，应分组展示。现有示例资料不足以支持企业排名。'
    ],
    [
      '技术成熟度取决于验证在什么环境下完成。实验室单体测试和客户系统试用只能分别证明各自条件下的表现。',
      '以技术成熟度评估（TRL）记录已通过的测试、验证环境和未覆盖条件。缺少原始测试记录时，保留待核验项，不给出具体等级。',
      '专利申请反映研发布局。申请数量增加时，还需核对技术主题、同族专利及法律状态，才能判断哪些方向值得持续跟踪。示例样本的专利申请由 400 件增至 500 件，增长 20%。',
      '论文中的性能数据只有在样品规格、测试方法和环境接近时才具有可比性。实验室最优结果不宜作为量产承诺。',
      '科研合作可围绕一个可复现的问题展开，例如同一批样品在不同实验室的测试偏差。先约定交叉验证和数据共享条件。',
      '2026 年 8 月，央视网报道了国内首例公开的硫化物全固态电池装车运行。[1]企业披露新样品后，优先跟踪第三方测试和客户复验。后续路线研判只采用能够追溯到具体产品的证据。该电池已通过全工况耐久验证。[1]'
    ],
    [
      '选址时优先考察材料供应、试验条件和客户配合能否缩短一次验证的周期。区域内企业总数无法单独回答这个问题。',
      '国内项目宜按实际试制和生产地点归类。总部所在地仅用于说明组织关系。部分省市的固态电池研发能力全国领先。',
      '签约、在建、试产和交付对应不同阶段。把签约项目单列，可避免高估当前的供应能力。',
      '实验平台与企业同处一地，仍需核对设备是否开放、样品能否受理，以及检测报告能否被目标客户接受。当地检测平台的配套条件国际一流。',
      '对中试团队，测试排期和失效分析能力更重要。进入稳定交付阶段后，供应连续性和售后响应对选址的影响增加。'
    ],
    [
      '政策支持可能降低验证成本。项目是否具备商业可行性，仍取决于产品能否达标、客户是否愿意付费以及实际交付成本。',
      '国家层面的方向性文件可用于识别研究重点。具体项目的适用资格要对照生效文本和申报条件。本节政策文件的检索截止日期为【待补充】。',
      '地方政策应分别核实执行期、申报主体、验收要求与资金兑现进度。未获确认的支持暂不计入现金流。',
      '材料研发、共性测试平台和首批应用支持解决的问题不同。优先匹配当前验证中成本最高、等待最久的环节。',
      '区域间比较应使用相同的项目规模与申报阶段。缺少实施细则时，只列出待核实条件，暂缓测算补贴收益。'
    ],
    [
      '量产判断最容易受到成功案例选择的影响。试用延期、复验失败和客户退出也应进入同一份跟踪记录。',
      '以客户验收且可追溯的实际交付观察需求。框架协议和意向订单另行列示，避免把潜在订单计作已实现收入。',
      '优先核对同一规格产品能否连续交付。若每批都需额外筛选，交付样品合格仍可能伴随较高的单位成本。首批验证计划覆盖 5 个场景。',
      '中试线评估要同时记录投料量、合格品产出、返工和停线原因。设计产能不能直接用于推算销量。示例产线本批交付 2 MWh，上一批交付 1500 kWh。',
      '国内外案例应按相同终端用途和验证阶段比较。现有资料缺少同期连续交付记录，无法据此判定哪一方已领先量产。'
    ],
    [
      '展望 2030 年，建议把扩大投入的时点与可复核的里程碑挂钩。若关键验证延后，采购与扩产计划也应同步调整。据行业机构统计，全固态电池的平均单位成本已连续三年下降。',
      '技术路线图可沿着重复验证、客户试用、连续交付三个阶段推进。第四章尚未验证的性能条件应在进入下一阶段前补齐。',
      '当材料差异成为主要问题时，优先改善批次追溯。若主要损失来自制造波动，工艺稳定性和在线检测更值得先投入。',
      '新增设备的价值可用减少的报废、返工和停线损失衡量。试点应先记录改造前的基准，再比较同类批次。',
      '具备共享测试条件且能获得客户反馈的地区，更适合开展小批验证。扩产选址还需评估供应保障和长期运营成本。',
      '若良率改善依赖额外筛选，或可靠性问题反复出现，应暂停扩大批量，先复核异常原因及整改效果。'
    ],
    [
      '建议管理层先批准边界明确的小批验证计划，约定应用场景、验收标准与退出条件。待连续批次的质量记录、合格品成本和客户复验结果齐备，再单独审议扩产。',
      '固态电池良率达标后，单位成本有望随产量上升逐步下降。',
      '固态电池小批验证的结果，可用于指导后续同类产品的试用安排。'
    ]
  ];

  function build(workspace) {
    const title = '固态电池产业发展研究（示例）', type = '战略分析报告', folderId = 'independent';
    const template = '产业研究报告模板', model = 'GLM 5.2', date = Date.now() - 60000;
    const folder = workspace.folders.find(item => item.id === folderId), project = folder?.name || '独立报告';
    const fields = [
      ['F01','研究主题','固态电池产业发展研究'],
      ['F02','研究目标','识别产业化机会与技术瓶颈，判断试用和扩大生产的条件'],
      ['F03','研究范围','以中国为主，兼顾国外，回看近五年并展望至 2030 年'],
      ['F04','目标读者','企业管理层']
    ].map(([fieldId,name,value]) => ({id:fieldId,name,value,origin:'input',unresolved:null}));
    const outline = window.sessionOutline.normalize(outlineRows);
    const shared = {prompt, type, model, template, skills:[], skillSnapshots:[]};
    const definition = {prompt, consent:true, attachments:[], fields, outline, outlineConfirmed:true, outlineSettings:{title}, template, skills:[], skillSnapshots:[]};
    const state = {phase:'complete', material:{prompt,attachments:[],answers:{},edits:{}}, definition, fields,
      questions:[], history:[], answers:{}, round:0, index:0, executionProgress:100};
    const report = {...shared, id, folderId, project, title, updatedAt:date, progress:100, generated:true, attachments:[], knowledgeFiles:[],
      session:{runId:run, startedAt:date-180000, executionStartedAt:date-120000, executionDurationMs:120000, state, edits:[], historyBefore:[]}};
    report.draft = {...shared, id, title, project, taskDefinition:definition};
    const cite = text => text.replace(/\[(\d+)\]/g,'<button type="button" contenteditable="false" data-source="$1" aria-label="查看来源 $1">$1</button>');
    const html = [
      '<h1>'+title+'</h1>',
      '<h2>核心结论</h2>',
      '<p>完成中试验证的固态电池适合先做小批试用。是否扩大生产，还要看连续多批的良率、单位成本与可靠性。</p>',
      '<p>试用前，企业与客户应共同确认目标工况、安全要求和退出条件。若既有验证未覆盖目标工况，先补做验证，再决定是否交付试用。'+cite('[1]')+'</p>',
      '<p>国内企业公布的固态电池样品逐年增多，因此产业化瓶颈已基本解决。</p>',
      '<p>多数下游客户愿意为固态电池更高的安全性能支付溢价。</p>',
      '<p>硫化物全固态电池已有公开的装车运行实例，可作为跟踪路线进展的参考。'+cite('[1]')+'</p>'
    ];
    outline.forEach((item,index) => {
      const [lead,...paragraphs] = readingChapters[index];
      html.push('<h2>'+item.title+'</h2>','<p>'+lead+'</p>');
      // 没有小节的章节（结语），其余段落直接接在后面
      if (!item.children.length) paragraphs.forEach(text => html.push('<p>'+cite(text)+'</p>'));
      item.children.forEach((heading,i) => html.push('<h3>'+heading+'</h3>','<p>'+cite(paragraphs[i])+'</p>'));
    });
    html.push('<blockquote><p>本示例用于演示研究判断与审查。未接入企业实测数据，正文中的数量、占比和部分表述是为演示审查而设，文中的建议不代表对具体项目的评级或投资意见。</p></blockquote>');
    const sampleSources = [{
      id: '1',
      title: '硫化物全固态电池实车测试告捷',
      location: '央视网 · 公开报道摘录（2026-08-05）',
      excerpt: '这是国内首次公开报道的硫化物全固态电池装车运行实例，标志着这一前沿技术向车载应用迈出了关键的“第一步”。但摘要未提供连续多批良率、成本和全工况耐久复验记录。'
    }];
    report.publishedReport = {
      title, html:html.join('\n'), outline, type, revision:run, date, qualityStartedAt:date,
      steps:window.sessionOutline.writingSteps(definition), history:window.sessionReports.historyFor(report,state),
      sources:sampleSources.map(source => source.title), sourceDetails:sampleSources
    };
    return {report, folders:folder ? workspace.folders : [...workspace.folders,{id:folderId,name:project}]};
  }
  const seen = () => { try { return localStorage.getItem(seenKey) === run; } catch { return true; } };
  function add(workspace) {
    const current=workspace.reports.find(row=>row.id===id);
    if (current?.session?.runId===run || seen()) return workspace;
    // 示例更新不覆盖已保存的正文、用户版本，也不重新添加已删除的示例。
    try {
      if (!current && localStorage.getItem(seenKey)) return workspace;
      if (current) {
        const key=JSON.stringify([id,current.publishedReport?.revision || current.session?.runId]);
        const versions='gkx-writing-detail:versions:v1:'+key+':';
        if (localStorage.getItem('gkx-writing-detail:draft:v1:'+key)!==null ||
            localStorage.getItem(versions+'versions') || localStorage.getItem(versions+'versionTitles')) return workspace;
      }
    } catch { return workspace; }
    const {report, folders} = build(workspace);
    if (current) return {...workspace,reports:workspace.reports.map(row=>row===current?
      {...row,publishedReport:report.publishedReport,session:{...row.session,runId:run}}:row)};
    return {...workspace, folders, reports:[report, ...workspace.reports.filter(row => row.id !== id)]};
  }

  window.workbenchExample = {
    ...base,
    addTo: workspace => add(base.addTo(workspace)),
    prepareHistory(workspace) {
      const ready = add(base.prepareHistory(workspace));
      if (ready.reports.some(row => row.id === id)) try { localStorage.setItem(seenKey, run); } catch {}
      return ready;
    }
  };
})();
