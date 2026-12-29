import {createSeedTemplates, fromLegacyTemplate, WORD_ENDING} from "./report-template-data.js?v=dfea1727ba97";

const STORAGE_KEY = "wrx3.1:gkx.report-template.v3.4";
const LEGACY_PREFIX = "wrx3.1:gkx.report-template.v1.";
const STAGE_END = [40, 55, 75, 90, 100];
const PARSE_DURATION_MS = 8000;

function parsingState(item, time) {
  if (item.status !== "processing") return item;
  const pct = Math.max(0, Math.min(100, Math.floor((time - item.startedAt) * 100 / PARSE_DURATION_MS)));
  if (pct >= 50 && /失败/.test(item.name + item.file.name)) {
    return {...item, status: "failed", pct: 50, stage: 1, err: "未能识别文档结构"};
  }
  if (pct === 100) return {...item, status: "review", pct, stage: 4};
  return {...item, pct, stage: STAGE_END.findIndex(limit => pct < limit)};
}

function generatedContent(name, seeds) {
  const matches = [
    [/规划|方案/, "tp2"], [/调研|走访|考察/, "tp9"], [/政策|解读/, "tp3"],
    [/技术|科技/, "tp5"], [/周报|月报|动态|态势/, "tp12"], [/产业|行业|市场/, "tp1"]
  ];
  const sample = seeds.find(template => template.id === (matches.find(([re]) => re.test(name))?.[1] || "c1"));
  const outline = structuredClone(sample.outline);
  outline.title.name = name;
  return {
    outline,
    prompt: "请参照上传文件的结构和写法，以【报告主题】为主题撰写一份报告，重点说明【核心议题】，数据截至【数据截止时间】。" + WORD_ENDING
  };
}

export function createTemplateMock(options = {}) {
  const now = options.now || Date.now;
  const seed = createSeedTemplates();
  const storage = () => options.storage || globalThis.localStorage;

  function readChanges() {
    const raw = storage().getItem(STORAGE_KEY);
    const changes = raw ? new Map(JSON.parse(raw)) : new Map();
    // Earlier versions stored a Skill on the document title, including in favorites.
    for (const item of changes.values()) {
      if (item?.outline?.title) item.outline.title.skill = null;
    }
    return changes;
  }

  // Store only edits and deletion markers. Seed order and previous-version keys remain intact.
  function catalogue(changes) {
    const items = new Map(seed.map(template => [template.id, template]));
    const store = storage();
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (!key?.startsWith(LEGACY_PREFIX)) continue;
      try {
        const template = fromLegacyTemplate(JSON.parse(store.getItem(key)));
        if (template) items.set(template.id, template);
      } catch {
        // An unreadable v1 record must not hide unrelated records.
      }
    }
    for (const [id, template] of changes) {
      if (template) {
        const original = items.get(id);
        items.set(id, original?.official && !template.updatedAt ? {...template, updatedAt:original.updatedAt} : template);
      }
      else items.delete(id);
    }
    return items;
  }

  function requireItem(items, id) {
    const record = items.get(id);
    if (!record) throw new Error("模板不存在");
    return parsingState(record, now());
  }

  async function write(change) {
    const apply = async () => {
      const changes = readChanges();
      const result = change(catalogue(changes), changes);
      storage().setItem(STORAGE_KEY, JSON.stringify([...changes]));
      return structuredClone(result);
    };
    return !options.storage && globalThis.navigator?.locks ? navigator.locks.request(STORAGE_KEY, apply) : apply();
  }

  function update(id, transform) {
    return write((items, changes) => {
      const updated = transform(requireItem(items, id), items);
      changes.set(id, updated);
      return updated;
    });
  }

  function setFavorites(records, fav) {
    return write((items, changes) => records.map(({id, favAt}) => {
      const item = requireItem(items, id);
      const updated = {...item, fav, favAt: fav ? item.favAt || favAt || new Date(now()).toISOString() : ""};
      changes.set(id, updated);
      return updated;
    }));
  }

  function checkName(items, name, except) {
    if ([...items.values()].some(t => t.id !== except && t.name === name)) {
      throw new Error("已有同名模板，请修改名称");
    }
  }

  return {
    async list(scope = "all") {
      const time = now();
      const items = [...catalogue(readChanges()).values()].filter(item =>
        scope === "all" || (scope === "official" ? item.official : !item.official));
      return structuredClone(items.map(item => parsingState(item, time)));
    },
    upload(file, name, uploadSource) {
      return write((items, changes) => {
        checkName(items, name);
        const id = crypto.randomUUID();
        const startedAt = now();
        changes.set(id, {
          id, name, uploadSource, status: "processing", stage: 0, pct: 0,
          official: false, fav: false, favAt: "", usedAt: "", startedAt,
          uploadedAt: new Date(startedAt).toISOString(), file: {name: file.name, size: file.size},
          ...generatedContent(name, seed)
        });
        return {id, status: "processing"};
      });
    },
    async parse(id) {
      const {status, stage, pct, err} = requireItem(catalogue(readChanges()), id);
      return {status, stage, pct, ...(err ? {err} : {})};
    },
    save(id, {name, prompt, outline}) {
      return update(id, (item, items) => {
        if (item.official || !["review", "ready"].includes(item.status)) throw new Error("当前模板不可编辑");
        checkName(items, name, id);
        return {...item, name, prompt, outline, status: "ready",
          ...(item.status === "ready" ? {updatedAt:new Date(now()).toISOString()} : {}),
          isNew: item.status === "review" || Boolean(item.isNew)};
      });
    },
    setFavorites,
    async favorite(id, fav) {
      const [item] = await setFavorites([{id}], fav);
      return item;
    },
    use(id) {
      return update(id, item => {
        if (item.status !== "ready") throw new Error("确认后即可使用");
        return {...item, isNew: false, usedAt: new Date(now()).toISOString()};
      });
    },
    remove(ids) {
      return write((items, changes) => {
        if (ids.some(id => items.get(id)?.official)) throw new Error("官方模板不可删除");
        for (const id of ids) if (items.has(id)) changes.set(id, null);
        return {ids: [...new Set(ids)]};
      });
    }
  };
}
