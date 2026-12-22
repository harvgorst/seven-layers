'use strict';
/* ---------- curve geometry (closed Catmull-Rom splines) ---------- */
function segs(pts, closed, k = 'cr') {   // k: 'cr' for round curves through the points, or how far the curve swings out between them (0 is straight)
  const n = pts.length, out = [];
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p1 = pts[i], p2 = pts[(i + 1) % n];
    const p0 = closed ? pts[(i - 1 + n) % n] : (i === 0 ? p1 : pts[i - 1]);
    const p3 = closed ? pts[(i + 2) % n] : (i + 2 >= n ? p2 : pts[i + 2]);
    if (k === 'cr') { out.push([p1, ...crCtrl(p0, p1, p2, p3), p2]); continue; }
    out.push([p1, [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k], [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k], p2]);
  }
  return out;
}
/* centripetal Catmull-Rom as a cubic: full, round curves through every point, with no loops or overshoot where the points are unevenly spaced */
function crCtrl(p0, p1, p2, p3) {
  const dd = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])), d1 = dd(p1, p2), e = 1e-9;
  if (d1 < e) return [p1, p2];
  const d0 = dd(p0, p1), d2 = dd(p2, p3);
  const c1 = d0 < e ? [p1[0] + (p2[0] - p1[0]) / 3, p1[1] + (p2[1] - p1[1]) / 3]
    : [0, 1].map(j => (d0 * d0 * p2[j] - d1 * d1 * p0[j] + (2 * d0 * d0 + 3 * d0 * d1 + d1 * d1) * p1[j]) / (3 * d0 * (d0 + d1)));
  const c2 = d2 < e ? [p2[0] - (p2[0] - p1[0]) / 3, p2[1] - (p2[1] - p1[1]) / 3]
    : [0, 1].map(j => (d2 * d2 * p1[j] - d1 * d1 * p3[j] + (2 * d2 * d2 + 3 * d2 * d1 + d1 * d1) * p2[j]) / (3 * d2 * (d2 + d1)));
  /* the sharper the turn at a point, the shorter its handle: four clicked corners stay a rounded oblong, many clicked points flow as one curve */
  const turn = (a, o, c) => { const u = [o[0] - a[0], o[1] - a[1]], v = [c[0] - o[0], c[1] - o[1]], m = Math.hypot(...u) * Math.hypot(...v); return m < e ? 0 : Math.acos(clamp((u[0] * v[0] + u[1] * v[1]) / m, -1, 1)); };
  const f = t => clamp(1 - (t * 180 / Math.PI - 55) / 50, 0.25, 1), f1 = f(turn(p0, p1, p2)), f2 = f(turn(p1, p2, p3));
  return [[p1[0] + (c1[0] - p1[0]) * f1, p1[1] + (c1[1] - p1[1]) * f1], [p2[0] + (c2[0] - p2[0]) * f2, p2[1] + (c2[1] - p2[1]) * f2]];
}
function normRect(a, b) { return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) }; }
function pathD(pts, smooth, closed = true, k = 'cr') {
  if (pts.length < 2) return '';
  const f = v => +v.toFixed(3);
  if (!smooth || pts.length < 3) return 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L') + (closed ? ' Z' : '');
  return 'M' + f(pts[0][0]) + ' ' + f(pts[0][1]) + segs(pts, closed, k).map(([, a, b, c]) => ` C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])}`).join('') + (closed ? ' Z' : '');
}
function sampled(a) {
  if (!a.smooth || a.pts.length < 3) return a.pts;
  const out = [];
  for (const [p1, c1, c2, p2] of segs(a.pts, true, a.k ?? 'cr')) for (let s = 0; s < 12; s++) {
    const t = s / 12, u = 1 - t;
    out.push([u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0], u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1]]);
  }
  return out;
}
function areaOf(a) { const P = sampled(a); let s = 0; for (let i = 0; i < P.length; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length]; s += x1 * y2 - x2 * y1; } return Math.abs(s) / 2; }
function centreOf(a) {
  const P = sampled(a); let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < P.length; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length]; const c = x1 * y2 - x2 * y1; A += c; cx += (x1 + x2) * c; cy += (y1 + y2) * c; }
  if (Math.abs(A) < 1e-9) return { x: P[0][0], y: P[0][1] };
  return { x: cx / (3 * A), y: cy / (3 * A) };
}
const potR = p => Math.max(0.02, num(p?.potSpread, 0.2) / 2);
function pointInPoly(x, y, P) { let ins = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; }
/* the point inside a shape furthest from its edges (sampled on a grid, then refined), where a name has the most room */
function innerPoint(P) {
  const xs = P.map(q => q[0]), ys = P.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const edge = (x, y) => { let d = Infinity; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[j], [bx, by] = P[i], vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy, t = l2 ? clamp(((x - ax) * vx + (y - ay) * vy) / l2, 0, 1) : 0; d = Math.min(d, Math.hypot(x - ax - t * vx, y - ay - t * vy)); } return d; };
  let best = [P.reduce((t, q) => t + q[0], 0) / P.length, P.reduce((t, q) => t + q[1], 0) / P.length], bd = pointInPoly(best[0], best[1], P) ? edge(...best) : -1;
  let step = Math.max(x1 - x0, y1 - y0) / 24;
  if (!(step > 0)) return best;
  for (let x = x0 + step / 2; x < x1; x += step) for (let y = y0 + step / 2; y < y1; y += step) if (pointInPoly(x, y, P)) { const d = edge(x, y); if (d > bd) { bd = d; best = [x, y]; } }
  for (let k = 0; k < 4; k++) { step /= 3; const [bx, by] = best; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const x = bx + i * step, y = by + j * step; if (pointInPoly(x, y, P)) { const d = edge(x, y); if (d > bd) { bd = d; best = [x, y]; } } } }
  return best;
}
const dotCache = new Map();
function driftDots(a) {
  const key = a.id + '|' + a.smooth + '|' + a.density + '|' + a.pts.join(';');
  if (dotCache.has(key)) return dotCache.get(key);
  if (dotCache.size > 200) dotCache.clear();
  const v = driftDotsCalc(a); dotCache.set(key, v); return v;
}
function driftDotsCalc(a) {
  const P = sampled(a), dens = Math.max(0.05, num(a.density, defaultDensity(plantById(a.plantId)))), sp = 1 / Math.sqrt(dens * 0.866);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const out = []; let row = 0;
  for (let y = y0 + sp / 2; y < y1; y += sp * 0.866, row++) for (let x = x0 + (row % 2 ? sp : sp / 2); x < x1; x += sp) if (pointInPoly(x, y, P)) { out.push([x, y]); if (out.length > 900) return null; }
  return out;
}
/* phases: each planting and drift belongs to one phase (1 when unset). The strip above the plan lists the garden's phases,
   each with a name and a rough date typed freely ("October 2027", "Year 2"); new plants go into the phase picked there.
   Viewing one phase draws the others faint and grey, as context; the presentation and plan sheet draw a phase the same way
   through S.print.phase */
const PHMAX = 20;
function phaseOf(x) { return clamp(Math.round(num(x?.phase, 1)), 1, PHMAX); }
function phased(g = S.g) { return !!g && (g.plantings.some(x => phaseOf(x) > 1 && !plantById(x.plantId)?.existing) || g.areas.some(a => a.plantId && phaseOf(a) > 1)); }
/* how many phases the garden has: those set up in the strip, and any a plant is in; gardens from before the strip kept three names */
function phaseCount(g = S.g) {
  if (!g) return 1;
  const used = Math.max(1, ...g.plantings.map(phaseOf), ...g.areas.filter(a => a.plantId).map(phaseOf));
  const legacy = Array.isArray(g.phaseNames) ? g.phaseNames.reduce((n, v, i) => String(v || '').trim() ? i + 1 : n, 0) : 0;
  return clamp(Math.max(used, Array.isArray(g.phases) ? g.phases.length : legacy), 1, PHMAX);
}
/* the phase list as stored, made the right length; an older garden's three names move into it */
function ensurePhases(g = S.g) {
  const n = phaseCount(g), old = Array.isArray(g.phases) ? g.phases : (g.phaseNames || []).map(v => ({ name: String(v || '') }));
  g.phases = Array.from({ length: n }, (_, i) => ({ name: String(old[i]?.name || '').slice(0, 80), date: String(old[i]?.date || '').slice(0, 40) }));
  delete g.phaseNames; return g.phases;
}
function phaseName(k, g = S.g) { return String((Array.isArray(g?.phases) ? g.phases[k - 1]?.name : g?.phaseNames?.[k - 1]) || '').trim(); }
function phaseDate(k, g = S.g) { return String((Array.isArray(g?.phases) && g.phases[k - 1]?.date) || '').trim(); }
const OFF_PH = Infinity;
function phaseTitle(k, g = S.g) { if (k === OFF_PH) return 'Not on the plan'; const n = phaseName(k, g), d = phaseDate(k, g); return 'Phase ' + k + (n ? ': ' + n : '') + (d ? ' (' + d + ')' : ''); }
function planPhases(g = S.g) { return phased(g) && bk().phasePages !== false ? [...new Set([...g.plantings, ...g.areas.filter(a => a.plantId)].map(phaseOf))].sort((a, b) => a - b) : [0]; }
function phaseView() { return S.print ? (S.print.phase || 0) : (S.phaseView || 0); }
function phaseState(x, v = phaseView()) { if (!v || x?.plantId && plantById(x.plantId)?.existing) return '';   /* existing plants are there from the start */ return phaseOf(x) === v ? '' : 'faint'; }
/* the phase new plants go into: the one being viewed, or, while all phases show, the one last picked in the strip */
function curPhase() { return clamp(S.phaseView || S.phaseCur || 1, 1, phaseCount()); }
function stampPhase(o, from) { const k = from ? phaseOf(from) : curPhase(); if (k > 1) o.phase = k; return o; }
/* new plants in each phase: count, cost and species, for the plan pages and the schedule's subtotals */
function phaseTotals() {
  const m = new Map();
  const add = (p, k, q) => { if (!p || p.existing) return; if (!m.has(k)) m.set(k, { qty: 0, cost: 0, sp: new Set() }); const r = m.get(k); r.qty += q; r.cost += num(p.cost) * q; r.sp.add(p.id); };
  for (const pl of S.g?.plantings || []) add(plantById(pl.plantId), phaseOf(pl), Math.max(1, pl.qty || 1));
  for (const a of S.g?.areas || []) if (a.kind === 'drift') add(plantById(a.plantId), phaseOf(a), driftQty(a));
  for (const it of offList()) if (it.qty) add(plantById(it.pid), OFF_PH, it.qty);   // not on the plan, so in no phase: a subtotal of their own, last
  return m;
}
function isVisible(p) { if (!p) return true; if (p.existing && !S.showExisting) return false; return S.layers.has(layerOf(p.role)); }
function driftQty(a) { return Math.max(1, Math.round(areaOf(a) * num(a.density, defaultDensity(plantById(a.plantId))))); }

/* ---------- history & saving ---------- */
function pushHistory(entry) { S.history.push(entry); if (S.history.length > 60) S.history.shift(); S.future = []; updateUndo(); }
/* a garden's own edits go when another garden opens; species and database changes (objects) stay undoable */
function clearHistory() { S.history = S.history.filter(e => typeof e !== 'string'); S.future = S.future.filter(e => typeof e !== 'string'); updateUndo(); }
function updateUndo() { for (const id of ['undoBtn', 'dbUndo', 'prUndo']) { const b = $(id); if (b) b.disabled = !S.history.length; } for (const id of ['redoBtn', 'dbRedo', 'prRedo']) { const b = $(id); if (b) b.disabled = !S.future.length; } }
function checkpoint() { if (S.g) pushHistory(JSON.stringify(S.g)); }
function restoreGarden(json) { S.g = JSON.parse(json); S.multi = []; if (S.sel && !findSel()) S.sel = null; if (S.bedSel && !beds().some(b => b.id === S.bedSel)) S.bedSel = null; if (S.blockSel && !(S.g.blocks || []).some(b => b.id === S.blockSel)) S.blockSel = null;   /* nothing left selected that undo took away */ const ps = $('presSet'); if (ps) delete ps.dataset.for;   /* the booklet settings shown afresh too */ saveGarden(); renderAll(); }
/* species edits are kept in the same undo list as { plants: [{ id, before, after }] } */
async function applyPlantChange(entry, side) {
  let failed = 0;
  for (const c of entry.plants) {
    const rec = c[side];
    try {
      if (rec) { const body = { ...rec }; delete body.id; if (S.online) await S.db.doc('plants/' + c.id).set(body); upsertPlant({ id: c.id, ...body }); }
      else { if (S.online) await S.db.doc('plants/' + c.id).delete(); S.plants = S.plants.filter(p => p.id !== c.id); if (S.activePlant === c.id) S.activePlant = null; }
    } catch { failed++; }
  }
  if (entry.garden && S.g?.id === entry.garden.id) restoreGarden(entry.garden[side]);   /* a species copied for this garden only: the garden goes back too */
  else if (entry.garden) entry.gardens = [...(entry.gardens || []).filter(c => c.id !== entry.garden.id), { id: entry.garden.id, before: JSON.parse(entry.garden.before), after: JSON.parse(entry.garden.after) }], delete entry.garden;   /* that garden isn't open any more: put it back as a stored one */
  for (const c of entry.gardens || []) {   /* other gardens a change reached (plants taken off their plans, gardens a backup restored) */
    const rec = c[side];
    try {
      unsaved.delete(c.id);
      if (rec) {
        const body = JSON.parse(JSON.stringify(rec)); delete body.id; body.updatedAt = Date.now();
        if (S.online) await S.db.doc('gardens/' + c.id).set(body);
        const g = normGarden(c.id, body); S.gardens = [...S.gardens.filter(x => x.id !== c.id), g].sort((a, b) => a.name.localeCompare(b.name));
        if (S.g?.id === c.id) { S.g = JSON.parse(JSON.stringify(g)); S.sel = null; S.multi = []; }
      } else {
        if (S.online) await S.db.doc('gardens/' + c.id).delete();
        S.gardens = S.gardens.filter(x => x.id !== c.id);
        if (S.g?.id === c.id) { S.g = null; S.sel = null; S.multi = []; const next = S.gardens.find(x => !x.example) || S.gardens[0]; if (next) { S.g = JSON.parse(JSON.stringify(next)); store.set('gpm.last', next.id); } resetView(); }
      }
    } catch { failed++; }
  }
  setStatus(failed ? 'Some species changes couldn’t be ' + (side === 'before' ? 'undone' : 'redone') : (side === 'before' ? 'Species change undone' : 'Species change redone'), !!failed);
  if (S.editPlant) { S.editPlant = null; S.confirm = null; }
  renderAll();
}
function undo() {
  flushSpLive();   // a plan colour still being chosen is saved first, so it is what gets undone
  const prev = S.history.pop(); if (prev == null) return;
  if (typeof prev === 'string') { if (!S.g) return; S.future.push(JSON.stringify(S.g)); restoreGarden(prev); }
  else { S.future.push(prev); applyPlantChange(prev, 'before'); }
  updateUndo();
}
function redo() {
  flushSpLive();   // a plan colour still being chosen is saved first, so it is what gets undone
  const next = S.future.pop(); if (next == null) return;
  if (typeof next === 'string') { if (!S.g) return; S.history.push(JSON.stringify(S.g)); restoreGarden(next); }
  else { S.history.push(next); applyPlantChange(next, 'after'); }
  updateUndo();
}
/* ---------- storage: everything is kept in this browser (IndexedDB), nothing is sent anywhere ---------- */
const BLOB_URLS = new Map();
function blobUrl(id) { return id ? BLOB_URLS.get(id) || '' : ''; }
function idbOpen() {
  return new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error('this browser has no local storage'));
    const r = indexedDB.open('sevenlayers', 1);
    r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('docs')) d.createObjectStore('docs'); if (!d.objectStoreNames.contains('files')) d.createObjectStore('files'); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error || new Error('storage is blocked in this browser'));
    r.onblocked = () => rej(new Error('SevenLayers is open in another tab that needs reloading'));
  });
}
/* two kinds of backend: IndexedDB, or plain maps (used by the tests, or when the browser blocks storage) */
async function idbBackend() {
  const d = await idbOpen();
  const tx = (st, mode, fn) => new Promise((res, rej) => { const t = d.transaction(st, mode), o = t.objectStore(st); const r = fn(o); t.oncomplete = () => res(r?.result); t.onerror = t.onabort = () => rej(t.error || new Error('couldn’t write to storage')); });
  const all = st => new Promise((res, rej) => { const out = new Map(), r = d.transaction(st).objectStore(st).openCursor(); r.onsuccess = () => { const c = r.result; if (!c) return res(out); out.set(c.key, c.value); c.continue(); }; r.onerror = () => rej(r.error); });
  return { all, get: (st, k) => tx(st, 'readonly', o => o.get(k)), put: (st, k, v) => tx(st, 'readwrite', o => { o.put(v, k); }), del: (st, k) => tx(st, 'readwrite', o => { o.delete(k); }) };
}
function mapBackend(docs, files) {
  const M = { docs, files };
  return { all: async st => new Map(M[st]), get: async (st, k) => M[st].get(k), put: async (st, k, v) => { M[st].set(k, v); }, del: async (st, k) => { M[st].delete(k); } };
}
async function openStorage() {
  let be, persistent = true;
  if (window.__mock) be = mapBackend(window.__mock.store, window.__mock.blobs);
  else { try { be = await idbBackend(); } catch (e) { persistent = false; be = mapBackend(new Map(), new Map()); S.storageError = e?.message || ''; } }
  const docs = await be.all('docs'), files = await be.all('files');
  for (const [id, b] of files) BLOB_URLS.set(id, URL.createObjectURL(b));
  const subs = new Set(), chan = window.BroadcastChannel ? new BroadcastChannel('sevenlayers') : null;
  const parent = k => k.split('/').slice(0, -1).join('/');
  const freeze = o => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); for (const v of Object.values(o)) freeze(v); } return o; };
  const meta = { fromCache: false, hasPendingWrites: false };
  const snapDoc = k => ({ id: k.split('/').pop(), exists: docs.has(k), data: () => (docs.has(k) ? freeze(JSON.parse(JSON.stringify(docs.get(k)))) : undefined), metadata: meta });
  const snapCol = c => { const list = [...docs.keys()].filter(k => parent(k) === c).sort().map(snapDoc); return { docs: list, size: list.length, empty: !list.length, metadata: meta }; };
  let queued = false;
  const notify = () => { if (queued) return; queued = true; setTimeout(() => { queued = false; for (const f of subs) f(); }, 0); };
  const watch = f => { subs.add(f); setTimeout(f, 0); return () => subs.delete(f); };
  /* another tab changed something: pick it up */
  if (chan) chan.onmessage = async e => { const { st, k } = e.data || {}; if (!k) return; try { const v = await be.get(st, k); if (st === 'docs') { if (v === undefined) docs.delete(k); else docs.set(k, v); notify(); } else if (v && !BLOB_URLS.has(k)) BLOB_URLS.set(k, URL.createObjectURL(v)); } catch {} };
  const tell = (st, k) => { try { chan?.postMessage({ st, k }); } catch {} };
  const doc = k => ({ id: k.split('/').pop(),
    get: async () => snapDoc(k),
    set: async data => { const v = JSON.parse(JSON.stringify(data)); await be.put('docs', k, v); docs.set(k, v); notify(); tell('docs', k); },
    delete: async () => { await be.del('docs', k); docs.delete(k); notify(); tell('docs', k); },
    onSnapshot: next => watch(() => next(snapDoc(k))) });
  const col = c => ({ get: async () => snapCol(c), onSnapshot: next => watch(() => next(snapCol(c))) });
  const db = { doc, collection: col };
  const assets = {
    upload: async (blob, o) => { const id = uid() + uid(); const b = new Blob([blob], { type: o?.type || blob.type }); await be.put('files', id, b); BLOB_URLS.set(id, URL.createObjectURL(b)); tell('files', id); return { id }; },
    get: async id => be.get('files', id),
    delete: async id => { await be.del('files', id); const u = BLOB_URLS.get(id); if (u) URL.revokeObjectURL(u); BLOB_URLS.delete(id); return { deleted: true }; },
    list: async () => ({ assets: [...(await be.all('files')).keys()].map(id => ({ id })) }) };
  if (persistent && navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  return { db, assets, persistent };
}
/* hand the browser a file to save */
async function saveFile(name, blob) {
  if (window.__mock) { window.__mock.saved.push({ filename: name, blob }); return; }
  const u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60000);
}
/* saves are taken as a copy of the garden at the moment of saving, so switching garden mid-save can't lose or misfile either one.
   A save that fails is kept and tried again, and the tab warns before closing while anything is unsaved. */
let saveTimer = null, saving = null, retryTimer = null;   // saving: the write under way, so callers can wait for it
const unsaved = new Map();   // garden id → its body still to write
function saveGarden() {
  if (!S.g) return;
  S.g.updatedAt = Date.now();
  if (!S.online) { setStatus('Not saved in this view'); return; }
  setStatus('Unsaved changes…');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 700);
}
async function flushSave() {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  if (!S.online) return;
  if (S.g) { const body = JSON.parse(JSON.stringify(S.g)); delete body.id; unsaved.set(S.g.id, body); }
  if (saving) return saving;
  if (!unsaved.size) return;
  clearTimeout(retryTimer); retryTimer = null; setStatus('Saving…');
  let err = null;
  saving = (async () => {
    while (unsaved.size) {
      const [id, body] = unsaved.entries().next().value;
      try { await S.db.doc('gardens/' + id).set(body); if (unsaved.get(id) === body) unsaved.delete(id); }
      catch (e) { err = e; break; }
    }
  })();
  await saving; saving = null;
  if (err) {
    setStatus(err?.name === 'QuotaExceededError' ? 'Not saved: this browser’s storage is full. Delete an old garden or free up disk space.' : 'Couldn’t save: ' + (err?.message || 'try again') + '. Trying again…', true);
    retryTimer = setTimeout(() => { retryTimer = null; if (!saving) flushSave(); }, 5000);
    return;
  }
  setStatus(S.note || (S.persistent === false ? 'Not saved: this browser is blocking storage' : 'Saved'), S.persistent === false && !S.note); S.note = null;
}
window.addEventListener('beforeunload', e => { if (saveTimer || saving || unsaved.size) { flushNow(); e.preventDefault(); e.returnValue = ''; } });
/* write anything still waiting as the tab is hidden or closed */
function flushNow() {
  if (saveTimer) { clearTimeout(saveTimer); flushSave(); }
  if (prefTimer && S.online) { clearTimeout(prefTimer); prefTimer = null; S.db.doc('settings/prefs').set({ ...S.prefs }).catch(() => {}); }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushNow(); });
window.addEventListener('pagehide', flushNow);
const busy = () => saveTimer || saving || unsaved.size || S.drag;

/* ---------- selection ---------- */
function findSel() {
  if (!S.sel || !S.g) return null;
  const list = S.sel.kind === 'area' ? S.g.areas : S.g.plantings;
  return list.find(x => x.id === S.sel.id) || null;
}
/* your own labels on the plan (the Label tool): a label left empty when you move on is dropped */
const TXT_COLS = [['', 'Plan lettering'], ['#222222', 'Black'], ['#6f6f6f', 'Grey'], ['#2f6b3a', 'Green'], ['#2f5d8a', 'Blue'], ['#8a5a2b', 'Brown'], ['#a8322a', 'Red']];
const txtStyle = x => ({ bold: x.b !== false, italic: !!x.i, under: !!x.u, caps: x.k !== false,   /* set by default like an area's name on the plan: capitals, spaced, semibold */ align: ['start', 'end'].includes(x.a) ? x.a : 'middle', col: TXT_COLS.some(c => c[0] && c[0] === x.c) ? x.c : '' });
function setTxtSel(id) { const was = S.txtSel; S.txtSel = id || null; if (was && was !== id && S.g?.texts) { const x = S.g.texts.find(q => q.id === was); if (x && !String(x.t || '').trim()) { S.g.texts = S.g.texts.filter(q => q !== x); saveGarden(); } } }
function select(kind, id) { setTxtSel(null); S.sel = kind ? { kind, id } : null; S.multi = []; S.blockSel = null; S.lblSel = null; if (S.confirm === 'underlay') S.confirm = null; renderInspector(); renderMap(); }
function isSelected(kind, id) { return (S.sel?.kind === kind && S.sel.id === id) || S.multi.some(m => m.kind === kind && m.id === id); }
function itemOf(m) { return (m.kind === 'area' ? S.g.areas : S.g.plantings).find(x => x.id === m.id) || null; }
function selectedItems() { if (!S.g) return []; const list = S.multi.length ? S.multi : S.sel ? [S.sel] : []; return list.map(m => ({ ...m, it: itemOf(m) })).filter(m => m.it); }
function selectMany(list) {
  if (list.length <= 1) { select(list[0]?.kind || null, list[0]?.id); return; }
  S.sel = null; S.multi = list; S.blockSel = null; S.lblSel = null; renderInspector(); renderMap();
}
function toggleSelect(kind, id) {
  const cur = S.multi.length ? S.multi.slice() : S.sel ? [S.sel] : [];
  const i = cur.findIndex(m => m.kind === kind && m.id === id);
  if (i >= 0) cur.splice(i, 1); else cur.push({ kind, id });
  selectMany(cur);
}
function removeSel() {
  if (S.txtSel) { checkpoint(); S.g.texts = (S.g.texts || []).filter(x => x.id !== S.txtSel); S.txtSel = null; saveGarden(); renderInspector(); renderMap(); return; }
  if (S.bedSel && S.tool === 'bed') { removeBed(); return; }
  if (S.blockSel) { removeBlock(); return; }
  if (S.multi.length) {
    const items = selectedItems(); if (!items.length) return;
    checkpoint();
    const ids = new Set(items.map(m => m.id));
    S.g.plantings = S.g.plantings.filter(x => !ids.has(x.id)); S.g.areas = S.g.areas.filter(x => !ids.has(x.id));
    S.multi = []; S.sel = null; saveGarden(); renderAll(); return;
  }
  const it = findSel(); if (!it) return;
  checkpoint();
  const key = S.sel.kind === 'area' ? 'areas' : 'plantings';
  S.g[key] = S.g[key].filter(x => x !== it);
  S.sel = null; saveGarden(); renderAll();
}

/* ---------- labels moved or hidden by hand ----------
   a label's key is 's' + species id for a species' one label (around the edge, or on the plan in full), or 'p' + planting id
   for a planting's own label (its code on the plan, or its label when labels sit on the plan) */
function lblPlanting(key) { return key?.[0] === 'p' ? S.g?.plantings.find(x => x.id === key.slice(1)) || null : null; }
function lblArea(key) { return key?.[0] === 'a' ? S.g?.areas.find(x => x.id === key.slice(1)) || null : null; }   // a plant drift's label, 'a' + area id
function lblBed(key) { return key?.[0] === 'b' ? beds().find(x => x.id === key.slice(1)) || null : null; }   // the name of an area drawn with the Area tool, 'b' + its id
function setLabelPos(key, x, y, d) {
  const g = S.g; if (!g) return;
  if (key[0] === 's') { g.labelAt = { ...(g.labelAt || {}), [key.slice(1)]: { x: r2(x), y: r2(y) } }; return; }
  const bd = lblBed(key); if (bd) { bd.lx = r2(x - d.bx); bd.ly = r2(y - d.by); return; }   // kept relative to where it goes on its own, so it moves with the area
  const ar = lblArea(key); if (ar) { const c = centreOf(ar); ar.lx = r2(x - c.x); ar.ly = r2(y - c.y); return; }   // kept relative to the area, so it moves with it
  const pl = lblPlanting(key); if (!pl) return;
  if (edgeLabels()) { pl.kx = +(x - d.ax).toFixed(3); pl.ky = +(y - d.ay).toFixed(3); }
  else { pl.lx = r2(x - pl.x); pl.ly = r2(y - pl.y); }
}
function labelState(key, hide) {   // hide or show one label
  const g = S.g; if (!g) return;
  checkpoint();
  if (key[0] === 's') { const h = { ...(g.labelHide || {}) }; if (hide) h[key.slice(1)] = true; else delete h[key.slice(1)]; g.labelHide = Object.keys(h).length ? h : undefined; }
  else { const pl = lblPlanting(key) || lblArea(key) || lblBed(key); if (pl) { if (hide) pl.lhide = true; else delete pl.lhide; } }
  if (hide) S.lblSel = null;
  saveGarden(); renderInspector(); renderMap();
}
/* labels stacked by dropping one on another: g.labelJoin maps a label's key to the key of the label it was dropped on.
   On the plan, a planting's label joins another planting's ('p' to 'p'): the same plant's labels become one, with its total,
   and a different plant's label stacks under it; each plant keeps a line to its label. Around the edge, a species' label
   stacks under another species' ('s' to 's'), and a patch's code dropped on its own species' label is replaced by a line to it */
function joinRoot(key) { const J = S.g?.labelJoin; let k = key, n = 0; while (J?.[k] && n++ < 50) k = J[k]; return k; }
function unjoinLabel(key) { const g = S.g; if (!g?.labelJoin?.[key]) return false; delete g.labelJoin[key]; if (!Object.keys(g.labelJoin).length) delete g.labelJoin; return true; }
function canJoin(src, dst) {
  if (!src || !dst || src === dst || !/^[sp]/.test(src) || !/^[sp]/.test(dst) || joinRoot(dst) === src) return false;
  return edgeLabels() || (src[0] === 'p' && dst[0] === 'p');
}
function joinLabels(src, dst) {
  const g = S.g; if (!g || !canJoin(src, dst)) return false;
  const J = { ...(g.labelJoin || {}) }, sp = k => k[0] === 's' ? k.slice(1) : lblPlanting(k)?.plantId;
  const set = (a, b) => {
    if (a === b) return; J[a] = b;
    if (a[0] === 'p') for (const q of S.blockMem?.get(a.slice(1)) || []) { const k = 'p' + q.id; if (k === a) continue; delete J[k]; for (const x in J) if (J[x] === k) J[x] = a; }   // one label for the block: an old stack left on another of its plants would come back if the label moved to it
    if (a[0] === 's') { if (g.labelAt) { delete g.labelAt[a.slice(1)]; if (!Object.keys(g.labelAt).length) delete g.labelAt; } }
    else { const pl = lblPlanting(a); if (pl) for (const k of ['lx', 'ly', 'kx', 'ky']) delete pl[k]; }
  };
  if (edgeLabels()) {
    const a = sp(src), b = sp(dst); if (a == null || b == null) return false;
    if (a === b) { const c = src[0] === 'p' ? src : dst[0] === 'p' ? dst : null; if (!c) return false; set(c, 's' + a); }   // a patch joins its own species' label
    else { const t = joinRoot('s' + b); if (t === 's' + a) return false; set('s' + a, t); if (src[0] === 'p') set(src, 's' + a); }
  } else set(src, joinRoot(dst));
  g.labelJoin = J;
  return true;
}
/* on the plan: labels joined to another are drawn with it (see placeOnPlan) */
function planJoin(LBL) {
  const J = S.g?.labelJoin; if (!J) return;
  const at = new Map(); LBL.forEach((l, i) => { if (l.o?.key && !l.raw) at.set(l.o.key, i); });
  LBL.forEach((l, i) => {
    const k = l.o?.key; if (!k || !J[k]) return;
    const t = at.get(joinRoot(k)); if (t == null || t === i) return;
    const T = LBL[t]; (T.stack ||= []).push(l); l.joined = true;
    if (l.pid != null && l.pid === T.pid && l.name === T.name) { l.merged = true; T.n = (T.n || 1) + (l.n || 1); if (S.prefs.labelQty && !/^\d+$/.test(T.name)) T.txt = T.n + ' ' + T.name; }
  });
}
function resetLabelAt(keys) {   // put labels back where they are placed automatically
  const g = S.g; if (!g) return;
  checkpoint();
  for (const key of keys) {
    unjoinLabel(key);
    if (key[0] === 's') { if (g.labelAt) { delete g.labelAt[key.slice(1)]; if (!Object.keys(g.labelAt).length) delete g.labelAt; } }
    else { const pl = lblPlanting(key) || lblArea(key) || lblBed(key); if (pl) for (const k of ['lx', 'ly', 'kx', 'ky']) delete pl[k]; }
  }
  saveGarden(); renderInspector(); renderMap();
}
function labelCounts() {
  const g = S.g; if (!g) return { moved: 0, hidden: 0 };
  const own = [...g.plantings, ...g.areas, ...beds()];
  return { moved: Object.keys(g.labelAt || {}).length + Object.keys(g.labelJoin || {}).length + own.filter(x => x.lx != null || x.kx != null).length,
    hidden: Object.keys(g.labelHide || {}).length + own.filter(x => x.lhide).length };
}
function renderLblActs(show) {
  const el = $('lblActs'); if (!el) return;
  const c = show && S.g ? labelCounts() : { moved: 0, hidden: 0 };
  el.hidden = !(c.moved || c.hidden);
  $('lblActBtns').innerHTML = (c.hidden ? `<button class="btn sm" type="button" data-act="showAllLabels" title="Show every label you hid">Show hidden labels (${c.hidden})</button>` : '')
    + (c.moved ? `<button class="btn sm" type="button" data-act="resetAllLabels" title="Put every label you moved back where it was placed automatically">Reset all labels</button>` : '');
}
/* the inspector's label buttons for a planting */
function labelActs(it) {
  const g = S.g, pid = it.plantId, on = S.lblSel && (S.lblSel.plid === it.id || S.lblSel.key === 's' + pid || S.lblSel.key === 'a' + it.id) ? S.lblSel : null;
  const moved = it.lx != null || it.kx != null || !!g.labelAt?.[pid] || !!g.labelJoin?.['p' + it.id] || !!g.labelJoin?.['s' + pid], hidden = !!it.lhide || !!g.labelHide?.[pid];
  return (on ? '<button class="btn sm" type="button" data-act="hideLabel" title="Hide this label (Delete). The plant stays.">Hide label</button>' : '')
    + (hidden ? '<button class="btn sm" type="button" data-act="showLabel" title="Show this plant’s hidden label again">Show label</button>' : '')
    + (moved ? '<button class="btn sm" type="button" data-act="resetLabel" title="Put the label back where it was placed automatically">Reset label</button>' : '');
}

