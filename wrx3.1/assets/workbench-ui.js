// Shared by the workbench and the isolated report / graph documents.
(() => {
  'use strict';
  const tip = document.createElement('div');
  tip.id = 'wb-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  if (tip.showPopover) tip.setAttribute('popover', 'manual');

  const targets = '[data-tip], [title], button[aria-label], [role="button"][aria-label], [role="tab"][aria-label]';
  const custom = 'iframe, [data-slot="tooltip-trigger"], [data-gq-tip], .expert-help, .progress-indicator, .arco-trigger-popup, [role="tooltip"]';
  let current, timer;
  const clamp = (n, a, b) => Math.max(a, Math.min(n, b));

  function dismiss() {
    if (!current) return;
    clearTimeout(timer);
    monitor.disconnect();
    const { el, title, temporaryName } = current;
    current = null;
    if (tip.matches('[popover]') && !tip.hidden) tip.hidePopover();
    tip.hidden = true;
    if (title && el.getAttribute('title') === '') el.title = title;
    if (temporaryName && el.getAttribute('aria-label') === title) el.removeAttribute('aria-label');
    const ids = el.getAttribute('aria-describedby')?.split(/\s+/);
    if (ids?.includes(tip.id)) {
      const previous = ids.filter(id => id !== tip.id).join(' ');
      if (previous) el.setAttribute('aria-describedby', previous);
      else el.removeAttribute('aria-describedby');
    }
  }

  function present() {
    const { el, label, point } = current;
    if (!el.isConnected || !el.getClientRects().length || el.matches('[aria-expanded="true"][aria-haspopup]')) return dismiss();
    const rect = el.getBoundingClientRect();
    const anchor = point || rect;
    const center = point ? point.left : rect.left + rect.width / 2;
    const portal = el.closest('dialog[open]') || document.body;
    if (tip.parentNode !== portal) portal.append(tip);
    tip.textContent = label;
    tip.hidden = false;
    tip.showPopover?.();
    monitor.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden']});
    const { offsetWidth: w, offsetHeight: h } = tip;
    const x = clamp(center - w / 2, 8, innerWidth - w - 8);
    const preferBelow = el.closest('.ins-header, .side-head, .rw-view-nav, .dialog-header');
    const below = (preferBelow && anchor.bottom + h + 18 <= innerHeight) ||
      (anchor.top < h + 18 && innerHeight - anchor.bottom > anchor.top);
    const y = below ? anchor.bottom + 10 : anchor.top - h - 10;
    tip.dataset.side = below ? 'bottom' : 'top';
    tip.style.left = Math.round(x) + 'px';
    tip.style.top = Math.round(clamp(y, 8, innerHeight - h - 8)) + 'px';
    tip.style.setProperty('--wb-arrow', Math.round(clamp(center - x, 10, w - 10)) + 'px');
    if (el.getAttribute('aria-label') !== label) {
      el.setAttribute('aria-describedby', [el.getAttribute('aria-describedby'), tip.id].filter(Boolean).join(' '));
    }
  }

  function prepare(el, keyboard, point) {
    if (el === current?.el) return;
    dismiss();
    if (!el || !(el instanceof HTMLElement) || el.closest(custom) || el.matches('[aria-haspopup][aria-expanded="true"]')) return;
    const title = el.title;
    const text = el.textContent.trim();
    const icon = !text || /^[×…⋯+✕−?]$/.test(text);
    const label = el.dataset.tip || el.getAttribute('aria-description') || title || (icon && el.getAttribute('aria-label'));
    if (!label) return;
    // A native title can also be the only accessible name of an icon.
    const temporaryName = title && icon && !el.hasAttribute('aria-label') && !el.hasAttribute('aria-labelledby');
    if (temporaryName) el.setAttribute('aria-label', title);
    if (title) el.title = '';
    current = { el, title, label, point, temporaryName };
    if (el.matches('.qr-review, .qr-report, .qr-node[data-selected]')) return;
    // Suppress duplicate full-length labels, keep the complete title on clipped rows.
    if (!el.matches('.qr-node') && label === text && el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1 &&
        !Array.from(el.children).some(child => child.scrollWidth > child.clientWidth + 1)) return;
    timer = setTimeout(present, keyboard ? 180 : 360);
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch' || e.buttons) return;
    const el = e.target.closest(targets);
    if (el?.id !== 'editor') prepare(el, false);
  });
  // Highlight hit testing is performed on text ranges, not elements. Anchor
  // the help to the actual line even when the editor spans many screens.
  const editor = document.getElementById('editor');
  if (editor) document.addEventListener('pointermove', e => {
    const el = editor;
    if (!el.contains(e.target)) return;
    if (el.dataset.tip && !e.buttons && e.pointerType !== 'touch') {
      prepare(el, false, { left: e.clientX, top: e.clientY - 12, bottom: e.clientY + 16 });
      if (current?.point && tip.hidden) current.point = { left: e.clientX, top: e.clientY - 12, bottom: e.clientY + 16 };
    } else if (current?.el === el) dismiss();
  });
  document.addEventListener('focusin', e => {
    if (e.target.matches(':focus-visible') && !e.target.closest('#editor')) prepare(e.target.closest(targets), true);
  });
  for (const type of ['pointerout', 'focusout']) document.addEventListener(type, e => {
    if (current?.el.contains(e.target) && !current.el.contains(e.relatedTarget)) dismiss();
  });
  for (const type of ['pointerdown', 'click', 'keydown', 'scroll', 'resize', 'blur', 'close', 'hashchange']) {
    window.addEventListener(type, dismiss, { capture: true, passive: true });
  }
  // A keyboard shortcut or a refresh can replace the active control without
  // sending a pointerout event. Close a tooltip whose trigger has gone away.
  const monitor = new MutationObserver(() => {
    if (current && (!current.el.isConnected || !current.el.getClientRects().length)) dismiss();
  });

  // Only move the browser's default close-button focus. Respect explicit focus
  // choices in review, preview, upload, and confirmation dialogs.
  document.addEventListener('toggle', e => {
    const dialog = e.target;
    if (!dialog.matches?.('dialog[open]') || !document.activeElement.matches('.close-button, .lib-close, [aria-label^="关闭"]')) return;
    const input = dialog.querySelector('input:not([type]), input:is([type=text],[type=search]), textarea');
    if (input && !input.disabled && !input.readOnly && input.getClientRects().length && !dialog.querySelector('[autofocus]')) {
      input.focus({ preventScroll: true });
    }
  }, true);
})();
