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

  var INPUTS = [
    { id: 'need', name: '研究需求', kind: '任务描述', icon: 'message', full: '研究需求' },
    { id: 'note', name: '研究说明', kind: '本地上传', icon: 'file-text', full: '研究说明.txt' },
    { id: 'policy', name: '政策汇编', kind: '知识库', icon: 'library', full: '2025 新能源汽车产业政策汇编' },
    { id: 'case', name: '对标案例', kind: '案例广场', icon: 'folder', full: '动力电池企业对标案例' },
    { id: 'tpl', name: '报告模板', kind: '模板', icon: 'template', full: '产业研究报告模板' },
    { id: 'sk1', name: '产业研究', kind: '技能', icon: 'puzzle', full: '产业研究' },
    { id: 'sk2', name: '证据核验', kind: '技能', icon: 'puzzle', full: '证据核验' }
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
      id: 'search', type: 'search', title: '检索资料', dur: 5.0, skill: '产业研究', ins: ['need', 'note', 'policy', 'case', 'sk1'],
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
      id: 'verify', type: 'verify', title: '核验证据', dur: 4.5, skill: '证据核验', ins: ['sk2'], back: true,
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
    var preference = text?.startsWith('请在已确认的大纲内，重点补充');
    var rows = CHAPTERS.map(function (c, i) {
      var q = cp[i], st = q >= 1 ? '沿用' : q > 0 ? '接着写' : '未开始';
      if (q < 1) outs.push([c.id, .5, 1]);
      return '<p class="plan-row' + (q > 0 && q < 1 ? ' chg' : '') + '" data-node="' + c.id + '"><span class="pn">' + c.n + '　' + escapeText(c.name) + '</span><span class="ps">' + st + '</span></p>';
    }).join('');
    return {
      id: 'adjust' + r, type: 'plan', title: '调整计划', dur: 3.2, synthetic: true, w: 0, ins: ['need', 'tpl'], outs: outs,
      sum: function (p) { return p < .5 ? (preference ? '确定补充偏好涉及的章节' : '判断要不要重新定义大纲') : '沿用原大纲，从' + label + '继续'; },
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


/* ===== 画面：一张往外长的神经网络，画布可以拖动、缩放。
   中间是一点散开的光，四周是一片淡蓝的光晕和少量星尘。资料、章节、报告是网上的点：看着是随意撒开的，疏密却均匀，线都往中间汇。
   做到哪一步长到哪一步；信号沿着细线一段段传过去；长得越多，画布拉得越远。平时是暗的，只有信号经过的地方亮 ===== */
var VIZ = (function () {
  'use strict';
  var TAU = Math.PI * 2, PI = Math.PI;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function h1(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function gs(n) { return (h1(n) + h1(n + 17.3) + h1(n + 41.9) - 1.5) * 1.15; }      /* 近似正态分布 */
  function fr(v) { return v - Math.floor(v); }
  function hs(str) { var h = 2166136261, i; for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }

  /* 颜色规则（12-07 定的。颜色要少，一个颜色只有一个意思，不同的功能不用同一个颜色）：
       淡蓝 —— 已经长出来的结构：线、材料、章节、星尘。青 → 浅蓝 → 主色蓝 → 靛蓝之间的深浅只是为了不单调，不代表区别（星尘里极少量青绿也只是点缀）。
              线的深浅跟着它连的东西走：核那里是主色蓝，往资料那条臂偏青（资料的点本来就是青蓝的），往章节那条臂偏靛（章节的点本来就偏靛）
       亮蓝 —— 当前：正在传的信号、正在做的这一步、选中 / 悬停的东西
       橙   —— 有异议、有问题、要留意：只用在质疑、保留分歧、待核查、无法访问
       灰   —— 停下时整张图褪成灰蓝；页面上的说明文字、做完的东西也是灰的
     种类不靠颜色分：十类事件靠各自的动法，五个智能体靠形状和名字（颜色只表示它是哪一方） */
  var C_CY = [0, 186, 255], C_LB = [72, 140, 255], C_B = [22, 93, 255], C_IN = [56, 76, 232], C_TE = [0, 200, 196], C_OR = [255, 125, 0], WHITE = [255, 255, 255];
  var NEB = [[168, 220, 252], [156, 196, 252]], NEBG = [grey(NEB[0]), grey(NEB[1])];      /* 光晕：里面偏青，外面偏蓝，一个色系；停下时换成灰的 */
  var DCOL = [[0, 170, 250], [64, 132, 255], [22, 93, 255], [22, 93, 255], [0, 196, 190]];             /* 星尘：青蓝到主色蓝，极少量青绿 */
  var EN = 1, SAT = 1, DN = 0;
  function tone(c) { var g = (c[0] * .3 + c[1] * .5 + c[2] * .2) * .55 + 74; return [(g + (c[0] - g) * SAT) & 252, (g + (c[1] - g) * SAT) & 252, (g + (c[2] - g) * SAT) & 252]; }
  function hue(u) {
    var x, y, k;
    u = clamp(u, 0, 1);
    if (u < .3) { x = C_CY; y = C_LB; k = u / .3; } else if (u < .68) { x = C_LB; y = C_B; k = (u - .3) / .38; } else { x = C_B; y = C_IN; k = (u - .68) / .32; }
    return tone([x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k]);
  }
  function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + clamp(a, 0, 1).toFixed(3) + ')'; }

  /* 两种光点：soft 是一团柔光，bead 是白芯带色边的亮点 */
  var SPR = {};
  function spr(kind, c) {
    var k = kind + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0), s = SPR[k], g, gr, i, u;
    if (s) return s;
    s = document.createElement('canvas'); s.width = s.height = 96; s._tag = { k: kind, c: [c[0] | 0, c[1] | 0, c[2] | 0] };
    g = s.getContext('2d'); gr = g.createRadialGradient(48, 48, 0, 48, 48, 48);
    if (kind === 'ring') { gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.5, rgba(c, 0)); gr.addColorStop(.66, rgba(c, .85)); gr.addColorStop(.78, rgba(c, .3)); gr.addColorStop(1, rgba(c, 0)); }
    else if (kind === 'bead') { gr.addColorStop(0, '#fff'); gr.addColorStop(.16, 'rgba(255,255,255,.96)'); gr.addColorStop(.34, rgba(c, .92)); gr.addColorStop(.62, rgba(c, .3)); gr.addColorStop(1, rgba(c, 0)); }
    else for (i = 0; i <= 24; i++) { u = i / 24; gr.addColorStop(u, rgba(c, (Math.exp(-4 * u * u) - .0183) / .9817)); }      /* 一条平滑的钟形曲线，放多大都看不出折痕 */
    g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
    return (SPR[k] = s);
  }

  /* 大片的淡光晕用的图。颜色很淡、铺得很大，直接画的话 8 位色不够分，白底上会看出一圈圈的等高线；
     所以单独做一张大一点的图，往透明度里掺一点细噪点，把等高线打散。只有固定的几种颜色，不跟着状态一点点变 */
  function halo(c) {
    var k = 'halo' + c[0] + ',' + c[1] + ',' + c[2], s = SPR[k], n = 512, g, id, d, x, y, i, r, a, sd = 20261202, gr, u;
    if (s) return s;
    s = document.createElement('canvas'); s.width = s.height = n; s._tag = { k: 'soft', c: c };
    g = s.getContext('2d'); id = g.createImageData ? g.createImageData(n, n) : null;
    if (id && id.data) {
      d = id.data;
      for (y = 0, i = 0; y < n; y++) for (x = 0; x < n; x++, i += 4) {
        r = Math.sqrt((x + .5 - n / 2) * (x + .5 - n / 2) + (y + .5 - n / 2) * (y + .5 - n / 2)) / (n / 2);
        a = r >= 1 ? 0 : (Math.exp(-4 * r * r) - .0183) / .9817 * 255;
        sd ^= sd << 13; sd ^= sd >>> 17; sd ^= sd << 5;
        if (a > 0) a += ((sd >>> 0) / 4294967296 - .5) * 9;      /* 上下 4.5 级的噪点；画的时候还要乘上 0.1 到 0.2 的透明度，落到画面上不到 1 级 */
        d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = a < 0 ? 0 : a > 255 ? 255 : a;
      }
      g.putImageData(id, 0, 0);
    } else {      /* 拿不到像素数据时，退回普通的渐变 */
      gr = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
      for (i = 0; i <= 24; i++) { u = i / 24; gr.addColorStop(u, rgba(c, (Math.exp(-4 * u * u) - .0183) / .9817)); }
      g.fillStyle = gr; g.fillRect(0, 0, n, n);
    }
    return (SPR[k] = s);
  }
  function grey(c) { var g = ((c[0] * .3 + c[1] * .5 + c[2] * .2) * .55 + 74) & 252; return [g, g, g]; }      /* 停下时的灰蓝 */

  /* 中间四周的光晕和星尘。位置都是算出来的，每次打开都一样（单位：画布上的 1 格）。
     光晕并成一片：一层大的淡蓝打底（画的时候加），再顺着两条旋臂各叠两团，都是同一个蓝色系、互相压着，看上去是连着的一片，不是一团一团的。
     星尘沿两条旋臂撒。底是白的，所以只留少量：小、淡、慢，够看出旋臂就行 */
  function armA(r, m) { return m * PI + 2.4 * Math.log((r + .08) / .2); }
  var CLOUDS = [], DUST = [], STARS = [];
  (function () {
    var m, i, r, onArm;
    for (m = 0; m < 2; m++) { CLOUDS.push({ r: .5, a: armA(.5, m), z: .95, al: .22, c: 0 }); CLOUDS.push({ r: 1.05, a: armA(1.05, m), z: 1, al: .16, c: 1 }); }
    for (i = 0; i < 900; i++) {
      r = .12 + 1.5 * Math.pow(h1(i * 1.7 + .3), 1.25); onArm = h1(i * 2.9 + 1.1) < .94;
      DUST.push({ r: r, a: onArm ? armA(r, i % 2) + gs(i * 3.1 + 4) * .22 : TAU * h1(i * 3.7 + 2.2), z: .5 + Math.pow(h1(i * 5.3 + 3), 3), al: (.24 + .5 * h1(i * 6.1 + 4)) * clamp(1.2 - r * .55, .25, 1),
        c: h1(i * 7.9 + 5) < .03 ? 4 : clamp(Math.floor(r / 1.62 * 3 + (h1(i * 8.3) - .5) * 1.4), 0, 2), sp: .015 + .04 / (.4 + r), tw: h1(i * 9.7 + 6) < .07 ? .4 + .6 * h1(i * 10.1) : 0, ph: TAU * h1(i * 11.3) });
    }
    for (i = 0; i < 14; i++) { r = .25 + 1.3 * h1(i * 1.9 + 7); STARS.push({ r: r, a: armA(r, i % 2) + gs(i * 3.9) * .24, z: 1.5 + 1.6 * h1(i * 6.3), ph: TAU * h1(i * 7.7), tw: .3 + .5 * h1(i * 8.1), c: i === 5 ? 4 : i % 3, sp: .015 + .04 / (.4 + r) }); }
    /* 星云是长出来的：th 是这一粒在“长到多少”的时候出现（0 到 1）。大体从里往外，又不那么整齐；长满（1）就是原来的样子，不会更密 */
    for (i = 0; i < DUST.length; i++) DUST[i].th = .95 * (.55 * h1(i * 13.7 + 9) + .45 * (DUST[i].r - .12) / 1.5);
    for (i = 0; i < DUST.length; i++) DUST[i].bk = h1(i * 12.9 + 7) < .1 ? 1 : 0;      /* 十分之一是离得近、虚着的光斑：大一点、淡得多，有景深 */
    for (i = 0; i < STARS.length; i++) STARS[i].th = .9 * i / STARS.length;
  })();

  function create(cv, spec) {
    var ctx = cv.getContext('2d'), W = 1, H = 1, dpr = 1, K = 120, OX = 0, OY = 0, cam = { x: 0, y: 0, k: 120, ok: false }, user = { dx: 0, dy: 0, z: 1, rst: false }, PADR = 0, PAD0 = 0, FO = null, BOT = 160, BF = 160;      /* BOT：下面留给智能体和那句话的高度；BF 是它过渡中的值 */      /* PADR：右边被卡片盖住的宽度（PAD0 是上一帧的）；FO：下钻对准的点 */
    var N = {}, ORDER = [], LINKS = [], LK = {}, PAR = {}, LIT = {}, WAY = {}, pos = {}, BK = [], P2 = [0, 0], i, PX = 0, PY = 0, PON = 0, ANYDIM = false, DL = [], WVR = 0, WVA = 0, PAMP = 5, FAMP = 1.15, CB = 0, NL = [[], [], []];      /* PX / PY：视差挪了多少像素（z = 1 的点）；PON：鼠标在不在画面里；DL：这一帧要退后的线；WVR / WVA：星尘亮的那一带走到哪、多亮 */
    for (i = 0; i < 20; i++) BK.push([]);

    /* ----- 长成什么样：乱中有序。两条旋臂从中间绕出去：一条是资料，一条是章节，末端是报告。
       每条臂有一根细细的主线；点撒在主线两边，每撒一个都挑离别的点最远的位置，所以看着随意、疏密却均匀；
       每个点连到比它更靠里、离它最近的那个点，所以信号都顺着臂往中间汇。

       排布的规则（12-07 定的：真实任务里资料、章节、Agent 各有多少事先不知道，换一组数据也不能丑。全文见 exports/Agent可视化-布局规则.html）：
       一、位置只看“第几个”，不看“一共几个”：先来的靠里，后来的往外接着长；已经长出来的点不再挪。
       二、靠近核的地方密、越往外越疏；绕出 150° 以后间距不再变大，臂也收紧着绕，半径大致按数量的平方根长——多一倍的数量，图大约大四成，不是大一倍。
       三、同一类资料挨着长：这一类还占着臂梢，就接着往外排；别的类已经接在后面了，后到的就贴着自己那一片往外长，不插到别人中间。
       四、两条臂之间的两个空当留给过程里的东西：外部系统、测算结果在资料臂梢和章节臂根之间，圆桌讨论在章节臂梢和资料臂根之间。
           它们放在空当的里侧（离核 1.4 到 3.2 格），臂怎么长都从外面绕过去，碰不到。
       五、位置都是算出来的，不手摆：圆桌的座位按角色排在背着核的那一段弧上，说过的话、待核查的记号、每一类的名字都挑空着的地方放。
       六、朝向跟着图能用的地方走：地方宽，整张横过来（资料在左下、章节在右上、报告在最右）；窄或者接近方的，就竖着。对话卡片展开 / 收起、内容区大小变了就重新定；
           换方向时整张图绕着核转过去（两个朝向各排一遍，见下面 applyRot），不是一下跳过去。
       七、数量有上限，多的合并（见 CAP）：靠合并保住最小间距，不靠把镜头拉得更远 ----- */
    var ARM = { S: { r0: .78, r1: 3.0, t0: 118, dt: 150 }, C: { r0: .78, r1: 3.05, t0: 298, dt: 150 } }, FIRST = {}, META = {}, SPINE = { S: [], C: [] }, CLUS = {};
    var WIDE = !!spec.wide, ROT = WIDE ? -88 * PI / 180 : 0, BAKED = false;      /* 横过来：整张图绕着核转 88°，资料臂的末端朝左、章节臂的末端朝右 */
    var UA = 1.1, UB = 1.5, B2 = .25;      /* 臂绕出 150° 以后收紧：UA 到 UB 之间慢慢收，之后每转一弧度半径只长四分之一 */
    var CAP = { req: 8, section: 6, extTip: 6, ext: 4, bud: 4, table: 2, seat: 7 };      /* 画出来的个数上限；多出来的由页面合并（名字后面写“+n”） */
    var BAY = [[276, 332, 1.4, 3.25], [76, 140, 1.25, 3.0], [128, 164, 1.85, 3.35]];      /* 留出来的地方：角度从哪到哪、离核多远到多远（没转之前的方向）。第一块给外部系统，第二块给圆桌，第三块给第二场圆桌 */
    function armR(A, u) {      /* 沿臂走到 u 的地方离核多远 */
      var b1 = Math.log(A.r1 / A.r0), b2 = B2 * A.dt * PI / 180;
      if (u <= UA) return A.r0 * Math.pow(A.r1 / A.r0, u);
      return A.r0 * Math.exp(b1 * UA + (u < UB ? b1 * (u - UA) - (b1 - b2) * (u - UA) * (u - UA) / (2 * (UB - UA)) : (b1 + b2) * (UB - UA) / 2 + b2 * (u - UB)));
    }
    function armPt(A, u, off) {      /* 臂上的一点：u 是沿臂走了多远（1 是绕出 150°），off 是偏离主线多少 */
      var r = armR(A, u), th = (A.t0 + A.dt * u) * PI / 180, r2 = armR(A, u + .001), th2 = (A.t0 + A.dt * (u + .001)) * PI / 180;
      var x = Math.cos(th) * r, y = Math.sin(th) * r, tx = Math.cos(th2) * r2 - x, ty = Math.sin(th2) * r2 - y, l = Math.sqrt(tx * tx + ty * ty) || 1;
      return { x: x - ty / l * (off || 0), y: y + tx / l * (off || 0), tx: tx / l, ty: ty / l };
    }
    function dsdu(A, u) { var p = armPt(A, u, 0), q = armPt(A, u + .001, 0); return Math.sqrt((q.x - p.x) * (q.x - p.x) + (q.y - p.y) * (q.y - p.y)) / .001; }      /* u 每走 1，沿臂走了多长 */
    function add(id, x, y, kind, arm, u, q) { var n = { id: id, x: x, y: y, kind: kind, arm: arm || '', u: u || 0, tx: q ? q.tx : 0, ty: q ? q.ty : 0, z: h1(ORDER.length * 3.3 + 1.7) * 2 - 1, ph: TAU * h1(ORDER.length * 5.1 + .4), sx: 0, sy: 0, px: 4, ox: 0, oy: 0, fx: 0, fy: 0, dm: 0 }; N[id] = n; ORDER.push(n); return n; }
    function gap(x, y, uS) {      /* 离已有的点最近有多远。uS：正在往资料臂上排的时候，主线上还没长到的接点不算（这样先来的点排在哪，不受后面还会来多少的影响） */
      var m = 1e9, j, d, n; for (j = 0; j < ORDER.length; j++) { n = ORDER[j]; if (uS != null && n.kind === 'relay' && n.arm === 'S' && n.u > uS + .05) continue; d = (n.x - x) * (n.x - x) + (n.y - y) * (n.y - y); if (d < m) m = d; } return m; }
    function inner(n, kinds) {       /* 同一条臂上比它更靠里、离它最近的那个点 */
      var best = null, bd = 1e9, i, q, d;
      for (i = 0; i < ORDER.length; i++) { q = ORDER[i]; if (q === n || q.arm !== n.arm || kinds.indexOf(q.kind) < 0 || q.u > n.u - .012) continue; d = (q.x - n.x) * (q.x - n.x) + (q.y - n.y) * (q.y - n.y); if (d < bd) { bd = d; best = q; } }
      return best ? best.id : 'core';
    }
    function link(a, b, cls, o) {
      var A = N[a], B = N[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.sqrt(dx * dx + dy * dy) || 1, k = o && o.k != null ? o.k : (hs(a + '~' + b) - .5) * .26, cx = (A.x + B.x) / 2 - dy * k, cy = (A.y + B.y) / 2 + dx * k, L;
      L = { a: a, b: b, A: A, B: B, cls: cls, dashed: !!(o && o.dashed), lat: !!(o && o.lat), flag: !!(o && o.flag), x0: A.x, y0: A.y, x3: B.x, y3: B.y, x1: A.x + (cx - A.x) * 2 / 3, y1: A.y + (cy - A.y) * 2 / 3, x2: B.x + (cx - B.x) * 2 / 3, y2: B.y + (cy - B.y) * 2 / 3, len: d * 1.03, g: 0 };
      if (o && o.spine) { L.x1 = A.x + (A.tx || dx / d) * d / 3; L.y1 = A.y + (A.ty || dy / d) * d / 3; L.x2 = B.x - B.tx * d / 3; L.y2 = B.y - B.ty * d / 3; }      /* 主线顺着旋臂弯 */
      if (o && o.hook) {      /* 主干的第一段（核 → 第一个接点）：旋臂往里是越绕越回头的，所以从核出发时朝着“回头”50° 的方向，到接点时正好顺上旋臂——整条主干从核里一路弯出来，没有硬拐角 */
        k = Math.atan2(dy, dx) - 50 * PI / 180; L.x1 = A.x + Math.cos(k) * d * .45; L.y1 = A.y + Math.sin(k) * d * .45; L.x2 = B.x - B.tx * d * .4; L.y2 = B.y - B.ty * d * .4; L.len = d * 1.12;
      }
      LINKS.push(L); LK[a + '>' + b] = { L: L, rev: false }; LK[b + '>' + a] = { L: L, rev: true };
      if (!L.lat && !PAR[b]) PAR[b] = a;
      return L;
    }
    function pol(deg, r) { return { x: Math.cos(deg * PI / 180) * r, y: Math.sin(deg * PI / 180) * r }; }
    function inBay(x, y) {      /* 这个位置是不是落在空当里（没转之前的方向） */
      var r = Math.sqrt(x * x + y * y), a = Math.atan2(y, x) * 180 / PI, i; if (a < 0) a += 360;
      for (i = 0; i < BAY.length; i++) if (a >= BAY[i][0] && a <= BAY[i][1] && r >= BAY[i][2] && r <= BAY[i][3]) return true;
      return false;
    }
    function spine(arm, uMax) {      /* 主线上的接点：位置只跟“第几个”有关；臂长到哪，接点就接到哪 */
      var A = ARM[arm], L = SPINE[arm], pre = arm === 'S' ? 'a' : 'b', m0 = arm === 'S' ? 6 : 5, j = L.length, u, q;
      for (;;) {
        u = j <= m0 ? j / m0 * .97 : N[L[j - 1]].u + Math.min(.97 / m0, 1.35 / dsdu(A, N[L[j - 1]].u));
        if (j >= 2 && u > uMax) break;
        q = armPt(A, u, 0); add(pre + j, q.x, q.y, 'relay', arm, u, q); link(j ? pre + (j - 1) : 'core', pre + j, 1, { spine: j > 0, hook: !j }); L.push(pre + j); j++;
      }
    }
    (function () {
      var SRC = spec.sources, nS = SRC.length, CH = spec.chapters, nc = CH.length, i, j, k, q, n, u, d, cx, cy, cnt, a, b, m;
      var US = [], UC = [], onArm = [], seen = {}, owner = null, slot = 0, segs = {}, uRep, OUTC, KE, BOX = [], T0 = null;
      function Wof(u) { return u <= 1 ? .2 + .36 * u : Math.min(.95, .56 * armR(ARM.S, u) / ARM.S.r1); }      /* 资料臂在这里有多宽（主线一边） */
      function slotU(k) {      /* 第 k 份沿臂排到哪：前 24 份越往外间距越大；再往后间距固定（.46 格），臂变宽，所以越长越慢 */
        while (US.length <= k) { j = US.length; US.push(j < 24 ? .07 + .86 * (j + .5) / 23 : US[j - 1] + Math.min(.86 / 23, .2116 / (2 * Wof(US[j - 1]) * dsdu(ARM.S, US[j - 1])))); }
        return US[k];
      }
      function dLoc(r) { return Math.min(.5, Math.sqrt(.0188 * r + .0374 * r * r)); }      /* 离核 r 的地方，资料之间大致隔多远 */
      function inS(x, y) {      /* 是不是在资料这一侧（离资料臂的主线比离章节臂的近） */
        var r = Math.sqrt(x * x + y * y), a = Math.atan2(y, x) * 180 / PI - (ARM.S.t0 + ARM.S.dt * Math.log(r / ARM.S.r0) / Math.log(ARM.S.r1 / ARM.S.r0));
        a = ((a % 360) + 540) % 360 - 180; return a > -75 && a < 75;
      }
      /* 先数：哪些资料沿臂排（这一类第一次出现，或者臂梢还是这一类的），章节和报告排到哪——主线要接多长由它们定 */
      SRC.forEach(function (tp, i) { if (tp.given) { onArm[i] = true; return; } onArm[i] = !seen[tp.group] || owner === tp.group; if (onArm[i]) { seen[tp.group] = 1; owner = tp.group; } });
      for (i = 0, k = 0; i < nS; i++) if (onArm[i]) k++;
      /* 章节：前 6 章每章多转 21°（间距跟着半径变大）；第 7 章起沿臂固定间距，小节多的隔得开一点 */
      for (i = 0; i < nc; i++) UC.push(i <= 5 ? .2 + .7 * i / 5 : UC[i - 1] + Math.min(.14, (.5 + .06 * (Math.min(CH[i - 1].sections, CAP.section) + Math.min(CH[i].sections, CAP.section))) / dsdu(ARM.C, UC[i - 1])));
      uRep = nc ? Math.round((UC[nc - 1] + Math.min(.18, 1.5 / dsdu(ARM.C, UC[nc - 1]))) * 1e6) / 1e6 : .4;
      OUTC = (function () { var p = armPt(ARM.C, .5, .1), q = armPt(ARM.C, .5, 0); return p.x * p.x + p.y * p.y > q.x * q.x + q.y * q.y ? 1 : -1; })();      /* 偏向哪边是臂的外侧 */

      add('core', 0, 0, 'core');
      spine('S', (k ? slotU(k - 1) : 0) + .05); spine('C', uRep - .05);              /* 两根主线 */
      m = Math.min(spec.reqs == null ? 4 : spec.reqs, CAP.req);      /* 研究需求：贴着中间，放在两条臂的根之间空着的方向上 */
      for (k = 0; k < m; k++) { q = pol([200, 245, 350, 28, 171, 271, 9, 222][k], [.64, .64, .64, .64, .56, .72, .52, .72][k]); add('q' + (k + 1), q.x, q.y, 'req'); link('core', 'q' + (k + 1), 2); }
      add('in', -.04, 1.08, 'in'); link('core', 'in', 2);      /* 用户输入的研究需求 */
      SRC.forEach(function (tp, i) {          /* 资料：按找到的先后 */
        var best = null, bd = -1, G = segs[tp.group], u, W, j, off, q, d, n, c0x = 0, c0y = 0, m;
        if (!onArm[i]) {      /* 这一类已经不在臂梢了：贴着自己那一片往外长——在同类的点四周找空位，挑离这一片中心最近的 */
          G.forEach(function (p) { c0x += p.x; c0y += p.y; }); c0x /= G.length; c0y /= G.length; bd = 1e9;
          G.forEach(function (p, pi) {
            var d0 = dLoc(Math.sqrt(p.x * p.x + p.y * p.y)) * 1.12, j, a, x, y, need, sc;
            for (j = 0; j < 10; j++) {
              a = TAU * (j + h1(i * 5.3 + pi * 1.7)) / 10; x = p.x + Math.cos(a) * d0; y = p.y + Math.sin(a) * d0;
              if (x * x + y * y < .74 || !inS(x, y) || inBay(x, y)) continue;
              need = Math.max(.21, dLoc(Math.sqrt(x * x + y * y)) * .9); if (gap(x, y, slot ? US[slot - 1] : 0) < need * need) continue;
              sc = (x - c0x) * (x - c0x) + (y - c0y) * (y - c0y) - .02 * h1(i * 3.3 + j);
              if (sc < bd) { bd = sc; best = { x: x, y: y, u: p.u + .013 }; }
            }
          });
          if (best) { n = add(tp.id, best.x, best.y, 'tip', 'S', best.u); n.off = true; }
          else { bd = -1; owner = tp.group; }      /* 四周都满了：回到臂梢另起一段 */
        }
        if (!n) {
          u = slotU(slot++); W = Wof(u); m = u <= 1 ? 14 : Math.min(26, 14 + Math.round((W - .56) * 30));
          spine('S', u + .05);      /* 臂又往外长了：主线跟着接上 */
          for (j = 0; j < m; j++) { off = (j % 2 ? -1 : 1) * (.1 + (W - .1) * h1(i * 9.1 + j * 2.7 + 1)); q = armPt(ARM.S, u, off); if (u > 1 && inBay(q.x, q.y)) continue; d = gap(q.x, q.y, u); if (d > bd) { bd = d; best = q; } }
          if (!best) best = armPt(ARM.S, u, Wof(u) * .6);
          n = add(tp.id, best.x, best.y, 'tip', 'S', u);
        }
        n.grp = tp.group; link(inner(n, ['relay', 'tip']), tp.id, 2, { dashed: !!tp.late });
        if (!tp.given) (segs[tp.group] || (segs[tp.group] = [])).push(n);
      });
      SPINE.S.forEach(function (rid, j) { if (j < 2) return; m = nS; SRC.forEach(function (tp, i) { if (!tp.late && !N[tp.id].off && N[tp.id].u >= N[rid].u - .1 && i < m) m = i; }); FIRST[rid] = m; });
      CH.forEach(function (c, i) {          /* 章节：挂在另一条臂的两边，一左一右；快绕到圆桌那个空当的时候（第 7 章起）只挂在外侧，里侧留给圆桌 */
        var u = UC[i], q = armPt(ARM.C, u, (u <= .93 ? (i % 2 ? -1 : 1) : OUTC) * Math.min(.42, .3 + .1 * u)), n = add(c.id, q.x, q.y, 'ch', 'C', u), par = N[inner(n, ['relay'])], a = Math.atan2(n.y - par.y, n.x - par.x), m = Math.min(c.sections, CAP.section), st = m <= 3 ? .78 : 2.2 / (m - 1), k, b;
        link(par.id, c.id, 1);
        for (k = 0; k < m; k++) { b = a + (k - (m - 1) / 2) * st; add(c.id + '.' + k, n.x + Math.cos(b) * .34, n.y + Math.sin(b) * .34, 'dot'); link(c.id, c.id + '.' + k, 2); }      /* 小节：贴着自己那一章往外长 */
      });
      q = armPt(ARM.C, uRep, 0); add('rep', q.x, q.y, 'rep', 'C', uRep, q); link(SPINE.C[SPINE.C.length - 1], 'rep', 1, { spine: true });      /* 臂的末端：报告。章节多了臂往外延，报告跟着在最外头 */
      (spec.exts || []).slice(0, CAP.ext).forEach(function (x, k) {      /* 外部系统：在资料臂梢和章节臂根之间的空当里，各伸出去一支 */
        var p = pol([308, 289, 326, 300][k], [2.5, 2.2, 2.72, 1.82][k]), n = add(x.id, p.x, p.y, 'ext'), a0 = Math.atan2(p.y, p.x), m = Math.min(x.tips || 0, CAP.extTip), st = m <= 3 ? .7 : 2.1 / (m - 1), j, r = k === 3 ? .26 : .34;
        link('core', x.id, 2, { dashed: true });
        for (j = 0; j < m; j++) { add(x.id + '.' + j, n.x + Math.cos(a0 + (j - (m - 1) / 2) * st) * r, n.y + Math.sin(a0 + (j - (m - 1) / 2) * st) * r, 'dot'); link(x.id, x.id + '.' + j, 2); }
      });
      (spec.buds || []).slice(0, CAP.bud).forEach(function (x, k) {      /* 测算出来的结果：贴着核，在右下的空当里 */
        var p = k ? pol([0, 40, 78, 57][k], [0, .88, 1.0, 1.1][k]) : { x: .33, y: .62 };
        add(x.id, p.x, p.y, 'bud'); link('core', x.id, 2);
      });
      SRC.forEach(function (tp, i) {          /* 旁边再搭几根，织成网：每四份资料里有一份，和比它先到的、离它最近的那一份搭一根（只看先到的：后面再来多少，这根线都不用改） */
        if (i % 4 !== 1 || tp.late) return;
        a = N[tp.id]; q = null; d = .62;
        SRC.forEach(function (o2, i2) { var b = N[o2.id], e; if (i2 >= i || o2.late || LK[a.id + '>' + b.id]) return; e = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)); if (e < d) { d = e; q = b; } });
        if (q) link(a.id, q.id, 3, { lat: true });
      });
      (spec.details || []).forEach(function (D) {      /* 更细一级的节点：绕着父节点一圈，下钻时才长出来 */
        var P0 = N[D.parent], m2 = D.items.length, a0 = TAU * hs(D.parent), r2 = D.r || .42, k2, a2;
        if (!P0) return;
        for (k2 = 0; k2 < m2; k2++) {
          a2 = a0 + k2 / m2 * TAU + (h1(k2 * 7.7 + P0.x * 13) - .5) * .3;
          add(D.items[k2], P0.x + Math.cos(a2) * r2, P0.y + Math.sin(a2) * r2, 'det');
          link(D.parent, D.items[k2], 3, { lat: true });
        }
      });

      /* —— 到这里为止都是按“竖着”的方向算的。画面宽就整张转过去；后面要看左右上下的（名字、记号、圆桌的座位）在转好以后的方向里算 —— */
      if (ROT) (function () {
        var c = Math.cos(ROT), s = Math.sin(ROT), x, i, n, L;
        function tr(o, kx, ky) { x = o[kx] * c - o[ky] * s; o[ky] = o[kx] * s + o[ky] * c; o[kx] = x; }
        for (i = 0; i < ORDER.length; i++) { n = ORDER[i]; tr(n, 'x', 'y'); tr(n, 'tx', 'ty'); }
        for (i = 0; i < LINKS.length; i++) { L = LINKS[i]; tr(L, 'x0', 'y0'); tr(L, 'x1', 'y1'); tr(L, 'x2', 'y2'); tr(L, 'x3', 'y3'); }
      })();
      BAKED = true;
      function turn(p) { var c = Math.cos(ROT), s = Math.sin(ROT); return { x: p.x * c - p.y * s, y: p.x * s + p.y * c }; }
      KE = (function () {      /* 估一下看全图时的缩放（和镜头用的是同一个算法）：名字有多宽、会不会压到别的，要按这个算 */
        var x0 = -1, x1 = 1, y0 = -1, y1 = .95, V = spec.view || { w: 1010, h: 820 };
        ORDER.forEach(function (n) { if (n.kind === 'det') return; if (n.x < x0) x0 = n.x; if (n.x > x1) x1 = n.x; if (n.y < y0) y0 = n.y; if (n.y > y1) y1 = n.y; });
        return clamp(Math.min((V.w - 96) / (x1 - x0 + .7), (V.h - 252) / (y1 - y0 + .6)), 36, 230);
      })();
      var RAD = { core: .5, ch: .17, tip: .1, dot: .05, relay: .04, rep: .22, ext: .17, hub: .17, seat: .17, say: .1, flag: .1, req: .1, bud: .1, 'in': .1 };
      function clr(x, y, skip) {      /* 这个位置离别的点、别的线还有多远（减去它们自己的大小） */
        var m = 1e9, i, j, n, L, d, t, v, bx, by;
        for (i = 0; i < ORDER.length; i++) { n = ORDER[i]; if (RAD[n.kind] == null || n === skip) continue; d = Math.sqrt((n.x - x) * (n.x - x) + (n.y - y) * (n.y - y)) - RAD[n.kind]; if (d < m) m = d; }
        for (i = 0; i < LINKS.length; i++) {
          L = LINKS[i];
          if (Math.min(L.x0, L.x3) - x > 1 || x - Math.max(L.x0, L.x3) > 1 || Math.min(L.y0, L.y3) - y > 1 || y - Math.max(L.y0, L.y3) > 1) continue;
          for (j = 0; j <= 8; j++) { t = j / 8; v = 1 - t; bx = v * v * v * L.x0 + 3 * v * v * t * L.x1 + 3 * v * t * t * L.x2 + t * t * t * L.x3; by = v * v * v * L.y0 + 3 * v * v * t * L.y1 + 3 * v * t * t * L.y2 + t * t * t * L.y3; d = Math.sqrt((bx - x) * (bx - x) + (by - y) * (by - y)) - .03; if (d < m) m = d; }
        }
        return m;
      }
      function hits(x0, y0, x1, y1, skip) {      /* 这个框里压着几个点、几个别的名字 */
        var c = 0, i, n, B;
        for (i = 0; i < ORDER.length; i++) { n = ORDER[i]; if (n === skip || RAD[n.kind] == null || n.kind === 'relay' || n.kind === 'core') continue; if (n.x > x0 && n.x < x1 && n.y > y0 && n.y < y1) c++; }
        for (i = 0; i < BOX.length; i++) { B = BOX[i]; if (x0 < B[2] && x1 > B[0] && y0 < B[3] && y1 > B[1]) c += 12; }      /* 压着别的名字，比压着一个点严重得多 */
        return c;
      }
      (function () {      /* 研究需求的名字：平时写在点的下面；两项左右挨着（横着的时候，核上方的那两项）就一个写左边、一个写右边，不然两行名字会叠在一起 */
        var m2 = Math.min(spec.reqs == null ? 4 : spec.reqs, CAP.req), i2, j2, a2, b2;
        for (i2 = 1; i2 <= m2; i2++) for (j2 = i2 + 1; j2 <= m2; j2++) { a2 = N['q' + i2]; b2 = N['q' + j2]; if (Math.abs(a2.x - b2.x) < .5 && Math.abs(a2.y - b2.y) < .25) { META[(a2.x < b2.x ? a2 : b2).id] = { side: 'l' }; META[(a2.x < b2.x ? b2 : a2).id] = { side: 'r' }; } }
      })();
      (spec.exts || []).slice(0, CAP.ext).forEach(function (x, k, all) {      /* 外部系统的名字：只有一个就写在下面；有几个的时候，下面压着别的就写到左边或右边 */
        var n = N[x.id], w = (((x.name || '').length || 8) * 11 + 8) / KE, c = [[n.x - w / 2, n.y + 14 / KE, n.x + w / 2, n.y + 32 / KE, ''], [n.x + 16 / KE, n.y - 9 / KE, n.x + 16 / KE + w, n.y + 9 / KE, 'r'], [n.x - 16 / KE - w, n.y - 9 / KE, n.x - 16 / KE, n.y + 9 / KE, 'l']], best = 0, bs = 1e9, j, sc;
        for (j = 0; j < (all.length > 1 ? 3 : 1); j++) { sc = hits(c[j][0], c[j][1], c[j][2], c[j][3], n) * 10 + j; if (sc < bs) { bs = sc; best = j; } }
        if (c[best][4]) META[x.id] = { side: c[best][4] };
        BOX.push(c[best].slice(0, 4));
      });
      spec.groups.forEach(function (g) {                /* 每一类资料的名字：放在这一片的外侧；那里压着别的名字或者别的点，就换个空的地方 */
        var w = ((g.name || '').length * 11 + 10) / KE / 2, h = 20 / KE, best = null, bs = 1e9, x, y, e, i, j, sc, ca, sa;
        cx = 0; cy = 0; cnt = 0; SRC.forEach(function (tp) { if (tp.group !== g.id || tp.late || tp.given) return; cx += N[tp.id].x; cy += N[tp.id].y; cnt++; });
        if (!cnt) { SRC.forEach(function (tp) { if (tp.group !== g.id) return; cx += N[tp.id].x; cy += N[tp.id].y; cnt++; }); }
        if (!cnt) return;
        cx /= cnt; cy /= cnt; d = Math.sqrt(cx * cx + cy * cy) || 1;
        for (i = 0; i < 7 && bs > 0; i++) for (j = 0; j < 9 && bs > 0; j++) {      /* 先试正外侧半格远的地方；不行就偏一点、远一点 */
          a = [0, 14, -14, 28, -28, 45, -45, 65, -65][j] * PI / 180; e = [.5, .64, .78, .4, .92, 1.08, 1.25][i]; ca = Math.cos(a); sa = Math.sin(a);
          x = cx + (cx / d * ca - cy / d * sa) * e; y = cy + (cx / d * sa + cy / d * ca) * e;
          if (WIDE && y > cy) y -= 14 / KE * (y - cy) / e;      /* 横着的时候这一片在下面，名字又是写在锚点下方的：往回收一点，不然离自己那一片太远 */
          sc = hits(x - w, y + 2 / KE, x + w, y + 2 / KE + h, null) * 10 + i + j * .5;
          if (sc < bs) { bs = sc; best = [x, y]; }
        }
        add('D:' + g.id, best[0], best[1], 'cap'); BOX.push([best[0] - w, best[1] + 2 / KE, best[0] + w, best[1] + 2 / KE + h]);
      });
      (spec.flags || []).forEach(function (f) {      /* 待核查的记号：挂在那一章旁边，朝着最空的方向（不压线、不压点、不挡这一章的序号），留出写字的地方 */
        var P0 = N[f.parent], best = null, bs = -1e9, j, r, a, x, y, sc, lw = 66 / KE, lh = 17 / KE, n;
        if (!P0) return;
        for (j = 0; j < 72; j++) {
          r = [.3, .34, .38][j % 3]; a = Math.floor(j / 3) * 15 * PI / 180; x = P0.x + Math.cos(a) * r; y = P0.y + Math.sin(a) * r;
          sc = Math.min(clr(x, y, P0), .24) - (j % 3) * .012;
          if (Math.abs(x - P0.x) < .12 && y < P0.y) sc -= .1;      /* 正上方是这一章的序号 */
          ORDER.forEach(function (q) { if (q.kind === 'flag' && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < .0784) sc -= .2; });      /* 同一章有两处待核查：两个记号隔开 */
          sc -= .05 * (x < P0.x ? hits(x - 6 / KE - lw, y - lh, x - 6 / KE, y + lh, P0) : hits(x + 6 / KE, y - lh, x + 6 / KE + lw, y + lh, P0));
          if (sc > bs) { bs = sc; best = [x, y]; }
        }
        n = add(f.id, best[0], best[1], 'flag'); n.z = .6; META[f.id] = { side: best[0] < P0.x ? 'l' : 'r' };
        link(f.parent, f.id, 3, { lat: true, flag: true, k: 0 });
      });
      (spec.tables || (spec.table ? [spec.table] : [])).slice(0, CAP.table).forEach(function (T, ti) {
        /* 圆桌讨论（多 Agent）：主持在中间，几个 Agent 围着坐，是从核上伸出去的一小簇，放在章节臂梢和资料臂根之间的空当里。不画圆环，只有点和细线。
           座位排在背着核的那一段弧上（朝核的那一边留给连过来的线）：质疑的在弧的一头，立论的在另一头，佐证、补充的在中间，
           立论和质疑离主持近一点；人多了弧拉大，相邻两个不挤。谁说过的话挂在谁的外侧，下钻才长出来，挑不压别人、也不压名字的方向 */
        var p = turn(ti ? pol(146, 2.6) : { x: -.5, y: 1.8 }), par = ti ? N[T0] : N.core, h = add(T.id, p.x, p.y, 'hub'), seats = T.seats.slice(0, CAP.seat), m = seats.length, tau = Math.atan2(par.y - p.y, par.x - p.x), a0 = tau + 68.5 * PI / 180, span = 201 * PI / 180, RANK = { doubt: 0, back: 2, claim: 3 }, ord, R0, low = p.y, x0 = p.x, x1 = p.x, xs0 = p.x, xs1 = p.x, y0 = p.y, y1 = p.y, SB = [];
        h.role = 'rule'; h.z = .7; link(par.id, T.id, 2, { k: -.02 }); if (!ti) T0 = T.id;      /* 第二场讨论从第一场伸出去（从核上另拉一根会横穿资料臂的根） */
        ord = seats.map(function (s, i) { return { s: s, i: i, k: (s.role === 'back' && s.alt ? 1 : RANK[s.role] == null ? 2 : RANK[s.role]) * 100 + i }; }).sort(function (a, b) { return a.k - b.k; });
        R0 = m > 1 ? Math.max(1, .42 / (2 * Math.sin(span / (m - 1) / 2)) / .6) : 1;
        ord.forEach(function (e, j) { e.a = a0 + span * (m > 1 ? j / (m - 1) : .5); e.r = (e.s.role === 'claim' ? .54 : e.s.role === 'doubt' ? .47 : .6) * R0; });
        ord.sort(function (a, b) { return a.i - b.i; });
        ord.forEach(function (e) { var n2 = add(e.s.id, p.x + Math.cos(e.a) * e.r, p.y + Math.sin(e.a) * e.r, 'seat'); n2.role = e.s.role; n2.alt = !!e.s.alt; n2.z = .7; e.n = n2; link(T.id, e.s.id, 2); if (n2.y > low) low = n2.y; xs0 = Math.min(xs0, n2.x); xs1 = Math.max(xs1, n2.x); });
        SB.push([p.x - .62, low + .2, p.x + .62, low + .5]);      /* 这一簇的名字要占的地方 */
        ord.forEach(function (e) {
          var ys = (e.s.says || []), k = ys.length, pitch = k > 3 ? Math.min(42, 110 / (k - 1)) : 42, best = null, bs = 1e9, t, j, c, sc, pts, x, y, bx, i2, q2, sd;
          if (!k) return;
          for (t = 0; t < 9 && bs > 0; t++) {
            c = e.a + [0, 16, -16, 30, -30, 44, -44, 58, -58][t] * PI / 180; sc = t * .1; pts = [];
            for (j = 0; j < k; j++) {
              a = c + (Math.cos(c) < 0 ? -1 : 1) * (j - (k - 1) / 2) * pitch * PI / 180; d = .44 + (k > 1 && j % 2 ? .03 : 0);      /* 第一句在上面 */ x = e.n.x + Math.cos(a) * d; y = e.n.y + Math.sin(a) * d; sd = x < p.x ? -1 : 1;
              bx = sd < 0 ? [x - .62, y - .1, x - .04, y + .1] : [x + .04, y - .1, x + .62, y + .1];
              ORDER.forEach(function (q) { var dd; if (q === e.n || RAD[q.kind] == null || q.kind === 'core') return; dd = Math.sqrt((q.x - x) * (q.x - x) + (q.y - y) * (q.y - y)); if (dd < (q.kind === 'say' ? .27 : q.kind === 'seat' || q.kind === 'hub' ? .36 : .2)) sc += 3; if (q.x > bx[0] && q.x < bx[2] && q.y > bx[1] && q.y < bx[3]) sc += 2; });
              for (i2 = 0; i2 < SB.length; i2++) { q2 = SB[i2]; if (bx[0] < q2[2] && bx[2] > q2[0] && bx[1] < q2[3] && bx[3] > q2[1]) sc += 3; }
              pts.push([x, y, sd, bx]);
            }
            if (sc < bs) { bs = sc; best = pts; }
          }
          best.forEach(function (v, j) { var y = ys[j], n3 = add(y.id, v[0], v[1], 'say'); n3.role = y.role; n3.alt = !!e.s.alt; n3.z = .5; link(e.s.id, y.id, 3, { lat: true }); META[y.id] = { side: v[2] < 0 ? 'l' : 'r' }; SB.push(v[3]); x0 = Math.min(x0, v[0]); x1 = Math.max(x1, v[0]); y0 = Math.min(y0, v[1]); y1 = Math.max(y1, v[1]); });
        });
        ord.forEach(function (e) { x0 = Math.min(x0, e.n.x); x1 = Math.max(x1, e.n.x); y0 = Math.min(y0, e.n.y); y1 = Math.max(y1, e.n.y); });
        add('D:' + T.id, p.x, low + .26, 'cap');       /* 这一簇的名字：在最下面那个座位的下方 */
        /* 下钻时镜头怎么对：这一簇有多宽（连说过的话 / 只算座位）、中心比主持低多少、上沿比主持高多少、核在主持上方多远（不在上方就不用管） */
        CLUS[T.id] = { w: x1 - x0, w0: xs1 - xs0, dy: (y0 + y1) / 2 - p.y, up: p.y - y0, hide: p.y > .6 && Math.abs(p.x) < 1.2 ? p.y : 99 };
      });
    })();
    /* 两个朝向：竖着、横着各排一遍，点和线一一对应。换方向时不是换一张图，是整张图绕着核转过去（RU：现在转到哪了，0 竖 1 横；RUT：要转到哪）。
       pt / pw：每个点竖着、横着时的位置；ct / cw：每条线的四个控制点。位置只差一个转动的点（绝大多数），中间就是纯转；
       两个朝向里位置不一样的那几样（各类资料的名字、待核查的记号、圆桌的座位和发言——它们是转好以后各自找的空位），转的同时顺带挪过去 */
    var ALT = spec.noAlt ? null : create({ getContext: function () { return null; } }, (function () { var s2 = {}, k2; for (k2 in spec) s2[k2] = spec[k2]; s2.wide = !WIDE; s2.noAlt = true; return s2; })()).layout();
    var METAS = WIDE ? [ALT ? ALT.META : META, META] : [META, ALT ? ALT.META : META], CLUSS = WIDE ? [ALT ? ALT.CLUS : CLUS, CLUS] : [CLUS, ALT ? ALT.CLUS : CLUS];
    var RU = WIDE ? 1 : 0, RUT = RU, RU0 = RU, RUA = 1, ROTF = false, R88 = 88 * PI / 180;
    (function () {
      var i, n, L, a, cur, alt, c = Math.cos(WIDE ? R88 : -R88), s = Math.sin(WIDE ? R88 : -R88);
      for (i = 0; i < ORDER.length; i++) {
        n = ORDER[i]; a = ALT && ALT.N[n.id]; cur = [n.x, n.y]; alt = a ? [a.x, a.y] : [n.x * c - n.y * s, n.x * s + n.y * c];
        n.pt = WIDE ? alt : cur; n.pw = WIDE ? cur : alt;
      }
      for (i = 0; i < LINKS.length; i++) {
        L = LINKS[i]; a = ALT && ALT.LINKS[i] && ALT.LINKS[i].a === L.a && ALT.LINKS[i].b === L.b ? ALT.LINKS[i] : null; cur = [L.x0, L.y0, L.x1, L.y1, L.x2, L.y2, L.x3, L.y3];
        alt = a ? [a.x0, a.y0, a.x1, a.y1, a.x2, a.y2, a.x3, a.y3] : [L.x0 * c - L.y0 * s, L.x0 * s + L.y0 * c, L.x1 * c - L.y1 * s, L.x1 * s + L.y1 * c, L.x2 * c - L.y2 * s, L.x2 * s + L.y2 * c, L.x3 * c - L.y3 * s, L.x3 * s + L.y3 * c];
        L.ct = WIDE ? alt : cur; L.cw = WIDE ? cur : alt;
      }
    })();
    function applyRot(u) {      /* 转到 u（0 竖、1 横）：(1 − u)·R(−88°u)·竖 + u·R(88°(1 − u))·横 */
      var c1 = Math.cos(-R88 * u), s1 = Math.sin(-R88 * u), c2 = Math.cos(R88 * (1 - u)), s2 = Math.sin(R88 * (1 - u)), v = 1 - u, i, n, L, p, q;
      for (i = 0; i < ORDER.length; i++) { n = ORDER[i]; p = n.pt; q = n.pw; n.x = v * (p[0] * c1 - p[1] * s1) + u * (q[0] * c2 - q[1] * s2); n.y = v * (p[0] * s1 + p[1] * c1) + u * (q[0] * s2 + q[1] * c2); }
      for (i = 0; i < LINKS.length; i++) {
        L = LINKS[i]; p = L.ct; q = L.cw;
        L.x0 = v * (p[0] * c1 - p[1] * s1) + u * (q[0] * c2 - q[1] * s2); L.y0 = v * (p[0] * s1 + p[1] * c1) + u * (q[0] * s2 + q[1] * c2);
        L.x1 = v * (p[2] * c1 - p[3] * s1) + u * (q[2] * c2 - q[3] * s2); L.y1 = v * (p[2] * s1 + p[3] * c1) + u * (q[2] * s2 + q[3] * c2);
        L.x2 = v * (p[4] * c1 - p[5] * s1) + u * (q[4] * c2 - q[5] * s2); L.y2 = v * (p[4] * s1 + p[5] * c1) + u * (q[4] * s2 + q[5] * c2);
        L.x3 = v * (p[6] * c1 - p[7] * s1) + u * (q[6] * c2 - q[7] * s2); L.y3 = v * (p[6] * s1 + p[7] * c1) + u * (q[6] * s2 + q[7] * c2);
      }
    }
    /* 每条线的样子，建图时算好：看它两头离核多远（t：0 在核上，1 在 3.4 格以外）、在哪条臂上。
       h0 / h1：两头的深浅（核那里是蓝，往资料那条臂偏青，往章节那条臂偏靛——都在蓝里，只是不再整张图一个调子）；
       a0 / a1：两头的明暗（靠核的亮，越往外越淡）；w：粗细（主干靠核最粗，往外收细；枝比主干细，横着搭的最细）；sp：是不是主干 */
    (function () {
      var i, L, A, B, ta, tb, arm, base;
      function hueAt(arm2, t2) { return arm2 === 'S' ? .58 - .42 * t2 : arm2 === 'C' ? .58 + .24 * t2 : .52; }
      for (i = 0; i < LINKS.length; i++) {
        L = LINKS[i]; A = L.A; B = L.B; arm = B.arm || A.arm || (PAR[A.id] && N[PAR[A.id]] ? N[PAR[A.id]].arm : '') || '';
        ta = clamp(Math.sqrt(A.x * A.x + A.y * A.y) / 3.4, 0, 1); tb = clamp(Math.sqrt(B.x * B.x + B.y * B.y) / 3.4, 0, 1);
        L.sp = (A.kind === 'core' || A.kind === 'relay') && (B.kind === 'relay' || B.kind === 'rep');
        base = L.sp ? .66 : L.cls === 1 ? .56 : L.cls === 2 ? .48 : .28;
        L.h0 = hueAt(arm, ta); L.h1 = hueAt(arm, tb);
        L.a0 = base * (1 - .4 * ta); L.a1 = base * (1 - .4 * tb) * (L.sp ? 1 : .8);
        L.w = L.sp ? 1.42 - .52 * (ta + tb) / 2 : L.cls === 1 ? 1 : L.cls === 2 ? .92 - .22 * (ta + tb) / 2 : .6;
      }
    })();
    /* 臂上的星尘：沿着两条主线各撒一层很细的星尘——里密外疏，贴着主线，越往外散得越开一点。臂长到哪，星尘跟到哪（还没长到的地方没有）。
       这是中间那片星云顺着臂延出去的一部分，不是另一层背景：数量很少（两条臂加起来四百粒以内）、很小、很淡；资料那条偏青，章节那条偏靛。
       位置建图时算好（竖着的坐标），画的时候跟着整张图一起转 */
    var ADUST = [], AB = [], UG = [0, 0], ADM = 0, ADH = [.1, .3, .6, .78];
    for (i = 0; i < 12; i++) AB.push([]);
    if (!spec.noAlt) ['S', 'C'].forEach(function (arm, ai) {
      var A = ARM[arm], L = SPINE[arm], uEnd = N[L[L.length - 1]].u + (arm === 'C' ? .1 : .04), len = 0, u, n, i2, p, sg, k = 0;
      for (u = 0; u < uEnd; u += .02) len += dsdu(A, u) * .02;      /* 这条臂有多长（格） */
      n = Math.min(200, Math.round(len * 26));
      for (i2 = 0; i2 < n * 4 && k < n; i2++) {
        u = uEnd * h1(i2 * 3.71 + ai * 17 + 2); if (h1(i2 * 5.13 + ai * 7 + 1) > 1 - .62 * u / uEnd) continue;      /* 里密外疏 */
        sg = (.07 + .1 * Math.min(1.4, u)) * (h1(i2 * 9.7 + 4) < .14 ? 2.3 : 1); p = armPt(A, u, gs(i2 * 2.9 + ai * 31 + 5) * sg);
        ADUST.push({ arm: ai, u: u, x: p.x, y: p.y, z: .5 + Math.pow(h1(i2 * 6.1 + 3), 2.4), al: .2 + .5 * h1(i2 * 7.3 + 6), c: h1(i2 * 8.9 + 8) < .5 ? 0 : 1, th: .1 + .8 * h1(i2 * 11.7 + 9), ph: TAU * h1(i2 * 4.3 + 1) });
        k++;
      }
    });
    function armDust(t, o) {
      var c1 = Math.cos(-R88 * RU), s1 = Math.sin(-R88 * RU), zk = clamp(Math.pow(K / 120, .55), .6, 1.25), a, i2, j2, L, q, v, pu, p, d, al, x, y, z, b;
      for (a = 0; a < 2; a++) {      /* 这条臂长到哪了：顺着主线上的接点一个个看，线还没长到头的那一段按比例算 */
        L = SPINE[a ? 'C' : 'S']; pu = 0; UG[a] = 0;
        for (j2 = 0; j2 <= L.length; j2++) {
          q = j2 < L.length ? o.node[L[j2]] : a ? o.node.rep : null; if (!q) break;
          v = Math.min(1, q.lg == null ? q.g || 0 : q.lg); x = j2 < L.length ? N[L[j2]].u : N.rep.u; UG[a] = pu + (x - pu) * v; if (v < 1) break; pu = x;
        }
      }
      ADM += ((ANYDIM ? (o.dim && o.dim !== true ? +o.dim : 1) : 0) - ADM) * (o.jump || o.reduce ? 1 : 1 - Math.exp(-o.dt * 8));      /* 悬停 / 点开时跟着别的一起退后一点 */
      for (b = 0; b < 12; b++) AB[b].length = 0;
      for (i2 = 0; i2 < ADUST.length; i2++) {
        p = ADUST[i2]; d = (UG[p.arm] - p.u) / .07; if (!(d > 0) || GD < p.th) continue;
        al = p.al * Math.min(1, d) * Math.min(1, (GD - p.th) / .06) * (1 - .45 * ADM);
        x = p.x * c1 - p.y * s1; y = p.x * s1 + p.y * c1;
        AB[p.arm * 6 + p.c * 3 + (al < .3 ? 0 : al < .5 ? 1 : 2)].push(OX + (x - cam.x) * K + PX * (p.z - .9) * 1.6 + Math.sin(t * .3 + p.ph) * .6, OY + (y - cam.y) * K + PY * (p.z - .9) * 1.6 + Math.cos(t * .26 + p.ph) * .6, Math.max(.5, p.z * zk * .62));
      }
      for (b = 0; b < 12; b++) {
        L = AB[b]; if (!L.length) continue;
        ctx.fillStyle = rgba(hue(ADH[(b / 3) | 0]), [.2, .36, .54][b % 3]); ctx.beginPath();
        for (i2 = 0; i2 < L.length; i2 += 3) { z = L[i2 + 2]; if (z < .62) ctx.rect(L[i2] - z, L[i2 + 1] - z, z * 2, z * 2); else { ctx.moveTo(L[i2] + z * 1.12, L[i2 + 1]); ctx.arc(L[i2], L[i2 + 1], z * 1.12, 0, TAU); } }
        ctx.fill();
      }
    }
    function upTo(id) { var p = [id]; while (PAR[p[p.length - 1]]) p.push(PAR[p[p.length - 1]]); return p; }
    function chain(a, b) {      /* 信号从 a 传到 b 要经过哪些点：顺着纤维走，要过胞体就过胞体 */
      var pa, pb, i, j;
      if (LK[a + '>' + b]) return [a, b];
      pa = upTo(a); pb = upTo(b); i = pa.length - 1; j = pb.length - 1;
      while (i > 0 && j > 0 && pa[i - 1] === pb[j - 1]) { i--; j--; }
      return pa.slice(0, i + 1).concat(pb.slice(0, j).reverse());
    }

    function bez(L, u) { var v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; P2[0] = OX + (a * L.x0 + b * L.x1 + c * L.x2 + d * L.x3 - cam.x) * K + L.A.ox * v + L.B.ox * u; P2[1] = OY + (a * L.y0 + b * L.y1 + c * L.y2 + d * L.y3 - cam.y) * K + L.A.oy * v + L.B.oy * u; }
    function blit(kind, c, x, y, r, a) {
      if (!(a > .004) || !(r > 0)) return;
      ctx.globalAlpha = a > 1 ? 1 : a; ctx.drawImage(spr(kind, c), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1;
    }
    function spark(x, y, L, rot, c, a, k2) {      /* 细光：中间亮、两头淡出去。k2 是第二道光相对第一道的长短，0 就只有一道 */
      var i, dx, dy, g;
      if (!(a > .004) || !(L > .3)) return;
      ctx.lineCap = 'round';
      for (i = 0; i < 2; i++) {
        if (i && !(k2 > 0)) break;
        dx = Math.cos(rot + i * PI / 2) * L * (i ? k2 : 1); dy = Math.sin(rot + i * PI / 2) * L * (i ? k2 : 1);
        g = ctx.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
        g.addColorStop(0, rgba(c, 0)); g.addColorStop(.5, rgba(c, a > 1 ? 1 : a)); g.addColorStop(1, rgba(c, 0));
        ctx.beginPath(); ctx.moveTo(x - dx, y - dy); ctx.lineTo(x + dx, y + dy); ctx.strokeStyle = g; ctx.lineWidth = 1.1; ctx.stroke();
      }
      ctx.lineCap = 'butt';
    }
    /* 圆桌上的智能体长什么样（只有它们是这个样子）：一颗亮芯，身边绕着一小团自己颜色的星云，像小一号的核——两条小旋臂的星尘，加两小团柔光，整团慢慢转。
       只画在智能体自己身边（十几个像素以内），底下不铺背景。
       c 颜色；n 星尘几粒；R 这一团多大（相对别的）；ex、ey 把这一团压成什么形状（1 是圆）；tilt 斜多少；two 是两片交叉着的；dir 往哪边转；cross 带一横一竖的细光 */
    var SWIRL = {
      rule: { c: [56, 120, 255], n: 26, R: 1.25, ex: 1, ey: 1, tilt: 0, dir: 1, cross: true },        /* 主 Agent：大一号，圆的一团，带一横一竖的细光（和核一个样子） */
      claim: { c: [22, 93, 255], n: 22, R: 1, ex: 1, ey: 1, tilt: 0, dir: 1 },                        /* 立论：圆的一团 */
      back: { c: [64, 138, 255], n: 22, R: 1.15, ex: 1, ey: .4, tilt: -.2, dir: 1 },                  /* 佐证：横着的一片（立论这一方，浅一档的蓝） */
      alt: { c: [18, 62, 184], n: 22, R: 1.15, ex: .4, ey: 1, tilt: .2, dir: 1 },                     /* 补充：竖着的一片（立论这一方，深一档的蓝） */
      doubt: { c: [255, 125, 0], n: 22, R: 1.15, ex: 1, ey: .34, tilt: PI / 4, two: true, dir: -1 }   /* 质疑：两片斜着交叉，反着转 */
    }, DTA = 0, LT = null, GD = 1, TK = 0, REL = 0, SWA = null;      /* DTA：这一帧里画面上的动效走了多久（暂停、停下时是 0）；GD：星云长到多少了（0 到 1，页面按数据量给）；
                                                                    TK：思考时核收拢了多少；REL：刚放开的那一下；SWA：检索的弧现在朝哪个方向 */
    function swirl(n, x, y, g, al, lit, zf) {
      var S = SWIRL[n.role === 'back' && n.alt ? 'alt' : n.role] || SWIRL.claim, c = tone(S.c), R = clamp(K * .17, 11, 24) * S.R * (1 + .14 * lit) * Math.min(1, g), r0 = 3 * zf * g * (S.cross ? 1.12 : 1),
        sd = hs(n.id) * 97, i, p, a, u, v, tl, ct, sn, z, f, r;
      function put(a2, r2, k2) {      /* 这一团里的一点落在画面上的哪里：先压扁，再斜过去 */
        u = Math.cos(a2) * r2 * S.ex; v = Math.sin(a2) * r2 * S.ey; tl = S.tilt * (S.two && k2 ? -1 : 1); ct = Math.cos(tl); sn = Math.sin(tl);
        P2[0] = x + (u * ct - v * sn) * R; P2[1] = y + (u * sn + v * ct) * R;
      }
      if (!n.dust) {      /* 星尘的位置是算出来的，每次打开都一样：沿两条小旋臂排开，里密外疏 */
        n.dust = []; n.sw = TAU * hs(n.id + '~');
        for (i = 0; i < S.n; i++) {
          f = (Math.floor(i / 2) + .5 + (h1(i * 3.1 + sd) - .5) * .7) / (S.n / 2); r = .36 + .64 * f;
          n.dust.push({ r: r, a: (i % 2) * PI + 2.3 * Math.log((r + .08) / .44) + (h1(i * 5.3 + sd + 1) - .5) * .3, z: (.55 + .7 * Math.pow(h1(i * 7.7 + sd + 2), 2)) * (1.1 - .3 * f), al: (.5 + .5 * h1(i * 9.1 + sd + 3)) * (1.15 - .45 * f), k: Math.floor(i / 2) % 2 });
        }
      }
      n.sw += DTA * (.4 + 1.5 * lit) * S.dir;
      for (i = 0; i < 2; i++) { a = i * PI + .9 + n.sw * (S.two && i ? -1 : 1); put(a, .6, i); blit('soft', c, P2[0], P2[1], R * .66, (.11 + .13 * lit) * al); }      /* 两小团柔光，跟着转 */
      blit('soft', c, x, y, r0 * (3 + 3 * lit), (.24 + .44 * lit) * al);
      for (i = 0; i < n.dust.length; i++) {
        p = n.dust[i]; a = p.a + n.sw * (S.two && p.k ? -1 : 1); put(a, p.r, p.k); z = Math.max(.5, p.z * R / 15);      /* 这一团大了，星尘也跟着大一点 */
        ctx.fillStyle = rgba(c, p.al * (.55 + .4 * lit) * al * (.8 + .2 * Math.sin(a)));      /* 转到前面的亮一点 */
        ctx.beginPath(); ctx.arc(P2[0], P2[1], z * 1.12, 0, TAU); ctx.fill();
      }
      if (S.cross) spark(x, y, r0 * (2.8 + 2 * lit), 0, c, (.6 + .4 * lit) * al, .72);
      blit('bead', c, x, y, r0 * (1.3 + .45 * lit), al);
      return R;
    }
    function ease(key, target, o, up, down) {
      var e = LIT[key] || 0;
      if (o.jump || o.reduce) e = target; else { e += (target - e) * (1 - Math.exp(-o.dt * (target > e ? up : down))); if (Math.abs(target - e) < .004) e = target; }
      if (e) LIT[key] = e; else delete LIT[key];
      return e;
    }
    function resize(w, h, d) { W = w; H = h; dpr = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); }

    /* ----- 画布：长出来多少，就拉远到刚好看得全；上面留给读数，下面留给那句话 ----- */
    function camera(o) {
      var x0 = -1, x1 = 1, y0 = -1, y1 = .95, i, n, q, k, tx, ty, tk, top = 92, bot = BOT, e;      /* 上面留给读数，下面留给那句话，连同最下面那个点的名字 */
      for (i = 0; i < ORDER.length; i++) { n = ORDER[i]; q = o.node[n.id]; if (!q || !(Math.max(q.g || 0, q.lg || 0) > .05)) continue; if (n.x < x0) x0 = n.x; if (n.x > x1) x1 = n.x; if (n.y < y0) y0 = n.y; if (n.y > y1) y1 = n.y; }
      function fit(pad) { return clamp(Math.min((W - 96 - pad) / (x1 - x0 + .7), (H - top - bot) / (y1 - y0 + .6)), 36, 230); }
      tk = fit(PADR); tx = (x0 + x1) / 2; ty = (y0 + y1) / 2;
      if (FO && N[FO.id]) { tx = N[FO.id].x; ty = N[FO.id].y; tk = FO.k;      /* 下钻：对准这个点拉近 */
        /* 对准的是一簇点（圆桌）时：dy 是这一簇的中心比这个点低多少；核在它上方 hide 格，拉近以后会落在顶部读数后面，
           所以把画面再往下带一点，让核退到顶上去（最多带到这一簇的上沿贴近读数为止，up 是上沿比这个点高多少） */
        if (FO.o) { e = top + (H - top - bot) / 2; ty += clamp(Math.max(FO.o.dy, (e - 40) / tk - FO.o.hide), FO.o.dy, Math.max(FO.o.dy, (e - 150) / tk - FO.o.up)); } }
      else if (PADR !== PAD0 && cam.ok && !o.jump && !o.reduce) cam.k *= tk / fit(PAD0);      /* 卡片在收起 / 展开：它让出或占掉的那部分缩放当场跟上，和卡片一起动。不然网络先被带到一边、再慢慢缩回来，看着像回弹 */
      PAD0 = PADR;
      /* 镜头跟着正在做的那一块：朝它偏过去一点、略微推近（o.lean：正在做的那几个点）；这一步做完就回正。幅度很小，全图始终看得全 */
      if (o.lean && o.lean.length && !FO && !o.reduce) { q = 0; n = 0; k = 0; for (i = 0; i < o.lean.length; i++) if (N[o.lean[i]]) { q += N[o.lean[i]].x; n += N[o.lean[i]].y; k++; } if (k) { tx += clamp((q / k - tx) * .09, -.24, .24); ty += clamp((n / k - ty) * .09, -.2, .2); tk *= 1.02; } }
      if (o.jump || o.reduce || !cam.ok) { cam.x = tx; cam.y = ty; cam.k = tk; cam.ok = true; e = false; }
      else { CB = Math.max(0, CB - o.dt / 2.2); k = 1 - Math.exp(-o.dt * (ROTF ? 16 : 1.5 + 2.1 * CB));      /* 用户自己点出来的（下钻、返回）：头两秒走得快一些，跟手；跟着生长自动拉远的还是原来那么慢 */
        cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k; cam.k += (tk - cam.k) * k; e = Math.abs(tk - cam.k) > .05 || Math.abs(tx - cam.x) > .002 || Math.abs(ty - cam.y) > .002; }
      if (user.rst) {      /* 回到自动取景：拖出去的、放大的那一部分滑回来，不是一下跳回去 */
        if (o.jump || o.reduce) { user.dx = 0; user.dy = 0; user.z = 1; user.rst = false; }
        else { k = 1 - Math.exp(-o.dt * 7); user.dx -= user.dx * k; user.dy -= user.dy * k; user.z += (1 - user.z) * k; if (Math.abs(user.dx) < .5 && Math.abs(user.dy) < .5 && Math.abs(user.z - 1) < .002) { user.dx = 0; user.dy = 0; user.z = 1; user.rst = false; } e = true; }
      }
      K = cam.k * user.z; OX = (W - PADR) / 2 + user.dx; OY = top + (H - top - bot) / 2 + user.dy;
      return e;
    }

    /* ----- 远处的浮尘：比画布动得慢，拖动和拉远时能看出前后。只留很少、很小的几粒 ----- */
    function drift(t) {
      var n = 12, i, x, y;
      for (i = 0; i < n; i++) {
        x = h1(i * 3.1 + 1) * (W + 400) - cam.x * K * .225 + Math.sin(t * .05 + i) * 20; y = h1(i * 4.7 + 2) * (H + 400) - cam.y * K * .225 + Math.cos(t * .04 + i * 2) * 14;
        x = ((x % (W + 400)) + W + 400) % (W + 400) - 200; y = ((y % (H + 400)) + H + 400) % (H + 400) - 200;
        blit('soft', hue(.2 + .3 * h1(i * 7.7)), x - PX * 1.4, y - PY * 1.4, 2 + 5 * Math.pow(h1(i * 6.3), 2), .12 + .14 * h1(i * 9.1));      /* 最远的一层：视差挪得和近处相反 */
      }
    }
    /* ----- 中间四周：一片光晕铺底，少量星尘绕着转。拉远了星尘跟着变少，免得挤成一团 ----- */
    function aura(ci, x, y, r, a) {      /* 一团淡光晕；停下时从蓝换成灰 */
      if (SAT > .004) { ctx.globalAlpha = Math.min(1, a * SAT); ctx.drawImage(halo(NEB[ci]), x - r, y - r, r * 2, r * 2); }
      if (SAT < .996) { ctx.globalAlpha = Math.min(1, a * (1 - SAT)); ctx.drawImage(halo(NEBG[ci]), x - r, y - r, r * 2, r * 2); }
      ctx.globalAlpha = 1;
    }
    function nebula(t) {
      var cx = OX - cam.x * K, cy = OY - cam.y * K, zk = Math.pow(K / 120, .55), nd = Math.round(DUST.length * clamp(.34 + .66 * (K - 60) / 80, .34, 1)), sat = .5 + .5 * SAT, i, c, p, a, al, lv, b, L, z, x, ga, rr, wv;
      aura(1, cx, cy, Math.max(2 * K, 300), .16 * sat);      /* 打底的一大片：跟着中间走，拉远了也留着 */
      for (i = 0; i < CLOUDS.length; i++) { c = CLOUDS[i]; a = c.a + t * .02; rr = c.r * (1 - .1 * TK); aura(c.c, cx + Math.cos(a) * rr * K, cy + Math.sin(a) * rr * K, c.z * K, c.al * sat * (.6 + .4 * GD)); }
      for (b = 0; b < BK.length; b++) BK[b].length = 0;
      for (i = 0; i < nd; i++) {
        p = DUST[i]; ga = (GD - p.th) / .05; if (!(ga > 0)) continue;      /* 星云还没长到这一粒 */
        a = p.a + t * p.sp * (.25 + .75 * EN); al = ga < 1 ? p.al * ga : p.al; rr = p.r * (1 - .18 * TK * clamp(1.7 - p.r, .3, 1));      /* 思考时整片往里收一点，里面的收得多 */
        if (p.tw) al *= .7 + .3 * Math.sin(t * p.tw + p.ph);
        if (i > nd - 24) al *= (nd - i) / 24;
        wv = 1; if (WVA > .01) { x = Math.abs(rr - WVR); if (x < .28) { wv = 1 + .3 * Math.min(1.6, WVA) * (1 - x / .28); al = Math.min(1, al * (1 + WVA * (1 - x / .28))); } }      /* 亮的那一带正走到这一粒：亮一点、大一点点 */
        if (p.bk) { blit('soft', tone(DCOL[p.c]), cx + Math.cos(a) * rr * K + PX * 1.3, cy + Math.sin(a) * rr * K + PY * 1.3, Math.max(2.4, p.z * zk * 3.2 * wv), al * .42); continue; }
        lv = al < .22 ? 0 : al < .4 ? 1 : al < .62 ? 2 : 3;
        BK[p.c * 4 + lv].push(cx + Math.cos(a) * rr * K + PX * (p.z - .9) * 1.6, cy + Math.sin(a) * rr * K + PY * (p.z - .9) * 1.6, Math.max(.5, p.z * zk * .62 * wv));      /* 再小也有 1 像素：数量少了，每一粒要看得见 */
      }
      for (b = 0; b < BK.length; b++) {
        L = BK[b]; if (!L.length) continue;
        ctx.fillStyle = rgba(tone(DCOL[(b / 4) | 0]), [.2, .36, .52, .7][b % 4]);
        ctx.beginPath();
        for (i = 0; i < L.length; i += 3) { z = L[i + 2]; if (z < .62) ctx.rect(L[i] - z, L[i + 1] - z, z * 2, z * 2); else { ctx.moveTo(L[i] + z * 1.12, L[i + 1]); ctx.arc(L[i], L[i + 1], z * 1.12, 0, TAU); } }      /* 圆的（小到一个像素的那些画方的也看不出来，省事） */
        ctx.fill();
      }
      for (i = 0; i < STARS.length; i++) {
        p = STARS[i]; if (GD < p.th) continue;
        a = p.a + t * p.sp * (.25 + .75 * EN); x = .5 + .5 * Math.sin(t * p.tw + p.ph); rr = p.r * (1 - .14 * TK);
        blit('bead', tone(DCOL[p.c]), cx + Math.cos(a) * rr * K, cy + Math.sin(a) * rr * K, p.z * (.9 + .25 * x) * zk, (.5 + .4 * x) * clamp((GD - p.th) / .05, 0, 1));
      }
    }
    /* ----- 检索的动法：一道道弧从核往外扫，朝着正在找的那个方向（o.sweep.to：最新找到的那份资料）。
       不画整圈——只是七十来度的一段，两头淡出去；扫到那份资料所在的地方就散掉，下一道接上。找的方向变了，弧跟着转过去 ----- */
    function sweeps(t, o) {
      var n = o.sweep && N[o.sweep.to], cx, cy, a0, R, k, j, ph, r, al, s0, col, d;
      if (!n || !(EN > .02) || o.reduce) { if (!o.sweep) SWA = null; return; }
      a0 = Math.atan2(n.y, n.x); R = Math.sqrt(n.x * n.x + n.y * n.y) + .3;
      if (SWA == null || o.jump) SWA = a0; else { d = Math.atan2(Math.sin(a0 - SWA), Math.cos(a0 - SWA)); SWA += d * (1 - Math.exp(-o.dt * 4)); }
      cx = OX - cam.x * K; cy = OY - cam.y * K; col = hue(.42); ctx.lineCap = 'butt';
      for (k = 0; k < 2; k++) {
        ph = fr(t * .62 + k * .5); r = (.28 + ph * (R - .28)) * K; al = smooth(ph / .16) * (1 - ph) * .62 * EN;
        if (!(al > .01)) continue;
        for (j = 0; j < 14; j++) {      /* 一段一段画：中间亮，两头淡 */
          s0 = SWA + (j / 14 - .5) * 1.25;
          d = al * Math.pow(Math.sin(PI * (j + .5) / 14), 1.4);
          ctx.beginPath(); ctx.arc(cx, cy, r, s0, s0 + 1.25 / 14 + .004);
          ctx.strokeStyle = rgba(col, d * .16); ctx.lineWidth = 4; ctx.stroke();      /* 一点微光 */
          ctx.strokeStyle = rgba(col, d); ctx.lineWidth = 1.2; ctx.stroke();
        }
      }
    }
    /* ----- 胞体：一点散开的光，没有具体的形状 ----- */
    function soma(t, flash, wake) {
      var cx = OX - cam.x * K, cy = OY - cam.y * K, k = ((.5 + .5 * EN) * (1 + .14 * flash) + .12 * DN * (1 - EN)) * wake, br = (1 + .06 * Math.sin(t * 2.1) * EN) * (1 - .2 * TK), u = Math.min(K, 230), i, a, len, g, x1, y1, L, c = hue(.3);      /* 下钻拉近时核不再跟着放大，免得盖住字 */
      blit('soft', hue(.5), cx, cy, u * 1.1 * br, .2 * k);
      blit('soft', hue(.2), cx, cy, u * .6 * br, .44 * k);
      blit('soft', WHITE, cx, cy, u * .4, .96);
      ctx.lineCap = 'round';
      for (i = 0; i < 20; i++) {                  /* 细的光芒：长短不一，慢慢转，一明一暗 */
        a = i / 20 * TAU + t * .04 + (h1(i * 3.7) - .5) * .2; len = u * (.26 + .34 * h1(i * 5.1) + .1 * Math.sin(t * (.7 + h1(i * 2.3)) + i * 1.7)) * k * (1 - .42 * TK);      /* 思考时光芒收短 */
        x1 = cx + Math.cos(a) * len; y1 = cy + Math.sin(a) * len;
        g = ctx.createLinearGradient(cx, cy, x1, y1); g.addColorStop(0, rgba(c, 0)); g.addColorStop(.18, rgba(c, .5 * k)); g.addColorStop(1, rgba(c, 0));
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x1, y1); ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.stroke();
      }
      for (i = 0; i < 16; i++) {                  /* 更细更短的一层光芒，垫在长的之间，反着慢慢转：核看上去更密、更亮 */
        a = (i + .5) / 16 * TAU - t * .03 + (h1(i * 4.3 + 9) - .5) * .3; len = u * (.13 + .11 * h1(i * 6.7 + 2)) * k * (1 - .42 * TK);
        x1 = cx + Math.cos(a) * len; y1 = cy + Math.sin(a) * len;
        g = ctx.createLinearGradient(cx, cy, x1, y1); g.addColorStop(0, rgba(c, 0)); g.addColorStop(.3, rgba(tone([150, 205, 255]), .44 * k)); g.addColorStop(1, rgba(c, 0));
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x1, y1); ctx.strokeStyle = g; ctx.lineWidth = .8; ctx.stroke();
      }
      for (i = 0; i < 2; i++) {                   /* 一横一竖两道长的光 */
        L = u * (i ? .5 : 1.12) * k * br;
        g = i ? ctx.createLinearGradient(cx, cy - L, cx, cy + L) : ctx.createLinearGradient(cx - L, cy, cx + L, cy);
        g.addColorStop(0, rgba(c, 0)); g.addColorStop(.36, rgba(c, .36)); g.addColorStop(.5, 'rgba(255,255,255,.98)'); g.addColorStop(.64, rgba(c, .36)); g.addColorStop(1, rgba(c, 0));
        ctx.beginPath(); if (i) { ctx.moveTo(cx, cy - L); ctx.lineTo(cx, cy + L); } else { ctx.moveTo(cx - L, cy); ctx.lineTo(cx + L, cy); }
        ctx.strokeStyle = g; ctx.lineWidth = i ? 1.2 : 1.5; ctx.stroke();
        ctx.globalAlpha = .24; ctx.lineWidth = i ? 4 : 5.5; ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.lineCap = 'butt';
      blit('soft', tone([196, 232, 255]), cx, cy, u * .22 * br, .95);
      blit('bead', hue(.3), cx, cy, u * (.13 + .03 * flash) * br, 1);
    }

    /* ----- 一个点：像一颗星，一个亮芯加一圈柔光，不画框。g 是长出来了多少 ----- */
    function node(n, q, lit, o, zf, t, hgl) {
      var dz = 1 + n.z * .24, x = n.sx, y = n.sy, g = Math.min(1.12, q.g), al = Math.min(1, q.g) * (.58 + .42 * (n.z * .5 + .5)) * (1 - .6 * n.dm),      /* 远近拉开：近的大而亮，远的小而淡 */ st = q.st || 1, tw = .9 + .1 * Math.sin(t * 1.3 + n.ph), c, r, i, a0, a, hg, sz, va;
      /* 选中 / 悬停（hgl：选中是 1，悬停是 .55，中间有过渡）：不在外面套圈——节点自己亮起来：芯大一点、光亮一点（和信号经过它时一个样子），
         身后垫一团很淡的柔光，一呼一吸。节点本体的颜色和状态不变 */
      if (hgl > .01) {
        if (lit < .8 * hgl) lit = .8 * hgl;
        /* 橙色的点（质疑、待核查、无法访问）和圆桌上的智能体不垫这团蓝光：它们自己的光亮起来就够了，蓝的垫在橙的后面也说不清是什么意思 */
        if (!(n.kind === 'hub' || n.kind === 'seat' || n.kind === 'flag' || n.role === 'doubt' || (n.kind === 'tip' && st === 5))) blit('soft', hue(.42), x, y, (n.px + 13) * (1 + .05 * Math.sin(t * 2.2)), .28 * hgl);
      }
      if (n.kind === 'relay') {       /* 中间那些没名字的点 */
        r = 1.5 * zf * g * dz; c = hue(.5);
        if (lit > .02) blit('soft', c, x, y, r * (3 + 5 * lit), .7 * lit * al);
        blit('soft', c, x, y, r * (1.6 + lit), (.8 + .2 * lit) * al);
      } else if (n.kind === 'tip') {  /* 资料：1 找到 2 采用 3 读过 4 正在读 5 没访问到 6 正在访问 */
        c = st === 5 ? tone(C_OR) : q.flag > .02 ? mix(hue(.1), tone(C_OR), Math.min(1, q.flag)) : hue(.1); r = [0, 1.5, 2.1, 2.6, 3, 1.9, 2.1][st] * zf * g * dz;      /* 上面有待核查的地方（正被指着、或者核验刚扫到）：它自己变成橙的，不另外套圈 */
        if (st === 5) { ctx.beginPath(); ctx.arc(x, y, r * 1.7, 0, TAU); ctx.strokeStyle = rgba(c, .9 * al); ctx.lineWidth = 1; ctx.stroke(); blit('soft', c, x, y, r * 1.2, al); }
        else {
          a = clamp((q.cite || 0) / 5, 0, 1);      /* 被引用得越多，芯大一点、光亮一点：做完以后一眼看出哪几份最关键 */
          if (st >= 2 || lit > .02) blit('soft', c, x, y, r * (3 + 3.6 * lit + 2.2 * a) * tw, ((st >= 3 ? .36 : st === 2 ? .22 : 0) + .5 * lit + .22 * a) * al);
          if (st >= 2) blit('soft', c, x, y, r * 2.2 * (1 + .3 * a), .36 * al);      /* 采用了的：贴身再垫一层光，芯从光里透出来 */
          blit(st >= 2 ? 'bead' : 'soft', c, x, y, r * 1.5 * (1 + .5 * lit + .36 * a), (st === 1 ? .85 : 1) * al);
          if (q.flag > .02) blit('soft', c, x, y, r * 4.4, .3 * Math.min(1, q.flag) * al);
        }
      } else if (n.kind === 'ch') {   /* 章节：1 排好了 2 正在写 3 写完 4 停在半路。进度是外面一圈很细的弧——只在写的时候有，写完就淡掉（q.ring 从 1 到 0），
           做完的章节不留圈；停在半路的那一章留着灰色的半截，看得出停在哪 */
        c = hue(.7); r = 3.7 * zf * g * (1 + n.z * .1);
        blit('soft', c, x, y, r * (3.4 + 3 * lit) * tw, (.3 + .5 * lit + (st === 3 ? .1 : 0)) * al);
        if (st >= 2) blit('soft', c, x, y, r * 2, .42 * al);
        if (st === 3) spark(x, y, r * 3.1, 0, hue(.6), .4 * al * (1 - (q.ring == null ? 0 : q.ring)), .68);      /* 写完的章节：一颗带细光的小星（等进度圈淡掉才出来；报告是大的那颗） */
        blit('bead', c, x, y, r * (1.5 + .5 * lit), (st === 1 ? .8 : 1) * al);
        a = q.ring == null ? 1 : q.ring;
        if (q.prog > .004 && a > .004) { ctx.beginPath(); ctx.arc(x, y, r * 2.5 + 2, -PI / 2, -PI / 2 + TAU * Math.min(1, q.prog)); ctx.strokeStyle = rgba(st === 4 ? tone([150, 160, 180]) : c, .95 * a * a * al); ctx.lineWidth = 1; ctx.stroke(); }
        if (q.glint > .01) spark(x, y, r * (2.6 + 5 * (1 - q.glint)), 0, hue(.42), q.glint * q.glint * al, .72);      /* 刚写完的那一下：一横一竖的细光闪一下，散开、淡掉 */
      } else if (n.kind === 'rep') {  /* 报告：做完以后自己也发光 */
        c = hue(.55); r = 4.4 * zf * g;
        blit('soft', c, x, y, r * (4 + 3 * lit + 3 * DN) * (1 + .06 * DN * Math.sin(t * 1.6)), (.34 + .4 * lit + .3 * DN) * al);      /* 做完以后一呼一吸 */
        if (DN > .05) for (i = 0; i < 2; i++) {
          a = r * (i ? 4 : 8) * DN * (1 + .1 * Math.sin(t * 1.6 + i * 1.3)); a0 = i ? ctx.createLinearGradient(x, y - a, x, y + a) : ctx.createLinearGradient(x - a, y, x + a, y);
          a0.addColorStop(0, rgba(c, 0)); a0.addColorStop(.5, 'rgba(255,255,255,.95)'); a0.addColorStop(1, rgba(c, 0));
          ctx.beginPath(); if (i) { ctx.moveTo(x, y - a); ctx.lineTo(x, y + a); } else { ctx.moveTo(x - a, y); ctx.lineTo(x + a, y); } ctx.strokeStyle = a0; ctx.lineWidth = 1.2; ctx.stroke();
        }
        blit('bead', c, x, y, r * (1.6 + .5 * lit), al);
      } else if (n.kind === 'req') {  /* 四项研究需求：1 已识别 2 待确认（空心虚线圈，一呼一吸） 3 已确认 */
        r = 2.5 * zf * g; c = hue(.3);
        if (st === 2) {
          if (lit > .02) blit('soft', c, x, y, r * (3 + 4 * lit), .5 * lit * al);
          ctx.setLineDash([2, 2.5]); ctx.beginPath(); ctx.arc(x, y, r * 1.9 * (1 + .1 * Math.sin(t * 3)), 0, TAU); ctx.strokeStyle = rgba(c, .95 * al); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
        } else { blit('soft', c, x, y, r * (3 + 3.4 * lit) * tw, ((st === 3 ? .36 : .2) + .5 * lit) * al); blit('bead', c, x, y, r * (1.5 + .5 * lit), (st === 3 ? 1 : .85) * al); }
      } else if (n.kind === 'in') {   /* 用户输入的研究需求 */
        r = 3 * zf * g; c = hue(.6);
        blit('soft', c, x, y, r * (3.2 + 3 * lit) * tw, (.3 + .5 * lit) * al); blit('bead', c, x, y, r * (1.5 + .5 * lit), al);
      } else if (n.kind === 'ext') {  /* 外部系统：一个空心的小菱形 */
        r = 3.4 * zf * g; c = hue(.62);
        if (lit > .02) blit('soft', c, x, y, r * (3 + 4 * lit), .6 * lit * al);
        ctx.save(); ctx.translate(x, y); ctx.rotate(PI / 4); ctx.strokeStyle = rgba(c, .95 * al); ctx.lineWidth = 1; ctx.strokeRect(-r, -r, r * 2, r * 2); ctx.restore();
        blit('soft', c, x, y, r * .9, al);
      } else if (n.kind === 'bud') {  /* 测算结果：一点蓝（原来是青绿，颜色规则里没有它的位置） */
        r = 2.4 * zf * g; c = hue(.4);
        blit('soft', c, x, y, r * (3 + 3 * lit) * tw, (.3 + .5 * lit) * al); blit('bead', c, x, y, r * (1.5 + .5 * lit), al);
      } else if (n.kind === 'det') {  /* 下钻后看到的更细一级：小亮点，待核查是橙色 */
        r = 1.9 * zf * g; c = q.warn ? tone(C_OR) : hue(.5);
        blit('soft', c, x, y, r * (2.8 + 3 * lit) * tw, (.3 + .5 * lit) * al);
        blit('bead', c, x, y, r * 1.4, al);
      } else if (n.kind === 'flag') {  /* 待核查的记号：一个橙色的空心小圈（和“无法访问的来源”是一个画法：橙色空心 = 有问题） */
        r = 2.6 * zf * g; c = tone(C_OR);
        if (lit > .02) blit('soft', c, x, y, r * (3 + 3 * lit), .45 * lit * al);
        ctx.beginPath(); ctx.arc(x, y, r * 1.2, 0, TAU); ctx.strokeStyle = rgba(c, .9 * al); ctx.lineWidth = 1; ctx.stroke();
        blit('soft', c, x, y, r * .7, .85 * al);
      } else if (n.kind === 'hub' || n.kind === 'seat') {  /* 圆桌上的智能体：每个都是小一号的核——一颗亮芯，身边绕着一小团自己颜色的星尘。只有圆桌上的智能体是这个样子，
           底下不另外铺背景。五个各不相同（见 SWIRL）：星尘绕的样子不一样；颜色只表示哪一方（立论方蓝、质疑方橙），和页面底部的机器人对得上。
           谁在发言，谁的星尘转得快一点、散得开一点、更亮；平时慢慢转 */
        r = swirl(n, x, y, g, al, lit, zf) / 2.6;
      } else if (n.kind === 'say') {  /* 智能体说过的话（下钻才有）。立场不同，长得不一样，用的都是细光这一种笔法：
           立论是一颗实心的蓝星；佐证是带一道横光的浅蓝点；补充是带一道竖光的深蓝点；质疑是两道斜着交叉的橙色细光。
           判断被裁决以后（va 是裁决落下来了多少）：成立的盖上一横一竖的细光，保留分歧的褪成一呼一吸的虚线圈 */
        sz = .64; va = q.va == null ? 1 : q.va;
        if (n.role === 'doubt') {
          r = 3.1 * sz * zf * g; c = tone(C_OR);
          blit('soft', c, x, y, r * (2.6 + 3 * lit) * tw, (.18 + .4 * lit) * al);
          spark(x, y, r * (2.5 + 1.1 * lit), PI / 4, c, (.9 + .1 * lit) * al, 1);
          blit('bead', c, x, y, r * (.9 + .3 * lit), al);
        } else if (n.role === 'back') {
          r = 2.9 * sz * zf * g; c = tone(n.alt ? [18, 62, 184] : [64, 138, 255]);
          blit('soft', c, x, y, r * (3 + 3.4 * lit) * tw, (.26 + .5 * lit) * al);
          spark(x, y, r * (2.7 + 1.1 * lit), n.alt ? PI / 2 : 0, c, (.7 + .3 * lit) * al, 0);
          blit('bead', c, x, y, r * (1.3 + .5 * lit), al);
        } else if (st === 4) {
          r = 3.4 * sz * zf * g; c = hue(.52);
          blit('soft', c, x, y, r * (3.2 + 3 * lit) * tw * (1 - .5 * va), (.3 + .5 * lit) * al * (1 - .6 * va));
          blit('bead', c, x, y, r * (1.5 + .5 * lit) * (1 - .2 * va), al);
          if (va > .02) { ctx.setLineDash([2, 2.5]); ctx.beginPath(); ctx.arc(x, y, r * 2.4 * (1 + .1 * Math.sin(t * 3)), 0, TAU); ctx.strokeStyle = rgba(tone(C_OR), .95 * al * va); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]); }
        } else {
          r = 3.4 * sz * zf * g; c = hue(.52);
          blit('soft', c, x, y, r * (3.2 + 3 * lit) * tw, (.3 + .5 * lit) * al);
          blit('bead', c, x, y, r * (1.5 + .5 * lit), al);
          if (st === 2 || st === 3) spark(x, y, r * 3.1, 0, hue(.42), .78 * al * va, .72);
        }
      } else {                        /* 小节、外部系统查到的条目：小点 */
        r = 1.4 * zf * g; c = hue(.56); a = Math.max(lit, st === 2 ? .7 : 0);
        if (a > .02) blit('soft', c, x, y, r * (3 + 4 * a), .6 * a * al);
        blit('soft', c, x, y, r * 1.6, al);
      }
      n.px = Math.max(9, r * 2.6);
    }

    /* ----- 飞过去的光：流程里生成了东西，一道光从做这件事的那个点飞到页面右上角它那条线的位置（终点、飞到哪了由页面给：o.fly）。
       先朝右上升起来，快到的时候放平，滑进那条线的左端；头到了以后尾巴接着收进去，落下的地方亮一下再淡掉。
       画法和信号传导是一个语言：一条很细的拖尾（越往后越淡）加一点微光，头上一个亮点。
       画在最上面（上下两条退白之后）——不然飞到顶上就被退白盖掉了。大小不跟着镜头的远近变 ----- */
    function comets(o) {
      var i, j, f, n, x0, y0, cx, cy, s, u, v, x, y, e, hx, hy, tx, ty, u0, u1, g, m, col = hue(.42);
      if (!o.fly) return;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (i = 0; i < o.fly.length; i++) {
        f = o.fly[i];
        if (f.land != null) { e = 1 - f.land; blit('soft', col, f.x, f.y, 5 + 9 * f.land, .6 * e * e); blit('bead', col, f.x, f.y, 3.2 * e, e); continue; }      /* 落下的地方 */
        n = N[f.from]; if (!n) continue;
        x0 = n.sx; y0 = n.sy; cx = f.x - clamp(Math.abs(f.x - x0) * .4, 40, 150); cy = f.y + 4;      /* 弯到哪：终点左边一点、差不多高的地方，所以最后一段是平着滑进去的 */
        s = f.u <= 1 ? smooth(f.u) : 1 + (f.u - 1) * 1.3; e = smooth(f.u / .12);      /* 从那个点里亮起来 */
        u1 = Math.min(1, s); u0 = Math.max(0, s - .2);      /* 拖尾：从 u0 到 u1 这一段；头过了终点以后，这一段越收越短 */
        v = 1 - u1; hx = v * v * x0 + 2 * v * u1 * cx + u1 * u1 * f.x; hy = v * v * y0 + 2 * v * u1 * cy + u1 * u1 * f.y;      /* 头在哪 */
        if (u1 - u0 > .004) {
          v = 1 - u0; tx = v * v * x0 + 2 * v * u0 * cx + u0 * u0 * f.x; ty = v * v * y0 + 2 * v * u0 * cy + u0 * u0 * f.y;
          ctx.beginPath();
          for (j = 0; j <= 14; j++) { u = u0 + (u1 - u0) * j / 14; v = 1 - u; x = v * v * x0 + 2 * v * u * cx + u * u * f.x; y = v * v * y0 + 2 * v * u * cy + u * u * f.y; if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
          for (m = 0; m < 2; m++) {      /* 先一笔宽的微光，再一笔细线 */
            g = ctx.createLinearGradient(tx, ty, hx, hy); g.addColorStop(0, rgba(col, 0)); g.addColorStop(1, rgba(col, (m ? .85 : .16) * e));
            ctx.strokeStyle = g; ctx.lineWidth = m ? 1.3 : 4.5; ctx.stroke();
          }
        }
        if (s < 1) { blit('soft', col, hx, hy, 11, e * .42); blit('bead', col, hx, hy, 4.4, e); }      /* 头上的亮点；到了终点就收进那条线里 */
      }
      ctx.lineCap = 'butt'; ctx.lineJoin = 'miter';
    }
    function frame(o) {
      var t = o.t, mode = o.mode, te = mode === 'running' || mode === 'done' ? 1 : mode === 'stopping' ? .6 : 0,      /* 做完以后画面接着动，不降下来；只有停下才静止 */
         ts = mode === 'stopped' ? 0 : 1, td = mode === 'done' ? 1 : 0, kk, busy = false;
      var i, j, m, n, q, L, g, e, f, key, zf, lw, want = {}, lit = {}, flash = 0, segs, cum, total, np, D, d, s, u, w, col, B = [[], [], []], lk, e0, wv;
      if (o.jump || o.reduce) { EN = te; SAT = ts; DN = td; } else {
        kk = 1 - Math.exp(-o.dt * 3.2); EN += (te - EN) * kk; SAT += (ts - SAT) * kk; DN += (td - DN) * kk;
        if (Math.abs(te - EN) < .004 && Math.abs(ts - SAT) < .004 && Math.abs(td - DN) < .004) { EN = te; SAT = ts; DN = td; } else busy = true;
      }
      ROTF = RU !== RUT;      /* 正在换方向：这一帧接着转一点（慢起、中间快、慢停，像有分量的东西在转；0.62 秒转完）；镜头这几帧紧跟着，不拖在后面 */
      if (ROTF) { RUA = o.jump || o.reduce ? 1 : Math.min(1, RUA + o.dt / .62); RU = RUA >= 1 ? RUT : RU0 + (RUT - RU0) * RUA * RUA * (3 - 2 * RUA); applyRot(RU); busy = true; }
      if (camera(o)) busy = true;
      DTA = LT == null ? 0 : clamp(t - LT, 0, .1); LT = t;
      GD = o.dust == null ? 1 : o.dust;
      e = o.reduce ? 0 : o.think || 0;      /* 思考的动法：核慢慢收拢（页面给收到多少），到头一下放开 */
      if (o.jump || o.reduce) { TK = e; REL = 0; } else {
        if (e < TK - .4) REL = 1;
        TK += (e - TK) * (1 - Math.exp(-o.dt * (e > TK ? 6 : 11))); if (Math.abs(e - TK) < .004) TK = e; else busy = true;
        if (REL > .02) { REL *= Math.exp(-o.dt * 3.2); busy = true; } else REL = 0;
      }
      zf = clamp(Math.pow(K / 120, .5), .62, 1.28); lw = clamp(Math.pow(K / 120, .6), .5, 1.2);      /* 拉近时封顶，放大不等于变浓 */
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);

      /* 新的一步开始时，从核往外荡出去的不再是一个圈：是星尘亮一下，亮的那一带往外走（o.pulse）；做完那一刻更亮、走得更远（o.burst） */
      WVA = 0; if (!o.reduce && EN > .02) { if (o.burst >= 0 && o.burst < 2.6) { WVR = .2 + o.burst * .78; WVA = 2.4 * (1 - o.burst / 2.6) * EN; } else if (o.pulse >= 0 && o.pulse < 1.8) { WVR = .25 + o.pulse * .6; WVA = 1.5 * (1 - o.pulse / 1.8) * EN; } }
      drift(t);
      nebula(t);
      if (ADUST.length) armDust(t, o);
      sweeps(t, o);

      /* 纵深和呼吸：每个点有自己的深浅（z：-1 远、1 近）。鼠标在画面里移动时，近的点比远的点多挪一点（视差，最多几像素），看得出前后；
         每个点还有一点极轻的浮动（一像素上下，各走各的拍子），整张网不是钉死的。名字不跟着浮动（免得字发虚）——交给页面的位置不含这一点浮动。
         这一遍顺便算好每个点“退后多少”（悬停 / 点开时，无关的退后：o.dim 开着、又不在 o.keep 里的；小节跟着自己那一章） */
      e = o.reduce || !o.ptr || !o.ptr.on ? 0 : 1; s = e ? clamp((o.ptr.x - (W - PADR) / 2) / Math.max(1, W - PADR), -.5, .5) : 0; u = e ? clamp((o.ptr.y - H / 2) / Math.max(1, H), -.5, .5) : 0;
      if (o.jump || o.reduce) { PX = -s * 2 * PAMP; PY = -u * 2 * PAMP; PON = e; }
      else { kk = 1 - Math.exp(-o.dt * 5); PX += (-s * 2 * PAMP - PX) * kk; PY += (-u * 2 * PAMP - PY) * kk; PON += (e - PON) * (1 - Math.exp(-o.dt * 6)); if (Math.abs(e - PON) < .004) PON = e; if (Math.abs(-s * 2 * PAMP - PX) > .05 || Math.abs(-u * 2 * PAMP - PY) > .05 || PON !== e) busy = true; }
      ANYDIM = false; w = o.reduce ? 0 : EN * zf * FAMP;
      for (i = 0; i < ORDER.length; i++) {
        n = ORDER[i];
        if (n.kind === 'core') { n.ox = n.oy = n.fx = n.fy = 0; }
        else { d = .6 + .4 * n.z; n.fx = w * d * Math.sin(t * (.55 + .3 * h1(i * 1.3)) + n.ph); n.fy = w * d * Math.cos(t * (.47 + .3 * h1(i * 2.1)) + n.ph * 1.7); n.ox = n.z * PX + n.fx; n.oy = n.z * PY + n.fy; }
        n.sx = OX + (n.x - cam.x) * K + n.ox; n.sy = OY + (n.y - cam.y) * K + n.oy;
        n.dm = ease('d:' + n.id, o.dim && n.kind !== 'core' && !(o.keep && (o.keep[n.id] || (n.kind === 'dot' && o.keep[PAR[n.id]]))) ? (o.dim === true ? 1 : +o.dim) : 0, o, 9, 7);      /* o.dim 给的是数（0–1）：只退这么多——做完以后讲结论时，别的只是轻轻退后 */
        if (n.dm > .004) { ANYDIM = true; if (n.dm < .996) busy = true; }
      }
      function grown(L) { var v, a, b; if (L.lat) { a = o.node[L.a]; b = o.node[L.b]; return a && b ? Math.min(a.g || 0, b.g || 0) : 0; } v = o.lg[L.a + '>' + L.b]; if (v == null) { v = o.node[L.b]; v = v ? v.lg : 0; } return v || 0; }


      /* 已经长出来的线：都是细线，安静的；正在长的那一截，头上有个小亮点 */
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      /* 每条线单独画：从靠核的一头到外面的一头，明暗和深浅是渐变的（见建图时算的 h0 / h1 / a0 / a1 / w）。正在长的线，渐变只走到它长到的地方。
         主干底下先垫一道很淡的宽光，看上去是亮着的，不是画上去的一根线。悬停 / 点开时退后的线，整条按两头的点淡下去 */
      for (i = 0; i < LINKS.length; i++) {
        L = LINKS[i]; L.g = Math.min(1, grown(L)); if (!(L.g > .01) || L.flag) continue;
        d = ANYDIM ? 1 - .58 * Math.max(L.A.dm, L.B.dm) : 1;
        ctx.beginPath(); for (n = 0; n <= 12; n++) { bez(L, L.g * n / 12); if (n) ctx.lineTo(P2[0], P2[1]); else { ctx.moveTo(P2[0], P2[1]); s = P2[0]; u = P2[1]; } }
        if (L.sp) { ctx.strokeStyle = rgba(hue((L.h0 + L.h1) / 2), .075 * d); ctx.lineWidth = L.w * lw * 4.4; ctx.stroke(); }
        g = ctx.createLinearGradient(s, u, P2[0], P2[1]); g.addColorStop(0, rgba(hue(L.h0), L.a0 * d)); g.addColorStop(1, rgba(hue(L.h0 + (L.h1 - L.h0) * L.g), (L.a0 + (L.a1 - L.a0) * L.g) * d));
        if (L.dashed) ctx.setLineDash([3, 4]);
        ctx.strokeStyle = g; ctx.lineWidth = L.w * lw; ctx.stroke(); if (L.dashed) ctx.setLineDash([]);
      }
      if (PON > .01 && o.ptr && !ANYDIM) {      /* 鼠标附近的线微微亮一点：离得越近越亮（分三档），整张网像是感觉得到鼠标 */
        NL[0].length = NL[1].length = NL[2].length = 0;
        for (i = 0; i < LINKS.length; i++) { L = LINKS[i]; if (!(L.g > .5) || L.flag) continue; d = Math.min((L.A.sx - o.ptr.x) * (L.A.sx - o.ptr.x) + (L.A.sy - o.ptr.y) * (L.A.sy - o.ptr.y), (L.B.sx - o.ptr.x) * (L.B.sx - o.ptr.x) + (L.B.sy - o.ptr.y) * (L.B.sy - o.ptr.y)); if (d < 10000) NL[d < 1600 ? 0 : d < 4900 ? 1 : 2].push(L); }
        for (j = 0; j < 3; j++) { if (!NL[j].length) continue; ctx.beginPath(); for (i = 0; i < NL[j].length; i++) { L = NL[j][i]; for (n = 0; n <= 10; n++) { bez(L, L.g * n / 10); if (n) ctx.lineTo(P2[0], P2[1]); else ctx.moveTo(P2[0], P2[1]); } } ctx.strokeStyle = rgba(hue(.46), [.3, .19, .09][j] * PON); ctx.lineWidth = lw; ctx.stroke(); }
      }
      for (i = 0; i < LINKS.length; i++) { L = LINKS[i]; if (!L.lat && L.g > .02 && L.g < .98) { bez(L, L.g); blit('bead', hue(.4), P2[0], P2[1], 3.6 * zf, 1); busy = true; } }

      for (i = 0; i < LINKS.length; i++) {      /* 待核查的地方：一小段橙色虚线，从那一章伸出去 */
        L = LINKS[i]; if (!L.flag || !(L.g > .01)) continue;
        ctx.beginPath(); for (n = 0; n <= 8; n++) { bez(L, L.g * n / 8); if (n) ctx.lineTo(P2[0], P2[1]); else ctx.moveTo(P2[0], P2[1]); }
        ctx.setLineDash([2, 2.5]); ctx.strokeStyle = rgba(tone(C_OR), .72 * (1 - .58 * Math.max(L.A.dm, L.B.dm))); ctx.lineWidth = .9; ctx.stroke(); ctx.setLineDash([]);
      }

      /* 材料到报告走过的路沉淀下来：被引用过的纤维留一点微光，走得越多越亮 */
      if (o.wear) for (key in o.wear) {
        lk = LK[key]; if (!lk) continue; L = lk.L; if (!(L.g > .01)) continue;
        e = Math.min(.22, .07 * Math.sqrt(o.wear[key])) * (1 - .58 * Math.max(L.A.dm, L.B.dm));
        if (!(e > .012)) continue;
        ctx.beginPath(); for (n = 0; n <= 12; n++) { bez(L, L.g * n / 12); if (n) ctx.lineTo(P2[0], P2[1]); else ctx.moveTo(P2[0], P2[1]); }
        ctx.strokeStyle = rgba(hue(.45), e); ctx.lineWidth = 1.1 * lw; ctx.stroke();
      }

      /* 信号走的这条路：整条先微微亮起来 */
      for (i = 0; i < o.flows.length; i++) { f = o.flows[i]; for (j = 0; j + 1 < f.n.length; j++) { key = f.n[j] + '>' + f.n[j + 1]; if (LK[key]) { want[key] = 1; WAY[key] = { warn: !!f.warn }; } } }
      for (key in o.fresh) lit[key] = 1;
      for (key in WAY) {
        lk = LK[key]; e0 = LIT['p:' + key] || 0; e = ease('p:' + key, want[key] && EN > .01 ? 1 : 0, o, 6, 1.4);
        if (e > 0 && e < 1) busy = true;
        if (!(e > .004)) { delete WAY[key]; delete LIT['w:' + key]; continue; }
        if (e0 > .05) { wv = ease('w:' + key, WAY[key].warn ? 1 : 0, o, 7, 7); if (wv > 0 && wv < 1) busy = true; } else { wv = WAY[key].warn ? 1 : 0; if (wv) LIT['w:' + key] = 1; else delete LIT['w:' + key]; }
        L = lk.L; if (!(L.g > .01)) continue;
        col = wv > .004 ? mix(hue(.48), tone(C_OR), wv) : hue(.48);
        ctx.beginPath(); for (n = 0; n <= 16; n++) { bez(L, L.g * n / 16); if (n) ctx.lineTo(P2[0], P2[1]); else ctx.moveTo(P2[0], P2[1]); }
        ctx.strokeStyle = rgba(col, e * .1); ctx.lineWidth = 3.4 * lw; ctx.stroke();
        ctx.strokeStyle = rgba(col, e * .78); ctx.lineWidth = 1.1 * lw; ctx.stroke();
      }
      /* 神经传导：一个个亮点顺着纤维跑过去，拖着一条尾巴；经过哪个点，哪个点闪一下 */
      if (EN > .02) for (i = 0; i < o.flows.length; i++) {
        f = o.flows[i]; if (f.quiet) continue; segs = []; cum = [0]; total = 0;
        for (j = 0; j + 1 < f.n.length; j++) { lk = LK[f.n[j] + '>' + f.n[j + 1]]; if (!lk || !(lk.L.g > .98)) break; segs.push(lk); total += lk.L.len; cum.push(total); }
        if (!segs.length) continue;
        np = f.u != null ? 1 : Math.max(1, Math.round(total / 2.6)); col = f.warn ? tone(C_OR) : hue(.42);
        for (m = 0; m < np; m++) {
          D = f.u != null ? clamp(f.u, 0, .9999) * total : fr(t * 1.5 / total + m / np + hs(f.n[0] + f.n[f.n.length - 1])) * total;
          for (j = 12; j >= 0; j--) {
            d = D - j * .055; if (d < 0) continue;
            for (s = 0; s < segs.length - 1 && d > cum[s + 1]; s++) { /* 找到在哪一段 */ }
            u = clamp((d - cum[s]) / segs[s].L.len, 0, 1); bez(segs[s].L, segs[s].rev ? 1 - u : u);
            w = 1 - j / 13; e = EN * smooth(Math.min(D, total - D) / .14 + .25);
            blit(j ? 'soft' : 'bead', col, P2[0], P2[1], (j ? 1.3 + 2 * w : 4.6) * zf, e * (j ? .8 * w * w : 1));
            if (!j) blit('soft', col, P2[0], P2[1], 10 * zf, e * .4);
          }
          for (j = 0; j < cum.length; j++) if (Math.abs(D - cum[j]) < .2) { lit[f.n[j]] = 1; if (f.n[j] === 'core') flash = Math.max(flash, 1 - Math.abs(D - cum[j]) / .2); }
          if (D > total - .2 && f.n[segs.length] === 'core') flash = 1;
        }
      }
      /* 沿着一条路走到几分之几的地方（u：0 到 1），位置放进 P2。路还没长全就不算 */
      function onPath(nodes, u) {
        var sg = [], tot = 0, j2, k2, d2;
        for (j2 = 0; j2 + 1 < nodes.length; j2++) { k2 = LK[nodes[j2] + '>' + nodes[j2 + 1]]; if (!k2 || !(k2.L.g > .98)) return false; sg.push(k2); tot += k2.L.len; }
        if (!sg.length) return false;
        d2 = clamp(u, 0, 1) * tot;
        for (j2 = 0; j2 < sg.length - 1 && d2 > sg[j2].L.len; j2++) d2 -= sg[j2].L.len;
        d2 = clamp(d2 / sg[j2].L.len, 0, 1); bez(sg[j2].L, sg[j2].rev ? 1 - d2 : d2);
        return true;
      }
      /* 阅读的动法：数据点。小小的一粒、不拖尾巴，从正在读的材料流回核（读一份提三条数据，就是三粒），越近越快，到了就汇进星云里 */
      if (o.motes && EN > .02) for (i = 0; i < o.motes.length; i++) {
        f = o.motes[i]; u = f.u; if (!onPath(f.n, u * (.5 + .5 * u))) continue;
        e = EN * smooth(u / .1) * smooth((1 - u) / .08); s = 1.9 * zf; col = hue(.42);
        blit('soft', col, P2[0], P2[1], 6.5 * zf, .45 * e);
        ctx.fillStyle = rgba(col, e); ctx.fillRect(P2[0] - s, P2[1] - s, s * 2, s * 2);
        if (u > .9) flash = Math.max(flash, .55);
      }
      /* 核验的动法：一小段光从章节出发，沿着引用的路逆着扫回材料（和写的时候方向相反，也快得多）。
         扫到了（u 到 1）：这份材料要是有问题，整条路闪一下橙色再淡掉（hit：闪到哪了） */
      if (o.scans && EN > .02) for (i = 0; i < o.scans.length; i++) {
        f = o.scans[i];
        if (f.u < 1) {
          s = smooth(f.u); col = hue(.42); m = 0; ctx.beginPath();
          for (j = 0; j <= 10; j++) { u = s - .16 * (1 - j / 10); if (u < 0 || !onPath(f.n, u)) continue; if (m++) ctx.lineTo(P2[0], P2[1]); else ctx.moveTo(P2[0], P2[1]); }
          if (m > 1) { ctx.strokeStyle = rgba(col, .18 * EN); ctx.lineWidth = 4.2 * lw; ctx.stroke(); ctx.strokeStyle = rgba(col, .92 * EN); ctx.lineWidth = 1.4 * lw; ctx.stroke(); }
          if (onPath(f.n, s)) blit('bead', col, P2[0], P2[1], 3.2 * zf, EN);
        } else if (f.warn && f.hit < 1) {
          col = tone(C_OR); m = 0; ctx.beginPath();
          for (j = 0; j <= 28; j++) { if (!onPath(f.n, j / 28)) break; if (m++) ctx.lineTo(P2[0], P2[1]); else ctx.moveTo(P2[0], P2[1]); }
          if (m > 1) { e = (1 - f.hit) * EN; ctx.strokeStyle = rgba(col, .16 * e); ctx.lineWidth = 4 * lw; ctx.stroke(); ctx.strokeStyle = rgba(col, .8 * e); ctx.lineWidth = 1.2 * lw; ctx.stroke(); }
        }
      }
      /* 溯源：点中材料、章节或报告时，这条链亮着——还是那种细线加微光的画法，不是一条粗蓝线；
         一个光点慢慢顺着链走，提醒方向。线宽不随拉近变粗 */
      if (o.marks) for (i = 0; i < o.marks.length; i++) {
        f = o.marks[i]; wv = f.a == null ? 1 : f.a; if (!(wv > .004)) continue;      /* a：这条链亮到几成（悬停出来的会淡入淡出） */
        col = f.c === 1 ? tone(C_OR) : f.c === 2 ? tone([150, 160, 180]) : hue(.45); segs = []; cum = [0]; total = 0;
        for (j = 0; j + 1 < f.n.length; j++) {
          lk = LK[f.n[j] + '>' + f.n[j + 1]]; if (!lk) continue; L = lk.L; if (!(L.g > .01)) continue;
          segs.push(lk); total += L.len; cum.push(total);
          if (f.noline) continue;
          ctx.beginPath(); for (n = 0; n <= 16; n++) { bez(L, L.g * n / 16); if (n) ctx.lineTo(P2[0], P2[1]); else ctx.moveTo(P2[0], P2[1]); }
          ctx.strokeStyle = rgba(col, .07 * wv); ctx.lineWidth = 3 * lw; ctx.stroke();
          if (f.dash) ctx.setLineDash([3, 3]);
          ctx.strokeStyle = rgba(col, (f.c === 1 ? .78 : .5) * wv); ctx.lineWidth = Math.min(1.1 * lw, 1.05); ctx.stroke(); ctx.setLineDash([]);
        }
        if (segs.length && EN > .02 && !f.nodot) {      /* 慢慢走的那个光点 */
          D = fr(t * .5 / total + hs(f.n[0] + '|' + f.n[f.n.length - 1])) * total;
          for (s = 0; s < segs.length - 1 && D > cum[s + 1]; s++) { /* 在哪一段 */ }
          u = clamp((D - cum[s]) / segs[s].L.len, 0, 1); bez(segs[s].L, segs[s].rev ? 1 - u : u);
          blit('soft', col, P2[0], P2[1], 7 * zf, .4 * wv); blit('bead', col, P2[0], P2[1], 2.6 * zf, .8 * wv);
          busy = true;
        }
      }
      ctx.lineCap = 'butt'; ctx.lineJoin = 'miter';

      soma(t, Math.max(flash, REL), o.wake == null ? 1 : o.wake);

      /* 长出来的点 */
      for (i = 0; i < ORDER.length; i++) {
        n = ORDER[i]; if (n.kind === 'core' || n.kind === 'cap') continue;
        q = o.node[n.id]; if (!q || !(q.g > .01)) continue;
        e = ease('n:' + n.id, lit[n.id] || q.on ? 1 : 0, o, 12, 1.3); if (e > 0 && e < 1) busy = true;
        if (PON > .01 && o.ptr && n.dm < .5) { d = (n.sx - o.ptr.x) * (n.sx - o.ptr.x) + (n.sy - o.ptr.y) * (n.sy - o.ptr.y); if (d < 12100) { d = 1 - Math.sqrt(d) / 110; e = Math.max(e, .4 * d * d * PON); } }      /* 鼠标附近的点微微亮起来：离得越近越亮 */
        w = o.hl[n.id] ? (o.markMap && o.markMap[n.id] ? 1 : .55) : 0; u = ease('h:' + n.id, w, o, 9, 5); if (u !== w) busy = true;      /* 选中 / 悬停：亮起来、暗下去都有过渡 */
        node(n, q, e, o, zf, t, u);
      }

      /* 上下各一条：画面贴近顶部读数、下方那句话时淡出去，不压文字 */
      ctx.globalCompositeOperation = 'destination-out';      /* 不是刷白，是把画上去的东西擦淡：底下的背景透出来 */
      e = ctx.createLinearGradient(0, 0, 0, 122); e.addColorStop(0, 'rgba(255,255,255,1)'); e.addColorStop(.55, 'rgba(255,255,255,.88)'); e.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = e; ctx.fillRect(0, 0, W, 122);
      if (o.jump || o.reduce) BF = BOT; else if (BF !== BOT) { BF += (BOT - BF) * (1 - Math.exp(-o.dt * 6)); if (Math.abs(BOT - BF) < .5) BF = BOT; busy = true; }
      e = ctx.createLinearGradient(0, H - BF, 0, H); e.addColorStop(0, 'rgba(249,250,255,0)'); e.addColorStop(.5, 'rgba(249,250,255,.8)'); e.addColorStop(1, 'rgba(249,250,255,.99)');
      ctx.fillStyle = e; ctx.fillRect(0, H - BF, W, BF);
      ctx.globalCompositeOperation = 'source-over';
      comets(o);

      for (i = 0; i < ORDER.length; i++) { n = ORDER[i]; q = pos[n.id] || (pos[n.id] = {}); q.x = n.sx - n.fx; q.y = n.sy - n.fy; q.r = n.kind === 'core' ? .42 * K : n.px; }
      return busy;
    }
    /* arms：两根主线上的接点（从里到外）；meta：名字写在哪一侧；wide：是不是横着的；cluster：一簇点（圆桌）有多大、下钻时镜头怎么对 */
    var api = { resize: resize, frame: frame, pos: pos, chain: chain, first: FIRST, arms: SPINE, meta: METAS[RUT], wide: WIDE, cluster: function (id) { return (CLUSS[RUT] || CLUS)[id] || null; }, scale: function () { return K; },
      /* 换方向（jump：一下到位，不转）。名字写在哪一侧、圆桌那一簇多大，马上换成新方向的 */
      orient: function (wide, jump) { var t2 = wide ? 1 : 0; if (t2 === RUT) return; RU0 = RU; RUT = t2; RUA = jump ? 1 : 0; if (jump) { RU = RUT; applyRot(RU); } api.meta = METAS[RUT]; api.wide = !!wide; },
      rot: function () { return RU; }, layout: function () { return { N: N, LINKS: LINKS, META: META, CLUS: CLUS }; },
      pad: function (px) { PADR = Math.max(0, px || 0); },
      dock: function (px) { BOT = 160 + Math.max(0, px || 0); },
      len: function (a, b) { var n = chain(a, b), s = 0, j, lk; for (j = 0; j + 1 < n.length; j++) { lk = LK[n[j] + '>' + n[j + 1]]; if (lk) s += lk.L.len; } return s; },
      focusOn: function (id, k, o) { var was = FO ? FO.id : null; FO = id ? { id: id, k: k || 360, o: o || null } : null; if (was !== (id || null)) CB = 1; },
      pan: function (dx, dy) { user.rst = false; user.dx += dx; user.dy += dy; }, zoom: function (f, x, y) { user.rst = false; var z = clamp(user.z * f, .45, 3), k = z / user.z, c0 = (W - PADR) / 2; user.dx = x - c0 - (x - c0 - user.dx) * k; user.dy = y - (OY - user.dy) - (y - OY) * k; user.z = z; },
      view: function () { return { z: user.z, dx: user.dx, dy: user.dy, rst: user.rst, px: PX, py: PY }; },
      resetView: function (soft) { if (soft) user.rst = true; else { user.dx = 0; user.dy = 0; user.z = 1; user.rst = false; } },      /* soft：滑回去（下一帧起），不是一下跳回去 */
      moved: function () { return !user.rst && (user.dx !== 0 || user.dy !== 0 || user.z !== 1); } };
    return api;
  }
  return { create: create };
})();

const robotImages = Object.fromEntries(['host', 'ind', 'data', 'pol', 'risk'].map(name => [name, './images/' + name + '.webp']));
