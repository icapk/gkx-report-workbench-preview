const storageKey = "wrx3.1:gkx-writing-prototype:knowledge-matching";
export const matchingScopeEvent = "gkx-knowledge-scope-changed";
export const knowledgeAdmissionEvent = "gkx-knowledge-admission-changed";
export const knowledgeAdmissionStoragePrefix = "wrx3.1:gkx-writing-prototype:knowledge-admission:";

function admissionKey(scope, collectionId) {
  if ((scope !== "official" && scope !== "personal") || typeof collectionId !== "string" || !collectionId) return null;
  return `${knowledgeAdmissionStoragePrefix}${scope}:${collectionId}`;
}

export function isKnowledgeAdmitted(scope, collectionId) {
  const key = admissionKey(scope, collectionId);
  if (!key) return false;
  // Official collections are managed by the catalog, not by a per-user switch.
  if (scope === "official") return true;
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

export function setKnowledgeAdmission(scope, collectionId, admitted) {
  const key = admissionKey(scope, collectionId);
  if (!key || typeof admitted !== "boolean") throw new TypeError("无效的知识库入库设置");
  if (scope !== "personal") throw new TypeError("官方知识库不支持手动入库或移出库");
  localStorage.setItem(key, String(admitted));
  window.dispatchEvent(new CustomEvent(knowledgeAdmissionEvent, {detail: {scope, collectionId, admitted}}));
  return admitted;
}

export function readMatchingScope() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return {official: saved?.official !== false, personal: saved?.personal !== false};
  } catch {
    return {official:true, personal:true};
  }
}

export function setMatchingScope(source, enabled) {
  const next = readMatchingScope();
  if (source !== "official" && source !== "personal") return next;
  next[source] = Boolean(enabled);
  localStorage.setItem(storageKey, JSON.stringify(next));
  window.dispatchEvent(new Event(matchingScopeEvent));
  return next;
}

export function canUseKnowledgeFile(file) {
  if (!file) return false;
  if (file.parseState) return file.parseState === "ready";
  return file.status === "已解析";
}

export function knowledgeAvailability(collection) {
  const files = collection?.files || [];
  return {ready: files.filter(canUseKnowledgeFile).length, total: files.length};
}

export function knowledgeFileKey(source, baseId, fileId) {
  return JSON.stringify([source, baseId, fileId]);
}

export function originalKnowledgeFileId(item) {
  if (!item) return undefined;
  if (item.fileId) return item.fileId;
  const oldPrefix = item.baseId + ":";
  return typeof item.id === "string" && item.id.startsWith(oldPrefix) ? item.id.slice(oldPrefix.length) : item.id;
}

export function knowledgeMembership(research, source, collection, file) {
  return file
    ? (research?.knowledgeFiles || []).some(ref =>
      ref.scope === source && ref.baseId === collection.id && originalKnowledgeFileId(ref) === file.id)
    : (research?.knowledgeBases || []).some(ref => ref.scope === source && ref.id === collection.id);
}

export function knowledgeCovered(research, source, collection, file) {
  return canUseKnowledgeFile(file) && !knowledgeMembership(research, source, collection, file) &&
    knowledgeMembership(research, source, collection);
}

export function toggleKnowledge(research, source, collection, file) {
  const selected = knowledgeMembership(research, source, collection, file);
  const availability = knowledgeAvailability(collection);
  if (!selected && (file ? !canUseKnowledgeFile(file) || knowledgeCovered(research, source, collection, file) : !availability.ready)) {
    return research;
  }
  if (file) {
    const items = research?.knowledgeFiles || [];
    return {...research, knowledgeFiles: selected
      ? items.filter(ref => !(ref.scope === source && ref.baseId === collection.id && originalKnowledgeFileId(ref) === file.id))
      : [...items, {id:knowledgeFileKey(source, collection.id, file.id), fileId:file.id, baseId:collection.id,
        name:file.name, scope:source, size:file.size, text:String(file.text || "").slice(0, 30000)}]};
  }
  const items = research?.knowledgeBases || [];
  return {...research, knowledgeBases: selected
    ? items.filter(ref => !(ref.scope === source && ref.id === collection.id))
    : [...items, {id:collection.id, name:collection.name, scope:source, count:availability.total, ...availability}]};
}
