import {
  readMatchingScope, setMatchingScope, canUseKnowledgeFile, knowledgeAvailability,
  knowledgeMembership, knowledgeCovered, toggleKnowledge,
  isKnowledgeAdmitted, setKnowledgeAdmission, knowledgeAdmissionEvent, knowledgeAdmissionStoragePrefix
} from "./knowledge-scope.js?v=15b3b0a20cd3";

const DATABASE = "wrx3.1:gkx-writing-knowledge-v1";
const STORE = "collections";
const CHANGE = "wrx3.1:gkx-knowledge-updated";
const PAGE_SIZE = 8;
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_FILES = 10;
const XML_BUDGET = 96 * 1024 * 1024;
const UPLOAD_EXTENSIONS = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".txt", ".md", ".csv", ".json"];

// Built-in source records stay read-only. Personal changes are stored as local overrides.
function presetCollection(id, name, scope, summary, entries) {
  const official = scope === "official";
  const source = official ? "官方知识库" : "个人知识库";
  return {
    id,name,source,official,summary,sample:true,
    files:entries.map(([fileId, title, megabytes, date, demoBody, parseState="ready"])=>({
      id:fileId,name:title,source,sample:true,size:Math.round(megabytes*1048576),
      added:Date.parse(date+":00+08:00"),parseState,text:"",
      demoBody:parseState==="ready" ? demoBody : ""
    }))
  };
}

export function listOfficialCollections() {
  return [
    presetCollection("kb2", "国家政策文件库", "official", "汇集低空经济相关政策、实施方案与管理规定。", [
      ["f1","低空经济发展指导意见（2024）.pdf",2.1,"2026-11-20T09:12",`# 低空经济发展指导意见 · 研究摘读

## 一、重点任务

优先梳理已有起降设施、飞行服务和产业配套，结合场景需求确定建设顺序。对暂不具备常态化运营条件的场地，应先验证通信、气象和应急保障能力。

## 二、应用场景

可从物流配送、应急救援和城市巡检切入。试点应分别记录实际飞行频次、运营成本及服务覆盖范围，区分试验飞行与持续运营。

## 三、后续核验

- 核对适用地区、政策有效期及责任主体。
- 比较拟建起降点与既有设施的服务半径，避免重复建设。
- 跟踪试点指标的记录口径，保留原始材料与出处。`],
      ["f2","通用航空装备创新应用实施方案.pdf",3.4,"2026-11-20T09:15",`# 航空装备应用任务梳理

## 应用验证

按研发试制、场景试飞和持续运营整理任务。每项任务记录装备类型、使用环境、运行记录及负责单位。

## 效果评估

将技术可行性和商业可持续性分开评估。试点验收时同时核验故障记录、保障成本和场景覆盖情况。`],
      ["f3","民用无人驾驶航空器运行安全管理规定.docx",0.6,"2026-11-18T14:40",`# 运行安全核查要点

准备阶段核验运行主体、执行人员和设备信息。执行阶段记录起降时间、活动区域及异常处置情况。结束后归档运行日志，并确认后续责任人。`],
      ["f4","低空空域管理改革试点政策汇编.pdf",8.2,"2026-11-26T16:02","","processing"],
      ["f5","各地低空经济扶持政策对照表.xlsx",1.3,"2026-11-18T14:42",`# 扶持政策对照

- 设施建设｜起降点、通信及监测设施｜核对投资范围与申报条件。
- 场景运营｜物流、巡检及应急任务｜按实际服务记录核对覆盖范围。
- 产业集聚｜整机研发与关键零部件｜区分研发投入和运营补贴。`],
      ["f6","国家低空经济标准化建设指南.pdf",1.8,"2026-11-15T11:20",`# 标准化工作梳理

围绕设施建设、设备接口、飞行管理和运行保障建立标准目录。做跨区域比较时，应记录标准版本、适用范围和实施日期。`],
      ["f7","低空基础设施建设支持政策摘要.docx",0.4,"2026-11-15T11:22",`# 基础设施支持方向

按起降场地、通信导航、气象观测和应急调度整理基础设施。建设与运维成本分别记录，便于比较不同场景的投入水平。`],
      ["f8","无人机产业税收优惠目录.pdf",5.6,"2026-11-10T08:05",`# 税收政策核验清单

核验时记录政策名称、适用对象、有效期限和申报条件，避免将产业扶持、财政补助与税收优惠混为一类。`]
    ]),
    presetCollection("kb-industry-observation", "产业统计资料库", "official", "覆盖产业统计口径、分类与数据核查方法。", [
      ["i1","低空产业统计口径说明.docx",0.8,"2026-11-21T09:10",`# 低空产业统计口径

## 分类方法

按整机制造、配套服务与场景运营划分。跨行业企业按业务活动归类，同一笔收入只计入一个环节。

## 数据校验

对比企业报送、公开年报与地方统计资料，记录统计期、计量单位和缺失项。对无法复核的数字保留原出处与说明。`],
      ["i2","城市低空运行指标字段表.xlsx",1.3,"2026-11-21T09:20",`# 城市低空运行指标

- 飞行架次｜以完成的起降记录为准｜按月归集。
- 活跃航线｜统计期内实际开展业务的航线｜按区域去重。
- 服务覆盖｜以实际服务地点为准｜区分常态运行与临时任务。`],
      ["i3","区域经济比较方法.pdf",2.4,"2026-11-20T16:00",`# 区域经济比较方法

先统一行政区划、统计期和价格口径，再比较规模、结构和增量。无法换算的数据分开列示，不参与横向排名。`]
    ]),
    presetCollection("kb-research-methods", "研究方法资料库", "official", "整理证据核验、场景研究与案例复盘的方法。", [
      ["m1","研究证据核验手册.pdf",1.9,"2026-11-19T09:15",`# 研究证据核验手册

## 核验顺序

先确认材料发布主体及更新时间，再找到支撑结论的原始段落或数据表。同一结论若有多份材料支持，优先引用可复核的第一手资料。

## 记录方式

- 标记事实、推断与待验证事项。
- 记录页码、表名与统计口径。
- 证据冲突时保留分歧与原因，不合并成一个数字。`],
      ["m2","应用场景调研提纲.docx",0.6,"2026-11-19T10:20",`# 应用场景调研提纲

访谈应覆盖使用方、运营方和保障方。除现有流程外，记录失败案例、异常处置和替代方案，以验证方案在常态运营中的可行性。`],
      ["m3","案例复盘检查项.xlsx",0.5,"2026-11-19T10:40",`# 案例复盘检查项

- 目标｜最初希望解决什么问题。
- 实施｜哪些措施被实际执行，哪些出现偏差。
- 结果｜以可验证记录说明效果，并明确适用边界。`]
    ])
  ];
}

function listPresetPersonalCollections() {
  const collections = [
    presetCollection("kb-personal-flight-notes", "低空场景调研", "personal", "起降点走访、运营访谈与场景任务记录。", [
      ["p1","起降点走访记录.docx",0.7,"2026-11-27T10:25",`# 起降点走访记录

## 现场观察

场地入口与地面保障区相邻，交接流程较短。高峰时段应核验车辆排队是否影响人员疏散，并记录进出路径的交叉点。

## 访谈要点

运营侧优先关注气象监测与飞行审批耗时。现场保障侧建议先明确异常返航后的处置责任，再讨论提高运行频次。

## 下一步

补齐同类场地的运营记录，比较保障人员配置和单次任务周转时间。`],
      ["p2","飞行服务企业访谈纪要.pdf",1.5,"2026-11-27T15:35",`# 飞行服务企业访谈纪要

访谈聚焦常态任务的需求波动、人员安排与设备周转。部分任务虽完成试飞，但尚无稳定运营计划，需与固定航线分别统计。`],
      ["p3","巡检任务记录.csv",0.1,"2026-11-28T11:10",`# 巡检任务记录

- 线路巡检｜按事先标定的线路执行｜交付航迹和异常点位。
- 工地巡检｜在非作业时段采集｜交付进度影像和现场记录。
- 应急巡检｜依调度指令起飞｜交付现场定位与快报。`],
      ["p4","场地勘测附件.pdf",2.4,"2026-11-28T16:20","","failed"]
    ]),
    presetCollection("kb-personal-report-notes", "专题写作资料", "personal", "专题报告提纲、问题清单与引用记录。", [
      ["w1","产业链分析提纲.md",0.1,"2026-11-25T14:20",`# 产业链分析提纲

## 研究问题

哪些环节已具备批量供给能力？哪些能力仍处于试点阶段？先按产品、部件、服务三个层级列出重点企业，再核验其供给范围。

## 报告结构

- 产业链全景与关键环节。
- 企业样本、能力对比与证据来源。
- 区域机会、实施条件与跟踪指标。`],
      ["w2","待核验问题清单.xlsx",0.4,"2026-11-26T14:30",`# 待核验问题清单

- 重点企业｜核对关键产品及量产情况｜补充企业披露材料。
- 应用场景｜核对运营时长与频次｜补充运营台账。
- 产业配套｜核对设施服务范围｜补充设施清单和地图。`],
      ["w3","引用来源整理.txt",0.1,"2026-11-26T15:35",`# 引用来源整理

引用前记录材料名称、发布主体、发布日期和对应页码。来自访谈或现场走访的原始记录按时间归档，并区分可以公开引用的信息。`]
    ])
  ];
  const [field,writing]=collections;
  field.folders=[
    {id:"fieldwork",name:"外业资料",parentId:null},
    {id:"site-survey",name:"场地勘测",parentId:"fieldwork"}
  ];
  field.files=field.files.map(file=>file.id==="p3"?{...file,folderId:"fieldwork"}:file.id==="p4"?{...file,folderId:"site-survey"}:file);
  writing.folders=[{id:"references",name:"参考记录",parentId:null}];
  writing.files=writing.files.map(file=>file.id==="w3"?{...file,folderId:"references"}:file);
  return collections;
}

export function knowledgeFolderPath(collection,folderId) {
  const folders=collection?.folders || [];
  const byId=new Map(folders.map(folder=>[folder.id,folder]));
  const path=[],visited=new Set();
  for(let folder=byId.get(folderId);folder && !visited.has(folder.id);folder=byId.get(folder.parentId)) {
    visited.add(folder.id);
    path.unshift(folder);
  }
  return path;
}
export function getKnowledgeFileState(file) {
  const ready = canUseKnowledgeFile(file);
  const label = file.status || ({ready:"已解析",processing:"解析中",failed:"解析失败"})[file.parseState] || "未解析";
  const kind = ready ? "ready" : file.parseState === "processing" || label === "解析中" ? "processing"
    : file.parseState === "failed" || label === "解析失败" ? "failed" : "pending";
  return {ready, label, kind};
}

export function getKnowledgeFileFormat(file) {
  const ext = file.name.match(/\.([^.]+)$/)?.[1]?.toLowerCase();
  return ({docx:"Word",doc:"Word",xlsx:"Excel",xls:"Excel",pptx:"PPT",ppt:"PPT"})[ext] || ext?.toUpperCase() || "—";
}


export function knowledgeBackChevron(h) {
  // Lead with the stroked edge (5 minus half the 1.3px stroke), not the SVG grid.
  return h("svg",{key:"arrow",width:16,height:16,viewBox:"4.35 0 16 16",fill:"none",stroke:"currentColor",
    strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:"M10 3 5 8l5 5"}));
}

export function knowledgeFileIcon(h, file, {alignInk=false}={}) {
  const format = getKnowledgeFileFormat(file);
  const type = ({PDF:"pdf",Word:"word",Excel:"sheet",CSV:"sheet",PPT:"slide"})[format] || "text";
  const glyph = {
    pdf:"M11.8 11.4h4.7m-4.7 2.95h4.7m-4.7 2.95h3.2",
    word:"M9.75 11.25h6.75m-9.25 3.2h9.25m-9.25 3.2h6.4",
    sheet:"M7.5 10.75h9v7.25h-9zM7.5 14.375h9m-4.5-3.625V18",
    slide:"M7.5 10.75h9V17h-9zM10.15 19.25h3.7m-3.3-4.6 1.45-1.65 1.45 1.65",
    text:"M7.25 12.1h9.25m-9.25 4.15h6.1"
  }[type];
  // The page is drawn from x=4 to x=20. Keep the full grid for tree rows.
  return h("span",{className:"kb-file-icon","data-format":type,"data-align":alignInk?"ink":undefined,role:"img","aria-label":format==="—"?"文件":format,title:format==="—"?"文件":format},
    h("svg",{viewBox:alignInk?"4 0 16 24":"0 0 24 24",width:alignInk?16:24,height:24,"aria-hidden":true},
      h("path",{className:"kb-file-icon-paper",d:"M5.6 2h7.9L20 8.5v11.35A2.15 2.15 0 0 1 17.85 22H6.15A2.15 2.15 0 0 1 4 19.85V3.6A1.6 1.6 0 0 1 5.6 2Z"}),
      h("path",{className:"kb-file-icon-fold",d:"M13.5 2 20 8.5h-4.65a1.85 1.85 0 0 1-1.85-1.85Z"}),
      type==="pdf"&&h("rect",{className:"kb-file-icon-pane",x:7.35,y:10.75,width:2.5,height:7.2,rx:.65}),
      h("path",{className:"kb-file-icon-glyph",d:glyph})));
}

export function knowledgeFileStateTag(h, file) {
  const {label,kind} = getKnowledgeFileState(file);
  return h("span",{className:"kb-file-tag","data-state":kind},label);
}

export function knowledgeFileMetadata(h, file, {showDate=false, covered=false}={}) {
  const date = new Date(file.added);
  const hasDate = showDate && file.added && Number.isFinite(date.valueOf());
  return h("span",{className:"kb-file-meta"},
    showDate && knowledgeFileIcon(h,file),
    Number.isFinite(file.size) && h("span",{className:"kb-file-size"},formatSize(file.size)),
    knowledgeFileStateTag(h,file),
    covered && h("span",{className:"kb-file-tag","data-state":"covered"},"随库加入"),
    hasDate && h("span",{className:"kb-file-date"},
      h("svg",{viewBox:"0 0 16 16",width:14,height:14,fill:"none",stroke:"currentColor",strokeWidth:1.25,
        strokeLinecap:"round","aria-hidden":true},h("circle",{cx:8,cy:8,r:6}),h("path",{d:"M8 4.8V8l2 1.4"})),
      h("time",{dateTime:date.toISOString()},"上传于 "+date.toLocaleDateString("zh-CN"))));
}


export function knowledgeFileFacts(h,file,{covered=false}={}) {
  const date=new Date(file.added);
  const uploadTime=file.added&&Number.isFinite(date.valueOf())
    ? h("time",{dateTime:date.toISOString()},dateLabel(file.added).replaceAll("/","-")) : "—";
  const fact=(label,value,separator=false,className)=>h("div",{className},
    h("dt",{className:"sr-only"},label),h("dd",null,
      separator&&h("span",{className:"kb-file-card-meta-separator","aria-hidden":true},"｜"),value));
  return h("dl",{className:"kb-file-card-meta"},
    fact("大小",Number.isFinite(file.size)?formatSize(file.size):"—"),
    fact("上传时间",uploadTime,true),
    file.localSupplement&&fact("来源","本机补充",true,"kb-file-card-origin"),
    covered&&fact("引用状态",h("span",{className:"kb-file-tag","data-state":"covered"},"随库加入")));
}

export function knowledgeDocumentPreview(h, file) {
  if (!canUseKnowledgeFile(file)) return null;
  const example = !file.text && !!(file.sample && file.demoBody);
  const content = (file.text || (example ? file.demoBody : "")).slice(0, 30000).trim();
  if (!content) return null;
  const structured = example || getKnowledgeFileFormat(file) === "MD";
  const blocks = content.replace(/\r\n?/g,"\n").split(/\n[ \t]*\n/);
  return h("article",{className:"kb-document-preview","aria-label":"正文预览"},
    example && h("span",{className:"kb-document-caption"},"示例正文"),
    blocks.map((block,index)=>{
      const title = structured && block.match(/^(#{1,3})\s+([^\n]+)$/);
      if (title) return h(title[1].length===1 ? "h4" : "h5",{key:index},title[2]);
      const lines = block.split("\n");
      if (structured && lines.every(line=>/^[-*]\s+/.test(line))) {
        return h("ul",{key:index},lines.map((line,i)=>h("li",{key:i},line.replace(/^[-*]\s+/,""))));
      }
      return h("p",{key:index},block);
    }));
}

const folderUploadIssue = "仅支持上传文件，不支持上传文件夹。请打开文件夹后选择文件。";

function checkBatch(existingCount, incoming) {
  if (incoming.some(file => file.webkitRelativePath)) return folderUploadIssue;
  if (existingCount + incoming.length > MAX_FILES) return "每个知识库最多添加 10 个文件。";
  if (incoming.some(file => file.size > MAX_FILE_BYTES)) return "单文件不能超过 50 MB。";
  if (incoming.some(file => !UPLOAD_EXTENSIONS.includes("." + fileExtension(file)))) return "请选择 PDF、Word、Excel、TXT、Markdown、CSV 或 JSON 文件。";
  return "";
}

const uploadStageLabels={queued:"等待解析",processing:"解析中",prepared:"等待保存",saving:"保存中",failed:"保存失败"};
const localReadableExtensions=new Set(["txt","md","csv","json","docx","xlsx"]);
const fileExtension=file=>file.name.match(/\.([^.]+)$/)?.[1]?.toLowerCase();

function allowUploadPaint() {
  if(document.visibilityState!=="visible")return Promise.resolve();
  return new Promise(resolve=>{
    let first,second;
    const resume=()=>{cancelAnimationFrame(first);cancelAnimationFrame(second);clearTimeout(fallback);resolve();};
    const fallback=setTimeout(resume,64);
    first=requestAnimationFrame(()=>{second=requestAnimationFrame(resume);});
  });
}

async function readUploadBatch(existingCount, selected, onProgress) {
  const validation = checkBatch(existingCount, selected);
  if (validation) throw new Error(validation);
  const files=selected.map(localUploadRecord);
  const stages=files.map(file=>({...file,uploadStage:localReadableExtensions.has(fileExtension(file))?"queued":"prepared"}));
  let painted=false;
  const report=()=>onProgress?.(stages.slice());
  report();
  for(const [index,file] of files.entries()) {
    const readable=localReadableExtensions.has(fileExtension(file));
    if(readable){
      stages[index]={...file,uploadStage:"processing"};
      report();
      if(onProgress && !painted){painted=true;await allowUploadPaint();}
    }
    files[index]=await readLocal(file);
    stages[index]={...files[index],uploadStage:"prepared"};
    report();
  }
  return files;
}

function uploadError(error) {
  return error?.name === "QuotaExceededError" ? "本机存储空间不足，请清理空间后重试。" : error?.message || "文件保存失败，请重试。";
}
const uid = () => crypto.randomUUID();
const formatSize = size => size < 1024 ? size + " B" : size < 1048576 ? (size / 1024).toFixed(1) + " KB" : (size / 1048576).toFixed(1) + " MB";
const dateLabel = date => new Date(date).toLocaleString("zh-CN", {hour12: false});
let connection;

function database() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, {keyPath: "id"});
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); connection = null; };
      resolve(db);
    };
    request.onerror = () => { connection = null; reject(request.error); };
  });
  return connection;
}

function readCollection(collection) {
  return {...collection,folders:Array.isArray(collection.folders)?collection.folders:[],files:collection.files.map(file=>{
    if (file.source!=="案例广场" && file.source!=="我的创作任务") return file;
    const {type,reportType,...reference}=file;
    return reference;
  })};
}

async function collectionRecords() {
  const db = await database();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE).objectStore(STORE).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

const supplementId=(scope,id)=>"knowledge-local-supplement:"+scope+":"+id;
function withLocalFiles(catalog,scope,records) {
  const supplements=new Map(records.filter(record=>record.kind==="local-supplements"&&record.scope===scope).map(record=>[record.id,record]));
  return catalog.flatMap(collection=>{
    const supplement=supplements.get(supplementId(scope,collection.id));
    if(!supplement)return [collection];
    const personal=scope==="personal";
    if(personal&&supplement.deleted)return [];
    const localMetadata=personal?supplement.metadata:undefined;
    const localRemovedPresetFileIds=personal&&Array.isArray(supplement.removedPresetFileIds)?supplement.removedPresetFileIds:[];
    const removed=new Set(localRemovedPresetFileIds);
    return [{...collection,
      name:typeof localMetadata?.name==="string"?localMetadata.name:collection.name,
      summary:typeof localMetadata?.summary==="string"?localMetadata.summary:collection.summary,
      localVersion:supplement.version,localMetadata,localRemovedPresetFileIds,
      files:[...supplement.files,...collection.files.filter(file=>!removed.has(file.id))]}];
  });
}

function personalFromRecords(records) {
  return [
    ...records.filter(record=>record.kind!=="local-supplements").map(readCollection).sort((a,b)=>b.created-a.created||a.id.localeCompare(b.id)),
    ...withLocalFiles(listPresetPersonalCollections(),"personal",records)
  ];
}

export async function listPersonalCollections() {
  return personalFromRecords(await collectionRecords());
}

export async function listOfficialCollectionsWithUploads() {
  return withLocalFiles(listOfficialCollections(),"official",await collectionRecords());
}

async function persistBuiltInFiles(collection,files,{deleted=false}={}) {
  const scope=collection.official?"official":"personal";
  const personal=scope==="personal";
  if(deleted&&!personal)throw new Error("官方知识库不支持删除。");
  await persist({id:supplementId(scope,collection.id),kind:"local-supplements",scope,
    version:collection.localVersion||0,files:deleted?[]:files.filter(file=>file.localSupplement),
    ...(personal && (deleted ? {deleted:true} : {
      metadata:collection.localMetadata,removedPresetFileIds:collection.localRemovedPresetFileIds
    }))});
}

async function persist(collection, remove = false) {
  if(collection.sample) throw new Error("此知识库为只读。");
  const db = await database();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const read = store.get(collection.id);
    let conflict = false;
    read.onsuccess = () => {
      if ((read.result?.version || 0) !== collection.version) {
        conflict = true;
        tx.abort();
        return;
      }
      if (remove) store.delete(collection.id);
      else store.put({...collection, version: collection.version + 1});
    };
    tx.oncomplete = resolve;
    tx.onabort = () => reject(conflict ? new Error("该知识库已在其他页面修改，请关闭后重新打开。") : tx.error);
    tx.onerror = () => {};
  });
  window.dispatchEvent(new Event(CHANGE));
  if (typeof BroadcastChannel !== "undefined") {
    const channel = new BroadcastChannel(CHANGE);
    channel.postMessage("changed");
    channel.close();
  }
}

function attachment(collection, file) {
  return {id: "kb:" + collection.id + ":" + file.id, name: file.name, text: file.text || "", source: "knowledge", sourceLabel: file.source, collectionId: collection.id, fileId: file.id, size: file.size, status: file.status, uploadedAt: file.added};
}

export function downloadKnowledgeOriginal(file) {
  if (!file?.blob) return;
  const url = URL.createObjectURL(file.blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const zipNameEncoder = new TextEncoder();

function fitZipName(value, bytes) {
  let result="";
  for (const character of value) {
    bytes-=zipNameEncoder.encode(character).length;
    if (bytes<0) break;
    result+=character;
  }
  return result;
}

function cleanZipName(value, fallback) {
  const clean=String(value||"").normalize("NFC").replace(/[\\/:*?"<>|\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g,"_").replace(/^[ .]+|[ .]+$/g,"") || fallback;
  return /^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(clean)?"_"+clean:clean;
}

function uniqueZipPath(directory, proposed, used) {
  const safe=cleanZipName(proposed,"未命名文件");
  const dot=safe.lastIndexOf(".");
  const extension=dot>0&&safe.length-dot<=16?safe.slice(dot):"";
  const stem=extension?safe.slice(0,dot):safe;
  for (let index=1;;index++) {
    const suffix=(index===1?"":"（"+index+"）")+extension;
    const path=directory+"/"+fitZipName(stem,200-zipNameEncoder.encode(suffix).length)+suffix;
    const key=path.toLowerCase();
    if (!used.has(key)) { used.add(key); return path; }
  }
}

async function buildStoredKnowledgeZip(entries) {
  const max32=0xfffffffe, chunkSize=1024*1024;
  if (entries.length>0xfffe) throw Error("文件太多，无法打包成 ZIP。");
  const checksumTable=Uint32Array.from({length:256},(_,index)=>{
    let crc=index;
    for(let i=0;i<8;i++)crc=((crc>>>1)^((crc&1)?0xedb88320:0))>>>0;
    return crc;
  });
  const locals=[],central=[];
  let offset=0,centralSize=0;
  function header(signature,size) {
    const data=new Uint8Array(size),v=new DataView(data.buffer);
    v.setUint32(0,signature,true);
    return {data,u16:(at,value)=>v.setUint16(at,value,true),u32:(at,value)=>v.setUint32(at,value,true)};
  }
  for (const {path,blob,added} of entries) {
    const name=zipNameEncoder.encode(path),size=blob.size;
    if (name.length>0xffff||offset+30+name.length+size+centralSize+46+name.length+22>max32) throw Error("知识库内容过大，无法打包成 ZIP。");
    let checksum=0xffffffff;
    for (let start=0;start<size;start+=chunkSize) {
      const bytes=new Uint8Array(await blob.slice(start,start+chunkSize).arrayBuffer());
      for (const byte of bytes) checksum=(checksum>>>8)^checksumTable[(checksum^byte)&255];
    }
    checksum=(checksum^0xffffffff)>>>0;
    const candidate=new Date(added||Date.now());
    const date=candidate.getFullYear()>=1980&&candidate.getFullYear()<=2107?candidate:new Date(1980,0,1);
    const dosTime=(date.getHours()<<11)|(date.getMinutes()<<5)|(date.getSeconds()>>1);
    const dosDate=((date.getFullYear()-1980)<<9)|((date.getMonth()+1)<<5)|date.getDate();

    // ZIP32, stored entries with UTF-8 names. The original blobs remain chunked.
    const local=header(0x04034b50,30+name.length);
    local.u16(4,20); local.u16(6,0x0800); local.u16(10,dosTime); local.u16(12,dosDate);
    local.u32(14,checksum); local.u32(18,size); local.u32(22,size); local.u16(26,name.length);
    local.data.set(name,30);
    const item=header(0x02014b50,46+name.length);
    item.u16(4,20); item.u16(6,20); item.u16(8,0x0800); item.u16(12,dosTime); item.u16(14,dosDate);
    item.u32(16,checksum); item.u32(20,size); item.u32(24,size); item.u16(28,name.length); item.u32(42,offset);
    item.data.set(name,46);
    locals.push(local.data,blob);
    central.push(item.data);
    offset+=local.data.length+size;
    centralSize+=item.data.length;
  }
  const end=header(0x06054b50,22);
  end.u16(8,entries.length); end.u16(10,entries.length); end.u32(12,centralSize); end.u32(16,offset);
  return new Blob([...locals,...central,end.data],{type:"application/zip"});
}

async function downloadKnowledgeCollection(collection) {
  const entries=[],used=new Set(),originalsLabel="文件原件",excerptsLabel="示例正文";
  const inventory=["知识库："+collection.name];
  if (collection.summary) inventory.push("说明："+collection.summary);
  const stats={originals:0,excerpts:0,missing:0};
  for (const [index,file] of collection.files.entries()) {
    const sourceName=String(file.name||"未命名文件").replace(/[\r\n]/g," ");
    inventory.push("",(index+1)+". "+sourceName);
    if (file.blob instanceof Blob) {
      const path=uniqueZipPath(originalsLabel,sourceName,used);
      entries.push({path,blob:file.blob,added:file.added});
      inventory.push("已导出原件："+path);
      stats.originals++;
    } else if (file.sample&&String(file.demoBody||"").trim()) {
      const stem=sourceName.replace(/\.[^.]+$/,"");
      const path=uniqueZipPath(excerptsLabel,fitZipName(stem,154)+"（示例正文）.txt",used);
      entries.push({path,blob:new Blob([file.demoBody],{type:"text/plain;charset=utf-8"}),added:file.added});
      inventory.push("无可下载原件，已导出示例正文："+path);
      stats.excerpts++;
    } else {
      inventory.push("未导出：暂无可下载原件或示例正文。");
      stats.missing++;
    }
  }
  inventory.splice(collection.summary?2:1,0,"原件 "+stats.originals+" 个 · 示例正文 "+stats.excerpts+" 个 · 未导出 "+stats.missing+" 个");
  if (!collection.files.length) inventory.push("", "知识库暂无文件。");
  entries.unshift({path:"知识库文件清单.txt",blob:new Blob([inventory.join("\r\n")+"\r\n"],{type:"text/plain;charset=utf-8"})});
  const blob=await buildStoredKnowledgeZip(entries);
  downloadKnowledgeOriginal({blob,name:fitZipName(cleanZipName(collection.name,"个人知识库"),180)+".zip"});
  return stats;
}

function localUploadRecord(file) {
  return {id:uid(),name:file.name,size:file.size,source:"本地上传",blob:file,added:Date.now(),text:""};
}

async function readLocal(input) {
  // The published outline editor passes a File. The knowledge queue passes its existing record.
  const record=input instanceof Blob && typeof input.name==="string" ? localUploadRecord(input) : input;
  const file=record.blob,ext=fileExtension(record);
  if(!localReadableExtensions.has(ext))return {...record,parseState:"original",status:"仅存原件",parseReason:"此格式暂不支持本机解析，可下载原件查看。"};
  try {
    const text = ["docx","xlsx"].includes(ext) ? await officeText(file, ext) : await file.text();
    if(text.includes("\u0000") || text.includes("\uFFFD"))throw Error("无法识别文件编码");
    return text.trim() ? {...record,text,parseState:"ready",status:"已解析"}
      : {...record,parseState:"empty",status:"无正文",parseReason:"未提取到可引用正文，可下载原件查看。"};
  } catch {
    return {...record,parseState:"failed",status:"解析失败",parseReason:"无法提取正文，可下载原件查看，或检查文件格式后重新上传。"};
  }
}

// Read text from Office ZIP entries. Only bounded XML entries are decompressed.
async function officeText(file, ext) {
  const buffer = await file.arrayBuffer();
  const v = new DataView(buffer);
  const u16 = p => v.getUint16(p,true);
  const u32 = p => v.getUint32(p,true);
  let end = buffer.byteLength - 22;
  const minimum = Math.max(0, end - 65535);
  while (end >= minimum && u32(end) !== 0x06054b50) end--;
  if (end < minimum) throw Error("无目录");
  let pos = u32(end + 16);
  const entries = new Map();
  const decoder = new TextDecoder();
  for (let i = 0; i < u16(end + 10); i++) {
    if (u32(pos) !== 0x02014b50) throw Error("目录错误");
    const length = u16(pos + 28);
    const name = decoder.decode(new Uint8Array(buffer,pos + 46,length));
    entries.set(name, {offset:u32(pos+42), size:u32(pos+24), compressed:u32(pos+20), method:u16(pos+10)});
    pos += 46 + length + u16(pos+30) + u16(pos+32);
  }
  let budget = XML_BUDGET;
  async function xml(name) {
    const e=entries.get(name);
    if (!e || e.size > budget || ![0,8].includes(e.method) || u32(e.offset)!==0x04034b50) throw Error("不支持的文档");
    const offset=e.offset+30+u16(e.offset+26)+u16(e.offset+28);
    if (offset + e.compressed > buffer.byteLength) throw Error("文档不完整");
    const blob=new Blob([buffer.slice(offset,offset + e.compressed)]);
    const stream=e.method===8 ? blob.stream().pipeThrough(new DecompressionStream("deflate-raw")) : blob.stream();
    const reader=stream.getReader();
    const chunks=[];
    let size=0;
    while (true) {
      const {value,done}=await reader.read();
      if (done) break;
      size+=value.length;
      if (size>budget || size>e.size) {await reader.cancel();throw Error("文档过大");}
      chunks.push(value);
    }
    budget-=size;
    const body=await new Blob(chunks).text();
    if (/<!DOCTYPE/i.test(body)) throw Error("不支持的文档");
    const doc=new DOMParser().parseFromString(body,"application/xml");
    if (doc.getElementsByTagName("parsererror").length) throw Error("文档错误");
    return doc;
  }
  const elements=(node,name)=>Array.from(node.getElementsByTagNameNS("*",name));
  const fragments=(node,name)=>elements(node,name).map(x=>x.textContent);
  if (ext==="docx") return elements(await xml("word/document.xml"),"p").map(p=>fragments(p,"t").join("")).join("\n");
  const strings=entries.has("xl/sharedStrings.xml") ? elements(await xml("xl/sharedStrings.xml"),"si").map(si=>fragments(si,"t").join("")) : [];
  const sheets=[];
  for (const name of entries.keys()) {
    if (!/^xl\/worksheets\/sheet\d+\.xml$/.test(name)) continue;
    sheets.push(elements(await xml(name),"row").map(row=>elements(row,"c").map(cell=>{
      const value=fragments(cell,"v")[0] || "";
      if (cell.getAttribute("t")==="s") return strings[Number(value)] || "";
      return cell.getAttribute("t")==="inlineStr" ? fragments(cell,"t").join("") : value;
    }).join("\t")).join("\n"));
  }
  if(!sheets.length)throw Error("工作表无法读取");
  return sheets.join("\n\n");
}

export function createKnowledgeLibrary(React, Menu) {
  const {createElement:h,useState,useEffect,useLayoutEffect,useRef,useId} = React;
  const btn=(label,action,extras={})=>h("button",{type:"button",className:"lib-btn",onClick:action,...extras},label);
  const tag=label=>h("span",{className:"lib-tag"},label);
  const empty=(heading,reset,note="",size="compact")=>h("wb-empty",{
    pose:reset?"seek":"listen",heading,note,size
  },reset&&h("button",{type:"button",onClick:e=>{
    const input=e.currentTarget.closest(".kb-library, dialog, [role=dialog]")?.querySelector("input[type=search]");
    reset();
    input?.focus();
  }},"清除搜索"));
  function collectionStatus(model,size) {
    if(size==="inline")return h("wb-empty",{size,pose:model.error?"cut":"roll",
      heading:model.error?"刷新失败，已保留上次读取的资料":"正在更新资料…"},
      model.error&&h("button",{type:"button",onClick:model.retry},"重新加载"));
    if(model.error)return h("wb-empty",{pose:"cut",heading:"知识库读取失败",note:model.error,size},
      h("button",{type:"button",onClick:model.retry},"重新加载"));
    if(size)return h("wb-skeleton",{layout:"rows",role:"status","aria-label":"正在读取知识库"});
    return h("div",{className:"kb-material-gallery",role:"status","aria-label":"正在读取知识库"},
      h("wb-skeleton",{layout:"cards"}));
  }
  const plusIcon=()=>h("svg",{key:"icon",width:16,height:16,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round","aria-hidden":true},h("path",{d:"M8 3v10M3 8h10"}));
  const fileDownloadText=file=>String(file.text||(file.sample&&file.demoBody)||"").trim();
  const fileDownloadLabel=file=>file.sample?"示例正文":"已解析正文";

  function downloadAvailableFile(file,notify) {
    if(file.blob){downloadKnowledgeOriginal(file);return;}
    const text=fileDownloadText(file);
    if(!text)return;
    const label=fileDownloadLabel(file);
    downloadKnowledgeOriginal({name:file.name+"（"+label+"）.txt",blob:new Blob(["\ufeff",text,"\n"],{type:"text/plain;charset=utf-8"})});
    notify?.("已下载"+label+"，此文件未附原件");
  }

  function CollectionMenu({collection,uploading,onEdit,onDelete,notify}) {
    if(!Menu)return null;
    const trigger=useRef(null),openingDialog=useRef(false),working=useRef(false);
    const [exporting,setExporting]=useState(false);
    const {Root,Trigger,Content,Item,Portal}=Menu;
    const runDialog=action=>{
      openingDialog.current=true;
      trigger.current?.focus({preventScroll:true});
      action();
    };
    async function exportCollection() {
      if(working.current)return;
      working.current=true;setExporting(true);
      try {
        const {originals,excerpts}=await downloadKnowledgeCollection(collection);
        notify?.(originals||excerpts?"已打包 "+originals+" 份原件、"+excerpts+" 份正文":"已下载知识库文件清单");
      } catch(e){notify?.(e?.message||"知识库下载失败，请重试");}
      finally {working.current=false;setExporting(false);}
    }
    return h(Root,{modal:false,onOpenChange:open=>{if(open)openingDialog.current=false;}},
      h(Trigger,{asChild:true},h("button",{type:"button",ref:trigger,className:"kb-material-card-more",
        "aria-label":"更多操作 · "+collection.name,title:"更多操作"},
        h("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"currentColor","aria-hidden":true},
          [3.5,8,12.5].map(cy=>h("circle",{key:cy,cx:8,cy,r:1.35}))))),
      h(Portal,null,h(Content,{className:"kb-material-more-menu",align:"end",sideOffset:4,collisionPadding:8,loop:true,
        onClick:event=>event.stopPropagation(),onCloseAutoFocus:event=>{if(openingDialog.current)event.preventDefault();}},
        h(Item,{className:"kb-material-more-item",disabled:uploading,onSelect:()=>runDialog(onEdit)},"编辑"),
        h(Item,{className:"kb-material-more-item",disabled:exporting,onSelect:exportCollection},"下载"),
        h(Item,{className:"kb-material-more-item",disabled:uploading,"data-danger":"",onSelect:()=>runDialog(onDelete)},"删除"))));
  }

  function FileProgress({file}) {
    const stage=file.uploadStage,label=uploadStageLabels[stage];
    const active=stage==="processing" || stage==="saving";
    return h("div",{className:"kb-file-progress","data-stage":stage,role:active?"progressbar":undefined,
      "aria-label":active?file.name+" · "+label:undefined},
      active&&h("span",{className:"kb-file-progress-track","aria-hidden":true},h("span")),
      h("span",{className:"kb-file-progress-label"},label));
  }

  function useCollections() {
    const [state,setState]=useState(()=>({items:[],officialItems:listOfficialCollections(),ready:false,error:""}));
    const [request,setRequest]=useState(0);
    function retry(){
      setRequest(n=>n+1);
    }
    useEffect(()=>{
      let mounted=true, sequence=0;
      async function refresh() {
        const attempt=++sequence;
        setState(old=>old.ready?{...old,refreshing:true,error:""}:old);
        try {
          const records=await collectionRecords();
          const items=personalFromRecords(records);
          const officialItems=withLocalFiles(listOfficialCollections(),"official",records);
          if (mounted && attempt===sequence) setState({items,officialItems,ready:true,error:""});
        } catch {
          if (mounted && attempt===sequence) setState(old=>({...old,ready:true,refreshing:false,error:"请检查浏览器的本地存储权限后重试。"}));
        }
      }
      refresh();
      window.addEventListener(CHANGE,refresh);
      const channel=typeof BroadcastChannel!=="undefined" ? new BroadcastChannel(CHANGE) : null;
      if (channel) channel.onmessage=refresh;
      return ()=>{mounted=false;window.removeEventListener(CHANGE,refresh);channel?.close();};
    },[request]);
    return {...state,retry,acceptSaved:(before,after)=>{
      const bucket=before.official?"officialItems":"items";
      if(!after){
        setState(current=>({...current,[bucket]:current[bucket].filter(item=>item.id!==before.id)}));
        return;
      }
      if(before.sample) {
        const saved={...after,localVersion:(before.localVersion||0)+1};
        setState(current=>({...current,[bucket]:current[bucket].map(item=>item.id===saved.id?saved:item)}));
        return;
      }
      const saved={...after,version:before.version+1};
      setState(current=>({...current,items:[saved,...current.items.filter(item=>item.id!==saved.id)]}));
    }};
  }

  function Modal({title,onClose,children,footer,className="",titleIcon,bodyRef,focusHeading=false,initialFocusRef}) {
    const ref=useRef(null), heading=useRef(null), label=useId();
    useLayoutEffect(()=>{
      const el=ref.current, previous=document.activeElement;
      el.showModal();
      if (initialFocusRef?.current) initialFocusRef.current.focus({preventScroll:true});
      else if (focusHeading) heading.current?.focus({preventScroll:true});
      return ()=>{el.close(); if (previous?.isConnected) previous.focus({preventScroll:true});};
    },[]);
    return h("dialog",{ref,className:"lib-dialog kb-dialog "+className,"aria-labelledby":label,
      onCancel:e=>{e.preventDefault();onClose();},onClick:e=>{if (e.target===ref.current) {const r=ref.current.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}},
      h("div",{className:"lib-head"},
        titleIcon
          ? h("div",{className:"kb-library-detail-head-content"},titleIcon,h("h2",{id:label,ref:heading,tabIndex:-1},title))
          : h("h2",{id:label,ref:heading},title),
        btn("×",onClose,{"aria-label":"关闭"+title,className:"close-button"})),
      h("div",{className:"lib-body kb-body",ref:bodyRef},children),footer&&h("div",{className:"lib-foot kb-foot"},footer));
  }

  function folderArtwork() {
    return h("span",{key:"art",className:"kb-folder-artwork","aria-hidden":true},
      h("img",{src:new URL("./knowledge-folder-artwork.png?v=9d58c242b852",import.meta.url).href,width:96,height:74,alt:"",draggable:false}));
  }

  function FileDetail({file,collectionName,headingRef,covered=false,allowTextDownload=false,notify}) {
    return h("div",{className:"kb-stack"},
      h("div",{className:"kb-file-detail-title"},
        knowledgeFileIcon(h,file,{alignInk:true}),
        h("h3",{ref:headingRef,tabIndex:headingRef?-1:undefined,title:file.name},file.name),
        knowledgeFileStateTag(h,file),!headingRef && tag(file.source)),
      knowledgeFileFacts(h,file,{covered}),
      collectionName && h("p",{className:"lib-muted"},"来自"+collectionName),
      file.tags?.length>0&&h("p",{className:"lib-muted"},file.tags.filter(Boolean).join(" · ")),
      knowledgeDocumentPreview(h,file) || h("wb-empty",{size:"rail",
        pose:file.parseState==="processing"?"roll":file.parseState==="failed"?"cut":"listen",
        heading:file.parseState==="processing"?"文件正在解析":file.parseState==="failed"?"文件解析失败":"暂无可预览正文",
        note:file.parseReason || (file.blob?"可保存原件查看。":file.source==="案例广场"?"此案例目前仅提供条目信息。":"")}),
      (file.blob||allowTextDownload&&fileDownloadText(file))&&h("div",{className:"kb-actions"},
        btn(file.blob?"保存原件":"下载"+fileDownloadLabel(file),()=>downloadAvailableFile(file,notify))),
      allowTextDownload&&!file.blob&&!fileDownloadText(file)&&h("p",{className:"lib-muted"},"此文件未附原件，暂无可下载内容。"));
  }

  function FileRows({files,view,action}) {
    return files.length ? h("ul",{className:"kb-files"},files.map(file=>
      h("li",{key:file.id},h("div",{className:"kb-file-copy"},h("strong",null,file.name),h("small",null,file.source+" · "+formatSize(file.size)+" · "+file.status)),
        h("div",{className:"kb-actions"},btn("详情",()=>view(file),{"aria-label":"查看"+file.name+"详情"}),action?.(file))))) : empty("暂无文件");
  }

  function Editor({collection,onClose,onSaved,notify}) {
    const creating=!collection.sample&&!collection.version;
    const [name,setName]=useState(collection.name),[summary,setSummary]=useState(collection.summary);
    const [error,setError]=useState(""),[uploadIssue,setUploadIssue]=useState(""),[busy,setBusy]=useState("");
    const [staged,setStaged]=useState([]),[reading,setReading]=useState([]),[dragging,setDragging]=useState(false);
    const pending=useRef(false),picker=useRef(null),nameInput=useRef(null),nameId=useId(),summaryId=useId(),uploadId=useId();
    async function addFiles(selected) {
      if(pending.current||!selected.length)return;
      pending.current=true;setBusy("files");setUploadIssue("");
      try {
        const files=await readUploadBatch(staged.length,selected,setReading);
        setStaged(previous=>[...previous,...files]);
      } catch(e){setUploadIssue(uploadError(e));}
      finally {pending.current=false;setReading([]);setBusy("");}
    }
    async function save() {
      if(pending.current)return;
      if(!name.trim()){setError("请填写知识库名称");document.getElementById(nameId)?.focus();return;}
      pending.current=true;setBusy("save");setError("");
      try {
        if(collection.official)throw new Error("官方知识库不支持编辑。");
        const saved={...collection,name:name.trim(),summary:summary.trim(),files:creating?[...collection.files,...staged]:collection.files};
        if(collection.sample){
          saved.localMetadata={name:saved.name,summary:saved.summary};
          await persistBuiltInFiles(saved,saved.files);
        } else await persist(saved);
        onSaved?.(collection,saved);notify?.(creating?"知识库已创建":"知识库已保存");onClose();
      } catch(e){setError(uploadError(e));}
      finally {pending.current=false;setBusy("");}
    }
    const allowedClose=()=>{if (!pending.current) onClose();};
    return h(Modal,{title:creating?"新建知识库":"编辑知识库",onClose:allowedClose,className:creating?"kb-create-dialog":"",initialFocusRef:nameInput,
      footer:h(React.Fragment,null,btn("取消",allowedClose,{disabled:!!busy}),
        btn(busy==="save"?(creating?"正在创建…":"正在保存…"):creating?"创建知识库":"保存",save,
          {className:"lib-btn lib-primary",disabled:!!busy||!name.trim()}))},
      h("div",{className:creating?"kb-create-form":"kb-stack"},
        h("div",{className:"kb-create-field"},
          h("label",{htmlFor:nameId},h("span",{className:"kb-required","aria-hidden":true},"*"),"知识库名称"),
          h("input",{id:nameId,ref:nameInput,className:"lib-field",placeholder:"请输入知识库名称",value:name,maxLength:120,required:true,
            onChange:e=>{setName(e.target.value);if(error)setError("");},
            onKeyDown:e=>{if(e.key==="Enter"&&!e.nativeEvent.isComposing){e.preventDefault();save();}}})),
        h("div",{className:"kb-create-field"},
          h("label",{htmlFor:summaryId},"内容简述"),
          h("textarea",{id:summaryId,className:"lib-field",placeholder:"请输入内容简述",rows:creating?4:2,value:summary,onChange:e=>setSummary(e.target.value)})),
        creating&&h("section",{className:"kb-create-upload","aria-labelledby":uploadId},
          h("h3",{id:uploadId},"从本地上传"),
          h("input",{ref:picker,type:"file",hidden:true,multiple:true,accept:UPLOAD_EXTENSIONS.join(","),"aria-label":"从本地上传",
            onChange:e=>{const selected=Array.from(e.target.files);e.target.value="";addFiles(selected);}}),
          h("div",{className:"research-drop kb-create-drop"+(dragging?" is-over":""),"aria-busy":busy==="files",
            onDragOver:e=>{
              if(!e.dataTransfer.types.includes("Files"))return;
              e.preventDefault();e.dataTransfer.dropEffect=busy?"none":"copy";setDragging(!busy);
            },
            onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))setDragging(false);},
            onDrop:e=>{
              e.preventDefault();e.stopPropagation();setDragging(false);
              if(pending.current)return;
              const containsFolder=Array.from(e.dataTransfer.items || []).some(item=>
                item.kind==="file" && item.webkitGetAsEntry?.()?.isDirectory);
              if(containsFolder){setUploadIssue(folderUploadIssue);return;}
              addFiles(Array.from(e.dataTransfer.files));
            }},
            btn(busy==="files"?"正在处理…":"选择附件",()=>picker.current?.click(),{disabled:!!busy,"aria-describedby":uploadId+"-help"}),
            h("span",null,"或拖拽文件至此"),
            h("small",{id:uploadId+"-help"},"PDF、Word、Excel、TXT、MD、CSV、JSON ｜ 最多 10 个，单个 ≤ 50 MB")),
          !!(staged.length||reading.length)&&h("ul",{className:"kb-files kb-create-staged","aria-label":"已选文件"},[...staged,...reading].map(file=>
            h("li",{key:file.id},h("div",{className:"kb-file-copy"},h("strong",null,file.name),h("small",null,formatSize(file.size))),
              file.uploadStage && (file.uploadStage!=="prepared" || !file.status) ? h(FileProgress,{file})
                : knowledgeFileStateTag(h,file),
              !file.uploadStage&&btn("移除",()=>{setStaged(previous=>previous.filter(item=>item.id!==file.id));setUploadIssue("");},
                {"aria-label":"移除"+file.name,disabled:!!busy})))),
          uploadIssue&&h("p",{className:"kb-error",role:"alert"},uploadIssue)),
        error&&h("p",{className:"kb-error",role:"alert"},error)));
  }

  function CollectionUpload({collection,upload,onUploadState,onUploadStart,onSaved,notify}) {
    const picker=useRef(null), pending=useRef(false);
    const busy=!!upload?.busy;
    const update=(state)=>onUploadState(collection.id,state);
    async function append(selected,retryFiles) {
      if(pending.current || busy || !selected.length)return;
      const count=collection.sample ? collection.files.filter(file=>file.localSupplement).length : collection.files.length;
      const validation=checkBatch(count,selected);
      if(validation){update({...upload,error:validation});return;}
      pending.current=true;
      onUploadStart();
      let incoming=retryFiles;
      let saved,files;
      try {
        if(!incoming)incoming=await readUploadBatch(count,selected,rows=>update({busy:true,rows}));
        update({busy:true,rows:incoming.map(file=>({...file,uploadStage:"saving"}))});
        files=collection.sample ? incoming.map(file=>({...file,localSupplement:true})) : incoming;
        saved={...collection,files:[...files,...collection.files]};
        if(collection.sample) await persistBuiltInFiles(collection,saved.files);
        else await persist(saved);
      } catch(e){
        update({error:uploadError(e),retryFiles:incoming,rows:incoming?.map(file=>({...file,uploadStage:"failed"}))});
        return;
      } finally {pending.current=false;}
      onSaved(collection,saved);
      update(null);
      const ready=files.filter(canUseKnowledgeFile).length;
      notify?.(ready===files.length?"已上传并解析 "+files.length+" 个文件":"已保存 "+files.length+" 个文件，"+ready+" 个可引用");
    }
    return h("div",{className:"kb-detail-upload"},
      btn(busy?"正在处理…":[plusIcon(),"上传文件"],
        ()=>picker.current?.click(),{disabled:busy,"aria-busy":busy,className:"lib-btn lib-primary kb-upload-btn"}),
      h("input",{ref:picker,type:"file",hidden:true,multiple:true,accept:UPLOAD_EXTENSIONS.join(","),"aria-label":"上传文件到"+collection.name,
        onChange:e=>{const files=Array.from(e.target.files);e.target.value="";append(files);}}),
      upload?.error && h("div",{className:"kb-upload-feedback"},h("p",{role:"alert",className:"kb-error"},upload.error),
        upload.retryFiles&&btn("重试保存",()=>append(upload.retryFiles.map(file=>file.blob),upload.retryFiles),{className:"lib-btn kb-upload-retry"})));
  }

  function KnowledgeSearchForm({label,placeholder,value,inputRef,onChange,onQuery,onReset}) {
    return h("form",{className:"kb-search-form",role:"search","aria-label":label,
      onSubmit:event=>{event.preventDefault();onQuery();},onReset:event=>{event.preventDefault();onReset();}},
      h("div",{className:"kb-search-field"},
        h("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.3,
          strokeLinecap:"round","aria-hidden":true},h("path",{d:"M10.9 10.9 14 14m-1.7-6.5a4.8 4.8 0 1 1-9.6 0 4.8 4.8 0 0 1 9.6 0"})),
        h("input",{ref:inputRef,className:"lib-field",type:"search","aria-label":label,placeholder,value,onChange:event=>onChange(event.target.value)})));
  }

  function KnowledgeSearchToolbar({className,actions,search}) {
    const leftActions=React.Children.toArray(actions);
    return h("div",{className},
      leftActions.length>0&&h("div",{className:"kb-toolbar-actions"},leftActions),
      h(KnowledgeSearchForm,search));
  }

  function KnowledgeLibrary({notify,research,onResearchChange,onReconcileResearch,entry,onBackToPicker,toggleFileReference}) {
    const personal=useCollections();
    const entryScope=entry?.scope;
    const [scope,setScope]=useState(entryScope==="personal"?"personal":"official");
    const official=scope==="official";
    const items=official ? personal.officialItems : personal.items;
    const ready=official || personal.ready, error=official ? "" : personal.error;
    const [query,setQuery]=useState(""),[page,setPage]=useState(0),[openId,setOpenId]=useState(entry?.baseId || ""),[fileId,setFileId]=useState("");
    const [queryDraft,setQueryDraft]=useState("");
    const [detailQuery,setDetailQuery]=useState(""),[detailDraft,setDetailDraft]=useState("");
    const [uploads,setUploads]=useState({});
    const [editing,setEditing]=useState(null),[confirm,setConfirm]=useState(null),[deleting,setDeleting]=useState(false),[deleteError,setDeleteError]=useState("");
    const scopeId=useId();
    const detailBody=useRef(null), fileHeading=useRef(null), searchInput=useRef(null);
    const fileButtons=useRef(new Map()), returnToRow=useRef(null);
    const overviewTrigger=useRef(null), detailHeading=useRef(null), cardButtons=useRef(new Map());
    const [matching,setMatching]=useState(readMatchingScope);
    const [,setAdmissionsRevision]=useState(0);
    function resetListSearch() { setQueryDraft("");setQuery("");setPage(0); }
    function resetDetailSearch() { setDetailDraft("");setDetailQuery(""); }
    useLayoutEffect(()=>{
      if(!entryScope)return;
      setScope(entryScope==="personal"?"personal":"official");
      returnToRow.current=null;setFileId("");setOpenId(entry?.baseId || "");resetListSearch();resetDetailSearch();
    },[entryScope,entry?.baseId,entry?.nonce]);
    useEffect(()=>{
      const refresh=()=>setMatching(readMatchingScope());
      window.addEventListener("gkx-knowledge-scope-changed",refresh);
      window.addEventListener("storage",refresh);
      return ()=>{window.removeEventListener("gkx-knowledge-scope-changed",refresh);window.removeEventListener("storage",refresh);};
    },[]);
    useEffect(()=>{
      const refresh=()=>setAdmissionsRevision(revision=>revision+1);
      const storageChanged=event=>{if(event.key===null || event.key.startsWith(knowledgeAdmissionStoragePrefix))refresh();};
      window.addEventListener(knowledgeAdmissionEvent,refresh);
      window.addEventListener("storage",storageChanged);
      return ()=>{window.removeEventListener(knowledgeAdmissionEvent,refresh);window.removeEventListener("storage",storageChanged);};
    },[]);
    const current=items.find(c=>c.id===openId),file=current?.files.find(f=>f.id===fileId);
    const currentUpload=current&&uploads[current.id];
    function updateUpload(id,state) {
      setUploads(previous=>{
        const next={...previous};
        if(state)next[id]=state;else delete next[id];
        return next;
      });
    }
    useEffect(()=>{
      if(ready && !error && openId && !current) {
        setOpenId("");
        notify?.("此知识库已不存在");
      }
    },[ready,error,openId,current?.id]);
    useLayoutEffect(()=>{
      const body=detailBody.current;
      if(!current) {
        if(overviewTrigger.current) {
          (cardButtons.current.get(overviewTrigger.current) || searchInput.current)?.focus({preventScroll:true});
          overviewTrigger.current=null;
        }
        return;
      }
      if (file) {
        if(body)body.scrollTop=0;
        fileHeading.current?.focus({preventScroll:true});
      } else if (returnToRow.current) {
        const {id,top}=returnToRow.current;
        returnToRow.current=null;
        if(body)body.scrollTop=top;
        (fileButtons.current.get(id) || detailHeading.current)?.focus({preventScroll:true});
      } else detailHeading.current?.focus({preventScroll:true});
    },[current?.id,file?.id]);
    function closeDetails() {
      if(current)overviewTrigger.current=current.id;
      returnToRow.current=null;setFileId("");setOpenId("");resetDetailSearch();
    }
    function backToPicker() {
      onBackToPicker?.({scope,baseId:current?.id});
    }
    function openFile(target) {
      returnToRow.current={id:target.id,top:detailBody.current?.scrollTop || 0};
      setFileId(target.id);
    }
    function changeScope(next) {
      if(next===scope)return;
      setScope(next);resetListSearch();closeDetails();
    }
    function scopeTab(key,label,count) {
      const active=scope===key;
      return btn(h(React.Fragment,null,label,count!=null&&h("span",{className:"kb-scope-count"},"·"+count)),()=>changeScope(key),{
        id:scopeId+"-"+key,role:"tab","aria-selected":active,"aria-controls":scopeId+"-panel",
        tabIndex:active?0:-1,className:"kb-scope-tab",
        onKeyDown(event) {
          let next;
          if(event.key==="Home") next="official";
          else if(event.key==="End") next="personal";
          else if(event.key==="ArrowRight" || event.key==="ArrowLeft") next=active && key==="official" ? "personal" : "official";
          else return;
          event.preventDefault();changeScope(next);
          document.getElementById(scopeId+"-"+next)?.focus();
        }
      });
    }
    const q=query.trim().toLowerCase();
    const matchesCollection=c=>[c.name,c.summary,...c.files.map(f=>f.name)].some(s=>String(s||"").toLowerCase().includes(q));
    const filtered=items.filter(matchesCollection);
    function noCollections(){
      const other=official?"personal":"official";
      const otherLabel=official?"个人知识库":"官方知识库";
      const outside=official?(personal.error?[]:personal.items):personal.officialItems;
      function switchScope(){
        setScope(other);setPage(0);closeDetails();
        document.getElementById(scopeId+"-"+other)?.focus();
      }
      if(!q)return h("wb-empty",{pose:"listen",heading:official?"暂无官方知识库":"还没有个人知识库",
        note:official?"可以先查看个人知识库中的资料。":"新建知识库，集中管理写作时要用的报告和资料。"},
        official?h("button",{type:"button",onClick:switchScope},"查看个人知识库"):
          h("button",{type:"button","data-primary":"",onClick:newCollection},"新建知识库"));
      const count=outside.filter(matchesCollection).length;
      return h("wb-empty",{pose:"seek",heading:count?"当前知识库中没有匹配结果":"没有找到与「"+query.trim()+"」相关的知识库或文件",
        note:count?otherLabel+"有 "+count+" 条匹配结果。":"可换用知识库名称、简介或文件名中的关键词。"},
        count>0&&h("button",{type:"button","data-primary":"",onClick:switchScope},"查看"+otherLabel),
        h("button",{type:"button","data-link":count?"":undefined,onClick:()=>{resetListSearch();searchInput.current?.focus();}},"清除搜索"));
    }
    const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE)), index=Math.min(page,pages-1);
    function newCollection(){setEditing({id:uid(),version:0,created:Date.now(),name:"",summary:"",files:[],folders:[]});}
    function reconcileCollection(before,after) {
      const scope=before.official?"official":"personal";
      (onReconcileResearch || onResearchChange)?.(previous=>{
        let next=previous;
        for(const oldFile of before.files) {
          if(!after?.files.some(f=>f.id===oldFile.id) && knowledgeMembership(next,scope,before,oldFile))
            next=toggleKnowledge(next,scope,before,oldFile);
        }
        if(knowledgeMembership(next,scope,before)) {
          next=toggleKnowledge(next,scope,before);
          if(after && knowledgeAvailability(after).ready) next=toggleKnowledge(next,scope,after);
        }
        return next;
      });
    }
    function confirmRemoval(collection,file) {
      setDeleteError("");setConfirm({collection,file});
    }
    async function remove() {
      if(deleting || !confirm)return;
      const {collection,file}=confirm;
      const after=file ? {...collection,files:collection.files.filter(item=>item.id!==file.id)} : null;
      setDeleting(true);
      try {
        if(collection.official&&!file?.localSupplement)throw new Error("官方知识库预置资料不支持删除。");
        if(collection.sample) {
          if(after) {
            if(!file.localSupplement)after.localRemovedPresetFileIds=[...new Set([...(collection.localRemovedPresetFileIds||[]),file.id])];
            await persistBuiltInFiles(after,after.files);
          } else await persistBuiltInFiles(collection,[],{deleted:true});
        } else await persist(after || collection,!after);
        personal.acceptSaved(collection,after);
        if(!after)updateUpload(collection.id,null);
        reconcileCollection(collection,after);
        setConfirm(null);
        if(!after && collection.id===openId){
          closeDetails();
          requestAnimationFrame(()=>searchInput.current?.focus({preventScroll:true}));
        } else if (file?.id===fileId) {
          returnToRow.current=null;
          setFileId("");
        }
        notify?.(file?"文件已删除":"知识库已删除");
      } catch(e){setDeleteError(e?.message||"删除失败，请重试。");}
      finally {setDeleting(false);}
    }
    function smallIcon(kind) {
      const paths={detail:"M5 2.5h6a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 12V4A1.5 1.5 0 0 1 5 2.5Zm1 4h4m-4 3h2.5",download:"M8 2.5v7m-2.5-2.5L8 9.5 10.5 7M3 9.5v3a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3",delete:"M3 4.5h10M6 2.5h4M4.5 6v6.5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V6M7 7.5v3m2-3v3"};
      return h("svg",{key:"icon",width:16,height:16,viewBox:kind==="detail"?"2.85 0 16 16":"0 0 16 16",fill:"none",stroke:"currentColor",
        strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:paths[kind]}));
    }
    function renderCard(c) {
      const titleId=scopeId+"-collection-"+c.id;
      const admitted=!official&&isKnowledgeAdmitted(scope,c.id);
      const action=admitted?"移出库":"入库";
      const open=()=>{
        returnToRow.current=null;setOpenId(c.id);setFileId("");resetDetailSearch();
      };
      function changeAdmission() {
        const next=!isKnowledgeAdmitted("personal",c.id);
        const destination="报告资料 → 个人知识库";
        try {
          setKnowledgeAdmission("personal",c.id,next);
          notify?.(next?"已将「"+c.name+"」加入「"+destination+"」":"已从「"+destination+"」移出「"+c.name+"」，已引用的资料不受影响");
        } catch {
          notify?.("未能更新入库状态，请检查浏览器存储权限后重试。");
        }
      }
      const bytes=c.files.reduce((total,file)=>total+(file.size||0),0);
      return h("article",{key:c.id,className:"lib-card kb-gallery-card kb-material-library-card","aria-labelledby":titleId,
        onClick:event=>{
          if(event.target.closest("button,[role=menu]"))return;
          const selected=window.getSelection();
          if(selected?.anchorNode && event.currentTarget.contains(selected.anchorNode) && selected.toString())return;
          open();
        }},
        folderArtwork(),
        h("h3",{className:"kb-card-top"},btn(h("span",{id:titleId},c.name),open,{
          className:"kb-card-trigger","aria-label":c.name+"详情",
          ref:el=>{if(el)cardButtons.current.set(c.id,el);else cardButtons.current.delete(c.id);}
        })),
        h("p",{className:"kb-card-summary lib-muted"},c.summary||""),
        h("div",{className:"kb-material-card-meta"},
          h("span",{className:"kb-material-card-stats"},h("span",null,c.files.length+" 个文件"),
            h("span",{"aria-hidden":true},"｜"),h("span",null,formatSize(bytes))),
          !official&&h("div",{className:"kb-material-card-ops"},
            h(CollectionMenu,{collection:c,uploading:!!uploads[c.id]?.busy,onEdit:()=>setEditing(c),onDelete:()=>confirmRemoval(c),notify}))));
    }
    function fileCards(files) {
      if(!files.length)return null;
      return h("section",{className:"kb-file-grid","aria-label":current.name+"文件列表"},
        files.map(item=>{
          const {kind,label,ready}=getKnowledgeFileState(item);
          const display=kind==="ready"?"解析完成":label;
          const transitory=!!item.uploadStage;
          const hasDownload=!!item.blob||!official&&!!fileDownloadText(item);
          const selected=knowledgeMembership(research,scope,current,item)||knowledgeCovered(research,scope,current,item);
          const taskLabel=selected?"移出库":"入库";
          return h("article",{key:item.id,className:"kb-file-card","data-upload-stage":item.uploadStage},
            h("div",{className:"kb-file-card-head"},
              h("div",{className:"kb-file-card-name"},knowledgeFileIcon(h,item,{alignInk:true}),h("h4",{title:item.name},item.name)),
              !transitory&&h("span",{className:"kb-file-tag","data-state":kind,"aria-label":"解析状态："+display,title:item.parseReason},display)),
            knowledgeFileFacts(h,item),
            h("div",{className:"kb-file-card-actions"},transitory?h(FileProgress,{file:item}):h(React.Fragment,null,
              btn([smallIcon("detail"),"详情"],()=>openFile(item),{className:"kb-file-card-view kb-file-card-action","aria-label":"查看"+item.name+"详情",
                ref:el=>{if(el)fileButtons.current.set(item.id,el);else fileButtons.current.delete(item.id);}}),
              (!official||item.blob)&&btn([smallIcon("download"),"下载"],()=>downloadAvailableFile(item,notify),{
                className:"kb-file-card-action",disabled:!hasDownload,
                title:item.blob?"下载原件":hasDownload?"下载"+fileDownloadLabel(item):"此文件未附原件，暂无可下载内容",
                "aria-label":"下载"+item.name+(item.blob?"":hasDownload?"的"+fileDownloadLabel(item):"（暂无可下载内容）")}),
              (!official||item.localSupplement)&&btn([smallIcon("delete"),"删除"],()=>confirmRemoval(current,item),{className:"kb-file-card-action","aria-label":"删除"+item.name,disabled:!!currentUpload?.busy}))));
        }));
    }
    function details() {
      const editable=!official&&!current.sample;
      const term=detailQuery.trim().toLocaleLowerCase();
      const matches=item=>!term||[item.name,item.text,item.demoBody].some(value=>String(value||"").toLocaleLowerCase().includes(term));
      const savedIds=new Set(current.files.map(item=>item.id));
      const uploads=currentUpload?.rows?.filter(item=>!savedIds.has(item.id)) || [];
      const files=[...uploads,...current.files.filter(matches)];
      const back=file ? ()=>setFileId("") : closeDetails;
      return h("section",{className:"kb-material-detail",ref:detailBody,"aria-label":current.name+"详情"},
        h("div",{className:"kb-material-detail-header"},
          h("div",{className:"kb-material-heading"},
            btn(knowledgeBackChevron(h),back,{className:"kb-material-back","aria-label":file?"返回文件列表":"返回知识库列表"}),
            h("h3",{ref:detailHeading,tabIndex:-1},current.name)),
          h("div",{className:"kb-material-utilities"},
            entry&&onBackToPicker&&btn("返回资料选择",backToPicker,{className:"kb-detail-back"}),
            editable&&!file&&btn("编辑知识库",()=>setEditing(current),{className:"kb-detail-back",disabled:!!currentUpload?.busy}),
            editable&&!file&&btn("删除知识库",()=>confirmRemoval(current),{className:"kb-detail-delete",disabled:!!currentUpload?.busy}))),
        file ? h(FileDetail,{file,headingRef:fileHeading,covered:knowledgeCovered(research,scope,current,file),allowTextDownload:!official,notify})
          : h(React.Fragment,null,
            h(KnowledgeSearchToolbar,{className:"kb-material-toolbar",
              actions:h(CollectionUpload,{key:current.id,collection:current,upload:currentUpload,onUploadState:updateUpload,onUploadStart:resetDetailSearch,onSaved:onUploadSaved,notify}),
              search:{label:"搜索文件标题、全文关键词",placeholder:"搜索文件标题、全文关键词",value:detailDraft,
                onChange:value=>{setDetailDraft(value);setDetailQuery(value);},onQuery:()=>setDetailQuery(detailDraft),onReset:resetDetailSearch}}),
            fileCards(files),
            !files.length&&empty(term?"没有找到匹配的文件":"知识库里还没有文件",term?resetDetailSearch:null,
              term?"试试文件标题或正文中的其他关键词。":"点击上方「上传文件」添加资料。")));
    }
    function onUploadSaved(before,after) {
      personal.acceptSaved(before,after);
      reconcileCollection(before,after);
    }
    function onEditorSaved(before,after) {
      personal.acceptSaved(before,after);
      reconcileCollection(before,after);
      if(!before.sample&&!before.version) {
        setOpenId(after.id);setFileId("");resetDetailSearch();
      }
    }
    const content=h(React.Fragment,null,
      h(KnowledgeSearchToolbar,{className:"lib-toolbar kb-list-toolbar",
        actions:[
          !official&&ready&&(items.length>0||q)&&btn([plusIcon(),"新建知识库"],newCollection,{key:"create",className:"lib-btn lib-primary kb-library-create"}),
          entry&&onBackToPicker&&btn("返回资料选择",backToPicker,{key:"return",className:"kb-detail-back kb-library-return"})
        ],
        search:{label:"搜索知识库",placeholder:"搜索知识库或文件",value:queryDraft,inputRef:searchInput,
          onChange:value=>{setQueryDraft(value);setQuery(value);setPage(0);},onQuery:()=>{setQuery(queryDraft);setPage(0);},onReset:resetListSearch}}),
      h("span",{className:"sr-only",role:"status"},ready&&!error&&q&&filtered.length?"找到 "+filtered.length+" 个知识库":""),
      !ready||(!filtered.length&&(error||personal.refreshing)) ? collectionStatus(personal) : filtered.length?h("div",{className:"kb-material-gallery"},
        filtered.slice(index*PAGE_SIZE,(index+1)*PAGE_SIZE).map(renderCard)):noCollections(),
      filtered.length>0&&(personal.error||personal.refreshing)&&collectionStatus(personal,"inline"),
      ready&&pages>1&&h("nav",{className:"kb-pages","aria-label":"知识库分页"},btn("上一页",()=>setPage(index-1),{disabled:index===0}),h("span",null,(index+1)+" / "+pages),btn("下一页",()=>setPage(index+1),{disabled:index+1>=pages})));
    return h("section",{className:"lib-panel kb-library","aria-label":"知识库"},
      h("div",{className:"kb-page-head"},
        h("h2",{className:"strategy-library-title",tabIndex:-1},"知识库"),
        !current&&h("label",{className:"kb-matching-switch"},
          h("span",null,"补充匹配"),h("input",{type:"checkbox",role:"switch",checked:matching[scope],
            "aria-label":(official?"官方知识库":"个人知识库")+"补充匹配",
            title:"开启后，可从本类知识库补充匹配相关资料；关闭后只使用显式加入的内容。",
            onChange:e=>setMatching(setMatchingScope(scope,e.target.checked))}))),
      !current&&h("div",{className:"kb-scope-tabs",role:"tablist","aria-label":"知识库类型"},
        scopeTab("official","官方知识库",personal.officialItems.length),
        scopeTab("personal","个人知识库",personal.ready&&!personal.error?personal.items.length:null)),
      current?details():h("div",{className:"kb-scope-content",role:"tabpanel",id:scopeId+"-panel","aria-labelledby":scopeId+"-"+scope},content),
      editing&&h(Editor,{key:editing.id,collection:editing,onSaved:onEditorSaved,onClose:()=>setEditing(null),notify}),
      confirm&&h(Modal,{title:confirm.file?"删除文件":"删除知识库",onClose:()=>{if(!deleting)setConfirm(null);},footer:h(React.Fragment,null,btn("取消",()=>setConfirm(null),{disabled:deleting}),btn("确认删除",remove,{className:"lib-btn kb-danger",disabled:deleting}))},
        h("p",null,confirm.file?"确定从「"+confirm.collection.name+"」删除「"+confirm.file.name+"」吗？":"确定删除「"+confirm.collection.name+"」及其中的 "+confirm.collection.files.length+" 个文件吗？"),deleteError&&h("p",{role:"alert",className:"kb-error"},deleteError)));
  }

  function KnowledgePicker({attachments=[],onChange,onMore,onClose,notify}) {
    const collections=useCollections(),{items,ready,error}=collections;
    const [query,setQuery]=useState(""),[openId,setOpenId]=useState(""),[fileId,setFileId]=useState("");
    const current=items.find(c=>c.id===openId),file=current?.files.find(f=>f.id===fileId);
    const selected=new Set(attachments.filter(a=>a.source==="knowledge").map(a=>a.id));
    const q=query.trim().toLowerCase();
    function toggle(c,files) {
      const incoming=files.map(f=>attachment(c,f));
      if(!incoming.length)return;
      const ids=new Set(incoming.map(a=>a.id));
      const remove=incoming.every(a=>selected.has(a.id));
      onChange(remove ? attachments.filter(a=>a.source!=="knowledge"||!ids.has(a.id)) : [...attachments,...incoming.filter(a=>!selected.has(a.id))]);
      notify?.(remove?"已从本次任务移除":"已添加到本次任务");
    }
    const action=(c,files)=>{
      const all=files.length>0&&files.every(f=>selected.has("kb:"+c.id+":"+f.id));
      return btn(all?"移除":"添加",()=>toggle(c,files),{disabled:!files.length,"aria-pressed":all,className:"lib-btn "+(all?"":"kb-link")});
    };
    function open(c,f) {setOpenId(c.id);setFileId(f?.id||"");}
    function goBack() {if(file)setFileId("");else setOpenId("");}
    const searchResults=[];
    if(q) for(const c of items) {
      if(c.name.toLowerCase().includes(q))searchResults.push({c,label:c.name});
      for(const f of c.files)if(f.name.toLowerCase().includes(q))searchResults.push({c,f,label:f.name});
    }
    searchResults.sort((a,b)=>Number(!a.label.toLowerCase().startsWith(q))-Number(!b.label.toLowerCase().startsWith(q)) || a.label.toLowerCase().indexOf(q)-b.label.toLowerCase().indexOf(q));
    const shown=q?searchResults.slice(0,5):items.slice(0,5).map(c=>({c,label:c.name}));
    return h(Modal,{title:file?"文件详情":current?current.name:"添加知识库",onClose:file?goBack:onClose,
      footer:h(React.Fragment,null,current&&btn(file?"返回文件列表":"返回知识库列表",goBack),file?action(current,[file]):btn("查看更多知识库",onMore),!file&&btn("完成",onClose,{className:"lib-btn lib-primary"}))},
      items.length>0&&(error||collections.refreshing)&&collectionStatus(collections,"inline"),
      !ready||(!items.length&&(error||collections.refreshing))?collectionStatus(collections,"compact"):file?h(FileDetail,{file}):current
        ?h(FileRows,{files:current.files,view:f=>open(current,f),action:f=>action(current,[f])})
        :h("div",{className:"kb-stack"},
          h("input",{className:"lib-field",type:"search",value:query,placeholder:"搜索知识库或文件","aria-label":"搜索知识库或文件",onChange:e=>setQuery(e.target.value)}),
          shown.length ? h("ul",{className:"kb-files"},shown.map(({c,f,label})=>h("li",{key:c.id+":"+(f?.id||"")},h("div",{className:"kb-file-copy"},h("strong",null,label),h("small",null,f?c.name+" · "+f.source:c.files.length+" 个文件")),
            h("div",{className:"kb-actions"},btn("查看",()=>open(c,f),{"aria-label":"查看"+label}),action(c,f?[f]:c.files)))))
          :empty(q?"未找到匹配的知识库或文件":"暂无个人知识库",q?()=>setQuery(""):null,q?"":"可前往知识库创建合集。","rail")));
  }
  return {KnowledgeLibrary,KnowledgePicker};
}

// The published workbench imports these operations from the shared knowledge library.
export {checkBatch, listPersonalCollections as listCollections, persist, readLocal};
