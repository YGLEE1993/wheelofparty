// Wheel of Party: everything that is drawn (moving backgrounds, charms, effects, wheel).
const TAU = Math.PI * 2, GOLD = '#f0b63c', INK = '#0b0b0d', PAPER = '#ffffff';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * k)); };
const lite = (c, k) => mix(c, '#ffffff', k), dark = (c, k) => mix(c, '#000000', k);
const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const alpha = (h, a) => `rgba(${rgb(h)},${a})`;
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const disc = (g, x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
const glow = (g, x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, alpha(c, a)); q.addColorStop(1, alpha(c, 0)); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
const unit = (W, H) => Math.max(.5, Math.min(1.25, Math.min(W / 1150, H / 800)));

/* ---------- charms ---------- */
const ART = {}; let onArt = () => { };
'star heart sparkle bolt moon butterfly bow cherry flower glass ring crown smile balloon foil pearl drop disco'.split(' ').forEach(n => { const i = new Image(); i.onload = () => { ART[n] = i; onArt(); }; i.src = `art/${n}.webp`; });
// the pointer: a sharp, folded dart that points at the winning slice
ART.arrow = (() => { const c = cv(360, 360), g = c.getContext('2d'), half = (x, a, b) => { const f = g.createLinearGradient(x, 40, 180, 340); f.addColorStop(0, a); f.addColorStop(1, b); g.fillStyle = f; }; g.beginPath(); g.moveTo(180, 350); g.quadraticCurveTo(174, 344, 168, 330); g.lineTo(62, 92); g.quadraticCurveTo(44, 38, 100, 46); g.quadraticCurveTo(180, 66, 260, 46); g.quadraticCurveTo(316, 38, 298, 92); g.lineTo(192, 330); g.quadraticCurveTo(186, 344, 180, 350); g.closePath(); g.save(); g.clip(); half(60, '#ffffff', '#a9aebb'); g.fillRect(0, 0, 180, 360); half(300, '#8b91a0', '#4a4f5c'); g.fillRect(180, 0, 180, 360); g.restore(); return c; })();
const artCache = new Map();
// balloons: light, see-through, with a soft inner glow and a real-looking shine
const drawn = { balloon: g => { g.beginPath(); g.moveTo(180, 268); g.bezierCurveTo(118, 246, 84, 186, 84, 134); g.bezierCurveTo(84, 74, 126, 34, 180, 34); g.bezierCurveTo(234, 34, 276, 74, 276, 134); g.bezierCurveTo(276, 186, 242, 246, 180, 268); }, foil: g => { g.beginPath(); g.moveTo(180, 292); g.bezierCurveTo(150, 250, 52, 206, 50, 126); g.bezierCurveTo(50, 72, 88, 44, 122, 46); g.bezierCurveTo(152, 48, 172, 68, 180, 92); g.bezierCurveTo(188, 68, 208, 48, 238, 46); g.bezierCurveTo(272, 44, 310, 72, 310, 126); g.bezierCurveTo(308, 206, 210, 250, 180, 292); } };
function airy(n, c) {
  const o = cv(360, 360), g = o.getContext('2d'), path = drawn[n], by = n === 'foil' ? 290 : 266, soft = (x, y, rx, ry, a, col, al) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(1, ry / rx); glow(g, 0, 0, rx, col, al); g.restore(); };
  const L = lite(c, .3); g.save(); g.shadowColor = alpha(dark(c, .55), .2); g.shadowBlur = 22; g.shadowOffsetY = 10; path(g); const b = g.createRadialGradient(150, 104, 8, 184, 160, 158); b.addColorStop(0, alpha(lite(c, .86), .92)); b.addColorStop(.42, alpha(lite(c, .46), .84)); b.addColorStop(.8, alpha(mix(L, c, .35), .88)); b.addColorStop(1, alpha(mix(L, dark(c, .12), .5), .92)); g.fillStyle = b; g.fill(); g.restore();
  g.save(); path(g); g.clip(); soft(228, 214, 92, 70, -.7, lite(c, .75), .55); soft(180, 60, 110, 34, 0, '#ffffff', .22); g.lineWidth = 9; g.strokeStyle = alpha('#ffffff', .2); path(g); g.stroke(); g.lineWidth = 3; g.strokeStyle = alpha('#ffffff', .4); path(g); g.stroke();
  const [hx, hy] = n === 'foil' ? [106, 98] : [132, 96]; soft(hx, hy, 40, 20, -.95, '#ffffff', .95); soft(hx, hy, 24, 9, -.95, '#ffffff', 1); soft(hx - 14, hy + 46, 11, 7, -1.2, '#ffffff', .7); if (n === 'foil') soft(232, 86, 26, 11, .6, '#ffffff', .6); g.restore();
  g.fillStyle = alpha(mix(L, dark(c, .12), .4), .95); g.beginPath(); g.moveTo(180, by - 2); g.lineTo(168, by + 15); g.quadraticCurveTo(180, by + 10, 192, by + 15); g.closePath(); g.fill(); return o;
}
// the mirror ball is drawn live, so its tiles catch the light as it turns; art/disco.webp is the still version
const ball = (() => {
  let c, g, U; const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', FS = `precision highp float;uniform float R,T;uniform vec3 A,B;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 sph(float la,float lo){return vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));}
vec3 tip(vec3 v,float a){float s=sin(a),k=cos(a);return vec3(v.x,v.y*k-v.z*s,v.y*s+v.z*k);}
vec3 room(vec3 r){float y=r.y;vec3 c=mix(vec3(.36,.37,.45),vec3(.80,.82,.89),smoothstep(-.9,.6,y));
  c+=vec3(1.)*smoothstep(.80,.93,dot(r,normalize(vec3(-.62,.62,.48))))*.95;
  c+=vec3(1.)*smoothstep(.90,.97,dot(r,normalize(vec3(.78,.2,.58))))*.6;
  c=mix(c,A*1.08,smoothstep(.62,.97,dot(r,normalize(vec3(-.8,-.35,.5))))*.72);
  c=mix(c,B*1.08,smoothstep(.66,.97,dot(r,normalize(vec3(.55,-.55,.62))))*.72);
  c=mix(c,A*1.1,smoothstep(.8,.97,dot(r,normalize(vec3(.35,.9,.1))))*.4);return c;}
vec4 px(vec2 p){float rr=length(p-vec2(0.,-.05))/.88;
  if(rr>1.){vec2 q=p-vec2(0.,.875);float w=.11-.02*step(.03,q.y);if(abs(q.x)<w&&q.y>-.08&&q.y<.055){float x=q.x/w;float l=.35+.55*smoothstep(.75,.2,abs(x+.35))+.3*smoothstep(.25,.05,abs(x-.6));return vec4(vec3(l,l,l*1.03)*(.8+.2*step(.03,q.y)),1.);}
    float o=abs(length(p-vec2(0.,.955))-.03);return o<.0105?vec4(vec3(.82,.83,.87),1.):vec4(0.);}
  vec2 q=(p-vec2(0.,-.05))/.88;vec3 n0=vec3(q,sqrt(max(0.,1.-rr*rr))),n=tip(n0,-.2);
  const float K=25.;float la=asin(clamp(n.y,-1.,1.)),v=(la/3.14159+.5)*K,row=floor(v),lc=((row+.5)/K-.5)*3.14159,m=max(4.,floor(2.*K*cos(lc)+.5)),lo=atan(n.x,n.z)-T,u=lo/6.28318*m,col=floor(u),cc=(col+.5)/m*6.28318+T;
  vec2 id=vec2(row,mod(col,m));float r1=h(id+3.),r2=h(id+41.);
  vec3 t=normalize(mix(sph(lc+(r1-.5)*.24,cc+(r2-.5)*.24),n,.22));t=tip(t,.2);vec3 r=reflect(vec3(0.,0.,-1.),t);
  vec3 c=room(r)*(.58+.66*h(id+17.));float f=dot(t,normalize(vec3(-.42,.52,.74)));c+=pow(max(f,0.),70.)*1.1;
  vec2 e=vec2(fract(u),fract(v)),d=min(e,1.-e);d.x*=cos(lc)*2.*K/m;float grout=smoothstep(.0,.075,min(d.x,d.y));
  c+=.22*smoothstep(.2,.09,min(e.x,1.-e.y))*n0.z;c*=.94+.12*(e.y-e.x);
  c=mix(vec3(.24,.24,.31),c,grout);c*=mix(.62,1.,smoothstep(0.,.5,n0.z));c+=(A*.5+.5)*pow(1.-n0.z,4.)*.3;return vec4(c,1.);}
void main(){vec4 s=vec4(0.);for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec4 k=px(((gl_FragCoord.xy+(vec2(float(i),float(j))-1.)/3.)/R*2.-1.));s+=vec4(clamp(k.rgb,0.,1.)*k.a,k.a);}gl_FragColor=s/9.;}`;
  const init = () => { c = cv(400, 400); g = c.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!g) return; const p = g.createProgram(); for (const [k, x] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const s = g.createShader(k); g.shaderSource(s, x); g.compileShader(s); g.attachShader(p, s); } g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error('mirror ball', g.getProgramInfoLog(p)); g = null; return; } g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(p, 'a'), 2, g.FLOAT, false, 0, 0); U = k => g.getUniformLocation(p, k); };
  return (px, turn, a, b) => { if (c === undefined) init(); if (!g || g.isContextLost()) return null; const n = Math.round(Math.min(400, Math.max(64, px))); if (c.width !== n) c.width = c.height = n; g.viewport(0, 0, n, n); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform1f(U('R'), n); g.uniform1f(U('T'), turn); g.uniform3fv(U('A'), rgb(a).map(v => v / 255)); g.uniform3fv(U('B'), rgb(b).map(v => v / 255)); g.drawArrays(g.TRIANGLES, 0, 3); return c; };
})();
const thread = (g, x, y, L, t, w = 1) => { g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); for (let i = 1; i <= 14; i++) { const k = i / 14; g.lineTo(x + Math.sin(k * 5 + t * 1.1) * L * .075 * k, y + L * k); } g.stroke(); };
function charm(n, c) { // a finished picture, colored if asked, with a soft shadow
  const k = n + (c || ''); if (artCache.has(k)) return artCache.get(k); if (drawn[n]) { const o = airy(n, c || '#e9ecf4'); if (artCache.size > 160) artCache.clear(); artCache.set(k, o); return o; } if (!ART[n]) return null;
  const a = cv(320, 320), g = a.getContext('2d'); if (c) { g.fillStyle = c; g.fillRect(0, 0, 320, 320); g.globalCompositeOperation = 'hard-light'; } g.drawImage(ART[n], 0, 0, 320, 320);
  if (c) { g.globalCompositeOperation = 'destination-in'; g.drawImage(ART[n], 0, 0, 320, 320); if (n === 'flower') { g.globalCompositeOperation = 'source-over'; g.save(); g.beginPath(); g.arc(160, 160, 44, 0, TAU); g.clip(); g.drawImage(ART[n], 0, 0, 320, 320); g.restore(); } }
  const o = cv(360, 360), q = o.getContext('2d'); q.shadowColor = 'rgba(0,0,0,.22)'; q.shadowBlur = 20; q.shadowOffsetY = 10; q.drawImage(a, 20, 16); if (artCache.size > 160) artCache.clear(); artCache.set(k, o); return o;
}
const put = (g, n, c, x, y, s, rot = 0) => { const i = charm(n, c); if (!i) return; g.save(); g.translate(x, y); if (rot) g.rotate(rot); const z = s * 1.125; g.drawImage(i, -z / 2, -z / 2, z, z); g.restore(); };
const O = (id, name, fin, how = 'float', art = id) => ({ id, name, fin, how, art });
const OBJECTS = [O('star', 'Star', 'chrome'), O('disco', 'Disco ball', '', 'hang'), O('ceiling', 'Balloons', 'theme', 'top', 'balloon'), O('garland', 'Star garland', 'chrome', 'garland', 'star'), O('chain', 'Paper chain', 'theme', 'chain'), O('lantern', 'Paper lantern', 'theme', 'lantern'), O('heart', 'Heart', 'chrome'), O('foil', 'Heart balloon', 'theme'), O('bow', 'Bow', 'theme'), O('cherry', 'Cherries', ''), O('sparkle', 'Sparkle', 'chrome'), O('butterfly', 'Butterfly', 'chrome'), O('flower', 'Flower', 'theme'), O('glass', 'Martini', ''), O('ring', 'Gem ring', 'chrome'), O('pearls', 'Pearls', '', 'pearls', 'pearl'), O('smile', 'Smiley', ''), O('crown', 'Crown', 'chrome'), O('bolt', 'Bolt', 'chrome'), O('moon', 'Moon', 'chrome')];
// where objects go: each one takes the roomiest open spot around the wheel, big and small mixed, left and right kept in balance
const SIZES = [1.12, .84, .66, 1, .54, .76, .46, .92, .6, .5, .7, .44];
const layouts = new Map();
function arrange(W, H, S, room) {
  const u = Math.max(.46, unit(W, H)), R = room || { cx: W / 2, cy: H * .54, r: Math.min(W, H) * .4, boxes: [] }, on = OBJECTS.filter(o => S.obj[o.id]);
  const key = [W, H, R.cx, R.cy, R.r, R.boxes, JSON.stringify(on.map(o => [o.id, S.obj[o.id][0], S.obj[o.id][1]]))].join('|'); if (layouts.has(key)) return layouts.get(key);
  const boxes = R.boxes.map(b => [...b]), out = {}, put = [], q = rng(11), gap = 15 * u, step = Math.max(6, Math.min(16, W / 80)); let bal = 0;
  for (const o of on) { const [n, z] = S.obj[o.id]; if (o.how === 'top') boxes.push([0, 0, W, 96 * u * z * (.5 + Math.max(0, Math.ceil(n * .7) - 1) * .55 + .3)]); if (o.how === 'pearls') boxes.push([0, 0, W, (40 + n * 38) * u]); }
  const place = (id, size, hang) => {
    for (let k = 1; k > .3; k *= .86) { const rad = size * k / 2; let best = null, top = -1e9;
      for (let y = rad + gap; y < (hang ? H * .62 : H - rad - gap); y += step) for (let x = rad + gap * .8; x < W - rad - gap * .8; x += step) {
        const w = Math.hypot(x - R.cx, y - R.cy) - R.r - rad; if (w < gap) continue; let ok = true;
        for (const [a, b, c, d] of boxes) if (Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d)) < rad + gap * .6) { ok = false; break; } if (!ok) continue;
        let near = 230 * u; for (const p of put) { const d = Math.hypot(x - p.x, y - p.y) - rad - p.r; if (d < near) near = d; if (hang && p.hang && Math.abs(x - p.x) < rad + p.r) near -= 60 * u; } if (near < gap) continue;
        const side = (x - R.cx) / (W / 2), v = near - Math.sign(bal) * Math.sign(side) * Math.min(1, Math.abs(side) * 4) * Math.min(150, Math.abs(bal) * 1.3) * u - w * .1 - (hang ? Math.abs(y / H - .36) * 160 * u : 0) + q() * 12 * u; if (v > top) { top = v; best = { x, y, r: rad, k, hang }; }
      }
      if (best) { put.push(best); bal += Math.sign(best.x - R.cx) * rad / u; out[id] = best; return; } }
  };
  for (const o of on) if (o.how === 'hang' || o.how === 'lantern') for (let i = 0; i < S.obj[o.id][0]; i++) place(o.id + i, (o.how === 'hang' ? 170 : 128) * u * S.obj[o.id][1] * [1, .72, .5, .6, .42][i], true);
  const F = on.filter(o => o.how === 'float'); let i = 0; for (let n = 0; n < 10; n++) for (const o of F) if (n < S.obj[o.id][0] * 2) place(o.id + n, 124 * u * S.obj[o.id][1] * SIZES[i++ % SIZES.length] * .9);
  if (layouts.size > 60) layouts.clear(); layouts.set(key, out); return out;
}
const glide = {}; // when the room changes, objects drift to their new spot instead of jumping
const spotOf = (id, p, still) => { if (still) return p; const g = glide[id] ||= { ...p }; for (const k of ['x', 'y', 'r']) g[k] += (p[k] - g[k]) * .09; return g; };
// soft versions of the wheel colors, so balloons, bows and flowers never look heavy
const pastel = C => { const l = C.filter(c => lum(c) > .06).map(c => lum(c) > .75 ? c : lite(c, .22)); return l.length ? l : C.map(c => lite(c, .5)); };
const finish = (o, f, C, i) => Array.isArray(f) && o.fin ? f[i % f.length] : !o.fin || (f === 'chrome' && o.fin === 'chrome') ? null : f === 'chrome' ? '#dfe4ee' : f === 'gold' ? (drawn[o.art] ? '#f0c56a' : '#d99a1e') : C[i % C.length];
// paper chains and lanterns are drawn once per size and color, then only sway
const paperCache = new Map(), paperCols = (f, C) => Array.isArray(f) ? f : f === 'chrome' ? ['#e6e9f0', '#c3c8d4', '#f6f7fa'] : f === 'gold' ? ['#f2cd7c', '#dba53c', '#fbe6b4'] : C;
const cached = (k, w, h, S, draw) => { let o = paperCache.get(k); if (!o) { o = cv(w * S, h * S); draw(o.getContext('2d')); if (paperCache.size > 24) paperCache.clear(); paperCache.set(k, o); } return o; };
const CHAINS = [[-.03, .17, .5, -.02, .09], [.46, -.03, 1.03, .2, .08], [-.03, .33, .27, -.03, .06], [.72, -.03, 1.03, .4, .06], [.16, -.03, .84, -.03, .1]]; // from x, y to x, y, and how deep each one hangs
const born = {}; // when each object was added, so it can ease in
const ease = x => 1 - (1 - Math.min(1, Math.max(0, x))) ** 4;
const glint = (g, x, y, s, a) => { if (a <= 0) return; g.save(); g.translate(x, y); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, s * .8, '#ffffff', .5 * a); g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); for (let k = 0; k < 8; k++) { const q = k * TAU / 8, w = k % 2 ? s * .07 : s; g.lineTo(Math.sin(q) * w, Math.cos(q) * w); } g.fill(); g.restore(); };

function paintObjects(g, W, H, t, S, still, room) {
  const u = Math.max(.46, unit(W, H)), C = pastel(S.wheel), on = OBJECTS.filter(o => S.obj[o.id]), P = arrange(W, H, S, room); if (!still) { for (const k in born) if (!S.obj[k]) delete born[k]; for (const k in glide) if (!P[k]) delete glide[k]; } const spots = (o, n) => Array.from({ length: n }, (_, i) => P[o.id + i] && spotOf(o.id + i, P[o.id + i], still)).map((p, i) => p && { ...p, i }).filter(Boolean);
  const grow = id => still ? 1 : ease((performance.now() - (born[id] ||= performance.now())) / 700);
  for (const o of on) {
    const [n, s, f = o.fin] = S.obj[o.id], e = grow(o.id); g.save(); g.globalAlpha = e;
    if (o.how === 'pearls') { const m = Math.max(2, Math.round(W / (430 * u))), r = 14 * u * s; for (let k = 0; k < n; k++) for (let i = 0; i < m; i++) { const a = W * i / m, b = W * (i + 1) / m, sw = Math.sin(t * .6 + k + i) * 2.5; for (let x = a; x < b; x += r * .94) { const z = (x - a) / (b - a) * 2 - 1; put(g, 'pearl', null, x + sw * (1 - z * z), 3 - (1 - e) * 40 + (46 + k * 38) * u * (1 - z * z), r); } } }
    if (o.how === 'garland') { const m = Math.max(4, Math.round(W / (190 * u))) + n - 2, r = rng(21); for (let i = 0; i < m; i++) { let x = W * (i + .5) / m + (r() - .5) * 20; if (S.obj.disco) for (const b of spots({ id: 'disco' }, S.obj.disco[0])) { const gap = b.r + 22 * u, d = x - b.x; if (Math.abs(d) < gap) x = b.x + (d < 0 ? -1 : 1) * gap; } const c = Math.abs(x / W - .5) * 2, L = H * (.1 + c * .34 + r() * .1) * e, sw = Math.sin(t * .5 + i * 1.7) * .018; g.save(); g.translate(x, 0); g.rotate(sw); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, L); g.stroke(); for (let y = 26 * u + r() * 34, k = 0; y < L + 8; y += (62 + r() * 24) * u * s, k++) { const q = Math.cos(t * .55 + k * 1.9 + i); g.save(); g.translate(0, y); g.scale(Math.max(.14, Math.abs(q)), 1); put(g, 'star', finish(o, f, C, i + k), 0, 0, (k % 3 ? 24 : 38) * u * s); g.restore(); } g.restore(); } }
    if (o.how === 'chain') { const S0 = g.getTransform().a || 1, h = Math.min(H, 620 * u + 90), cols = paperCols(f, C), l = 44 * u * s; CHAINS.slice(0, n).forEach(([x0, y0, x1, y1, sag], i) => { const im = cached(['c', i, W, H, S0, l, cols].join(), W, h, S0, z => chain(z, S0, swag(W * x0, h * y0 * 1.15, W * x1, h * y1 * 1.15, h * sag * 1.5), l * (i % 2 ? .94 : 1), cols, { seed: 7 + i * 6 })); g.drawImage(im, Math.sin(t * .4 + i * 2) * 2.5 * u, Math.sin(t * .55 + i * 1.6) * 2.5 * u - (1 - e) * h * .6, W, h); }); }
    if (o.how === 'lantern') { const S0 = g.getTransform().a || 1, cols = paperCols(f, C); spots(o, n).forEach(({ x, y, r: rad, i }) => { const r = Math.round(rad * .97), d = r * 2.9, im = cached(['l', r, S0, cols[i % cols.length]].join(), d, d, S0, z => lantern(z, S0, d / 2, d / 2, r, cols[i % cols.length], d / 2 - r)), Y = y * e; g.save(); g.translate(x, 0); g.rotate(Math.sin(t * .45 + i * 2) * .02); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, Y - r); g.stroke(); g.drawImage(im, -d / 2, Y - d / 2, d, d); g.restore(); }); }
    if (o.how === 'top') { const r = rng(31), z = 96 * u * s, rows = Math.max(1, Math.ceil(n * .7)); for (let k = rows - 1; k >= 0; k--) for (let i = 0, x = (k % 2) * z * .4 - z * .05; x < W + z * .5; x += z * .78, i++) { const c = C[Math.floor(r() * C.length)], q = r(), y = z * .05 + k * z * .55 + q * z * .32 - (1 - e) * z * 2 + Math.sin(t * .7 + i * 1.3 + k) * 3 * u, X = x + Math.sin(t * .45 + i * 2.1) * 3 * u, w = z * (.86 + r() * .3); if (r() > .45) thread(g, X, y + w * .4, (46 + q * 120) * u, t + i, 1); put(g, 'balloon', finish(o, f, C, i) || c, X, y, w, Math.sin(t * .5 + i * 1.3 + k) * .05); } }
    if (o.how === 'hang') spots(o, n).forEach(({ x, y, r, i }) => { const z = r * 2, sw = Math.sin(t * .5 + i * 2) * .025, Y = y * e; g.save(); g.translate(x, 0); g.rotate(sw); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, Y - z * .48); g.stroke(); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, Y, z * .95, lite(C[0], .3), .16); g.restore(); const live = still ? null : ball(z * (g.getTransform().a || 1), t * (i % 2 ? -.22 : .26) + i * 1.7, C[0], C[1 % C.length]); if (live) { glow(g, 0, Y + z * .08, z * .62, '#0a0610', .2); g.drawImage(live, -z / 2, Y - z / 2, z, z); } else put(g, 'disco', null, 0, Y, z); for (let q = 0; q < 3; q++) glint(g, Math.cos(q * 2.3 + 1) * z * .27, Y + Math.sin(q * 2.9) * z * .27, z * .13, Math.max(0, Math.sin(t * 1.3 + q * 2.1 + i)) ** 6); g.restore(); });
    g.restore();
  }
  let at = 0; for (const o of on.filter(o => o.how === 'float')) for (const { x, y, r, i: j } of spots(o, S.obj[o.id][0] * 2)) {
    const n = at++, i = j * 3 + n, [, , f = o.fin] = S.obj[o.id], e = grow(o.id), z = r * 2 / .9 * (.7 + .3 * e), X = x + Math.cos(t * .29 + i * 2) * 6 * u, Y = y + Math.sin(t * .43 + i * 1.7) * 8 * u, a = Math.sin(t * .24 + i * 2.6) * .12 + (i % 5 - 2) * .07;
    g.save(); g.globalAlpha = e; if (o.art === 'foil') thread(g, X, Y + z * .32, z * .8, t + i, 1); g.translate(X, Y); g.rotate(a); g.scale(.93 + .07 * Math.cos(t * .5 + i * 1.9), 1); put(g, o.art, finish(o, f, C, n), 0, 0, z); if (o.fin === 'chrome') glint(g, -z * .13, -z * .16, z * .2, Math.max(0, Math.sin(t * .55 + i * 1.7)) ** 14); g.restore();
  }
}

/* ---------- effects ---------- */
const EFFECTS = [['none', 'None', ''], ['glitter', 'Glitter', 'Party'], ['confetti', 'Confetti', 'Party'], ['spots', 'Disco lights', 'Party'], ['balloons', 'Balloons', 'Party'], ['fireworks', 'Fireworks', 'Party'], ['stars', 'Chrome stars', 'Cute'], ['hearts', 'Hearts', 'Cute'], ['petals', 'Petals', 'Cute'], ['bubbles', 'Bubbles', 'Soft'], ['dust', 'Gold dust', 'Soft'], ['grain', 'Film grain', 'Soft'], ['snow', 'Snow', 'Seasonal']].map(([id, name, tag]) => ({ id, name, tag }));
let grainTile;
function paintEffect(g, W, H, t, id, C, dens = 1, big = 0) { // big: larger pieces, for the small preview circles
  if (id === 'none') return; const r = rng(77), area = Math.min(1.4, W * H / 9e5) * dens, wrap = (v, m) => ((v % m) + m) % m;
  if (id === 'spots') { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 54 * area; i++) { const a = r() * TAU + t * .16, d = (.12 + r() * .88) * Math.hypot(W, H) * .6, s = 5 + d * .02; g.save(); g.translate(W / 2 + Math.cos(a) * d, H * .42 + Math.sin(a) * d * .8); g.rotate(a); g.scale(1.7, 1); glow(g, 0, 0, s, i % 3 ? '#ffffff' : lite(C[i % C.length], .2), .42); g.restore(); } g.restore(); return; }
  if (id === 'grain') { if (!grainTile) { grainTile = cv(220, 220); const q = grainTile.getContext('2d'), z = rng(5); for (let i = 0; i < 12000; i++) { q.fillStyle = z() < .5 ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.12)'; q.fillRect(z() * 220, z() * 220, 1.1, 1.1); } } const f = Math.floor(t * 12); for (let x = -(f * 73 % 220); x < W; x += 220) for (let y = -(f * 41 % 220); y < H; y += 220) g.drawImage(grainTile, x, y); return; }
  if (id === 'fireworks') { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const T = t * .34 + i * .25, p = T % 1, z = rng(Math.floor(T) * 9 + i * 77), x = W * (.08 + z() * .84), y = H * (.08 + z() * .42), c = z() < .5 ? '#ffc861' : lite(C[Math.floor(z() * C.length)], .25), rad = (120 + z() * 130) * unit(W, H), e = 1 - (1 - p) ** 4, f = (1 - p) ** 1.3; glow(g, x, y, rad * (.3 + e), c, .22 * f); for (let k = 0; k < 90; k++) { const a = z() * TAU, v = (.35 + z() * .65) * rad; for (let j = 0; j < 3; j++) { const q = Math.max(0, e - j * .045), X = x + Math.cos(a) * v * q, Y = y + Math.sin(a) * v * q + p * p * 70; disc(g, X, Y, (1.7 - j * .45) * (.5 + f), alpha(j ? c : '#ffffff', f * (1 - j * .28) * (p > .5 ? .5 + .5 * Math.sin(t * 40 + k) : 1))); } } } g.restore(); return; }
  // three depths: far things are smaller, slower and fainter
  const u = big || Math.max(.55, unit(W, H)), P = pastel(C), n = big ? dens : Math.max({ balloons: 8, hearts: 8, stars: 7, bubbles: 9, petals: 10 }[id] || 20, Math.round({ confetti: 80, glitter: 90, balloons: 11, hearts: 14, bubbles: 20, petals: 26, stars: 14, snow: 120, dust: 80 }[id] * area)), up = 'balloons bubbles hearts dust'.includes(id);
  for (let i = 0; i < n; i++) {
    const a = r(), b = r(), v = r(), dp = (i % 3) / 2, z = .62 + dp * .5, c = P[i % P.length], speed = { confetti: 58, snow: 30, petals: 30, hearts: 24, stars: 22, balloons: 26, bubbles: 22, dust: 8 }[id] * (.55 + dp * .5 + v * .25) * Math.max(.7, u) || 0, M = big ? 20 : 110;
    const y = up ? H + M - wrap(b * (H + M * 2) + t * speed, H + M * 2) : wrap(b * (H + M * 2) + t * speed, H + M * 2) - M, sway = Math.sin(t * (.35 + v * .3) + i * 2.1), x = wrap(a * (W + 80) + sway * (id === 'petals' ? 46 : 18) * u, W + 80) - 40;
    g.save(); g.globalAlpha = (id === 'balloons' ? .78 + dp * .22 : .55 + dp * .45) * (id === 'balloons' || id === 'hearts' ? 1 : big ? 1 : Math.min(1, Math.max(0, (up ? y + 40 : H + 40 - y) / 160))); g.translate(x, y);
    if (id === 'confetti') { const q = t * (1.2 + v * 1.6) + i, w = (4 + v * 4) * z * u * 1.3; g.rotate(Math.sin(q * .6) * .9 + i); g.scale(1, Math.cos(q)); g.fillStyle = Math.cos(q) > 0 ? c : dark(c, .16); if (i % 4 === 0) disc(g, 0, 0, w * .62, g.fillStyle); else { g.beginPath(); g.moveTo(-w, -w * .5); g.quadraticCurveTo(0, -w * .85, w, -w * .5); g.lineTo(w, w * .5); g.quadraticCurveTo(0, w * .15, -w, w * .5); g.fill(); } }
    else if (id === 'glitter') { const q = Math.max(0, Math.sin(t * (.7 + v) + i * 2.4)) ** 2; glint(g, 0, 0, (3 + v * v * 13) * u * (.6 + q * .5), q); }
    else if (id === 'dust') { const q = .5 + .5 * Math.sin(t * (.6 + v * .7) + i); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, (2.5 + v * v * 16) * u, i % 4 ? '#ffbf6e' : '#fff0c8', .16 + q * .36); }
    else if (id === 'balloons') { const s = (78 + v * 44) * z * u; g.rotate(sway * .07); thread(g, 0, s * .4, s * .9, t + i, 1); put(g, 'balloon', c, 0, 0, s); }
    else if (id === 'hearts') { g.rotate(sway * .16); put(g, 'foil', c, 0, 0, (30 + v * 36) * z * u); }
    else if (id === 'stars') { const s = (18 + v * 26) * z * u; g.rotate(sway * .5 + i); g.scale(Math.max(.2, Math.abs(Math.cos(t * .5 + i))), 1); put(g, 'star', null, 0, 0, s); }
    else if (id === 'petals') { const s = (9 + v * 8) * z * u * 1.3, q = t * (.6 + v * .5) + i, col = i % 3 ? '#ffd3de' : lite(c, .55); g.rotate(q * .5 + sway); g.scale(1, .45 + .55 * Math.abs(Math.cos(q * .8))); const f = g.createLinearGradient(0, -s, 0, s); f.addColorStop(0, alpha(lite(col, .6), .95)); f.addColorStop(1, alpha(mix(col, '#f27a9c', .25), .9)); g.fillStyle = f; g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.05, s * .2, -s * .75, -s, -s * .14, -s * .92); g.lineTo(0, -s * .74); g.lineTo(s * .14, -s * .92); g.bezierCurveTo(s * .75, -s, s * 1.05, s * .2, 0, s); g.fill(); }
    else if (id === 'bubbles') { const s = (12 + v * 26) * z * u, q = g.createRadialGradient(0, 0, s * .55, 0, 0, s); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.78, alpha(lite(c, .4), .16)); q.addColorStop(.93, 'rgba(214,232,255,.4)'); q.addColorStop(1, 'rgba(255,255,255,.7)'); disc(g, 0, 0, s, q); g.save(); g.rotate(-.8); g.scale(1, .5); glow(g, 0, -s * 1.2, s * .36, '#ffffff', .95); g.restore(); glow(g, s * .4, s * .45, s * .22, lite(c, .5), .6); }
    else glow(g, 0, 0, (1.8 + v * v * 6) * z * 1.3, '#ffffff', .95);
    g.restore();
  }
}

/* ---------- wheel ---------- */
const readable = c => lum(c) > .32 ? INK : '#ffffff', UI = 'Archivo, system-ui, sans-serif';
const RIMS = { chrome: ['#fdfdfe', '#8b8d92', '#17171a', '#d9dade', '#ffffff', '#5d5f64', '#0d0d0f', '#c4c6ca', '#ffffff', '#77797e', '#1c1c1f', '#eceded', '#fdfdfe'], black: ['#4a4a50', '#0b0b0d', '#0b0b0d', '#2a2a2e', '#77777e', '#0b0b0d', '#0b0b0d', '#333338', '#5b5b62', '#0b0b0d', '#0b0b0d', '#222226', '#4a4a50'], gold: ['#fff3c9', '#c98d1d', '#5d3805', '#f0c04c', '#fff6d8', '#a56c10', '#4a2b03', '#e3ad38', '#fff3c9', '#b87c16', '#6a4207', '#f6d377', '#fff3c9'], white: ['#ffffff', '#e4e4e8', '#cfcfd6', '#f4f4f6', '#ffffff', '#dadae0', '#c8c8d0', '#f0f0f3', '#ffffff', '#dedee4', '#d0d0d8', '#f6f6f8', '#ffffff'] };
// the rim and pointer are made of the same stuff as the theme: folded paper, satin ribbon, foil, glitter, mirror tiles, cord, wax, bulbs or glass
const STUFF = { collage: 'paper', paper: 'paper', hills: 'paper', silk: 'satin', drape: 'satin', foil: 'foil', glitter: 'glitter', stars: 'glitter', disco: 'mirror', stripe: 'cord', bokeh: 'bulbs' };
// polished gold and silver, from deepest shade to brightest light
const LEAF = { gold: ['#3a1f02', '#7f4a0a', '#b87a18', '#dba63a', '#f6d77c', '#fff3c4', '#fffdf4'], silver: ['#1f2228', '#565c68', '#8b919d', '#b7bcc6', '#dde0e6', '#f6f7fa', '#ffffff'] };
const tone = (l, v) => { v = Math.max(0, Math.min(.9999, v)) * (l.length - 1); const i = Math.floor(v); return mix(l[i], l[i + 1], v - i); };
const SHEEN = [.95, .74, .5, .3, .46, .66, .52, .28, .2, .42, .98, .7, .44, .3, .5, .72, .56, .34, .24, .5, .95]; // light and dark around a turned metal ring
const one = c => Array.isArray(c) ? c[0] : c;
function rimOf(S) {
  if (S.rim[0] === '#') { const c = S.rim; return { m: 'metal', cols: [dark(c, .8), dark(c, .52), dark(c, .22), c, lite(c, .4), lite(c, .78), lite(c, .96)] }; } // your own color, as polished metal
  if (LEAF[S.rim]) return { m: 'metal', cols: LEAF[S.rim] };
  if (RIMS[S.rim]) return { stops: RIMS[S.rim], tint: { gold: '#d99a1e', black: '#26262b', white: '#eceaf0' }[S.rim] };
  const b = byId[S.bg.id] || S.bg, day = b.mode === 'light', c = b.c || S.wheel; if (b.kind === 'home' || b.kind === 'lights') return { m: 'metal', cols: LEAF.silver }; if (b.id === 'chrome') return { stops: RIMS.chrome };
  const m = b.id === 'candlelight' ? 'wax' : STUFF[b.kind] || 'glass';
  const cols = m === 'wax' ? ['#f7a3ac', '#fff1e0'] : m === 'bulbs' ? ['#4a1512', '#ffd58a'] : m === 'cord' ? [c[0], c[1]] : m === 'mirror' ? ['#8f9ac8', '#f4f6ff', '#f0b3dc'] : m === 'foil' ? [c[1], c[3], c[0]] : m === 'glitter' ? [b.kind === 'stars' ? '#33408c' : c[1], c[3], c[2]] : m === 'satin' ? [day ? c[1] : lite(c[1], .1), c[2]] : m === 'paper' ? (b.art?.s === 'chains' ? b.art.cols : [b.art ? one(b.art.cols[0]) : c[day ? 2 : 1]]) : [day ? c[1] : lite(c[2], .08)];
  return { m, cols };
}
const tube = (g, r, R, k = 1) => { const q = g.createRadialGradient(0, 0, r, 0, 0, R); [[0, 0, .42], [.22, 0, .08], [.5, 1, .1], [.66, 1, .42], [.8, 1, .08], [1, 0, .4]].forEach(([p, w, a]) => q.addColorStop(p, `rgba(${w ? '255,255,255' : '20,6,16'},${a * k})`)); g.fillStyle = q; g.fillRect(-R, -R, R * 2, R * 2); };
const wedge = (g, a, b, r, R, lean, f) => { g.fillStyle = f; g.beginPath(); g.arc(0, 0, R, a + lean, b + lean); g.arc(0, 0, r, b, a, true); g.closePath(); g.fill(); };
function rimPic(m, cols, R, r, S) { // one still picture of the rim, kept until the theme or size changes
  return cached(['rim', m, cols, R, r, S].join(), R * 2 + 4, R * 2 + 4, S, g => {
    g.scale(S, S); g.translate(R + 2, R + 2); const q = rng(9), c = cols[0], W = R - r; g.save(); g.beginPath();
    if (m === 'paper') { const n = Math.max(40, Math.round(TAU * R / Math.max(5, W * .52) / 2) * 2); for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU, z = i % 2 ? R * .984 : R; g.lineTo(Math.cos(a) * z, Math.sin(a) * z); } g.closePath(); g.arc(0, 0, r, 0, TAU, true); g.clip(); // accordion folds, like a paper fan
      for (let i = 0; i < n; i++) { const a = i / n * TAU, w = TAU / n, k = cols.length > 1 ? cols[Math.floor(i / n * 18) % cols.length] : c, l = .1 * Math.cos(a + 2.2); wedge(g, a, a + w / 2 + .002, r, R, 0, shade(k, .2 + l + q() * .05)); wedge(g, a + w / 2, a + w + .002, r, R, 0, shade(k, -.17 + l - q() * .05)); }
      const v = g.createRadialGradient(0, 0, r, 0, 0, R); v.addColorStop(0, 'rgba(30,8,16,.4)'); v.addColorStop(.35, 'rgba(30,8,16,.04)'); v.addColorStop(1, 'rgba(255,255,255,.12)'); g.fillStyle = v; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); return; }
    g.arc(0, 0, R, 0, TAU); g.arc(0, 0, r, 0, TAU, true); g.clip(); g.fillStyle = c; g.fillRect(-R, -R, R * 2, R * 2);
    if (m === 'satin') { const n = Math.round(TAU * R / (W * 1.9)), w = TAU / n, z = 9; for (let i = 0; i < n; i++) for (let k = 0; k < z; k++) { const u = k / (z - 1), a = (i + k / z) * w, l = Math.sin(u * Math.PI) ** 1.5; wedge(g, a, a + w / z + .004, r, R, w * .8, u < .08 ? shade(c, -.42) : mix(shade(c, -.2), mix(c, cols[1], .5), l)); } tube(g, r, R, .75); }
    else if (m === 'foil') { const n = Math.round(TAU * R / Math.max(1.6, W * .16)); for (let i = 0; i < n; i++) { const a = i / n * TAU, k = q(), l = .5 + .5 * Math.sin(a * 9 + 2 * Math.sin(a * 5)); wedge(g, a, a + TAU / n * 1.3, r, R, (q() - .5) * .03, k * .6 + l * .5 > .78 ? mix(c, cols[1], .35 + k * .55) : mix(cols[2], c, .3 + k * .7)); } tube(g, r, R, .45); }
    else if (m === 'metal') { const f = g.createConicGradient(-2.2, 0, 0); SHEEN.forEach((v, i, l) => f.addColorStop(i / (l.length - 1), tone(cols, v))); g.fillStyle = f; g.fillRect(-R, -R, R * 2, R * 2);
      for (let d = r; d < R; d += .7) { g.strokeStyle = q() > .5 ? `rgba(255,255,255,${q() * .1})` : alpha(cols[0], q() * .12); g.lineWidth = .7; g.beginPath(); g.arc(0, 0, d, 0, TAU); g.stroke(); } // fine turning lines
      const v = g.createRadialGradient(0, 0, r, 0, 0, R); [[0, cols[0], .75], [.09, cols[6], .85], [.2, cols[5], .1], [.45, cols[6], .32], [.62, cols[5], .05], [.8, cols[0], .28], [.88, cols[6], .7], [.95, cols[1], .3], [1, cols[0], .8]].forEach(([p, k, a]) => v.addColorStop(p, alpha(k, a))); g.fillStyle = v; g.fillRect(-R, -R, R * 2, R * 2); }
    else if (m === 'glitter') { const n = Math.min(9000, TAU * R * W * .5); for (let i = 0; i < n; i++) { const a = q() * TAU, d = r + q() * W, k = q(); g.fillStyle = k > .94 ? '#ffffff' : k > .55 ? mix(c, cols[1], .3 + q() * .6) : mix(c, k > .28 ? cols[2] : dark(c, .55), .3 + q() * .5); const z = k > .94 ? 1.5 : .7 + q() * .8; g.fillRect(Math.cos(a) * d, Math.sin(a) * d, z, z); } tube(g, r, R, .45); }
    else if (m === 'mirror') { const rows = 2, n = Math.round(TAU * R / (W / rows)); g.fillStyle = '#2a2748'; g.fillRect(-R, -R, R * 2, R * 2); for (let k = 0; k < rows; k++) for (let i = 0; i < n; i++) { const a = (i + k * .5) / n * TAU, v = q(), l = .5 + .5 * Math.sin(a * 3 + 1); wedge(g, a + .08 * TAU / n, a + .92 * TAU / n, r + (k + .07) * W / rows, r + (k + .93) * W / rows, 0, v > .86 ? '#ffffff' : v > .74 ? cols[2] : mix(shade(c, -.35), cols[1], v * .75 + l * .3)); } tube(g, r, R, .4); }
    else if (m === 'cord' || m === 'wax') { const n = Math.round(TAU * R / (W * 2.3) / 2) * 2, w = TAU / n; for (let i = 0; i < n; i++) wedge(g, i * w, (i + 1) * w + .002, r, R, w * 1.1, cols[i % 2]); if (m === 'cord') { g.globalAlpha = .16; for (let i = 0; i < n * 7; i++) wedge(g, i * w / 7, (i + .4) * w / 7, r, R, w * 1.1, '#2a1020'); g.globalAlpha = 1; } tube(g, r, R, m === 'wax' ? .85 : .7); }
    else if (m === 'bulbs') { tube(g, r, R, .6); const n = Math.round(TAU * R / (W * 1.75)); for (let i = 0; i < n; i++) { const a = i / n * TAU, x = Math.cos(a) * (r + W / 2), y = Math.sin(a) * (r + W / 2); g.globalCompositeOperation = 'lighter'; glow(g, x, y, W * .95, '#ff9a3a', .6); g.globalCompositeOperation = 'source-over'; const f = g.createRadialGradient(x - W * .07, y - W * .08, 0, x, y, W * .27); f.addColorStop(0, '#fffdf2'); f.addColorStop(.55, '#ffe6a8'); f.addColorStop(1, '#f0a040'); disc(g, x, y, W * .27, f); } }
    else { const f = g.createConicGradient(-2.2, 0, 0); [.42, .05, -.18, .12, .5, .02, -.24, .1, .42].forEach((k, i) => f.addColorStop(i / 8, shade(c, k))); g.fillStyle = f; g.fillRect(-R, -R, R * 2, R * 2); tube(g, r, R, .8); }
    g.restore();
  });
}
function pointerPic(S, n) { // the pointer, cut from the same material as the rim
  const { m, cols, tint } = rimOf(S), a = ART[n]; if (!a) return null; const N = 240, o = cv(N, N), g = o.getContext('2d'), q = rng(4), c = cols ? cols[0] : tint; if (!c) return n === 'arrow' ? a : null; const cut = () => { g.globalCompositeOperation = 'destination-in'; g.drawImage(a, 0, 0, N, N); g.globalCompositeOperation = 'source-over'; }, light = k => { const f = g.createRadialGradient(N * .4, N * .28, 0, N * .48, N * .42, N * .55); f.addColorStop(0, `rgba(255,255,255,${.62 * k})`); f.addColorStop(.35, `rgba(255,255,255,${.1 * k})`); f.addColorStop(.7, `rgba(20,6,16,${.12 * k})`); f.addColorStop(1, `rgba(20,6,16,${.5 * k})`); g.fillStyle = f; g.fillRect(0, 0, N, N); }, stripes = (w, x) => { g.save(); g.translate(N / 2, N / 2); g.rotate(-.7); for (let i = -9; i < 9; i++) { g.fillStyle = x[(i + 90) % x.length]; g.fillRect(-N, i * w, N * 2, w + .5); } g.restore(); };
  if (m === 'metal') { g.drawImage(a, 0, 0, N, N); const d = g.getImageData(0, 0, N, N), p = d.data, T = Array.from({ length: 256 }, (_, i) => rgb(tone(cols, i / 255))); for (let i = 0; i < p.length; i += 4) { const k = T[Math.round((p[i] * 3 + p[i + 1] * 6 + p[i + 2]) / 10)]; p[i] = k[0]; p[i + 1] = k[1]; p[i + 2] = k[2]; } g.putImageData(d, 0, 0); return o; }
  g.fillStyle = c; g.fillRect(0, 0, N, N);
  if (m === 'paper') { g.fillStyle = shade(c, .16); g.fillRect(0, 0, N / 2, N); g.fillStyle = shade(c, -.2); g.fillRect(N / 2, 0, N / 2, N); const f = g.createLinearGradient(N * .3, 0, N * .5, 0); f.addColorStop(0, 'rgba(255,255,255,0)'); f.addColorStop(1, 'rgba(255,255,255,.26)'); g.fillStyle = f; g.fillRect(0, 0, N / 2, N); }
  else if (m === 'satin') { const f = g.createLinearGradient(N * .25, 0, N * .75, N * .3); [[0, -.25], [.3, .1], [.46, .55], [.62, .05], [.8, -.28], [1, .1]].forEach(([p, k]) => f.addColorStop(p, shade(c, k))); g.fillStyle = f; g.fillRect(0, 0, N, N); light(.4); }
  else if (m === 'foil') { for (let x = 0; x < N; x += 7) { g.fillStyle = q() > .6 ? mix(c, cols[1], .3 + q() * .6) : mix(cols[2], c, .3 + q() * .7); g.fillRect(x, 0, 8, N); } light(.6); }
  else if (m === 'glitter') { for (let i = 0; i < 6500; i++) { const k = q(); g.fillStyle = k > .94 ? '#ffffff' : k > .5 ? mix(c, cols[1], q()) : mix(c, k > .25 ? cols[2] : dark(c, .55), q() * .8); g.fillRect(q() * N, q() * N, 4, 4); } light(.7); }
  else if (m === 'mirror') { g.fillStyle = '#2a2748'; g.fillRect(0, 0, N, N); for (let x = 0; x < N; x += 24) for (let y = 0; y < N; y += 24) { const v = q(); g.fillStyle = v > .85 ? '#ffffff' : v > .72 ? cols[2] : mix(shade(c, -.35), cols[1], v); g.fillRect(x + 1.5, y + 1.5, 21, 21); } light(.7); }
  else if (m === 'cord' || m === 'wax') { stripes(m === 'wax' ? 34 : 26, cols); light(.9); }
  else if (n === 'arrow' && lum(c) < .05) light(.35);
  else { if (m === 'bulbs') { g.fillStyle = '#e79a34'; g.fillRect(0, 0, N, N); } g.globalCompositeOperation = 'hard-light'; g.drawImage(a, 0, 0, N, N); }
  if (n === 'arrow' && (lum(c) < .05 || m && !['paper', 'bulbs', 'glass'].includes(m))) { g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, 0, N / 2, N); g.fillStyle = 'rgba(20,6,16,.34)'; g.fillRect(N / 2, 0, N / 2, N); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(N / 2 - 2, 0, 2, N); }
  cut(); return o;
}
const slice = (C, i, n) => i === n - 1 && n > 1 && C[i % C.length] === C[0] ? C[Math.min(C.length - 1, 1 + (n > 3 ? 1 : 0))] : C[i % C.length];
function paintWheel(g, cx, cy, R, S, rot, mini) {
  const E = S.entries.length ? S.entries : ['Add names'], n = E.length, a = TAU / n, C = S.wheel, M = rimOf(S), r = R * (M.m === 'metal' ? .935 : M.m ? .915 : .945);
  g.save(); g.translate(cx, cy); g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = R * .1; g.shadowOffsetY = R * .035;
  if (M.m) { const z = g.getTransform().a || 1, im = rimPic(M.m, M.cols, R, r, z); disc(g, 0, 0, R * .97, M.m === 'metal' ? M.cols[1] : shade(M.cols[0], -.4)); g.shadowColor = 'transparent'; g.drawImage(im, -R - 2, -R - 2, R * 2 + 4, R * 2 + 4); } else { const rim = g.createConicGradient(-2.2, 0, 0); M.stops.forEach((c, i, l) => rim.addColorStop(i / (l.length - 1), c)); disc(g, 0, 0, R, rim); } g.restore(); disc(g, 0, 0, r + R * .008, 'rgba(0,0,0,.55)');
  g.save(); g.rotate(rot);
  for (let i = 0; i < n; i++) {
    const c = slice(C, i, n);
    g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, i * a, (i + 1) * a + .002); g.fill();
    if (!mini) { g.save(); g.rotate((i + .5) * a); let f = Math.min(R * .092, r * .62 * a * .8, 46); g.font = `600 ${f}px ${UI}`; const room = r * .585, w = g.measureText(E[i]).width; let s = E[i]; if (w > room) { f = Math.max(f * room / w, Math.min(f, R * .05)); g.font = `600 ${f}px ${UI}`; if (g.measureText(s).width > room * 1.02) { while (s.length > 2 && g.measureText(s + '…').width > room) s = s.slice(0, -1); s += '…'; } } g.fillStyle = readable(c); g.textAlign = 'right'; g.textBaseline = 'middle'; if (f > 4) g.fillText(s, r * .93, 0); g.restore(); }
  }
  g.restore();
  const q = g.createLinearGradient(-r * .4, -r, r * .3, r); q.addColorStop(0, 'rgba(255,255,255,.2)'); q.addColorStop(.42, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,.14)'); disc(g, 0, 0, r, q);
  if (mini) { disc(g, 0, 0, R * .22, '#17171a'); }
  g.restore();
}
