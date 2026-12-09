const pad = n => String(n).padStart(2,'0');
function parseDate(value) {
  if (value == null || value === '') return null;
  const date = new Date(typeof value === 'string' ? value.replace(' ','T') : value);
  return Number.isFinite(date.getTime()) ? date : null;
}

export function templateDate(value, now = new Date(), full = false) {
  const date = parseDate(value);
  if (!date) return '';
  const prefix = full || date.getFullYear() !== now.getFullYear() ? date.getFullYear()+'-' : '';
  return prefix + pad(date.getMonth()+1)+'-'+pad(date.getDate());
}

export function usageTime(value, now = new Date()) {
  const date = parseDate(value);
  if (!date) return null;
  const minutes = Math.floor((now-date)/60000);
  let text = templateDate(date,now);
  if (date.getFullYear() === now.getFullYear()) {
    if (minutes < 1) text = '刚刚';
    else if (minutes < 60) text = minutes+' 分钟前';
    else if (minutes < 1440) text = Math.floor(minutes/60)+' 小时前';
    else if (now-date <= 7*86400000) text = Math.floor(minutes/1440)+' 天前';
  }
  const title = '上次使用：'+templateDate(date,now,true)+' '+pad(date.getHours())+':'+pad(date.getMinutes());
  return {text,title};
}

// Escape itself changes :focus-visible, so remember how the action was opened.
const pointerCards = new WeakSet();
export const cardInteractions = {
  'data-rt-card': true,
  onKeyDownCapture(event) {
    if (event.key === 'ArrowDown' && event.target.matches('[aria-haspopup="menu"]')) {
      pointerCards.delete(event.currentTarget);
    }
  },
  onClickCapture(event) {
    if (!event.target.closest('button,input,.rt-usage')) return;
    const card = event.currentTarget;
    if (event.detail) {
      pointerCards.add(card);
      card.dataset.dismissed = 'true';
    } else {
      pointerCards.delete(card);
    }
  },
  onPointerLeave(event) {
    delete event.currentTarget.dataset.dismissed;
  }
};

export function restoreTemplateFocus(trigger) {
  if (!trigger?.isConnected) return;
  const card = trigger.closest('[data-rt-card]');
  if (!pointerCards.has(card)) {
    trigger.focus({preventScroll:true});
    return;
  }
  // A native dialog may already have restored focus to the pointer trigger.
  trigger.blur();
  card.dataset.dismissed = 'true';
  requestAnimationFrame(() => {
    if (!card.matches(':hover')) delete card.dataset.dismissed;
  });
}

export function showTemplateDialog(dialog, focusHeading = false) {
  const origin = document.activeElement;
  dialog.showModal();
  if (focusHeading) dialog.querySelector('h2')?.focus({preventScroll:true});
  return () => {
    dialog.close();
    if (focusHeading || origin?.closest('[data-rt-card]')) restoreTemplateFocus(origin);
  };
}

export function createTemplateUI(React) {
  const h = React.createElement;

  function CategoryTag({item, category = '全部', showMine = false}) {
    if (showMine && !item.official) return h('span',{className:'rt-category-tag rt-mine-tag'},'我的');
    if (!item.official || category !== '全部') return null;
    return h('span',{className:'rt-category-tag'},item.cat);
  }

  function UploadPrompt({dragging,compact=false}) {
    return h(React.Fragment,null,
      h('span',{className:'rt-upload-plus','aria-hidden':true},
        h('svg',{width:20,height:20,viewBox:'0 0 20 20',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round'},
          h('path',{d:'M3 10h14M10 3v14'}))),
      h('strong',{className:'rt-upload-title'},dragging?'松开即可上传':compact?'上传模板':'点击或拖入文件'),
      h('small',{className:'rt-upload-formats'},'Word、Markdown、JSON、TXT',compact?h('br'):'，','单个不超过 50MB'));
  }

  function Divider() {
    return h('span',{className:'rt-meta-divider','aria-hidden':true});
  }

  function Usage({item,selected,divider=false}) {
    const time = usageTime(item.usedAt);
    if (!selected && !time) return null;
    return h(React.Fragment,null,divider && h(Divider),
      selected ? h('span',{className:'rt-using'},'使用中') : h('span',{className:'rt-usage',title:time.title},
      h('svg',{width:'1em',height:'1em',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,
        strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
        h('path',{d:'M3 4v6h6M3.5 10a9 9 0 1 1 1 7M12 7v5l3 2'})),time.text));
  }

  function Star({filled}) {
    return h('svg',{width:14,height:14,viewBox:'0 0 24 24',fill:filled?'currentColor':'none',
      stroke:'currentColor',strokeWidth:1.7,strokeLinejoin:'round','aria-hidden':true},
      h('path',{d:'m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z'}));
  }

  function FavoriteButton({item,onFavorite,className='',label=false}) {
    const title = item.fav ? '取消收藏' : '收藏';
    return h('button',{type:'button',className:'rt-star-button '+className,title,'aria-label':title,
      'aria-pressed':!!item.fav,onClick:()=>onFavorite(item)},h(Star,{filled:item.fav}),label && title);
  }

  function FileIcon({item,badge=false,children}) {
    return h('span',{className:'rt-file','data-official':item.official},
      badge && item.fav && h('span',{className:'rt-fav-badge',role:'img','aria-label':'已收藏'},h(Star,{filled:true})),children);
  }

  return {UploadPrompt,Divider,Usage,CategoryTag,FavoriteButton,FileIcon,Star};
}
