// Released V3.4 sample content. Each chapter lists its name, platform Skill ID and subsection names.
const fixtures = [
  {
    id: "tp1",
    name: "行业研究报告模板",
    cat: "产业研究",
    head: "行业研究报告",
    prompt: "研究【地域范围】的【行业】产业，梳理【时间范围】内的市场格局、产业链环节和发展趋势。",
    chapters: [
      ["研究背景", "deep-research", ["研究范围", "分析框架"]],
      ["市场格局", "industry", ["市场规模", "竞争格局"]],
      ["产业链分析", "industry", ["上游环节", "中游环节", "下游应用"]],
      ["趋势研判", "argument", ["技术趋势", "政策趋势"]],
      ["策略建议", "strategy", []]
    ],
    usedAt: "2026-12-02T23:31:00+08:00",
    favAt: "2026-11-20T10:02:00+08:00",
  },
  {
    id: "tp2",
    name: "战略规划报告模板",
    cat: "战略规划",
    head: "战略规划报告",
    prompt: "为【规划主体】编制【规划期限】的发展战略规划，目标定位是【目标定位】。",
    chapters: [
      ["基础与形势", "evidence", ["发展基础", "面临形势"]],
      ["总体思路", "strategy", ["指导思想", "发展目标"]],
      ["重点任务", "strategy", ["产业培育", "创新能力", "开放合作"]],
      ["保障措施", "policy", ["组织保障", "政策保障"]],
      ["附件", null, []]
    ],
    usedAt: "2026-11-25T15:12:00+08:00",
  },
  {
    id: "tp3",
    name: "政策解读报告模板",
    cat: "政策解读",
    head: "政策解读报告",
    prompt: "解读【政策文件】，面向【面向的读者】说明核心条款、影响对象和落地建议。",
    chapters: [
      ["出台背景", "policy", []],
      ["核心条款", "policy", ["主要内容", "变化对比"]],
      ["影响对象", "argument", ["受益主体", "约束主体"]],
      ["落地建议", "strategy", []]
    ],
    usedAt: "2026-11-20T11:05:00+08:00",
  },
  {
    id: "tp4",
    name: "专题研判简报模板",
    cat: "专题研判",
    head: "专题研判简报",
    prompt: "围绕【时间范围】的【事件或议题】编写专题研判简报，提示风险并给出建议。",
    chapters: [
      ["要点提示", "writer", []],
      ["态势分析", "deep-research", ["事件进展", "各方动向"]],
      ["风险提示", "evidence", []],
      ["建议", "strategy", []]
    ],
    usedAt: "2026-11-18T16:30:00+08:00",
  },
  {
    id: "tp5",
    name: "科技态势分析报告模板",
    cat: "专题研判",
    head: "科技态势分析报告",
    prompt: "分析【技术领域】的技术态势，重点关注【国家或区域】的研发布局、领军团队和产业化进展。",
    chapters: [
      ["技术路线", "technology", ["主要路线", "成熟度判断"]],
      ["研发布局", "technology", ["国家布局", "机构布局"]],
      ["领军团队", "deep-research", []],
      ["产业化进展", "industry", []]
    ],
    usedAt: "2026-11-12T10:10:00+08:00",
  },
  {
    id: "tp6",
    name: "对标分析报告模板",
    cat: "调研评估",
    head: "对标分析报告",
    prompt: "以【对标主体】为对象，对标【对标对象】，重点比较【重点指标】并提出追赶建议。",
    chapters: [
      ["对标对象", "evidence", []],
      ["指标对比", "industry", ["规模指标", "结构指标", "效率指标"]],
      ["能力差距", "argument", []],
      ["举措对比", "policy", []],
      ["追赶建议", "strategy", []]
    ],
  },
  {
    id: "tp7",
    name: "专家观点综述模板",
    cat: "专题研判",
    head: "专家观点综述",
    prompt: "围绕【综述主题】汇总专家观点，议题范围包括【议题范围】，观点来源为【观点来源】。",
    chapters: [
      ["综述背景", "writer", []],
      ["主要议题", "deep-research", []],
      ["专家观点", "argument", ["主流观点", "少数观点"]],
      ["共识与分歧", "argument", []]
    ],
    usedAt: "2026-11-05T14:22:00+08:00",
  },
  {
    id: "tp13",
    name: "区域产业规划报告模板",
    cat: "战略规划",
    head: "区域产业规划报告",
    prompt: "为【市或区】编制【主导产业】产业规划，规划期限为【规划期限】。",
    chapters: [
      ["发展基础", "industry", ["产业现状", "比较优势"]],
      ["空间布局", "strategy", []],
      ["重点工程", "strategy", ["重大项目", "平台载体"]],
      ["实施保障", "policy", []]
    ],
    usedAt: "2026-10-28T11:20:00+08:00",
  },
  {
    id: "tp8",
    name: "年度重点课题报告模板",
    cat: "汇报总结",
    head: "年度重点课题报告",
    prompt: "撰写课题《【课题名称】》的结题报告，该课题于【立项时间】立项，主要结论方向为【主要结论方向】。",
    chapters: [
      ["研究背景", "deep-research", []],
      ["研究过程", "evidence", ["研究方法", "数据来源"]],
      ["主要结论", "argument", []],
      ["政策建议", "policy", []]
    ],
    usedAt: "2026-11-29T09:15:00+08:00",
    favAt: "2026-11-26T18:40:00+08:00",
  },
  {
    id: "tp9",
    name: "调研报告模板",
    cat: "调研评估",
    head: "调研报告",
    prompt: "围绕【调研主题】撰写调研报告，调研走访了【地区或单位】。",
    chapters: [
      ["调研背景", "writer", []],
      ["调研情况", "evidence", ["走访情况", "主要发现"]],
      ["发现的问题", "argument", []],
      ["对策建议", "strategy", []]
    ],
    usedAt: "2026-11-26T17:48:00+08:00",
  },
  {
    id: "tp10",
    name: "决策参考（内参）模板",
    cat: "专题研判",
    head: "决策参考（内参）",
    prompt: "针对【情况或问题】撰写决策参考，给出判断和建议。",
    chapters: [
      ["情况概述", "evidence", []],
      ["分析判断", "argument", []],
      ["决策建议", "strategy", []]
    ],
    usedAt: "2026-11-22T10:35:00+08:00",
  },
  {
    id: "tp11",
    name: "人才发展分析报告模板",
    cat: "产业研究",
    head: "人才发展分析报告",
    prompt: "分析【地区或行业】的【人才类别】发展情况，统计口径为【统计口径】。",
    chapters: [
      ["人才发展背景", "industry", []],
      ["人才现状", "evidence", ["规模结构", "分布特征"]],
      ["问题分析", "argument", []],
      ["发展建议", "policy", []]
    ],
    usedAt: "2026-11-08T09:00:00+08:00",
  },
  {
    id: "tp12",
    name: "态势周报模板",
    cat: "汇报总结",
    head: "态势周报",
    prompt: "汇总【跟踪领域】在【本期起止日期】的动态，形成态势周报。",
    chapters: [
      ["本期要点", "writer", []],
      ["动向跟踪", "deep-research", ["政策动向", "产业动向", "技术动向"]],
      ["下期关注", "evidence", []]
    ],
  },
  {
    id: "tp14",
    name: "季度工作总结模板",
    cat: "汇报总结",
    head: "季度工作总结",
    prompt: "总结【单位或团队】在【季度】的重点工作完成情况，分析存在问题并提出下阶段计划。",
    chapters: [
      ["工作概况", "writer", []],
      ["重点工作完成情况", "evidence", ["任务进展", "成效亮点"]],
      ["存在问题", "argument", []],
      ["下阶段计划", "strategy", []]
    ],
  },
  {
    id: "tp15",
    name: "产业政策评估报告模板",
    cat: "政策解读",
    head: "产业政策评估报告",
    prompt: "评估【政策名称】自【实施时间】以来的执行效果，重点分析【评估维度】。",
    chapters: [
      ["政策概述", "policy", []],
      ["实施成效", "evidence", ["目标达成", "资金绩效"]],
      ["问题与原因", "argument", []],
      ["优化建议", "strategy", []]
    ],
  },
  {
    id: "c2",
    name: "区域创新能力评估框架",
    prompt: "参照上传文件的评估框架，对【评估对象】的区域创新能力进行评估，评估年度为【评估年度】，重点关注【重点维度】。",
    head: "区域创新能力评估报告",
    chapters: [
      ["评估背景", "evidence", []],
      ["指标体系", "industry", ["创新投入", "创新产出", "创新环境"]],
      ["评估结果", "evidence", []],
      ["短板分析", "argument", []],
      ["提升建议", "strategy", []]
    ],
    uploadedAt: "2026-11-21T10:12:00+08:00",
    usedAt: "2026-11-23T14:05:00+08:00",
    file: {"name": "区域创新能力评估框架.md", "size": 88064},
  },
  {
    id: "c1",
    name: "研究计划0918",
    prompt: "请参照上传文件的结构和写法，以【报告主题】为主题撰写一份报告，重点说明【核心议题】，数据截至【数据截止时间】。",
    head: "研究计划0918",
    chapters: [
      ["背景与目的", "writer", ["研究范围", "分析框架"]],
      ["主要情况", "evidence", []],
      ["分析判断", "writer", []],
      ["结论与建议", "evidence", []]
    ],
    uploadedAt: "2026-12-02T23:40:00+08:00",
    usedAt: "2026-12-02T23:41:00+08:00",
    file: {"name": "研究计划0918.docx", "size": 1258291},
  },
  {
    id: "c3",
    name: "重点产业链季度监测报告",
    head: "重点产业链季度监测报告",
    prompt: "监测【产业链名称】在【季度】的运行情况，重点关注【监测指标】的变化，并提出预警与建议。",
    chapters: [
      ["运行概况", "industry", ["总体态势", "主要指标"]],
      ["重点环节监测", "industry", ["上游", "中游", "下游"]],
      ["风险预警", "argument", []],
      ["对策建议", "strategy", []]
    ],
    uploadedAt: "2026-11-25T10:00:00+08:00",
    usedAt: "2026-12-06T10:00:00+08:00",
    file: {name: "重点产业链季度监测报告.docx", size: 286720}
  },
  {
    id: "c4",
    name: "专家咨询会纪要",
    head: "专家咨询会纪要",
    prompt: "整理【会议主题】专家咨询会的发言要点，会议时间为【会议时间】，归纳共识、分歧与后续工作建议。",
    chapters: [
      ["会议概况", "writer", []],
      ["专家观点", "argument", ["主要共识", "主要分歧"]],
      ["后续建议", "strategy", []]
    ],
    uploadedAt: "2026-11-22T17:01:00+08:00",
    usedAt: "2026-12-05T10:00:00+08:00",
    file: {name: "专家咨询会纪要.docx", size: 92160}
  }
];

export const WORD_ENDING = "完成后交付 Word 格式文档。";
export const TEMPLATE_CATEGORIES = ["战略规划", "产业研究", "政策解读", "专题研判", "调研评估", "汇报总结"];

function node(id, name, skill = null) {
  return {id, name, skill};
}

export function skillNodes({chapters, ending}) {
  return [...chapters.flatMap(chapter => [chapter, ...chapter.children]), ending];
}

export function createSeedTemplates() {
  return fixtures.map(({id, name, cat, head, chapters, prompt, favAt = "", usedAt = "", uploadedAt, file}) => ({
    id, name, cat, official: Boolean(cat), status: "ready",
    prompt: prompt + WORD_ENDING,
    outline: {
      title: node(id + "-title", head),
      chapters: chapters.map(([name, skill, subsections], index) => {
        const chapter = node(id + "-ch-" + index, name, skill);
        chapter.children = subsections.map((name, j) => node(chapter.id + "-sub-" + j, name));
        return chapter;
      }),
      ending: node(id + "-ending", "结语", "writer")
    },
    fav: Boolean(favAt), favAt, usedAt, uploadedAt,
    ...(cat ? {updatedAt: "2026-11-30T09:00:00+08:00"} : {}),
    ...(file ? {file: {...file}} : {})
  }));
}

// A tree travels through the original report contract as old-style chapter records.
export function toReportTemplate(template) {
  if (!template) return null;
  if (Array.isArray(template.outline)) return structuredClone(template);
  const chapters = [...template.outline.chapters, template.outline.ending];
  return {
    id: template.id, name: template.name, version: template.version || 1,
    requirements: template.prompt, summary: template.prompt, system: template.official,
    scenario: template.cat || "", industry: "", tags: [], reference: "",
    outline: chapters.map(section => ({
      title: section.name, body: section.body || "",
      children: (section.children || []).map(child => child.name)
    }))
  };
}

// Adapting a historical record never writes to its original key, snapshots or attachments.
export function fromLegacyTemplate(record) {
  if (!record?.id || !record.name || record.system || !Array.isArray(record.outline) || !Array.isArray(record.versions)) return null;
  const id = "legacy:" + record.id;
  const chapters = record.outline.map((section, index) => {
    const chapter = node(id + "-ch-" + index, section.title || "");
    chapter.body = section.body || "";
    chapter.children = (section.children || []).map((name, j) => node(chapter.id + "-sub-" + j, name));
    return chapter;
  });
  const updated = Number(record.updated);
  return {
    id, name: record.name, official: false, status: "ready", prompt: record.requirements || record.summary || "",
    outline: {title: node(id + "-title", record.name), chapters, ending: node(id + "-ending", "结语")},
    uploadedAt: updated && Number.isFinite(new Date(updated).valueOf()) ? new Date(updated).toISOString() : "",
    usedAt: "", fav: false, favAt: "", version: record.versions.at(-1)?.number || 1
  };
}
