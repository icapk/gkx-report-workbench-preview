import {createTemplateMock} from "./report-template-mock.js?v=43baeaea69f2";
import {WORD_ENDING} from "./report-template-data.js?v=dfea1727ba97";
export {toReportTemplate} from "./report-template-data.js?v=dfea1727ba97";

export const TEMPLATE_SERVICE_MODE = "mock";

export function validateTemplateFile(file) {
  if (!file) throw new Error("请选择模板文件");
  if (!/\.(docx?|md|json|txt)$/i.test(file.name)) {
    throw new Error("「" + file.name + "」格式不支持，请上传 Word、Markdown、JSON 或 TXT 文件");
  }
  if (!file.size) throw new Error("「" + file.name + "」是空文件，请检查后重新选择");
  if (file.size > 50 * 1024 * 1024) throw new Error("「" + file.name + "」超过 50 MB，请压缩或拆分后再上传");
}

function validateName(name) {
  const value = (name || "").trim();
  if (!value) throw new Error("请填写模板名称");
  if (Array.from(value).length > 30) throw new Error("模板名称最多 30 字");
  return value;
}

function validateDraft(draft) {
  const name = validateName(draft.name);
  const prompt = draft.prompt?.trim();
  if (!prompt) throw new Error("请填写提示词");
  const {title, chapters, ending} = draft.outline || {};
  if (!Array.isArray(chapters) || chapters.length > 6) throw new Error("最多添加 6 个一级标题");
  const nodes = [title, ending, ...chapters];
  for (const chapter of chapters) {
    if (!Array.isArray(chapter?.children) || chapter.children.length > 6) {
      throw new Error("每个一级标题下最多添加 6 个二级标题");
    }
    nodes.push(...chapter.children);
  }
  if (nodes.some(node => !node?.name?.trim())) throw new Error("还有标题未填写名称");
  if (nodes.some(node => !node.id || (node.skill !== null && typeof node.skill !== "string"))
      || new Set(nodes.map(node => node.id)).size !== nodes.length) {
    throw new Error("标题配置无效");
  }
  return {name, prompt: prompt.endsWith(WORD_ENDING) ? prompt : prompt + WORD_ENDING,
    outline: {...draft.outline, title: {...title, skill: null}, ending: {...ending, name: "结语"}}};
}

function createHttpService({baseUrl = "", fetch: request = globalThis.fetch}) {
  const collection = baseUrl.replace(/\/$/, "") + "/templates";
  const record = id => "/" + encodeURIComponent(id);
  async function call(path, method = "GET", body) {
    const json = body !== undefined && !(body instanceof FormData);
    const response = await request(collection + path, {
      method, headers: json ? {"Content-Type":"application/json"} : undefined,
      body: json ? JSON.stringify(body) : body
    });
    if (!response.ok) {
      const detail = await response.json().catch(() => null);
      throw new Error(detail?.message || "模板请求失败（" + response.status + "）");
    }
    const text = await response.text();
    return text ? JSON.parse(text) : undefined;
  }
  const listScope = scope => call("?scope=" + encodeURIComponent(scope));
  return {
    async list(scope = "all") {
      if (scope !== "all") return listScope(scope);
      return (await Promise.all(["official", "mine"].map(listScope))).flat();
    },
    upload(file, name, uploadSource = "report") {
      const body = new FormData();
      body.append("file", file);
      body.append("name", name);
      body.append("uploadSource", uploadSource);
      return call("/upload", "POST", body);
    },
    parse: id => call(record(id) + "/parse"),
    save: (id, draft) => call(record(id), "PUT", draft),
    favorite: (id, fav) => call(record(id) + "/favorite", "POST", {fav}),
    use: id => call(record(id) + "/use", "POST"),
    remove: ids => call("", "DELETE", {ids})
  };
}

export function createTemplateService(options = {}) {
  const mode = options.mode || TEMPLATE_SERVICE_MODE;
  if (mode !== "mock" && mode !== "http") throw new Error("无效的模板服务模式");
  const api = mode === "http" ? createHttpService(options) : createTemplateMock(options);
  return {
    ...api,
    async upload(file, name, uploadSource = "report") {
      validateTemplateFile(file);
      return api.upload(file, validateName(name), uploadSource === "library" ? "library" : "report");
    },
    async save(id, draft) {
      return api.save(id, validateDraft(draft));
    }
  };
}

export const templateService = createTemplateService();
