// Template state belongs to a single writing project. Skills and attachments remain
// in the existing composer so a template transition never clears either one.
export function createTemplateState({prompt = '', narrow = false} = {}) {
  return {
    tplMode: false, tpl: null, templateName: '', templatePrompt: '', promptBeforeTemplate: '', templateRange: null, prompt,
    panelOpen: false, tab: 'templates', view: 'home', returnPanelOpen: false,
    narrow, projectDrawerOpen: false, undo: null
  };
}

// Prefer the actual textarea selection. Diffing alone can mistake a full-text
// replacement for an edit inside the template when both end in e.g. “。”.
function changedRange(previous, next, selection) {
  if (selection) {
    const [start, end] = selection;
    if (start >= 0 && end > start && end <= previous.length &&
        next.length >= previous.length - (end - start) &&
        next.startsWith(previous.slice(0, start)) && next.endsWith(previous.slice(end))) return selection;
  }
  let from = 0;
  while (from < previous.length && from < next.length && previous[from] === next[from]) from++;
  let oldEnd = previous.length;
  let newEnd = next.length;
  while (oldEnd > from && newEnd > from && previous[oldEnd - 1] === next[newEnd - 1]) {
    oldEnd--;
    newEnd--;
  }
  return [from, oldEnd];
}

// Slot fills and edits inside the template range belong to the template.
// Its bounds use the textarea's UTF-16 offsets.
function editedTemplateRange(previous, next, range, templatePrompt, selection) {
  if (!range || previous === next) return range;
  const [start, end] = range;
  const [from, oldEnd] = changedRange(previous, next, selection);
  const delta = next.length - previous.length;
  if (oldEnd <= start) return [start + delta, end + delta];
  if (from >= end) return range;
  if (from <= start && oldEnd >= end) {
    // A template can consist of just one placeholder. Filling that field
    // replaces every character, but the inserted value is still template text.
    if (oldEnd + delta === from || !/^【[^【】\n]+】$/.test(templatePrompt)) return null;
  }
  return [Math.min(start, from), Math.max(end, oldEnd) + delta];
}

function promptWithoutTemplate(state) {
  if (!state.tpl) return state.prompt;
  const prior = state.promptBeforeTemplate;
  if (!state.templateRange) {
    return prior && state.prompt ? prior + '\n' + state.prompt : prior || state.prompt;
  }
  const [start, end] = state.templateRange;
  let before = state.prompt.slice(0, start);
  let after = state.prompt.slice(end);
  // Remove a line break belonging to the removed block without trimming the draft.
  if (!prior && (!before || before.endsWith('\n')) && after.startsWith('\n')) after = after.slice(1);
  if (!prior && !after && before.endsWith('\n')) before = before.slice(0, -1);
  return before + prior + after;
}

function removeSelection(state) {
  return {
    ...state, tpl: null, templateName: '', templatePrompt: '', templateRange: null, promptBeforeTemplate: '',
    undo: null, prompt: promptWithoutTemplate(state)
  };
}

function selectionSnapshot(state) {
  return {
    tplMode: state.tplMode, tpl: state.tpl, templateName: state.templateName,
    templatePrompt: state.templatePrompt, templateRange: state.templateRange, promptBeforeTemplate: state.promptBeforeTemplate,
    prompt: state.prompt, tab: 'templates',
    panelOpen: state.view === 'library' ? state.returnPanelOpen : state.panelOpen
  };
}

export function templateReducer(state, action) {
  switch (action.type) {
    case 'SLASH':
      if (state.prompt !== '') return state;
      // An empty composer opens the template browser even when already enabled.
    case 'OPEN':
      return {...state, tplMode: true, panelOpen: true, tab: 'templates', view: 'home',
        returnPanelOpen: false, projectDrawerOpen: false, undo: null};
    case 'CLOSE':
      if (!state.tplMode) return state;
      return {...removeSelection(state), tplMode: false, panelOpen: false, returnPanelOpen: false,
        undo: state.tpl ? selectionSnapshot(state) : null};
    case 'OPEN_PANEL':
      if (!state.tplMode || state.view !== 'home') return state;
      return {...state, panelOpen: true, projectDrawerOpen: false};
    case 'COLLAPSE_PANEL':
      return state.panelOpen ? {...state, panelOpen: false} : state;
    case 'APPLY': {
      const template = action.template;
      if (!template?.id || typeof template.prompt !== 'string' || (template.status && template.status !== 'ready')) return state;
      const showPanel = state.view === 'library' ? state.returnPanelOpen : state.panelOpen;
      return {
        ...state, view: 'home', tplMode: true, tpl: template.id, templateName: template.name,
        promptBeforeTemplate: promptWithoutTemplate(state), templateRange: template.prompt ? [0, template.prompt.length] : null,
        templatePrompt: template.prompt, prompt: template.prompt, panelOpen: !state.narrow && showPanel,
        returnPanelOpen: false, projectDrawerOpen: false,
        undo: state.tpl && state.tpl !== template.id ? selectionSnapshot(state) : null
      };
    }
    case 'EDIT':
      if (typeof action.prompt !== 'string' || state.prompt === action.prompt) return state;
      return {...state, prompt: action.prompt, undo: null,
        templateRange: editedTemplateRange(state.prompt, action.prompt, state.templateRange, state.templatePrompt, action.replacedRange)};
    case 'CANCEL':
      return state.tpl ? removeSelection(state) : state;
    case 'UNDO': {
      if (!state.undo) return state;
      const snapshot = state.undo;
      return {...state, ...snapshot, panelOpen: state.view === 'home' && snapshot.panelOpen,
        returnPanelOpen: state.view === 'library' && snapshot.panelOpen,
        projectDrawerOpen: false, undo: null};
    }
    case 'DELETE': {
      const ids = new Set(action.ids);
      if (ids.has(state.tpl)) return removeSelection(state);
      return state.undo && ids.has(state.undo.tpl) ? {...state, undo: null} : state;
    }
    case 'ENTER_LIBRARY':
      if (state.view === 'library') return state;
      return {...state, view: 'library', returnPanelOpen: state.panelOpen, panelOpen: false, projectDrawerOpen: false};
    case 'LEAVE_LIBRARY':
      if (state.view !== 'library') return state;
      return {...state, view: 'home', panelOpen: state.tplMode && state.returnPanelOpen, returnPanelOpen: false};
    case 'TOGGLE_PROJECT_DRAWER':
      if (!state.narrow) return state;
      return {...state, panelOpen: false, projectDrawerOpen: !state.projectDrawerOpen};
    case 'VIEWPORT':
      if (state.narrow === action.narrow) return state;
      return {...state, narrow: action.narrow, projectDrawerOpen: false};
    default:
      return state;
  }
}

export function findTemplateSlots(prompt) {
  return Array.from(prompt.matchAll(/【[^【】\n]{1,30}】/g), match => ({
    start: match.index, end: match.index + match[0].length,
    text: match[0], label: match[0].slice(1,-1)
  }));
}

// The mock's local dates use a space; ISO dates from the HTTP adapter may
// include timezone offsets. Compare instants, keeping undated rows last.
function timestamp(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (!value || typeof value !== 'string') return null;
  const ms = Date.parse(value.replace(' ', 'T'));
  return Number.isFinite(ms) ? ms : null;
}

function compareDates(a, b, direction = 1) {
  const left = timestamp(a);
  const right = timestamp(b);
  if (left === right) return 0;
  if (left === null) return 1;
  if (right === null) return -1;
  return direction * (left - right);
}

export function sortTemplateLibrary(items, order = 'default') {
  return [...items].sort((a, b) => {
    let difference = 0;
    if (order === 'favorite') {
      difference = Number(Boolean(b.fav)) - Number(Boolean(a.fav));
      if (!difference && a.fav) difference = compareDates(a.favAt, b.favAt);
    } else if (order === 'favoritedAt') {
      difference = compareDates(a.favAt, b.favAt, -1);
    } else if (order === 'recent') {
      difference = compareDates(a.usedAt, b.usedAt, -1);
    }
    return difference || compareDates(a.uploadedAt, b.uploadedAt);
  });
}

const statusRank = {processing: 0, review: 1, failed: 2, ready: 3};

export function sortPanelMine(items) {
  return items.filter(item => !item.official).sort((a, b) =>
    ((statusRank[a.status] ?? 4) - (statusRank[b.status] ?? 4)) ||
    compareDates(a.usedAt || a.uploadedAt, b.usedAt || b.uploadedAt, -1)
  );
}

export function recentTemplates(items) {
  const ready = items.filter(item => item.status === 'ready' && timestamp(item.usedAt) !== null);
  return sortTemplateLibrary(ready, 'recent').slice(0,4);
}

export function favoriteTemplates(items) {
  return sortTemplateLibrary(items.filter(item => item.fav), 'favorite');
}

function draftKey(projectId) {
  return 'gkx.report-template.composer.v3.4.' + encodeURIComponent(projectId);
}

export function saveTemplateDraft(storage, projectId, state) {
  if (!projectId) return false;
  try {
    storage.setItem(draftKey(projectId), JSON.stringify(selectionSnapshot(state)));
    return true;
  } catch {
    return false;
  }
}

export function restoreTemplateDraft(storage, projectId, fallbackPrompt = '') {
  const initial = createTemplateState({prompt: fallbackPrompt});
  if (!projectId) return initial;
  try {
    const raw = JSON.parse(storage.getItem(draftKey(projectId)));
    if (!raw || typeof raw.prompt !== 'string' || typeof raw.tplMode !== 'boolean') return initial;
    const hasTemplate = typeof raw.tpl === 'string' && raw.tpl.length > 0 && typeof raw.templatePrompt === 'string';
    const tplMode = hasTemplate || raw.tplMode;
    let range = null;
    if (hasTemplate && raw.templateRange !== null) {
      const saved = raw.templateRange;
      if (Array.isArray(saved) && saved.length === 2 && saved.every(Number.isInteger)
          && saved[0] >= 0 && saved[1] > saved[0] && saved[1] <= raw.prompt.length) {
        range = saved;
      } else if (raw.templatePrompt) {
        // Earlier v3.4 drafts persisted the original template and edited text only.
        range = editedTemplateRange(raw.templatePrompt, raw.prompt, [0, raw.templatePrompt.length], raw.templatePrompt);
        if (!range && raw.templatePrompt.split(/【[^【】\n]+】/).some(part => /[\p{L}\p{N}]/u.test(part) && raw.prompt.includes(part))) {
          range = [0, raw.prompt.length];
        }
      }
    }
    return {
      ...initial, tplMode, prompt: raw.prompt, tpl: hasTemplate ? raw.tpl : null,
      templatePrompt: hasTemplate ? raw.templatePrompt : '', templateRange: range,
      promptBeforeTemplate: hasTemplate && typeof raw.promptBeforeTemplate === 'string' ? raw.promptBeforeTemplate : '',
      templateName: hasTemplate && typeof raw.templateName === 'string' ? raw.templateName : '',
      tab: 'templates', panelOpen: tplMode && raw.panelOpen === true
    };
  } catch {
    return initial;
  }
}
