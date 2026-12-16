(() => {
  'use strict';
  const library = () => import('../assets/knowledge-library.js?v=aa104a6d4ff7');

  async function knowledgeGroups() {
    const [kb,scope] = await Promise.all([library(),import('../assets/knowledge-scope.js?v=a0b0a5076cda')]);
    const [personal,official] = await Promise.all([kb.listPersonalCollections(),kb.listOfficialCollectionsWithUploads()]);
    return [...personal.filter(c=>scope.isKnowledgeAdmitted('personal',c.id)),...official]
      .filter(c=>c.files.length)
      .map(c=>({
        title:(c.official?'官方知识库':'个人知识库')+' · '+c.name,
        files:c.files.map(file=>{
          const state=kb.getKnowledgeFileState(file);
          const text=state.ready && (file.text || (file.sample && file.demoBody) || '').trim();
          return {
            key:(c.official?'official:':'personal:')+c.id+':'+file.id,
            label:file.name+(text?'':'（'+(state.ready?'无可用正文':state.label)+'）'),
            material:text ? {name:file.name,text,source:'knowledge',collectionId:c.id,fileId:file.id,official:!!c.official} : null
          };
        })
      }));
  }

  async function readFiles(inputs, existing) {
    const {readLocal,getKnowledgeFileState}=await library();
    const records=[], skipped=[];
    for (const file of inputs) {
      const key='local:'+file.name+':'+file.lastModified+':'+file.size;
      if (existing.has(key)) continue;
      if (file.size>50*1024*1024) { skipped.push(file.name+' 超过 50 MB'); continue; }
      const result=await readLocal(file);
      if (!getKnowledgeFileState(result).ready || !result.text.trim()) { skipped.push(file.name+' 无可用正文'); continue; }
      records.push([key,{name:file.name,text:result.text,source:'local',blob:file}]);
    }
    return {records,skipped};
  }
  window.GkxQualitySupplement={knowledgeGroups,readFiles};
})();
