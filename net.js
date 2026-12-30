// Saving, and live wheels. Wheels are saved on this device until the server can send real codes; then Save uses accounts.
// Live wheels need the server; without it the page still works and says so.
{
const app = window.WOP, $ = id => document.getElementById(id), { toast } = app, LIVE = 'wop-live', NOW = 'wop-wheel';
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
async function call(path, method = 'GET', data) {
  let r; try { r = await fetch('api/' + path, { method, headers: data ? { 'content-type': 'application/json' } : {}, body: data && JSON.stringify(data) }); } catch { throw new Error('No connection. Please try again.'); }
  const o = await r.json().catch(() => null); if (!r.ok || !o) throw Object.assign(new Error(o?.error || 'Something went wrong. Please try again.'), { status: r.status }); return o;
}
let cfg = null; const ready = call('config').then(c => { cfg = c.wop ? c : null; }).catch(() => { });
const wheelData = () => ({ s: { ...app.S }, photo: app.photo });
const busy = async (b, f) => { if (b.disabled) return; b.disabled = true; try { return await f(); } finally { b.disabled = false; } };

/* ---------- saving ---------- */
const sv = $('saver'), forms = [...sv.querySelectorAll('form')], err = m => { $('sverr').textContent = m || ''; };
const step = n => { forms.forEach((f, i) => f.hidden = i !== n); err(); (n === 2 ? $('f-list').querySelector('.go') : forms[n].querySelector('input')).focus(); };
let to = ''; const accounts = () => !!(cfg && (cfg.email || cfg.phone));
// wheels kept in this browser (IndexedDB, because photos are too big for localStorage)
const full = e => new Error(e?.name === 'QuotaExceededError' ? 'This device is out of space. Delete a wheel and try again.' : 'This browser is not letting the site save. Private windows often block it.');
let dbp; const db = () => dbp ||= new Promise((y, n) => { const r = indexedDB.open('wheel-of-party', 1); r.onupgradeneeded = () => r.result.createObjectStore('wheels', { keyPath: 'id' }); r.onsuccess = () => y(r.result); r.onerror = r.onblocked = () => n(r.error); }).catch(e => { dbp = null; throw e; });
const box = async (mode, f) => { try { const t = (await db()).transaction('wheels', mode), q = f(t.objectStore('wheels')); return await new Promise((y, n) => { t.oncomplete = () => y(q.result); t.onabort = t.onerror = () => n(t.error || q.error); }); } catch (e) { throw full(e); } };
const device = {
  all: async () => (await box('readonly', s => s.getAll())).map(({ id, title, changed, data }) => ({ id, title, changed, data })).sort((a, b) => b.changed - a.changed),
  async get(id) { const w = await box('readonly', s => s.get(id)); if (!w) throw new Error('That wheel is no longer on this device.'); return w.data; },
  async put(id, d) { if (id && !await box('readonly', s => s.get(id))) id = null; id ||= crypto.getRandomValues(new Uint32Array(3)).join('-'); await box('readwrite', s => s.put({ ...d, id, changed: Date.now() })); navigator.storage?.persist?.().catch(() => { }); return id; },
  del: id => box('readwrite', s => s.delete(id)),
}, account = {
  all: async () => (await call('wheels')).wheels, get: async id => (await call('wheels/' + id)).data, del: id => call('wheels/' + id, 'DELETE'),
  async put(id, d) { try { return (await call(id ? 'wheels/' + id : 'wheels', id ? 'PUT' : 'POST', d)).id; } catch (e) { if (e.status !== 404 || !id) throw e; return (await call('wheels', 'POST', d)).id; } }, // it was deleted, so save it again
}, shelf = () => accounts() ? account : device;
async function put(copy) {
  store(NOW, await shelf().put(copy ? null : store(NOW), { title: app.S.title || 'Untitled Wheel', data: wheelData() }));
}
async function list(say) {
  const wheels = await shelf().all(), cur = store(NOW), ul = $('mine'); $('me').textContent = (say ? say + ' ' : '') + (accounts() ? `Signed in as ${cfg.me}.` : 'Your wheels are kept in this browser, on this device only.'); $('svout').hidden = !accounts(); ul.textContent = '';
  for (const w of wheels) {
    const li = document.createElement('li'), b = document.createElement('button'), x = document.createElement('button'), h = document.createElement('b'), t = document.createElement('small'), c = app.cover(w.data); b.type = x.type = 'button'; h.textContent = w.title; t.textContent = new Date(w.changed).toLocaleDateString([], { dateStyle: 'medium' });
    if (c) { b.style.backgroundImage = c.image; h.style.cssText = c.font; li.className = c.light ? 'day' : 'eve'; } h.style.fontSize = (w.title.length < 13 ? 36 : w.title.length < 22 ? 29 : 23) + 'px'; b.append(h, t); if (w.id === cur) { b.className = 'cur'; b.setAttribute('aria-current', 'true'); }
    b.onclick = () => busy(b, async () => { try { const data = await shelf().get(w.id); app.set(() => { }, false); app.load(data.s, data.photo); store(NOW, w.id); sv.close(); toast(`Opened ${w.title}.`); } catch (e) { err(e.message); } });
    const bin = () => { x.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10.3 11v5M13.7 11v5"/></svg>'; x.className = 'bin'; x.setAttribute('aria-label', 'Delete ' + w.title); }; bin(); x.onclick = () => { if (x.className === 'bin') { x.textContent = 'Delete?'; x.className = 'bin sure'; x.setAttribute('aria-label', 'Yes, delete ' + w.title); setTimeout(bin, 4000); return; } busy(x, async () => { try { await shelf().del(w.id); if (cur === w.id) store(NOW, null); await list(); } catch (e) { err(e.message); } }); };
    li.append(b, x); ul.append(li);
  }
}
const saved = async copy => { await put(copy); if (!sv.open) sv.showModal(); await list('Saved.'); step(2); };
const out401 = e => { if (e.status === 401) { cfg.me = ''; if (!sv.open) sv.showModal(); step(0); err('Please sign in again.'); return true; } };
$('save').onclick = () => busy($('save'), async () => {
  await ready; if (!accounts()) { try { await saved(); } catch (e) { toast(e.message); } return; }
  if (cfg.me) { try { await saved(); } catch (e) { if (!out401(e)) toast(e.message); } return; } $('who').value = $('code').value = ''; sv.showModal(); step(0);
});
$('f-who').onsubmit = e => { e.preventDefault(); err(); busy(e.submitter || $('f-who').querySelector('button'), async () => { try {
  const r = await call('code', 'POST', { to: $('who').value }); to = r.to; $('code').value = ''; $('sent').textContent = r.sent ? `We sent a 6-digit code to ${to}. It works for 10 minutes.` : `Test mode: no message was sent to ${to}. Your code is ${r.test}.`; step(1);
} catch (x) { err(x.message); $('who').focus(); } }); };
$('f-code').onsubmit = e => { e.preventDefault(); err(); busy(e.submitter || $('f-code').querySelector('button'), async () => { try { cfg.me = (await call('signin', 'POST', { to, code: $('code').value })).me; await saved(); } catch (x) { err(x.message); $('code').focus(); } }); };
$('f-list').onsubmit = e => { e.preventDefault(); sv.close(); };
$('svcopy').onclick = e => busy(e.target, async () => { try { await saved(true); } catch (x) { if (!out401(x)) err(x.message); } });
$('svout').onclick = e => busy(e.target, async () => { try { await call('signout', 'POST', {}); cfg.me = ''; store(NOW, null); sv.close(); toast('Signed out. This wheel is still on this device.'); } catch (x) { err(x.message); } });
$('svback').onclick = () => step(0); $('svx').onclick = () => sv.close(); app.fresh = () => store(NOW, null);

/* ---------- live ---------- */
let ws, room = null, opts = { join: true, spin: false }, count = 0, hostHere = true, skew = 0, best = 1e9, tries = 0, over = false, late = null, timer, wait = [], pingT, retryT, sentPhoto = '';
const gid = store('wop-guest') || (() => { const g = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join(''); store('wop-guest', g); return g; })();
const send = m => ws?.readyState === 1 && (ws.send(JSON.stringify(m)), true), up = () => ws?.readyState === 1;
const link = () => new URL('?live=' + room.id, location.href.split(/[?#]/)[0]).href;
const ping = () => send({ t: 'ping', c: performance.now() });
// the wheel, sent to the room shortly after each change
const push = () => { clearTimeout(timer); timer = 0; if (!room?.key || !up()) return; if (app.photo !== sentPhoto) { sentPhoto = app.photo; send({ t: 'photo', src: sentPhoto }); } send({ t: 'state', s: { ...app.S }, ack: room.seq || 0 }); };
const later = () => { if (room?.key && !app.spinning) { clearTimeout(timer); timer = setTimeout(push, 250); } };
// a guest's own computer clock may be wrong, so spins are timed by the room's clock
function turn(d) {
  const begin = performance.now() + (d.begin - (Date.now() + skew)), old = app.S.entries, same = JSON.stringify(old) === JSON.stringify(d.entries); if (!same) app.S.entries = d.entries;
  if (app.spinning) return; if ($('liver').open) $('liver').close();
  app.turn({ ...d, begin, quick: false, done() { if (room?.key && !same) app.S.entries = old; paint(); const w = wait; wait = []; queueMicrotask(() => { w.forEach(f => f()); if (room?.key) { app.render(false); push(); } else if (late) { const l = late; late = null; app.load(l.s, l.photo); } }); } });
}
let photo = ''; const show = s => { if (app.spinning) { late = { s, photo }; return; } app.load(s, photo); paint(); };
function got(m) {
  if (m.t === 'pong') { const now = performance.now(), rtt = now - m.c; if (rtt < best) { best = rtt; skew = m.now + rtt / 2 - Date.now(); } }
  else if (m.t === 'hello') { tries = 0; best = 1e9; skew = m.now - Date.now(); opts = m.opts; for (let i = 0; i < 5; i++) setTimeout(ping, i * 120); if (room.key) { sentPhoto = m.photo; push(); } else { photo = m.photo; if (m.s) show(m.s); } if (m.spin) turn(m.spin); paint(); }
  else if (m.t === 'state' && !room.key) show(m.s); else if (m.t === 'photo' && !room.key) { photo = m.src; }
  else if (m.t === 'count') { count = m.n; hostHere = m.host; paint(); } else if (m.t === 'opts') { opts = m.opts; paint(); }
  else if (m.t === 'spin') { if (app.spinning) wait.push(() => turn(m)); else turn(m); }
  else if (m.t === 'join' && room.key) { const f = () => { if (m.n <= (room.seq || 0)) return; room.seq = m.n; store(LIVE, room); app.S.entries.push(m.name); app.render(false); push(); toast(`${m.name} joined the wheel.`); }; if (app.spinning) wait.push(f); else f(); }
  else if (m.t === 'in') { store('wop-in', { id: room.id, name: m.name }); $('gname').value = ''; paint(); } else if (m.t === 'no') { if (room.key) toast(m.say); else $('gsay').textContent = m.say; }
  else if (m.t === 'end') stop(true);
}
function connect() {
  const u = new URL(`api/live/${room.id}/ws`, location.href.split(/[?#]/)[0]); u.protocol = u.protocol.replace('http', 'ws'); const me = ws = new WebSocket(u);
  me.onopen = () => { send({ t: 'hi', gid, ...(room.key ? { key: room.key } : {}) }); clearInterval(pingT); pingT = setInterval(ping, 40000); }; me.onmessage = e => { if (me === ws) try { got(JSON.parse(e.data)); } catch (x) { console.error(x); } };
  me.onclose = e => { if (me !== ws || over || !room) return; clearInterval(pingT); if (e.code === 4001) { stop(false); return toast('This live wheel is now open in another tab.'); } paint(); clearTimeout(retryT); retryT = setTimeout(async () => { if (!room || over) return; let gone = false; try { await call('live/' + room.id); } catch (x) { gone = x.status === 404; } gone ? stop(true) : connect(); }, Math.min(8000, 400 * 2 ** tries++)); };
}
function stop(ended) {
  over = true; clearTimeout(retryT); clearTimeout(timer); clearInterval(pingT); const host = !!room?.key, w = ws; ws = null; try { w?.close(); } catch { }
  if (host) { if (ended) store(LIVE, null); room = null; app.live = null; if ($('liver').open) $('liver').close(); if (ended) toast('The live wheel has ended.'); } paint();
}
function begin(r) { room = r; over = false; tries = 0; count = 0; sentPhoto = ''; app.live = { spin() { if (!up()) return toast('Reconnecting to your live wheel. Try again in a moment.'); push(); send({ t: 'spin' }); } }; app.changed = room.key ? later : null; connect(); }
const people = n => n === 1 ? '1 guest is here' : `${n} guests are here`;
function paint() {
  if (!app.guest) {
    const on = !!room; $('live').textContent = on ? `Live: ${count}` : 'Go live'; $('live').setAttribute('aria-label', on ? `Live wheel, ${people(count)}` : 'Go live'); if (!on) return;
    $('lvn').textContent = up() ? `Anyone with this link can watch and join. ${count ? people(count) + '.' : 'No guests yet.'}` : 'Reconnecting...'; $('ojoin').checked = opts.join; $('ospin').checked = opts.spin; return;
  }
  const inn = store('wop-in'), me = inn?.id === room?.id && app.S.entries.includes(inn.name) ? inn.name : '', on = up() && !over; document.body.classList.toggle('gspin', opts.spin && on); document.body.classList.toggle('over', over);
  if (!app.spinning) $('spin').disabled = !opts.spin || !on; $('f-join').hidden = over || !opts.join || !!me; $('gown').hidden = !over;
  $('gsay').textContent = over ? 'This live wheel has ended.' : !on ? 'Connecting...' : !hostHere ? 'The host stepped away. The wheel will wait.' : me ? `You are on the wheel as ${me}. ${people(count)}.` : `${people(count)}.${opts.spin ? '' : ' The host spins the wheel.'}`;
}
function sheet() {
  const u = link(), local = ['localhost', '127.0.0.1'].includes(location.hostname); $('link').value = u; $('lvw').hidden = !local; $('lvw').textContent = 'Test address: this link only opens on this computer.'; $('qr').hidden = local;
  const q = qrcode(0, 'M'); q.addData(u); q.make(); const n = q.getModuleCount(), c = $('qr'), g = c.getContext('2d'), k = 6; c.width = c.height = (n + 6) * k; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#0b0b0d'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect((x + 3) * k, (y + 3) * k, k, k);
  $('lshare').hidden = !navigator.share; paint(); if (!$('liver').open) $('liver').showModal();
}
$('live').onclick = () => busy($('live'), async () => { if (room) return sheet(); await ready; if (!cfg) return toast('Live wheels need the site\'s server, and this copy does not have one.'); if (app.spinning) return; try { const r = await call('live', 'POST', {}); store(LIVE, r); begin(r); sheet(); } catch (e) { toast(e.message); } });
const mark = say => { $('lcopy').textContent = say; setTimeout(() => { $('lcopy').textContent = 'Copy'; }, 1800); };
$('lcopy').onclick = async () => { try { await navigator.clipboard.writeText($('link').value); mark('Copied'); } catch { $('link').select(); mark(document.execCommand('copy') ? 'Copied' : 'Press copy'); } }; $('link').onfocus = () => $('link').select();
$('lshare').onclick = () => navigator.share({ title: app.S.title || 'Wheel of Party', text: 'Join my wheel', url: $('link').value }).catch(() => { });
$('ojoin').onchange = $('ospin').onchange = () => { opts = { join: $('ojoin').checked, spin: $('ospin').checked }; if (!send({ t: 'opts', ...opts })) toast('Reconnecting. Try again in a moment.'); };
$('lend').onclick = () => { if ($('lend').textContent !== 'End for everyone?') { $('lend').textContent = 'End for everyone?'; setTimeout(() => { $('lend').textContent = 'End live wheel'; }, 4000); return; } if (!send({ t: 'end' })) toast('Reconnecting. Try again in a moment.'); };
$('lvx').onclick = () => $('liver').close(); for (const d of [sv, $('liver')]) d.addEventListener('click', e => { if (e.target === d) d.close(); });
$('f-join').onsubmit = e => { e.preventDefault(); const name = $('gname').value.trim(); if (!name) { $('gsay').textContent = 'Type your name first.'; return $('gname').focus(); } if (!send({ t: 'join', name })) $('gsay').textContent = 'Connecting. Try again in a moment.'; };

const id = new URLSearchParams(location.search).get('live');
if (id !== null) {
  app.guest = true; document.body.classList.add('guest'); $('guest').hidden = false; app.preview(true); app.S.entries = ['', '']; app.render(false); document.querySelector('main').after($('guest'));
  const u = (room = { id: /^[a-z0-9]{8}$/.test(id) ? id : '' }) && room.id ? call('live/' + room.id) : Promise.reject(Object.assign(new Error(), { status: 404 }));
  paint(); u.then(() => begin(room)).catch(e => { if (e.status === 404) { over = true; paint(); } else begin(room); });
} else ready.then(async () => { const r = store(LIVE); if (!r?.key || !cfg) return; try { await call('live/' + r.id); begin(r); paint(); } catch (e) { if (e.status === 404) store(LIVE, null); else begin(r); } });
window.addEventListener('online', () => { if (room && !up() && !over) { clearTimeout(retryT); tries = 0; connect(); } });
}
