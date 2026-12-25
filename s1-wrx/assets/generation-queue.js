/* Shared queue controls for the report generation views. */
(() => {
  'use strict';
  const icons = {
    grip: '<circle cx="8" cy="5" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="8" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="8" cy="19" r="1"/><circle cx="15" cy="19" r="1"/>',
    edit: '<path d="m4 16 12-12 4 4L8 20l-5 1zM13 7l4 4"/>',
    now: '<path d="M12 17V4m-6 6 6-6 6 6M5 21h14"/>',
    save: '<path d="m4 12 5 5L20 6"/>',
    cancel: '<path d="m6 6 12 12M18 6 6 18"/>',
    remove: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/>'
  };
  const element = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  let tip, anchor, showTimer;
  function hideTip() {
    clearTimeout(showTimer);
    if (tip) tip.hidden = true;
    anchor = null;
  }
  function showTip(button) {
    if (!button || button === anchor) return;
    hideTip();
    anchor = button;
    showTimer = setTimeout(() => {
      if (!button.isConnected) return hideTip();
      if (!tip) {
        tip = element('div', 'gq-tip');
        tip.setAttribute('aria-hidden', 'true');
        document.body.append(tip);
      }
      tip.textContent = button.dataset.gqTip || button.getAttribute('aria-label');
      tip.hidden = false;
      const box = button.getBoundingClientRect();
      const x = box.left + (box.width - tip.offsetWidth) / 2;
      tip.style.left = Math.max(4, Math.min(innerWidth - tip.offsetWidth - 4, x)) + 'px';
      tip.style.top = (box.top >= tip.offsetHeight + 8 ? box.top - tip.offsetHeight - 5 : box.bottom + 5) + 'px';
    }, 180);
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'touch') showTip(e.target.closest?.('[data-gq-tip]'));
  });
  document.addEventListener('focusin', e => showTip(e.target.closest?.('[data-gq-tip]')));
  function leaveTip(e) {
    if (anchor?.contains(e.target) && !anchor.contains(e.relatedTarget)) hideTip();
  }
  document.addEventListener('pointerout', leaveTip);
  document.addEventListener('focusout', leaveTip);
  document.addEventListener('pointerdown', hideTip);
  document.addEventListener('scroll', hideTip, true);
  window.addEventListener('resize', hideTip);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });

  function control(label, action, icon = action) {
    const button = element('button', 'gq-action');
    button.type = 'button';
    button.dataset.action = action;
    button.setAttribute('aria-label', label);
    button.dataset.gqTip = action === 'move' ? '拖动排序' : label;
    button.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[icon] + '</svg>';
    if (action === 'now') button.append(element('span', '', '立即'));
    return button;
  }

  window.createGenerationQueue = function(root, {initial = [], onChange, onImmediate}) {
    let items = initial.slice(), editId = null, draft = '', drag = null;
    root.classList.add('generation-queue');
    root.setAttribute('aria-label', '待处理消息');
    const heading = element('div', 'gq-heading');
    const list = element('ol', 'gq-list');
    root.replaceChildren(heading, list);

    function render() {
      if (anchor && root.contains(anchor)) hideTip();
      root.hidden = !items.length;
      heading.textContent = '待处理消息 · ' + items.length;
      const currentEditor = list.querySelector('.gq-editor')?.closest('li');
      const nodes = items.map(item => {
        if (item.id === editId && currentEditor?.dataset.id === editId) return currentEditor;
        const row = element('li', 'gq-row');
        row.dataset.id = item.id;
        if (editId === item.id) {
          const editor = element('textarea', 'gq-editor');
          editor.setAttribute('aria-label', '编辑消息');
          editor.value = draft;
          editor.rows = 2;
          const actions = element('div', 'gq-edit-actions');
          const save = control('保存', 'save');
          save.disabled = !draft.trim();
          actions.append(control('取消', 'cancel'), save);
          row.append(editor, actions);
        } else {
          const grip = control('拖动排序，上下方向键也可移动', 'move', 'grip');
          const content = element('span', 'gq-query', item.text);
          content.title = item.text;
          row.append(grip, content, control('立即执行', 'now'), control('编辑', 'edit'), control('删除', 'delete', 'remove'));
        }
        return row;
      });
      // An earlier message can be consumed while a later one is being edited.
      // Keep the editor mounted so its focus and composition survive the update.
      const editorIndex = nodes.indexOf(currentEditor);
      if (editorIndex < 0) list.replaceChildren(...nodes);
      else {
        for (const row of Array.from(list.children)) {
          if (row !== currentEditor) row.remove();
        }
        currentEditor.before(...nodes.slice(0, editorIndex));
        currentEditor.after(...nodes.slice(editorIndex + 1));
      }
    }
    function changed() { render(); onChange(items.slice()); }
    function remove(id) {
      items = items.filter(item => item.id !== id);
      if (editId === id) editId = null;
      changed();
    }
    function move(id, to) {
      const from = items.findIndex(item => item.id === id);
      if (from < 0 || from === to || to < 0 || to >= items.length) return;
      items.splice(to, 0, items.splice(from, 1)[0]);
      changed();
    }
    function refocus(id, action) {
      const row = Array.from(list.children).find(el => el.dataset.id === id);
      row?.querySelector('[data-action="' + action + '"]')?.focus({preventScroll:true});
    }
    function finishEdit(save) {
      const id = editId, item = items.find(item => item.id === id);
      if (save && (!item || !draft.trim())) return;
      editId = null;
      if (save) { items = items.map(row => row.id === id ? {...row, text:draft.trim()} : row); changed(); }
      else render();
      refocus(id, 'edit');
    }
    list.addEventListener('click', e => {
      const btn = e.target.closest('button'), row = btn?.closest('li');
      if (!row) return;
      const item = items.find(item => item.id === row.dataset.id);
      if (!item) return;
      switch (btn.dataset.action) {
        case 'now': if (onImmediate(item)) remove(item.id); break;
        case 'delete': remove(item.id); break;
        case 'edit':
          editId = item.id; draft = item.text; render();
          list.querySelector('textarea').focus(); break;
        case 'cancel': finishEdit(false); break;
        case 'save': finishEdit(true); break;
      }
    });
    list.addEventListener('input', e => {
      if (!e.target.matches('.gq-editor')) return;
      draft = e.target.value;
      list.querySelector('[data-action="save"]').disabled = !draft.trim();
    });
    list.addEventListener('keydown', e => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.target.matches('.gq-editor')) {
        if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey)) {
          e.preventDefault(); e.stopPropagation(); finishEdit(e.key === 'Enter');
        }
      } else if (e.target.closest('[data-action="move"]') && ['ArrowUp','ArrowDown'].includes(e.key)) {
        e.preventDefault(); e.stopPropagation();
        const id = e.target.closest('li').dataset.id;
        move(id, items.findIndex(item => item.id === id) + (e.key === 'ArrowUp' ? -1 : 1));
        refocus(id, 'move');
      }
    });
    list.addEventListener('pointerdown', e => {
      const grip = e.target.closest('[data-action="move"]');
      if (!grip || !e.isPrimary || e.button !== 0) return;
      e.preventDefault();
      drag = {id:grip.closest('li').dataset.id, pointer:e.pointerId, to:null};
      list.setPointerCapture(e.pointerId);
    });
    list.addEventListener('pointermove', e => {
      if (drag?.pointer !== e.pointerId) return;
      const bounds = list.getBoundingClientRect();
      if (e.clientY < bounds.top + 20) list.scrollTop -= 12;
      else if (e.clientY > bounds.bottom - 20) list.scrollTop += 12;
      const row = document.elementFromPoint(e.clientX, e.clientY)?.closest('.gq-row');
      list.querySelector('[data-drop]')?.removeAttribute('data-drop');
      drag.to = row && list.contains(row) ? row.dataset.id : null;
      if (drag.to && drag.to !== drag.id) row.dataset.drop = items.findIndex(i=>i.id===drag.to) > items.findIndex(i=>i.id===drag.id) ? 'after' : 'before';
    });
    function endDrag(e) {
      if (drag?.pointer !== e.pointerId) return;
      const {id,to} = drag; drag = null;
      list.querySelector('[data-drop]')?.removeAttribute('data-drop');
      if (e.type === 'pointerup' && to) move(id, items.findIndex(item => item.id === to));
    }
    list.addEventListener('pointerup', endDrag);
    list.addEventListener('lostpointercapture', endDrag);
    list.addEventListener('pointercancel', endDrag);
    render();
    return {
      get first() { return items[0]; },
      get items() { return items.slice(); },
      get held() { return !!drag || (editId !== null && editId === items[0]?.id); },
      add(text) { if (!text.trim()) return; items.push({id:crypto.randomUUID(),text:text.trim()}); changed(); },
      remove,
      reset(next = []) { items = next.slice(); editId = null; drag = null; render(); }
    };
  };
})();
