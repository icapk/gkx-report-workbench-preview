import { illustration, motion, watchRobot } from './state-illustrations.js?v=53d33e258b5d';

// 让报告、资源库和侧栏共用同一份图形，隔离每个实例的 SVG 渐变、剪裁路径和动画。
const template = document.createElement('template');
template.innerHTML = `
<style>
${motion}
:host {
  display:flex; align-items:center; justify-content:center; flex-direction:column;
  grid-column:1/-1; min-width:0; padding:28px 20px 40px; box-sizing:border-box;
  text-align:center; white-space:normal; overflow-wrap:anywhere; font-family:inherit;
  --robot-size:136px; --heading-size:15px;
}
:host([hidden]), :host(:empty) .actions, [hidden]{display:none}
:host([size="compact"]){--robot-size:108px;--heading-size:14px;padding:18px 12px 24px}
:host([size="rail"]){--robot-size:84px;--heading-size:13px;padding:10px 6px 16px}
:host([size="inline"]){--robot-size:54px;--heading-size:13px;padding:8px 0;flex-direction:row;gap:10px;flex-wrap:wrap}
:host([size="inline"]) .actions, :host([size="inline"]) .heading { margin:0; font-weight:400; }
.art { width:min(75%,var(--robot-size)); flex:none; pointer-events:none; }
svg.bot { width:100%; height:auto; }
.heading,.note { display:block; margin:10px 0 0; font-size:var(--heading-size);
  line-height:1.55; font-weight:600; color:var(--wb-ink,#1d2129); text-wrap:balance; }
.note { max-width:38em; color:var(--wb-muted,#606d82); font-size:13px; font-weight:400; line-height:20px; text-wrap:pretty; }
.heading:not(:empty)+.note { margin-top:4px; }
.heading:empty, .note:empty { display:none; }
.actions { display:flex; justify-content:center; flex-wrap:wrap; gap:8px 12px; margin-top:14px; }
@media (max-height:650px) {
  :host(:not([size])) { --robot-size:116px; padding-block:16px 24px; }
}
</style>
<div class="art" aria-hidden="true"></div>
<div role="status" aria-live="polite"><strong class="heading"></strong><p class="note"></p></div>
<div class="actions"><slot></slot></div>`;

class EmptyState extends HTMLElement {
  static observedAttributes = ['pose','heading','note'];
  constructor() {
    super();
    const root = this.attachShadow({mode:'open'});
    root.append(template.content.cloneNode(true));
    this.art = root.querySelector('.art');
    watchRobot(this,this.art);
  }

  connectedCallback() {
    if (!this.art.firstElementChild) this.art.innerHTML = illustration('listen');
  }

  attributeChangedCallback(name,oldValue,value) {
    if (oldValue===value) return;
    if (name==='pose') this.art.innerHTML = illustration(value);
    else this.shadowRoot.querySelector('.'+name).textContent = value || '';
  }
}
customElements.define('wb-empty', EmptyState);

// 卡片骨架直接占用真实网格中的单元，窄侧栏则保留三行占位。
const skeleton = document.createElement('template');
skeleton.innerHTML = `
<style>
:host { display:contents; }
.card { padding:var(--kb-card-inset,8px); min-width:0; border:1px solid #e9edf3; border-radius:9px; background:white; }
i { display:block; width:68%; height:13px; border-radius:4px; margin:14px 0 0; background:#eef1f6; }
i:first-child { width:100%; height:auto; aspect-ratio:1.6; max-height:176px; margin:0; border-radius:6px; }
i:last-child { width:44%; height:10px; margin:12px 0 9px; }
:host([layout="templates"]) i:first-child { aspect-ratio:5/4; max-height:none; }
:host([layout="rows"]) { display:block; }
:host([layout="rows"]) .card { display:grid; grid-template-columns:32px 1fr; align-items:center; gap:5px 12px; border:none; }
:host([layout="rows"]) i { margin:0; }
:host([layout="rows"]) i:first-child { grid-row:span 2; aspect-ratio:1; }
@media(prefers-reduced-motion:no-preference) {
  i { background:linear-gradient(105deg,#edf1f6 30%,#f7f9fc 50%,#edf1f6 70%) 100% 0/260% 100%; animation:shimmer 1.65s ease-in-out infinite; }
  @keyframes shimmer { to { background-position:-60% 0; } }
}
</style>`;
class LoadingSkeleton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'}).append(skeleton.content.cloneNode(true));
  }
  connectedCallback() {
    if (this.shadowRoot.querySelector('.card')) return;
    const count = this.getAttribute('layout')==='rows' ? 3 : 4;
    for (let i=0;i<count;i++) {
      const card = document.createElement('div');
      card.className = 'card';
      card.setAttribute('aria-hidden','true');
      card.innerHTML = '<i></i><i></i><i></i>';
      this.shadowRoot.append(card);
    }
  }
}
customElements.define('wb-skeleton', LoadingSkeleton);
