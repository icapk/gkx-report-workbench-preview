/* ===== 思考球：thinking-orbs 组件的绘制函数（取自演示 HTML 内置组件，原样使用） ===== */
function tm(t,n,r){return t+(n-t)*r}function rT(t){return t-Math.floor(t)}function nm(t,n){const r=Math.floor(t),o=Math.floor(n);let l=t-r,c=n-o;l=l*l*(3-2*l),c=c*c*(3-2*c);const u=ja(r,o),d=ja(r+1,o),m=ja(r,o+1),v=ja(r+1,o+1);return u+(d-u)*l+(m-u)*c+(u-d-m+v)*l*c}function ja(t,n){const r=Math.sin(t*12.9898+n*78.233)*43758.5453;return r-Math.floor(r)}function O1(t,n){const r=Math.PI*(3-Math.sqrt(5)),o=1-2*(t+.5)/n,l=Math.sqrt(1-o*o),c=t*r;return[l*Math.cos(c),o,l*Math.sin(c)]}function F$(t,n){return Math.atan2(Math.sin(t-n),Math.cos(t-n))}function Qo(t,n,r,o,l){const c=Math.sin(n),u=Math.cos(n),d=Math.sin(t),m=Math.cos(t);return(v,b,g)=>{const x=v*m+g*d,S=-v*d+g*m,C=b*u-S*c,z=b*c+S*u;return[r+x*l,o-C*l,z]}}function G$(t,n,r,o=.3){for(const l of n){const c=l.a??1,u=Math.min(1,Math.max(0,l.white)),d=Math.round((r?1-u:u)*255);t.fillStyle=`rgba(${d},${d},${d},${c})`,t.beginPath(),t.arc(l.x,l.y,l.r,0,Math.PI*2),t.fill()}}function q$(t,n,r){for(const o of n){const l=o.a??1,c=Math.min(1,Math.max(0,o.white)),u=Math.round((r?1-c:c)*255);t.strokeStyle=`rgba(${u},${u},${u},${l})`,t.lineWidth=o.w,t.beginPath(),t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2),t.stroke()}}function Kr(t,n,r=.3){const o=[];for(const l of t)(l.a??1)<.02||(l.r=Math.max(r,l.r),o.push(l));return o.sort((l,c)=>l.z-c.z),{dots:o,lines:n.filter(l=>(l.a??1)>=.02)}}function K$(t,n,r){n.lines.length&&q$(t,n.lines,r),G$(t,n.dots,r)}function Jo(t,n){return(t/300)**n}const W$=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.76,u=Qo(n*.4,.3,o,l,1),d=Jo(t,r.rsPow??.6),m=[],v=r.ghostN??150;for(let x=0;x<v;x++){const S=O1(x,v),[C,z,E]=u(S[0]*c,S[1]*c,S[2]*c),T=(E/c+1)/2;m.push({x:C,y:z,z:E,r:.8*d,white:.78,a:.1+.22*T})}const b=r.strandN??52,g=r.turns??3;for(let x=0;x<3;x++){const S=x/3*2*Math.PI;for(let C=0;C<b;C++){const z=(rT(C/b+n*.045)*2-1)*.96,E=Math.sqrt(Math.max(0,1-z*z)),T=Math.min(1,(1-Math.abs(z))/.1),A=z*Math.PI*g+S,R=1+.075*Math.sin(z*Math.PI*g*2+S*2+n*.8),M=E*c*R,[N,D,k]=u(Math.cos(A)*M,z*c*R,Math.sin(A)*M),_=(k/c+1)/2;m.push({x:N,y:D,z:k,r:((r.rBase??1.2)+(r.rDepth??1.8)*_)*d,white:.55-.45*_,a:T*(.45+.55*_)})}}return Kr(m,[],r.rMin)};function Z$(t,n,r,o){const l=2*n*r+o,c=t%l,u=new Array(n).fill(0);let d=-1;if(c<2*n*r){const m=Math.floor(c/r),v=(c-m*r)/r,b=1-(1-Math.min(1,v/.7))**3;if(m<n){for(let g=0;g<m;g++)u[g]=1;u[m]=b,d=m}else{const g=2*n-1-m;for(let x=0;x<g;x++)u[x]=1;u[g]=1-b,d=g}}return{amount:u,active:d}}function Q$(t,n,r){let[o,l,c]=t,u=!1;for(let d=0;d<n.length;d++){if(r.amount[d]<=0)continue;const m=n[d],v=m.axis===0?o:m.axis===1?l:c;if(v<m.lo||v>=m.hi)continue;d===r.active&&(u=!0);const b=m.ang*r.amount[d],g=Math.cos(b),x=Math.sin(b);if(m.axis===0){const S=l*g-c*x;c=l*x+c*g,l=S}else if(m.axis===1){const S=o*g+c*x;c=-o*x+c*g,o=S}else{const S=o*g-l*x;l=o*x+l*g,o=S}}return[o,l,c,u]}function J$(t){const n=[];for(let r=0;r<t;r++){const o=Math.min(2,Math.floor(ja(r,2.3)*3)),l=-1+.5*Math.min(3,Math.floor(ja(r,5.9)*4)),c=ja(r,7.7)<.5?1:-1;n.push({axis:o,lo:l,hi:l+.5,ang:c*Math.PI/2})}return n}const eL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.82,u=.4+.06*Math.sin(n*.35),d=Qo(n*.5,u,o,l,c),m=n*(.5+(1.7-.5)*(r.scanMul??1)),v=Jo(t,r.rsPow??.6),b=r.dimBase??1,g=[],x=r.latRings??17,S=r.lonDensity??44;for(let C=0;C<=x;C++){const z=-Math.PI/2+C/x*Math.PI,E=Math.cos(z),T=Math.sin(z),A=Math.max(1,Math.round(Math.abs(E)*S));for(let R=0;R<A;R++){const M=R/A*2*Math.PI,[N,D,k]=d(E*Math.cos(M),T,E*Math.sin(M)),_=(k+1)/2,L=F$(M+n*.5,m),I=Math.exp(-(L*L)/.18)*Math.max(0,k);g.push({x:N,y:D,z:k,r:((r.rBase??.6)+(r.rDepth??1.7)*_+(r.rBoost??1)*I)*v,white:(r.inkFar??.62)-(r.inkSpan??.54)*_,a:b+(1-b)*Math.min(1,I)})}}return Kr(g,[],r.rMin)},tL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.82,u=Qo(n*.55,.35+.1*Math.sin(n*.9),o,l,c),d=Jo(t,r.rsPow??.6),m=r.moveCount??14,v=J$(m),b=Z$(n,m,.42,1.2),g=[],x=r.latRings??15,S=r.lonDensity??40;for(let C=0;C<=x;C++){const z=-Math.PI/2+C/x*Math.PI,E=Math.cos(z),T=Math.sin(z),A=Math.max(1,Math.round(Math.abs(E)*S));for(let R=0;R<A;R++){const M=R/A*2*Math.PI,[N,D,k,_]=Q$([E*Math.cos(M),T,E*Math.sin(M)],v,b),[L,I,Y]=u(N,D,k),U=(Y+1)/2;g.push({x:L,y:I,z:Y,r:((r.rBase??.6)+(r.rDepth??1.7)*U+(_?r.rActive??.3:0))*d,white:(r.inkFar??.62)-(r.inkSpan??.54)*U-(_?.14:0)})}}return Kr(g,[],r.rMin)},nL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.874,u=Qo(n*.18,.38,o,l,1),d=Jo(t,r.rsPow??.6),m=[],v=r.rings??15,b=r.lonDensity??40;for(let g=0;g<=v;g++){const x=-Math.PI/2+g/v*Math.PI,S=Math.cos(x),C=Math.sin(x),z=.62*Math.sin(n*2.1-g*.52)+.38*Math.sin(n*1.27+g*.83),E=c*(.88+.105*z),T=Math.max(1,Math.round(Math.abs(S)*b));for(let A=0;A<T;A++){const R=A/T*2*Math.PI,[M,N,D]=u(S*Math.cos(R)*E,C*E,S*Math.sin(R)*E),k=(D/c+1)/2,_=Math.max(0,z);m.push({x:M,y:N,z:D,r:((r.rBase??.6)+(r.rDepth??1.7)*k)*(1+.4*_)*d,white:.66-.56*k-.1*_})}}return Kr(m,[],r.rMin)};function aL(t){return t*t*(3-2*t)}function oT(t){const n=t.length,r=[];let o=0;for(let l=0;l<n;l++){const c=t[l],u=t[(l+1)%n],d=Math.hypot(u[0]-c[0],u[1]-c[1]);r.push(d),o+=d}return l=>{let c=l*o,u=0;for(;c>r[u]&&u<n-1;)c-=r[u],u++;const d=t[u],m=t[(u+1)%n],v=r[u]?Math.min(1,c/r[u]):0;return[d[0]+(m[0]-d[0])*v,d[1]+(m[1]-d[1])*v]}}const iL=t=>{const n=-Math.PI/2+t*2*Math.PI;return[Math.cos(n)*.24,Math.sin(n)*.24]},rL=oT([[0,-.26],[.24,.16],[-.24,.16]]),oL=oT([[0,-.2],[.2,-.2],[.2,.2],[-.2,.2],[-.2,-.2]]),am=[iL,rL,oL];function sL(t){return Math.max(6,Math.round(34*t))}const rg=1.4,sT=.9,im=rg+sT,lL=(t,n,r)=>{const o=am.length,l=n%(im*o),c=Math.floor(l/im),u=l-c*im,d=u>rg?aL((u-rg)/sT):0,m=r.spread??1,v=am[c],b=am[(c+1)%o],g=160,x=[];for(let D=0;D<g;D++){const k=D/g,_=v(k),L=b(k);x.push([(_[0]+(L[0]-_[0])*d)*m,(_[1]+(L[1]-_[1])*d)*m])}const S=[];let C=0;for(let D=0;D<g;D++){const k=x[D],_=x[(D+1)%g],L=Math.hypot(_[0]-k[0],_[1]-k[1]);S.push(L),C+=L}const z=sL(r.iconD??1),E=(r.rDot??.021)*1.35*m,T=1+.02*Math.sin(u*3.1),A=[],R=t/2;let M=0,N=0;for(let D=0;D<z;D++){const k=D/z*C;for(;N+S[M]<k&&M<g-1;)N+=S[M],M++;const _=x[M],L=x[(M+1)%g],I=S[M]?Math.min(1,(k-N)/S[M]):0,Y=(_[0]+(L[0]-_[0])*I)*T,U=(_[1]+(L[1]-_[1])*I)*T;A.push({x:R+Y*t,y:R+U*t,z:0,r:Math.max(.35,E*t),white:.1})}return Kr(A,[],r.rMin)},cL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.82,u=Qo(n*.12,.3,o,l,1),d=Jo(t,r.rsPow??.6),m=[],v=r.orbitN??12,b=r.ghostN??40,g=r.particles??3;for(let x=0;x<v;x++){const S=ja(x,1.7),C=ja(x,5.2),z=ja(x,8.9),E=c*(.45+.52*S),T=S*2*Math.PI,A=Math.acos(2*C-1),R=Math.sin(A)*Math.cos(T),M=Math.cos(A),N=Math.sin(A)*Math.sin(T);let D=-M,k=R;const _=0,L=Math.max(1e-6,Math.sqrt(D*D+k*k));D/=L,k/=L;const I=M*_-N*k,Y=N*D-R*_,U=R*k-M*D,de=(.25+.55*z)*(z>.5?1:-1);for(let me=0;me<b;me++){const ue=me/b*2*Math.PI,[X,le,Q]=u((D*Math.cos(ue)+I*Math.sin(ue))*E,(k*Math.cos(ue)+Y*Math.sin(ue))*E,(_*Math.cos(ue)+U*Math.sin(ue))*E),ce=(Q/E+1)/2;m.push({x:X,y:le,z:Q,r:(r.ghostR??.9)*d,white:.72,a:(r.ghostA??.5)*(.4+.6*ce)})}for(let me=0;me<g;me++){const ue=n*de+me/g*2*Math.PI+C*6,[X,le,Q]=u((D*Math.cos(ue)+I*Math.sin(ue))*E,(k*Math.cos(ue)+Y*Math.sin(ue))*E,(_*Math.cos(ue)+U*Math.sin(ue))*E),ce=(Q/E+1)/2;m.push({x:X,y:le,z:Q,r:((r.partR??1.2)+(r.partRDepth??1.6)*ce)*d,white:.3-.22*ce})}}return Kr(m,[],r.rMin)},iw=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.78,u=r.spin??1,d=.3,m=Qo(n*.1*u,d,o,l,1),v=Jo(t,r.rsPow??.6),b=[],g=r.ghostN??150;for(let U=0;U<g;U++){const de=O1(U,g),[me,ue,X]=m(de[0]*c,de[1]*c,de[2]*c),le=(X/c+1)/2;b.push({x:me,y:ue,z:X,r:.8*v,white:.78,a:.1+.22*le})}const x=n*.24*u,S=r.faceOn?-d:.55+.3*Math.sin(n*.18)*u,C=Math.cos(x),z=0,E=Math.sin(x),T=-E*Math.sin(S),A=Math.cos(S),R=C*Math.sin(S),M=z*R-E*A,N=E*T-C*R,D=C*A-z*T,k=.23*(r.wobMul??1),_=r.faceOn?c/(1+.85*k):c,L=r.lanes??5,I=r.segs??88,Y=Math.max(1,Math.round(L*(r.bandMul??1)));for(let U=0;U<Y;U++){const de=(U-(Y-1)/2)*.075,me=Math.abs(U-(Y-1)/2)/Math.max(1,(Y-1)/2);for(let ue=0;ue<I;ue++){const X=ue/I*2*Math.PI,le=(.16*Math.sin(X*3-n*1.7+U*.22)+.07*Math.sin(X*5+n*1.1))*(r.wobMul??1),Q=r.faceOn?1+le:1,ce=r.faceOn?de:de+le,ee=C*Math.cos(X)+T*Math.sin(X)+M*ce,xe=z*Math.cos(X)+A*Math.sin(X)+N*ce,oe=E*Math.cos(X)+R*Math.sin(X)+D*ce,Be=Math.sqrt(ee*ee+xe*xe+oe*oe),O=_*Q,[Z,J,re]=m(ee/Be*O,xe/Be*O,oe/Be*O),Ce=(re/c+1)/2;b.push({x:Z,y:J,z:re,r:((r.rBase??1.1)+(r.rDepth??1.7)*Ce)*(1-.25*me)*v,white:.52-.44*Ce+.18*me,a:.4+.6*Ce})}}return Kr(b,[],r.rMin)},uL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.8*(r.spread??1),u=Qo(n*.12,.32,o,l,c),d=Jo(t,r.rsPow??.6),m=r.nodeN??30,v=r.thr??.72,b=r.nodeR??1.4,g=r.nodeRDepth??1.8,x=[];for(let E=0;E<m;E++){const T=O1(E,m),A=T[0]+.3*(nm(E*.31+9,n*.24)-.5)*2,R=T[1]+.3*(nm(E*.53+27,n*.21)-.5)*2,M=T[2]+.3*(nm(E*.77+55,n*.27)-.5)*2,N=Math.sqrt(A*A+R*R+M*M);x.push([A/N,R/N,M/N])}const S=[],C=[];for(let E=0;E<m;E++)for(let T=E+1;T<m;T++){const A=x[E][0]-x[T][0],R=x[E][1]-x[T][1],M=x[E][2]-x[T][2],N=Math.sqrt(A*A+R*R+M*M);if(N>=v)continue;const[D,k,_]=u(x[E][0],x[E][1],x[E][2]),[L,I,Y]=u(x[T][0],x[T][1],x[T][2]),U=((_+Y)/2+1)/2;S.push({x1:D,y1:k,x2:L,y2:I,white:.42,a:(1-N/v)*(.3+.55*U),w:Math.max(.6,(r.lineW??.8)*d)})}for(let E=0;E<m;E++){const[T,A,R]=u(x[E][0],x[E][1],x[E][2]),M=(R+1)/2,N=1+.25*Math.sin(n*1.4+E*2.7);C.push({x:T,y:A,z:R,r:(b+g*M)*N*d,white:.55-.45*M})}const z=r.signals??5;for(let E=0;E<z;E++){const T=Math.floor(n*.55+E*7.31),A=Math.floor(ja(T,E*3.1+1.7)*m),R=Math.floor(ja(T,E*5.7+4.2)*m);if(A===R)continue;const M=rT(n*.55+E*7.31),N=tm(x[A][0],x[R][0],M),D=tm(x[A][1],x[R][1],M),k=tm(x[A][2],x[R][2],M),_=Math.max(1e-6,Math.sqrt(N*N+D*D+k*k)),[L,I,Y]=u(N/_,D/_,k/_),U=(Y+1)/2;C.push({x:L,y:I,z:Y,r:(b*1.5+g*U)*d,white:.05,a:.5+.5*U})}return Kr(C,S,r.rMin)},fL={orbits:cL,globe:eL,rubik:tL,wave:nL,web:uL,braid:W$,ribbon:iw,ring:iw,morph:lL},dL=Object.fromEntries(Object.entries(fL).map(([t,n])=>[t,(r,o,l,c,u)=>K$(r,n(o,l,u),c)])),pL=[["latRings","lonDensity"],["rings","lonDensity"],["lanes","segs"]],hL=["orbitN","ghostN","nodeN","strandN","signals"],mL=["iconD"],gL=["rBase","rDepth","rActive","rDot","ghostR","partR","partRDepth","nodeR","nodeRDepth"];function vL(t,n){const r={...t},o=new Set,l=Math.sqrt(n);for(const[c,u]of pL){const d=r[c],m=r[u];d!=null&&m!=null&&!o.has(c)&&!o.has(u)&&(r[c]=Math.max(2,Math.round(d*l)),r[u]=Math.max(2,Math.round(m*l)),o.add(c),o.add(u))}for(const c of hL){const u=r[c];u!=null&&u!==0&&!o.has(c)&&(r[c]=Math.max(1,Math.round(u*n)))}for(const c of mL){const u=r[c];u!=null&&(r[c]=Math.max(.02,u*n))}return r}function bL(t,n){const r={...t};for(const o of gL){const l=r[o];l!=null&&(r[o]=l*n)}return r.rSizeMul=(r.rSizeMul??1)*n,r}const xL={globe:{latRings:17,lonDensity:44,rBase:.6,rDepth:1.7,rBoost:1,inkFar:.62,inkSpan:.54,rsPow:.6,rMin:.3},orbits:{orbitN:12,ghostN:40,ghostR:.9,ghostA:.5,particles:3,partR:1.2,partRDepth:1.6,rsPow:.6,rMin:.3},rubik:{latRings:15,lonDensity:40,moveCount:14,rBase:.6,rDepth:1.7,rActive:.3,inkFar:.62,inkSpan:.54,rsPow:.6,rMin:.3},wave:{rings:15,lonDensity:40,rBase:.6,rDepth:1.7,rsPow:.6,rMin:.3},web:{nodeN:30,thr:.72,signals:5,nodeR:1.4,nodeRDepth:1.8,lineW:.8,rsPow:.6,rMin:.3},braid:{strandN:52,turns:3,ghostN:150,rBase:1.2,rDepth:1.8,rsPow:.6,rMin:.3},ribbon:{lanes:5,segs:88,ghostN:150,rBase:1.1,rDepth:1.7,rsPow:.6,rMin:.3},ring:{lanes:5,segs:88,ghostN:0,faceOn:1,rBase:1.1,rDepth:1.7,rsPow:.6,rMin:.3},morph:{rDot:.021,iconD:1,rMin:.25}},yL={working:"orbits",searching:"globe",solving:"rubik",listening:"wave",connecting:"web",weaving:"braid",composing:"ribbon",breathing:"ring",shaping:"morph"},wL={orbits:{64:{speed:1.885,count:1,size:1},20:{speed:3.9,count:.238,size:2.4}},globe:{64:{speed:2.015,count:.42,size:1.15,extra:{scanMul:4.08,dimBase:.45}},20:{speed:2.665,count:.105,size:1.75,extra:{scanMul:4.335,dimBase:.45}}},rubik:{64:{speed:1.82,count:.35,size:1.05},20:{speed:1.95,count:.088,size:1.9}},wave:{64:{speed:4.388,count:.341,size:1},20:{speed:3.998,count:.105,size:1.6}},web:{64:{speed:3.315,count:1.35,size:.95},20:{speed:6.63,count:.25,size:1.52}},braid:{64:{speed:1.625,count:.5,size:1},20:{speed:2.75,count:.1125,size:1.36}},ribbon:{64:{speed:2.34,count:.25,size:.85,extra:{spin:0,bandMul:3.9,wobMul:1}},20:{speed:3.12,count:.051,size:1.073,extra:{spin:0,bandMul:4.94,wobMul:1}}},ring:{64:{speed:3.24,count:.25,size:.956,extra:{spin:0,bandMul:3.627,wobMul:.368}},20:{speed:3.78,count:.028,size:1.622,extra:{spin:0,bandMul:3.968,wobMul:.565}}},morph:{64:{speed:2.405,count:.702,size:.395,extra:{spread:1.45}},20:{speed:2.08,count:.53,size:1.011,extra:{spread:1.45}}}},rw=new Map;function SL(t,n){const r=`${t}-${n}`,o=rw.get(r);if(o)return o;const l=yL[t],c=wL[l][n];let u={...xL[l]};c.count!==1&&(u=vL(u,c.count)),c.size!==1&&(u=bL(u,c.size)),c.extra&&(u={...u,...c.extra});const d={mode:l,speed:c.speed,opts:u};return rw.set(r,d),d}


/* ===== 数据、时间轴、两种网络的状态计算（不碰页面元素，可以单独测试） ===== */
var Core = (function () {
  'use strict';

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function sub(p, a, b) { return clamp((p - a) / (b - a), 0, 1); }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeBack(t) { t = clamp(t, 0, 1); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }

  var TITLE = '中国新能源汽车行业战略研究报告';
  /* 报告做完后给的核心结论：不点开报告也能拿到重点。t 是结论，c 是对应的引用角标。
     每条结论的来路（演示数据）——做完以后图上一条一条讲的时候，亮的就是它：
       from：出自哪几章、每一章里用到的是哪几份材料（只用页面里已有的引用关系：CITE 里有的“材料 → 章”）；
       calc：结论里的数是测算出来的，就是哪个测算结果；claim / to：这条结论经过了圆桌讨论的哪条判断，裁决落进了哪一章。
     真实数据里：from 的材料就是这条结论后面的引用角标指向的那几份，章就是它出自的章节；
     四条合起来把六章、十一份材料串了一遍（研究说明是用户自己的要求，不算结论的依据） */
  var SUMMARY = [
    { t: '行业从政策驱动转向市场驱动，未来三年保持 18.2% 的复合增长，但增速逐年回落', c: 6, from: { c1: ['s2', 's6'], c2: ['s5'] }, calc: 'r1' },
    { t: '竞争格局加速向头部集中，前五家份额将过七成，二线品牌进入整合窗口期', c: 15, from: { c3: [], c6: ['s7', 's3'] }, claim: 'j1', to: 'c3' },
    { t: '区域分化明显：长三角全链条领先，珠三角整车出海最快，京津冀依赖政策拉动', c: 19, from: { c3: ['s8', 's9'], c4: ['s10'] }, claim: 'j2', to: 'c3' },
    { t: '建议按“国内保份额、海外找增量”两条线布局，优先锁定电池上游供应', c: 33, from: { c5: ['s4', 's12', 's11'] }, claim: 'j3', to: 'c5' }
  ];
  var NEED = '帮我分析中国新能源汽车行业未来三年的发展趋势，重点看竞争格局和区域差异，给企业管理层做业务规划参考。';

  var CHAPTERS = [
    { id: 'c1', n: 1, name: '研究背景与对象界定' },
    { id: 'c2', n: 2, name: '产业链结构与关键环节' },
    { id: 'c3', n: 3, name: '竞争格局与区域对标' },
    { id: 'c4', n: 4, name: '问题诊断与机会识别' },
    { id: 'c5', n: 5, name: '结论与发展建议' },
    { id: 'c6', n: 6, name: '证据与数据来源' }
  ];
  /* 每一章由哪条撰写事件的哪一段进度写出来 */
  var CH_MAP = [['write12', 0, .5], ['write12', .5, 1], ['write3', 0, 1], ['write456', 0, 1 / 3], ['write456', 1 / 3, 2 / 3], ['write456', 2 / 3, 1]];

  /* 九类事件，顺序按 11-27 定下的写法；第十类“讨论”是加圆桌讨论（多 Agent）时补的 */
  var TYPES = [
    { id: 'think', name: '思考', icon: 'brain' },
    { id: 'plan', name: '计划调整', icon: 'list-todo' },
    { id: 'search', name: '检索', icon: 'search' },
    { id: 'read', name: '读取', icon: 'book-open' },
    { id: 'write', name: '写入', icon: 'pen-line' },
    { id: 'exec', name: '执行', icon: 'terminal' },
    { id: 'gen', name: '生成', icon: 'file-plus' },
    { id: 'verify', name: '校验', icon: 'shield-check' },
    { id: 'tool', name: '工具调用', icon: 'wrench' },
    { id: 'discuss', name: '讨论', icon: 'messages-square' }
  ];
  var TYPE = {}; TYPES.forEach(function (t) { TYPE[t.id] = t; });

  const industrySkill = '产业链与七链分析';
  const evidenceSkill = '引用核验';
  var INPUTS = [
    { id: 'need', name: '研究需求', kind: '任务描述', icon: 'message', full: '研究需求' },
    { id: 'note', name: '研究说明', kind: '本地上传', icon: 'file-text', full: '研究说明.txt' },
    { id: 'policy', name: '政策汇编', kind: '知识库', icon: 'library', full: '2025 新能源汽车产业政策汇编' },
    { id: 'case', name: '对标案例', kind: '案例广场', icon: 'folder', full: '动力电池企业对标案例' },
    { id: 'tpl', name: '报告模板', kind: '模板', icon: 'template', full: '产业研究报告模板' },
    { id: 'sk1', name: industrySkill, kind: '技能', icon: 'puzzle', full: industrySkill },
    { id: 'sk2', name: evidenceSkill, kind: '技能', icon: 'puzzle', full: evidenceSkill }
  ];

  /* 采用的 12 份资料（示例）。前 3 份是用户带来的 */
  var SOURCES = [
    { id: 's1', short: '研究说明', name: '研究说明.txt', kind: '本地上传', icon: 'file-text', date: '', material: true },
    { id: 's2', short: '政策汇编', name: '2025 新能源汽车产业政策汇编', kind: '知识库', icon: 'library', date: '2025-10', material: true },
    { id: 's3', short: '对标案例', name: '动力电池企业对标案例', kind: '案例广场', icon: 'folder', date: '', material: true },
    { id: 's4', short: '指导意见', name: '关于促进新能源汽车产业高质量发展的指导意见', kind: '政策', icon: 'landmark', date: '2025-06' },
    { id: 's5', short: '产销数据', name: '中国汽车工业协会 2025 年 1–10 月产销数据', kind: '公开数据', icon: 'globe', date: '2025-11' },
    { id: 's6', short: '发展规划', name: '新能源汽车产业发展规划（2021–2035 年）', kind: '政策', icon: 'landmark', date: '2020-11' },
    { id: 's7', short: '装机量统计', name: '2024 年动力电池装机量统计', kind: '公开数据', icon: 'globe', date: '2025-01' },
    { id: 's8', short: '长三角调研', name: '长三角新能源汽车产业集群调研', kind: '知识库', icon: 'library', date: '2025-03' },
    { id: 's9', short: '珠三角报告', name: '珠三角智能网联汽车产业报告', kind: '知识库', icon: 'library', date: '2025-05' },
    { id: 's10', short: '京津冀观察', name: '京津冀汽车产业协同发展年度观察', kind: '知识库', icon: 'library', date: '2025-04' },
    { id: 's11', short: '充电设施通报', name: '充电基础设施运行情况通报', kind: '公开数据', icon: 'globe', date: '2025-10' },
    { id: 's12', short: '海外布局案例', name: '整车企业海外布局案例集', kind: '案例广场', icon: 'folder', date: '' }
  ];
  var SRC = {}; SOURCES.forEach(function (s) { SRC[s.id] = s; });

  function srcItem(s) {
    return '<p class="l4-item" data-node="g:' + s.id + '"><span class="ico" data-i="' + s.icon + '" data-s="14"></span><span class="st">' + s.name + '</span><span class="sm">' + s.kind + (s.date ? ' · ' + s.date : '') + '</span></p>';
  }
  function escapeText(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }
  function rowItem(text, status, node) {
    return '<p class="l4-item"' + (node ? ' data-node="' + node + '"' : '') + '><span class="st">' + escapeText(text) + '</span><span class="sm">' + status + '</span></p>';
  }
  var SECS3 = ['全国竞争格局', '区域对标', '海外市场'];

  /* ===== 圆桌讨论（多 Agent）：动笔之前，几个 Agent 把报告的核心判断摆上桌面，各说各的，主持收口。演示数据。
     role 决定画面上长什么样：claim 立论、back 佐证 / 补充、doubt 质疑、rule 裁决 ===== */
  var TABLE = {
    /* 五个 Agent。顺序是页面底部从左到右的顺序：主 Agent 在中间，立论、佐证在左，补充、质疑在右。
       rgb 是各自的颜色（底部的机器人、图上的点都用它）。颜色只表示“哪一方”（见画布那一段开头的颜色规则）：
       立论这一方——产业研究、数据分析、政策研究——都是蓝，深浅不同；质疑方是橙；主 Agent 是深色。五个之间靠形状和名字分。
       alt 用来把两个“佐证 / 补充”区分开 */
    agents: [
      { id: 'ind', name: '产业研究', full: '产业研究 Agent', job: '立论', role: 'claim', rgb: '22,93,255' },
      { id: 'data', name: '数据分析', full: '数据分析 Agent', job: '佐证', role: 'back', rgb: '96,160,255' },
      { id: 'host', name: '主 Agent', full: '主 Agent', job: '主持', role: 'rule', rgb: '52,72,110' },
      { id: 'pol', name: '政策研究', full: '政策研究 Agent', job: '补充', role: 'back', alt: true, rgb: '18,62,184' },
      { id: 'risk', name: '风险审视', full: '风险审视 Agent', job: '质疑', role: 'doubt', rgb: '255,125,0' }
    ],
    open: '召集四个 Agent 讨论三条判断',      /* 主 Agent 开场那一句 */
    done: '2 条一致、1 条分歧，开始动笔',       /* 和收尾那一句 */
    /* 摆上桌面的三条判断。at：提出来的时刻；vat：裁决落下来的时刻（都是这一步的进度）；after：修正以后的说法 */
    claims: [
      { id: 'j1', text: '格局向头部集中，二线品牌三年内出清', after: '格局向头部集中，二线品牌进入整合窗口期', at: .1, vat: .72, verdict: 'fix', vname: '修正后成立' },
      { id: 'j2', text: '区域差异明显，第 3 章单独成节', at: .17, vat: .78, verdict: 'ok', vname: '成立' },
      { id: 'j3', text: '未来三年的增量主要来自海外', at: .24, vat: .84, verdict: 'open', vname: '保留分歧' }
    ],
    /* 发言，按先后。who 谁说的；to 对着谁说（不写就是对全桌）；text 是原话（对话记录里用）；line 是一句话的说法（底部每个机器人头上那一句，不写就用原话）；
       short 是最短的说法（画面上的点用）；node 是下钻以后画面上对应的那个点（回应和裁决不另外长点：裁决直接落在那条判断上）；
       re 是这句话说的是哪一条判断（佐证、补充是支持它，质疑是针对它）——下钻以后顺着桌上的线连过去 */
    says: [
      { at: .1, who: 'ind', job: '立论', role: 'claim', node: 'j1', short: '头部加速集中', line: '头部集中，二线品牌三年内出清', text: '格局向头部集中，二线品牌三年内出清' },
      { at: .17, who: 'ind', job: '立论', role: 'claim', node: 'j2', short: '区域差异成节', line: '区域差异明显，单独成一节', text: '区域差异明显，第 3 章单独成节' },
      { at: .24, who: 'ind', job: '立论', role: 'claim', node: 'j3', short: '海外主要增量', text: '未来三年的增量主要来自海外' },
      { at: .31, who: 'data', to: 'ind', job: '佐证', role: 'back', node: 'b1', re: 'j1', short: '前五份额上升', line: '前五家份额连升三年，支持集中', text: '前五家的份额连续三年上升，支持“向头部集中”' },
      { at: .39, who: 'risk', to: 'ind', job: '质疑', role: 'doubt', node: 'd1', re: 'j1', short: '出清证据不足', line: '“三年内出清”缺直接证据', text: '“三年内出清”缺少直接证据，说得太满' },
      { at: .47, who: 'pol', job: '补充', role: 'back', node: 'b2', re: 'j2', short: '京津冀靠政策', line: '京津冀靠政策拉动，逻辑不同', text: '京津冀主要靠政策拉动，和长三角、珠三角不是一个逻辑' },
      { at: .55, who: 'risk', to: 'ind', job: '质疑', role: 'doubt', node: 'd2', re: 'j3', short: '海外关税风险', line: '海外有关税合规风险，增量不稳', text: '海外受关税和合规影响，增量有不确定性' },
      { at: .63, who: 'ind', to: 'risk', job: '回应', role: 'claim', short: '接受修正', line: '接受修正“出清”，保留海外增量', text: '接受对“出清”的修正；海外增量有建厂和渠道案例支持' },
      { at: .72, who: 'host', job: '裁决', role: 'rule', short: '判断 1 修正后成立', line: '判断 1 修正后成立', text: '判断 1 修正后成立：“三年内出清”改为“进入整合窗口期”' },
      { at: .78, who: 'host', job: '裁决', role: 'rule', short: '判断 2 成立', line: '判断 2 成立', text: '判断 2 成立：区域差异在第 3 章单独成节' },
      { at: .84, who: 'host', job: '裁决', role: 'rule', short: '判断 3 保留分歧', line: '判断 3 保留分歧，两说并列', text: '判断 3 保留分歧：两种看法都写进第 5 章' }
    ],
    back: .9      /* 从这里起，结论交回主 Agent */
  };
  var AGENT = {}; TABLE.agents.forEach(function (a) { AGENT[a.id] = a; });
  /* 讨论进行到 p 时，这个 Agent 说的最后一句（每人只露一句）；还没开口就是空的 */
  function lineOf(id, p) {
    var S = TABLE.says, i, v = '';
    if (!(p > 0)) return '';
    if (id === 'host') { if (p >= TABLE.back - 1e-9) return TABLE.done; v = TABLE.open; }
    for (i = 0; i < S.length && p >= S[i].at - 1e-9; i++) if (S[i].who === id) v = S[i].line || S[i].text;
    return v;
  }
  /* 讨论进行到 p：说了几条（n）、现在是哪一条（cur，它说到哪了 u：0 到 1）、到第几轮（0 召集、1 立论、2 交锋、3 裁决）、是不是在把结论交回去（back，交到哪了 u） */
  function tableAt(p) {
    var S = TABLE.says, n = 0, i, cur = null, end, back = p >= TABLE.back - 1e-9 && p < 1;
    for (i = 0; i < S.length; i++) if (p >= S[i].at - 1e-9) n = i + 1;
    if (n && p < TABLE.back - 1e-9) { cur = S[n - 1]; end = n < S.length ? S[n].at : TABLE.back; }
    return { n: n, cur: cur, back: back, u: cur ? clamp((p - cur.at) / (end - cur.at), 0, 1) : back ? clamp((p - TABLE.back) / (1 - TABLE.back), 0, 1) : 0,
      round: p < S[0].at - 1e-9 ? 0 : p < .31 - 1e-9 ? 1 : p < .72 - 1e-9 ? 2 : 3 };
  }

  /* ===== 一次执行里的事件（L3）。sum 是摘要，det 是进行中的那一句，l4 是点开后的内容 ===== */
  var EVENTS = [
    {
      id: 'understand', type: 'think', title: '理解研究需求', dur: 3.0, ins: ['need', 'note'],
      sum: function (p) { return p < 1 ? '核对 4 项研究需求' : '4 项研究需求已确认'; },
      det: function (p) { return '正在核对：' + ['研究主题', '研究范围', '目标读者', '研究目标'][Math.min(3, Math.floor(p * 4))]; },
      stop: function (p) { return '核对到第 ' + Math.min(4, Math.floor(p * 4) + 1) + ' 项，已停止'; },
      short: function (p) { return p < 1 ? '' : '4 项需求'; },
      l4: function () { return '<p><span class="k">研究主题</span> 中国新能源汽车行业</p><p><span class="k">研究范围</span> 中国市场；未来三年</p><p><span class="k">目标读者</span> 企业管理层；业务规划</p><p><span class="k">研究目标</span> 判断发展趋势，支撑业务规划</p>'; }
    },
    {
      id: 'plan', type: 'plan', title: '制定研究计划', dur: 3.6, ins: ['need', 'tpl'],
      outs: CHAPTERS.map(function (c, i) { return [c.id, i / 6 * .85, (i + 1) / 6 * .85]; }),
      sum: function (p) { return p < 1 ? Math.max(1, Math.ceil(p * 5)) + ' 个研究问题，' + Math.max(1, Math.ceil(p * 6)) + ' 章' : '5 个研究问题，6 章'; },
      det: function (p) { var m = Math.min(6, Math.max(1, Math.ceil(p / .85 * 6))); return '正在排第 ' + m + ' 章：' + CHAPTERS[m - 1].name; },
      stop: function (p) { return '排到第 ' + Math.min(6, Math.max(1, Math.ceil(p / .85 * 6))) + ' 章，已停止'; },
      short: function (p) { return Math.min(6, Math.max(1, Math.ceil(p / .85 * 6))) + ' 章'; },
      l4: function () { return CHAPTERS.map(function (c) { return '<p data-node="' + c.id + '">' + c.n + '　' + escapeText(c.name) + '</p>'; }).join(''); }
    },
    {
      id: 'search', type: 'search', title: '检索资料', dur: 5.0, skill: industrySkill, ins: ['need', 'note', 'policy', 'case', 'sk1'],
      found: function (p) { return Math.min(23, Math.round(sub(p, 0, .8) * 23)); },
      sum: function (p) { return p < .8 ? '找到 ' + this.found(p) + ' 份' : p < 1 ? '找到 23 份，正在筛选' : '找到 23 份，采用 12 份'; },
      det: function (p) { var n = this.found(p) - 3; return p < .8 ? '正在查：' + (n < 7 ? '知识库' : n < 8 ? '案例广场' : n < 13 ? '政策文件' : '公开数据') : '正在筛选可用的资料'; },
      stop: function (p) { return '找到 ' + this.found(p) + ' 份，已停止'; },
      short: function (p) { return p < 1 ? this.found(p) + ' 份' : '采用 12 份'; },
      l4: function (p) {
        var head = '<p class="l4-cap"><span>检索词</span><span class="q">新能源汽车 区域对比 竞争格局 2023–2026</span></p>';
        if (p < 1) return head + '<p class="why">找到的资料正在筛选，采用的会列在这里。</p>';
        var order = ['s2', 's4', 's5', 's1', 's3', 's6', 's7', 's8', 's9', 's10', 's11', 's12'].map(function (id) { return SRC[id]; });
        return head + '<p class="l4-cap"><span>来源</span><span class="r">采用 12 / 找到 23</span></p>' +
          order.slice(0, 5).map(srcItem).join('') +
          '<div class="more"><div class="more-wrap"><div>' + order.slice(5).map(srcItem).join('') + '</div></div>' +
          '<button class="l4-more" type="button" data-more="展开全部 12 份" data-less="收起"><span class="lbl">展开全部 12 份</span><span class="ico" data-i="chevron-down" data-s="12"></span></button></div>';
      }
    },
    {
      id: 'tool', type: 'tool', title: '查询科技专题服务系统', dur: 3.4, ins: ['need'],
      sum: function (p) { return p < 1 ? '已查 ' + Math.min(3, Math.floor(p * 3)) + ' / 3 家企业' : '3 家企业的专利'; },
      det: function (p) { return '正在查第 ' + Math.min(3, Math.floor(p * 3) + 1) + ' 家企业的专利'; },
      stop: function (p) { return '查到第 ' + Math.min(3, Math.floor(p * 3) + 1) + ' 家，已停止'; },
      short: function (p) { return p < 1 ? Math.min(3, Math.floor(p * 3)) + ' / 3 家' : '3 家企业'; },
      l4: function () { return '<p><span class="k">调用</span> 科技专题服务系统 · 企业专利检索</p><p><span class="k">结果</span> 3 家企业，近三年专利 1,284 件</p><p class="code">{ "企业": 3, "年份": "2023–2025", "领域": "动力电池" }</p>'; }
    },
    {
      id: 'read', type: 'read', title: '阅读资料', dur: 5.0, ins: ['note', 'policy', 'case'],
      sum: function (p) { return Math.round(p * 12) + ' 份，提取 ' + Math.round(p * 36) + ' 条数据'; },
      det: function (p) { return '正在读：' + SOURCES[Math.min(11, Math.floor(p * 12))].short; },
      stop: function (p) { return '读到第 ' + Math.min(12, Math.floor(p * 12) + 1) + ' 份，已停止'; },
      short: function (p) { return Math.round(p * 36) + ' 条数据'; },
      l4: function () { return '<p class="k">《2025 新能源汽车产业政策汇编》第 4 章</p><p>2025 年 1–10 月新能源汽车产量 1,302 万辆，同比增长 31%。</p><p>充电基础设施累计 1,280 万台。</p>'; }
    },
    {
      id: 'calc', type: 'exec', title: '测算复合增长率', dur: 3.2, ins: ['policy'],
      sum: function (p) { return p < 1 ? '2023–2026 年' : '2023–2026 年，18.2%'; },
      det: function () { return '正在用 2023、2026 年的销量测算'; },
      stop: function () { return '没算完，已停止'; },
      short: function (p) { return p < 1 ? '测算中' : '18.2%'; },
      l4: function (p) { return '<p>用 2023、2026 年的销量测算' + (p < 1 ? '。' : '，结果 18.2%。') + '</p><p class="code">cagr = (v2026 / v2023) ** (1 / 3) - 1</p>'; }
    },
    {
      id: 'insight', type: 'think', title: '思考', dur: 2.8, ins: ['need'], outs: [['c3', .6, 1]],
      sum: function (p) { return p < 1 ? '竞争格局怎么分节' : '区域差异需要单独成节'; },
      det: function () { return '正在比较三大区域的产能分布'; },
      stop: function () { return '还没形成判断，已停止'; },
      short: function (p) { return p < 1 ? '' : '区域差异成节'; },
      l4: function () { return '<p><span class="tag fact">事实</span>长三角集中了 46% 的整车产能。</p><p><span class="tag inf">推断</span>区域之间的差距三年内会继续扩大。</p><p><span class="tag hyp">假设</span>补贴退坡节奏和 2025 年一致。</p>'; }
    },
    {
      id: 'roundtable', type: 'discuss', title: '圆桌讨论', obj: '5 个 Agent', badge: '多 Agent', dur: 9.0, ins: ['need'],
      sum: function (p) { var n = tableAt(p).n; return p >= 1 ? '2 条一致，1 条保留分歧' : n ? '已发言 ' + n + ' 条' : '召集 5 个 Agent'; },
      det: function (p) {
        var A = tableAt(p), c = A.cur;
        if (A.back) return '3 条判断有了结论，交回主 Agent 动笔';
        return c ? AGENT[c.who].full + ' ' + c.job + '：' + c.short : '主 Agent 召集：产业研究、数据分析、政策研究、风险审视';
      },
      stop: function (p) { var n = tableAt(p).n; return n ? '讨论到第 ' + n + ' 条发言，已停止' : '还没开始发言，已停止'; },
      short: function (p) { return p < 1 ? '' : '3 条判断'; },
      l4: function (p, st) {
        var A = tableAt(p), h = '<p class="l4-cap"><span>参与</span><span class="q">主 Agent（主持）、产业研究、数据分析、政策研究、风险审视</span></p>';
        if (!A.n) return h + '<p class="why">判断摆上桌面以后，会列在这里。</p>';
        return h + TABLE.claims.filter(function (c) { return p >= c.at - 1e-9; }).map(function (c, i) {
          var v = p >= c.vat - 1e-9;
          return '<p class="l4-item" data-node="rt:' + c.id + '"><span class="st">' + (i + 1) + '　' + (v && c.after ? c.after : c.text) + '</span><span class="sm">' + (v ? c.vname : st === 'run' ? '讨论中' : '没讨论完') + '</span></p>';
        }).join('') +
          '<div class="more"><div class="more-wrap"><div>' + TABLE.says.slice(0, A.n).map(function (s) {
            return '<p class="say" data-node="rt:' + s.who + '"><span class="tag rt-' + s.role + '">' + s.job + '</span><span class="who">' + AGENT[s.who].name + '</span>' + s.text + '</p>';
          }).join('') + '</div></div>' +
          '<button class="l4-more" type="button" data-more="展开 ' + A.n + ' 条发言" data-less="收起"><span class="lbl">展开 ' + A.n + ' 条发言</span><span class="ico" data-i="chevron-down" data-s="12"></span></button></div>';
      }
    },
    {
      id: 'write12', type: 'write', title: '撰写第 1、2 章', dur: 6.0, ins: ['tpl', 'sk1'], outs: [['c1', 0, .5], ['c2', .5, 1]], assist: ['search', 'read'],
      sum: function (p) { return Math.round(p * 14) + ' 处引用'; },
      det: function (p) { return p < .5 ? '正在写第 1 章：研究背景与对象界定' : '正在写第 2 章：产业链结构与关键环节'; },
      stop: function (p) { return '写到第 ' + (p < .5 ? 1 : 2) + ' 章，已停止'; },
      short: function (p) { return p < .5 ? '第 1 章' : p < 1 ? '第 2 章' : '2 / 6 章'; },
      l4: function (p, st) {
        function s(a, b, n) { return p >= b ? n + ' 处引用' : p >= a ? (st === 'run' ? '正在写' : '写到一半') : '未开始'; }
        return rowItem('1　研究背景与对象界定', s(0, .5, 6), 'c1') + rowItem('2　产业链结构与关键环节', s(.5, 1, 8), 'c2');
      }
    },
    {
      id: 'table', type: 'gen', title: '生成对比表', dur: 3.0, ins: ['case'], outs: [['c3', .3, 1]],
      sum: function () { return '三大区域产能对比'; },
      det: function () { return '正在整理长三角、珠三角、京津冀的三项产能'; },
      stop: function () { return '没生成完，已停止'; },
      short: function (p) { return p < 1 ? '对比表' : '1 张对比表'; },
      l4: function () { return '<p>长三角、珠三角、京津冀 · 整车、电池、电控三项产能</p>'; }
    },
    {
      id: 'write3', type: 'write', title: '撰写第 3 章', obj: '竞争格局与区域对标', dur: 6.0, ins: ['sk1'], outs: [['c3', 0, 1]], assist: ['search', 'read', 'exec', 'think', 'gen'],
      sec: function (p) { return Math.min(3, Math.floor(p * 3) + 1); },
      sum: function (p) { return p < 1 ? '竞争格局与区域对标' : '竞争格局与区域对标，9 处引用'; },
      det: function (p) { var k = this.sec(p); return '正在写第 ' + k + ' 节：' + SECS3[k - 1]; },
      stop: function (p) { return '写到 3.' + this.sec(p) + '，已停止'; },
      short: function (p) { return p < 1 ? '第 3 章' : '3 / 6 章'; },
      l4: function (p, st) {
        var k = this.sec(p);
        return SECS3.map(function (n, i) {
          var s = p >= 1 || i + 1 < k ? '已写完' : i + 1 === k ? (st === 'run' ? '正在写' : '写完前 2 段') : '未开始';
          return rowItem('3.' + (i + 1) + '　' + n, s);
        }).join('');
      }
    },
    {
      id: 'search2', type: 'search', title: '检索资料', dur: 2.6, ins: ['need'], warn: true, warnAt: .6,
      sum: function (p) { return p < .6 ? '补充区域统计数据' : '1 个来源无法访问，已跳过'; },
      det: function (p) { return p < .6 ? '正在访问：某地方统计局 2025 年统计公报' : '访问超时，跳过这个来源'; },
      stop: function () { return '没查完，已停止'; },
      short: function () { return ''; },
      l4: function (p) { return '<p class="l4-item" data-node="g:f1"><span class="ico" data-i="globe" data-s="14"></span><span class="st">某地方统计局 2025 年统计公报</span><span class="sm">' + (p < .6 ? '正在访问' : '访问超时') + '</span></p>'; }
    },
    {
      id: 'write456', type: 'write', title: '撰写第 4–6 章', dur: 7.5, ins: ['tpl', 'sk1'], outs: [['c4', 0, 1 / 3], ['c5', 1 / 3, 2 / 3], ['c6', 2 / 3, 1]], assist: ['search', 'read', 'think'],
      cur: function (p) { return Math.min(3, Math.floor(p * 3) + 1) + 3; },
      sum: function (p) { return Math.round(p * 17) + ' 处引用'; },
      det: function (p) { var n = this.cur(p); return '正在写第 ' + n + ' 章：' + CHAPTERS[n - 1].name; },
      stop: function (p) { return '写到第 ' + this.cur(p) + ' 章，已停止'; },
      short: function (p) { return p < 1 ? '第 ' + this.cur(p) + ' 章' : '6 / 6 章'; },
      l4: function (p, st) {
        var cnt = [7, 6, 4];
        return [3, 4, 5].map(function (ci, i) {
          var a = i / 3, b = (i + 1) / 3, s = p >= b - 1e-9 ? cnt[i] + ' 处引用' : p >= a ? (st === 'run' ? '正在写' : '写到一半') : '未开始';
          return rowItem(CHAPTERS[ci].n + '　' + CHAPTERS[ci].name, s, CHAPTERS[ci].id);
        }).join('');
      }
    },
    {
      id: 'verify', type: 'verify', title: '核验证据', dur: 4.5, skill: evidenceSkill, ins: ['sk2'], back: true,
      outs: CHAPTERS.map(function (c, i) { return [c.id, i / 6, (i + 1) / 6]; }),
      hits: function (p) { return (p >= 2 / 6 ? 1 : 0) + (p >= 3 / 6 ? 1 : 0) + (p >= 4 / 6 ? 1 : 0); },
      sum: function (p) { return p < 1 ? '已核验 ' + Math.min(6, Math.floor(p * 6)) + ' / 6 章' : '3 处待核查'; },
      det: function (p) { return '正在核对第 ' + Math.min(6, Math.floor(p * 6) + 1) + ' 章的引用和口径'; },
      stop: function (p) { return '核验到第 ' + Math.min(6, Math.floor(p * 6) + 1) + ' 章，已停止'; },
      short: function (p) { var h = this.hits(p); return h ? h + ' 处待核查' : '核验中'; },
      l4: function (p) {
        var items = [
          ['第 2 章引用的产销数据为 2024 年口径', '资料过期', 'c2'],
          ['第 3 章区域产能数据缺少直接来源', '来源缺失', 'c3'],
          ['第 4 章两份资料对“渗透率”的口径不一致', '口径冲突', 'c4']
        ].slice(0, this.hits(p));
        var html = items.map(function (it) { return '<p class="l4-item" data-node="w:' + it[2] + '"><span class="ico warn" data-i="alert" data-s="14"></span><span class="st">' + it[0] + '</span><span class="sm">' + it[1] + '</span></p>'; }).join('');
        return html || '<p class="why">还没有发现需要核查的地方。</p>';
      }
    },
    {
      id: 'report', type: 'gen', title: '生成报告初稿', dur: 3.6, ins: ['tpl'], toReport: true,
      sum: function (p) { return p < 1 ? 'Markdown' : 'Markdown，6 章'; },
      det: function () { return '正在汇总 6 章，生成 Markdown 文件'; },
      stop: function () { return '没生成完，已停止'; },
      short: function () { return '报告初稿'; },
      l4: function () { return '<p>' + TITLE + '.md · 1.2 万字</p>'; }
    }
  ];
  /* 原型暂时跳过圆桌讨论，直接进入章节撰写。 */
  EVENTS = EVENTS.filter(function (event) { return event.id !== 'roundtable'; });
  /* 进度按事件和章节算：每章 10，其余事件平分 40 */
  (function () {
    var rest = EVENTS.filter(function (e) { return e.type !== 'write'; }).length;
    EVENTS.forEach(function (e) { e.w = e.type === 'write' ? e.outs.length * 10 : 40 / rest; });
  })();
  /* 提交之前的三段：识别研究需求、补充还缺的那一项、确认。不算进度，也不能打断（输入在打开这页之前就发生了） */
  var PRE_T = 0;
  EVENTS = [
    { id: 'recog', title: '识别研究需求', dur: 4.0 },
    { id: 'ask', title: '补充研究目标', dur: 4.4 },
    { id: 'confirm', title: '确认研究需求', dur: 3.2 },
    { id: 'outline', title: '确认报告大纲', dur: 5.0 }      /* 大纲生成后在对话里确认（文章大纲卡片），确认了才开始执行 */
  ].map(function (e) {
    e.pre = true; e.type = 'pre'; e.w = 0; PRE_T += e.dur;
    e.sum = e.det = e.stop = e.short = function () { return ''; }; e.l4 = function () { return '<p>' + e.title + '</p>'; };
    return e;
  }).concat(EVENTS);
  var REQS = [
    { id: 'q1', name: '研究主题', value: '中国新能源汽车行业' },
    { id: 'q2', name: '研究范围', value: '中国市场；未来三年' },
    { id: 'q3', name: '目标读者', value: '企业管理层；业务规划' },
    { id: 'q4', name: '研究目标', value: '判断发展趋势，支撑业务规划', ask: true }
  ];
  var ASK = { q: '这份报告主要想解决什么问题？', opts: ['判断发展趋势，支撑业务规划', '评估进入新市场的机会', '对标主要竞争对手', '填写其他答案'], pick: 0, at: .6 };
  var EV = {}; EVENTS.forEach(function (e) { EV[e.id] = e; });
  var WRITE_IDS = ['write12', 'write3', 'write456'];
  var SAMPLE_CHAPTERS = CHAPTERS.slice();
  var SAMPLE_WRITES = WRITE_IDS.map(function (id) { return Object.assign({}, EV[id]); });
  var reportTitle = TITLE;

  function activeChapter(progress, duration) {
    return Math.min(CHAPTERS.length, Math.max(1, Math.ceil(progress / duration * CHAPTERS.length)));
  }

  function setOutline(chapters, title, sample) {
    CHAPTERS.splice(0, CHAPTERS.length, ...chapters);
    reportTitle = title;
    var total = chapters.length;
    var first = Math.min(2, Math.max(1, total - 2));
    var second = first + 1;
    var groups = [chapters.slice(0, first), chapters.slice(first, second), chapters.slice(second)];
    var original = sample && chapters.length === SAMPLE_CHAPTERS.length && chapters.every(function (chapter, i) {
      return chapter.sourceId === SAMPLE_CHAPTERS[i].id && chapter.name === SAMPLE_CHAPTERS[i].name;
    }) && chapters[2].sections.join('　') === SECS3.join('　');

    CH_MAP = [];
    WRITE_IDS.forEach(function (id, i) {
      var group = groups[i], count = group.length;
      var label = group.map(function (chapter) { return chapter.n; }).join('、');
      function current(p) { return group[Math.min(count - 1, Math.floor(p * count))]; }
      var ev = EV[id];
      Object.assign(ev, SAMPLE_WRITES[i]);
      if (!original) {
        delete ev.obj;
        delete ev.sec;
        Object.assign(ev, {
          title: count ? '撰写第 ' + label + ' 章' : '检查章节衔接',
          outs: group.map(function (chapter, index) { return [chapter.id, index / count, (index + 1) / count]; }),
          sum: function (p) { return count ? '已写完 ' + Math.floor(p * count) + ' / ' + count + ' 章' : '检查大纲与内容顺序'; },
          det: function (p) { var chapter = current(p); return chapter ? '正在写第 ' + chapter.n + ' 章：' + chapter.name : '正在检查章节衔接'; },
          stop: function (p) { var chapter = current(p); return chapter ? '写到第 ' + chapter.n + ' 章，已停止' : '已停止'; },
          short: function (p) { var chapter = current(p); return chapter ? (p < 1 ? '第 ' + chapter.n + ' 章' : chapter.n + ' / ' + total + ' 章') : ''; },
          l4: function (p, status) {
            return group.map(function (chapter, index) {
              var state = p >= (index + 1) / count - 1e-9 ? '已写完' : p >= index / count ? (status === 'run' ? '正在写' : '写到一半') : '未开始';
              return rowItem(chapter.n + '　' + chapter.name, state, chapter.id);
            }).join('');
          }
        });
      }
      ev.outs.forEach(function (out) { CH_MAP.push([id, out[1], out[2]]); });
      ev.w = ev.outs.length * 60 / total;
    });

    EV.plan.outs = chapters.map(function (chapter, i) { return [chapter.id, i / total * .85, (i + 1) / total * .85]; });
    EV.plan.sum = function (p) {
      var questions = original ? Math.max(1, Math.ceil(p * 5)) + ' 个研究问题，' : '';
      return questions + activeChapter(p, 1) + ' 章';
    };
    EV.plan.det = function (p) { var n = activeChapter(p, .85); return '正在排第 ' + n + ' 章：' + chapters[n - 1].name; };
    EV.plan.stop = function (p) { return '排到第 ' + activeChapter(p, .85) + ' 章，已停止'; };
    EV.plan.short = function (p) { return activeChapter(p, .85) + ' 章'; };

    var comparison = chapters.find(function (chapter) { return chapter.sourceId === 'c3'; });
    EV.insight.outs = comparison ? [[comparison.id, .6, 1]] : [];
    EV.table.outs = comparison ? [[comparison.id, .3, 1]] : [];
    EV.verify.outs = chapters.map(function (chapter, i) { return [chapter.id, i / total, (i + 1) / total]; });
    EV.verify.hits = function (p) { return chapters.filter(function (chapter) { return chapter.issue && p >= chapter.n / total; }).length; };
    EV.verify.sum = function (p) { return p < 1 ? '已核验 ' + Math.floor(p * total) + ' / ' + total + ' 章' : this.hits(p) + ' 处待核查'; };
    EV.verify.det = function (p) { return '正在核对第 ' + Math.min(total, Math.floor(p * total) + 1) + ' 章的引用和口径'; };
    EV.verify.stop = function (p) { return '核验到第 ' + Math.min(total, Math.floor(p * total) + 1) + ' 章，已停止'; };
    EV.verify.l4 = function (p) {
      return chapters.filter(function (chapter) { return chapter.issue && p >= chapter.n / total; }).map(function (chapter) {
        return '<p class="l4-item" data-node="' + chapter.issue.id + '"><span class="ico warn" data-i="alert" data-s="14"></span>' +
          '<span class="st">第 ' + chapter.n + ' 章' + escapeText(chapter.issue.text) + '</span><span class="sm">' + escapeText(chapter.issue.kind) + '</span></p>';
      }).join('') || '<p class="why">还没有发现需要核查的地方。</p>';
    };

    EV.report.sum = function (p) { return p < 1 ? 'Markdown' : 'Markdown，' + total + ' 章'; };
    EV.report.det = function () { return '正在汇总 ' + total + ' 章，生成 Markdown 文件'; };
    EV.report.l4 = function () { return '<p>' + escapeText(reportTitle) + '.md' + (original ? ' · 1.2 万字' : '') + '</p>'; };
  }

  /* ===== 时间轴：一段一段的事件；停下时截断，再次发送时接上 ===== */
  var WIND = 1.2;   /* 点停止后，手上这一步最多再做这么久 */

  function build() {
    var t = 0, segs = [];
    EVENTS.forEach(function (ev) {
      segs.push({ key: 'r0-' + ev.id, ev: ev, p0: 0, p1: 1, t0: t, t1: t + ev.dur, run: 0, stopped: false });
      t += ev.dur;
    });
    return { segs: segs, runs: [{ i: 0, t0: 0, t1: t, endKind: 'done', stopFrom: null, userText: null }], end: t, tail: null, rev: 0 };
  }
  function segIndexAt(tl, T) {
    var s = tl.segs;
    for (var i = 0; i < s.length; i++) if (T < s[i].t1) return i;
    return s.length - 1;
  }
  function progAt(tl, id, T) {
    var s = tl.segs, v = 0;
    for (var i = 0; i < s.length; i++) {
      var g = s[i];
      if (g.ev.id !== id) continue;
      if (T < g.t0) break;
      v = g.t1 > g.t0 ? g.p0 + (g.p1 - g.p0) * clamp((T - g.t0) / (g.t1 - g.t0), 0, 1) : g.p1;
    }
    return v;
  }
  function timeOf(tl, id, p) {
    var s = tl.segs;
    for (var i = 0; i < s.length; i++) {
      var g = s[i];
      if (g.ev.id !== id) continue;
      if (p <= g.p1 + 1e-9) return g.t0 + (g.p1 > g.p0 ? clamp((p - g.p0) / (g.p1 - g.p0), 0, 1) : 0) * (g.t1 - g.t0);
    }
    return Infinity;
  }
  function chProgAt(tl, T) { return CH_MAP.map(function (m) { return sub(progAt(tl, m[0], T), m[1], m[2]); }); }

  function stop(tl, T, wind = WIND) {
    if (T >= tl.end - 1e-9) return false;
    var k = segIndexAt(tl, T), g = tl.segs[k];
    if (g.ev.pre) return false;
    var stopT = Math.min(g.t1, T + wind);
    if (stopT < g.t1 - 1e-6) {
      g.p1 = g.p0 + (g.p1 - g.p0) * ((stopT - g.t0) / (g.t1 - g.t0));
      g.t1 = stopT; g.stopped = true;
    } else stopT = g.t1;
    tl.segs.length = k + 1;
    tl.runs.length = g.run + 1;
    var run = tl.runs[g.run];
    run.t1 = stopT; run.stopFrom = T; run.endKind = 'stopped';
    tl.end = stopT;
    var tail = [];
    EVENTS.forEach(function (ev) { var p = progAt(tl, ev.id, stopT); if (p < 1 - 1e-6) tail.push({ ev: ev, p0: p }); });
    if (!tail.length && wind === 0) tail.push({ev:EV.report, p0:0});
    if (!tail.length) { run.endKind = 'done'; run.stopFrom = null; tl.tail = null; }
    else tl.tail = tail;
    tl.rev++;
    return true;
  }

  function resumeLabel(first) {
    var ev = first.ev;
    if (ev.type === 'write') {
      for (var i = 0; i < ev.outs.length; i++) if (first.p0 < ev.outs[i][2] - 1e-9) return '第 ' + ev.outs[i][0].slice(1) + ' 章';
    }
    return '“' + ev.title + '”';
  }
  function makeAdjust(tl, first, r, text) {
    var cp = chProgAt(tl, tl.end), label = resumeLabel(first), outs = [];
    var rows = CHAPTERS.map(function (c, i) {
      var q = cp[i], st = q >= 1 ? '沿用' : q > 0 ? '接着写' : '未开始';
      if (q < 1) outs.push([c.id, .5, 1]);
      return '<p class="plan-row' + (q > 0 && q < 1 ? ' chg' : '') + '" data-node="' + c.id + '"><span class="pn">' + c.n + '　' + escapeText(c.name) + '</span><span class="ps">' + st + '</span></p>';
    }).join('');
    return {
      id: 'adjust' + r, type: 'plan', title: '调整计划', dur: 3.2, synthetic: true, w: 0, ins: ['need', 'tpl'], outs: outs,
      sum: function (p) { return p < .5 ? '判断要不要重新定义大纲' : '沿用原大纲，从' + label + '继续'; },
      det: function (p) { return p < .5 && text ? '纳入补充要求：' + text : '更新剩余任务，从' + label + '继续'; },
      stop: function () { return '没调整完，已停止'; },
      short: function (p) { return p < 1 ? '' : '已调整'; },
      l4: function () { return (text ? '<p class="why">补充要求：' + escapeText(text) + '</p>' : '') + '<p class="why">保留已完成的工作，从' + escapeText(label) + '继续。</p>' + rows; }
    };
  }
  /* 在步骤边界消费队首要求。最后一步收到补充时重新汇总报告。 */
  function absorb(tl, T, text) {
    if (T >= tl.end - 1e-9) return false;
    var k = segIndexAt(tl, T), g = tl.segs[k];
    if (g.ev.pre) return false;
    var cutT = g.t1, tail = [], probe;
    probe = { segs: tl.segs.slice(0, k + 1), runs: tl.runs, end: cutT };      /* 只看前 k+1 段，算这一步做完时每件事做到哪 */
    EVENTS.forEach(function (ev) { var p = progAt(probe, ev.id, cutT); if (p < 1 - 1e-6) tail.push({ ev: ev, p0: p }); });
    if (!tail.length) tail.push({ev:EV.report, p0:0});
    tl.segs.length = k + 1;
    tl.runs.length = g.run + 1;
    var run = tl.runs[g.run];
    run.t1 = cutT; run.stopFrom = null; run.endKind = 'absorb';
    tl.end = cutT;
    tl.tail = tail;
    return resend(tl, text);
  }
  function resend(tl, text) {
    if (!tl.tail) return false;
    var t = tl.end, r = tl.runs.length, adj = makeAdjust(tl, tl.tail[0], r, text);
    tl.segs.push({ key: 'r' + r + '-' + adj.id, ev: adj, p0: 0, p1: 1, t0: t, t1: t + adj.dur, run: r, stopped: false });
    t += adj.dur;
    tl.tail.forEach(function (x) {
      var d = (1 - x.p0) * x.ev.dur;
      tl.segs.push({ key: 'r' + r + '-' + x.ev.id, ev: x.ev, p0: x.p0, p1: 1, t0: t, t1: t + d, run: r, stopped: false });
      t += d;
    });
    tl.runs.push({ i: r, t0: tl.end, t1: t, endKind: 'done', stopFrom: null, userText: text });
    tl.end = t; tl.tail = null; tl.rev++;
    return true;
  }

  /* ===== 某一时刻的全部状态 ===== */
  function snap(tl, T) {
    T = clamp(T, 0, tl.end);
    var atEnd = T >= tl.end - 1e-9;
    var k = atEnd ? tl.segs.length - 1 : segIndexAt(tl, T);
    var g = tl.segs[k], run = tl.runs[g.run];
    var mode = atEnd ? (tl.tail ? 'stopped' : 'done') : (run.stopFrom != null && T >= run.stopFrom ? 'stopping' : 'running');
    var p = atEnd ? g.p1 : g.p0 + (g.p1 - g.p0) * clamp((T - g.t0) / (g.t1 - g.t0), 0, 1);
    var active = !atEnd, cache = {};
    function prog(id) { if (!(id in cache)) cache[id] = progAt(tl, id, T); return cache[id]; }
    function since(id, pb) { return T - timeOf(tl, id, pb); }
    var started = [], seen = {};
    for (var i = 0; i <= k; i++) {
      var e = tl.segs[i].ev;
      if (seen[e.id]) continue;
      seen[e.id] = 1;
      started.push({ ev: e, p: prog(e.id), active: active && e === g.ev });
    }
    var chProg = CH_MAP.map(function (m) { return sub(prog(m[0]), m[1], m[2]); });
    var planP = prog('plan'), vp = prog('verify'), olP = prog('outline');
    var total = CHAPTERS.length;
    var chPlanned = CHAPTERS.map(function (c, i) { return olP >= (i + .35) / total * .6 || planP >= (i + .5) / total * .85; });
    var chWarn = CHAPTERS.map(function (c) { return !!c.issue && vp >= c.n / total; });
    var pct = 0;
    EVENTS.forEach(function (ev) { pct += ev.w * prog(ev.id); });
    pct = mode === 'done' ? 100 : Math.min(99, Math.floor(pct + 1e-6));
    var chDone = 0; chProg.forEach(function (q) { if (q >= 1) chDone++; });
    var det = !active ? '' : mode === 'stopping' ? (g.ev.type === 'write' ? '写完这一段就停' : '这一步收完尾就停') : g.ev.det(p);
    var ps = prog('search'), typesUsed = {};
    started.forEach(function (e) { typesUsed[e.ev.type] = 1; });
    var stat = {
      found: EV.search.found(ps), adopted: Math.round(sub(ps, .82, 1) * 12), data: Math.round(prog('read') * 36),
      cites: Math.round(CHAPTERS.reduce(function (count, chapter, i) { return count + (chapter.citations || 0) * chProg[i]; }, 0)),
      warns: EV.verify.hits(prog('verify')), types: Object.keys(typesUsed).length
    };
    return {
      tl: tl, T: T, end: tl.end, atEnd: atEnd, mode: mode, active: active, k: k, seg: g, run: run, ev: g.ev, p: p, det: det,
      pre: !!g.ev.pre, started: started, prog: prog, since: since, chProg: chProg, chSince: CH_MAP.map(function (m) { return since(m[0], m[2]); }), chPlanned: chPlanned, chWarn: chWarn, chDone: chDone, pct: pct,
      stat: stat, stepT: active ? T - g.t0 : 0
    };
  }

  function chDet(S, i) {
    if (S.mode === 'stopping') return '写完这一段就停';
    if (S.ev.sec) { var k = S.ev.sec(S.p); return '正在写 3.' + k + ' ' + SECS3[k - 1]; }
    return '正在写 ' + Math.round(S.chProg[i] * 100) + '%';
  }

  /* ===== 画法一：分层网络。输入 → 事件类型 → 章节 → 报告 ===== */
  var R_IN = 16, R_TYPE = 19, R_CH = 17, R_REP = 28;

  function layoutLayered(area) {
    var fx = area.w < 640 ? [.09, .39, .69, .92] : [.07, .375, .70, .94];
    var top = area.y + 30, bot = area.y + area.h - 24, colH = Math.max(120, bot - top);
    var pos = {}, cols = fx.map(function (f) { return area.x + area.w * f; });
    function put(list, prefix, ci, r) {
      list.forEach(function (it, i) { pos[prefix + it.id] = { x: cols[ci], y: top + (i + .5) * colH / list.length, r: r }; });
    }
    put(INPUTS, 'i:', 0, R_IN); put(TYPES, 't:', 1, R_TYPE); put(CHAPTERS, '', 2, R_CH);
    pos.rep = { x: cols[3], y: top + colH / 2, r: R_REP };
    var edges = [];
    function link(a, b) {
      var A = pos[a], B = pos[b], x1 = A.x + A.r, x2 = B.x - B.r, mx = (x1 + x2) / 2;
      edges.push({ key: a + '>' + b, a: a, b: b, x1: x1, y1: A.y, c1x: mx, c1y: A.y, c2x: mx, c2y: B.y, x2: x2, y2: B.y });
    }
    INPUTS.forEach(function (i) { TYPES.forEach(function (t) { link('i:' + i.id, 't:' + t.id); }); });
    TYPES.forEach(function (t) { CHAPTERS.forEach(function (c) { link('t:' + t.id, c.id); }); });
    CHAPTERS.forEach(function (c) { link(c.id, 'rep'); });
    return {
      pos: pos, cols: cols, edges: edges, top: top, bot: bot,
      pitch: { input: colH / INPUTS.length, type: colH / TYPES.length, ch: colH / CHAPTERS.length },
      chLabelW: Math.max(40, cols[3] - cols[2] - R_CH - R_REP - 22),
      actLabelW: Math.max(96, Math.min(236, cols[2] - cols[1] - R_TYPE - R_CH - 30))
    };
  }

  function layeredModel(S, hov) {
    hov = hov || {};
    var N = {}, L = {}, RANK = { used: 1, assist: 2, active: 3 }, hl = {}, hlNodes = {};
    function setEdge(a, b, lv, dir, warn) {
      var key = a + '>' + b, cur = L[key];
      if (!cur || RANK[lv] > RANK[cur.lv]) L[key] = { lv: lv, dir: dir || 1, warn: !!warn };
    }
    var workCh = {};   /* 这一刻正在被写、被排、被核对的章节 */
    S.started.forEach(function (e) {
      var ev = e.ev, p = e.p, on = e.active, warnOn = !!ev.warn && p >= ev.warnAt;
      var isHov = hov.ev === ev.id;
      if (isHov) hlNodes['t:' + ev.type] = 1;
      (ev.ins || []).forEach(function (i) {
        setEdge('i:' + i, 't:' + ev.type, on ? 'active' : 'used', 1, on && warnOn);
        if (isHov) { hl['i:' + i + '>t:' + ev.type] = 1; hlNodes['i:' + i] = 1; }
      });
      (ev.outs || []).forEach(function (o) {
        var c = o[0];
        if (p < o[1]) return;
        var cur = on && p < o[2] - 1e-9;
        if (cur) workCh[c] = 1;
        setEdge('t:' + ev.type, c, cur ? 'active' : 'used', ev.back ? -1 : 1);
        (ev.assist || []).forEach(function (t) { setEdge('t:' + t, c, cur ? 'assist' : 'used', 1); });
        if (isHov) { hl['t:' + ev.type + '>' + c] = 1; hlNodes[c] = 1; }
      });
      if (ev.toReport) CHAPTERS.forEach(function (c) {
        setEdge(c.id, 'rep', on ? 'active' : 'used', 1);
        if (isHov) { hl[c.id + '>rep'] = 1; hlNodes.rep = 1; }
      });
    });
    if (hov.node) Object.keys(L).forEach(function (key) {
      var ab = key.split('>');
      if (ab[0] === hov.node || ab[1] === hov.node) hl[key] = 1;
    });

    var cur = S.active ? S.ev : null, focus = null;
    INPUTS.forEach(function (it) {
      var feed = !!cur && (cur.ins || []).indexOf(it.id) >= 0;
      var used = S.started.some(function (e) { return (e.ev.ins || []).indexOf(it.id) >= 0; });
      N['i:' + it.id] = { vis: 1, state: feed ? 'feed' : used ? 'done' : 'ready', b: it.name, small: '', label: true, icon: it.icon };
    });
    TYPES.forEach(function (t) {
      var evs = S.started.filter(function (e) { return e.ev.type === t.id; });
      var on = !!cur && cur.type === t.id, last = evs[evs.length - 1];
      var st = on ? 'active' : !last ? 'pending' : last.p < 1 ? 'stopped' : 'done';
      var subText = '';
      for (var i = evs.length - 1; i >= 0 && !subText; i--) subText = evs[i].ev.short(evs[i].p);
      var warn = evs.some(function (e) { return e.ev.warn && e.p >= e.ev.warnAt; });
      N['t:' + t.id] = { vis: 1, state: st, warn: warn, icon: st === 'stopped' ? 'circle-stop' : t.icon, label: true,
        b: on ? cur.title : t.name, small: on ? S.det : subText, side: on ? 'r' : '' };
      if (on || (st === 'stopped' && S.mode === 'stopped' && S.ev.type === t.id)) focus = 't:' + t.id;
    });
    CHAPTERS.forEach(function (c, i) {
      var q = S.chProg[i], work = !!workCh[c.id];
      var st = work ? 'feed' : q >= 1 ? 'done' : q > 0 ? 'stopped' : S.chPlanned[i] ? 'ready' : 'pending';
      N[c.id] = { vis: 1, state: st, ring: q, warn: S.chWarn[i], num: c.n, b: c.name, label: S.chPlanned[i] || q > 0,
        small: work && cur && cur.type === 'write' ? chDet(S, i) : '', side: 'r' };
    });
    var done = S.mode === 'done';
    N.rep = { vis: 1, state: done ? 'final' : (cur && cur.toReport) ? 'feed' : S.mode === 'stopped' ? 'stopped' : S.pct > 0 ? 'ready' : 'pending', ring: S.pct / 100, icon: 'file-text', label: true,
      b: done ? '报告初稿' : '报告', small: done ? CHAPTERS.length + ' 章 · ' + S.stat.adopted + ' 个来源' : S.pct + '%' };
    if (done) focus = 'rep';
    return { nodes: N, level: L, hl: hl, hlNodes: hlNodes, focus: focus };
  }

  /* ===== 画法二：生长网络。从需求出发，做一步长一批 ===== */
  var G = (function () {
    var cx = 500, cy = 310, RX = 400, RY = 255, CRX = 215, CRY = 150, MRX = 310, MRY = 200;
    function pol(deg, rx, ry, f) { var a = deg * Math.PI / 180; f = f || 1; return { x: cx + Math.cos(a) * rx * f, y: cy + Math.sin(a) * ry * f }; }
    var pos = { 'g:C': { x: cx, y: cy, r: 30 } };
    [-90, -30, 30, 90, 150, 210].forEach(function (d, i) { var q = pol(d, CRX, CRY); q.r = 18; pos['g:c' + (i + 1)] = q; });
    var deg = { s1: -104, s6: -76, s2: -44, s5: -16, s8: 16, s9: 44, s10: 76, s11: 104, s4: 132, s12: 156, s7: 204, s3: 228 };
    Object.keys(deg).forEach(function (id) { var q = pol(deg[id], RX, RY); q.r = 12; pos['g:' + id] = q; });
    pos['g:d1'] = pol(-4, MRX, MRY); pos['g:d1'].r = 14;
    pos['g:d3'] = pol(30, MRX, MRY); pos['g:d3'].r = 14;
    pos['g:d2'] = pol(60, MRX, MRY); pos['g:d2'].r = 14;
    pos['g:x'] = { x: 120, y: 310, r: 14 };
    pos['g:f1'] = pol(-60, RX, RY); pos['g:f1'].r = 11;
    var dotDeg = [[168, 1.06], [-90, 1.06], [-30, 1.1], [0, 1.06], [30, 1.08], [60, 1.1], [90, 1.06], [118, 1.08], [144, 1.1], [216, 1.1], [244, 1.08]];
    var dots = dotDeg.map(function (d) { return pol(d[0], RX, RY, d[1]); });
    /* 外圈：资料和没采用的点按角度串成一圈网；外部系统那一侧留个口 */
    var ring = [];
    Object.keys(deg).forEach(function (id) { ring.push({ a: (deg[id] + 360 + 156) % 360, ref: 'g:' + id }); });
    dotDeg.forEach(function (d, i) { ring.push({ a: (d[0] + 360 + 156) % 360, ref: i }); });
    ring.push({ a: (-60 + 360 + 156) % 360, ref: 'g:f1' });
    ring.sort(function (p, q) { return p.a - q.a; });
    var perim = [];
    for (var ri = 0; ri + 1 < ring.length; ri++) perim.push([ring[ri].ref, ring[ri + 1].ref]);
    var sats = [150, 185, 222].map(function (d) { var a = d * Math.PI / 180; return { x: 120 + Math.cos(a) * 38, y: 310 + Math.sin(a) * 38 }; });
    return { cx: cx, cy: cy, RX: RX, RY: RY, pos: pos, dots: dots, sats: sats, perim: perim, W: 860, H: 548 };
  })();
  /* 每章引用的资料和产物 */
  var CITE = { c1: ['s1', 's6', 's2'], c2: ['s2', 's5', 's6'], c3: ['s8', 's9', 'd1'], c4: ['s10', 's11', 'd2'], c5: ['s4', 's12', 's11'], c6: ['s7', 's3', 's1'] };
  /* 检索时资料出现的先后：3 份自带的先被认出来，其余 20 份里 A 是后来采用的，U 是没采用的 */
  var SRC_BORN = {}, DOT_BORN = [];
  (function () {
    var pat = 'AUAUUAUAUAUUAUAUAUUA', a = 3, u = 0;
    for (var j = 0; j < pat.length; j++) {
      var bp = (j + 4) / 23 * .8;
      if (pat.charAt(j) === 'A') { SRC_BORN[SOURCES[a].id] = bp; a++; } else { DOT_BORN[u] = bp; u++; }
    }
  })();
  var EV_NODES = {
    understand: ['g:C'], plan: ['g:c1', 'g:c2', 'g:c3', 'g:c4', 'g:c5', 'g:c6'], search: SOURCES.map(function (s) { return 'g:' + s.id; }),
    tool: ['g:x'], read: SOURCES.map(function (s) { return 'g:' + s.id; }), calc: ['g:d1'], insight: ['g:d2'], write12: ['g:c1', 'g:c2'], table: ['g:d3'],
    write3: ['g:c3'], search2: ['g:f1'], write456: ['g:c4', 'g:c5', 'g:c6'], verify: ['g:c1', 'g:c2', 'g:c3', 'g:c4', 'g:c5', 'g:c6'], report: ['g:C']
  };

  function layoutGrowth(area) {
    var s = clamp(Math.min(area.w / G.W, area.h / G.H), .3, 1.35);
    var ox = area.x + area.w / 2, oy = area.y + area.h / 2, pos = {};
    function map(p) { return { x: ox + (p.x - G.cx) * s, y: oy + (p.y - G.cy) * s }; }
    Object.keys(G.pos).forEach(function (id) { var q = map(G.pos[id]); q.r = G.pos[id].r; pos[id] = q; });
    return { s: s, ox: ox, oy: oy, pos: pos, dots: G.dots.map(map), sats: G.sats.map(map), rx: G.RX * s, ry: G.RY * s };
  }

  function growthFocus(S) {
    var p = S.p;
    if (S.mode === 'done') return 'g:C';
    switch (S.ev.id) {
      case 'tool': return S.since('tool', .1) > 0 ? 'g:x' : 'g:C';
      case 'calc': return S.since('calc', .15) > 0 ? 'g:d1' : 'g:C';
      case 'insight': return S.since('insight', .2) > 0 ? 'g:d2' : 'g:C';
      case 'table': return S.since('table', .15) > 0 ? 'g:d3' : 'g:C';
      case 'search2': return (S.since('search2', .2) > 0 && p < .6) ? 'g:f1' : 'g:C';
      case 'write12': return p < .5 ? 'g:c1' : 'g:c2';
      case 'write3': return 'g:c3';
      case 'write456': return p < 1 / 3 ? 'g:c4' : p < 2 / 3 ? 'g:c5' : 'g:c6';
    }
    return 'g:C';
  }

  function growthModel(S, hov) {
    hov = hov || {};
    var N = {}, E = [], dots = [], rings = [], sats = [];
    var P = S.prog, act = S.active ? S.ev.id : null, T = S.T, on = S.active;
    function A(id) { return act === id; }
    function pop(age) { return age <= 0 ? 0 : easeBack(age / .45); }
    function grow(age) { return age <= 0 ? 0 : easeOut(age / .5); }
    var focus = growthFocus(S);
    var hlNodes = {};
    if (hov.ev) (EV_NODES[hov.ev] || ['g:C']).forEach(function (id) { hlNodes[id] = 1; });
    function edge(a, b, g, lv, dir, opt) {
      if (g <= 0) return;
      opt = opt || {};
      E.push({ a: a, b: b, g: g, lv: lv, dir: dir || 1, dashed: !!opt.dashed,
        hl: (hov.node && (a === hov.node || b === hov.node)) || (!!hov.ev && (hlNodes[a] || hlNodes[b])) || false });
    }
    function derived(id, done, startedFlag) {
      if (on && focus === id) return 'active';
      return done ? 'done' : startedFlag ? 'stopped' : 'ready';
    }

    /* 中心：一开始是需求，最后是报告 */
    var done = S.mode === 'done';
    var cState = done ? 'final' : (on && focus === 'g:C') ? 'active' : S.mode === 'stopped' ? 'stopped' : 'done';
    N['g:C'] = { vis: 1, state: cState, ring: S.pct / 100, icon: P('report') >= .6 ? 'file-text' : 'message', label: true,
      b: cState === 'active' ? S.ev.title : done ? '报告初稿' : '研究需求', small: cState === 'active' ? S.det : done ? CHAPTERS.length + ' 章 · ' + S.stat.adopted + ' 个来源' : '' };

    /* 章节：制定计划时长出来，撰写时填满 */
    var total = CHAPTERS.length, vk = A('verify') ? Math.min(total - 1, Math.floor(S.p * total)) : -1;
    CHAPTERS.forEach(function (c, i) {
      var id = 'g:' + c.id, age = S.since('plan', (i + .5) / total * .85), q = S.chProg[i], work = on && focus === id;
      N[id] = { vis: pop(age), state: work ? 'active' : q >= 1 ? 'done' : q > 0 ? 'stopped' : 'ready', ring: q, warn: S.chWarn[i], num: c.n, label: true,
        b: c.name, small: work ? chDet(S, i) : '' };
      var lv = 'plain', dir = 1;
      if (work) lv = 'active';
      else if (vk === i) { lv = 'active'; dir = -1; }
      else if (A('report')) { lv = 'active'; dir = -1; }
      else if (on && S.ev.synthetic && S.p >= .5 && q < 1) lv = 'active';
      else if (A('plan') && age > 0 && age < .8) lv = 'active';
      else if (q > 0) lv = 'used';
      edge('g:C', id, grow(age), lv, dir);
    });

    /* 资料：检索时出现，筛选后采用的变大，阅读时一份一份亮 */
    var pr = P('read'), rk = Math.min(11, Math.floor(pr * 12));
    SOURCES.forEach(function (s, idx) {
      var id = 'g:' + s.id, vis = 1, adopted = true;
      if (!s.material) {
        var age = S.since('search', SRC_BORN[s.id]), ad = S.since('search', .82 + idx * .012);
        adopted = ad > 0;
        vis = age <= 0 ? 0 : .3 * pop(age) + (ad <= 0 ? 0 : .7 * easeOut(ad / .35));
      }
      var reading = A('read') && rk === idx;
      var st = reading ? 'active' : (pr >= 1 || pr * 12 >= idx + 1 - 1e-9) ? 'done' : adopted ? 'ready' : 'pending';
      N[id] = { vis: vis, state: st, b: s.short, small: '', label: !!s.material || reading, icon: s.icon };
      if (s.material) edge(id, 'g:C', 1, reading ? 'active' : 'plain', 1);
      else if (reading) edge(id, 'g:C', 1, 'active', 1);
    });
    G.dots.forEach(function (d, i) {
      var a = S.since('search', DOT_BORN[i]);
      if (a <= 0) return;
      var fade = S.since('search', .82);
      dots.push({ i: i, k: pop(a), a: fade <= 0 ? .6 : .6 - .36 * easeOut(fade / .4) });
    });

    /* 引用：写到哪一章，哪些资料连过去 */
    CHAPTERS.forEach(function (c, i) {
      var list = CITE[c.sourceId ?? c.id] || [], m = CH_MAP[i], work = on && focus === 'g:' + c.id;
      list.forEach(function (sid, j) {
        var qb = (j + .5) / list.length * .8;
        edge('g:' + sid, 'g:' + c.id, grow(S.since(m[0], m[1] + qb * (m[2] - m[1]))), work ? 'active' : 'used', 1);
      });
    });

    /* 外部系统 */
    var pt = P('tool'), xa = S.since('tool', .1);
    N['g:x'] = { vis: pop(xa), state: derived('g:x', pt >= 1, pt > 0), icon: 'wrench', label: on && focus === 'g:x',
      b: A('tool') ? S.ev.title : '科技专题服务系统', small: A('tool') ? S.det : '' };
    edge('g:C', 'g:x', grow(xa), A('tool') ? 'active' : 'used', -1, { dashed: true });
    [.35, .55, .75].forEach(function (b, i) { var a = S.since('tool', b); if (a > 0) sats.push({ i: i, k: pop(a) }); });

    /* 测算结果 */
    var pc = P('calc');
    N['g:d1'] = { vis: pop(S.since('calc', .15)), state: derived('g:d1', pc >= 1, pc > 0), icon: 'terminal', label: on && focus === 'g:d1',
      b: A('calc') ? S.ev.title : '复合增长率 18.2%', small: A('calc') ? S.det : '' };
    edge('g:s5', 'g:d1', grow(S.since('calc', .25)), A('calc') ? 'active' : 'used', 1);
    edge('g:s2', 'g:d1', grow(S.since('calc', .4)), A('calc') ? 'active' : 'used', 1);

    /* 判断 */
    var pi = P('insight'), w3 = on && focus === 'g:c3';
    N['g:d2'] = { vis: pop(S.since('insight', .2)), state: derived('g:d2', pi >= 1, pi > 0), icon: 'brain', label: on && focus === 'g:d2',
      b: A('insight') ? '思考' : '区域差异需要单独成节', small: A('insight') ? S.det : '' };
    edge('g:C', 'g:d2', grow(S.since('insight', .2)), A('insight') ? 'active' : 'used', 1);
    edge('g:d2', 'g:c3', grow(S.since('insight', .6)), (A('insight') || w3) ? 'active' : 'used', 1);

    /* 对比表 */
    var pg = P('table');
    N['g:d3'] = { vis: pop(S.since('table', .15)), state: derived('g:d3', pg >= 1, pg > 0), icon: 'file-plus', label: on && focus === 'g:d3',
      b: A('table') ? S.ev.title : '三大区域产能对比表', small: A('table') ? S.det : '' };
    ['s8', 's9'].forEach(function (sid, j) { edge('g:' + sid, 'g:d3', grow(S.since('table', .25 + j * .2)), A('table') ? 'active' : 'used', 1); });
    edge('g:d3', 'g:c3', grow(S.since('table', .7)), (A('table') || w3) ? 'active' : 'used', 1);

    /* 没访问到的来源 */
    var p2 = P('search2'), fa = S.since('search2', .2), failed = p2 >= .6;
    N['g:f1'] = { vis: pop(fa), state: failed ? 'skip' : (on && focus === 'g:f1') ? 'active' : p2 > 0 ? 'stopped' : 'pending', icon: failed ? 'alert' : 'globe',
      label: A('search2') && fa > 0, b: failed ? '无法访问，已跳过' : '某地方统计局统计公报', small: '' };
    edge('g:C', 'g:f1', grow(fa), failed ? 'warn' : A('search2') ? 'active' : 'used', 1, { dashed: true });

    /* 扩散的圈：检索时向外找，核验时扫过各章 */
    var i2, ph;
    if (A('search') && S.p < .8) for (i2 = 0; i2 < 3; i2++) { ph = (T * .45 + i2 / 3) % 1; rings.push({ f: .2 + ph, a: (1 - ph) * .34, warn: false }); }
    if (A('search2') && S.p < .6) for (i2 = 0; i2 < 2; i2++) { ph = (T * .45 + i2 / 2) % 1; rings.push({ f: .2 + ph, a: (1 - ph) * .3, warn: false }); }
    if (A('verify')) { ph = (S.p * 6) % 1; rings.push({ f: .18 + ph * .5, a: (1 - ph) * .42, warn: false }); }

    /* 外圈的网：两头都出现了才连上 */
    var dotK = {}, web = [];
    dots.forEach(function (d) { dotK[d.i] = Math.min(1, d.k); });
    function refVis(r) { return typeof r === 'number' ? (dotK[r] || 0) : Math.min(1, N[r].vis / .3); }
    G.perim.forEach(function (pr2) { var a = Math.min(refVis(pr2[0]), refVis(pr2[1])); if (a > 0) web.push([pr2[0], pr2[1], a]); });

    return { nodes: N, edges: E, dots: dots, rings: rings, sats: sats, web: web, focus: focus, hlNodes: hlNodes };
  }

  return {
    makeAdjust: makeAdjust, TITLE: TITLE, SUMMARY: SUMMARY, NEED: NEED, TABLE: TABLE, AGENT: AGENT, tableAt: tableAt, lineOf: lineOf, PRE_T: PRE_T, REQS: REQS, ASK: ASK, CHAPTERS: CHAPTERS, TYPES: TYPES, TYPE: TYPE, INPUTS: INPUTS, SOURCES: SOURCES, SRC: SRC, EVENTS: EVENTS, EV: EV, G: G,
    clamp: clamp, easeOut: easeOut, sub: sub, setOutline: setOutline, activeChapter: activeChapter,
    build: build, stop: stop, resend: resend, absorb: absorb, snap: snap, progAt: progAt, timeOf: timeOf,
    layoutLayered: layoutLayered, layeredModel: layeredModel, layoutGrowth: layoutGrowth, growthModel: growthModel
  };
})();


const robotImages = Object.fromEntries(['host', 'ind', 'data', 'pol', 'risk'].map(name => [name, './images/' + name + '.webp']));
