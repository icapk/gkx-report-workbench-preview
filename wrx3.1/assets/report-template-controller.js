import {createTemplateState, restoreTemplateDraft, saveTemplateDraft, templateReducer} from "./report-template-state.js?v=05ae835292f5";
import {templateService, toReportTemplate} from "./report-template-service.js?v=dd76380324ae";

// React and the controlled prompt belong to the existing report composer.
export function createUseReportTemplates(React) {
  return function useReportTemplates({scope, prompt, setPrompt, active, notify}) {
    const storage = window.sessionStorage;
    const [entry, setEntry] = React.useState(() => ({scope, draft:restoreTemplateDraft(storage, scope, prompt)}));
    const {draft} = entry;
    const latestPrompt = React.useRef(prompt);
    latestPrompt.current = prompt;
    const latest = React.useRef(draft);
    latest.current = draft;
    function setDraft(value) {
      latest.current = value;
      setEntry({scope, draft:value});
    }
    const [templates, setTemplates] = React.useState([]);
    const [loaded, setLoaded] = React.useState(false);
    const [loadError, setLoadError] = React.useState(false);

    const revision = React.useRef(0);
    const refresh = React.useCallback(async progress => {
      const request = ++revision.current;
      const listed = await templateService.list();
      const items = progress instanceof Map ? listed.map(item => {
        const parsed = progress.get(item.id);
        if (item.status !== "processing" || !parsed) return item;
        if (parsed.status === "processing" && parsed.pct <= item.pct) return item;
        return {...item,...parsed};
      }) : listed;
      if (request === revision.current) { setTemplates(items); setLoaded(true); setLoadError(false); }
      return items;
    },[]);

    React.useLayoutEffect(() => {
      if (!active) return;
      if (entry.scope !== scope) {
        const restored = restoreTemplateDraft(storage, scope, "");
        setDraft(restored);
        if (restored.tplMode || draft.tplMode) setPrompt(restored.prompt);
      }
    }, [scope, active]);

    const retry = React.useCallback(() => {
      setLoadError(false);
      const pending = refresh();
      const request = revision.current;
      pending.catch(() => { if (request === revision.current) setLoadError(true); });
    }, [refresh]);

    React.useEffect(() => {
      if (!active) return;
      retry();
      return () => { ++revision.current; };
    }, [active,retry]);

    React.useEffect(() => {
      if (active && entry.scope === scope) saveTemplateDraft(storage, scope, templateReducer(draft, {type:"EDIT",prompt}));
    }, [active, draft, scope, prompt]);

    const template = templates.find(item => item.id === draft.tpl) || null;
    function dispatch(action) {
      const before = latestPrompt.current;
      const current = templateReducer(latest.current, {type:"EDIT",prompt:before});
      const next = templateReducer(current, action);
      setDraft(next);
      if (next.prompt !== before) {
        latestPrompt.current = next.prompt;
        setPrompt(next.prompt);
      }
      return next;
    }
    React.useEffect(() => {
      if (active && loaded && draft.tpl && !template) dispatch({type:"CANCEL"});
    }, [active, loaded, draft.tpl, template]);

    function recordUse(id) {
      templateService.use(id).then(refresh)
        .catch(() => notify("模板使用记录未能保存，请重试"));
    }
    async function setFavorites(records, fav) {
      await templateService.setFavorites(records, fav);
      await refresh();
    }
    async function favorite(item) {
      try { await templateService.favorite(item.id,!item.fav); await refresh(); }
      catch(error) { notify(error.message); }
    }
    async function remove(ids) {
      if (!ids.length) return;
      await templateService.remove(ids);
      dispatch({type:"DELETE",ids});
      await refresh();
    }
    async function removeFailed(item) {
      if (item.status !== 'failed' || item.official) return;
      try { await remove([item.id]); }
      catch(error) { notify(error.message); }
    }
    function reset() {
      const next = createTemplateState();
      setDraft(next);
      saveTemplateDraft(storage, scope, next);
    }
    function reportFields() {
      if (!template) return {};
      const snapshot = toReportTemplate(template);
      return {template:snapshot.name, template_id:snapshot.id, templateSpec:snapshot};
    }
    return {draft:{...draft,prompt}, template, templates, loaded, loadError, retry, dispatch, reset, recordUse, reportFields, refresh, favorite, setFavorites, remove, removeFailed};
  };
}
