(() => {
  'use strict';
  const businessCategories = ["产业分析", "市场分析", "技术研判", "企业对标", "政策研究", "创新资源", "战略决策"];
  const catalog = [
    {icon:"./icons/skills/strategy.svg?v=166baf923de5", id:"strategy", tab:"业务", name:"战略选项比较", legacyName:"战略分析", description:"把模糊方向问题转化为可比较的战略选项，呈现评价维度、推荐理由、替代方案与实施条件", scope:"EOS 技能", category:"战略决策", updated:"2026-10-28", usage:6800, creator:"EOS Skill · 战略选项与路径比选", tags:["赛道选择", "多方案比较"]},
    {icon:"./icons/skills/industry.svg", id:"industry", tab:"业务", name:"产业链与七链分析", legacyName:"产业研究", description:"梳理产业链结构、关键环节与竞争格局，识别产业发展阶段、增长机会与布局重点", scope:"EOS 技能", category:"产业分析", updated:"2026-10-26", usage:5400, creator:"EOS Skill · 产业研究与七链分析", tags:["产业链分析", "七链结论"]},
    {icon:"./icons/skills/technology.svg", id:"technology", tab:"业务", name:"技术路线识别", legacyName:"技术研判", description:"围绕技术路线、成熟度与应用场景展开研判，梳理发展趋势、关键瓶颈与落地条件", scope:"EOS 技能", category:"技术研判", updated:"2026-10-22", usage:2700, creator:"EOS Skill · 技术路线与成熟度分析", tags:["技术路线", "成熟度"]},
    {icon:"./icons/skills/policy.svg", id:"policy", tab:"业务", name:"政策匹配与比对", legacyName:"政策分析", description:"梳理政策目标、支持方向与约束条件，比较政策工具及其对产业和项目的影响", scope:"EOS 技能", category:"政策研究", updated:"2026-10-29", usage:4600, creator:"EOS Skill · 政策匹配与区域指标", tags:["政策比对", "区域适配"]},
    {icon:"./icons/skills/evidence.svg", id:"evidence", tab:"业务", name:"引用核验", legacyName:"证据核验", description:"核对数据、事实与引用来源，梳理证据链，标记口径差异、信息缺口与待核验项", scope:"通用技能", category:"创新资源", updated:"2026-11-02", usage:8200, creator:"通用 Skill · 证据质量与引用审查", tags:["数据溯源", "质量检查"]},
    {icon:"./icons/skills/argument.svg", id:"argument", tab:"业务", name:"观点结构化", legacyName:"观点论证", description:"围绕核心观点组织论据与推理，检查论证逻辑，补充反例、边界条件与替代解释", scope:"EOS 技能", category:"战略决策", updated:"2026-10-24", usage:3100, creator:"EOS Skill · 观点结构化论证", tags:["反方校验", "假设边界"]},
    {icon:"./icons/skills/writing.svg", id:"writer", tab:"业务", name:"报告结构编排", legacyName:"报告写作", description:"根据研究目标组织报告结构，整合分析与证据，形成层次清晰、表达一致的报告草稿", scope:"通用技能", category:"战略决策", updated:"2026-11-01", usage:12400, creator:"通用 Skill · 结构化研究写作", tags:["报告结构", "表达优化"]},
    {icon:"./icons/skills/deep-research.svg?v=dcec43c3e2e2", id:"deep-research", tab:"业务", name:"深度研究编排", description:"拆解研究问题，安排多源检索、交叉验证与结论合并，适合产业和技术专题研究。", scope:"通用技能", category:"产业分析", updated:"2026-11-03", usage:18400, creator:"通用 Skill · 多源研究工作流", tags:["研究计划", "证据合并"]},
    {
      icon:"./icons/skills/industry.svg", id:"market-analysis", tab:"业务", name:"市场规模与增长分析", category:"市场分析",
      description:"比较市场规模、增速与细分市场份额，标出影响估算的关键假设。", scope:"业务技能",
      updated:"2026-12-14", usage:0, creator:"研究工作台", tags:["市场分析"],
      detail:{
        summary:"比较市场规模、增速与细分市场份额，标出影响估算的关键假设。",
        examples:["对比近五年各细分市场的规模与增速。", "根据销量和均价测算市场规模，注明统计口径。"],
        scenarios:[["市场测算","核对销量与价格口径"], ["增速比较","拆分年度变化"], ["需求判断","识别增长来源"]]
      }
    },
    {
      icon:"./icons/skills/strategy.svg", id:"enterprise-benchmark", tab:"业务", name:"重点企业对标分析", category:"企业对标",
      description:"对比企业的产品布局、经营表现和技术能力，定位关键差距。", scope:"业务技能",
      updated:"2026-12-14", usage:0, creator:"研究工作台", tags:["企业对标"],
      detail:{
        summary:"对比企业的产品布局、经营表现和技术能力，定位关键差距。",
        examples:["选取三家同行，比较其核心产品与客户结构。", "依据公开年报对比重点企业的研发投入。"],
        scenarios:[["标杆筛选","选择可比企业"], ["业务比较","对照产品结构"], ["差距识别","分析竞争能力"]]
      }
    },
    {
      icon:"./icons/skills/technology.svg", id:"research-network", tab:"业务", name:"产学研合作网络分析", category:"创新资源",
      description:"从联合项目、论文和专利识别研究团队、合作机构与成果转化线索。", scope:"业务技能",
      updated:"2026-12-14", usage:0, creator:"研究工作台", tags:["创新资源"],
      detail:{
        summary:"从联合项目、论文和专利识别研究团队、合作机构与成果转化线索。",
        examples:["梳理该领域高校与企业的合作网络。", "根据联合专利和科研项目列出潜在合作团队。"],
        scenarios:[["团队发现","识别核心成员"], ["合作梳理","核验共同成果"], ["资源匹配","筛选合作机构"]]
      }
    },
    // 以下五项对应技能包 T03–T07（企业布局 / 技术创新 / 科研力量 / 政策环境 / 区域布局）
    {
      icon:"./icons/skills/strategy.svg", id:"enterprise-layout-analyze", tab:"业务", name:"企业布局研究", category:"企业对标",
      description:"从产业链视角识别各环节的布局企业，给出上中下游分布、企业画像、五档产业化进展、强中弱分级与企业 Top-N", scope:"业务技能",
      updated:"2026-12-24", usage:0, creator:"研究工作台", tags:["企业布局", "对标筛选"],
      detail:{
        summary:"输入一个产业和地域，识别链上各环节的主要企业，输出节点—企业对应、上中下游布局、企业画像、五档产业化进展、强/中/弱关联分级与企业 Top-N。用于战略咨询报告的「企业布局」章节；不做单企业画像，不涉及链结构、政策和市场规模。",
        examples:[
          "固态电池产业链上有哪些企业在布局？",
          "固态电池各环节的代表企业分别是谁，谁布局得最深？",
          "深圳固态电池产业的企业格局怎么样，给我 Top-N 并分强中弱"
        ],
        scenarios:[["企业布局章节","摸清某链各环节有哪些玩家、谁布局深"], ["对标企业筛选","按强中弱分级列出值得对标的企业 Top-N"], ["区域研究联动","企业清单与分级可被区域产业布局研究直接引用"]]
      }
    },
    {
      icon:"./icons/skills/technology.svg", id:"gkx-technology-innovation-analyze", tab:"业务", name:"技术创新研究", category:"技术研判",
      description:"基于论文、专利、项目数据研判技术或产业的发展现状、趋势、技术路线与地区比较，识别优势与短板", scope:"业务技能",
      updated:"2026-12-24", usage:0, creator:"研究工作台", tags:["技术趋势", "地区比较"],
      detail:{
        summary:"查技术、行业或产业的发展现状、趋势、技术路线、地区比较与优短板，数据来自论文、专利和项目。整体研究先加载本技能再加载「科研力量研究」，产出固定八章报告；单项问题可单独使用。纯概念解释、行情和购买建议不触发。",
        examples:[
          "固态电池技术近五年的发展现状和趋势怎么样？",
          "深圳和上海在固态电池技术上谁更有优势，短板在哪？",
          "固态电池的技术路线有哪些？近五年专利数量走势如何？"
        ],
        scenarios:[["技术现状与趋势","写「技术现状与趋势」章节，用论文、专利、项目数据支撑判断"], ["城市间对比","比较不同城市的技术优势与短板，追问「那另一个城市呢」可接着比"], ["八章综合研究","与科研力量研究联动，产出技术 + 人才的八章综合报告"]]
      }
    },
    {
      icon:"./icons/skills/deep-research.svg", id:"gkx-research-strength-analyze", tab:"业务", name:"科研力量研究", category:"创新资源",
      description:"查技术领域的高校、机构、专家与合著关系，比较机构累计论文数，核对个人学术力、产业力、潜力与成果", scope:"业务技能",
      updated:"2026-12-24", usage:0, creator:"研究工作台", tags:["科研实力", "人才尽调"],
      detail:{
        summary:"查技术领域里的高校、机构、专家、作者与合著关系，比较机构累计论文数，核对个人档案、学术力、产业力、潜力和成果。整体研究由「技术创新研究」发起并共享范围，单项问题可独立使用。",
        examples:[
          "固态电池领域有哪些高校和科研机构在研究？",
          "比较清华大学和上海交大在固态电池方向的累计论文数。",
          "查某位专家的学术力、产业力和潜力指标，以及合作者有哪些。"
        ],
        scenarios:[["合作资源寻找","找合作高校、专家与团队，产学研对接前先摸底"], ["科研实力评估","比较机构与团队的论文产出，对标机构实力"], ["人才尽调","人才引进前核对个人档案、指标与合著网络"]]
      }
    },
    {
      icon:"./icons/skills/policy.svg", id:"policy-environment-compare", tab:"业务", name:"产业政策环境对比", category:"政策研究",
      description:"检索产业在时间窗与区域内的政策，产出政策清单与层级 × 城市 × 维度对比矩阵，可选做政策—企业适用匹配", scope:"业务技能",
      updated:"2026-12-24", usage:0, creator:"研究工作台", tags:["政策对比", "政策匹配"],
      detail:{
        summary:"检索指定产业在时间窗与区域内的政策，产出政策清单、层级 × 城市 × 维度对比矩阵，可选做政策—企业适用匹配。用于产业研究报告的「政策环境」章节；层级只取原始分级，「未检索到」不等于「无政策」。不做链结构、企业布局、市场规模与综合趋势。",
        examples:[
          "固态电池产业有哪些相关政策？",
          "大湾区各市对固态电池的支持政策如何对比？",
          "某企业是否适用深圳市的这项固态电池政策？"
        ],
        scenarios:[["政策环境章节","梳理政策清单，写产业研究的「政策环境」章节"], ["城市政策对比","横向比较各城市支持力度，默认大湾区 11 市、重点深圳，可改"], ["政策适用匹配","判断某企业能享受哪些政策，给出政策—企业匹配表"]]
      }
    },
    {
      icon:"./icons/skills/industry.svg", id:"industry-region-layout-analyze", tab:"业务", name:"区域产业布局研究", category:"产业分析",
      description:"从地域视角看产业在哪些省市聚集，产出企业分布、项目落地、政策分布与区域发展特点，支持区域对标与选址评估", scope:"业务技能",
      updated:"2026-12-24", usage:0, creator:"研究工作台", tags:["区域布局", "选址评估"],
      detail:{
        summary:"输入产业主题与地域范围，产出重点省市产业布局、企业分布、项目落地分布、政策分布与区域发展特点。企业清单与分级引用「企业布局研究」不重算，不做市场规模。研发机构与生产基地所在地暂无数据源、项目省份字段未填，相关部分会标注「无法分析」。",
        examples:[
          "固态电池产业在国内哪些省市聚集？",
          "大湾区固态电池产业发展情况怎么样，和长三角对比如何？",
          "固态电池相关的产业项目都落在哪些省？"
        ],
        scenarios:[["区域产业布局章节","写战略咨询报告的「区域产业布局」章节"], ["选址与落地评估","看企业、项目、政策在各地的分布，辅助选址判断"], ["区域对标分析","比较大湾区与长三角等区域的发展特点"]]
      }
    },

    {icon:"./icons/skills/strategy.svg?v=166baf923de5", id:"method-pestel", tab:"方法论", name:"PESTEL 宏观环境分析", description:"系统梳理政治、经济、社会、技术、环境与法律六维变量，识别中长期趋势与政策窗口", scope:"方法论技能", category:"环境扫描与预测", updated:"2026-11-12", usage:6120, creator:"战略方法论 · 宏观环境扫描", tags:["宏观趋势", "政策环境"]},
    {icon:"./icons/skills/strategy.svg?v=166baf923de5", id:"method-scenario", tab:"方法论", name:"情景规划与趋势推演", description:"围绕关键不确定性构建多情景演化路径，制定触发信号、风险预案与弹性应对策略", scope:"方法论技能", category:"环境扫描与预测", updated:"2026-11-10", usage:4380, creator:"战略方法论 · 中长期推演", tags:["多情景推演", "不确定性"]},
    {icon:"./icons/skills/industry.svg", id:"method-five-forces", tab:"方法论", name:"波特五力竞争分析", description:"评估行业进入壁垒、替代威胁与上下游议价能力，判断赛道长期盈利结构与护城河", scope:"方法论技能", category:"行业与竞争结构", updated:"2026-11-14", usage:7850, creator:"战略方法论 · 竞争结构分析", tags:["竞争格局", "进入壁垒"]},
    {icon:"./icons/skills/industry.svg", id:"method-value-chain", tab:"方法论", name:"价值链与利润池拆解", description:"拆解产业核心增值环节与利润分布，识别高附加值卡位点与产业链成本优化空间", scope:"方法论技能", category:"行业与竞争结构", updated:"2026-11-09", usage:5190, creator:"战略方法论 · 价值链分析", tags:["价值链", "利润池"]},
    {icon:"./icons/skills/strategy.svg?v=166baf923de5", id:"method-bcg", tab:"方法论", name:"波士顿矩阵（BCG）组合分析", description:"按市场增速与相对份额划分业务象限，优化资源投入节奏、重点培育与梯队退出策略", scope:"方法论技能", category:"增长与组合", updated:"2026-11-11", usage:4920, creator:"战略方法论 · 业务组合管理", tags:["业务组合", "资源配置"]},
    {icon:"./icons/skills/strategy.svg?v=166baf923de5", id:"method-ansoff", tab:"方法论", name:"安索夫增长矩阵", description:"从市场渗透、产品开发、市场拓展与多元化四维路径设计中长期增长引擎与风险边界", scope:"方法论技能", category:"增长与组合", updated:"2026-11-08", usage:3760, creator:"战略方法论 · 增长路径设计", tags:["增长战略", "市场拓展"]},
    {icon:"./icons/skills/argument.svg", id:"method-swot", tab:"方法论", name:"SWOT-TOWS 战略组合", description:"整合内外部优劣势与机会威胁，交叉推演可落地的 SO/WO/ST/WT 战略行动方案", scope:"方法论技能", category:"综合诊断", updated:"2026-11-15", usage:8420, creator:"战略方法论 · 综合诊断推演", tags:["优劣势分析", "行动组合"]},
    {icon:"./icons/skills/argument.svg", id:"method-7s", tab:"方法论", name:"麦肯锡 7S 协同诊断", description:"围绕战略、结构、制度、风格、员工、技能与共同价值观评估组织系统一致性与短板", scope:"方法论技能", category:"综合诊断", updated:"2026-11-06", usage:3290, creator:"战略方法论 · 系统一致性诊断", tags:["组织诊断", "战略协同"]},
    {icon:"./icons/skills/technology.svg", id:"method-trl", tab:"方法论", name:"技术成熟度（TRL）评估", description:"按 1–9 级标准判定关键技术工程化与商业化阶段，识别中试放大与产业化核心瓶颈", scope:"方法论技能", category:"科技评估", updated:"2026-11-16", usage:5640, creator:"战略方法论 · 科技成果评估", tags:["TRL分级", "成果转化"]},
    {icon:"./icons/skills/technology.svg", id:"method-scurve", tab:"方法论", name:"技术生命周期与 S 曲线", description:"定位技术处于萌芽、成长、成熟或替代拐点，辅助研发投入节奏与技术路线切换决策", scope:"方法论技能", category:"科技评估", updated:"2026-11-07", usage:4150, creator:"战略方法论 · 技术演进研判", tags:["S曲线", "技术拐点"]},
    {icon:"./icons/skills/writing.svg", id:"method-blm", tab:"方法论", name:"BLM 业务领先模型", description:"打通战略意图、市场洞察、创新焦点到关键任务与组织支撑的战略规划到执行闭环", scope:"方法论技能", category:"组织与执行", updated:"2026-11-13", usage:6490, creator:"战略方法论 · 战略到执行", tags:["战略解码", "执行闭环"]},
    {icon:"./icons/skills/writing.svg", id:"method-okr", tab:"方法论", name:"OKR 与战略解码", description:"将中长期战略目标逐层拆解为可衡量的关键结果、阶段里程碑与跨部门责任矩阵", scope:"方法论技能", category:"组织与执行", updated:"2026-11-05", usage:4710, creator:"战略方法论 · 目标拆解", tags:["目标管理", "关键结果"]},
    {icon:"./icons/skills/policy.svg", id:"method-digital", tab:"方法论", name:"数字化成熟度评估", description:"从数据底座、业务流程、智能应用与治理机制四维评估企业数字化转型阶段与跃迁路径", scope:"方法论技能", category:"企业转型与运营", updated:"2026-11-14", usage:5310, creator:"战略方法论 · 转型评估", tags:["数字化转型", "能力评估"]},
    {icon:"./icons/skills/evidence.svg", id:"method-lean", tab:"方法论", name:"精益运营与降本增效", description:"识别端到端运营流程中的瓶颈与浪费环节，输出量化提效指标、优先级与成本优化清单", scope:"方法论技能", category:"企业转型与运营", updated:"2026-11-04", usage:3980, creator:"战略方法论 · 运营优化", tags:["精益管理", "降本增效"]}
  ];
  // Earlier drafts stored the original display names. Resolve them to the same skill IDs.
  const byName = new Map();
  for (const skill of catalog) {
    byName.set(skill.name, skill);
    if (skill.legacyName) byName.set(skill.legacyName, skill);
  }

  function validTaskSkills(names) {
    if (!Array.isArray(names)) return [];
    return [...new Set(names.map(name => byName.get(name)?.name).filter(Boolean))];
  }

  function taskSkillFields(names, saved) {
    const skills = validTaskSkills(names);
    const skillSnapshots = skills.map(name => {
      const skill = byName.get(name);
      const previous = Array.isArray(saved) && saved.find(item =>
        item?.skill_id === skill.id && item.version && item.source);
      if (previous) return {...previous, name};
      return {skill_id:skill.id, name, version:skill.updated, source:skill.scope};
    });
    return {skills, skillSnapshots};
  }

  window.WorkbenchSkills = {catalog, businessCategories, validTaskSkills, taskSkillFields};
})();
