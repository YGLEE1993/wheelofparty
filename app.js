// Wheel of Party: themes, templates, panels, spinning, photo matching.
{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width:900px)');
// title styles: name, font, weight, width
// title styles: name, font, weight, and the finer settings that make it look right
const FONTS = [['Classic', 'Archivo', 650, 'font-stretch:118%'], ['Eclectic', 'Amarante', 400, 'letter-spacing:.005em;-webkit-text-stroke:.022em currentColor'], ['Fancy', 'Pinyon Script', 700, 'letter-spacing:0', 'Snell Roundhand'], ['Digital', 'Bitcount Prop Double', 600, 'letter-spacing:0;font-variation-settings:"ELSH" 100'], ['Literary', 'Libre Baskerville', 700, 'letter-spacing:-.01em'], ['Elegant', 'Montserrat', 600, 'font-variant-caps:small-caps;letter-spacing:.03em'], ['Simple', 'Manrope', 700, 'letter-spacing:-.01em']];
const face = n => { const [, f, w, more, first] = FONTS.find(x => x[0] === n) || FONTS[0]; return `font-family:${first ? `'${first}',` : ''}'${f}',Archivo,sans-serif;font-weight:${w};${more}`; };

/* ---------- themes ---------- (drawn in themes.js) */
// one color becomes a blended set: itself, a neighbor on each side, and a light accent
const blend = c => { const [L, C, h] = lch(rgb(c)), k = Math.max(C, .02), dk = L < .66; return { id: 'custom', pick: c, mode: dk ? 'dark' : 'light', c: dk ? [unlch(L * .42, k * .8, h - 12), unlch(L, k, h), unlch(Math.min(.7, L + .06), k, h + 20), unlch(Math.min(.86, L + .24), k * .75, h - 34)] : [unlch(L, k, h), unlch(Math.min(.93, L + .08), k * .75, h + 22), unlch(L - .03, k * 1.05, h - 24), unlch(.96, k * .3, h + 40)] }; };
const look = () => { const b = S.bg; if (b.id === 'photo' && mine) return { kind: 'photo', key: 'mine' + mine.n, mode: 'dark', c: b.c, dim: .72 }; if (byId[b.id]) return { ...byId[b.id], key: b.id }; return { kind: 'mesh', mode: b.mode, c: b.c, a: [b.mode === 'dark' ? 6 : 5, 0, 0, 0], key: b.c.join() }; };

const P = (name, theme, obj, fx, font, title, e) => ({ name, theme, obj, fx, font, title, e: e.split('|') });
const TPL = [
  P('Tinsel Slumber Party', 'tinsel', { disco: [2, 1], garland: [2, 1], bow: [1, 1.1] }, 'glitter', 'Classic', 'Slumber Party Dares', 'Do a runway walk|Tell your worst date|Swap one outfit piece|Prank call a friend|Sing the chorus|Truth from the group|Dance for 30 seconds|Pick the next movie'),
  P('Disco Night', 'mirror', { disco: [2, 1] }, 'spots', 'Digital', 'Who Dances Next?', 'Maya|Jonah|Priya|Luca|Imani|Theo|Sofia|Kenji'),
  P('Birthday', 'peach', { ceiling: [2, 1] }, 'confetti', 'Classic', 'Birthday Prize Wheel', 'Extra slice|Gift first|Pick the song|Party bag|Group hug|Speech!|Free wish'),
  P('Candlelit Dinner', 'velvet', { glass: [1, 1], pearls: [1, 1] }, 'dust', 'Elegant', 'Dinner Table Questions', 'Best trip ever|Secret talent|First job|Favorite meal|Hidden fear|Next big plan'),
  P('Bows and Pearls', 'silk', { bow: [2, 1.1], pearls: [2, 1] }, 'none', 'Fancy', 'Tea Party Wheel', 'Pour the tea|Give a compliment|Best hat|Pick a pastry|Tell a story|Make a toast'),
  P('Bachelorette', 'champagne', { ring: [2, 1.1, 'chrome'], heart: [1, 1] }, 'glitter', 'Simple', 'Bride Tribe Dares', 'Toast the bride|Dance with a stranger|Share a first kiss|Bride picks|Best impression|Selfie dare'),
  P('Baby Shower', 'cloud', { foil: [2, 1] }, 'bubbles', 'Simple', 'Baby Shower Games', 'Guess the date|Baby name A to Z|Diaper race|Advice for parents|Guess the photo|Lullaby hum'),
  P("Kids' Party", 'pool', { smile: [1, 1], ceiling: [2, .9] }, 'confetti', 'Classic', 'Pick a Game', 'Musical chairs|Freeze dance|Treasure hunt|Duck duck goose|Piñata|Limbo|Hot potato'),
  P('Movie Night', 'midnight', { star: [2, 1, 'gold'] }, 'dust', 'Eclectic', 'What Are We Watching?', 'Comedy|Horror|Musical|Classic|Animated|Documentary|Action|Host picks'),
  P('Game Night', 'electric', { bolt: [2, 1] }, 'none', 'Digital', 'Who Goes First?', 'Ana|Ben|Chloe|Dev|Elif|Finn'),
  P('Truth or Dare', 'afterglow', { sparkle: [2, 1] }, 'none', 'Classic', 'Truth or Dare', 'Truth|Dare|Truth|Dare|Double dare|Pass|Truth|Dare'),
  P('Classroom', 'check', { smile: [1, 1] }, 'none', 'Simple', "Who's Next?", 'Amara|Ben|Chen|Dalia|Emil|Farah|Gus|Hana|Ivo|June'),
  P('Raffle', 'opal', { star: [2, 1.1] }, 'glitter', 'Classic', 'Raffle Time', 'Ticket 12|Ticket 27|Ticket 31|Ticket 48|Ticket 56|Ticket 73'),
  P('Holiday', 'jade', { garland: [2, 1, 'gold'] }, 'snow', 'Literary', 'Gift Swap Order', 'Grandma|Uncle Joe|Mina|Oscar|Tess|Dad|Lily|Marcus'),
  P('New Year', 'champagnepop', { disco: [2, 1], glass: [1, 1] }, 'fireworks', 'Classic', 'Midnight Resolutions', 'Learn a language|Call home more|Run a 5K|Read 12 books|Try pottery|Save a little|Sleep earlier'),
  P('Paper Chain Dinner', 'paperchain', {}, 'dust', 'Literary', 'Who Brings Dessert?', 'Noor|Felix|Ida|Mateo|June|Ravi|Clara|Otis'),
  P('Make a Wish', 'candlelight', { bow: [1, 1] }, 'glitter', 'Fancy', 'Birthday Wishes', 'Cut the cake|Sing solo|Open a gift|Make a toast|Pick a song|Blow a candle'),
  P('Clean and Simple', 'ivory', {}, 'none', 'Simple', 'Pick One', 'Yes|No|Maybe|Ask again')
];
const copy = o => JSON.parse(JSON.stringify(o));
const dress = t => ({ tpl: t.name, bg: { id: t.theme }, obj: copy(t.obj), fx: t.fx, font: t.font, wheel: [...byId[t.theme].wheel], ownColors: 0 });
const fresh = () => ({ ...dress({ name: '', theme: 'home', obj: {}, fx: 'none', font: 'Classic' }), rim: 'auto', rimOwn: 0, title: '', entries: ['Maya', 'Jonah', 'Priya', 'Luca', 'Imani', 'Theo', 'Sofia', 'Kenji'], typedT: 0, typedE: 0, secs: 6, sound: 1, msg: 'And the winner is', ptr: 'arrow', hub: 'theme', pic: '', wins: [] });
let S, past = [], tab = 'names', open = small.matches ? '' : 'names', filter = 'All', photo = null, mine = null, picking = false, rot = -.35, spinning = false, last = -1, burst = null;

/* saved between visits, on this device only */
const sent = location.pathname.match(/^\/w\/([a-z0-9]{10})$/)?.[1] || ''; // a wheel someone shared: it never replaces this visitor's own
const KEY = 'wop-mock-3' + (sent && ':' + sent);
const app = window.WOP = { guest: false, live: null }; // net.js adds saving and live wheels through this
const keep = () => { app.changed?.(); if (app.guest || app.look) return; try { localStorage.setItem(KEY, JSON.stringify({ ...S, pic: S.pic.length > 4e5 ? '' : S.pic })); } catch { } };
const snap = () => { if (app.guest) return; past.push(JSON.stringify(S)); if (past.length > 60) past.shift(); $('undo').disabled = false; };
const set = (fn, p = true) => { snap(); fn(S); render(p); };
window.claude?.hot?.snapshot(() => ({ S }));

/* ---------- drawing loop ---------- */
const sc = $('scene'), fx = $('fx'), pop = $('pop'), wc = $('wheel'), glc = $('gl'), bg = makeBG(glc); let W = 0, H = 0, B = null, ready = false, drawnKey = '', glS = 1, bgAt = 0;
const clock = () => calm.matches ? 12 : performance.now() / 1000;
function size() {
  W = innerWidth; H = innerHeight; fitTitle(); const k = Math.min(1.5, devicePixelRatio || 1); for (const c of [sc, fx, pop]) { c.width = W * k; c.height = H * k; c.getContext('2d').setTransform(k, 0, 0, k, 0, 0); }
  fitGL(); const w = wc.clientWidth, q = Math.min(2, devicePixelRatio || 1); wc.width = wc.height = w * q; wc.getContext('2d').setTransform(q, 0, 0, q, 0, 0); drawAll(clock());
}
function drawWheel() { const g = wc.getContext('2d'), w = wc.clientWidth; if (!w) return; g.clearRect(0, 0, w, w); paintWheel(g, w / 2, w * .49, w * .468, S, rot); }
// fine 35mm film grain over the opening theme only: one small tile at full screen sharpness, moved about like frames of film
let film = 0; function grain(on) {
  const el = $('grain'); el.hidden = !on; if (!on || film) return; film = 1; const N = 384, c = cv(N, N), g = c.getContext('2d'), q = rng(35), d = g.createImageData(N, N), v = Float32Array.from({ length: N * N }, () => q() + q() + q() - 1.5);
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i += 4) { const k = v[i / 4]; d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.max(0, Math.min(255, 128 + k * 120)); d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0); el.style.backgroundImage = `url(${c.toDataURL()})`; el.style.backgroundSize = N / Math.max(1, devicePixelRatio || 1) + 'px';
}
function fitGL() { if (!B) return; const sharp = CRISP.split(' ').includes(B.kind); glS = sharp ? Math.min(2, devicePixelRatio || 1, 2600 / Math.max(W, H)) : Math.min(1, 1600 / Math.max(W, H)); glc.width = Math.round(W * glS); glc.height = Math.round(H * glS); if (ready) bg.draw(clock(), B, glS); }
// selected boxes get a border in the theme's own color, kept bright on dark themes and deep on light ones
function accent(b) { const c = lch(rgb(b.wheel ? b.wheel[0] : b.pick || vivid(b.c))), day = b.mode === 'light', k = document.body.style; k.setProperty('--ring', unlch(day ? .46 : .84, Math.min(c[1], day ? .17 : .12), c[2])); k.setProperty('--glass', alpha(day ? '#ffffff' : dark(b.c[0], .35), day ? .42 : .4)); const plain = ['lights', 'mesh', 'clouds'].includes(b.kind), tint = alpha(day ? '#ffffff' : dark(b.c[0], .35), day ? .66 : .56); k.setProperty('--box', plain ? '' : tint); k.setProperty('--boxon', plain ? 'transparent' : tint); } // busy themes get a frosted title box so the words stay easy to read
function backdrop() { // draws the theme; a soft gradient sits behind it in case the browser cannot
  B = look(); document.body.classList.toggle('light', B.mode === 'light'); accent(B); grain(B.id === 'home'); if (B.key === drawnKey) return; drawnKey = B.key; const pic = $('pic').style; pic.backgroundColor = B.c[0]; pic.backgroundImage = B.kind === 'photo' ? `url(${mine.src})` : mesh(B.c);
  const live = open === 'theme' && picking; ready = !!bg && (B.kind !== 'photo' || bg.load(B.key, mine.img)); if (!ready) { glc.style.opacity = 0; return; }
  if (!live && W && glc.style.opacity === '1' && !document.body.classList.contains('wait')) { const old = $('old'); old.width = glc.width; old.height = glc.height; bg.draw(clock(), lastB || B, glS); old.getContext('2d').drawImage(glc, 0, 0); old.getAnimations().forEach(a => a.cancel()); old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: 'ease-out', fill: 'forwards' }); } // the old theme fades into the new one
  lastB = B; if (W) fitGL(); glc.style.opacity = 1;
}
let lastB = null;
const mesh = c => `radial-gradient(circle at 25% 25%,${c[2]},transparent 60%),radial-gradient(circle at 78% 30%,${c[3]},transparent 52%),radial-gradient(circle at 60% 85%,${c[1]},transparent 65%),linear-gradient(${c[0]},${c[0]})`;
let roomAt = 0, theRoom = null; // the parts of the page that objects must stay clear of
function openRoom(now) {
  if (theRoom && now - roomAt < 180) return theRoom; roomAt = now; const n = v => Math.round(v / 6) * 6, y = scrollY, w = wc.getBoundingClientRect(), boxes = [];
  for (const e of document.querySelectorAll('.logo,.top button,.name,#spin,#dock,#back' + (small.matches ? '' : ',#panel'))) { const b = e.getBoundingClientRect(), fixed = e.id === 'dock' || e.id === 'back' ? 0 : y; if (b.width) boxes.push([n(b.left), n(b.top + fixed), n(b.right), n(b.bottom + fixed)]); }
  return theRoom = { cx: n(w.left + w.width / 2), cy: n(w.top + y + w.height / 2), r: n(w.width / 2), boxes };
}
function drawAll(t, live) {
  if (!S || !B) return; const now = performance.now(); if (ready && (!live || (now - bgAt > 30 && !'paper'.includes(B.kind)))) { bgAt = now; bg.draw(t, B, glS); }
  let g = sc.getContext('2d'); g.clearRect(0, 0, W, H); paintObjects(g, W, H, t, S, 0, openRoom(now)); g = fx.getContext('2d'); g.clearRect(0, 0, W, H); paintEffect(g, W, H, t, S.fx, S.wheel);
  g = pop.getContext('2d'); if (burst || burst === 0) { g.clearRect(0, 0, W, H); if (burst === 0) burst = null; }
  if (burst) { const s = (now - burst.t) / 1000; if (s > 6 || $('won').hidden) burst = 0; else confetti(g, s); }
  drawWheel();
}
// confetti pops open from the edges of the winner card, flies over the wheel and drifts down; the card stays on top so the name is always clear
function confetti(g, s) {
  const r = rng(burst.s), u = Math.max(.62, unit(W, H)), b = $('won').getBoundingClientRect(), C = [...pastel(S.wheel), ...S.wheel.filter(c => lum(c) > .06)], X = b.x + b.width / 2, Y = b.y + b.height / 2, N = W < 700 ? 260 : 460, flash = Math.max(0, 1 - s / .45);
  if (flash) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, X, Y, b.width * (.7 + s * 1.6), lite(C[0], .5), .55 * flash); g.restore(); }
  for (let i = 0; i < N; i++) {
    const a = r() * TAU, q = r(), k = r(), wait = r() < .7 ? 0 : r() * .35, t = s - wait, cx = Math.cos(a), cy = Math.sin(a), e = Math.min(b.width / 2 / (Math.abs(cx) || .001), b.height / 2 / (Math.abs(cy) || .001)) * .92, c = C[Math.floor(r() * C.length)], v = (500 + r() ** .8 * 1900) * u * (W < 700 ? .55 : 1), drop = (120 + r() * 170) * u; if (t < 0) continue;
    const d = (1 - Math.exp(-3.4 * t)) / 3.4, x = X + cx * (e + v * d) + Math.sin(t * (1.6 + q) + i) * 20 * u * Math.min(1, t), y = Y + cy * (e + v * d) - 330 * u * d + drop * (t - (1 - Math.exp(-2 * t)) / 2) * 1.7; if (y > H + 40) continue;
    g.save(); g.globalAlpha = Math.min(1, (6 - s) * 1.2); g.translate(x, y);
    if (i % 11 === 0) { const L = (34 + q * 40) * u, w = (4 + k * 3) * u; g.rotate(a + t * (q - .5) * 2.4); g.lineCap = 'round'; for (let z = 0; z < 12; z++) { const p = z / 12, o = (z + 1) / 12, f = p => Math.sin(p * 13 + t * 5 + i) * 7 * u; g.strokeStyle = Math.cos(p * 13 + t * 5 + i) > 0 ? c : dark(c, .24); g.lineWidth = w; g.beginPath(); g.moveTo((p - .5) * L, f(p)); g.lineTo((o - .5) * L, f(o)); g.stroke(); } } // curly streamers
    else { const w = (5 + k * 5.5) * u, m = Math.cos(t * (5 + q * 6) + i); g.rotate(i + t * (q - .5) * 5); g.scale(1, m || .01); g.fillStyle = m > 0 ? lite(c, .1) : dark(c, .2); if (i % 4 === 1) disc(g, 0, 0, w * .72, g.fillStyle); else { g.beginPath(); g.moveTo(-w, -w * .5); g.quadraticCurveTo(0, -w * .85, w, -w * .5); g.lineTo(w, w * .5); g.quadraticCurveTo(0, w * .15, -w, w * .5); g.fill(); } }
    g.restore();
  }
}
function loop(now) { if (!calm.matches && !document.hidden) drawAll(now / 1000, true); requestAnimationFrame(loop); }

/* ---------- spin ---------- */
const pick = n => { const max = Math.floor(2 ** 32 / n) * n, b = new Uint32Array(1); do crypto.getRandomValues(b); while (b[0] >= max); return b[0] % n; };
let ac; const beep = (f, d, v, type = 'triangle', at = 0) => { if (!S.sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); };
// the winner box is made of the theme's art and the title's lettering, and glows in the color of the slice that won
function fitName() {
  const e = $('wname'), r = document.createRange(), parts = e.textContent.split(/(?<=[_.])(?=[^_.])/); e.replaceChildren(...parts.flatMap((t, i) => i ? [document.createElement('wbr'), t] : [t])); // a long handle may wrap after _ or .
  e.style.fontSize = ''; e.style.overflowWrap = 'normal'; let f = parseFloat(getComputedStyle(e).fontSize); r.selectNodeContents(e);
  // the box grows while it opens, so its own size is measured too
  const big = () => { const t = r.getBoundingClientRect(), b = e.getBoundingClientRect(); return t.width > b.width || t.height > 200; }, fit = min => { while (f > min && big()) e.style.fontSize = (f -= 2) + 'px'; };
  if (!/\s/.test(e.textContent)) { e.style.whiteSpace = 'nowrap'; fit(parts.length > 1 ? 38 : 24); e.style.whiteSpace = ''; } fit(24); e.style.overflowWrap = '';
}
function winnerLook(i, n) { const e = $('won'), pic = byId[S.bg.id] && themeThumb(800, 760, byId[S.bg.id], 760); const c = slice(S.wheel, i, n), v = [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16)); e.style.setProperty('--wc', Math.max(...v) - Math.min(...v) > 50 ? c : 'transparent'); e.style.backgroundImage = pic ? `url(${pic.toDataURL('image/jpeg', .9)})` : B.kind === 'photo' ? `url(${mine.src})` : mesh(B.c); $('wname').style.cssText = face(S.font); }
function spin() {
  if (spinning) return; const n = S.entries.length; if (n < 2) return toast('Add at least two names to spin.');
  try { ac ??= new AudioContext(); ac.resume(); } catch { }
  if (app.live) return app.live.spin();
  turn({ w: pick(n), f: .12 + pick(1000) / 1000 * .76, secs: S.secs, begin: performance.now(), quick: calm.matches });
}
// turns the wheel to slice w. On a live wheel every screen gets the same w and the same start time, so they stop together
function turn({ w, f, secs, begin, quick, done }) {
  const n = S.entries.length;
  $('won').hidden = true; spinning = true; document.body.classList.add('spinning'); $('spin').disabled = true; $('p-names').inert = true;
  const a = TAU / n, from = rot, want = -Math.PI / 2 - (w + f) * a, turns = calm.matches ? 0 : 3 + secs;
  const to = from + ((want - from) % TAU + TAU) % TAU + turns * TAU, ms = quick ? 1 : secs * 1000, t0 = begin; let seg = -1;
  const go = now => {
    const p = Math.min(1, Math.max(0, (now - t0) / ms)); if (calm.matches && p < 1) return requestAnimationFrame(go); rot = from + (to - from) * (1 - (1 - p) ** 3.6);
    const k = Math.floor(rot / a); if (k !== seg) { seg = k; beep(900 + (k % 3) * 60, .035, .05, 'square'); $('ptr').style.rotate = '-9deg'; } else $('ptr').style.rotate = '0deg';
    if (p < 1) return requestAnimationFrame(go);
    rot = to % TAU; spinning = false; document.body.classList.remove('spinning'); $('spin').disabled = false; $('p-names').inert = false; $('ptr').style.rotate = ''; last = w; const name = S.entries[w]; S.wins.unshift(name);
    winnerLook(w, n); $('wmsg').textContent = S.msg; $('wname').textContent = name; $('won').hidden = false; fitName(); $($('again').offsetParent ? 'again' : 'close').focus({ preventScroll: true }); if (!calm.matches) burst = { t: performance.now(), s: pick(9999) };
    [523, 659, 784, 1047].forEach((q, i) => beep(q, .5, .11, 'triangle', i * .11)); wins(); done?.(); keep(); if (calm.matches) drawAll(2.2);
  }; requestAnimationFrame(go);
}

/* ---------- photo matching: runs in the browser, nothing is sent anywhere ---------- */
function lch([r, g, b]) { [r, g, b] = [r, g, b].map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); const l = Math.cbrt(.4122 * r + .5363 * g + .0515 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b), A = 1.978 * l - 2.4286 * m + .4506 * s, B = .0259 * l + .7828 * m - .8087 * s; return [.2105 * l + .7936 * m - .0041 * s, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360]; }
const unlch = (L, C, h) => { h *= Math.PI / 180; const a = C * Math.cos(h), b = C * Math.sin(h), l = (L + .3963 * a + .2158 * b) ** 3, m = (L - .1056 * a - .0639 * b) ** 3, s = (L - .0895 * a - 1.2915 * b) ** 3; return hex([4.0767 * l - 3.3077 * m + .231 * s, -1.2684 * l + 2.6098 * m - .3413 * s, -.0042 * l - .7034 * m + 1.7076 * s].map(v => 255 * (v <= .0031308 ? 12.92 * Math.max(0, v) : 1.055 * v ** (1 / 2.4) - .055))); };
// color families: hue from, hue to, least chroma to count (high for orange, so wood and skin are skipped), weight, chroma to brighten to
const FAM = [[340, 372, .08, 1.15, .2], [12, 34, .12, 1, .2], [34, 62, .14, 1, .17], [62, 105, .08, .7, .135], [105, 165, .08, .8, .16], [165, 232, .035, 1, .11], [232, 280, .045, 1, .15], [280, 340, .05, 1, .17]];
const gap = (a, b) => Math.abs((a - b + 540) % 360 - 180);
function readPhoto(img) {
  const k = 480 / Math.max(img.width, img.height), c = cv(img.width * k, img.height * k), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, c.width, c.height);
  const w = c.width, d = g.getImageData(0, 0, w, c.height).data, bins = FAM.map(() => ({ px: [], spots: new Set() })), Ls = [], all = Math.ceil(w / 24) * Math.ceil(c.height / 24);
  for (let i = 0; i < d.length; i += 4) { const q = lch([d[i], d[i + 1], d[i + 2]]), n = i / 4; if (q[0] < .97 || q[1] > .02) Ls.push(q[0]); if (q[0] < .25) continue; const h = q[2] < 12 ? q[2] + 360 : q[2], j = FAM.findIndex(f => h >= f[0] && h < f[1]); if (j >= 0 && q[1] > FAM[j][2]) { bins[j].px.push([q[0], q[1], h]); bins[j].spots.add((n % w / 24 | 0) + ',' + (n / w / 24 | 0)); } }
  Ls.sort((a, b) => a - b); const mid = Ls[Ls.length >> 1] ?? .5;
  // a color counts when it turns up in many places, not just in one bright corner
  const found = bins.map((b, j) => ({ b, j, s: b.spots.size / all * FAM[j][3] })).filter(x => x.s > .06).sort((a, b) => b.s - a.s).slice(0, 6).map(({ b, j }) => { const top = b.px.sort((a, z) => z[1] - a[1]).slice(0, Math.max(3, b.px.length * .15 | 0)), m = [0, 1, 2].map(i => top.reduce((a, x) => a + x[i], 0) / top.length); return { h: m[2] % 360, c: unlch(Math.max(j === 3 ? .76 : .6, Math.min(.84, m[0])), Math.max(FAM[j][4], m[1]), m[2]) }; });
  if (!found.length) found.push({ h: 0, c: '#8d8791' }, { h: 60, c: '#d9d2c7' }); if (found.length < 2) found.push({ h: found[0].h, c: lite(found[0].c, .55) });
  const pal = found.map(f => f.c), dk = mid < .62;
  while (pal.length < 4) pal.push(lite(pal[pal.length % found.length], .55));
  // first look: the photo's own colors as a moving blend. Then the two closest ready-made looks, with the photo's colors on the wheel.
  const near = TPL.filter(t => t.name !== 'Clean and Simple').map(t => { const th = byId[t.theme], hs = th.wheel.concat(th.c).map(c => lch(rgb(c))).filter(q => q[1] > .06).map(q => q[2]); return { t, d: found.reduce((s, f, i) => s + Math.min(180, ...hs.map(h => gap(h, f.h))) / (i + 1.5), 0) + ((th.mode === 'dark') === dk ? 0 : 60) + [1, 2].reduce((s, i) => { const q = lch(rgb(th.c[i])); return s + (i === 1 ? Math.abs(q[0] - lch(rgb(pal[0]))[0]) * 150 : 0) + (q[1] < .06 ? 60 : Math.min(...found.slice(0, 3).map((f, j) => gap(q[2], f.h) + j * 12))); }, 0) - (found.length > 4 ? Object.keys(t.obj).length * 14 + (th.group === 'Shine' ? 30 : 0) : 0) }; }).sort((a, b) => a.d - b.d).slice(0, 2); // a busy, colorful board suits a sparkly look with more decorations
  const wheel = pal.slice(0, 6), own = { id: 'mix', mode: dk ? 'dark' : 'light', c: dk ? [dark(pal[0], .8), pal[0], dark(pal[1], .12), lite(pal[0], .3)] : [lite(pal[0], .6), lite(pal[1], .35), lite(pal[2], .4), '#ffffff'] };
  const looks = [{ name: 'Your colors', s: { bg: own, wheel, obj: copy(near[0].t.obj), fx: 'glitter' } }, ...near.map(({ t }) => ({ name: t.name, s: { bg: { id: t.theme }, wheel: [...wheel], obj: copy(t.obj), fx: t.fx, font: t.font } }))]; looks.forEach(l => { l.s.ownColors = 0; l.s.tpl = ''; });
  return { img, pal, dk, looks };
}
const readFile = (f, done) => { if (!f || !f.type.startsWith('image/')) return toast('Please choose a photo or screenshot.'); const im = new Image(), u = URL.createObjectURL(f); im.onload = () => { const k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = cv(im.width * k, im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); done(c); }; im.onerror = () => toast('That image could not be opened. Try a JPG or PNG.'); im.src = u; };

/* ---------- small pictures ---------- */
const paintBG = (c, w, h, b, span) => { c.width = w; c.height = h; const g = c.getContext('2d'), s = themeThumb(w, h, b, span); if (s) g.drawImage(s, 0, 0); else { const q = b.c; g.fillStyle = q[0]; g.fillRect(0, 0, w, h); [[.25, .3, 2, .9], [.8, .25, 3, .7], [.65, .9, 1, .95]].forEach(([x, y, i, a]) => glow(g, w * x, h * y, w * .55, q[i], a)); } return g; };
const blendOf = b => ({ kind: 'mesh', c: b.c, a: [b.mode === 'dark' ? 6 : 5, 0, 0, 0] });
const mini = (c, s, id) => { // a small card of a whole look
  const w = 480, h = 320, g = paintBG(c, w, h, byId[id] || blendOf(s.bg), 900); g.save(); g.scale(.6, .6); paintObjects(g, w / .6, h / .6, 2.2, s, true); g.restore(); paintEffect(g, w, h, 2.2, s.fx, s.wheel, 1.6); paintWheel(g, w / 2, h * .53, 98, { ...s, entries: Array(8).fill('') }, -.3, true);
};
const dots = {}; // round theme previews, drawn once each
const orb = (c, b) => { let d = b.id && dots[b.id]; if (!d) { d = cv(140, 140); paintBG(d, 140, 140, b, b.art ? (b.art.s === 'scatter' ? 300 : 460) : b.kind === 'stripe' ? 190 : 330); if (b.id) dots[b.id] = d; } c.width = c.height = 140; c.getContext('2d').drawImage(d, 0, 0); };
const RAINBOW = 'background-image:radial-gradient(circle,rgba(255,255,255,.95) 0 8%,transparent 46%),conic-gradient(#f43,#fc3,#5e4,#3dd,#46f,#d3f,#f43)';
const thumb = (c, draw, back = '#221d2b') => { c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = back; g.fillRect(0, 0, 128, 128); draw(g); };
const objThumb = (c, o) => thumb(c, g => { const [, , f = o.fin] = S.obj[o.id] || [], C = finish(o, f, pastel(S.wheel), 0) || (drawn[o.art] ? pastel(S.wheel)[0] : null); if (o.id === 'chain') chain(g, 1, swag(-14, 26, 142, 40, 58), 42, paperCols(f, pastel(S.wheel)), { seed: 3 }); else if (o.id === 'lantern') lantern(g, 1, 64, 68, 40, paperCols(f, pastel(S.wheel))[0]); else if (o.id === 'garland') { [[34, 30, 34], [64, 56, 44], [96, 34, 32], [38, 92, 30], [94, 92, 36]].forEach(([x, y, z]) => put(g, 'star', C, x, y, z)); } else if (o.id === 'pearls') { for (let i = 0; i < 13; i++) { const z = i / 12 * 2 - 1; put(g, 'pearl', null, 64 + z * 60, 32 + (1 - z * z) * 56, 17); } } else put(g, o.art, C, 64, 64, 88); });
const fxThumb = (c, id) => thumb(c, g => { if (id === 'none') { g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 24, 0, TAU); g.moveTo(47, 81); g.lineTo(81, 47); g.stroke(); } else if (id === 'balloons' || id === 'hearts') { const C = pastel(S.wheel), n = id === 'hearts' ? 'foil' : 'balloon'; [[42, 74, 62], [88, 48, 72], [90, 104, 44]].forEach(([x, y, z], i) => { thread(g, x, y + z * .4, 40, i, 1.5); put(g, n, C[i % C.length], x, y, z); }); } else { const big = { glitter: [16, 2], confetti: [26, 2], stars: [9, 1.9], petals: [13, 2.1], bubbles: [9, 1.7], dust: [34, 1.7], snow: [44, 1.6] }[id]; g.scale(.5, .5); if (big) paintEffect(g, 256, 256, 3.1, id, S.wheel, ...big); else paintEffect(g, 256, 256, 3.1, id, S.wheel, { grain: 1, spots: 7, fireworks: 1 }[id] || 5); } });
const ICON = { dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><g fill="currentColor" stroke="none"><circle cx="8" cy="8" r="1.7"/><circle cx="16" cy="8" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="8" cy="16" r="1.7"/><circle cx="16" cy="16" r="1.7"/></g></svg>', x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', cam: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M9 4h6l1.500 2.500H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.500a2 2 0 0 1 2-2h3.500zM12 8.700a4.300 4.300 0 1 0 0 8.600 4.300 4.300 0 0 0 0-8.600zm0 2a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600z"/></svg>' };
const GEAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10 2h4l.6 2.700 1.700.7 2.300-1.500 2.800 2.800-1.500 2.300.7 1.700L23 11v3l-2.600.6-.7 1.700 1.500 2.300-2.800 2.800-2.300-1.500-1.700.7L14 23h-4l-.6-2.400-1.700-.7-2.300 1.500-2.800-2.800 1.500-2.300-.7-1.700L1 14v-3l2.400-.7.7-1.700L2.600 6.300l2.800-2.800 2.300 1.500 1.700-.7zM12 8.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>', EYE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 5C6.500 5 2.500 9 1 12c1.500 3 5.500 7 11 7s9.500-4 11-7c-1.500-3-5.500-7-11-7zm0 2.700a4.300 4.300 0 1 1 0 8.600 4.300 4.300 0 0 1 0-8.600zm0 2a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600z"/></svg>', LIST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>';

/* ---------- panels ---------- */
const DOCK = [['names', 'Names', LIST], ['theme', 'Theme'], ['fx', 'Effect'], ['set', 'Settings', GEAR], ['prev', 'Preview', EYE]];
const SUBS = { theme: [['theme', 'Themes'], ['tpl', 'Templates'], ['photo', 'My photo']], fx: [['fx', 'Moving'], ['obj', 'Objects']] }, sub = { theme: 'theme', fx: 'fx', set: 'set' };
const rnd = a => a[Math.floor(Math.random() * a.length)];
const applyTpl = t => set(s => { Object.assign(s, dress(t)); delete s.photo; if (!s.typedT) s.title = t.title; if (!s.typedE) s.entries = [...t.e]; });
const useTheme = id => set(s => { s.bg = { id }; if (!s.ownColors) s.wheel = [...byId[id].wheel]; });
const DICE = { tpl: () => applyTpl(rnd(TPL.filter(t => t.name !== S.tpl))), theme: () => useTheme(rnd(THEMES.filter(t => t.id !== S.bg.id)).id), obj: () => set(s => { s.obj = {}; const l = [...OBJECTS]; for (let i = 0; i < 2; i++) { const o = l.splice(Math.floor(Math.random() * l.length), 1)[0]; s.obj[o.id] = [2, 1]; } }), fx: () => set(s => { s.fx = rnd(EFFECTS.filter(e => e.id !== s.fx && e.id !== 'none')).id; }) };
const chips = l => `<div class="chips">${['All', ...l].map(x => `<button data-f="${x}" aria-pressed="${filter === x}">${x}</button>`).join('')}</div>`;
const tile = (k, id, name, on) => `<button data-${k}="${esc(id)}" aria-pressed="${!!on}"><canvas class="o"></canvas>${esc(name)}</button>`;
const objGrid = () => `<div class="grid">${tile('o', 'none', 'Unselect all', !Object.keys(S.obj).length)}${OBJECTS.map(o => tile('o', o.id, o.name, S.obj[o.id])).join('')}</div>`;
const seg = (k, l, v, x = '') => `<div class="seg">${l.map(([i, n]) => `<button data-${k}="${i}"${x} aria-pressed="${v === i}">${n}</button>`).join('')}</div>`;
const hubArt = () => S.hub === 'photo' ? `center/cover url(${S.pic})` : S.hub[0] === '#' ? S.hub : look().mode === 'light' ? '#ffffff' : '#17171a'; // flat, waiting for a photo
const themeBtn = t => `<button data-th="${t.id}" aria-pressed="${S.bg.id === t.id}"><canvas class="o"></canvas>${t.name}</button>`;
const themeGrid = () => { const own = `<button data-pick="1" aria-pressed="${S.bg.id === 'custom'}"><span class="o" style="${S.bg.id === 'custom' ? 'background-image:' + mesh(S.bg.c) : RAINBOW}"></span>My color</button>`; if (filter !== 'All') return `<div class="grid">${own}${THEMES.filter(t => t.group === filter || t.mode === filter.toLowerCase()).map(themeBtn).join('')}</div>`; return GROUPS.map((k, i) => `<h3>${k}</h3><div class="grid">${i ? '' : own}${THEMES.filter(t => t.group === k).map(themeBtn).join('')}</div>`).join(''); };
// one tuning box, always the same height, so picking and unpicking never moves the page
const SETS = { pastel: ['#ffc9d9', '#ffe7a8', '#bfe8d2', '#c3d9ff', '#dccbff'], rainbow: ['#ee4b4b', '#f7933c', '#f8cf46', '#4db877', '#4a8fe8', '#9a62d9'], love: ['#d92a45', '#f7a3bb', '#fff0f2', '#f0567f'], sunset: ['#f2603c', '#f9a349', '#f7678d', '#ffd9a0', '#7d3f98'], ocean: ['#0f6f8f', '#45b5c4', '#c4ecef', '#2c55a8', '#f4f7ee'], garden: ['#3f7d53', '#a9cf8b', '#f7d76b', '#f4a3b5', '#fff8e6'], mono: ['#17171a', '#ffffff', '#a9a9b2'] };
const SETNAME = { theme: 'Wheel colors', chrome: 'Silver', gold: 'Gold', pastel: 'Pastel', rainbow: 'Rainbow', love: 'Red and pink', sunset: 'Sunset', ocean: 'Ocean', garden: 'Garden', mono: 'Black and white' };
const wedges = l => `conic-gradient(${l.map((c, i) => `${c} ${i / l.length * 360}deg ${(i + 1) / l.length * 360}deg`)})`;
const colorRow = (o, f, own) => `<div class="cols">${own ? `<button class="tx" data-own="${o.id}">Color sets</button>${f.map((c, i) => `<button class="o" data-ob="${o.id}" data-oc="${i}" style="background:${c}" aria-label="Change color ${i + 1}"></button>`).join('')}${f.length < 6 ? `<button class="tx" data-oa="${o.id}">+ Add</button>` : ''}` : `<button class="tx" data-own="${o.id}">My colors</button>${Object.entries(SETNAME).map(([k, n]) => `<button class="o" data-ob="${o.id}" data-set="${k}" aria-label="${n}" title="${n}" aria-pressed="${JSON.stringify(SETS[k] || k) === JSON.stringify(f)}" style="background:${k === 'chrome' ? 'linear-gradient(135deg,#fff,#8d92a0 45%,#f4f5f8 60%,#6d717d)' : k === 'gold' ? 'linear-gradient(135deg,#fff0b8,#c8871a 45%,#ffe08a 60%,#8f5a0c)' : wedges(SETS[k] || pastel(S.wheel))}"></button>`).join('')}`}</div>`;
const tuneBox = () => { const on = OBJECTS.filter(o => S.obj[o.id]), o = on.find(o => o.id === tuned) || on[on.length - 1]; if (!o) return '<div class="tune off"><p>Pick an object to set its amount, size and color.</p></div>'; const [n, z, f = o.fin] = S.obj[o.id]; return `<div class="tune"><div class="who">${on.map(x => `<button data-tn="${x.id}" aria-pressed="${x === o}">${x.name}</button>`).join('')}</div><label>Amount<input type="range" min="1" max="5" value="${n}" data-n="${o.id}"></label><label>Size<input type="range" min=".6" max="1.8" step=".1" value="${z}" data-s="${o.id}"></label>${o.fin ? colorRow(o, f, S.obj[o.id][3]) : '<small>This one keeps its own colors.</small>'}</div>`; };
const PANELS = {
  theme: () => picking ? colorPanel() : chips(['Dark', 'Light', ...GROUPS]) + themeGrid(),
  tpl: () => `<div class="cards">${TPL.map(t => `<button data-t="${esc(t.name)}" aria-pressed="${S.tpl === t.name}"><canvas></canvas>${esc(t.name)}</button>`).join('')}</div>`,
  photo: () => photo ? `<label class="shot" for="pf"><img alt="Your photo. Click to choose another" src="${photo.src}"><span>${ICON.cam}Change photo</span></label><div class="sec"><span class="lab">Party colors from your photo</span><div class="pal">${photo.pal.map(c => `<i style="background:${c}"></i>`).join('')}</div></div><div class="sec"><span class="lab">Pick a look</span><div class="cards" style="grid-template-columns:1fr 1fr 1fr">${photo.looks.map((l, i) => `<button data-look="${i}" aria-pressed="${S.photo === i}"><canvas></canvas>${esc(l.name)}</button>`).join('')}</div></div><div class="sec"><h3 style="margin-top:0">Add objects to match</h3><small>See balloons in your photo? Tap Balloons and they appear on the page. Tap again to remove them.</small>${objGrid()}</div><div class="sec row"><button id="usebg">Use as background</button><label class="b" for="pf">Try another</label><input class="vis" type="file" id="pf" accept="image/*"></div>` : `<label class="drop" for="pf"><b>Choose a photo or moodboard</b><small>The wheel takes on its colors and mood. Your photo stays on this device.</small></label><input class="vis" type="file" id="pf" accept="image/*">`,
  obj: () => objGrid() + tuneBox(),
  fx: () => chips(['Party', 'Cute', 'Soft', 'Seasonal']) + `<div class="grid">${EFFECTS.filter(e => e.id === 'none' || filter === 'All' || e.tag === filter).map(e => tile('e', e.id, e.name, S.fx === e.id)).join('')}</div>`,
  set: () => `<span class="lab">Middle of the wheel</span><div class="mid" style="margin-top:9px"><span class="o" style="background:${hubArt()}"></span><div style="flex:1"><label class="b go" for="hf">${ICON.cam.replace('<svg', '<svg width="20" height="20"')}${S.pic ? 'Change photo' : 'Add a photo'}</label><input class="vis" type="file" id="hf" accept="image/*"><small style="margin-top:7px">Your photo, logo or prize sits here.</small></div></div>
  <div style="margin-top:12px">${seg('hub', [['theme', 'Auto'], ...(S.pic ? [['photo', 'Photo']] : [])], S.hub).replace(/<\/div>$/, `<button id="hubc" class="pickc" aria-pressed="${S.hub[0] === '#'}"><i style="${S.hub[0] === '#' ? 'background:' + S.hub : RAINBOW}"></i>My color</button></div>`)}</div>
  <div class="sec"><span class="lab">Slice colors</span><div class="sw">${S.wheel.map((c, i) => `<button class="o" style="background-color:${c}" data-wc="${i}" aria-label="Change slice color ${i + 1}"></button>`).join('')}${S.wheel.length < 8 ? '<button id="addc">+ Add</button>' : ''}</div><small>Tap a color to change or remove it.</small></div>
  <div class="sec six"><span class="lab">Rim and pointer</span>${seg('rim', [['auto', 'Theme'], ['gold', 'Gold'], ['silver', 'Silver'], ['chrome', 'Chrome'], ['black', 'Black'], ['white', 'White']], S.rim)}<button id="rimc" class="pickc" aria-pressed="${S.rim[0] === '#'}"><i style="${S.rim[0] === '#' ? 'background:' + S.rim : RAINBOW}"></i>My color</button></div>
  <div class="sec"><span class="lab">Pointer</span>${seg('p', [['arrow', 'Arrow'], ['heart', 'Heart'], ['bolt', 'Bolt']], S.ptr)}</div>
  <div class="sec"><label>Spin time: <span id="sv">${S.secs}</span> seconds<input type="range" id="secs" min="2" max="20" value="${S.secs}"></label><label>Winner message<input type="text" id="msg" maxlength="60" value="${esc(S.msg)}" style="margin-top:6px"></label><button id="snd" aria-pressed="${!!S.sound}">Sound: ${S.sound ? 'on' : 'off'}</button></div>`
};
const pc = { h: 340, l: .62 }, picked = () => unlch(pc.l, pc.l > .9 || pc.l < .2 ? .05 : .2 - Math.abs(pc.l - .64) * .3, pc.h);
const colorPanel = () => `<div class="big" id="big" style="background-image:${mesh(S.bg.c)}"></div><input type="range" id="hue" min="0" max="360" value="${pc.h}" aria-label="Color" style="--pc:${S.bg.pick}"><input type="range" id="sh" min="0" max="100" value="${Math.round((.95 - pc.l) / .8 * 100)}" aria-label="Light to dark" style="--pc:${S.bg.pick}"><small>One color turns into a soft, moving blend.</small><div class="sec"><span class="lab">${photo ? 'From your photo' : 'From your wheel'}</span><div class="sw">${(photo ? photo.pal : S.wheel).map(c => `<button class="o" data-pc="${c}" style="background-color:${c}" aria-label="Use ${c}"></button>`).join('')}<button id="exact">Exact color</button></div></div>`;
const vivid = l => { const c = [...l].sort((a, b) => lch(rgb(b))[1] - lch(rgb(a))[1])[0]; return lch(rgb(c))[1] > .08 ? c : '#e0338f'; };
const toColor = c => { const q = lch(rgb(c)); pc.h = Math.round(q[2]); pc.l = Math.max(.15, Math.min(.95, q[0])); return blend(c); };
let job = 0, chipX = 0;
function panel() {
  const p = $('panel'), d = $('p-dyn'), nm = open === 'names'; document.querySelectorAll('#dock button').forEach(b => b.setAttribute('aria-expanded', b.dataset.d === open)); p.hidden = !open; $('p-names').hidden = !nm; d.hidden = nm; if (!open || nm) return;
  const top = p.scrollTop, k = sub[open]; d.innerHTML = `<header>${picking && open === 'theme' && k === 'theme' ? `<button class="ic" id="unpick" aria-label="Back to themes">${ICON.back}</button><h2>My color</h2>` : `<h2>${DOCK.find(x => x[0] === open)[1]}</h2>${DICE[k] ? `<button class="ic" id="dice" aria-label="Random pick" title="Random pick">${ICON.dice}</button>` : ''}`}<button class="ic" id="shut" aria-label="Close">${ICON.x}</button></header>${SUBS[open] && !(picking && k === 'theme' && open === 'theme') ? `<div class="sub">${seg('sub', SUBS[open], k)}</div>` : ''}${PANELS[k]()}`; p.scrollTop = top; const wh = d.querySelector('.who [aria-pressed=true]'); if (wh) wh.parentNode.scrollLeft = wh.offsetLeft - 60; const ch = d.querySelector('.chips'); if (ch) { ch.scrollLeft = chipX; ch.onscroll = () => chipX = ch.scrollLeft; }
  const me = ++job, q = [...d.querySelectorAll('button canvas')], step = () => { if (me !== job) return; const t0 = performance.now(); while (q.length && performance.now() - t0 < 14) { const c = q.shift(), x = c.parentNode.dataset; if (x.t) { const t = TPL.find(t => t.name === x.t); mini(c, dress1(t), t.theme); } else if (x.look) { const l = photo.looks[x.look]; mini(c, { ...S, ...l.s }, l.s.bg.id); } else if (x.th) orb(c, byId[x.th]); else if (x.o) x.o === 'none' ? fxThumb(c, 'none') : objThumb(c, OBJECTS.find(o => o.id === x.o)); else if (x.e) fxThumb(c, x.e); } if (q.length) setTimeout(step, 0); }; step();
}
const dress1 = t => ({ ...S, ...dress(t), rim: 'auto' });
onArt = () => { clearTimeout(onArt.t); onArt.t = setTimeout(() => { if (!S) return; panel(); dockArt(); paintPtr(); drawAll(clock()); }, 60); };
function dock() { $('dock').innerHTML = DOCK.map(([d, n, i]) => `<button data-d="${d}" aria-expanded="${open === d}">${i || '<canvas class="o"></canvas>'}${n}</button>`).join(''); }
function dockArt() { const [a, c] = document.querySelectorAll('#dock canvas'); if (!a) return; if (S.bg.id === 'photo' && mine) { a.width = a.height = 128; const m = Math.min(mine.img.width, mine.img.height); a.getContext('2d').drawImage(mine.img, (mine.img.width - m) / 2, (mine.img.height - m) / 2, m, m, 0, 0, 128, 128); } else orb(a, byId[S.bg.id] || blendOf(S.bg)); fxThumb(c, S.fx); }
const preview = on => { document.body.classList.toggle('pv', on); $('back').hidden = !on || app.guest || app.look; tl.contentEditable = on ? 'false' : 'plaintext-only'; if (on) { open = ''; } else open = small.matches ? '' : 'names'; panel(); scrollTo(0, 0); size(); if (!app.guest && !app.look) (on ? $('back') : document.querySelector('[data-d=prev]')).focus({ preventScroll: true }); };

/* ---------- page ---------- */
function wins() { $('wins').innerHTML = S.wins.map(w => `<li>${esc(w)}</li>`).join(''); $('nowins').hidden = S.wins.length > 0; }
function tabs() { document.querySelectorAll('.tabs button').forEach(b => { const on = b.dataset.tab === tab; b.setAttribute('aria-selected', on); $('t-' + b.dataset.tab).hidden = !on; }); }
function paintTitle() { const h = $('title'); h.style.cssText = face(S.font); if (document.activeElement !== h) h.textContent = S.title; fitTitle(); }
function fitTitle() { const h = $('title'); h.style.fontSize = h.style.height = ''; const box = h.clientHeight; let f = parseFloat(getComputedStyle(h).fontSize); h.style.height = 'auto'; while (f > 18 && h.offsetHeight > box) h.style.fontSize = (f -= 1) + 'px'; h.style.height = ''; } // one big line, or two smaller ones; the space it takes never changes
function render(p = true) {
  backdrop(); paintTitle(); const fs = $('fonts').scrollLeft; $('fonts').innerHTML = FONTS.map(([n]) => `<button data-font="${n}" aria-pressed="${S.font === n}" style="${esc(face(n))}">${n}</button>`).join(''); $('fonts').scrollLeft = fs;
  names();
  paintPtr(); const h = $('hub'); h.style.background = hubArt(); h.classList.toggle('plain', S.hub !== 'photo'); $('addp').innerHTML = ICON.cam + (S.hub === 'photo' ? 'Change' : 'Add photo');
  tabs(); wins(); dockArt(); if (p) panel(); keep(); if (W) drawAll(clock());
}
let ptrKey = ''; function paintPtr() { const k = S.ptr + JSON.stringify(rimOf(S)) + !!ART[S.ptr]; if (k === ptrKey) return; ptrKey = k; $('ptr').src = pointerPic(S, S.ptr)?.toDataURL() || `art/${S.ptr}.webp`; }
let tt; const toast = m => { $('toast').textContent = m; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => $('toast').hidden = true, 3800); };

$('fonts').onclick = e => { const f = e.target.dataset.font; if (f) set(s => { s.font = f; }, false); };
const tl = $('title'); tl.onfocus = () => { snap(); if (tl.textContent) getSelection().selectAllChildren(tl); };
tl.oninput = () => { if (tl.textContent.length > 60) { tl.textContent = tl.textContent.slice(0, 60); getSelection().selectAllChildren(tl); getSelection().collapseToEnd(); } S.title = tl.textContent.replace(/\s+/g, ' ').trim(); S.typedT = S.title ? 1 : 0; if (!S.title) tl.textContent = ''; fitTitle(); keep(); };
tl.onkeydown = e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); tl.blur(); } }; tl.onblur = () => paintTitle();
for (const k of ['spin', 'hub', 'wheel', 'again']) $(k).onclick = spin; $('close').onclick = () => { $('won').hidden = true; $('spin').focus({ preventScroll: true }); };
$('drop').onclick = () => { set(s => { const i = s.entries[last] === $('wname').textContent ? last : s.entries.indexOf($('wname').textContent); if (i >= 0) s.entries.splice(i, 1); s.typedE = 1; }); $('won').hidden = true; };
const tidy = v => v.split('\n').map(x => x.trim()).filter(Boolean);
const tally = () => { const n = S.entries.length; $('count').textContent = `${n} ${n === 1 ? 'name' : 'names'}`; };
const names = () => { tally(); if (document.activeElement !== $('names')) $('names').value = S.entries.join('\n'); };
$('names').onfocus = snap; $('names').oninput = e => { S.entries = tidy(e.target.value).slice(0, 2000); S.typedE = 1; tally(); keep(); drawAll(clock()); }; $('names').onblur = () => render(false);
$('shuf').onclick = () => set(s => { for (let i = s.entries.length - 1; i > 0; i--) { const j = pick(i + 1); [s.entries[i], s.entries[j]] = [s.entries[j], s.entries[i]]; } }, false);
$('sort').onclick = () => set(s => s.entries.sort((a, b) => a.localeCompare(b)), false);
document.querySelector('.tabs').onclick = e => { if (e.target.dataset.tab) { tab = e.target.dataset.tab; tabs(); } };
$('undo').onclick = () => { if (spinning || !past.length) return; S = JSON.parse(past.pop()); $('undo').disabled = !past.length; render(); };
$('new').onclick = () => { photo = null; picking = false; set(s => { for (const k in s) delete s[k]; Object.assign(s, fresh()); }); app.fresh?.(); $('won').hidden = true; tl.focus(); };
$('back').onclick = () => preview(false);
const shut = () => { picking = false; open = small.matches ? '' : 'names'; panel(); };
$('dock').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset.d; if (d === 'prev') return preview(true); if (open === d) return shut(); open = d; filter = 'All'; chipX = 0; picking = false; $('panel').scrollTop = 0; panel(); };
// a tap anywhere outside the open panel closes it. The bar below, Undo, the color picker and the winner box are left alone, and a drag is not a tap
let away = null;
addEventListener('pointerdown', e => { const t = e.target; away = e.isPrimary && !e.button && open && (small.matches || open !== 'names') && !cpOff && !document.querySelector('dialog[open]') && !document.body.classList.contains('hm') && t.closest && !t.closest('#panel,#dock,#undo,#cp,#won,#toast') ? [e.clientX, e.clientY] : null; }, true);
addEventListener('pointercancel', () => { away = null; }, true);
addEventListener('pointerup', e => {
  const a = away; away = null; if (!a || !open || Math.hypot(e.clientX - a[0], e.clientY - a[1]) > 10) return; shut();
  if (small.matches && e.target.closest('#wheel,#hub')) { const no = c => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', no, { capture: true, once: true }); setTimeout(() => removeEventListener('click', no, true), 350); } // on a small screen this tap only closes; it does not spin
}, true);
let tuned = '';
const pd = $('p-dyn');
pd.onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (b.id === 'shut') { const o = open; shut(); document.querySelector(`[data-d=${o}]`).focus(); } else if (b.id === 'dice') DICE[sub[open]](); else if (b.id === 'unpick') { picking = false; panel(); }
  else if (d.sub) { sub[open] = d.sub; filter = 'All'; chipX = 0; $('panel').scrollTop = 0; panel(); } else if (d.f) { filter = d.f; $('panel').scrollTop = 0; panel(); } else if (d.pick) { picking = true; $('panel').scrollTop = 0; set(s => { s.bg = toColor(s.bg.pick || vivid(photo ? photo.pal : s.wheel)); }); } else if (d.pc) set(s => { s.bg = toColor(d.pc); });
  else if (d.t) applyTpl(TPL.find(t => t.name === d.t)); else if (d.th) useTheme(d.th); else if (d.fin) set(s => { s.obj[d.ob][2] = d.fin; }); else if (d.o === 'none') { if (Object.keys(S.obj).length) set(s => { s.obj = {}; }); } else if (d.tn) { tuned = d.tn; panel(); } else if (d.o) set(s => { if (s.obj[d.o]) delete s.obj[d.o]; else { s.obj[d.o] = [2, 1]; tuned = d.o; } }); else if (d.e) set(s => { s.fx = d.e; });
  else if (d.look) set(s => { Object.assign(s, copy(photo.looks[d.look].s), { photo: +d.look }); }); else if (d.p) set(s => { s.ptr = d.p; }); else if (d.rim) set(s => { s.rim = d.rim; s.rimOwn = 1; }); else if (d.hub) set(s => { s.hub = d.hub; });
  else if (b.id === 'usebg') { mine = { img: photo.img, src: photo.src, n: Date.now() }; drawnKey = ''; set(s => { s.bg = { id: 'photo', c: ['#121014', ...photo.pal, '#ffffff', '#ffffff'].slice(0, 4) }; }); } else if (b.id === 'snd') set(s => { s.sound = s.sound ? 0 : 1; });
  else if (b.id === 'addc') { set(s => { s.wheel.push(lite(s.wheel[0], .4)); s.ownColors = 1; }); editSlice(S.wheel.length - 1); } else if (d.wc) editSlice(+d.wc);
  else if (b.id === 'rimc') { if (S.rim[0] !== '#') set(s => { s.rim = vivid(s.wheel); s.rimOwn = 1; }); pickColor(document.querySelector('#rimc i'), S.rim, c => { S.rim = c; S.rimOwn = 1; }); }
  else if (b.id === 'hubc') { if (S.hub[0] !== '#') set(s => { s.hub = vivid(s.wheel); }); pickColor(document.querySelector('#hubc i'), S.hub, c => { S.hub = c; $('hub').style.background = document.querySelector('.mid .o').style.background = c; $('hub').classList.add('plain'); }); }
  else if (b.id === 'exact') pickColor(b, S.bg.pick, c => { S.bg = toColor(c); $('big').style.backgroundImage = mesh(S.bg.c); backdrop(); });
  else if (d.set) set(s => { s.obj[d.ob].length = 2; s.obj[d.ob][2] = SETS[d.set] || d.set; }); else if (d.own) set(s => { const o = s.obj[d.own], f = o[2] || OBJECTS.find(x => x.id === d.own).fin; if (o[3]) o.length = 3; else { o[2] = Array.isArray(f) ? [...f] : f === 'gold' ? ['#f0c56a', '#d99a1e'] : pastel(s.wheel).slice(0, 5); o[3] = 1; } });
  else if (d.oc) editObj(d.ob, +d.oc); else if (d.oa) { set(s => { const l = s.obj[d.oa][2]; l.push(lite(l[0], .4)); }); editObj(d.oa, S.obj[d.oa][2].length - 1); }
};
// our own color picker: it opens the same way in every browser
let cpOff = null;
const toHSV = c => { const [R, G, B] = rgb(c).map(v => v / 255), v = Math.max(R, G, B), d = v - Math.min(R, G, B); return [d ? ((v === R ? (G - B) / d + 6 : v === G ? (B - R) / d + 2 : (R - G) / d + 4) % 6) * 60 : 0, v ? d / v : 0, v]; };
const fromHSV = (h, s, v) => hex([5, 3, 1].map(n => { const k = (n + h / 60) % 6; return (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255; }));
function pickColor(at, start, on, del) {
  cpOff?.(); const e = $('cp'), sv = $('cpsv'), hu = $('cphue'), hx = $('cphex'); let [h, s, v] = toHSV(start), saved = false; snap();
  const paint = say => { const c = fromHSV(h, s, v); sv.style.setProperty('--h', `hsl(${h} 100% 50%)`); $('cpdot').style.cssText = `left:${s * 100}%;top:${(1 - v) * 100}%;background:${c}`; hu.value = h; hu.style.setProperty('--pc', `hsl(${h} 100% 50%)`); if (document.activeElement !== hx) hx.value = c; $('cpnow').style.background = c; if (say) { saved = true; at.style.background = at.id === 'exact' ? '' : c; on(c); paintPtr(); drawAll(clock()); keep(); } };
  const drag = x => { const b = sv.getBoundingClientRect(); s = Math.min(1, Math.max(0, (x.clientX - b.left) / b.width)); v = 1 - Math.min(1, Math.max(0, (x.clientY - b.top) / b.height)); paint(true); };
  sv.onpointerdown = x => { x.preventDefault(); sv.focus(); sv.setPointerCapture(x.pointerId); drag(x); sv.onpointermove = drag; }; sv.onpointerup = sv.onpointercancel = () => sv.onpointermove = null;
  sv.onkeydown = x => { const m = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, .03], ArrowDown: [0, -.03] }[x.key]; if (!m) return; x.preventDefault(); s = Math.min(1, Math.max(0, s + m[0])); v = Math.min(1, Math.max(0, v + m[1])); paint(true); };
  hu.oninput = () => { h = +hu.value; if (s < .05) s = .7; if (v < .15) v = .85; paint(true); }; hx.oninput = () => { const m = hx.value.trim().match(/^#?([0-9a-f]{6})$/i); if (m) { [h, s, v] = toHSV('#' + m[1].toLowerCase()); paint(true); } };
  const out = x => { if (!e.contains(x.target)) cpOff(); }, esc = x => { if (x.key === 'Escape') { x.stopPropagation(); cpOff(); at.focus?.(); } };
  cpOff = () => { cpOff = null; e.hidden = true; document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', esc, true); if (!saved) { past.pop(); $('undo').disabled = !past.length; } else render(); };
  $('cpdel').hidden = !del; $('cpdel').onclick = () => { saved = true; del(); cpOff(); }; $('cpok').onclick = () => cpOff();
  e.hidden = false; hx.blur(); paint(false); const a = at.getBoundingClientRect(), p = $('panel').getBoundingClientRect(), w = e.offsetWidth, t = e.offsetHeight; e.style.left = Math.max(10, Math.min(innerWidth - w - 10, p.left + (p.width - w) / 2)) + 'px'; e.style.top = Math.max(10, Math.min(innerHeight - t - 10, a.bottom + 10 + t < innerHeight ? a.bottom + 10 : a.top - t - 10)) + 'px';
  document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', esc, true); sv.focus({ preventScroll: true });
}
const editSlice = i => pickColor(document.querySelector(`[data-wc="${i}"]`), S.wheel[i], c => { S.wheel[i] = c; S.ownColors = 1; }, S.wheel.length > 2 ? () => { S.wheel.splice(i, 1); S.ownColors = 1; } : null);
const editObj = (id, i) => pickColor(document.querySelector(`[data-oc="${i}"]`), S.obj[id][2][i], c => { S.obj[id][2][i] = c; }, S.obj[id][2].length > 1 ? () => S.obj[id][2].splice(i, 1) : null);
let held = false; const hold = () => { if (!held) { snap(); held = true; } };
pd.oninput = e => {
  const t = e.target, d = t.dataset; if (t.type === 'file') return; hold();
  if (d.n) S.obj[d.n][0] = +t.value; else if (d.s) S.obj[d.s][1] = +t.value; else if (t.id === 'secs') { S.secs = +t.value; $('sv').textContent = t.value; } else if (t.id === 'msg') S.msg = t.value;
  else if (t.id === 'hue' || t.id === 'sh') { if (t.id === 'hue') pc.h = +t.value; else if (t.id === 'sh') pc.l = .95 - t.value / 100 * .8; S.bg = blend(picked()); $('big').style.backgroundImage = mesh(S.bg.c); for (const k of ['hue', 'sh']) $(k).style.setProperty('--pc', S.bg.pick); backdrop(); }
  drawAll(clock()); keep();
};
const center = f => readFile(f, c => { const k = cv(320, 320), m = Math.min(c.width, c.height); k.getContext('2d').drawImage(c, (c.width - m) / 2, (c.height - m) / 2, m, m, 0, 0, 320, 320); set(s => { s.pic = k.toDataURL('image/jpeg', .86); s.hub = 'photo'; }); });
$('hf0').onchange = e => { center(e.target.files[0]); e.target.value = ''; };
pd.onchange = e => { held = false; const t = e.target; if (t.type !== 'file') return dockArt(); const f = t.files[0]; if (t.id === 'hf') center(f); else readFile(f, c => { photo = { ...readPhoto(c), src: c.toDataURL('image/jpeg', .8) }; set(s => Object.assign(s, copy(photo.looks[0].s), { photo: 0 })); }); };
addEventListener('keydown', e => { if (document.querySelector('dialog[open]')) return; if (app.guest || app.look) { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') spin(); return; } if (e.key === 'Escape' && document.body.classList.contains('hm')) return; if (e.key === 'Escape' && document.body.classList.contains('pv')) preview(false); else if (e.key === 'Escape' && open && open !== 'names') shut(); if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); spin(); } });
small.onchange = () => { if (!small.matches && !open && !document.body.classList.contains('pv')) open = 'names'; panel(); };

/* ---------- start ---------- */
// a wheel saved by an earlier version keeps its title and names; anything this version does not know falls back to the default look
const MOVED = { haze: 'afterglow', tinsel: 'tinsel', oil: 'opal', storm: 'midnight', orbs: 'grape', acid: 'electric', balloons: 'peach', gold: 'goldtinsel', pinksequin: 'tinsel', goldsequin: 'goldtinsel', blacksequin: 'stardust', ice: 'aqua', leopard: 'ember', woods: 'jade', frost: 'lilac', dusk: 'sunset', blush: 'peach', candy: 'check', swirl: 'groovy', lights: 'twinkle', fireworks: 'champagnepop', snow: 'aqua', nightfall: 'home', paperparty: 'paperchain', starparty: 'paperchain', confettiparty: 'peach', sherbet: 'peach', pearl: 'lilac', lava: 'ember', paper: 'ivory', silver: 'silverfoil', rose: 'silk', bows: 'silk', daisy: 'check', sweetheart: 'cabana', cherries: 'cabana', sunburst: 'groovy', superstar: 'grape', luna: 'midnight', dunes: 'peach', ink: 'noir', pastel: 'lilac', starry: 'midnight', snowfall: 'aqua', evergreen: 'jade', boo: 'ember', valentine: 'velvet', spring: 'aqua' }; // wheels saved before the new themes
const mend = (f, s) => {
  if (!s || typeof s !== 'object') return f; const o = { ...f }; for (const k in f) if (typeof s[k] === typeof f[k] && Array.isArray(s[k]) === Array.isArray(f[k])) o[k] = s[k];
  const color = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c), num = (v, a, b, d) => Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : d; // a live wheel comes from someone else's page, so nothing in it is trusted
  o.title = o.title.slice(0, 60); o.msg = o.msg.slice(0, 60); o.secs = num(o.secs, 2, 20, 6); if (!/^(data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+)?$/.test(o.pic)) o.pic = ''; if (o.bg?.c && !(Array.isArray(o.bg.c) && o.bg.c.every(color))) o.bg = f.bg; if (o.bg?.pick && !color(o.bg.pick)) o.bg = f.bg; if (o.bg && !['dark', 'light', undefined].includes(o.bg.mode)) o.bg = f.bg;
  for (const k in o.obj) { const v = o.obj[k]; if (!Array.isArray(v)) continue; const fin = Array.isArray(v[2]) ? v[2].filter(color).slice(0, 6) : ['gold', 'chrome', 'color'].includes(v[2]) ? v[2] : undefined; o.obj[k] = [num(v[0], 1, 5, 2), num(v[1], .6, 1.8, 1), ...(fin?.length ? [fin, ...(v[3] ? [1] : [])] : [])]; }
  o.entries = o.entries.filter(x => typeof x === 'string').slice(0, 2000); o.wins = o.wins.filter(x => typeof x === 'string'); if (o.wheel.length < 2 || !o.wheel.every(c => /^#[0-9a-f]{6}$/i.test(c))) o.wheel = f.wheel;
  if (o.bg?.id === 'home' && o.wheel.join('') === '#5a40ee#f4f0ff#e44a9f#17163c#2c86b4') o.wheel = [...byId.home.wheel]; // the opening theme's older slice colors
  if (o.bg && Object.hasOwn(MOVED, o.bg.id) && !byId[o.bg.id]) o.bg = { id: MOVED[o.bg.id] };
  if (!o.bg || !(byId[o.bg.id] || o.bg.c?.length === 4)) { o.bg = f.bg; o.wheel = f.wheel; o.obj = f.obj; o.fx = f.fx; } o.obj = Object.fromEntries(Object.entries(o.obj).filter(([k, v]) => OBJECTS.some(x => x.id === k) && Array.isArray(v)));
  if (!(RIMS[o.rim] || LEAF[o.rim] || color(o.rim)) || (o.rim === 'chrome' && !o.rimOwn)) o.rim = f.rim; if (!['arrow', 'heart', 'bolt'].includes(o.ptr)) o.ptr = f.ptr; o.hub = { black: '#17171a', white: '#ffffff' }[o.hub] || o.hub; if (!['theme', 'photo'].includes(o.hub) && !color(o.hub)) o.hub = f.hub; if (!FONTS.some(x => x[0] === o.font)) o.font = f.font; if (!EFFECTS.some(x => x.id === o.fx)) o.fx = f.fx;
  return o;
};
const start = d => {
  S = fresh(); let s = d?.S; if (!s) try { s = JSON.parse(localStorage.getItem(KEY)); const p = !s && JSON.parse(localStorage.getItem('wop-mock-2')); if (p) s = { title: p.title, entries: p.entries, typedT: p.typedT, typedE: p.typedE }; } catch { } if (s?.bg && !byId[s.bg.id] && Object.hasOwn(MOVED, s.bg.id)) s.bg = { id: MOVED[s.bg.id] }; S = mend(S, s); if (S.bg.id === 'photo' || !(byId[S.bg.id] || S.bg.c?.length === 4)) S.bg = { id: 'home' }; if (S.hub === 'photo' && !S.pic) S.hub = 'theme'; delete S.photo;
  if (S.bg.id === 'custom') toColor(S.bg.pick); dock(); render(); const ro = new ResizeObserver(size); ro.observe(document.documentElement); ro.observe(wc); requestAnimationFrame(loop);
  Promise.all(FONTS.map(f => document.fonts.load(`${f[2]} 30px "${f[1]}"`))).catch(() => { }).finally(() => { fitTitle(); drawAll(clock()); });
};
// the picture friends see in a text message: this wheel's theme, title and names
const pics = {}, pic = src => pics[src] ||= new Promise((y, n) => { const i = new Image(); i.onload = () => y(i); i.onerror = n; i.src = src; });
async function card() {
  const w = 1200, h = 630, c = cv(w, h), g = c.getContext('2d'), b = look(), light = b.mode === 'light', R = 268, x = 876, y = 334; g.imageSmoothingQuality = 'high';
  if (b.kind === 'photo') { const i = mine.img, k = Math.max(w / i.naturalWidth, h / i.naturalHeight); g.drawImage(i, (w - i.naturalWidth * k) / 2, (h - i.naturalHeight * k) / 2, i.naturalWidth * k, i.naturalHeight * k); } else g.drawImage(paintBG(cv(1, 1), w * 1.5, h * 1.5, b, 1150).canvas, 0, 0, w, h);
  const calmBG = ['lights', 'mesh', 'clouds'].includes(b.kind), tint = light ? '#ffffff' : b.kind === 'photo' ? '#08070c' : dark(b.c[0], .4), v = g.createLinearGradient(0, 0, 780, 0), a = calmBG ? .42 : .74; v.addColorStop(0, alpha(tint, a)); v.addColorStop(.66, alpha(tint, a * .8)); v.addColorStop(1, alpha(tint, 0)); g.fillStyle = v; g.fillRect(0, 0, w, h);
  g.save(); g.shadowColor = 'rgba(5,0,25,.5)'; g.shadowBlur = 80; g.shadowOffsetY = 34; disc(g, x, y, R - 2, '#100a2c'); g.restore(); paintWheel(g, x, y, R, S, -.25);
  if (S.hub !== 'theme') { const r = R * .285; g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); if (S.hub === 'photo') { const i = await pic(S.pic), k = Math.max(r * 2 / i.naturalWidth, r * 2 / i.naturalHeight); g.drawImage(i, x - i.naturalWidth * k / 2, y - i.naturalHeight * k / 2, i.naturalWidth * k, i.naturalHeight * k); } else { g.fillStyle = S.hub; g.fillRect(x - r, y - r, r * 2, r * 2); } g.restore(); }
  const p = R * .267; g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.shadowOffsetY = 8; g.drawImage(pointerPic(S, S.ptr) || await pic(`art/${S.ptr}.webp`), x - p / 2, y - R - R * .09, p, p); g.restore();
  // the title, as large as fits in three lines, in its own lettering
  const t = document.createElement('span'); t.style.cssText = face(S.font) + ';position:absolute;visibility:hidden;font-size:100px'; t.textContent = 'a'; document.body.append(t); const q = getComputedStyle(t), kind = [q.fontWeight, q.fontFamily, parseFloat(q.letterSpacing) || 0, q.fontVariantCaps, parseFloat(q.webkitTextStrokeWidth) || 0]; t.remove(); await document.fonts.load(`${kind[0]} 100px ${kind[1]}`).catch(() => { });
  const font = f => { g.font = `${kind[3] === 'small-caps' ? 'small-caps ' : ''}${kind[0]} ${f}px ${kind[1]}`; g.letterSpacing = kind[2] * f / 100 + 'px'; if (S.font === 'Classic') { g.fontStretch = 'expanded'; g.letterSpacing = -f * .035 + 'px'; } }, words = (S.title || 'Spin the wheel').split(' '), room = 520;
  const wrap = f => { font(f); const l = []; let s = ''; for (const o of words) { const n = s ? s + ' ' + o : o; if (s && g.measureText(n).width > room) { l.push(s); s = o; } else s = n; } l.push(s); return l; };
  let f = 128, l = wrap(f); while (f > 34 && (l.length > 3 || l.length * f > 330 || l.some(s => g.measureText(s).width > room))) l = wrap(f -= 4); font(f);
  const step = f * 1.04, top = h / 2 + 46 - step * (l.length - 1) / 2; g.fillStyle = light ? '#0b0b0d' : '#fff'; g.strokeStyle = g.fillStyle; g.lineWidth = kind[4] * f / 100; g.lineJoin = 'round'; g.textBaseline = 'middle'; l.forEach((s, i) => { g.fillText(s, 64, top + i * step); if (kind[4]) g.strokeText(s, 64, top + i * step); });
  g.drawImage(await pic(light ? 'art/logo-dark.webp?v=4' : 'art/logo.webp'), 56, 34, 112, 112); return c;
}
// how a saved wheel looks in the list: its own theme, and its title in its own lettering
const cover = d => { const s = d?.s; if (!s?.bg) return null; const t = byId[s.bg.id], c = s.bg.c, b = t || (Array.isArray(c) && c.length === 4 && c.every(x => /^#[0-9a-f]{6}$/i.test(x)) ? { id: 'own' + c.join(), kind: 'mesh', mode: s.bg.mode, c, a: [s.bg.mode === 'dark' ? 6 : 5, 0, 0, 0], key: c.join() } : null), pic = s.bg.id === 'photo' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d.photo || '') ? d.photo : '';
  if (!pic && !b) return null; const light = !pic && b.mode === 'light', veil = pic ? 'rgba(8,7,12,.42)' : alpha(light ? '#ffffff' : dark(b.c[0], .35), ['lights', 'mesh', 'clouds'].includes(b.kind) ? .12 : .5);
  return { light, font: FONTS.some(f => f[0] === s.font) ? face(s.font) : '', image: `linear-gradient(${veil},${veil}),url(${pic || themeThumb(720, 224, b, 900).toDataURL('image/jpeg', .85)})` }; };
// what net.js may use
Object.defineProperties(app, Object.getOwnPropertyDescriptors({ cover, card, sent, get S() { return S; }, get spinning() { return spinning; }, set, toast, render, preview, turn, get photo() { return S.bg.id === 'photo' && mine ? mine.src : ''; },
  // shows a wheel that came from the server; src is its background photo, if it has one
  // is this the same wheel? Winners do not count, so spinning is not an edit. With nothing given, it means a new wheel nobody touched
  same(a, b) { const plain = s => { const m = mend(fresh(), copy(s || fresh())); for (const k of ['wins', 'photo', 'typedT', 'typedE', 'rimOwn']) delete m[k]; return JSON.stringify(Object.entries(m).sort((x, y) => x[0] < y[0] ? -1 : 1)); }; return plain(a) === plain(b); },
  blank() { photo = null; picking = false; set(s => { for (const k in s) delete s[k]; Object.assign(s, fresh()); }); },
  load(s, src) { const go = () => { drawnKey = ''; S = mend(fresh(), copy(s)); if (S.bg.id === 'photo' && !mine) S.bg = { id: 'home' }; if (S.hub === 'photo' && !S.pic) S.hub = 'theme'; delete S.photo; if (S.bg.id === 'custom' && S.bg.pick && !app.guest) toColor(S.bg.pick); photo = null; render(); };
    if (src && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(src) && mine?.src !== src) { const im = new Image(); im.onload = () => { mine = { img: im, src, n: Date.now() }; go(); }; im.onerror = go; im.src = src; } else go(); } }));
app.look = !!sent; // a shared wheel is to watch and spin only; nothing here is kept or changed
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
