(() => {
  "use strict";

  const modelNameLimit = 120;
  let active = null;

  function unmount() {
    if (!active) return;
    active.dispose();
    active = null;
  }

  function mount(container) {
    unmount();
    const root = document.createElement("section");
    root.className = "wm-settings";
    root.innerHTML = `
      <div class="wm-layout">
        <section class="wm-panel" aria-labelledby="wm-title">
          <div class="wm-toolbar">
            <button class="wm-button" type="button" data-action="home">
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m12 4-6 6 6 6"/></svg>
              返回
            </button>
            <h1 id="wm-title" tabindex="-1">模型管理</h1>
          </div>
          <form class="wm-filters" role="search" aria-label="筛选模型">
            <div class="wm-name-filter">
              <label for="wm-filter-name">模型名称</label>
              <div class="wm-query-field">
                <input id="wm-filter-name" name="filter-name" type="search" maxlength="${modelNameLimit}" placeholder="搜索模型名称" aria-describedby="wm-query-count" autocomplete="off">
                <span id="wm-query-count" class="wm-query-count">0/${modelNameLimit}</span>
              </div>
            </div>
            <label>上架状态<select name="filter-status">
              <option value="">全部状态</option>
              <option value="online">已上架</option>
              <option value="offline">已下架</option>
            </select></label>
            <div class="wm-query-actions">
              <button class="wm-button wm-query" type="submit">查询</button>
              <button class="wm-button" type="button" data-action="reset">重置</button>
            </div>
            <button class="wm-button wm-primary" type="button" data-action="new">
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 3v14M3 10h14"/></svg>
              新增模型
            </button>
          </form>
          <div class="wm-table-scroll">
            <table aria-label="模型列表">
              <colgroup><col class="wm-col-name"><col class="wm-col-address"><col class="wm-col-state"><col class="wm-col-actions"></colgroup>
              <thead><tr><th scope="col">模型名称</th><th scope="col">接入地址</th><th scope="col">上架状态</th><th scope="col">操作</th></tr></thead>
              <tbody></tbody>
            </table>
          </div>
        </section>
        <p class="wm-result" role="status" aria-live="polite"></p>
        <dialog class="wm-dialog" aria-labelledby="wm-dialog-title">
          <form autocomplete="off" novalidate>
            <h2 id="wm-dialog-title">新增模型</h2>
            <div class="wm-fields">
              <label><span>模型名称 <b aria-hidden="true">*</b></span><input name="name" required maxlength="${modelNameLimit}" placeholder="例如 glm-5.3" spellcheck="false"></label>
              <label><span>接入地址 <b aria-hidden="true">*</b></span><input name="endpoint" type="url" required maxlength="500" placeholder="https://gateway.example.test/v1" spellcheck="false"></label>
              <label><span>API Key <small>选填</small></span><input name="key" type="password" autocomplete="new-password" placeholder="仅填写示例值"></label>
              <p class="wm-error" role="alert"></p>
            </div>
            <footer>
              <button class="wm-button" type="button" data-action="cancel">取消</button>
              <button class="wm-button wm-primary" type="submit">保存</button>
            </footer>
          </form>
        </dialog>
      </div>`;

    const controller = new AbortController();
    const listeners = { signal: controller.signal };
    const records = window.WorkbenchModels;
    const body = root.querySelector("tbody");
    const result = root.querySelector(".wm-result");
    const dialog = root.querySelector("dialog");
    const form = dialog.querySelector("form");
    const fields = form.elements;
    const error = form.querySelector(".wm-error");
    const addButton = root.querySelector('[data-action="new"]');
    const nameFilter = root.querySelector('[name="filter-name"]');
    const statusFilter = root.querySelector('[name="filter-status"]');
    const counter = root.querySelector("#wm-query-count");
    let appliedKeyword = "";
    let appliedStatus = "";

    function feedback(message = "", failed = false) {
      result.textContent = message;
      result.classList.toggle("wm-failure", failed);
    }

    function addAction(parent, label, action) {
      const button = document.createElement("button");
      button.className = "wm-action";
      button.type = "button";
      button.dataset.action = action;
      button.textContent = label;
      parent.append(button);
    }

    function modelRow(model) {
      const row = document.createElement("tr");
      row.dataset.id = model.id;
      const nameCell = row.insertCell();
      nameCell.className = "wm-name";
      nameCell.append(document.createTextNode(model.name));
      if (model.isDefault) {
        const badge = document.createElement("span");
        badge.className = "wm-default";
        badge.textContent = "默认";
        nameCell.append(badge);
      }
      const address = row.insertCell();
      address.className = "wm-address";
      address.textContent = model.endpoint;
      const state = document.createElement("span");
      state.className = model.online ? "wm-state wm-online" : "wm-state";
      state.textContent = model.online ? "已上架" : "已下架";
      row.insertCell().append(state);
      const actions = document.createElement("div");
      actions.className = "wm-actions";
      row.insertCell().append(actions);
      addAction(actions, model.online ? "下架" : "上架", model.online ? "offline" : "online");
      if (model.online && !model.isDefault) addAction(actions, "设为默认", "default");
      return row;
    }

    function showEmpty(pose, message, label, action) {
      const row = document.createElement("tr");
      const cell = row.insertCell();
      cell.colSpan = 4;
      const empty = document.createElement("wb-empty");
      empty.setAttribute("pose", pose);
      empty.setAttribute("heading", message);
      empty.setAttribute("size", "compact");
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.action = action;
      button.textContent = label;
      empty.append(button);
      cell.append(empty);
      body.replaceChildren(row);
    }

    function refresh(focusId) {
      try {
        const models = records.list();
        const matches = models.filter(model =>
          model.name.toLowerCase().includes(appliedKeyword) &&
          (appliedStatus === "" || appliedStatus === (model.online ? "online" : "offline"))
        );
        if (matches.length) body.replaceChildren(...matches.map(modelRow));
        else if (!models.length) showEmpty("listen", "暂无模型", "新增模型", "new");
        else if (appliedKeyword && models.some(model=>model.name.toLowerCase().includes(appliedKeyword)))
          showEmpty("seek", "当前状态下没有匹配的模型", "查看全部状态", "allStatus");
        else showEmpty(appliedKeyword?"seek":"sift", appliedKeyword?"未找到匹配的模型":"当前状态下暂无模型", "清除筛选", "reset");
        if (focusId) {
          const row = [...body.rows].find(item => item.dataset.id === focusId);
          (row?.querySelector("button") || statusFilter).focus({ preventScroll: true });
        }
      } catch (cause) {
        showEmpty("cut", "暂时无法读取模型", "重新加载", "retry");
        feedback(cause.message || "读取模型失败。", true);
      }
    }

    function applyFilters() {
      appliedKeyword = nameFilter.value.trim().toLowerCase();
      appliedStatus = statusFilter.value;
      feedback();
      refresh();
    }
    function updateCounter() {
      counter.textContent = nameFilter.value.length + "/" + modelNameLimit;
    }
    nameFilter.addEventListener("input", updateCounter, listeners);
    nameFilter.form.addEventListener("submit", event => {
      event.preventDefault();
      applyFilters();
    }, listeners);

    root.addEventListener("click", event => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const action = button.dataset.action;
      if (action === "home") {
        window.location.hash = "";
        return;
      }
      if (action === "retry" || action === "allStatus") {
        if (action === "allStatus") statusFilter.value = "";
        applyFilters();
        nameFilter.focus();
        return;
      }
      if (action === "reset") {
        nameFilter.value = "";
        statusFilter.value = "";
        updateCounter();
        applyFilters();
        nameFilter.focus();
        return;
      }
      if (action === "new") {
        feedback();
        error.textContent = "";
        form.reset();
        dialog.showModal();
        fields.name.focus();
        return;
      }
      if (action === "cancel") {
        dialog.close();
        return;
      }
      const row = button.closest("tr");
      if (!row) return;
      try {
        if (action === "default") records.setDefault(row.dataset.id);
        else records.setOnline(row.dataset.id, action === "online");
        const label = { default: "已设为默认模型。", online: "已上架。", offline: "已下架。" };
        feedback(label[action]);
        refresh(row.dataset.id);
      } catch (cause) {
        refresh();
        feedback(cause.message || "更新模型失败。", true);
      }
    }, listeners);

    form.addEventListener("submit", event => {
      event.preventDefault();
      try {
        records.register(fields.name.value, fields.endpoint.value);
        form.reset();
        dialog.close();
        feedback("模型已新增并上架。");
        refresh();
      } catch (cause) {
        error.textContent = cause.message || "保存失败，请重试。";
      }
    }, listeners);
    form.addEventListener("input", () => { error.textContent = ""; }, listeners);
    dialog.addEventListener("close", () => {
      form.reset();
      error.textContent = "";
      addButton.focus({ preventScroll: true });
    }, listeners);
    window.addEventListener("workbench:models-changed", () => refresh(), listeners);

    active = {
      refresh,
      dispose() {
        controller.abort();
        form.reset();
        if (dialog.open) dialog.close();
        root.remove();
      }
    };
    container.replaceChildren(root);
    refresh();
    root.querySelector("h1").focus({ preventScroll: true });
  }

  window.WorkbenchModelManagement = Object.freeze({
    mount, unmount, refresh() { active?.refresh(); }
  });
})();
