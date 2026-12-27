// 指标定义来自《高端智库报告工作台4.0_首页重做版v1.0》。
const metrics = [
  {
    "id": "1",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "本年新增论文数",
    "purpose": "统计周期内作者本年度新增发表的论文数量",
    "definition": "统计周期内作者本年度新增发表的论文数量",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 3 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "2",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "发表论文数",
    "purpose": "专家累计发表的学术论文总数量，衡量学术产出规模",
    "definition": "专家累计发表的学术论文总数量，衡量学术产出规模",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 4 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "3",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "近三年已收录论文",
    "purpose": "近三年时间范围内，该专家名下收录的有效论文去重数量",
    "definition": "近三年时间范围内，该专家名下收录的有效论文去重数量",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 3 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "4",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "近五年论文数",
    "purpose": "该专家近五年时间区间内产出的论文总数量",
    "definition": "该专家近五年时间区间内产出的论文总数量",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 3 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "5",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "论文",
    "purpose": "该人才在系统内已收录的科研论文总数量",
    "definition": "该人才在系统内已收录的科研论文总数量",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 4 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "6",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "论文数",
    "purpose": "当前筛选范围内人才关联的论文总数量",
    "definition": "当前筛选范围内人才关联的论文总数量",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 4 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "7",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "论文总数",
    "purpose": "该作者在当前分析任务范围内的全部发表论文数量",
    "definition": "该作者在当前分析任务范围内的全部发表论文数量",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 4 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "8",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "期刊 / 会议论文总数",
    "purpose": "任务范围内作者的期刊论文、会议论文总条数",
    "definition": "任务范围内作者的期刊论文、会议论文总条数",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者论文关联信息；英文论文信息",
    "tables": "dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）",
    "notes": "依赖的 2 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar_paper_relation），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "9",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "人才论文数",
    "purpose": "人才在统计窗口内公开发表的论文数量，按 paper_id 去重",
    "definition": "人才在统计窗口内公开发表的论文数量，按 paper_id 去重；同一论文被多来源重复采集只计 1 篇，剔除撤稿、预印本未正式发表及质量状态「不可用」的记录。",
    "system": "最终输出模板（科技专题）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 4 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "10",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "通讯作者论文数",
    "purpose": "专家以通讯作者身份发表的论文数量，体现学术主导能力",
    "definition": "专家以通讯作者身份发表的论文数量，体现学术主导能力",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "英文论文作者信息；中文论文作者信息",
    "tables": "dwd_en_author（外文论文作者详情信息）；dwd_zh_author（中文论文-作者信息）",
    "notes": "依赖的 2 类实体在 dwd 层均有对应表（dwd_en_author、dwd_zh_author），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "11",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "学者分阶段产出增长（近3年对比）",
    "purpose": "学者分阶段产出增长（近3年对比）：量学者论文产出的阶段性变化，统计范围为近3年（2023-2025）与前3年（2020-",
    "definition": "学者分阶段产出增长（近3年对比）：量学者论文产出的阶段性变化，统计范围为近3年（2023-2025）与前3年（2020-2022）两窗口的年度论文产出，按人才×年聚合不去重。",
    "system": "科技展示系统",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者论文关联信息",
    "tables": "dwd_scholar_paper_relation（科技人才-学者论文关系）",
    "notes": "按 `year` 汇总 2023–2025 与 2020–2022 论文数，算阶段增长率与个体升降分布。"
  },
  {
    "id": "12",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "学者论文质量分（期刊层次加权）",
    "purpose": "衡量学者论文集的总体质量水平，统计对象为其名下论文（剔除撤稿与副文本记录）",
    "definition": "衡量学者论文集的总体质量水平，统计对象为其名下论文（剔除撤稿与副文本记录）；期刊分区加权口径尚无数据支撑，可交付核心期刊覆盖率或篇均学科归一化影响力两条替代口径。",
    "system": "科技展示系统",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者论文关联信息；英文论文信息；中文论文信息；英文期刊信息；中文期刊信息",
    "tables": "dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）；dwd_en_journal（外文期刊详情信息）；dwd_zh_journal（中文期刊详情信息）",
    "notes": "可用期刊 `impact_score` 与 `publication_type` 近似；无 Q1–Q4 分区、无 fwci、无撤稿/辅文标记。"
  },
  {
    "id": "13",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "一作 / 通讯论文数量",
    "purpose": "作者作为第一作者或者通讯作者的论文数量",
    "definition": "作者作为第一作者或者通讯作者的论文数量",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "英文论文作者信息；中文论文作者信息",
    "tables": "dwd_en_author（外文论文作者详情信息）；dwd_zh_author（中文论文-作者信息）",
    "notes": "依赖的 2 类实体在 dwd 层均有对应表（dwd_en_author、dwd_zh_author），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "14",
    "topic": "发表论文",
    "category": "成果产出",
    "name": "作者论文数",
    "purpose": "该作者产出的相关论文总篇数，网络图节点大小以此为依据",
    "definition": "该作者产出的相关论文总篇数，网络图节点大小以此为依据",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息；英文论文信息；中文论文信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）；dwd_en_paper（外文论文详情信息）；dwd_zh_paper（中文论文详情信息）",
    "notes": "依赖的 4 类实体在 dwd 层均有对应表（dwd_en_paper、dwd_scholar、dwd_scholar_paper_relation、dwd_zh_paper），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "15",
    "topic": "引用论文",
    "category": "成果产出",
    "name": "年度获引次数",
    "purpose": "该专家近五年论文累计被引用总次数",
    "definition": "该专家近五年论文累计被引用总次数",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "英文论文被引信息；中文论文被引信息",
    "tables": "dwd_en_paper_cited_by_info（外文论文被引用信息）；dwd_zh_paper_citation（中文论文被引用信息）",
    "notes": "依赖的 2 类实体在 dwd 层均有对应表（dwd_en_paper_cited_by_info、dwd_zh_paper_citation），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "16",
    "topic": "引用论文",
    "category": "成果产出",
    "name": "人才论文引用数",
    "purpose": "人才发表论文在统计截止时间前的累计被引用次数",
    "definition": "人才发表论文在统计截止时间前的累计被引用次数；按被引论文去重后汇总，自引用是否计入须在指标定义卡中固化，同一引用记录不重复计数。",
    "system": "最终输出模板（科技专题）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；英文论文被引信息；中文论文被引信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_en_paper_cited_by_info（外文论文被引用信息）；dwd_zh_paper_citation（中文论文被引用信息）",
    "notes": "依赖的 3 类实体在 dwd 层均有对应表（dwd_en_paper_cited_by_info、dwd_scholar、dwd_zh_paper_citation），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "17",
    "topic": "引用论文",
    "category": "成果产出",
    "name": "学者总被引次数",
    "purpose": "学者论文的累计被引次数",
    "definition": "学者论文的累计被引次数。",
    "system": "科技展示系统",
    "entity": "人才",
    "relatedEntity": "人才、论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息",
    "tables": "dwd_scholar（科技人才-学者信息表）",
    "notes": "`citation_nums` 直接读；指定时间窗需 relation 的 `year`+`citations` 重算。"
  },
  {
    "id": "18",
    "topic": "引用论文",
    "category": "成果产出",
    "name": "总引用数",
    "purpose": "专家所有论文累计被引用的总次数，反映学术成果影响力",
    "definition": "专家所有论文累计被引用的总次数，反映学术成果影响力",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；英文论文被引信息；中文论文被引信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_en_paper_cited_by_info（外文论文被引用信息）；dwd_zh_paper_citation（中文论文被引用信息）",
    "notes": ""
  },
  {
    "id": "19",
    "topic": "引用论文",
    "category": "成果产出",
    "name": "作者引用量",
    "purpose": "该作者在当前主题下文献的总被引次数",
    "definition": "该作者在当前主题下文献的总被引次数",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；英文论文被引信息；中文论文被引信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_en_paper_cited_by_info（外文论文被引用信息）；dwd_zh_paper_citation（中文论文被引用信息）",
    "notes": "依赖的 3 类实体在 dwd 层均有对应表（dwd_en_paper_cited_by_info、dwd_scholar、dwd_zh_paper_citation），且 person id 齐全，可直接关联计算。"
  },
  {
    "id": "20",
    "topic": "引用论文",
    "category": "成果产出",
    "name": "人才引用关系数",
    "purpose": "基于论文引用、专利施引等数据构建的人才引用关系条数",
    "definition": "基于论文引用、专利施引等数据构建的人才引用关系条数；按被引/施引人才对与关系类型去重，自引用与无法确认来源的引用不计入。",
    "system": "最终输出模板（科技专题）",
    "entity": "人才",
    "relatedEntity": "论文与期刊、专利",
    "calculation": "需二次计算",
    "coverage": "部分满足",
    "dependencies": "学者信息；英文论文参考文献信息；中文论文参考文献信息；英文论文作者信息；中文论文作者信息；专利引用信息；专利发明人信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_en_paper_reference（外文论文参考文献信息）；dwd_zh_paper_reference（中文论文引用文献信息）；dwd_en_author（外文论文作者详情信息）；dwd_zh_author（中文论文-作者信息）；dwd_patent_cited（专利-引用关系表）；dwd_patent_inventors（专利-发明人表）",
    "notes": "dwd 表齐备，但「专利发明人信息」仅提供姓名字符串（无发明人/参与人 ID），与学者 ID 关联需姓名+机构归一。"
  },
  {
    "id": "21",
    "topic": "H指数与影响力评分",
    "category": "成果产出",
    "name": "H 指数/人才H指数",
    "purpose": "1：作者学术影响力经典指标，代表该作者有 h 篇论文至少被引用 h 次，衡量学者学术成果质量与影响力\n2：按人才论文集合",
    "definition": "1：作者学术影响力经典指标，代表该作者有 h 篇论文至少被引用 h 次，衡量学者学术成果质量与影响力\n2：按人才论文集合及其被引次数计算的 H 指数；须使用与 50-1、50-2 完全相同的论文集合与统计截止时间，避免分项指标之间口径漂移。",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）",
    "notes": ""
  },
  {
    "id": "22",
    "topic": "H指数与影响力评分",
    "category": "成果产出",
    "name": "H 指数（影响力）",
    "purpose": "衡量专家学术产出数量与学术影响力的复合指标",
    "definition": "衡量专家学术产出数量与学术影响力的复合指标",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者信息；学者论文关联信息",
    "tables": "dwd_scholar（科技人才-学者信息表）；dwd_scholar_paper_relation（科技人才-学者论文关系）",
    "notes": ""
  },
  {
    "id": "23",
    "topic": "H指数与影响力评分",
    "category": "成果产出",
    "name": "i10 指数",
    "purpose": "作者至少被引用 10 次的论文篇数",
    "definition": "作者至少被引用 10 次的论文篇数",
    "system": "高端智库系统（最终输出）",
    "entity": "人才",
    "relatedEntity": "论文与期刊",
    "calculation": "直接可计算",
    "coverage": "满足",
    "dependencies": "学者论文关联信息",
    "tables": "dwd_scholar_paper_relation（科技人才-学者论文关系）",
    "notes": ""
  }
];

const contextFields = [
  ['序号', 'id'], ['相关', 'topic'], ['大类', 'category'],
  ['来源系统', 'system'], ['主实体', 'entity'], ['关联实体类型', 'relatedEntity']
];
const splitEntries = value => String(value || '').split(/[；;]/).map(entry => entry.trim()).filter(Boolean);
const comparable = value => String(value || '').trim().replace(/[。.]$/, '');
const includesPurpose = (definition, purpose) => {
  const summary = comparable(purpose);
  return !summary || comparable(definition).startsWith(summary);
};

export function createMetricLibrary(React) {
  const {createElement: h, useId, useLayoutEffect, useRef, useState} = React;

  function MetricDetail({metric, dismiss}) {
    const dialog = useRef(null);
    const baseId = useId();
    const id = section => baseId + '-' + section;
    const dependencies = splitEntries(metric.dependencies);
    const tables = splitEntries(metric.tables);
    useLayoutEffect(() => {
      const el = dialog.current;
      const trigger = document.activeElement;
      el.showModal();
      return () => {
        el.close();
        if (trigger?.isConnected) trigger.focus({preventScroll: true});
      };
    }, []);

    function dismissOutside(event) {
      if (event.target !== dialog.current) return;
      const box = dialog.current.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dismiss();
    }

    const statuses = [
      ['计算类别', metric.calculation, metric.calculation === '需二次计算' ? 'attention' : metric.calculation === '直接可计算' ? 'info' : 'neutral'],
      ['表结构判定', metric.coverage, metric.coverage === '部分满足' ? 'attention' : metric.coverage === '满足' ? 'positive' : 'neutral']
    ];
    return h('dialog', {
      ref: dialog, className: 'lib-dialog kb-dialog metric-detail', 'aria-labelledby': id('title'),
      onCancel: event => { event.preventDefault(); dismiss(); }, onClick: dismissOutside
    },
      h('div', {className: 'lib-head'},
        h('div', {className: 'metric-detail-title'},
          h('p', null, '指标详情'), h('h2', {id: id('title')}, metric.name)),
        h('button', {type: 'button', className: 'close-button', 'aria-label': '关闭指标详情', onClick: dismiss}, '×')),
      h('div', {className: 'lib-body kb-body'},
        h('section', {className: 'metric-definition-panel', 'aria-labelledby': id('definition')},
          h('h3', {id: id('definition')}, '指标口径'),
          h('p', {className: 'metric-definition-text'}, metric.definition || metric.purpose || '—'),
          metric.definition && !includesPurpose(metric.definition, metric.purpose) &&
            h('dl', {className: 'metric-purpose'}, h('dt', null, '主要计算什么'), h('dd', null, metric.purpose)),
          h('dl', {className: 'metric-statuses'}, statuses.map(([label, value, tone]) =>
            h('div', {key: label}, h('dt', null, label),
              h('dd', {className: 'metric-status-badge', 'data-tone': tone}, value || '—'))))),
        h('section', {className: 'metric-detail-section', 'aria-labelledby': id('context')},
          h('h3', {id: id('context')}, '指标信息'),
          h('dl', {className: 'metric-context-grid'}, contextFields.map(([label, field]) =>
            h('div', {key: field}, h('dt', null, label), h('dd', null, metric[field] || '—'))))),
        h('section', {className: 'metric-detail-section', 'aria-labelledby': id('data')},
          h('h3', {id: id('data')}, '数据依赖'),
          h('dl', {className: 'metric-data'},
            h('div', null, h('dt', null, '依赖数据'), h('dd', null, dependencies.length
              ? h('ul', {className: 'metric-dependencies', role: 'list'}, dependencies.map((entry, index) => h('li', {key: index}, entry))) : '—')),
            h('div', null, h('dt', null, '需要的底层数据实体'), h('dd', null, tables.length
              ? h('ul', {className: 'metric-tables', role: 'list'}, tables.map((entry, index) => {
                const pair = /^([a-z_][a-z0-9_]*)\s*[（(](.+)[）)]$/i.exec(entry);
                return h('li', {key: index}, pair ? [h('code', {key: 'name'}, pair[1]), h('span', {key: 'label'}, pair[2])] : entry);
              })) : '—')),
            metric.notes && h('div', {className: 'metric-notes'}, h('dt', null, '说明'), h('dd', null, metric.notes))))),
      h('div', {className: 'lib-foot'},
        h('button', {type: 'button', className: 'lib-btn', onClick: dismiss}, '关闭')));
  }

  return function MetricLibrary() {
    const [draft, setDraft] = useState('');
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [selected, setSelected] = useState(null);
    const search = useRef(null);
    const table = useRef(null);
    function changePage(next) {
      if (next === page) return;
      setPage(next);
      requestAnimationFrame(()=>{
        const first=table.current?.querySelector('tbody .metric-detail-action');
        first?.focus({preventScroll:true});
        table.current?.scrollIntoView({block:'start'});
      });
    }
    const results = metrics.filter(metric => metric.name.toLocaleLowerCase().includes(query));
    const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
    const start = (page - 1) * pageSize;
    const rows = results.slice(start, start + pageSize);

    function submit(event) {
      event.preventDefault();
      setQuery(draft.trim().toLocaleLowerCase());
      setPage(1);
    }
    function reset() {
      setDraft('');
      setQuery('');
      setPage(1);
      search.current?.focus();
    }

    return h('section', {className: 'lib-panel metric-library', 'aria-label': '指标库'},
      h('div', {className: 'lib-toolbar metric-toolbar'},
        h('form', {className: 'metric-search-actions', role: 'search', 'aria-label': '指标查询', onSubmit: submit},
          h('div', {className: 'metric-search-field'},
            h('svg', {width: 16, height: 16, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', 'aria-hidden': true},
              h('circle', {cx: 8.5, cy: 8.5, r: 6}), h('path', {d: 'm13 13 4.5 4.5'})),
            h('input', {ref: search, className: 'lib-field', type: 'search', value: draft, placeholder: '搜索指标名称',
              'aria-label': '搜索指标名称', onChange: event => {
                const value = event.target.value;
                setDraft(value);
                setQuery(value.trim().toLocaleLowerCase());
                setPage(1);
              }}))),
        h('span', {className: 'lib-muted', role: 'status'}, '共 ' + results.length + ' 条指标')),
      h('div', {className: 'metric-table-wrap'},
        h('table', {ref: table, className: 'metric-table', 'aria-label': '指标列表，第 '+page+' 页'},
          h('thead', null, h('tr', null,
            h('th', {scope: 'col'}, '指标名称'), h('th', {scope: 'col', className: 'metric-topic'}, '相关'),
            h('th', {scope: 'col', className: 'metric-definition'}, '主要计算什么'), h('th', {scope: 'col', className: 'metric-source'}, '来源系统'),
            h('th', {scope: 'col', className: 'metric-operation'}, '操作'))),
          h('tbody', null, rows.length ? rows.map(metric =>
            h('tr', {key: metric.id}, h('th', {scope: 'row', className: 'metric-name'}, metric.name),
              h('td', {className: 'metric-topic'}, metric.topic),
              h('td', {className: 'metric-definition'}, metric.purpose),
              h('td', {className: 'metric-source'}, metric.system),
              h('td', {className: 'metric-operation'}, h('button', {
                type: 'button', className: 'metric-detail-action', onClick: () => setSelected(metric),
                'aria-label': '查看指标详情：' + metric.name
              }, '详情')))) :
            h('tr', null, h('td', {colSpan: 5}, h('wb-empty', {pose:'seek', heading:'没有找到与「'+draft.trim()+'」相关的指标',
              note:'请试试指标名称中的其他关键词。'}, h('button', {type:'button', onClick:reset}, '清除搜索'))))))),
      results.length > 0 && h('nav', {className: 'kb-pages metric-pages', 'aria-label': '指标分页'},
        h('select', {className: 'lib-field', 'aria-label': '每页条数', value: pageSize,
          onChange: event => { setPageSize(Number(event.target.value)); setPage(1); }},
          [10, 20, 50].map(size => h('option', {key: size, value: size}, size + ' 条/页'))),
        h('button', {type: 'button', className: 'lib-btn', disabled: page === 1, onClick: () => changePage(page - 1)}, '上一页'),
        Array.from({length: pageCount}, (_, index) => index + 1).map(number => h('button', {
          key: number, type: 'button', className: 'lib-btn metric-page-number', 'aria-label': '第 ' + number + ' 页',
          'aria-current': page === number ? 'page' : undefined, onClick: () => changePage(number)
        }, number)),
        h('button', {type: 'button', className: 'lib-btn', disabled: page === pageCount, onClick: () => changePage(page + 1)}, '下一页')),
      selected && h(MetricDetail, {metric: selected, dismiss: () => setSelected(null)}));
  };
}
