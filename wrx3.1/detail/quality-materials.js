(() => {
  'use strict';
  const dbName = 'wrx3.1:gkx-quality-files-v1-ui';
  const pending = new WeakMap();
  const list = value => Array.isArray(value) ? value : [];
  const label = f => typeof f === 'string' ? f : f?.name || f?.title || '';
  const denied = f => f?.deleted || f?.accessDenied || f?.hasPermission === false || f?.canRead === false ||
    f?.canDownload === false || f?.downloadAllowed === false || f?.access === false ||
    [f?.access,f?.status].some(s => /^(403|forbidden|denied|restricted|无权限|权限不足|无权访问|无权查看原文|禁止下载)$/i.test(String(s).trim()));

  // Only this feature's separate upload store is writable. Missing legacy stores stay missing.
  function store(db, table, action, write=false) {
    return new Promise((resolve,reject) => {
      const req=indexedDB.open(db);
      req.onupgradeneeded = () => write && db===dbName ? req.result.createObjectStore(table) : req.transaction.abort();
      req.onerror = req.onblocked = () => reject(Error('附件存储不可用。'));
      req.onsuccess = () => {
        const conn=req.result;
        let tx;
        try {
          tx=conn.transaction(table,write?'readwrite':'readonly');
          const op=action(tx.objectStore(table));
          tx.oncomplete = () => resolve(op?.result);
          tx.onabort = () => reject(Error('附件读写失败，请检查本机存储。'));
        } catch(error) { tx?.abort(); reject(error); }
        finally { conn.close(); }
      };
    });
  }
  const get = (db,table,id) => store(db,table,s=>s.get(id)).catch(()=>null);
  const owner = r => JSON.stringify([r?.sessionId,r?.revision]);
  async function save(files,report) {
    const refs=[], uploads=[];
    for (const f of files) {
      if (!f.name || denied(f)) throw Error('补充材料不可用。');
      const {name,source,fileId,collectionId,official}=f;
      if (source==='knowledge' && fileId && collectionId) refs.push({name,source,fileId,collectionId,official});
      else if (source==='local' && f.blob instanceof Blob) {
        const id=crypto.randomUUID();
        uploads.push({id,name,blob:f.blob}); refs.push({name,source,id});
      } else throw Error('补充材料缺少原件或来源。');
    }
    if (uploads.length) {
      if (!report?.sessionId) throw Error('请重新打开当前报告。');
      await store(dbName,'files',s=>uploads.forEach(f=>s.add({...f,owner:owner(report)},f.id)),true);
      pending.set(refs,uploads.map(f=>f.id));
    }
    return refs;
  }
  async function remove(refs) {
    const ids=pending.get(refs);
    if (!ids) return;
    await store(dbName,'files',s=>ids.forEach(id=>s.delete(id)),true);
    pending.delete(refs);
  }

  function originalFiles(report,entries) {
    const details=list(report.sourceDetails);
    const key='wrx3.1:gkx-writing-prototype:workspace-v1';
    let row;
    try { row=JSON.parse(localStorage.getItem(key))?.reports?.find(r=>r.id===report.sessionId); } catch {}
    const current=report.revision && row?.session?.runId===report.revision && row.publishedReport?.revision===report.revision;
    if (current && (denied(row)||denied(row.publishedReport))) return [];
    const linked=current?[...list(row.attachments),...list(row.knowledgeFiles),...list(row.session.state?.definition?.outlineSettings?.files)]:[];
    const files=details.length?details:linked.length?linked:list(entries).filter(f=>
      f?.source==='outline'||f?.originalId||f?.fileId||(!f?.url&&!f?.href&&(f?.text||f?.excerpt)));
    return files.map((f,i)=>{
      // Old prototype snapshots keep only title/text. Recover IDs solely by matching run and slot.
      const match=f.id?linked.find(a=>a.id===f.id):linked.length===files.length?linked[i]:null;
      const ref=match && label(match)===label(f) ? match : null;
      const blocked=denied(f)||denied(ref)||list(entries).some(a=>label(a)===label(f)&&denied(a));
      return {...ref,...f,name:label(f),accessDenied:blocked};
    });
  }

  async function collect(report,task,entries) {
    if (denied(report) || denied(task)) return [];
    const out=[], missing=[], first=task.task===1;
    const text=(name,body)=>out.push({name,blob:new Blob(['\ufeff',body],{type:'text/plain;charset=utf-8'})});
    let catalog;
    async function knowledge(ref) {
      if (!ref.collectionId || !ref.fileId) return null;
      let group;
      if (!catalog) {
        const kb=await import('../assets/knowledge-library.js?v=05026efb5704');
        const scope=await import('../assets/knowledge-scope.js?v=15b3b0a20cd3');
        catalog=[...(await kb.listPersonalCollections()).filter(c=>scope.isKnowledgeAdmitted('personal',c.id)),
          ...await kb.listOfficialCollectionsWithUploads()];
      }
      const groups=catalog.filter(c=>c.id===ref.collectionId && (ref.official==null || !!c.official===ref.official));
      if (groups.length===1) group=groups[0];
      const file=group?.files?.find(f=>f.id===ref.fileId && f.name===ref.name);
      return file && !denied(group) && !denied(file) ? file : null;
    }
    const refs=first?originalFiles(report,entries):list(task.materialRefs);
    const names=first?[]:list(task.materials).map(label);
    for (const ref of refs) {
      const name=label(ref), idx=names.indexOf(name);
      if (!first && list(task.materials).length && idx<0) continue;
      if (idx>=0) names.splice(idx,1);
      if (!name || denied(ref)) { missing.push('受限材料未导出'); continue; }
      let blob, excerpt=ref.text||ref.excerpt;
      if (ref.source==='knowledge'||ref.collectionId||ref.fileId) {
        const f=await knowledge(ref).catch(()=>null);
        if (!f) { missing.push('知识库材料不可用或无访问权限'); continue; }
        blob=f.blob; excerpt=f.text||(f.sample&&f.demoBody)||excerpt;
      } else if (!first && ref.source==='local' && ref.id) {
        const stored=await get(dbName,'files',ref.id);
        if (stored?.owner===owner(report) && stored.name===name) blob=stored.blob;
      } else if (first && (ref.originalId||ref.id) && (!ref.source||ref.source==='local')) {
        blob=await get('wrx3.1:gkx-report-attachments-v1','originals',ref.originalId||ref.id);
      }
      if (blob instanceof Blob) out.push({name,blob});
      else if (typeof excerpt==='string' && excerpt.trim()) text(name+'（文本摘录，非原件）.txt',excerpt);
      else missing.push(name+'（未保存原件或本机不可用）');
    }
    names.forEach(name=>missing.push(name+'（历史记录仅保存文件名）'));
    if (!first && task.note?.trim()) text('补充说明.txt',task.note.trim());
    if (missing.length) text('未附原件清单.txt',missing.join('\r\n'));
    return out;
  }
  window.GkxQualityMaterials={collect,save,remove};
})();
