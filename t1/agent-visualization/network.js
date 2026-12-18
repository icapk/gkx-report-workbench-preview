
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
    var TL = spec.tail || null, UMAX = 1.1;      /* TL：末端三阶段（12-15）{ review: 质量审查的 id, final: 成稿的 id }，没有就和原来一样臂的末端是报告。UMAX：一条臂最多绕到哪（1 = 150°，1.1 = 165°） */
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
    function innerSame(n, g) {      /* 同一类的资料和主线上的接点里，比它更靠里、离它最近的那个（12-15） */
      var best = null, bd = 1e9, i, q, d;
      for (i = 0; i < ORDER.length; i++) { q = ORDER[i]; if (q === n || q.arm !== n.arm || q.u > n.u - .012) continue; if (q.kind === 'tip' ? q.grp !== g : q.kind !== 'relay') continue; d = (q.x - n.x) * (q.x - n.x) + (q.y - n.y) * (q.y - n.y); if (d < bd) { bd = d; best = q; } }
      return best ? best.id : 'core';
    }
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
      var US = [], UC = [], onArm = [], seen = {}, owner = null, slot = 0, segs = {}, uRep, uLC, OUTC, KE, BOX = [], T0 = null;
      function C01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
      function Wof(u) { return u <= 1 ? .2 + .36 * u : Math.min(.95, .56 * armR(ARM.S, u) / ARM.S.r1); }      /* 资料臂在这里有多宽（主线一边） */
      function slotU(k) {      /* 第 k 份沿臂排到哪：前 24 份越往外间距越大；再往后间距固定（.46 格），臂变宽。
                                  12-15 起臂最多绕到 UMAX（165°）：排到头以后给 Infinity——不再往外长，由下面改成在已有的臂上找空处（臂变厚、变密） */
        while (US.length <= k) { j = US.length; US.push(j < 24 ? .07 + .86 * (j + .5) / 23 : US[j - 1] + Math.min(.86 / 23, .2116 / (2 * Wof(US[j - 1]) * dsdu(ARM.S, US[j - 1])))); }
        return US[k] <= UMAX ? US[k] : Infinity;
      }
      function dLoc(r) { return Math.min(.5, Math.sqrt(.0188 * r + .0374 * r * r)); }      /* 离核 r 的地方，资料之间大致隔多远 */
      function inS(x, y) {      /* 是不是在资料这一侧（离资料臂的主线比离章节臂的近） */
        var r = Math.sqrt(x * x + y * y), a = Math.atan2(y, x) * 180 / PI - (ARM.S.t0 + ARM.S.dt * Math.log(r / ARM.S.r0) / Math.log(ARM.S.r1 / ARM.S.r0));
        a = ((a % 360) + 540) % 360 - 180; return a > -75 && a < 75;
      }
      /* 先数：哪些资料沿臂排（这一类第一次出现，或者臂梢还是这一类的），章节和报告排到哪——主线要接多长由它们定 */
      SRC.forEach(function (tp, i) { if (tp.given) { onArm[i] = true; return; } onArm[i] = !seen[tp.group] || owner === tp.group; if (onArm[i]) { seen[tp.group] = 1; owner = tp.group; } });
      for (i = 0, k = 0; i < nS; i++) if (onArm[i]) k++;
      /* 章节（12-15 起）：大纲那一步章数就定了，所以按章数在臂上排开——第 1 章在 u = .2，最后一章随章数往外，最远到 UMAX（165°），不会再绕到别处去。
         6 章以内按角度均分（6 章正好和原来一样，每章 21°）；多于 6 章按弧长均分，靠核的那几章不挤；再密，外侧排成两排、小节收小（见下面） */
      uLC = nc <= 1 ? .4 : Math.min(UMAX, Math.max(.72, .2 + .7 * Math.pow((nc - 1) / 5, .75)));      /* 12-15：2～4 章也撑开到 108°，章节臂不会太短 */
      if (nc <= 6) for (i = 0; i < nc; i++) UC.push(nc <= 1 ? .4 : .2 + (uLC - .2) * i / (nc - 1));
      else (function () { var u0 = nc > 9 ? .3 : .2, st = 240, du = (uLC - u0) / st, ss = [0], s2 = 0, j2 = 0, t2, i2; for (i2 = 1; i2 <= st; i2++) { s2 += dsdu(ARM.C, u0 + du * (i2 - .5)) * du; ss.push(s2); }      /* 10 章以上第 1 章往外挪一点（u .3），靠核那一段太弯、放不下两边的小节 */
        for (i2 = 0; i2 < nc; i2++) { t2 = s2 * i2 / (nc - 1); while (j2 < st - 1 && ss[j2 + 1] < t2) j2++; UC.push(u0 + du * (j2 + C01((t2 - ss[j2]) / Math.max(1e-9, ss[j2 + 1] - ss[j2])))); } })();
      uRep = nc ? Math.round((UC[nc - 1] + Math.min(.18, 1.5 / dsdu(ARM.C, UC[nc - 1]))) * 1e6) / 1e6 : .4;
      OUTC = (function () { var p = armPt(ARM.C, .5, .1), q = armPt(ARM.C, .5, 0); return p.x * p.x + p.y * p.y > q.x * q.x + q.y * q.y ? 1 : -1; })();      /* 偏向哪边是臂的外侧 */

      add('core', 0, 0, 'core');
      spine('S', (k ? Math.min(UMAX, slotU(k - 1)) : 0) + .05); spine('C', uRep - .05);              /* 两根主线 */
      m = Math.min(spec.reqs == null ? 4 : spec.reqs, CAP.req);      /* 研究需求：贴着中间，放在两条臂的根之间空着的方向上 */
      for (k = 0; k < m; k++) { q = pol([200, 245, 350, 28, 171, 271, 9, 222][k], [.64, .64, .64, .64, .56, .72, .52, .72][k]); add('q' + (k + 1), q.x, q.y, 'req'); link('core', 'q' + (k + 1), 2); }
      add('in', -.04, 1.08, 'in'); link('core', 'in', 2);      /* 用户输入的研究需求 */
      SRC.forEach(function (tp, i) {          /* 资料：按找到的先后 */
        var best = null, bd = -1, G = segs[tp.group], u, W, j, off, q, d, n, c0x = 0, c0y = 0, m;
        if (!onArm[i]) {      /* 这一类已经不在臂梢了：贴着自己那一片往外长——在同类的点四周找空位，挑离这一片中心最近的 */
          G.forEach(function (p) { c0x += p.x; c0y += p.y; }); c0x /= G.length; c0y /= G.length; bd = 1e9;
          G.forEach(function (p, pi) {
            var d0 = dLoc(Math.sqrt(p.x * p.x + p.y * p.y)) * 1.12, j, a, x, y, need, sc;
            for (j = 0; j < 20; j++) {      /* 12-15：第一圈满了再往外找一圈（1.8 倍），同一类聚得更紧 */
              a = TAU * (j % 10 + h1(i * 5.3 + pi * 1.7)) / 10; x = p.x + Math.cos(a) * d0 * (j < 10 ? 1 : 1.8); y = p.y + Math.sin(a) * d0 * (j < 10 ? 1 : 1.8);
              if (x * x + y * y < .74 || !inS(x, y) || inBay(x, y)) continue;
              need = Math.max(.21, dLoc(Math.sqrt(x * x + y * y)) * .9); if (gap(x, y, slot ? US[slot - 1] : 0) < need * need) continue;
              sc = (x - c0x) * (x - c0x) + (y - c0y) * (y - c0y) - .02 * h1(i * 3.3 + j);
              if (sc < bd) { bd = sc; best = { x: x, y: y, u: p.u + .013 }; }
            }
          });
          if (best) { n = add(tp.id, best.x, best.y, 'tip', 'S', best.u); n.off = true; }
          else { bd = -1; owner = tp.group; }      /* 四周都满了：回到臂梢另起一段 */
        }
        if (!n && slotU(slot) === Infinity) {      /* 臂已经绕满 165°：不往外长了，在已有的臂上找最空的地方（这一类的旁边优先）——臂变厚、变密 */
          slot++; c0x = 0; c0y = 0; G = segs[tp.group] || []; G.forEach(function (p) { c0x += p.x; c0y += p.y; }); if (G.length) { c0x /= G.length; c0y /= G.length; }
          for (j = 0; j < 56; j++) {
            u = .14 + (UMAX - .14) * fr(j * .6180339887 + i * .2718); W = Wof(u) * 1.75;
            off = (j % 2 ? -1 : 1) * (.08 + (W - .08) * h1(i * 7.3 + j * 3.1 + 2)); q = armPt(ARM.S, u, off);
            if (inBay(q.x, q.y) || !inS(q.x, q.y) || q.x * q.x + q.y * q.y < .74) continue;
            d = gap(q.x, q.y) - (G.length ? .012 * Math.sqrt((q.x - c0x) * (q.x - c0x) + (q.y - c0y) * (q.y - c0y)) : 0);
            if (d > bd) { bd = d; best = q; best.u = u; }
          }
          if (!best) { best = armPt(ARM.S, UMAX * .7, 0); best.u = UMAX * .7; }
          n = add(tp.id, best.x, best.y, 'tip', 'S', best.u); n.off = true;
        }
        if (!n) {
          u = slotU(slot++); W = Wof(u); m = u <= 1 ? 14 : Math.min(26, 14 + Math.round((W - .56) * 30));
          spine('S', u + .05);      /* 臂又往外长了：主线跟着接上 */
          for (j = 0; j < m; j++) { off = (j % 2 ? -1 : 1) * (.1 + (W - .1) * h1(i * 9.1 + j * 2.7 + 1)); q = armPt(ARM.S, u, off); if (u > 1 && inBay(q.x, q.y)) continue; d = gap(q.x, q.y, u); if (d > bd) { bd = d; best = q; } }
          if (!best) best = armPt(ARM.S, u, Wof(u) * .6);
          n = add(tp.id, best.x, best.y, 'tip', 'S', u);
        }
        n.grp = tp.group; link(innerSame(n, tp.group), tp.id, 2, { dashed: !!tp.late });      /* 12-15：线 = 回到核的传导路，同一类（同一来源渠道）共用一根纤维，不同类之间不接 */
        if (!tp.given) (segs[tp.group] || (segs[tp.group] = [])).push(n);
      });
      SPINE.S.forEach(function (rid, j) { if (j < 2) return; m = nS; SRC.forEach(function (tp, i) { if (!tp.late && !N[tp.id].off && N[tp.id].u >= N[rid].u - .1 && i < m) m = i; }); FIRST[rid] = m; });
      function chOff(i, u, ds) {      /* 章节偏开主线多少：一左一右；绕过 140° 的只挂外侧，密了外侧两排。12-15：第 1 章离研究需求不到 .3 格就挂到另一侧 */
        var o = u <= .93 ? (i % 2 ? -1 : 1) * Math.min(.42, .3 + .1 * u) : OUTC * (ds < .8 && i % 2 ? .74 : Math.min(.42, .3 + .1 * u)), p = armPt(ARM.C, u, o), k;
        if (!i) for (k = 1; k <= 8; k++) if (N['q' + k] && (N['q' + k].x - p.x) * (N['q' + k].x - p.x) + (N['q' + k].y - p.y) * (N['q' + k].y - p.y) < .09) return -o;
        return o;
      }
      CH.forEach(function (c, i) {          /* 章节：挂在另一条臂的两边，一左一右；快绕到圆桌那个空当的时候（第 7 章起）只挂在外侧，里侧留给圆桌 */
        var u = UC[i], ds = i ? (u - UC[i - 1]) * dsdu(ARM.C, u) : 9, q = armPt(ARM.C, u, chOff(i, u, ds)), n = add(c.id, q.x, q.y, 'ch', 'C', u), sr = ds < .75 ? .27 : .34, par = N[inner(n, ['relay'])], a = Math.atan2(n.y - par.y, n.x - par.x), m = Math.min(c.sections, CAP.section), st = m <= 3 ? .78 : 2.2 / (m - 1), k, b;
        link(par.id, c.id, 1);
        for (k = 0; k < m; k++) { b = a + (k - (m - 1) / 2) * st * (sr < .3 ? .8 : 1); add(c.id + '.' + k, n.x + Math.cos(b) * sr, n.y + Math.sin(b) * sr, 'dot'); link(c.id, c.id + '.' + k, 2); }      /* 章节密的时候小节收小一点 */      /* 小节：贴着自己那一章往外长 */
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
        SRC.forEach(function (o2, i2) { var b = N[o2.id], e; if (i2 >= i || o2.late || o2.group !== tp.group || LK[a.id + '>' + b.id]) return;      /* 只和同一类的搭（12-15） */ e = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)); if (e < d) { d = e; q = b; } });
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
      var RAD = { core: .5, ch: .17, tip: .1, dot: .05, relay: .04, rep: .22, rv: .17, fn: .22, ext: .17, hub: .17, seat: .17, say: .1, flag: .1, req: .1, bud: .1, 'in': .1 };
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
      function lineHits(B) {      /* 这个框里压着几段线（每条线取 7 个点来看） */
        var c = 0, i, j, L, t, v, x, y;
        for (i = 0; i < LINKS.length; i++) {
          L = LINKS[i]; if (Math.max(L.x0, L.x3) < B[0] - 1 || Math.min(L.x0, L.x3) > B[2] + 1 || Math.max(L.y0, L.y3) < B[1] - 1 || Math.min(L.y0, L.y3) > B[3] + 1) continue;
          for (j = 1; j < 8; j++) { t = j / 8; v = 1 - t; x = v * v * v * L.x0 + 3 * v * v * t * L.x1 + 3 * v * t * t * L.x2 + t * t * t * L.x3; y = v * v * v * L.y0 + 3 * v * v * t * L.y1 + 3 * v * t * t * L.y2 + t * t * t * L.y3; if (x > B[0] && x < B[2] && y > B[1] && y < B[3]) c++; }
        }
        return c;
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
        for (j = 0; j < 120; j++) {      /* 12-15：多两档距离（.44、.5 格），章节密的时候不和小节挤在一起 */
          r = [.3, .34, .38, .44, .5][j % 5]; a = Math.floor(j / 5) * 15 * PI / 180; x = P0.x + Math.cos(a) * r; y = P0.y + Math.sin(a) * r;
          sc = Math.min(clr(x, y, P0), .24) - (j % 5) * .012;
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
      if (TL && TL.review) (function () {
        /* 质量审查（12-15 第三版）：图上只多这一个点。报告初稿 / 成稿是同一份报告前后两个状态（还是章节臂末端那一个点），审几轮是时间——都不另外占点。
           它挂在报告旁边，放进报告朝核那一侧的空当里（章节臂末端和资料臂根之间那块：规则四，过程里的东西放空当）。
           在报告四周 13 个方向、两档距离（.8、.95 格）里挑：不压点、不压线、不压报告自己的名字，越朝着核越好；空当里加一点分。和报告连一根线 */
        var R = N.rep, a0 = Math.atan2(-R.y, -R.x), c = Math.cos(-ROT), s = Math.sin(-ROT), best = null, bs = -1e9, n4, lb = [R.x - 42 / KE, R.y + 14 / KE, R.x + 42 / KE, R.y + 52 / KE];
        [0, 22, -22, 45, -45, 68, -68, 92, -92, 125, -125, 160, -160].forEach(function (da, k4) {
          [.8, .95].forEach(function (dd, kd) {
            var a = a0 + da * PI / 180, x = R.x + Math.cos(a) * dd, y = R.y + Math.sin(a) * dd, sc = Math.min(clr(x, y, R), .3) - k4 * .006 - kd * .012 + (inBay(x * c - y * s, x * s + y * c) ? .04 : 0);
            if (x > lb[0] - .12 && x < lb[2] + .12 && y > lb[1] - .12 && y < lb[3] + .12) sc -= .5;      /* 报告的名字在它下面 */
            BOX.forEach(function (B) { if (x > B[0] - .12 && x < B[2] + .12 && y > B[1] - .12 && y < B[3] + .12) sc -= .5; });
            if (sc > bs) { bs = sc; best = [x, y]; }
          });
        });
        n4 = add(TL.review, best[0], best[1], 'rv', 'C', R.u); n4.z = .5;
        link('rep', TL.review, 2, { k: .1 });
        (function () {      /* 它的名字（名字 + 灰色状态两行）：下面、右边、左边、上面里压得最少的 */
          var w = 64 / KE, h = 36 / KE, d0 = 18 / KE, bb = null, b2 = 1e9;
          ['', 'r', 'l', 't'].forEach(function (sd, j4) {
            var bx = sd === 'r' ? [n4.x + d0, n4.y - h / 2, n4.x + d0 + w, n4.y + h / 2] : sd === 'l' ? [n4.x - d0 - w, n4.y - h / 2, n4.x - d0, n4.y + h / 2] : sd === 't' ? [n4.x - w / 2, n4.y - d0 - h, n4.x + w / 2, n4.y - d0] : [n4.x - w / 2, n4.y + d0, n4.x + w / 2, n4.y + d0 + h], sc = hits(bx[0], bx[1], bx[2], bx[3], n4) * 10 + lineHits(bx) * 4 + j4 * .5;
            if (bx[0] < lb[2] && bx[2] > lb[0] && bx[1] < lb[3] && bx[3] > lb[1]) sc += 120;
            if (sc < b2) { b2 = sc; bb = [sd, bx]; }
          });
          if (bb[0]) META[TL.review] = { side: bb[0] };
          BOX.push(bb[1]);
        })();
      })();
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
        L.sp = (A.kind === 'core' || A.kind === 'relay' || A.kind === 'rep' || A.kind === 'rv') && (B.kind === 'relay' || B.kind === 'rep' || B.kind === 'rv' || B.kind === 'fn');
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
      tx = (x0 + x1) / 2 * .5; ty = (y0 + y1) / 2 * .5;      /* 12-15：对准外框中心和核的中间——两条臂一长一短时，核不再偏到画面一边（核在 (0, 0)） */
      function fit(pad) { return clamp(Math.min((W - 96 - pad) / (2 * Math.max(x1 - tx, tx - x0) + .7), (H - top - bot) / (2 * Math.max(y1 - ty, ty - y0) + .6)), 36, 230); }
      tk = fit(PADR);
      if (!FO && tk < (o.mode === 'done' ? 44 : 56)) {      /* 12-15：数量顶到上限，缩放不再往下掉（做的时候 56、做完 44 像素 / 格），看不全的部分镜头跟着正在做的那一块走；用户自己滚轮缩小还能看全 */
        tk = o.mode === 'done' ? 44 : 56;
        if (o.lean && o.lean.length) { q = 0; n = 0; k = 0; for (i = 0; i < o.lean.length; i++) if (N[o.lean[i]]) { q += N[o.lean[i]].x; n += N[o.lean[i]].y; k++; } if (k) { tx += (q / k - tx) * .6; ty += (n / k - ty) * .6; } }
      }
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
      var dz = 1 + n.z * .24, x = n.sx, y = n.sy, g = Math.min(1.12, q.g), al = Math.min(1, q.g) * (.58 + .42 * (n.z * .5 + .5)) * (1 - .6 * n.dm),      /* 远近拉开：近的大而亮，远的小而淡 */ st = q.st || 1, tw = .9 + .1 * Math.sin(t * 1.3 + n.ph), c, r, i, a0, a, hg, sz, va, dn;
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
        c = q.flag > .02 ? mix(hue(.7), tone(C_OR), Math.min(1, q.flag)) : hue(.7); r = 3.7 * zf * g * (1 + n.z * .1);      /* 质量审查查出问题的那一章：自己变橙，修订完淡回去 */
        blit('soft', c, x, y, r * (3.4 + 3 * lit) * tw, (.3 + .5 * lit + (st === 3 ? .1 : 0)) * al);
        if (st >= 2) blit('soft', c, x, y, r * 2, .42 * al);
        if (st === 3) spark(x, y, r * 3.1, 0, hue(.6), .4 * al * (1 - (q.ring == null ? 0 : q.ring)), .68);      /* 写完的章节：一颗带细光的小星（等进度圈淡掉才出来；报告是大的那颗） */
        blit('bead', c, x, y, r * (1.5 + .5 * lit), (st === 1 ? .8 : 1) * al);
        a = q.ring == null ? 1 : q.ring;
        if (q.prog > .004 && a > .004) { ctx.beginPath(); ctx.arc(x, y, r * 2.5 + 2, -PI / 2, -PI / 2 + TAU * Math.min(1, q.prog)); ctx.strokeStyle = rgba(st === 4 ? tone([150, 160, 180]) : c, .95 * a * a * al); ctx.lineWidth = 1; ctx.stroke(); }
        if (q.glint > .01) spark(x, y, r * (2.6 + 5 * (1 - q.glint)), 0, hue(.42), q.glint * q.glint * al, .72);      /* 刚写完的那一下：一横一竖的细光闪一下，散开、淡掉 */
      } else if (n.kind === 'rv') {  /* 质量审查：1 还没开始（淡） 2 正在审 / 修订（亮） 3 审完（带一横一竖的细光，和写完的章节一样） */
        c = hue(.62); r = 3.6 * zf * g;
        blit('soft', c, x, y, r * (3.2 + 3.2 * lit) * tw, ((st === 1 ? .14 : .3) + .5 * lit) * al);
        if (st >= 2) blit('soft', c, x, y, r * 2, .42 * al);
        if (st === 3) spark(x, y, r * 2.9, 0, hue(.6), .38 * al, .68);
        blit('bead', c, x, y, r * (1.4 + .5 * lit), (st === 1 ? .55 : 1) * al);
      } else if (n.kind === 'rep' || n.kind === 'fn') {  /* 报告：做完以后自己也发光。有末端三阶段时（12-15）它是“报告初稿”，做完以后发光的是成稿；初稿改了一版，闪一下细光 */
        c = hue(.55); dn = n.kind === 'fn' || !TL || q.st === 3 ? DN : 0;
        if (n.kind === 'fn' && st === 1) {      /* 成稿还没出：一颗很淡的小星，看得出最后会到这里 */
          r = 3 * zf * g; blit('soft', c, x, y, r * (3 + 3 * lit) * tw, (.12 + .4 * lit) * al); blit('soft', c, x, y, r * 1.2, .5 * al);
        } else {
        r = (n.kind === 'fn' ? 4.6 : 4.4) * zf * g;
        blit('soft', c, x, y, r * (4 + 3 * lit + 3 * dn) * (1 + .06 * dn * Math.sin(t * 1.6)), (.34 + .4 * lit + .3 * dn) * al);      /* 做完以后一呼一吸 */
        if (dn > .05) for (i = 0; i < 2; i++) {
          a = r * (i ? 4 : 8) * dn * (1 + .1 * Math.sin(t * 1.6 + i * 1.3)); a0 = i ? ctx.createLinearGradient(x, y - a, x, y + a) : ctx.createLinearGradient(x - a, y, x + a, y);
          a0.addColorStop(0, rgba(c, 0)); a0.addColorStop(.5, 'rgba(255,255,255,.95)'); a0.addColorStop(1, rgba(c, 0));
          ctx.beginPath(); if (i) { ctx.moveTo(x, y - a); ctx.lineTo(x, y + a); } else { ctx.moveTo(x - a, y); ctx.lineTo(x + a, y); } ctx.strokeStyle = a0; ctx.lineWidth = 1.2; ctx.stroke();
        }
        blit('bead', c, x, y, r * (1.6 + .5 * lit), al);
        if (q.glint > .01) spark(x, y, r * (2.6 + 5 * (1 - q.glint)), 0, hue(.42), q.glint * q.glint * al, .72);      /* 初稿改了一版：一横一竖的细光闪一下，散开、淡掉 */
        }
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
        e = !!(o.dash && o.dash[L.a + '>' + L.b]);      /* 还没走到的一段：虚线、不垫光 */
        if (L.sp && !e) { ctx.strokeStyle = rgba(hue((L.h0 + L.h1) / 2), .075 * d); ctx.lineWidth = L.w * lw * 4.4; ctx.stroke(); }
        g = ctx.createLinearGradient(s, u, P2[0], P2[1]); g.addColorStop(0, rgba(hue(L.h0), L.a0 * d)); g.addColorStop(1, rgba(hue(L.h0 + (L.h1 - L.h0) * L.g), (L.a0 + (L.a1 - L.a0) * L.g) * d));
        if (L.dashed || e) ctx.setLineDash([3, 4]);
        ctx.strokeStyle = g; ctx.lineWidth = L.w * lw; ctx.stroke(); if (L.dashed || e) ctx.setLineDash([]);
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
          s = smooth(f.u); col = f.or ? tone(C_OR) : hue(.42); m = 0; ctx.beginPath();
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
    var api = { resize: resize, frame: frame, pos: pos, chain: chain, first: FIRST, arms: SPINE, meta: METAS[RUT], wide: WIDE, tail: TL, cluster: function (id) { return (CLUSS[RUT] || CLUS)[id] || null; }, scale: function () { return K; },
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
