import React, { useEffect, useRef, useState } from 'react';
import { Button, Checkbox, Input, Modal, Upload } from './arco.js';

const accepted = '.docx,.xlsx,.txt,.md,.csv,.json';

export default function MaterialDialog({issues, initial, version, submit, close, portal}) {
  const {readFiles, knowledgeGroups} = window.GkxQualitySupplement;
  const [ids, setIds] = useState([initial]);
  const [files, setFiles] = useState(new Map());
  const [note, setNote] = useState('');
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [library, setLibrary] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [libraryError, setLibraryError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState('');
  const alive = useRef(true);
  const working = useRef(false);
  const batch = useRef(null);
  useEffect(() => () => { alive.current = false; }, []);
  function cancel() { alive.current=false; close(); }
  useEffect(() => {
    if (!libraryOpen) return;
    let active=true;
    setLibrary(null); setLibraryError('');
    knowledgeGroups().then(groups => {if (active) setLibrary(groups);})
      .catch(()=>{if (active) setLibraryError('无法读取本机知识库，请上传本地文件或填写说明。');});
    return () => {active=false;};
  }, [libraryOpen,attempt]);

  function selectFile(key, material, checked) {
    setNotice('');
    setFiles(previous => {
      const next=new Map(previous);
      if (checked) next.set(key,material); else next.delete(key);
      return next;
    });
  }
  async function readBatch(inputs) {
    working.current=true; setBusy('read'); setNotice('正在读取文件…');
    try {
      const {records,skipped}=await readFiles(inputs,files);
      if (!alive.current) return;
      setFiles(previous=>new Map([...previous,...records]));
      setNotice(skipped.length?'未添加：'+skipped.join('、'):'');
    } catch { if (alive.current) setNotice('文件读取失败，请重试或填写说明。'); }
    finally { if (alive.current) {working.current=false;setBusy('');} }
  }
  async function start() {
    if (working.current || !ids.length || !(files.size || note.trim())) return;
    working.current=true; setBusy('submit'); setNotice('');
    try {
      await submit({ids,note:note.trim(),files:[...files.values()],version},()=>alive.current);
      if (alive.current) close();
    } catch (error) { if (alive.current) setNotice(error.message || '续写未启动，请重试。'); }
    finally { if (alive.current) {working.current=false;setBusy('');} }
  }
  const allSelected=ids.length===issues.length;
  return <Modal visible title="补充材料并续写" className="qa-material-dialog" maskClosable={false} focusLock autoFocus getPopupContainer={()=>portal}
    aria-label="补充材料并续写" onCancel={cancel} onOk={start} okText="开始续写" cancelText="取消"
    okButtonProps={{disabled:!!busy || !ids.length || !(files.size || note.trim()),loading:busy==='submit'}}>
    <p className="qa-meta">基于 {version} 和当前正文续写，只调整所选问题及关联内容。原稿保留，新稿将重新审查。</p>
    <div className="qa-between"><h3>选择未解决问题</h3><Button type="text" size="small" onClick={()=>{setNotice('');setIds(allSelected?[]:issues.map(i=>i.id));}}>{allSelected?'取消全选':'全选'}</Button></div>
    <div className="qa-target-list">{issues.map(i=><Checkbox key={i.id} value={i.id} checked={ids.includes(i.id)}
      onChange={check=>{setNotice('');setIds(previous=>check?[...previous,i.id]:previous.filter(id=>id!==i.id));}}>
      <strong>{i.title}</strong><small>{i.needed||i.suggestion}</small>
    </Checkbox>)}</div>
    <h3>补充材料</h3>
    <div className="qa-action-row">
      <Upload autoUpload={false} showUploadList={false} multiple accept={accepted} disabled={!!busy}
        beforeUpload={(_,inputs)=>{
          if (batch.current!==inputs && !working.current) {
            batch.current=inputs;
            void readBatch(Array.from(inputs).filter(f=>/\.(docx|xlsx|txt|md|csv|json)$/i.test(f.name)));
          }
          return false;
        }}><Button size="small" disabled={!!busy}>上传本地文件</Button></Upload>
      <Button size="small" aria-expanded={libraryOpen} onClick={()=>setLibraryOpen(v=>!v)}>从知识库选择</Button>
    </div>
    <p className="qa-meta">支持 DOCX、XLSX、TXT、MD、CSV 和 JSON，也可以只填写说明。</p>
    {libraryOpen && <div className="qa-library" aria-live="polite">
      {libraryError ? <wb-empty pose="cut" size="rail" heading="知识库读取失败" note={libraryError}>
        <button type="button" onClick={()=>setAttempt(value=>value+1)}>重新加载</button>
      </wb-empty> : !library ? <wb-skeleton layout="rows" role="status" aria-label="正在读取知识库"/> :
        !library.length && <wb-empty pose="listen" size="rail" heading="知识库中暂无文件" note="可以上传本地文件或填写说明。"/>}
      {library?.map((group,i)=><section key={i}><strong>{group.title}</strong>{group.files.map(f=><Checkbox key={f.key}
        checked={files.has(f.key)} disabled={!f.material} onChange={check=>selectFile(f.key,f.material,check)}>{f.label}</Checkbox>)}</section>)}
    </div>}
    {!!files.size && <div className="qa-file-list" aria-live="polite">{[...files].map(([key,file])=>
      <div key={key}><span>{file.name} <small>{file.source==='knowledge'?'知识库':'本地文件'}</small></span>
        <Button type="text" size="mini" aria-label={'移除'+file.name} onClick={()=>selectFile(key,null,false)}>移除</Button></div>)}</div>}
    <label className="qa-field-label" htmlFor="qa-note">补充说明</label>
    <Input.TextArea id="qa-note" value={note} onChange={v=>{setNote(v);setNotice('');}} rows={3}
      placeholder="补充事实、数据来源、适用范围或需要调整的内容"/>
    <p className="qa-meta">补充材料后，问题是否解决以新稿审查结果为准。</p>
    {notice && <p role="alert" className="qa-notice">{notice}</p>}
  </Modal>;
}
