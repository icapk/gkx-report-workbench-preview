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
  const taskName=t=>(t.full?'全文审查':'单条审查')+' · 第 '+t.round+' 轮';
  const pairs=(list,selected)=>Object.entries(list).map(([value,text])=>'<option value="'+value+'"'+(value===selected?' selected':'')+'>'+esc(text)+'</option>').join('');
  function connect({data,undo}) {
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
      window.ReviewMotion?.appear(view.body);
      view.trigger.focus({preventScroll:true});
    }
    dialog.addEventListener('keydown',e=>{
      // Escape belongs to the open picker before it belongs to the dialog.
      if(e.key!=='Escape'||e.defaultPrevented||e.isComposing||dialog.querySelector('select:is(:open)'))return;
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
          if(op==='save'){
            const body=dialog.querySelector('.au-modal-body');
            trail.push({nodes:[...dialog.childNodes],click:dialog.onclick,trigger:target,body,scroll:body.scrollTop});
          }
          act(op,Number(param));
        }
      };
      if(dialog.open)window.ReviewMotion?.appear(dialog.querySelector('.au-modal-body'));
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
    // 默认规则和自定义规则排在一起。新增、编辑、删除确认都在列表里进行，不另开弹窗。
    function rules(editing=null,removing=null){
      const {customRules,terms}=window.QualityCycle, list=customRules.get();
      const importance={高:'高（权重 5）',中:'中（权重 3）',低:'低（权重 1）'};
      const field=(label,name,value,hint,limit)=>'<label class="au-field"><span>'+label+'</span><input name="'+name+'" value="'+esc(value)+
        '" maxlength="'+limit+'" placeholder="'+hint+'"></label>';
      const toggle=(action,on,label)=>btn(action,'','au-switch','role="switch" aria-label="'+esc(label)+'" aria-checked="'+on+'"');
      // 没写名称的规则，按 规则1、规则2 往下排
      const spareName=()=>{
        const used=new Set(list.filter((r,n)=>n!==editing).map(r=>r.name));
        let n=1;
        while(used.has('规则'+n))n++;
        return '规则'+n;
      };
      const form=rule=>'<div class="au-rule au-rule-form">'+
        field('规则名称 <small>选填</small>','name',rule.name,'不填则命名为「'+spareName()+'」',40)+
        field('禁用表述 <i>必填</i>','avoid',rule.avoid,'禁止使用的词，如：全国第一、国际领先',360)+
        field('预期表达 <small>选填</small>','expect',rule.expect,'弱化后的说法，如：全国前列；不填则不给改写稿',120)+
        '<div class="au-rule-row"><label class="au-field"><span>重要程度</span><select name="level">'+pairs(importance,rule.level)+'</select></label>'+
        '<div class="au-field"><span>启用</span>'+toggle('draft',rule.enabled,'启用这条规则')+'</div></div>'+
        '<div class="au-actions">'+btn('back','取消','au-link')+btn('ok','保存','au-solid')+'</div></div>';
      const locked=editing===null?'':'disabled';     // 表单没保存前，不动其他规则
      const rows=[
        ...window.GkxQR2Data.rules.map(([,name,desc])=>'<div class="au-rule"><div class="au-line"><b>'+esc(name)+'</b>'+
          '<span class="au-always">始终启用</span></div>'+note(esc(desc))+'</div>'),
        ...list.map((rule,i)=>editing===i?form(rule):'<div class="au-rule"><div class="au-line"><b>'+esc(rule.name)+'</b>'+
          '<div class="au-rule-tools">'+(removing===i?'<span>确定删除？</span>'+btn('keep:'+i,'取消')+btn('remove:'+i,'删除','au-danger'):
            btn('edit:'+i,'编辑','',locked)+btn('delete:'+i,'删除','au-danger',locked)+
            btn('switch:'+i,'','au-switch','role="switch" aria-label="启用'+esc(rule.name)+'" aria-checked="'+rule.enabled+'" '+locked))+'</div></div>'+
          note('禁用「'+esc(terms(rule).join('、'))+'」'+(rule.expect?'，改为「'+esc(rule.expect)+'」':'')+' · 重要程度'+esc(rule.level))+'</div>'),
        editing==='new'?form({name:'',avoid:'',expect:'',level:'中',enabled:true}):
          '<div class="au-rule-add">'+btn('add',icon('plus')+'新增规则','au-outline',locked)+'</div>'
      ].join('');
      const top=dialog.open?dialog.querySelector('.au-modal-body')?.scrollTop:0;
      const save=()=>{try{customRules.set(list);return true}catch{error('本机存储空间不足，规则没有保存。');return false}};
      const again=action=>{rules();dialog.querySelector('[data-au="'+action+'"]')?.focus({preventScroll:true});};
      show('质量审查规则',note('改动从下一次审查开始生效，当前这轮的结果不变。')+rows,
        btn('close','完成','au-outline',locked),(op,i)=>{
          if(op==='add')return rules('new');
          if(op==='edit')return rules(i);
          if(op==='back')return again(editing==='new'?'add':'edit:'+editing);
          if(op==='switch'){list[i].enabled=!list[i].enabled;if(save())again('switch:'+i);return;}
          if(op==='delete'){rules(null,i);dialog.querySelector('[data-au="keep:'+i+'"]').focus({preventScroll:true});return;}
          if(op==='keep')return again('delete:'+i);
          if(op==='remove'){list.splice(i,1);if(save())again('add');return;}
          if(op==='draft'){
            const button=dialog.querySelector('[data-au=draft]');
            button.setAttribute('aria-checked',String(button.getAttribute('aria-checked')!=='true'));
            return;
          }
          if(op!=='ok')return;
          const input=name=>dialog.querySelector('[name='+name+']'), value=name=>input(name).value.trim();
          const rule={...(list[editing]||{id:'c'+Date.now()}),name:value('name'),avoid:value('avoid'),expect:value('expect'),level:value('level'),
            enabled:dialog.querySelector('[data-au=draft]').getAttribute('aria-checked')==='true'};
          const words=terms(rule);
          rule.name||=spareName();
          if(!words.length)return error('请填写禁用表述。',input('avoid'));
          const taken=new Map(list.flatMap((r,n)=>n===editing?[]:terms(r).map(word=>[word,r.name])));
          const twice=words.find((word,n)=>words.indexOf(word)!==n||taken.has(word));
          if(twice)return error('禁用表述「'+twice+'」'+(taken.has(twice)?'已在规则「'+taken.get(twice)+'」中，不能重复。':'重复填写，请删去一个。'),input('avoid'));
          if(words.some(word=>rule.expect.includes(word)))return error('预期表达里不能再出现禁用表述。',input('expect'));
          if([...window.GkxQR2Data.rules.map(r=>r[1]),...list.filter((r,n)=>n!==editing).map(r=>r.name)].includes(rule.name))return error('已有同名规则，请更换名称。',input('name'));
          const at=editing==='new'?list.length:editing;
          list[at]=rule;
          if(save())again('edit:'+at);
        });
      const body=dialog.querySelector('.au-modal-body'),first=body.querySelector('[name=name]');
      body.scrollTop=top||0;
      if(first){first.focus({preventScroll:true});first.closest('.au-rule').scrollIntoView({block:'nearest'});}
    }
    // 并入决策简报的审查报告。
    const outcome={applied:'已采纳',handled:'已处理',ignored:'已忽略',pending:'待处理'};
    function reviewReport(db,{q,d,total,qDelta,dDelta}) {
      const figure=n=>n==null?'未评分':n+' 分', t=db.d, items=(t?.items||[]).filter(x=>!t.full||!x.single);
      const highest=items.filter(x=>x.risk==='high').length;
      const overall=!t?'尚未进行对抗审查。':t.full?'本轮审查 '+items.length+' 条核心观点，'+(highest?'其中 '+highest+' 条为高风险。':'没有高风险观点。'):
        '本次只审查了选中的观点，结论不适用于整篇报告。';
      return '<h2>审查报告</h2>'+
        (t?'<p>'+taskName(t)+' · '+esc(window.reportActions.versionTitle(t.version))+' · '+when(t.when)+'</p>':'')+
        '<h3>审查结论</h3><p>综合评分 '+figure(total)+'，质量审查 '+figure(q)+'，对抗审查 '+figure(d)+'。'+(qDelta||dDelta?'分数按已处理的条目估算，重新审查后得出正式分。':'')+'</p><p>'+overall+'</p>'+
        items.map(x=>'<h3>'+[x.chapter,x.type,window.ReviewEngine.bands[x.risk][0],outcome[x.state]].filter(Boolean).map(esc).join(' · ')+'</h3><p>'+esc(x.reason)+'</p>').join('')+
        '<h3>审查范围与限制</h3><p>本轮基于送审时的正文和本地示例规则，未独立核验报告引用的外部资料。</p>';
    }
    function edits(){
      let handle;
      show('修改记录','<div class="au-changes"></div>','',(op,i)=>handle(op,i));
      handle=window.ReviewChanges.mount(dialog.querySelector('.au-changes'),{data,undo,close,error,clearError});
    }
    function batchPreview(items,commit){
      show('批量采纳',note('勾选要采纳的改写，一次写入正文。')+
        items.map((item,i)=>'<section class="au-change">'+
          '<label><input data-pick="'+i+'" type="checkbox" checked>'+'<b>'+esc(item.title)+'</b><small>'+esc(item.type)+' · '+esc(item.chapter)+'</small></label>'+
          '<h4>原文</h4><blockquote>'+esc(item.before)+'</blockquote>'+
          '<h4>推荐改写</h4><p class="au-replacement">'+esc(item.after)+'</p></section>').join(''),
        cancel+confirm('批量采纳'),()=>{
          const changes=selected();
          if(!changes.length)return;
          close();commit(changes);
        });
      const picks=[...dialog.querySelectorAll('[data-pick]')];
      const accept=dialog.querySelector('[data-au=ok]');
      const selected=()=>items.filter((item,i)=>picks[i].checked);
      function update(){
        const count=selected().length;
        accept.disabled=!count;
        accept.textContent='采纳 '+count+' 条';
      }
      for(const pick of picks)pick.onchange=update;
      update();
    }
    return {rules:()=>rules(),edits,batchPreview,reviewReport};
  }
  window.ReviewDialogs={connect,esc,icon,btn,line,note,when,pairs};
})();
