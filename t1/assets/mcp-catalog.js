(() => {
  'use strict';
  // MCP servers listed in the composer "+" menu and in the 技能广场 "MCP" tab.
  const catalog = [
    {icon:"./icons/skills/evidence.svg", id:"statistics", name:"统计数据检索", category:"数据检索", provider:"国家统计局 · 各地统计年鉴", description:"按地区、行业和年份查询宏观经济、产业规模、企业数量等统计指标，并保留口径与来源。", tags:["统计年鉴","宏观经济","产业规模"]},
    {icon:"./icons/skills/technology.svg", id:"patent", name:"专利数据检索", category:"数据检索", provider:"知识产权数据库", description:"检索专利申请与授权记录，按申请人、技术分类和时间分析技术布局与竞争态势。", tags:["专利","技术布局","竞争态势"]},
    {icon:"./icons/skills/industry.svg", id:"company", name:"企业工商信息", category:"数据检索", provider:"企业信用信息平台", description:"查询企业注册、股权、对外投资与经营状态，梳理重点企业的背景与关联关系。", tags:["企业","股权","征信"]},
    {icon:"./icons/skills/strategy.svg", id:"finance", name:"财务与市场数据", category:"数据检索", provider:"金融数据接口", description:"查询上市公司财报、融资事件与市场行情，评估企业经营与估值表现。", tags:["财报","融资","行情"]},
    {icon:"./icons/skills/industry.svg", id:"geo", name:"地理空间数据", category:"数据检索", provider:"地理信息服务平台", description:"获取行政区划、产业园区、交通与设施等空间数据，用于区域比较和布局分析。", tags:["地图","园区","区位"]},
    {icon:"./icons/skills/policy.svg", id:"policy", name:"政策文件检索", category:"情报采集", provider:"政策法规库", description:"检索国家与地方的法规、规划、通知和解读材料，比对政策工具与适用范围。", tags:["政策","法规","规划"]},
    {icon:"./icons/skills/deep-research.svg", id:"news", name:"新闻舆情监测", category:"情报采集", provider:"新闻与舆情数据源", description:"跟踪产业动态、突发事件与舆论热点，按主题和时间汇总态势变化。", tags:["舆情","动态","监测"]},
    {icon:"./icons/skills/argument.svg", id:"papers", name:"学术文献检索", category:"情报采集", provider:"学术数据库", description:"检索论文、会议与研究报告，提取方法、结论和引用关系，支撑研究论证。", tags:["论文","引用","研究方法"]},
    {icon:"./icons/skills/writing.svg", id:"docs", name:"文档解析与生成", category:"文档处理", provider:"办公文档工具", description:"读取 PDF、Word、Excel 等资料，提取表格与正文，并生成规范排版的报告文档。", tags:["PDF","Word","表格"]}
  ];
  const categories = [...new Set(catalog.map(item => item.category))];
  window.WorkbenchMCP = {catalog, categories};
})();
