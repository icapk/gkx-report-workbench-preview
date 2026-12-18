const positionKey = 'gkx-s1-wrx-writing-demo-remote-position';
const launcherWidth = 128;
const launcherHeight = 40;
const panelWidth = 296;
const edge = 8;
const panelGap = 8;
const defaultScene = 'queue-recommendation';

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

function keepOnScreen({x, y}) {
  return {
    x: clamp(x, edge, innerWidth - launcherWidth - edge),
    y: clamp(y, edge, innerHeight - launcherHeight - edge)
  };
}

function initialPosition() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(positionKey));
    if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) return keepOnScreen(saved);
  } catch {}
  return keepOnScreen({x:16, y:innerHeight - launcherHeight - 16});
}

function savePosition(position) {
  try { sessionStorage.setItem(positionKey, JSON.stringify(position)); } catch {}
}

export function createWritingDemoRemote(React, ReactDOM) {
  const el = React.createElement;
  return function WritingDemoRemote({active, frame}) {
    const [position, setPosition] = React.useState(initialPosition);
    const [open, setOpen] = React.useState(false);
    const [scene, setScene] = React.useState(() => new URLSearchParams(location.search).get('scene') === 'writing' ? 'writing' : defaultScene);
    const [playback, setPlayback] = React.useState(null);
    const launcher = React.useRef(null);
    const drag = React.useRef(null);
    const suppressClick = React.useRef(false);
    const panelId = React.useId();

    React.useEffect(() => {
      const resize = () => setPosition(current => keepOnScreen(current));
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }, []);

    React.useLayoutEffect(() => {
      if (!active) {
        setPlayback(null);
        return;
      }
      function receivePlayback(event) {
        if (event.origin !== location.origin || event.source !== frame.current?.contentWindow ||
            event.data?.type !== 'gkx-writing-demo-playback') return;
        setPlayback({playing:event.data.playing, atEnd:event.data.atEnd});
      }
      window.addEventListener('message', receivePlayback);
      return () => window.removeEventListener('message', receivePlayback);
    }, [active, frame]);

    function close() {
      setOpen(false);
      launcher.current.focus({preventScroll:true});
    }

    function locate() {
      if (active) {
        const controller = frame.current?.contentWindow.AgentViz?.demo;
        if (controller) {
          controller.locate(scene);
          close();
        }
        return;
      }
      const url = new URL('./?demo=writing#/clarification', location.href);
      url.searchParams.set('scene', scene);
      location.assign(url);
    }

    function beginDrag(event) {
      if (!event.isPrimary || event.button !== 0) return;
      drag.current = {pointer:event.pointerId, x:event.clientX, y:event.clientY, start:position};
      suppressClick.current = false;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    function moveDrag(event) {
      const current = drag.current;
      if (current?.pointer !== event.pointerId) return;
      const dx = event.clientX - current.x;
      const dy = event.clientY - current.y;
      if (!current.position && Math.hypot(dx, dy) < 5) return;
      current.position = keepOnScreen({x:current.start.x + dx, y:current.start.y + dy});
      setPosition(current.position);
    }

    function finishDrag(event) {
      const current = drag.current;
      if (current?.pointer !== event.pointerId) return;
      drag.current = null;
      suppressClick.current = Boolean(current.position);
      if (current.position) savePosition(current.position);
    }

    function moveWithArrow(event) {
      const directions = {ArrowUp:[0,-16], ArrowDown:[0,16], ArrowLeft:[-16,0], ArrowRight:[16,0]};
      const offset = directions[event.key];
      if (!offset) return;
      event.preventDefault();
      const next = keepOnScreen({x:position.x + offset[0], y:position.y + offset[1]});
      setPosition(next);
      savePosition(next);
    }

    const width = Math.min(panelWidth, innerWidth - edge * 2);
    const spaceAbove = position.y - edge - panelGap;
    const spaceBelow = innerHeight - position.y - launcherHeight - edge - panelGap;
    const below = spaceBelow > spaceAbove;
    const panelStyle = {
      width, left:clamp(position.x, edge, innerWidth - width - edge) - position.x,
      maxHeight:Math.max(spaceAbove, spaceBelow),
      ...(below ? {top:launcherHeight + panelGap} : {bottom:launcherHeight + panelGap})
    };

    return ReactDOM.createPortal(el('div', {
      className:'writing-demo-remote', style:{left:position.x, top:position.y},
      onKeyDown:event => { if (open && event.key === 'Escape') { event.stopPropagation(); close(); } }
    },
    el('button', {
      ref:launcher, type:'button', className:'writing-demo-remote-launcher',
      'aria-expanded':open, 'aria-controls':panelId,
      'aria-description':'拖动或用方向键移动，点击展开演示控制台',
      title:'拖动移动 · 点击展开',
      onPointerDown:beginDrag, onPointerMove:moveDrag, onPointerUp:finishDrag,
      onPointerCancel:finishDrag, onLostPointerCapture:finishDrag, onKeyDown:moveWithArrow,
      onClick:event => {
        if (suppressClick.current && event.detail) return;
        setOpen(value => !value);
      }
    }, el('span',{className:'writing-demo-remote-grip', 'aria-hidden':true}), '演示遥控器'),
    el('section', {
      id:panelId, className:'writing-demo-remote-panel', style:panelStyle,
      'aria-label':'演示控制台', hidden:!open
    },
    el('header', null, el('strong', null, '原型演示工具'),
      el('button',{type:'button', className:'writing-demo-remote-close', 'aria-label':'收起演示控制台', onClick:close}, '×')),
    el('p', null, '用于定位和播放示例。'),
    el('label', null, '定位场景',
      el('select',{value:scene, onChange:event => setScene(event.target.value)},
        el('option',{value:defaultScene},'队列已有条目 · 推荐倒计时'),
        el('option',{value:'writing'},'写作中 · 空队列'))),
    el('div', {className:'writing-demo-remote-actions'},
      el('button',{type:'button', className:'writing-demo-remote-locate', disabled:active && !playback, onClick:locate}, '定位'),
      active && el('button',{
        type:'button', disabled:!playback || playback.atEnd,
        onClick:() => frame.current?.contentWindow.AgentViz?.demo?.togglePlayback()
      }, playback?.playing && !playback.atEnd ? '暂停演示' : '继续写作')))), document.body);
  };
}
