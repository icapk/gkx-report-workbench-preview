// Shared Arco-style messages for the workbench and embedded report.
(() => {
  'use strict';
  const arcoMessageCss =
    '.arco-message-list{position:fixed;top:calc(var(--portal-header-height, 24px) + 16px);left:0;right:0;z-index:10050;display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 16px;pointer-events:none;box-sizing:border-box}' +
    'dialog .arco-message-list{top:16px}' +
    '.arco-message{display:inline-flex;align-items:center;gap:8px;max-width:min(520px,calc(100vw - 32px));padding:10px 16px;border-radius:4px;background:#ffffff;border:1px solid #e5e6eb;box-shadow:0 4px 10px rgba(0,0,0,.1);color:#1d2129;font:400 14px/22px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;pointer-events:auto;box-sizing:border-box;opacity:0;transition:opacity .16s ease-out}' +
    '.arco-message.is-visible{opacity:1}' +
    '.arco-message.is-leaving{opacity:0;transition-duration:.12s}' +
    '.arco-message-icon{flex:none;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center}' +
    '.arco-message-icon svg{width:18px;height:18px;display:block}' +
    '.arco-message-info .arco-message-icon{color:#1d2129}' +
    '.arco-message-success .arco-message-icon{color:#00b42a}' +
    '.arco-message-warning .arco-message-icon{color:#ff7d00}' +
    '.arco-message-error .arco-message-icon{color:#f53f3f}' +
    '.arco-message-content{font-size:14px;line-height:22px;color:#1d2129;overflow-wrap:anywhere}';
  const arcoMessageIcons = {
    info: '<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4 4 12.954 4 24s8.954 20 20 20Zm-2-28a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm0 6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V22Z"/></svg>',
    success: '<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4 4 12.954 4 24s8.954 20 20 20Zm10.707-24.293a1 1 0 0 0-1.414-1.414L21 30.586l-5.293-5.293a1 1 0 0 0-1.414 1.414l6 6a1 1 0 0 0 1.414 0l13-13Z"/></svg>',
    warning: '<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4 4 12.954 4 24s8.954 20 20 20Zm-2-30a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V14Zm2 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg>',
    error: '<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4 4 12.954 4 24s8.954 20 20 20Zm-6.293-26.293a1 1 0 0 1 1.414 0L24 22.586l4.879-4.879a1 1 0 1 1 1.414 1.414L25.414 24l4.879 4.879a1 1 0 0 1-1.414 1.414L24 25.414l-4.879 4.879a1 1 0 0 1-1.414-1.414L22.586 24l-4.879-4.879a1 1 0 0 1 0-1.414Z"/></svg>'
  };
  function messageHost(dialog) {
    if (dialog?.open) return { doc: document, root: dialog };
    try {
      const parentDoc = window.frameElement?.ownerDocument;
      if (parentDoc && parentDoc !== document && parentDoc.body) return { doc: parentDoc, root: parentDoc.body };
    } catch {}
    return { doc: document, root: document.body };
  }
  function notify(msg, tone, dialog) {
    if (!msg) return;
    const level = tone || (/失败|无法|未能|不足/.test(msg) ? 'error' : /^已/.test(msg) ? 'success' : 'info');
    const { doc, root } = messageHost(dialog);
    if (!doc.getElementById('arco-message-style')) {
      const style = doc.createElement('style');
      style.id = 'arco-message-style';
      style.textContent = arcoMessageCss;
      doc.head.append(style);
    }
    let list = root.querySelector(':scope > .arco-message-list');
    if (!list) {
      list = doc.createElement('div');
      list.className = 'arco-message-list';
      root.append(list);
    }
    // Remove identical existing message so rapid triggers refresh cleanly.
    for (const existing of [...list.children]) {
      if (existing.dataset.msg === msg) {
        clearTimeout(existing._timer);
        existing.remove();
      }
    }
    while (list.children.length >= 3) {
      clearTimeout(list.firstElementChild._timer);
      list.firstElementChild.remove();
    }
    const item = doc.createElement('div');
    item.className = 'arco-message arco-message-' + level;
    item.dataset.msg = msg;
    item.setAttribute('role', level === 'error' ? 'alert' : 'status');
    item.setAttribute('aria-atomic', 'true');
    const icon = doc.createElement('span');
    icon.className = 'arco-message-icon';
    icon.innerHTML = arcoMessageIcons[level] || arcoMessageIcons.info;
    const content = doc.createElement('span');
    content.className = 'arco-message-content';
    content.textContent = msg;
    item.append(icon, content);
    list.append(item);
    requestAnimationFrame(() => item.classList.add('is-visible'));
    const duration = level === 'error' ? 5000 : 3000;
    function dismiss() {
      item.classList.remove('is-visible');
      item.classList.add('is-leaving');
      setTimeout(() => {
        item.remove();
        if (!list.children.length) list.remove();
      }, 180);
    }
    let remaining = duration;
    let started;
    function resume() {
      started = Date.now();
      item._timer = setTimeout(dismiss, remaining);
    }
    item.addEventListener('mouseenter', () => {
      clearTimeout(item._timer);
      remaining = Math.max(0, remaining - (Date.now() - started));
    });
    item.addEventListener('mouseleave', resume);
    resume();
  }
  window.showWorkbenchMessage = notify;
})();
