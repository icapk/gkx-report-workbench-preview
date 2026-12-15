(() => {
  'use strict';
  const library = () => import('../assets/knowledge-library.js?v=aa104a6d4ff7');

  function open({report, issues, initial, version, submit, escape}) {
    const dialog = document.createElement('dialog');
    const files = new Map();
    let loading = false;
    dialog.className = 'qr2 qa-supplement';
    dialog.setAttribute('aria-labelledby','qa-supplement-title');
    dialog.innerHTML = `
      <header><h2 id="qa-supplement-title">补充材料并续写</h2><button type="button" data-qa-cancel aria-label="关闭">×</button></header>
      <div class="qa-form">
        <p class="q2-muted">基于 ${escape(version)} 和当前正文续写，只调整所选问题及关联内容。原稿保留，新稿将重新审查。</p>
        <div class="qa-section-line"><h3>选择未解决问题</h3><button type="button" class="qa-link" data-qa-select-all>全选</button></div>
        <div class="qa-targets">${issues.map(item => `<label>
          <input type="checkbox" name="target" value="${escape(item.id)}" ${item.id===initial?'checked':''}>
          <span><b>${escape(item.title)}</b><small>${escape(item.needed || item.suggestion)}</small></span></label>`).join('')}</div>
        <h3>补充材料</h3>
        <div class="qa-pickers">
          <button type="button" class="q2-btn" data-qa-local>＋ 上传本地文件</button>
          <input type="file" accept=".docx,.xlsx,.txt,.md,.csv,.json" multiple hidden aria-label="选择本地文件">
          <button type="button" class="q2-btn" data-qa-knowledge aria-expanded="false">从知识库选择</button>
        </div>
        <p class="q2-muted">支持 DOCX、XLSX、TXT、MD、CSV 和 JSON，也可以只填写说明。</p>
        <div class="qa-library" hidden></div>
        <div class="qa-attachments" aria-live="polite"></div>
        <label for="qa-note">补充说明</label>
        <textarea id="qa-note" rows="3" placeholder="补充事实、数据来源、适用范围或需要调整的内容"></textarea>
        <p class="q2-muted">补充材料后，问题是否解决以新稿审查结果为准。</p>
      </div>
      <footer><span role="alert"></span><button type="button" class="q2-btn" data-qa-cancel>取消</button>
        <button type="button" class="q2-btn qa-primary" data-qa-start>开始续写</button></footer>`;
    document.body.append(dialog);
    const $ = selector=>dialog.querySelector(selector);
    const all = selector=>[...dialog.querySelectorAll(selector)];
    const notice = $('[role=alert]'), local = $('input[type=file]'), kb = $('.qa-library'), note = $('#qa-note');
    const start = $('[data-qa-start]'), chooseAll = $('[data-qa-select-all]');
    const ids = () => all('[name=target]:checked').map(el=>el.value);
    function update() {
      const selected = ids();
      chooseAll.textContent = selected.length===issues.length?'取消全选':'全选';
      start.disabled = loading || !selected.length || !(files.size || note.value.trim());
      $('[data-qa-local]').disabled = loading;
    }
    function drawFiles() {
      $('.qa-attachments').innerHTML = [...files].map(([id,file])=>`
        <div><span>${escape(file.name)} <small>${file.source==='knowledge'?'知识库':'本地文件'}</small></span>
          <button type="button" class="qa-link" data-remove="${escape(id)}" aria-label="移除${escape(file.name)}">移除</button></div>`).join('');
      all('[data-kb-id]').forEach(el => {el.checked=files.has(el.dataset.kbId);});
      update();
    }
    async function readKnowledge() {
      kb.textContent = '正在读取知识库…';
      try {
        const [kbApi,scope] = await Promise.all([library(),import('../assets/knowledge-scope.js?v=a0b0a5076cda')]);
        const [personal,official] = await Promise.all([kbApi.listPersonalCollections(),kbApi.listOfficialCollectionsWithUploads()]);
        const collections = [...personal.filter(c=>scope.isKnowledgeAdmitted('personal',c.id)),...official];
        if (!dialog.isConnected) return;
        const records = new Map();
        kb.innerHTML = collections.filter(c=>c.files.length).map(collection=>`
          <b>${collection.official?'官方知识库':'个人知识库'} · ${escape(collection.name)}</b>${collection.files.map(file=>{
            const id = (collection.official?'official:':'personal:')+collection.id+':'+file.id;
            const state = kbApi.getKnowledgeFileState(file);
            const text = state.ready && (file.text || (file.sample && file.demoBody) || '').trim();
            if (text) records.set(id,{name:file.name,text,source:'knowledge',collectionId:collection.id,fileId:file.id,official:!!collection.official});
            return `<label><input type="checkbox" data-kb-id="${escape(id)}" ${text?'':'disabled'} ${files.has(id)?'checked':''}>
              ${escape(file.name)} ${text?'':'（'+escape(state.ready?'无可用正文':state.label)+'）'}</label>`;
          }).join('')}`).join('') || '<p>知识库中暂无文件，请上传本地文件或填写说明。</p>';
        kb.onchange = event => {
          const id=event.target.dataset.kbId;
          if (!records.has(id)) return;
          if (event.target.checked) files.set(id,records.get(id)); else files.delete(id);
          notice.textContent=''; drawFiles();
        };
      } catch {
        kb.textContent='无法读取本机知识库，请上传本地文件或填写说明。';
      }
    }
    local.onchange = async () => {
      const inputs = [...local.files];
      local.value = '';
      if (!inputs.length) return;
      loading=true; update(); notice.textContent='正在读取文件…';
      const unreadable=[];
      try {
        const {readLocal,getKnowledgeFileState}=await library();
        for (const file of inputs) {
          if (!dialog.isConnected) return;
          const id = 'local:'+file.name+':'+file.lastModified+':'+file.size;
          if (files.has(id)) continue;
          if (file.size>50*1024*1024) {unreadable.push(file.name+' 超过 50 MB');continue;}
          const result=await readLocal(file);
          if (!getKnowledgeFileState(result).ready || !result.text.trim()) {unreadable.push(file.name+' 无可用正文');continue;}
          files.set(id,{name:file.name,text:result.text,source:'local',blob:file});
        }
        notice.textContent=unreadable.length?'未添加：'+unreadable.join('、'):'';
      } catch {notice.textContent='文件读取失败，请重试或填写说明。';}
      finally {loading=false;drawFiles();}
    };
    dialog.addEventListener('input',()=>{if(!loading) notice.textContent=''; update();});
    dialog.addEventListener('click',async e=>{
      const button=e.target.closest('button');
      if (!button) return;
      const d=button.dataset;
      if ('qaCancel' in d) dialog.close();
      else if ('qaLocal' in d) local.click();
      else if ('qaKnowledge' in d) {
        kb.hidden=!kb.hidden;
        button.setAttribute('aria-expanded',String(!kb.hidden));
        if (!kb.hidden) readKnowledge();
      } else if ('qaSelectAll' in d) {
        const select=ids().length<issues.length;
        all('[name=target]').forEach(el=>{el.checked=select;});
        update();
      } else if ('remove' in d) {
        files.delete(d.remove);drawFiles();
      } else if ('qaStart' in d && !start.disabled) {
        const selected=[...files.values()];
        const payload={ids:ids(),note:note.value.trim(),files:selected,version};
        let refs=[];
        loading=true;update();
        try {
          refs=await window.GkxQualityMaterials.save(selected,report);
          if (!dialog.open) {await window.GkxQualityMaterials.remove(refs);return;}
          submit({...payload,materialRefs:refs});
          dialog.close();
        } catch(error) {
          notice.textContent=error.message||'续写未启动，请重试。';
          await window.GkxQualityMaterials.remove(refs);
        } finally {loading=false;update();}
      }
    });
    dialog.onclose=()=>dialog.remove();
    update();
    dialog.showModal();
  }
  window.GkxQualitySupplement = {open};
})();
