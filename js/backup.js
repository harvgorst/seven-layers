'use strict';
/* ---------- backup and restore ---------- */
const BACKUP_FORMAT = 1, BKP = { busy: false, msg: '', err: false };
const IMG_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'];
function setBackupMsg(t, err) { BKP.msg = t; BKP.err = !!err; const el = $('bkpMsg'); if (el) { el.textContent = t; el.style.color = err ? 'var(--crit)' : ''; } setStatus(t, err); }
/* a backup file is outside data: everything is checked and rebuilt field by field before it is used */
const safeId = v => (typeof v === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(v) ? v : null);
const str = (v, max = 300) => (typeof v === 'string' ? v : v == null ? '' : String(v)).slice(0, max);
const numOrNull = v => { const n = typeof v === 'number' ? v : parseFloat(v); return Number.isFinite(n) ? n : null; };
const monthOrNull = v => { const n = Math.round(numOrNull(v) ?? 0); return n >= 1 && n <= 12 ? n : null; };
const hexOrNull = v => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : null);
function cleanPlant(d) {
  const id = safeId(d?.id); if (!id) return null;
  const p = { id, common: str(d.common, 200), botanical: str(d.botanical, 200), cultivar: str(d.cultivar, 200), role: layerOf(d.role), existing: !!d.existing,
    height: numOrNull(d.height), spread: Math.max(0.05, numOrNull(d.spread) ?? 0.5), potSpread: numOrNull(d.potSpread), cost: numOrNull(d.cost) == null ? null : Math.max(0, numOrNull(d.cost)),
    supply: str(d.supply, 200), supplier: str(d.supplier, 200), floweringGroup: str(d.floweringGroup, 40), flowerFrom: monthOrNull(d.flowerFrom), flowerTo: monthOrNull(d.flowerTo), flowerColor: hexOrNull(d.flowerColor), flowerColorName: str(d.flowerColorName, 60) };
  if (!p.common) p.common = p.botanical || 'Unnamed';
  if (safeId(d.photoId)) p.photoId = d.photoId;
  if (d.photoCredit && typeof d.photoCredit === 'object') { const c = d.photoCredit, u = v => /^https:\/\/[^\s"<>]+$/.test(String(v || '')) ? String(v) : ''; p.photoCredit = { by: str(c.by, 120), licence: str(c.licence, 60), licUrl: u(c.licUrl), page: u(c.page), title: str(c.title, 200) }; }
  if (d.source && typeof d.source === 'object') p.source = { list: str(d.source.list, 64), listName: str(d.source.listName, 200), code: str(d.source.code, 80), stock: str(d.source.stock, 40), checkedAt: numOrNull(d.source.checkedAt) ?? 0 };
  if (FOLIAGE[d.foliage]) p.foliage = d.foliage;
  if (numOrNull(d.spacing) > 0) p.spacing = clamp(+d.spacing, 0.05, 20);
  if (numOrNull(d.density) > 0) p.density = clamp(+d.density, 0.1, 200);
  if (hexOrNull(d.planColor)) p.planColor = d.planColor;
  if (PATTERNS[d.planPattern]) p.planPattern = d.planPattern;
  const interest = cleanInterest(d.interest); if (interest.length) p.interest = interest;
  if (d.crop === true) { p.crop = true; if (monthOrNull(d.cropFrom)) { p.flowerFrom = monthOrNull(d.cropFrom); p.flowerTo = monthOrNull(d.cropTo) || p.flowerFrom; if (hexOrNull(d.cropColor)) { p.flowerColor = d.cropColor; p.flowerColorName = str(d.cropColorName, 60); } } }
  if (d.crop !== true && INTEREST[d.interestKind]) p.interestKind = d.interestKind;
  if (d.example) p.example = true;
  if (d.pfaf === true) p.pfaf = true;
  if (numOrNull(d.updatedAt) > 0) p.updatedAt = +d.updatedAt;
  return p;
}
function cleanInterest(list) { return (Array.isArray(list) ? list : []).slice(0, 8).map(x => (x && INTEREST[x.kind] && monthOrNull(x.from) ? { kind: x.kind, from: monthOrNull(x.from), to: monthOrNull(x.to) || monthOrNull(x.from), color: hexOrNull(x.color) || INTEREST[x.kind][3] } : null)).filter(Boolean); }
function cleanGarden(d) {
  const id = safeId(d?.id); if (!id) return null;
  const xy = v => r2(clamp(numOrNull(v) ?? 0, -1000, 2000));
  const g = { id, name: str(d.name, 200) || 'Untitled garden', client: str(d.client, 200), width: clamp(numOrNull(d.width) ?? 10, 1, 500), depth: clamp(numOrNull(d.depth) ?? 8, 1, 500),
    north: ((Math.round(numOrNull(d.north) ?? 0) % 360) + 360) % 360, updatedAt: Date.now(), underlay: null, areas: [], plantings: [] };
  for (const x of Array.isArray(d.plantings) ? d.plantings : []) {
    const pid = safeId(x?.plantId); if (!pid) continue;
    const pl = { id: safeId(x.id) || uid(), plantId: pid, x: xy(x.x), y: xy(x.y), qty: clamp(Math.round(numOrNull(x.qty) ?? 1), 1, 500) };
    if (STATUS[x.status]) pl.status = x.status;
    if (safeId(x.row)) { pl.row = x.row; pl.rowI = clamp(Math.round(numOrNull(x.rowI) ?? 0), 0, 400); }
    if (x.note) pl.note = str(x.note, 300);
    for (const k of ['height', 'spread', 'lx', 'ly', 'kx', 'ky']) { const n = numOrNull(x[k]); if (n != null) pl[k] = clamp(n, -500, 500); }
    if (x.lhide === true) pl.lhide = true;
    if (phaseOf(x) > 1) pl.phase = phaseOf(x);
    if (typeof x.role === 'string' && ROLES[x.role]) pl.role = x.role;
    g.plantings.push(pl);
  }
  for (const a of Array.isArray(d.areas) ? d.areas : []) {
    const pid = safeId(a?.plantId); if (!pid || a.kind !== 'drift' || !Array.isArray(a.pts) || a.pts.length < 3) continue;
    const ar = { id: safeId(a.id) || uid(), kind: 'drift', plantId: pid, pts: a.pts.slice(0, 200).map(q => [xy(q?.[0]), xy(q?.[1])]), smooth: !!a.smooth, density: clamp(numOrNull(a.density) ?? 1, 0.1, 100) };
    for (const k of ['lx', 'ly']) { const n = numOrNull(a[k]); if (n != null) ar[k] = clamp(n, -500, 500); }
    if (a.lhide === true) ar.lhide = true;
    if (phaseOf(a) > 1) ar.phase = phaseOf(a);
    if (areaOf(ar) >= 0.01) g.areas.push(ar);   /* an area with no size would still count a plant */
  }
  const u = d.underlay;
  if (u && typeof u === 'object' && numOrNull(u.natW) > 0 && numOrNull(u.natH) > 0)
    g.underlay = { assetId: safeId(u.assetId), kind: str(u.kind, 20), name: str(u.name, 200), natW: +u.natW, natH: +u.natH, mPerPx: numOrNull(u.mPerPx) > 0 ? +u.mPerPx : 0.01, opacity: clamp(numOrNull(u.opacity) ?? 0.6, 0.1, 1), calibrated: !!u.calibrated, ...(numOrNull(u.ox) ? { ox: +u.ox } : {}), ...(numOrNull(u.oy) ? { oy: +u.oy } : {}) };
  if (d.spOver && typeof d.spOver === 'object') {   // the garden's own colours, patterns and sizes for species
    const o = Object.fromEntries(Object.entries(d.spOver).filter(([k, v]) => k.length < 80 && v && typeof v === 'object').slice(0, 2000).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).filter(([f, x]) => SP_OWN.includes(f) && (typeof x === 'string' ? x.length < 80 : Number.isFinite(x))))]).filter(([, v]) => Object.keys(v).length));
    if (Object.keys(o).length) g.spOver = o;
  }
  const b = d.booklet;
  if (b && typeof b === 'object') g.booklet = { subtitle: str(b.subtitle, 200), designer: str(b.designer, 200), site: str(b.site, 300), date: str(b.date, 80), intro: str(b.intro, 2000), notes: str(b.notes, 4000),
    numberPlan: !!b.numberPlan, ...(b.planDraw === 'print' ? { planDraw: 'print' } : {}), ...(b.palSplit === 'zone' ? { palSplit: 'zone' } : {}), ...(Array.isArray(b.meta) ? { meta: b.meta.filter(m => m && typeof m === 'object').slice(0, 30).map(m => ({ ...(META_KEYS.includes(m.k) ? { k: m.k } : { v: str(m.v, 300) }), l: str(m.l, 60) })) } : {}), ...(BK_PAPERS.includes(b.paper) && b.paper !== 'A4' ? { paper: b.paper } : {}), ...(['A1', 'A2', 'A3', 'A4page', 'none'].includes(b.coverScale) ? { coverScale: b.coverScale } : {}), ...(TEXT_PTS.includes(numOrNull(b.textPt)) ? { textPt: numOrNull(b.textPt) } : {}), phasePages: b.phasePages !== false, planCounts: !!b.planCounts, ...Object.fromEntries(['planNameSize', 'planFigSize', 'planKeySize'].filter(k => numOrNull(b[k]) != null).map(k => [k, clamp(numOrNull(b[k]), 50, 250)])), ...(b.fmt && typeof b.fmt === 'object' ? { fmt: Object.fromEntries(Object.entries(b.fmt).filter(([k, f]) => k.length < 200 && f && typeof f === 'object').slice(0, 500).map(([k, f]) => [k, {
      ...(numOrNull(f.s) ? { s: clamp(numOrNull(f.s), 0.3, 8) } : {}), ...(typeof f.b === 'boolean' ? { b: f.b } : {}), ...(f.i ? { i: true } : {}),
      ...(['left', 'center', 'right'].includes(f.a) ? { a: f.a } : {}), ...(/^#[0-9a-f]{6}$/i.test(f.c || '') ? { c: f.c } : {}) }])) } : {}), ...(Array.isArray(b.boxes) ? { boxes: b.boxes.filter(n => n && typeof n.pk === 'string').slice(0, 200).map((n, i) => ({ id: str(n.id, 40) || 'n' + i, pk: str(n.pk, 200), ...(n.t === 'img' ? { t: 'img', img: safeId(n.img) || '', r: clamp(numOrNull(n.r) || 0.6, 0.02, 50), ...(typeof n.cap === 'string' ? { cap: str(n.cap, 300) } : {}) } : { style: ['plain', 'sub', 'boxed', 'heading'].includes(n.style) ? n.style : 'plain', head: str(n.head, 2000), text: str(n.text, 4000),
        ...(Array.isArray(n.runs) ? { runs: n.runs.filter(r => Array.isArray(r) && typeof r[0] === 'string').slice(0, 500).map(r => [r[0].slice(0, 4000), String(r[1] || '').replace(/[^bir]/g, '').slice(0, 3)]) } : {}) }),
      x: clamp(numOrNull(n.x) ?? 60, 0, 1123), y: clamp(numOrNull(n.y) ?? 60, 0, 1123), w: clamp(numOrNull(n.w) ?? 280, 30, 1123),
      ...(numOrNull(n.ax) != null ? { ax: clamp(numOrNull(n.ax), 0, 1123), ay: clamp(numOrNull(n.ay) ?? 0, 0, 1123) } : {}) })) } : {}), ...(b.edits && typeof b.edits === 'object' ? { edits: Object.fromEntries(Object.entries(b.edits).filter(([k, v]) => typeof v === 'string' && k.length < 200).slice(0, 500).map(([k, v]) => [k, v.slice(0, 2000)])) } : {}), planLabels: b.planLabels === 'numbers' ? 'numbers' : 'names', planOrient: ['portrait', 'auto'].includes(b.planOrient) ? b.planOrient : 'landscape', includeSupply: !!b.includeSupply, vat: clamp(numOrNull(b.vat) ?? 0, 0, 50),
    prices: ['none', 'rough', 'itemised'].includes(b.prices) ? b.prices : 'rough', band: clamp(numOrNull(b.band) ?? 15, 0, 50),
    pages: Object.fromEntries([...Object.keys(BK_DEFAULT().pages), ...(Array.isArray(b.extra) ? b.extra.map(x => x?.id) : [])].filter(safeId).map(k => [k, b.pages?.[k] !== false])),
    ...(Array.isArray(b.order) ? { order: b.order.filter(k => safeId(k)).slice(0, 80) } : {}),
    ...(Array.isArray(b.extra) ? { extra: b.extra.filter(x => x && safeId(x.id)).slice(0, 40).map(x => ({ id: x.id, title: str(x.title, 120), sub: str(x.sub, 200),
      blocks: (Array.isArray(x.blocks) ? x.blocks : []).filter(q => q && safeId(q.id) && ['p', 'h', 'img'].includes(q.t)).slice(0, 80).map(q => q.t === 'img'
        ? { id: q.id, t: 'img', img: safeId(q.img) || '', cap: str(q.cap, 300), w: ['third', 'half'].includes(q.w) ? q.w : 'full' } : { id: q.id, t: q.t, text: str(q.text, 4000) }) })) } : {}),
    lines: (Array.isArray(b.lines) ? b.lines : []).slice(0, 40).map(l => ({ label: str(l?.label, 200), amount: numOrNull(l?.amount) ?? 0 })) };
  const lat = numOrNull(d.lat), lon = numOrNull(d.lon);
  if (lat != null && lon != null && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) { g.lat = lat; g.lon = lon; }
  const blocks = (Array.isArray(d.blocks) ? d.blocks : []).slice(0, 200).filter(b => b && Array.isArray(b.pts) && b.pts.length >= 2)
    .map(b => ({ id: safeId(b.id) || uid(), pts: b.pts.slice(0, 100).map(q => [xy(q?.[0]), xy(q?.[1])]), closed: !!b.closed && b.pts.length >= 3, h: clamp(numOrNull(b.h) ?? 1.8, 0.1, 100) }));
  if (blocks.length) g.blocks = blocks;
  if (d.colors && typeof d.colors === 'object') { const c = {}; for (const [k, v] of Object.entries(d.colors)) if (safeId(k) && Number.isInteger(v) && v >= 0 && v < 1000) c[k] = v; g.colors = c; }
  if (d.sheet && typeof d.sheet === 'object') g.sheet = { paper: PAPER[d.sheet.paper] ? d.sheet.paper : 'A3', scale: SCALES.includes(+d.sheet.scale) ? +d.sheet.scale : 0, numbered: !!d.sheet.numbered, phase: clamp(Math.round(numOrNull(d.sheet.phase) ?? 0), 0, PHMAX), orient: ['landscape', 'portrait'].includes(d.sheet.orient) ? d.sheet.orient : 'auto' };
  if (d.example) g.example = true;
  if (Array.isArray(d.phases) && d.phases.length) g.phases = d.phases.slice(0, PHMAX).map(p => ({ name: str(p?.name, 80), date: str(p?.date, 40) }));
  else if (Array.isArray(d.phaseNames) && d.phaseNames.some(v => typeof v === 'string' && v.trim())) g.phaseNames = [0, 1, 2].map(i => str(d.phaseNames[i], 80));
  if (Array.isArray(d.beds)) { const beds = d.beds.map(b => Object.assign({ id: safeId(b?.id) || uid(), pts: (Array.isArray(b?.pts) ? b.pts : []).filter(q => Array.isArray(q)).slice(0, 400).map(([x, y]) => [r2(clamp(numOrNull(x) ?? 0, -1000, 2000)), r2(clamp(numOrNull(y) ?? 0, -1000, 2000))]) }, Number.isFinite(b?.ox) && Number.isFinite(b?.oy) ? { ox: r2(clamp(b.ox, -1000, 2000)), oy: r2(clamp(b.oy, -1000, 2000)) } : {}, b?.name ? { name: str(b.name, 60) } : {}, hexOrNull(b?.color) ? { color: b.color } : {}, ['guild', 'hedge', 'building', 'path', 'water', 'line', 'zone'].includes(b?.kind) ? { kind: b.kind } : {}, typeof b?.oudolf === 'boolean' ? { oudolf: b.oudolf } : {}, b?.leaf === 'deciduous' || b?.leaf === 'evergreen' ? { leaf: b.leaf } : {}, b?.straight === true || b?.straight === false ? { straight: b.straight } : {}, Number.isFinite(b?.bh) ? { bh: clamp(b.bh, 0.3, 100) } : {}, SURFACES[b?.surf] ? { surf: b.surf } : {}, WATERS[b?.water] ? { water: b.water } : {}, b?.wood && typeof b.wood === 'object' ? { wood: { h: clamp(numOrNull(b.wood.h) ?? 12, 1, 60), dens: WOOD_DENS[b.wood.dens] ? b.wood.dens : 'light', leaf: b.wood.leaf === 'evergreen' ? 'evergreen' : 'deciduous' } } : {},
      Array.isArray(b?.list) ? { list: b.list.slice(0, 300).map(it => ({ pid: safeId(it?.pid), qty: numOrNull(it?.qty) == null ? null : clamp(Math.round(it.qty), 0, 100000), pct: numOrNull(it?.pct) == null ? null : clamp(+it.pct, 0, 100) })).filter(it => it.pid) } : {},
      numOrNull(b?.listPer) > 0 ? { listPer: clamp(+b.listPer, 0.1, 50) } : {}, numOrNull(b?.listRows) > 1 ? { listRows: clamp(Math.round(b.listRows), 1, 6) } : {},
      Array.isArray(b?.seq) ? { seq: b.seq.slice(0, 500).map(x => numOrNull(x?.gap) > 0 ? { gap: clamp(+x.gap, 0.1, 100) } : { pid: safeId(x?.pid) }).filter(x => x.gap || x.pid) } : {}, b?.seqRepeat === true ? { seqRepeat: true } : {})).filter(b => b.pts.length >= 3); if (beds.length) g.beds = beds; }
  if (d.aerial && Number.isFinite(+d.aerial.lat) && Number.isFinite(+d.aerial.lon) && Math.abs(d.aerial.lat) < 85 && Math.abs(d.aerial.lon) <= 180) g.aerial = { lat: +d.aerial.lat, lon: +d.aerial.lon, opacity: clamp(numOrNull(d.aerial.opacity) ?? 0.9, 0.1, 1) };
  if (Array.isArray(d.rows)) { const pt = v => Array.isArray(v) ? [r2(clamp(numOrNull(v[0]) ?? 0, -1000, 2000)), r2(clamp(numOrNull(v[1]) ?? 0, -1000, 2000))] : null;
    const rows = d.rows.slice(0, 500).map(r => ({ id: safeId(r?.id), a: pt(r?.a), b: pt(r?.b), c: pt(r?.c), gap: clamp(numOrNull(r?.gap) ?? 0.3, 0.05, 20) })).filter(r => r.id && r.a && r.b && r.c); if (rows.length) g.rows = rows; }
  if (Array.isArray(d.unplaced)) { const u = d.unplaced.filter(it => safeId(it?.pid)).slice(0, 500).map(it => ({ pid: it.pid, qty: numOrNull(it.qty) > 0 ? clamp(Math.round(it.qty), 1, 100000) : null })); if (u.length) g.unplaced = u; }
  if (Array.isArray(d.palette)) g.palette = [...new Set(d.palette.map(safeId).filter(Boolean))].slice(0, 2000);
  if (typeof d.oudolf === 'boolean') g.oudolf = d.oudolf;
  if (d.areaInfo === true) g.areaInfo = true;
  if (d.planKey && typeof d.planKey === 'object') g.planKey = { x: xy(d.planKey.x), y: xy(d.planKey.y) };
  if (Array.isArray(d.texts)) g.texts = d.texts.filter(x => x && typeof x === 'object' && String(x.t || '').trim()).slice(0, 500).map(x => ({ id: str(x.id, 40) || uid(), x: xy(x.x), y: xy(x.y), t: str(x.t, 200), ...(numOrNull(x.s) ? { s: clamp(numOrNull(x.s), 0.3, 5) } : {}), ...(x.b === false ? { b: false } : {}), ...(x.i ? { i: true } : {}), ...(x.u ? { u: true } : {}), ...(x.k === false ? { k: false } : {}), ...(['start', 'end'].includes(x.a) ? { a: x.a } : {}), ...(TXT_COLS.some(c => c[0] && c[0] === x.c) ? { c: x.c } : {}) }));
  /* labels moved or hidden by hand: where each species' label sits, in plan metres, and which are hidden */
  if (d.labelAt && typeof d.labelAt === 'object') { const o = {}; for (const [k, v] of Object.entries(d.labelAt)) if (safeId(k) && numOrNull(v?.x) != null && numOrNull(v?.y) != null) o[k] = { x: xy(v.x), y: xy(v.y) }; if (Object.keys(o).length) g.labelAt = o; }
  if (d.labelJoin && typeof d.labelJoin === 'object') { const o = {}; for (const [k, v] of Object.entries(d.labelJoin)) if (typeof v === 'string' && /^[sp]/.test(k) && /^[sp]/.test(v) && safeId(k.slice(1)) && safeId(v.slice(1))) o[k] = v; if (Object.keys(o).length) g.labelJoin = o; }
  if (d.labelHide && typeof d.labelHide === 'object') { const o = {}; for (const [k, v] of Object.entries(d.labelHide)) if (safeId(k) && v === true) o[k] = true; if (Object.keys(o).length) g.labelHide = o; }
  return g;
}
const blobToB64 = blob => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1] || ''); fr.onerror = () => rej(fr.error); fr.readAsDataURL(blob); });
function b64ToBlob(b64, type) { const bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return new Blob([u8], { type }); }
async function buildBackup(kind) {
  if (saveTimer) { clearTimeout(saveTimer); await flushSave(); }
  const gardens = kind === 'library' ? [] : kind === 'garden' ? (S.g ? [S.g] : []) : S.gardens.map(g => (S.g && g.id === S.g.id ? S.g : g));
  let plants = S.plants;
  if (kind === 'garden') { const used = new Set(); for (const g of gardens) { for (const x of g.plantings) used.add(x.plantId); for (const a of g.areas) used.add(a.plantId); for (const id of g.palette || []) used.add(id); for (const it of g.unplaced || []) used.add(it.pid); } plants = plants.filter(p => used.has(p.id)); }
  const ids = new Set();
  for (const g of gardens) if (g.underlay?.assetId) ids.add(g.underlay.assetId);
  for (const g of gardens) for (const q of [...(g.booklet?.extra || []).flatMap(x => x.blocks || []), ...(g.booklet?.boxes || [])]) if (q.img) ids.add(q.img);
  for (const p of plants) if (p.photoId) ids.add(p.photoId);
  if (kind === 'all' && S.prefs.logoId) ids.add(S.prefs.logoId);
  const files = {}; let missing = 0, n = 0;
  for (const id of ids) {
    setBackupMsg(`Collecting pictures and plans (${++n} of ${ids.size})…`);
    try { const blob = await S.assets.get(id); if (!blob) throw new Error('missing'); files[id] = { type: blob.type || 'image/jpeg', data: await blobToB64(blob) }; } catch { missing++; }
  }
  const out = { app: 'SevenLayers', format: BACKUP_FORMAT, kind, exportedAt: new Date().toISOString(), gardens: JSON.parse(JSON.stringify(gardens)), plants: JSON.parse(JSON.stringify(plants)), files };
  if (kind === 'all') { out.prefs = JSON.parse(JSON.stringify(S.prefs)); delete out.prefs.esriKey; }   // your Esri key never goes into a backup file
  return { out, missing };
}
async function downloadBackup(kind) {
  if (BKP.busy) return;
  if (kind === 'garden' && !S.g) return;
  BKP.busy = true;
  try {
    const { out, missing } = await buildBackup(kind);
    const label = kind === 'garden' ? S.g.name || 'garden' : kind === 'library' ? 'plant library' : 'everything';
    const name = `SevenLayers backup - ${label.replace(/[\\/:*?"<>|]+/g, '').trim().slice(0, 80)} - ${new Date().toISOString().slice(0, 10)}.json`;
    await saveFile(name, new Blob([JSON.stringify(out)], { type: 'application/json' }));
    const what = [out.gardens.length && plural(out.gardens.length, 'garden'), out.plants.length && out.plants.length + ' species'].filter(Boolean).join(' and ') || 'nothing yet';
    setBackupMsg(`Backup saved (${what}).${missing ? ` ${plural(missing, 'picture')} couldn’t be included.` : ''}`);
  } catch (e) { setBackupMsg('Couldn’t make the backup: ' + (e?.message || 'try again'), true); }
  finally { BKP.busy = false; }
}
async function restoreBackup(file) {
  if (BKP.busy || !file) return;
  if (!S.online) { setBackupMsg('Nothing is saved in this view, so a backup can’t be restored here.', true); return; }
  BKP.busy = true;
  try {
    setBackupMsg('Reading the backup…');
    let data = null; try { data = JSON.parse(await file.text()); } catch {}
    if (!data || data.app !== 'SevenLayers' || !(data.format >= 1)) throw new Error('that file isn’t a SevenLayers backup.');
    if (data.format > BACKUP_FORMAT) throw new Error('that backup was made by a newer version of SevenLayers.');
    const files = data.files && typeof data.files === 'object' ? data.files : {};
    const have = new Set(); if (S.assets) { try { for (const a of (await S.assets.list()).assets) have.add(a.id); } catch {} }
    const moved = new Map(); let lost = 0;
    const asset = async id => {
      if (!safeId(id)) return null;
      if (moved.has(id)) return moved.get(id);
      let out = null; const f = Object.prototype.hasOwnProperty.call(files, id) ? files[id] : null;
      if (have.has(id)) out = id;
      else if (f && typeof f.data === 'string' && S.assets) { try { const type = IMG_TYPES.includes(f.type) ? f.type : 'image/jpeg'; out = (await S.assets.upload(b64ToBlob(f.data, type), { type })).id; } catch { lost++; } }
      else lost++;
      moved.set(id, out); return out;
    };
    const plants = (Array.isArray(data.plants) ? data.plants : []).map(cleanPlant).filter(Boolean);
    const gardens = (Array.isArray(data.gardens) ? data.gardens : []).map(cleanGarden).filter(Boolean);
    let addedP = 0, keptP = 0, newerP = 0, addedG = 0, replacedG = 0, first = null; const changes = [], restoredG = [], replace = (BKP.same || 'replace') === 'replace';
    for (const p of plants) {
      const local = plantById(p.id);
      if (local && !((p.updatedAt || 0) > (local.updatedAt || 0))) { keptP++; continue; }   /* the copy here is as new or newer */
      setBackupMsg(`Restoring species (${addedP + newerP + 1})…`);
      if (p.photoId) { p.photoId = await asset(p.photoId); if (!p.photoId) delete p.photoId; }
      const body = { ...p }; delete body.id;
      await S.db.doc('plants/' + p.id).set(body); upsertPlant(p); changes.push({ id: p.id, before: local ? JSON.parse(JSON.stringify(local)) : null, after: { ...p } }); local ? newerP++ : addedP++;
    }
    for (const g of gardens) {
      setBackupMsg(`Restoring ${g.name}…`);
      const old = S.gardens.find(x => x.id === g.id);
      if (old && !replace) { g.id = uid(); g.name += ' (restored)'; }
      if (g.underlay) { g.underlay.assetId = await asset(g.underlay.assetId); if (!g.underlay.assetId) g.underlay = null; }
      for (const q of [...(g.booklet?.extra || []).flatMap(x => x.blocks || []), ...(g.booklet?.boxes || [])]) if (q.img) q.img = (await asset(q.img)) || '';
      const before = old && replace ? JSON.parse(JSON.stringify(S.g?.id === g.id ? S.g : old)) : null;
      if (before && S.g?.id === g.id) { clearTimeout(saveTimer); saveTimer = null; unsaved.delete(g.id); first = g.id; }   /* the open garden is being replaced: drop its pending save */
      const body = { ...g }; delete body.id;
      await S.db.doc('gardens/' + g.id).set(body); restoredG.push({ id: g.id, before, after: { id: g.id, ...body } });
      S.gardens = [...S.gardens.filter(x => x.id !== g.id), normGarden(g.id, body)].sort((a, b) => a.name.localeCompare(b.name)); before ? replacedG++ : addedG++; first = first || g.id;
    }
    if (data.kind === 'all' && data.prefs && typeof data.prefs === 'object' && !S.prefsExist) {
      const p = data.prefs, rc = {}; for (const k of Object.keys(ROLE_DEFAULTS)) if (hexOrNull(p.roleColors?.[k])) rc[k] = p.roleColors[k];
      S.prefs = { ...PREF_DEFAULTS, labelSize: clamp(numOrNull(p.labelSize) ?? 1, 0.5, 2), showLabels: p.showLabels !== false, labelMode: ['code', 'common', 'botanical', 'number'].includes(p.labelMode) ? p.labelMode : 'code', labelQty: p.labelQty !== false, labelCultivar: p.labelCultivar !== false,
        showGrid: p.showGrid !== false, gridStep: ['auto', '0.5', '1', '2', '5'].includes(String(p.gridStep)) ? String(p.gridStep) : 'auto', gridStrength: ['faint', 'normal', 'strong'].includes(p.gridStrength) ? p.gridStrength : 'normal', showRulers: p.showRulers !== false, showScale: p.showScale !== false, snap: clamp(numOrNull(p.snap) ?? 0.1, 0.05, 1),
        currency: ['£', '€', '$'].includes(p.currency) ? p.currency : '£', roleColors: rc, theme: THEMES[p.theme] ? p.theme : 'drafting', themeV: 1,
        pgridSpace: clamp(numOrNull(p.pgridSpace) ?? 0.3, 0.05, 2), oudolf: p.oudolf === true, esriKey: S.prefs.esriKey || '', labelPlace: p.labelPlace === 'plan' ? 'plan' : 'edge' };
      const logo = await asset(p.logoId); if (logo) S.prefs.logoId = logo;
      applyRoleColours(); applyTheme(S.prefs.theme); savePrefs();
    }
    if (first) openGarden(first);
    if (changes.length || restoredG.length) pushHistory({ plants: changes, gardens: restoredG });   /* Undo takes the restored gardens and species away again */
    renderAll(); if (getPage() === 'preferences') renderPrefs();
    const bits = [addedG && plural(addedG, 'garden'), replacedG && plural(replacedG, 'garden') + ' replaced by the backup', addedP && addedP + ' species', newerP && newerP + ' species updated to the backup’s newer copy'].filter(Boolean).join(', ');
    setBackupMsg(`${bits ? 'Restored ' + bits + '.' : 'Nothing new to restore.'}${keptP ? ` ${keptP} species were already in your library, as new or newer, and were left as they are.` : ''}${lost ? ` ${plural(lost, 'picture')} or site plan${lost === 1 ? '' : 's'} couldn’t be restored.` : ''}`);
  } catch (e) { setBackupMsg('Couldn’t restore: ' + (e?.message || 'try again'), true); }
  finally { BKP.busy = false; }
}
