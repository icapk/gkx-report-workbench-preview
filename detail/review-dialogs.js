(() => {
  'use strict';
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const icon=(name,size=15)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+({
    down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',right:'m9 6 6 6-6 6',arrow:'M5 19 19 5M6 5h13v13',
    close:'M6 6l12 12M6 18 18 6',plus:'M12 5v14M5 12h14',check:'m5 12 4 4L19 6',
    again:'M21 12a9 9 0 1 1-3-6.7L21 8m0-6v6h-6',
    doc:'M6 3h8l5 5v13H5V3zm8 0v6h5M9 13h6m-6 4h4',select:'M5 9V5h4m6 0h4v4M5 15v4h4m4-7 4 9 1-3 3-1z',
    search:'M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 5 6',
    logic:'M9 6H5v4h4zm10 8h-4v4h4zm-4 2H7v-6m2-2h8v6',
    scale:'M12 3v18m-5 0h10M3 7h18M6 7l-4 8a5 5 0 0 0 8 0zm12 0-4 8a5 5 0 0 0 8 0z',
    save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5'
  })[name]+'"/></svg>';
  const btn=(action,label,style='',extra='')=>'<button type="button" data-au="'+action+'" class="'+style+'" '+extra+'>'+label+'</button>';
  const line=(left,right,style='')=>'<div class="au-line '+style+'">'+left+right+'</div>';
  const note=msg=>'<p class="au-note">'+msg+'</p>';
  const when=t=>new Date(t).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
  const states={pending:'待处理',applied:'已采纳 · 待复审',ignored:'已忽略',pass:'复审通过'};
  const summary=t=>t.full?t.total==null?'待核验':t.total+' 分':t.pointReview?'单条观点':'历史记录';
  const taskName=t=>(t.full?'全文观点':t.pointReview?'单条观点':'历史记录')+' · 第 '+t.round+' 轮';
  const labelScore=n=>n==null?'待核验':n+' 分';
  const row=(label,value)=>line('<span>'+label+'</span>','<strong>'+value+'</strong>','au-detail');
  const message=s=>'<div class="au-message">'+s+'</div>';
  const pairs=(list,selected)=>Object.entries(list).map(([value,text])=>'<option value="'+value+'"'+(value===selected?' selected':'')+'>'+esc(text)+'</option>').join('');
  function connect({data,refresh,archive,report,undoEdit}) {
    const {db,save}=data;
    const {standards,methods,bands,qualityScore}=window.ReviewEngine;
    const dialog=document.createElement('dialog');
    dialog.className='au-modal';dialog.setAttribute('aria-labelledby','au-dialog-title');
    document.body.append(dialog);
    // A detail view reuses the same native dialog. Keep the previous view's
    // rows, disclosure state and scroll offset until the user returns to it.
    const trail=[];
    const close=()=>{trail.length=0;dialog.close();};
    function back(){
      const view=trail.pop();
      if(!view)return close();
      dialog.replaceChildren(...view.nodes);
      dialog.onclick=view.click;
      view.body.scrollTop=view.scroll;
      view.trigger.focus({preventScroll:true});
    }
    dialog.addEventListener('keydown',e=>{
      if(e.key!=='Escape'||e.defaultPrevented||e.isComposing)return;
      e.preventDefault();
      e.stopPropagation();
      if(!e.repeat)back();
    });
    dialog.addEventListener('cancel',e=>{
      if(trail.length){e.preventDefault();back();}
    });
    dialog.addEventListener('close',()=>{if(!dialog.open)trail.length=0;});
    const cancel=btn('close','取消','au-outline');
    const confirm=label=>btn('ok',label,'au-solid');
    function show(title,content,actions,act=()=>{}){
      if(!dialog.open)trail.length=0;
      dialog.innerHTML='<header>'+line('<h2 id="au-dialog-title">'+esc(title)+'</h2>',btn('close',icon('close',18),'au-square','aria-label="关闭"'))+'</header>'+
        '<div class="au-modal-body">'+content+'</div><p id="au-error" role="alert" class="au-error" hidden></p>'+
        (actions?'<footer>'+actions+'</footer>':'');
      dialog.onclick=e=>{
        const target=e.target.closest('button[data-au]');
        if(target){
          const [op,param]=target.dataset.au.split(':');
          if(op==='close')return target.closest('footer')?back():close();
          if(op==='back'&&trail.length)return back();
          if(['add','edit','delete','edits','save','record'].includes(op)){
            const body=dialog.querySelector('.au-modal-body');
            trail.push({nodes:[...dialog.childNodes],click:dialog.onclick,trigger:target,body,scroll:body.scrollTop});
          }
          act(op,Number(param));
        }
      };
      if(!dialog.open)dialog.showModal();
      if(trail.length){
        const button=dialog.querySelector('footer [data-au="back"]');
        if(button&&button.textContent.startsWith('返回'))button.textContent='返回上一级';
      }
      const heading=dialog.querySelector('h2');
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
    function clearError(){
      const area=dialog.querySelector('[role=alert]');
      if(area.hidden)return;
      area.hidden=true;area.textContent='';
      const field=dialog.querySelector('[aria-invalid=true]');
      field?.removeAttribute('aria-invalid');
      field?.removeAttribute('aria-describedby');
    }
    dialog.addEventListener('input',e=>{
      const field=dialog.querySelector('[aria-invalid=true]');
      if(!field||e.target===field||e.target.matches('select,[type=checkbox]'))clearError();
    });
    function error(text,field){
      clearError();
      const area=dialog.querySelector('[role=alert]');area.hidden=false;area.textContent=text;
      if(field){
        const label=field.closest('.au-field');
        if(label)label.after(area);
        field.setAttribute('aria-invalid','true');
        field.setAttribute('aria-describedby',area.id);
        field.focus({preventScroll:true});
        field.scrollIntoView({block:'nearest'});
        area.scrollIntoView({block:'nearest'});
      }
    }
    function ruleChanged(){
      const old=trail.pop();
      const body=old?.body||dialog.querySelector('.au-modal-body');
      const offset=old?.scroll??body.scrollTop;
      const origin=old?.trigger||document.activeElement;
      db.q.dirty=true;save();refresh('q');rules();
      const target=[...dialog.querySelectorAll('[data-au]')].find(b=>b.dataset.au===origin.dataset.au);
      dialog.querySelector('.au-modal-body').scrollTop=offset;
      (target||dialog.querySelector('[data-au=add]')).focus({preventScroll:true});
    }
    function rules(){
      show('审查规则配置',
        line('<h3>系统内置规则</h3>','<small>始终启用 · 参与评分</small>')+
        '<div class="au-standards">'+standards.map(([name])=>'<span>'+icon('check')+name+'</span>').join('')+'</div>'+
        line('<h3>业务自定义规则</h3>',btn('add',icon('plus')+'新增规则','au-outline'))+
        note('仅对当前报告生效。保存后重新审查，业务问题不影响基础质量分。')+
        (db.rules.map((r,i)=>'<div class="au-rule">'+
          line('<b>'+esc(r.name)+'</b>',btn('switch:'+i,'','au-switch','role="switch" aria-label="启用'+esc(r.name)+'" aria-checked="'+r.enabled+'"'))+
          note('禁用词　'+esc(r.keys.join('、')))+line('<span>'+methods[r.method]+(r.method==='replace'?'为“'+esc(r.replacement)+'”':'')+'</span>',
            '<div>'+btn('edit:'+i,'编辑')+btn('delete:'+i,'删除','au-danger')+'</div>')+'</div>').join('')||message('暂无业务规则')),
        btn('close','完成','au-outline'),(op,i)=>{
          if(op==='add'||op==='edit')editRule(i);
          if(op==='switch'){db.rules[i].enabled=!db.rules[i].enabled;ruleChanged();}
          if(op==='delete')show('删除规则',note('确认删除“'+esc(db.rules[i].name)+'”？已修正的正文将保留。'),
            btn('back','取消','au-outline')+btn('ok','删除','au-solid au-delete'),op=>{if(op==='back')rules();else{db.rules.splice(i,1);ruleChanged();}});
        });
    }
    function editRule(i){
      const r=db.rules[i]||{method:'replace',keys:[],enabled:true};
      const field=(label,id,value,hint='',limit=120)=>'<label class="au-field">'+label+'<input name="'+id+'" value="'+esc(value)+'" maxlength="'+limit+'" placeholder="'+hint+'"></label>';
      show(db.rules[i]?'编辑业务规则':'新增业务规则',
        field('规则名称','name',r.name,'例如，宣传用语规范',40)+field('禁用词或短语','keys',r.keys.join('、'),'多个词用逗号或顿号分隔',360)+
        '<label class="au-field">修正方式<select name="method">'+pairs(methods,r.method)+'</select></label>'+
        field('替换内容','replacement',r.replacement,'填写统一使用的措辞')+
        field('改写要求（选填）','instruction',r.instruction,'记录人工复核要求')+
        '<div class="au-rule-hint"></div>',btn('back','取消','au-outline')+confirm('保存规则'),op=>{
          if(op==='back')return rules();
          const value=n=>dialog.querySelector('[name='+n+']').value.trim();
          const name=value('name'),method=value('method'),keys=[...new Set(value('keys').split(/[、，,；;]+/).map(x=>x.trim()).filter(Boolean))];
          const replacement=method==='replace'?value('replacement'):'', instruction=method==='rewrite'?value('instruction'):'';
          const field=id=>dialog.querySelector('[name='+id+']');
          if(!name)return error('请填写规则名称。',field('name'));
          if(!keys.length)return error('请填写至少一个禁用词或短语。',field('keys'));
          if(method==='replace'&&(!replacement||keys.some(k=>replacement.includes(k))))return error('请填写不含当前禁用词的替换内容。',field('replacement'));
          const others=db.rules.filter((rule,n)=>n!==i);
          if(others.some(rule=>rule.name===name))return error('已有同名规则，请更换名称。',field('name'));
          const conflict=keys.find(k=>others.some(rule=>rule.keys.includes(k)));
          if(conflict)return error('“'+(conflict.length>28?conflict.slice(0,28)+'…':conflict)+'”已用于其他规则，请移除重复词。',field('keys'));
          db.rules[db.rules[i]?i:db.rules.length]={name,keys,method,replacement,instruction,enabled:r.enabled};ruleChanged();
        });
      const method=dialog.querySelector('select');
      method.onchange=()=>{
        dialog.querySelector('[name=replacement]').parentNode.hidden=method.value!=='replace';
        dialog.querySelector('[name=instruction]').parentNode.hidden=method.value!=='rewrite';
        dialog.querySelector('.au-rule-hint').innerHTML=note(({delete:'命中时删除该短语。',rewrite:'本地预览只对示例短语提供建议，需逐条确认。',prompt:'命中时仅提示，需人工确认。'})[method.value]||'');
      };
      method.onchange();dialog.querySelector('input').focus();
    }
    function qualityDetails(){
      const q=db.q, count=q.items.filter(x=>x.kind==='basic').length;
      show('基础质量评分',row('基础质量',qualityScore(q.items)+' 分')+note('每个未修正的基础问题扣 2 分。忽略问题仍会扣分，业务规则不计分。')+
        standards.map(([label,desc])=>{const n=q.items.filter(x=>x.type===label&&x.kind==='basic').length;
          return row(label+'<small>'+desc+'</small>',n?'−'+2*n+' 分':'未发现问题');}).join('')+
        note((q.included?'手动审查':'自动审查')+' · 第 '+q.round+' 轮 · '+when(q.when)+' · 共扣 '+Math.min(100,count*2)+' 分'),
        btn('archive','交付审查记录')+btn('close','完成','au-outline'),op=>{if(op==='archive'){close();archive()}});
    }
    function rating(t){
      const prev=db.history.find(p=>p.round<t.round&&p.full&&p.total!=null);
      const diff=prev&&t.total!=null?t.total-prev.total:null;
      return (t.full?row('综合评分',labelScore(t.total))+row('基础质量 · 40%',labelScore(t.base))+row('对抗审查 · 60%',labelScore(t.opinion))+
        (diff!=null?note('较第 '+prev.round+' 轮'+(diff===0?'持平':(diff>0?'提高 ':'降低 ')+Math.abs(diff)+' 分')):'')+
        note('每条观点计一次，取平均分后加权。待核验的观点不强行评分。'):note('单条观点的结果不计入全文评分。'))+
        Object.values(bands).map(([risk,label,score])=>row(risk+' · '+label,score+' 分')).join('')+
        note('分档表示正文对结论的支撑程度。此处为本地规则预览，修改后请重新审查。');
    }
    const tasks=()=>[db.d,...db.history].filter(Boolean);
    function outcome(t){
      if(!t.pointReview)return summary(t);
      const item=t.items[0];
      if(item?.state&&item.state!=='pending')return states[item.state]||'已处理';
      return bands[item?.risk]?.[0]||'待核验';
    }
    function history(){
      show('审查记录',tasks().map(t=>btn('record:'+t.round,'<span><b>'+taskName(t)+'</b><small>'+
        esc(t.version)+' · '+when(t.when)+'</small></span><strong>'+esc(outcome(t))+'</strong>'+icon('right'),'au-history')).join('')||
        message('完成对抗审查后，可在此查看每轮结果。'),btn('edits','修改记录')+btn('close','完成','au-outline'),(op,i)=>{
          if(op==='record')record(tasks().find(t=>t.round===i));
          if(op==='edits')edits();
        });
    }
    function recordBody(t){
      return note(esc(t.version)+' · '+when(t.when)+' · '+esc(outcome(t)))+
        '<h3>审查清单与处理记录</h3>'+t.items.map((x,i)=>'<section class="au-rule"><b>'+(i+1)+'. '+esc(x.title)+'</b>'+
          note(esc(x.chapter)+' · '+x.type+' · '+(bands[x.risk]?.[0]||'待核验')+' · '+states[x.state])+
          '<blockquote>'+esc(x.before)+'</blockquote><p>'+esc(x.reason)+'</p>'+
          (x.after||x.applied?'<p>'+(x.applied?'采纳内容':'改写建议')+'　'+esc(x.applied||x.after)+'</p>':'')+'</section>').join('');
    }
    function submitted(t) {
      if(!t.source&&!t.doc)return '';
      return JSON.parse(t.source||t.doc).map(([tag,text])=>{
        const type=/^H[1-6]$/.test(tag)?tag.toLowerCase():'p';
        return '<'+type+'>'+esc(text)+'</'+type+'>';
      }).join('');
    }
    function conclusion(t) {
      const highest=t.items.filter(x=>x.risk==='high').length,uncertain=t.items.filter(x=>!x.risk).length;
      const overall=t.full?'本轮检查 '+t.items.length+' 条核心观点，'+(highest?'其中 '+highest+' 条存在较高风险。':'未发现高风险表述。')+
        (uncertain?uncertain+' 条仍需人工核验。':''):'本次只审查一条观点，结论不适用于整篇报告。';
      return '<h1>'+esc(report.title)+' · '+(t.full?'对抗审查报告':'单条观点审查报告')+'</h1>'+
        '<p>'+taskName(t)+' · '+esc(t.version)+' · '+when(t.when)+'</p><h2>审查结论</h2><p>'+overall+'</p>'+
        t.items.map(x=>'<h3>'+esc(x.chapter)+' · '+esc(x.type)+'</h3><p>'+esc(x.reason)+'</p>').join('')+
        '<h2>审查范围与限制</h2><p>本轮基于送审时的正文和本地示例规则，未独立核验报告引用的外部资料。</p>';
    }
    function download(t){
      const body=submitted(t),reportHTML=conclusion(t);
      show('下载本轮成果',note(taskName(t)+' · '+esc(t.version)+' · '+when(t.when))+
        (body?'<label class="au-file"><input type="checkbox" name="source"><span>本轮送审正文<small>保留送审时的标题和正文，去除高亮与批注</small></span></label>':'')+
        '<label class="au-file"><input type="checkbox" name="summary" checked><span>'+(t.full?'审查报告':'单条观点审查报告')+
        '<small>仅含审查结论与范围说明</small></span></label>'+
        '<details class="au-export"><summary>预览审查结论</summary>'+reportHTML+'</details>'+
        '<label class="au-field">文件格式<select><option value="docx">Word 文档（.docx）</option><option value="html">网页文件（.html）</option></select></label>'+
        note('同时选择两份文件时，将打包为 ZIP 下载。'),cancel+confirm('下载'),async()=>{
          const choice=dialog.querySelector('[name=summary]').checked,source=dialog.querySelector('[name=source]')?.checked;
          if(!choice&&!source)return error('请选择至少一份文件。',dialog.querySelector('[name=summary]'));
          const suffix=dialog.querySelector('select').value;
          const submit=dialog.querySelector('[data-au=ok]');
          submit.disabled=true;submit.textContent='正在生成…';
          const group='对抗审查第 '+t.round+' 轮';
          const files=[];
          async function append(label,html){
            const title=report.title+' · '+group+' · '+label;
            const blob=suffix==='docx'?await window.reportActions.wordBlob(html,title,false):
              new Blob(['<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+
                esc(title)+'</title><style>body{max-width:45em;margin:5vh auto;padding:0 6%;color:#1d2129;font:16px/1.85 system-ui,sans-serif}h1{font-size:1.65em}h2{margin-top:2em;font-size:1.25em}</style><body>'+html+'</body></html>'],{type:'text/html;charset=utf-8'});
            files.push({folder:group,name:title+'.'+suffix,blob});
          }
          try{
            if(source)await append('送审正文',body);
            if(choice)await append(t.full?'审查报告':'单条观点审查报告',reportHTML);
            if(files.length>1)await window.saveQualityArchive(files,report.title+' · '+group);
            else window.reportActions.download(files[0].blob,files[0].name);
            if(submit.isConnected)close();
          }catch{
            if(!submit.isConnected||!dialog.open)return;
            submit.disabled=false;submit.textContent='重试下载';error('文件生成失败，请重试。');
          }
        });
    }
    function record(t){
      const source=submitted(t);
      show(taskName(t),(source?'<details class="au-export"><summary>查看本轮送审正文</summary>'+source+'</details>':'')+recordBody(t),btn('back','返回记录')+btn('save',icon('save')+'下载本轮成果','au-outline'),
        op=>op==='back'?history():download(t));
    }
    function debateDetails(){
      const t=db.d;
      show('评分明细',note(taskName(t)+' · '+when(t.when))+rating(t),btn('edits','修改记录')+btn('save',icon('save')+'下载本轮成果','au-outline'),
        op=>op==='edits'?edits():download(t));
    }
    function edits(){
      show('修改记录',db.edits.map((x,i)=>'<section class="au-rule">'+line('<b>第 '+x.round+' 轮 · '+esc(x.chapter)+'</b>',
        '<small>'+(x.invalid?'位置已变更':x.undone?'已撤回':'已应用')+'</small>')+
        '<blockquote>'+esc(x.before)+'</blockquote><p>'+esc(x.applied??x.replacement)+'</p>'+
        line(btn('record:'+x.round,'查看审查记录'),!x.invalid?btn('undo:'+i,x.undone?'重新应用':'撤回修改','au-outline'):'')+'</section>').join('')||
        message('暂无改写记录'),btn('back','返回审查记录'),(op,i)=>{
          if(op==='back')history();
          if(op==='record')record(tasks().find(t=>t.round===i));
          if(op==='undo'){const item=db.edits[i];close();undoEdit(item);}
        });
    }
    function correct(item,kind,commit){
      const isQ=kind==='q';
      show(isQ?'人工修正':'自定义改写',
        '<section class="au-change"><h3>'+esc(item.chapter)+' · '+esc(item.type)+'</h3>'+
        (item.other?'<blockquote>'+esc(item.other.chapter)+'　'+esc(item.other.phrase)+'<br>'+esc(item.chapter)+'　'+esc(item.phrase)+'</blockquote>'+
          '<label class="au-field">修正后<input inputmode="numeric" data-text value="'+esc(item.before)+'" maxlength="12"></label>'+
          note('请核对两处原文，此次只修改“'+esc(item.chapter)+'”中的数量。'):
          '<blockquote>'+esc(item.before)+'</blockquote>'+
          '<label class="au-field">'+(isQ?'修正后':'改写后')+'<textarea rows="4" data-text maxlength="4000">'+esc(item.before)+'</textarea></label>')+'</section>',
        cancel+confirm(isQ?'确认修正':'确认改写'),()=>{
          const to=input.value.trim();
          if(!to||to===item.before)return error('请填写与原文不同的内容。',input);
          if(item.other&&!/^\d+$/.test(to))return error('请填写核实后的数字。',input);
          if(isQ&&!data.safeWord(item,to))return error('修改后仍含有其他禁用词，请调整表述。',input);
          close();commit([{item,to}]);
        });
      const input=dialog.querySelector('[data-text]');
      input.focus();input.select();
    }
    function batchPreview(items,commit){
      show('批量改写预览',note('仅将勾选的建议写入正文。')+
        items.map((item,i)=>'<section class="au-change">'+
          '<label><input data-pick="'+i+'" type="checkbox" checked>'+esc(item.chapter)+' · '+esc(item.type)+'</label>'+
          '<blockquote>'+esc(item.before)+'</blockquote>'+
          '<h4>建议改写</h4><p class="au-replacement">'+esc(item.after)+'</p></section>').join(''),
        cancel+confirm('批量采纳'),()=>{
          const changes=selected().map(item=>({item,to:item.after}));
          if(!changes.length)return;
          close();commit(changes);
        });
      const picks=[...dialog.querySelectorAll('[data-pick]')];
      const accept=dialog.querySelector('[data-au=ok]');
      const selected=()=>items.filter((item,i)=>picks[i].checked);
      function update(){
        const count=selected().length;
        accept.disabled=!count;
        accept.textContent='采纳 '+count+' 条建议';
      }
      for(const pick of picks)pick.onchange=update;
      update();
    }
    return {rules,qualityDetails,debateDetails,history,edits,correct,batchPreview,download};
  }
  window.ReviewDialogs={connect,esc,icon,btn,line,note,when,states,summary,taskName,pairs,message};
})();
