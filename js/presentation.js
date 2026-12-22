'use strict';
/* ---------- presentation booklet ---------- */
const BK_DEFAULT = () => ({ subtitle: 'Planting proposal', designer: '', site: '', date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), intro: '',
  pages: { cover: true, plan: true, palette: true, guilds: true, schedule: true, calendar: true, pricing: true }, numberPlan: true, numberOrder: 'az', planLabels: 'names', planOrient: 'landscape',
  includeSupply: true, prices: 'rough', band: 15, lines: [{ label: 'Planting design fee', amount: 0 }], vat: 0, notes: 'Plant prices are indicative and subject to availability at the time of ordering.' });
const BK = { plans: null, timer: null, busy: false, localPhotos: {}, localLogo: null, localImgs: {} };
const PAPER = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594] }, SCALES = [10, 20, 25, 50, 100, 200, 250, 500, 1000];
/* the live plan's note of the scale its plan sheet would print at, from the plan sheet's own layout (the paper chosen there, A3 unless changed) */
let FIT_MEMO = null;
const fitScaleText = () => {
  const k = JSON.stringify([S.g.id, S.g.width, S.g.depth, S.g.sheet, S.prefs.labelMode, S.prefs.labelSize, S.prefs.labelQty, S.prefs.labelPlace, S.g.plantings?.length]);
  if (FIT_MEMO?.k === k && FIT_MEMO.plants === S.plants) return FIT_MEMO.t;
  const l = sheetLayout(), f = l.fit, t = f ? `prints at 1:${f.scale} on ${l.o.paper}` : `too big for ${l.o.paper}`;
  FIT_MEMO = { k, plants: S.plants, t }; return t;
};
const PAGE_KEYS = ['cover', 'plan', 'palette', 'guilds', 'schedule', 'calendar', 'pricing'];
const PAGE_NAMES = { cover: 'Cover', plan: 'Planting plan', palette: 'Plant palette', guilds: 'Guilds and lists', schedule: 'Plant schedule', calendar: 'Interest calendar', pricing: 'Pricing' };
/* the booklet's parts in the designer's order: any part missing from a saved order goes back in its usual place */
function pageOrder(b = bk()) {
  const keys = [...PAGE_KEYS, ...extraList(b).map(x => x.id)];
  const o = (Array.isArray(b.order) ? b.order : []).filter((k, i, a) => keys.includes(k) && a.indexOf(k) === i);
  PAGE_KEYS.forEach((k, i) => { if (!o.includes(k)) o.splice(Math.min(i, o.length), 0, k); });
  extraList(b).forEach(x => { if (!o.includes(x.id)) o.push(x.id); });   // a page of your own that has lost its place goes last
  return o;
}
/* pages of your own: a heading, a line under it, and any run of text, sub-headings and pictures. Kept in booklet.extra,
   each named by its id (also its place in the strip and in booklet.pages and booklet.order) */
const extraList = b => { const l = (b || S.g?.booklet || {}).extra; return Array.isArray(l) ? l : []; };
const isExtra = k => extraList().some(x => x.id === k);
const pageName = k => PAGE_NAMES[k] || (extraList().find(x => x.id === k)?.title || '').trim() || 'Extra page';
const newId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const imgUrl = id => (id && (blobUrl(id) || BK.localImgs[id])) || '';
function bk() { const d = BK_DEFAULT(), b = S.g?.booklet || {}; return { ...d, ...b, pages: { ...d.pages, ...(b.pages || {}) }, lines: Array.isArray(b.lines) ? b.lines : d.lines }; }
/* the booklet's text size. Pages are laid out on a sheet of 1123 x 794 px per 10 pt of body text, so a smaller size lays
   out a larger sheet that is then fitted to A4: every letter, margin and gap shrinks together and each page holds more.
   PS is how many times larger than the 10 pt sheet; dL and dS what the long and short sides gain */
const TEXT_PTS = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12, 14, 16, 18];
/* the sizes a paper takes: the pages are laid out for a sheet no smaller than 0.8 of the 10 pt A4 one, so large text on small paper is left out */
const ptsFor = paper => TEXT_PTS.filter(v => 10 / v * ({ A5: 210, A4: 297, A3: 420, A2: 594, A1: 841 })[paper] / 297 >= 0.8 - 1e-9);
const bkPt = () => { const v = num(bk().textPt, 8), ok = ptsFor(bkPaper()); return ok.includes(v) ? v : TEXT_PTS.includes(v) ? ok[ok.length - 1] : Math.min(8, ok[ok.length - 1]); };
const textChoices = () => ptsFor(bkPaper()).map(v => `<option value="${v}"${v === bkPt() ? ' selected' : ''}>${v} pt</option>`).join('');
/* the booklet's paper: A4 unless you pick another. Text keeps its size in points, so a larger sheet holds more and a smaller one less */
const BK_PAPERS = ['A5', 'A4', 'A3', 'A2', 'A1'], bkPaper = () => BK_PAPERS.includes(bk().paper) ? bk().paper : 'A4', bkMm = () => ({ A5: 210, A4: 297, A3: 420, A2: 594, A1: 841 })[bkPaper()];
const bkPS = () => 10 / bkPt() * bkMm() / 297, pageL = () => Math.round(1123 * bkPS()), pageS = () => Math.round(794 * bkPS());
/* the plan sheet's drawing: as drawn on the Plan tab (your labels where you put them, at their size on the plan, the
   names in columns or on the plan as you chose), or laid out for print (names resized to print at a set size) */
const planDrawn = mode => mode === 'named' && bk().planDraw !== 'print';
const bkGeom = () => ({ PS: bkPS(), L: pageL(), Sh: pageS(), dL: pageL() - 1123, dS: pageS() - 794 });
/* rows a page holds, from the count at 10 pt: the heading, header and footer take about 40% of a 10 pt page whatever
   the size, so the rows get the rest of the larger sheet */
const rowScale = () => Math.max(0.3, (bkPS() - 0.4) / 0.6),   // large text on small paper still gets a few rows a page
  perPage = n => Math.max(1, Math.floor(n * rowScale()));
function setPageSize() { const r = document.documentElement.style; r.setProperty('--pw', pageL() + 'px'); r.setProperty('--ph', pageS() + 'px'); }
const LAYER_ORDER = Object.keys(ROLES);
/* plant numbers, the same everywhere: A–Z by name (common name, then cultivar) unless the garden asks for layer order */
const azName = p => withCultivar(p.common || p.botanical || '', p);
const azCmp = (a, b) => azName(a).localeCompare(azName(b), 'en', { sensitivity: 'base', numeric: true }) || (a.botanical || '').localeCompare(b.botanical || '');
function paletteRows() {
  const byLayer = S.g?.booklet?.numberOrder === 'layer';
  return scheduleRows().filter(r => r.p).sort((a, b) => byLayer ? (LAYER_ORDER.indexOf(layerOf(a.p.role)) - LAYER_ORDER.indexOf(layerOf(b.p.role))) || (a.p.botanical || a.p.common || '').localeCompare(b.p.botanical || b.p.common || '') : azCmp(a.p, b.p))
    .map((r, i) => ({ ...r, n: i + 1 }));
}
/* the palette split by zone, the other way round from the schedule: each zone holds the plants that stand in it outside any
   hedge, guild or planting list; each of those is a part of its own; then the rest. null when there is nothing to split by */
function paletteParts(pal = paletteRows()) {
  const zs = zones(), items = scheduleItems(), gs = schedGroups().filter(g => items.some(it => it.grp === g)); if (!zs.length && !gs.length) return null;
  const of = test => { const ids = new Set(items.filter(test).map(it => it.pid)); return pal.filter(r => ids.has(r.id)); };
  return [...zs.map(z => ({ name: zoneName(z), rows: of(it => !it.grp && it.zone === z) })),
    ...gs.map(g => ({ name: schedGroupName(g), rows: of(it => it.grp === g) })),
    { name: zs.length ? 'Outside any zone' : 'Elsewhere in the garden', rows: of(it => !it.off && !it.grp && !it.zone) },
    { name: 'Not on the plan', rows: of(it => it.off) }].filter(p => p.rows.length);
}
function paletteNumber(id) { const r = paletteRows().find(x => x.id === id); return r ? r.n : 0; }
function photoUrl(p) { if (!p) return null; if (p.photoId) return blobUrl(p.photoId) || null; return BK.localPhotos[p.id] || null; }
async function shrinkImage(file, max = 1400) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('That image could not be read.')); img.src = url; });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise(res => c.toBlob(res, 'image/jpeg', 0.86));
  } finally { URL.revokeObjectURL(url); }
}
/* the designer's logo: shared by every garden, kept as a PNG so the PDF can always draw it */
function logoUrl() { return S.prefs.logoId ? blobUrl(S.prefs.logoId) || null : (BK.localLogo || null); }
async function setLogo(file) {
  const url = URL.createObjectURL(file);
  let blob;
  try {
    const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('That image could not be read.')); img.src = url; });
    const w0 = img.naturalWidth || 600, h0 = img.naturalHeight || 300, k = Math.min(1, 1000 / Math.max(w0, h0), /svg/i.test(file.type) ? 1000 / Math.max(w0, h0) : 1) || 1;
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    blob = await new Promise(res => c.toBlob(res, 'image/png'));
  } finally { URL.revokeObjectURL(url); }
  if (!blob) throw new Error('That image could not be read.');
  const old = S.prefs.logoId;
  if (S.assets) { const r = await S.assets.upload(blob, { type: 'image/png' }); S.prefs.logoId = r.id; savePrefs(); if (old) { try { await S.assets.delete(old); } catch {} } }
  else { if (BK.localLogo) URL.revokeObjectURL(BK.localLogo); BK.localLogo = URL.createObjectURL(blob); }
}
async function uploadPhoto(file) {
  const blob = await shrinkImage(file);
  if (S.assets) { const r = await S.assets.upload(blob, { type: 'image/jpeg' }); return { id: r.id }; }
  return { local: URL.createObjectURL(blob) };
}
async function setPlantPhoto(plantId, file) {
  const p = plantById(plantId); if (!p) return;
  const r = await uploadPhoto(file);
  if (r.local) { BK.localPhotos[plantId] = r.local; renderPresentation(); return; }
  const rec = { ...p, photoId: r.id }; delete rec.photoCredit; const body = { ...rec }; delete body.id;
  if (S.online) await S.db.doc('plants/' + plantId).set(body);
  upsertPlant(rec); renderPresentation();
}

/* ---------- plant photos from Wikimedia Commons ----------
   Searched by botanical name, cultivar first, then the plain species. Only photos whose licence allows use in a paid
   piece of work are offered (public domain, CC0, CC BY, CC BY-SA); the one chosen is copied into this garden's storage
   with its photographer and licence, which the booklet prints with it. */
const phPlant = id => (S.editPlant && S.editPlant.id === id ? S.editPlant : plantById(id));   // the species being edited may not be saved yet
const PH = { queue: [], i: 0, results: null, busy: false, q: '', msg: '' };
const COMMONS = 'https://commons.wikimedia.org/w/api.php';
const okLicence = l => /^(cc0|cc[- ]?by(-sa)?( [\d.]+)?|public domain|pd\b|pd-)/i.test(l || '') && !/nc|nd/i.test(l || '');
const plain = h => { const d = document.createElement('div'); d.innerHTML = String(h || ''); return d.textContent.replace(/\s+/g, ' ').trim(); };
async function commonsSearch(q, n = 10) {
  const u = COMMONS + '?' + new URLSearchParams({ action: 'query', format: 'json', origin: '*', generator: 'search', gsrsearch: q + ' filetype:bitmap', gsrnamespace: '6', gsrlimit: String(n),
    prop: 'imageinfo', iiprop: 'url|mime|extmetadata', iiurlwidth: '640', iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl' });
  const r = await fetch(u); if (!r.ok) throw new Error(r.status === 429 ? 'Wikimedia Commons is busy; try again in a minute' : 'Wikimedia Commons didn’t answer');
  const data = await r.json();
  return Object.values(data?.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0)).map(pg => {
    const ii = pg.imageinfo?.[0] || {}, md = ii.extmetadata || {};
    return { title: String(pg.title || '').replace(/^File:/, ''), thumb: ii.thumburl || ii.url, page: ii.descriptionurl, mime: ii.mime, by: plain(md.Artist?.value).slice(0, 120) || 'Unknown', licence: plain(md.LicenseShortName?.value), licUrl: md.LicenseUrl?.value || '' };
  }).filter(x => x.thumb && /^image\/(jpeg|png|webp)$/.test(x.mime || '') && okLicence(x.licence));
}
function searchTerms(p) {
  const full = String(p.botanical || '').replace(/[‘’“”"']/g, '').replace(/\s+/g, ' ').trim(), sp = full.split(' ').slice(0, 2).join(' ');
  return { full, sp: sp && sp !== full ? sp : '', common: p.common || '' };
}
async function findPhotos(p, custom) {
  PH.busy = true; PH.results = null; PH.msg = ''; renderPhotoPicker();
  try {
    const t = searchTerms(p), groups = [];
    if (custom) groups.push({ label: `Photos for “${custom}”`, items: await commonsSearch(custom, 16) });
    else {
      if (t.full) groups.push({ label: `Photos of ${String(p.botanical).trim()}`, items: await commonsSearch(t.full) });
      if (t.sp && (groups[0]?.items.length || 0) < 6) groups.push({ label: `Photos of the species, ${t.sp}: check they match the cultivar`, items: await commonsSearch(t.sp) });
      if (!t.full && t.common) groups.push({ label: `Photos for “${t.common}”`, items: await commonsSearch(t.common) });
    }
    const seen = new Set(); for (const g of groups) g.items = g.items.filter(x => !seen.has(x.title) && seen.add(x.title));
    PH.results = groups.filter(g => g.items.length);
    if (!PH.results.length) PH.msg = 'No photos with a licence that allows use in client work were found. Try different words below, or add your own photo.';
  } catch (e) { PH.results = []; PH.msg = /fetch|network|load/i.test(e?.message || '') || e instanceof TypeError ? 'Couldn’t reach Wikimedia Commons from this page. Check your connection; some hosted pages block outside sites.' : (e?.message || 'Search failed') + '.'; }
  PH.busy = false; renderPhotoPicker();
}
function openPhotoPicker(ids) {
  PH.queue = ids.filter(id => phPlant(id)); PH.i = 0; if (!PH.queue.length) return;
  PH.q = ''; $('photoModal').hidden = false; findPhotos(phPlant(PH.queue[0]));
}
function closePhotoPicker() { $('photoModal').hidden = true; PH.queue = []; PH.results = null; if (getPage() === 'presentation') renderPresentation(); if (S.editPlant) renderLibrary(); }
function nextPhoto() { PH.i++; if (PH.i >= PH.queue.length) { closePhotoPicker(); return; } PH.q = ''; findPhotos(phPlant(PH.queue[PH.i])); }
function renderPhotoPicker() {
  const el = $('photoBody'), p = phPlant(PH.queue[PH.i]); if (!el || !p) return;
  const many = PH.queue.length > 1, cand = PH.results || [];
  el.innerHTML = `<div class="card-h"><h2 id="photoH">Photo for <i>${esc(p.botanical || p.common)}</i>${many ? ` <span class="pv">${PH.i + 1} of ${PH.queue.length}</span>` : ''}</h2><button class="btn sm" type="button" data-ph="close">Close</button></div>
    <p class="note" style="margin:0">From Wikimedia Commons. Only photos you may use in client work are shown; the photographer and licence are kept with the photo and printed in the booklet.</p>
    ${PH.busy ? '<p class="empty">Searching…</p>' : PH.msg ? `<p class="note" style="color:var(--warn)">${esc(PH.msg)}</p>` : ''}
    ${cand.map((g, gi) => `<div class="pgroup">${esc(g.label)}</div><div class="pgrid">${g.items.map((x, i) => `<button type="button" data-pick="${gi}:${i}" title="${esc(x.title)}"><img src="${esc(x.thumb)}" alt="${esc(x.title)}" loading="lazy"><small>${esc(x.by)} · ${esc(x.licence)}</small></button>`).join('')}</div>`).join('')}
    <form class="row" data-ph-search style="flex-wrap:nowrap"><input type="text" id="ph-q" value="${esc(PH.q)}" placeholder="Search other words, e.g. ${esc(searchTerms(p).sp || p.common || 'Salvia')} flower" style="flex:1"><button class="btn sm" type="submit">Search</button></form>
    <div class="row" style="justify-content:flex-end">${many ? `<button class="btn sm" type="button" data-ph="skip">Skip this plant</button>` : ''}<button class="btn sm" type="button" data-ph="close">${many ? 'Stop' : 'Cancel'}</button></div>`;
}
async function choosePhoto(x) {
  const p = phPlant(PH.queue[PH.i]); if (!p) return;
  PH.busy = true; PH.msg = ''; renderPhotoPicker(); $('photoBody').querySelector('.empty').textContent = 'Saving the photo…';
  try {
    const r = await fetch(x.thumb); if (!r.ok) throw new Error('the photo couldn’t be downloaded');
    const blob = await shrinkImage(await r.blob(), 1000), credit = { by: x.by, licence: x.licence, licUrl: x.licUrl, page: x.page, title: x.title };
    if (S.editPlant && S.editPlant.id === p.id) { const up = await S.assets.upload(blob, { type: 'image/jpeg' }); S.editPlant.photoId = up.id; S.editPlant.photoCredit = credit; }
    else {
      const up = await S.assets.upload(blob, { type: 'image/jpeg' }), before = { ...p }, after = { ...p, photoId: up.id, photoCredit: credit }, entry = { plants: [{ id: p.id, before, after }] };
      pushHistory(entry); await applyPlantChange(entry, 'after');
    }
    PH.busy = false; nextPhoto();
  } catch (e) { PH.busy = false; PH.msg = 'Couldn’t save that photo: ' + (e?.message || 'try another') + '.'; renderPhotoPicker(); }
}
$('photoModal').addEventListener('click', e => {
  if (e.target.id === 'photoModal') { closePhotoPicker(); return; }
  const b = e.target.closest('[data-ph]'); if (b) { if (b.dataset.ph === 'close') closePhotoPicker(); else if (b.dataset.ph === 'skip') nextPhoto(); return; }
  const pk = e.target.closest('[data-pick]'); if (pk && !PH.busy) { const [g, i] = pk.dataset.pick.split(':').map(Number); const x = PH.results?.[g]?.items[i]; if (x) choosePhoto(x); }
});
document.addEventListener('click', e => { const f = e.target.closest('[data-findphoto]'); if (f) { e.preventDefault(); openPhotoPicker([f.dataset.findphoto]); } });
$('photoModal').addEventListener('submit', e => { e.preventDefault(); const q = $('ph-q').value.trim(); if (!q) return; PH.q = q; findPhotos(phPlant(PH.queue[PH.i]), q); });
const photoCreditText = c => c ? `Photo: ${c.by}${c.licence ? ', ' + c.licence : ''}${c.page ? ', Wikimedia Commons' : ''}` : '';
/* plants per square metre, set from the bar under the toolbar; kept with the species and undoable */
function setDensity(id, v) {
  const p = plantById(id); if (!p || !(v > 0)) return;
  const before = { ...p }, after = { ...p, density: +clamp(v, 0.1, 200).toFixed(2) }, entry = { plants: [{ id, before, after }] };
  pushHistory(entry); applyPlantChange(entry, 'after').then(() => { renderMap(); renderInspector(); refreshDerived(); });
}
/* the species settings in the bar: a colour previews on the plan as it is dragged, and is kept as one undo step when it is let go.
   Each picker knows its species. A colour still being chosen is saved before the bar is drawn again (another plant selected,
   or anything else that redraws it), not only when the picker says it is done: a picker closed by clicking the next plant
   never says so, and its colour showed on the plan unsaved until the next save of any plant put it back. */
let spLive = null;
function barSpecies() { return S.tool === 'plant' && S.activePlant && !S.sel && !S.multi.length ? plantById(S.activePlant) : plantById(S.multi.length ? selectedItems()[0]?.it.plantId : findSel()?.plantId); }
function setSpeciesFields(id, patch, before) { setSpeciesFieldsMany([id], patch, before); }
/* one undo step for the same change to several species (a colour picked with several species selected) */
function setSpeciesFieldsMany(ids, patch, before) {   // kept with this garden only (see plantById); before: the garden as it was, for a colour previewed while dragged
  if (!S.g) return;
  if ('planColor' in patch) patch = { ...patch, ...colourPatch(patch.planColor) };   // one colour: the plan's is the calendar's too
  before = before || JSON.stringify(S.g);
  const O = S.g.spOver = { ...(S.g.spOver || {}) };
  for (const id of ids) {
    const b = plantBase(id); if (!b) continue; const o = { ...(O[id] || {}) };
    for (const [k, v] of Object.entries(patch)) { if (!SP_OWN.includes(k)) continue; if (v == null || v === (b[k] ?? null)) delete o[k]; else o[k] = v; }
    if (Object.keys(o).length) O[id] = o; else delete O[id];
  }
  if (!Object.keys(O).length) delete S.g.spOver;
  if (before === JSON.stringify(S.g)) { renderMap(); return; }
  pushHistory(before); saveGarden(); renderMap(); renderInspector(); refreshDerived();
}
function flushSpLive() { const L = spLive; spLive = null; if (L) setSpeciesFieldsMany(L.ids, { planColor: L.col }, L.before); }
addEventListener('pagehide', flushSpLive); document.addEventListener('visibilitychange', () => { if (document.hidden) flushSpLive(); });
const spOf = t => t.dataset.spid ? plantById(t.dataset.spid) : barSpecies();
/* a picker shown with several species selected carries all their ids and colours them all */
const spIdsOf = t => t.dataset.spids ? t.dataset.spids.split(',').filter(id => plantById(id)) : [spOf(t)?.id].filter(Boolean);
document.body.addEventListener('input', e => {
  const t = e.target; if (t.dataset.sp !== 'planColor') return;
  const ids = spIdsOf(t); if (!ids.length) return;
  if (spLive && spLive.ids.join() !== ids.join()) flushSpLive();
  if (!spLive) spLive = { ids, before: JSON.stringify(S.g) };
  t.classList.remove('blank'); spLive.col = t.value; S.g.spOver = { ...(S.g.spOver || {}) }; ids.forEach(id => { S.g.spOver[id] = { ...(S.g.spOver[id] || {}), ...colourPatch(t.value) }; }); renderMapSoon();
});
document.body.addEventListener('change', e => {
  const t = e.target, k = t.dataset.sp; if (!k) return;
  if (k === 'planColor' && t.dataset.spids) { const ids = spIdsOf(t); if (spLive?.ids.join() === ids.join()) { spLive.col = t.value; flushSpLive(); } else setSpeciesFieldsMany(ids, { planColor: t.value }); return; }
  if (t.dataset.spids) {   // a field shown with several species selected: what is picked goes to all of them
    const ids = spIdsOf(t); if (!ids.length || t.value === '__mixed' || (k !== 'planPattern' && t.value === '')) return;
    const v = k === 'planPattern' ? (t.value || null) : k === 'spacing' ? +clamp(num(t.value), 0.05, 2).toFixed(2) : k === 'spread' ? +clamp(num(t.value), 0.05, 40).toFixed(2) : +clamp(num(t.value), 0, 60).toFixed(2);
    setSpeciesFieldsMany(ids, { [k]: v }); return;
  }
  const p = spOf(t); if (!p) return;
  if (k === 'planColor' && spLive?.ids.join() === p.id) { spLive.col = t.value; flushSpLive(); return; }
  const v = k === 'planColor' ? t.value : k === 'planPattern' ? (t.value || null)
    : k === 'spacing' ? +clamp(num(t.value, spacingOf(p)), 0.05, 2).toFixed(2)
    : k === 'spread' ? +clamp(num(t.value, num(p.spread, 0.5)), 0.05, 40).toFixed(2) : +clamp(num(t.value, num(p.height)), 0, 60).toFixed(2);
  setSpeciesFields(p.id, { [k]: v });
});
document.body.addEventListener('change', e => {
  if (e.target.id === 'pt-dens') setDensity(S.activePlant, num(e.target.value));
  if (e.target.id === 'rg-dens') { const it = selectedItems()[0]?.it; if (it) setDensity(it.plantId, num(e.target.value)); }
});
document.body.addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset.photoEdit !== undefined && S.editPlant && t.files?.[0]) {
    const f = t.files[0]; t.value = '';
    try { const r = await uploadPhoto(f); if (r.local) BK.localPhotos[S.editPlant.id] = r.local; else { S.editPlant.photoId = r.id; S.editPlant.photoCredit = null; } renderLibrary(); }
    catch (err) { const pe = $('plantErr'); if (pe) pe.textContent = 'Couldn’t add the photo: ' + (err?.message || ''); }
  }
  if (t.dataset.logo !== undefined && t.files?.[0]) {
    const f = t.files[0]; t.value = ''; $('presMsg').textContent = 'Adding your logo…';
    try { await setLogo(f); $('presMsg').textContent = 'Logo added. It appears on the cover and the plan sheet of every garden.'; } catch (err) { $('presMsg').textContent = 'Couldn’t add the logo: ' + (err?.message || ''); }
    const keep = $('presMsg').textContent; renderPresSettings(); $('presMsg').textContent = keep; renderPages();
  }
  if (t.id === 'bkpSame') { BKP.same = t.value === 'both' ? 'both' : 'replace'; return; }
  if (t.dataset.restore !== undefined && t.files?.[0]) { const f = t.files[0]; t.value = ''; restoreBackup(f); }
  if (t.dataset.photoFor && t.files?.[0]) {
    const f = t.files[0], id = t.dataset.photoFor; t.value = '';
    $('presMsg').textContent = 'Adding photo…';
    try { await setPlantPhoto(id, f); $('presMsg').textContent = 'Photo added.'; } catch (err) { $('presMsg').textContent = 'Couldn’t add the photo: ' + (err?.message || ''); }
  }
});
function bookletInput(t) {
  if (!S.g) return;
  const b = bk();
  if (t.dataset.bk !== undefined) { const k = t.dataset.bk; b[k] = t.type === 'checkbox' ? t.checked : t.type === 'number' ? num(t.value, 0) : t.value; }
  if (t.dataset.meta !== undefined) { const m = coverMeta(b).map(x => ({ ...x })), r = m[+t.dataset.meta];
    if (r) { if (t.dataset.mf === 'l') r.l = t.value.slice(0, 60); else if (META_KEYS.includes(r.k)) b[r.k] = t.value.slice(0, 300); else r.v = t.value.slice(0, 300); b.meta = m; } }
  if (t.dataset.bkpage !== undefined) b.pages = { ...b.pages, [t.dataset.bkpage]: t.checked };
  if (t.dataset.bkline !== undefined) { const i = +t.dataset.bkline; b.lines = b.lines.map((l, j) => j === i ? { ...l, [t.dataset.bkfield]: t.dataset.bkfield === 'amount' ? num(t.value, 0) : t.value } : l); }
  if (t.dataset.phname !== undefined || t.dataset.phdate !== undefined) { const k = +(t.dataset.phname ?? t.dataset.phdate), ps = ensurePhases(); if (ps[k - 1]) { if (t.dataset.phname !== undefined) ps[k - 1].name = t.value.slice(0, 80); else ps[k - 1].date = t.value.slice(0, 40); } BK.plans = null; renderPhaseStrip(); }
  S.g.booklet = b; saveGarden();
  if (t.dataset.bk === 'numberOrder') { BK.plans = null; renderMap(); }
  if (['phasePages', 'textPt', 'planDraw', 'paper'].includes(t.dataset.bk)) BK.plans = null;
  if (t.dataset.bk === 'paper') { renderPresSettings(); const ts = document.querySelector('[data-bk=textPt]'); if (ts) ts.innerHTML = textChoices(); }   // the text sizes that paper takes
  if (t.dataset.bk === 'prices' || t.dataset.bk === 'planLabels' || t.dataset.bk === 'planDraw' || t.dataset.bk === 'palSplit' || t.dataset.bkpage !== undefined) renderPresSettings();
  const keep = ['paper', 'textPt'].includes(t.dataset.bk);   // a new page size moves every page: keep the chosen one in view
  if (keep) PRES.keep = true;
  clearTimeout(BK.timer); BK.timer = setTimeout(() => renderPages(), 350);
}
/* the presentation's plan pictures: 'clean' for the cover, with no lettering, and 'named' for the plan sheet, every label
   the common name with its cultivar. Each is drawn once and kept until the design changes */
/* the space a booklet plan picture fills, in px of the A4 page: the cover's right half, or the plan sheet's cell beside the
   widest key panel, landscape or portrait as the Plan page setting asks (both when it picks whichever is larger) */
function planCells(mode) {
  const { dL, dS } = bkGeom();
  if (mode === 'clean') return [[575 + 0.62 * dL, 706 + dS]];   // the cover's right-hand 62%
  const o = bk().planOrient, land = [797 - 44 - (380 - 268) + dL, 692 + dS], port = [468 - 44 - (380 - 268) + dS, 1021 + dL];
  return o === 'portrait' ? [port] : o === 'auto' ? [land, port] : [land];
}
async function planImage(mode = 'named', phase = 0) {
  if (aerialOn()) await aerialReady(S.g.aerial).p;
  const font = await printFont();
  const ck = mode + (phase || ''), key = JSON.stringify([phase, font, S.g.id, S.g.updatedAt, mode, bk().planLabels, bk().planOrient, bk().planCounts, bk().planNameSize, bk().planFigSize, bkPt(), bk().planDraw, S.prefs.labelMode, S.prefs.labelCultivar, S.prefs.showLabels, S.prefs.labelQty, S.prefs.labelSize, S.prefs.labelPlace, S.view, aerialOn(), [...S.layers], S.showExisting, S.plants.length, S.prefs.roleColors, S.prefs.pgridSpace, S.prefs.oudolf, S.g.oudolf, S.plants.map(p => [p.planColor, p.planPattern, p.spacing, p.density].join()).join()]);
  const C = (BK.plans ||= {});
  if (C[ck]?.img && C[ck].key === key) return C[ck].img;
  const save = { zoom: S.zoom, cx: S.cx, cy: S.cy, sel: S.sel, multi: S.multi, mode: S.prefs.labelMode, qty: S.prefs.labelQty, size: S.prefs.labelSize, cv: S.prefs.labelCultivar, show: S.prefs.showLabels, drag: S.drag, cal: S.cal };
  S.zoom = 1; S.cx = null; S.cy = null; S.sel = null; S.multi = []; S.drag = null; S.cal = null; S.print = planDrawn(mode) ? { font, img: true, phase, drawn: true }
    : { font, img: true, phase, cells: planCells(mode), tk: bkPt() / 10, counts: bk().planCounts && bk().planLabels === 'numbers', ls: num(bk().planNameSize, 100) / 100, fz: num(bk().planFigSize, 100) / 100 };
  if (planDrawn(mode)) { /* your own labels, as they are */ }
  else if (mode === 'clean') S.prefs.showLabels = false;
  else if (bk().planLabels === 'numbers') { S.prefs.showLabels = true; S.prefs.labelMode = 'number'; S.prefs.labelQty = false; S.prefs.labelSize = Math.max(num(save.size, 1), 1.6); }
  else { S.prefs.showLabels = true; S.prefs.labelMode = 'common'; S.prefs.labelCultivar = true; }
  let markup; const named = new Set(), coded = new Set();
  try {
    const r = printRender(font); markup = r.markup; var vb = r.vb;
    /* which species have their name on the plan, and which only a short code (no common name, or a name hidden by hand
       with its patches still coded), so the sheet's key need list only those */
    if (mode === 'named') {
      const texts = [...svg.querySelectorAll('text')].map(t => t.textContent.trim().replace(/^\d+ /, '').replace(/ · prune$/, ''));
      const have = new Set(texts);
      for (const p of S.plants) { const l = plantLabel(p); if (have.has(l)) (p.common ? named : coded).add(p.id); else if (have.has(code(p))) coded.add(p.id); }
    }
    /* the picture takes in every piece of lettering, so no number is ever cut off at its edge */
  }
  finally { S.print = null; Object.assign(S, { zoom: save.zoom, cx: save.cx, cy: save.cy, sel: save.sel, multi: save.multi, drag: save.drag, cal: save.cal }); S.prefs.labelMode = save.mode; S.prefs.labelQty = save.qty; S.prefs.labelSize = save.size; S.prefs.labelCultivar = save.cv; S.prefs.showLabels = save.show; renderMap(); }
  vb = printBox(markup, vb, font).join(' ');
  const ref = document.querySelector('.sheetref'), cs = getComputedStyle(ref);
  markup = markup.replace(/var\((--[\w-]+)\)/g, (m, n) => cs.getPropertyValue(n).trim() || '#999');
  const hrefs = [...new Set([...markup.matchAll(/href="([^"]+)"/g)].map(m => m[1]))];
  for (const h of hrefs) {
    try { const blob = await (await fetch(h.replace(/&amp;/g, '&'))).blob(); const data = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(blob); }); markup = markup.split(`href="${h}"`).join(`href="${data}"`); } catch {}
  }
  const [, , vw, vh] = vb.split(' ').map(Number);
  const W = 2600, H = Math.round(W * vh / vw);
  /* line weights are screen pixels; drawn 2600 wide and shrunk onto the page they would all but vanish, so draw each as
     though the plan were about 1000 pixels across, as it is on screen: outlines as clear and dark as on the plan */
  markup = vectorise(markup, vw / 1000);
  /* a picture can't reach the page's fonts, so it carries the plan face with it */
  const faces = font === GEORGIA ? '' : `<defs><style>${Object.entries(PLEX_DATA).map(([w, b]) => `@font-face{font-family:"${PLEX.family}";font-weight:${w};src:url(data:font/ttf;base64,${b}) format("truetype")}`).join('')}</style></defs>`;
  const doc = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vb}" width="${W}" height="${H}" font-family='${font}' text-rendering="geometricPrecision">${faces}${markup}</svg>`;
  const url = URL.createObjectURL(new Blob([doc], { type: 'image/svg+xml' }));
  try {
    const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d');
    ctx.fillStyle = '#F8F9F5'; ctx.fillRect(0, 0, W, H); ctx.drawImage(img, 0, 0, W, H);
    const minFs = Math.min(...[...markup.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]));   // its smallest lettering, in plan units: the tests check it prints at 8 pt or more
    C[ck] = { img: c.toDataURL('image/jpeg', 0.92), key, vb: [vw, vh], named, coded, minFs, svg: doc };   // the drawing itself is kept for Export
  } catch { C[ck] = null; }
  finally { URL.revokeObjectURL(url); }
  return C[ck]?.img || null;
}
/* the pictures the booklet's pages need: the cover's clean plan and the sheet's named one */
async function planImages() {
  const p = bk().pages;
  const phases = {}; if (p.plan && phased()) for (const k of planPhases()) phases[k] = await planImage('named', k);
  return { clean: p.cover ? await planImage('clean') : null, named: p.plan && !phased() ? await planImage('named') : null, phases };
}
const chunk = (a, n) => { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; };
function bookletPages(planImg, forExport) {
  const b = bk(), g = S.g, title = g.name || 'Planting plan', pal = paletteRows(), exRows = existingRows().filter(r => r.retain + r.prune > 0), woods = woodRows();
  const pages = [], SEC = {};
  const head = sec => `<div class="bh"><span>${esc(b.subtitle || 'Planting proposal')} · ${esc(title)}</span><span>${esc(sec)}</span></div>`;
  const lc = p => `var(--r-${layerOf(p.role)})`, bands = LAYER_ORDER.map(k => `<div style="background:var(--r-${k})"></div>`).join('');
  SEC.cover = () => pages.push({ cls: 'bcover', html: `<div class="strata">${bands}</div><div class="cl"><div>${logoUrl() ? `<img class="blogo" src="${esc(logoUrl())}" alt="">` : ''}<div class="eb" data-bkset="subtitle">${esc(b.subtitle || 'Planting proposal')}</div><h1>${esc(title)}</h1></div>
      <div style="display:flex;flex-direction:column;gap:22px">${b.intro ? `<div class="intro" data-bkset="intro">${esc(b.intro)}</div>` : ''}
      <div class="meta">${coverMeta(b).map(m => { const l = esc(m.l || ''); if (m.k === 'scale') return `<span data-cs>${l}</span><span>{{scale}}</span>`;
        const v = m.k === 'client' ? g.client : m.k === 'planting' ? (pal.length ? `${(n => n ? n + ' new plants, ' : '')(pal.reduce((t, r) => t + r.qty, 0))}${pal.length} species` : '') : META_KEYS.includes(m.k) ? b[m.k] : m.v;
        return String(v || '').trim() ? `<span>${l}</span><span>${esc(v)}</span>` : ''; }).join('')}</div></div></div>
      <div class="cr">${planImg.clean ? `<img data-plan="clean" src="${planImg.clean}" alt="">` : ''}</div>`, foot: false });
  const PHT = phaseTotals(); let planScale = 0;
  SEC.plan = () => { for (const ph of planPhases()) {
    const pimg = ph ? planImg.phases?.[ph] : planImg.named, palP = ph ? pal.filter(r => PHT.get(ph)?.sp.has(r.id)) : pal;
    const P = pimg && BK.plans?.[ph ? 'named' + ph : 'named'];
    /* the plan names every plant itself, so the key lists only those without their name on it (a label hidden by hand, or a plant
       with no common name, shown by its code), or every plant when the plan is numbered. Names are never cut short: the key takes
       the first layout whose wrapped lines fit, from a 268 px panel at full size to a wider one in smaller type, then two columns;
       whatever still won't fit carries on to the next page (numbered) or is left to the plant schedule */
    const numd = b.planLabels === 'numbers', placed = new Set([...(S.g.plantings || []).map(q => q.plantId), ...(S.g.areas || []).map(a => a.plantId)]), listed = new Set(beds().filter(x => x.lx != null && x.ly != null && !x.lhide && (([cx, cy]) => cx + x.lx < 0 || cx + x.lx > S.g.width || cy + x.ly < 0 || cy + x.ly > S.g.depth)(innerPoint(bedPoly(x)))).flatMap(x => listItems(x).map(r => r.pid))),   // lists headed by their name beside the plan
      onPlan = new Set(scheduleItems().filter(it => !it.off).map(it => it.pid)), palK = palP.filter(r => onPlan.has(r.id)),   // the key is for what is on the plan
      unl = numd ? palK : P ? palK.filter(r => !P.named.has(r.id) && (placed.has(r.id) || !listed.has(r.id))) : [];   // plants only in an area's plant list are listed under it on the plan
    /* an A4 portrait sheet keeps the key down the right, so a tall plan gets the page's full height; Automatic takes whichever draws the plan larger */
    const noKey = !unl.length && !exRows.length, kw = noKey ? 268 : 0;   // nothing for the key: the plan takes the whole sheet, the phase named in its corner
    const G = bkGeom(), cellFor = pt => pt ? [468 + G.dS + kw - 44, 1021 + G.dL] : [797 + G.dL + kw - 44, 692 + G.dS], fitIn = pt => P?.vb ? Math.min(cellFor(pt)[0] / P.vb[0], cellFor(pt)[1] / P.vb[1]) : 0;
    const port = b.planOrient === 'portrait' || (b.planOrient === 'auto' && fitIn(true) > fitIn(false) * 1.08);
    const KEYH = (port ? 1065 + G.dL : 736 + G.dS) - 26 - 21 - 5 - (exRows.length ? 18 : 0) - (ph ? 24 : 0),   /* the key has the sheet's whole right-hand column, less its padding, heading, gaps and any phase name */ KL = [[268, 1, 12.5], [340, 1, 12], [340, 1, 11], [380, 2, 11]].map(([w, c, f]) => [w, c, +(f * num(b.planKeySize, 100) / 100).toFixed(2)]);   /* never below 11 px: 8 pt on the printed page */
    const rowH = (r, [w, cols, fs]) => { const kn = String(numd ? r.n : P?.coded.has(r.id) ? code(r.p) : ''), colW = (w - 32 - (cols - 1) * 10) / cols;
      return keyLines(r.p, fs, colW - 15 - 12 - fontW(kn, `600 ${fs}px ${bkFonts(forExport).body}`) - 2, forExport) * fs * 1.2 + (fs > 9 ? 5 : 3); };
    const keyFit = L => { const hs = unl.map(r => rowH(r, L)), cols = Array(L[1]).fill(0); let n = 0;   // grid rows: each row as tall as its taller entry
      for (let i = 0; i < hs.length; i += L[1]) { const h = Math.max(...hs.slice(i, i + L[1])); if (cols[0] + h > KEYH - (i + L[1] < hs.length ? 18 : 0)) break; cols[0] += h; n = Math.min(hs.length, i + L[1]); } return n; };
    let KLy = KL.find(L => keyFit(L) >= unl.length) || KL[KL.length - 1]; if (!unl.length) KLy = KL[0];
    const fit = Math.max(1, keyFit(KLy)), unlShown = unl.slice(0, fit), [tbW, keyCols, keyFs] = KLy;
    /* the plan's scale on the A4 page: the picture fills the plan cell of the sheet (796 × 736 px with the usual panel, less 22 px padding) */
    const cellW = (port ? 468 + G.dS : 796 + G.dL) + kw - (noKey ? 0 : tbW - 268), vb = P?.vb, ppm = vb ? Math.min((cellW - 44) / vb[0], (port ? 1021 + G.dL : 692 + G.dS) / vb[1]) : 0, mmPx = bkMm() / G.L;
    const ratio = ppm ? 1000 / (ppm * mmPx) : 0, nice = ratio ? (ratio < 100 ? Math.round(ratio / 5) * 5 : Math.round(ratio / 10) * 10) : 0;
    const barM = ppm ? [100, 50, 20, 10, 5, 2, 1, 0.5].find(m => m * ppm <= 150) || 0.5 : 0, barW = barM * ppm;
    const scaleBar = ppm ? `<div class="sb"><svg width="${barW.toFixed(1)}" height="6" viewBox="0 0 ${barW.toFixed(1)} 6"><rect x="0.5" y="0.5" width="${(barW - 1).toFixed(1)}" height="5" fill="none" stroke="#1F2B26" stroke-width="1"/>${[0, 2].map(q => `<rect x="${(q * barW / 4).toFixed(1)}" y="0" width="${(barW / 4).toFixed(1)}" height="6" fill="#1F2B26"/>`).join('')}</svg><div class="sbl" style="width:${barW.toFixed(1)}px"><span>0</span><span>${barM} m</span></div></div>` : '';
    const north = `<div class="na"><svg width="26" height="26" viewBox="-13 -13 26 26"><circle r="12" fill="none" stroke="#1F2B26" stroke-width="1"/><g transform="rotate(${num(g.north, 0)})"><path d="M0,-10 L4.5,6 L0,3 L-4.5,6 Z" fill="#1F2B26"/></g></svg><span>N</span></div>`;
    const meta = [['Client', g.client], ['Site', b.site]].filter(([, v]) => v);
    pages.push({ cls: 'bsheet' + (port ? ' bport' : ''), foot: false, html: `<div class="frame"><div class="bplan">${noKey && ph ? `<div class="bplph">${esc(phaseTitle(ph))}</div>` : ''}${pimg ? `<img data-plan="named" data-phase="${ph}" src="${pimg}" alt="${ph ? esc(phaseTitle(ph)) : 'Planting plan'}">` : ''}</div>
      ${noKey ? '' : `<div class="tb" style="width:${tbW}px"><div class="key">${ph ? `<div class="kph">${esc(phaseTitle(ph))}</div>` : ''}${unl.length ? `<div class="t">${numd ? 'Plant key' : 'Not labelled on the plan'}</div>
      <div class="unl${keyCols > 1 ? ' two' : ''}${keyFs <= 9 ? ' tiny' : ''}" style="font-size:${keyFs}px">${unlShown.map(r => `<div class="kr">${plantSwatch(r.p, 11)}${numd ? `<span class="kn">${r.n}</span>` : P?.coded.has(r.id) ? `<span class="kn">${esc(code(r.p))}</span>` : '<span></span>'}<span class="kt">${presName(r.p)}</span></div>`).join('')}</div>
      ${unl.length > unlShown.length ? `<div class="t">and ${unl.length - unlShown.length} more ${numd ? 'on the next page' : 'in the plant schedule'}</div>` : ''}` : ''}${exRows.length ? `<div class="kex"><span class="d"></span>Dashed: existing trees and shrubs</div>` : ''}</div>
      </div>`}</div>` });
    if (nice) planScale = nice;
    /* a numbered list too long for the sheet carries on over a page of its own, in three columns */
    if (numd && unl.length > unlShown.length) chunk(unl.slice(unlShown.length), Math.floor(69 * rowScale() / 3) * 3).forEach((part, i, all) => pages.push({ html: `${head('Planting plan')}<h3>Plant key, continued${all.length > 1 ? ` <span class="pg">${i + 1} / ${all.length}</span>` : ''}</h3><p class="bsub">Numbered as on the plan</p>
      <div class="bkey">${part.map(r => `<div class="kr">${plantSwatch(r.p, 11)}<span class="kn">${r.n}</span><span class="kt">${presName(r.p)}</span></div>`).join('')}</div>` }));
  } };
  const palC = Math.round(4 * bkPS()), palR = Math.round(3 * bkPS());
  const palCard = r => { const u = photoUrl(r.p), ini = (r.p.botanical || r.p.common || '?').replace(/['"‘’“”()×]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join(''); return `<div class="bcard"><div class="ph">${u ? `<img src="${esc(u)}" alt="">` : `<div class="ini">${esc(ini)}</div>${forExport ? '' : `<span class="add"><label style="cursor:pointer"><u>Add photo</u><input type="file" accept="image/*" data-photo-for="${r.id}" hidden></label> · <u data-findphoto="${r.id}">Find photo</u></span>`}`}${u && r.p.photoCredit ? `<div class="cr">${esc(photoCreditText(r.p.photoCredit))}</div>` : ''}<div class="num">${r.n}</div></div><div class="bn" style="--lc:${lc(r.p)}">${r.p.common ? esc(withCultivar(r.p.common, r.p)) : `<i>${esc(withCultivar(latinOf(r.p) || r.p.botanical || '', r.p))}</i>`}</div><div class="cn">${r.p.common && latinOf(r.p) ? `<i class="lat">${esc(latinOf(r.p))}</i> · ` : ''}${esc(ROLES[layerOf(r.p.role)] || '')}</div></div>`; };
  /* the palette all together, or split by zone: each hedge, guild or planting list is a part of its own, wherever it lies, and a
     plant in several parts is shown in each, with its one number */
  const palParts = b.palSplit === 'zone' ? paletteParts(pal) : null;
  SEC.palette = () => (palParts || [{ name: '', rows: pal }]).forEach(sec => sec.rows.length && chunk(sec.rows, palC * palR).forEach((part, i, all) => pages.push({ html: `${head('Plant palette')}<h3>Plant palette${sec.name ? `: ${esc(sec.name)}` : ''}${all.length > 1 ? ` <span class="pg">${i + 1} / ${all.length}</span>` : ''}</h3><p class="bsub">${b.numberOrder === 'layer' ? 'Numbered by layer' : 'Numbered A–Z by name'}, to match the plan and schedule</p>
      <div class="bgrid" style="grid-template-columns:repeat(${palC},1fr);grid-template-rows:repeat(${palR},1fr)">${part.map(palCard).join('')}</div>` })));
  SEC.guilds = () => {
    /* an area with a planting order gets a page of its own: a short list with how many of each beside the order it goes in;
       guilds and lists without an order share the table */
    const all = guildRows().filter(gd => gd.items.length), gr = all.filter(gd => !seqSteps(gd.b).length), sq = all.filter(gd => seqSteps(gd.b).length);
    const rows = gr.flatMap(gd => gd.items.map((r, i) => `<tr${i ? '' : ' class="gstart"'}><td>${i ? '' : `<b>${esc(gd.name)}</b>`}</td><td><span class="lr" style="background:${lc(r.p)}"></span>${esc(ROLES[layerOf(r.p.role)] || '')}</td><td>${paletteNumber(r.p.id) ? `<span class="lnum">${paletteNumber(r.p.id)}</span>` : ''}${presName(r.p)}${r.p.existing ? ' <span class="cmn">existing</span>' : ''}</td><td class="n">${r.qty}</td></tr>`));
    // a guild carried over onto the next page gets its name again there
    const owner = gr.flatMap(gd => gd.items.map(() => gd.name)), cont = (part, i) => part.map((r, j) => i && !j && r.startsWith('<tr>') ? r.replace('<td></td>', `<td><b>${esc(owner[i * perPage(16)])}</b> <span class="cmn">cont.</span></td>`) : r);
    chunk(rows, perPage(16)).map((part, i) => cont(part, i)).forEach((part, i, all) => pages.push({ html: `${head(groupsTitle())}<h3>${groupsTitle()}${all.length > 1 ? ` <span class="pg">${i + 1} / ${all.length}</span>` : ''}</h3><p class="bsub">${hasList() ? 'Plants grouped together, from the tallest layer down' : 'Groups of plants that support each other, from the tallest layer down'}</p>
      <table class="btable"><thead><tr><th>${hasList() ? 'Group' : 'Guild'}</th><th>Layer</th><th class="bth">Plant</th><th class="n">Qty</th></tr></thead><tbody>${part.join('')}</tbody></table>` }));
    for (const gd of sq) {
      const st = seqSteps(gd.b), items = chunk(gd.items, perPage(16)), steps = chunk(st, perPage(48)), n = Math.max(items.length, steps.length), tot = gd.items.reduce((t, r) => t + r.qty, 0);
      const len = areaLength(gd.b), sub = [areaKind(gd.b) === 'hedge' ? `Hedge about ${len.toFixed(1)} m long` : `About ${len.toFixed(1)} m long`, plural(tot, 'plant'), gd.b.seqRepeat ? 'the order repeated along its length' : ''].filter(Boolean).join(', ');
      for (let i = 0; i < n; i++) pages.push({ html: `${head(groupsTitle())}<h3>${esc(gd.name)}${n > 1 ? ` <span class="pg">${i + 1} / ${n}</span>` : ''}</h3><p class="bsub">${esc(sub[0].toUpperCase() + sub.slice(1))}</p>
        <div class="bseq"><div>${items[i] ? `<table class="btable bslist"><thead><tr><th class="bth">Plant</th><th class="n">Qty</th></tr></thead><tbody>${items[i].map(r => `<tr><td>${plantSwatch(r.p, 10)}${paletteNumber(r.p.id) ? `<span class="lnum">${paletteNumber(r.p.id)}</span>` : ''}${presName(r.p)}</td><td class="n">${r.qty}</td></tr>`).join('')}</tbody>
          ${i === items.length - 1 ? `<tfoot><tr><td>Plants in all</td><td class="n">${tot}</td></tr></tfoot>` : ''}</table>` : ''}</div>
        <div>${steps[i] ? `<p class="bsub" style="margin:0 0 6px">Planting order${steps.length > 1 ? (i ? ', continued' : ', continued over the page') : ''}</p>${seqList(gd.b, steps[i], i * perPage(48))}` : ''}</div></div>` });
    }
  }
  const itemised = b.prices === 'itemised';
  SEC.schedule = () => {
    if (!pal.length && !exRows.length) return;
    const rows = pal.map(r => `<tr><td class="no">${r.n}</td><td>${plantSwatch(r.p, 11)}${presName(r.p)}</td><td><span class="lr" style="background:${lc(r.p)}"></span>${esc(ROLES[layerOf(r.p.role)] || '')}</td><td>${esc(r.p.supply || '')}</td><td class="n">${qtyText(r)}</td>${itemised ? `<td class="n">${priceOr(r.p, num(r.p.cost))}</td><td class="n">${lineText(r)}</td>` : ''}</tr>`);
    const total = pal.reduce((t, r) => t + num(r.p.cost) * r.qty, 0), count = pal.reduce((t, r) => t + r.qty, 0);
    const per = perPage(15), parts = chunk(rows, per); if (!parts.length) parts.push([]);
    { const fr = (phased() ? PHT.size : 0) + 1, last = parts[parts.length - 1]; if (last.length + fr > per && last.length > 1) parts.push(last.splice(Math.max(1, per - fr))); }   // room under the last rows for the totals
    const exN = exRows.length || woods.length ? existingRows().length + woods.length : 0, exTable = exN ? `<p class="bsub" style="margin:22px 0 8px">Existing plants</p><table class="btable"><thead><tr><th class="bth">Plant</th><th class="n">Retain</th><th class="n">Prune</th><th class="n">Remove</th></tr></thead><tbody>${existingRows().map(r => `<tr><td>${presName(r.p)}</td><td class="n">${r.retain || '–'}</td><td class="n">${r.prune || '–'}</td><td class="n">${r.remove || '–'}</td></tr>`).join('')}${woods.map(w => `<tr><td><i>Existing woodland</i> <span class="cmn">${esc(w.name)}, ${esc(w.desc)}</span></td><td class="n">${Math.round(w.area)} m²</td><td class="n">–</td><td class="n">–</td></tr>`).join('')}</tbody></table>` : '';
    const exFits = exN && parts[parts.length - 1].length + exN + 4 <= perPage(16);
    parts.forEach((part, i) => pages.push({ html: `${head('Plant schedule')}<h3>Plant schedule${parts.length > 1 ? ` <span class="pg">${i + 1} / ${parts.length}</span>` : ''}</h3><p class="bsub">New planting</p>
      <table class="btable"><thead><tr><th class="no">No.</th><th class="bth">Plant</th><th>Layer</th><th>Supply</th><th class="n">Qty</th>${itemised ? '<th class="n">Each</th><th class="n">Total</th>' : ''}</tr></thead><tbody>${part.join('')}</tbody>
      ${i === parts.length - 1 && pal.length ? `<tfoot>${phased() ? [...PHT].sort((x, y) => x[0] - y[0]).map(([k, r]) => `<tr class="phs"><td></td><td colspan="3">${esc(phaseTitle(k))}</td><td class="n">${r.qty}</td>${itemised ? `<td></td><td class="n">${money(r.cost)}</td>` : ''}</tr>`).join('') : ''}<tr><td></td><td colspan="3">${itemised ? 'Plant supply' + esc(unpricedNote(pal)) : 'Plants in all' + tbcNote(pal)}</td><td class="n">${count}</td>${itemised ? `<td></td><td class="n">${money(total)}</td>` : ''}</tr></tfoot>` : ''}</table>
      ${i === parts.length - 1 && exFits ? exTable : ''}` }));
    // the existing plants go under the last part of the schedule when they fit there, or on a page of their own
    if (exTable && !exFits) pages.push({ html: `${head('Plant schedule')}<h3>Plant schedule</h3>${exTable.replace('margin:22px 0 8px', 'margin:0 0 22px')}` });
  }
  SEC.calendar = () => {
    const firstM = p => showMonths(p)[0] || 99;
    const list = [...pal.map(r => r.p), ...exRows.map(r => r.p)].filter(p => p && flowerMonths(p).length).sort((a, c) => firstM(a) - firstM(c));
    /* rows that wrap a long name onto a second line are taller, so fill each page by height, not a fixed count */
    const calW = p => { const pt = 12.5, w = (t, font) => { MCTX.font = font; return MCTX.measureText(t).width; };
      return w(withCultivar(p.common || '', p) + ' ', `600 ${pt}px "IBM Plex Sans Condensed", "Arial Narrow", sans-serif`) + w(latinOf(p), `italic 400 ${pt}px "Source Serif 4", Georgia, serif`) + (paletteNumber(p.id) ? 26 : 0) + (p.crop ? 36 : interestOf(p) !== 'flowers' ? 14 + 6 * interestName(p).length : 0); };
    const calPages = []; let cur = [], used = 0;
    for (const p of list) { const h = 1 + 0.6 * (Math.ceil(calW(p) / 285) - 1); if (cur.length && used + h > 18 * rowScale()) { calPages.push(cur); cur = []; used = 0; } cur.push(p); used += h; }
    if (cur.length) calPages.push(cur);
    if (list.length) calPages.forEach((part, i, all) => pages.push({ html: `${head('Interest calendar')}<h3>Through the year${all.length > 1 ? ` <span class="pg">${i + 1} / ${all.length}</span>` : ''}</h3><p class="bsub">When each plant is at its best: flowers, harvest, berries or other interest, in its colour.</p>
      <div class="bcal"><div></div>${MONTHS.map(m => `<div class="mh">${m}</div>`).join('')}
      ${part.map((p, ri) => { const row = ri + 2, n = paletteNumber(p.id); return `<div class="nm" style="grid-row:${row}">${n ? `<span class="lnum">${n}</span>` : ''}<span>${presName(p)}</span>${p.crop ? ' <span class="crop">crop</span>' : interestOf(p) !== 'flowers' ? ` <span class="crop">${esc(interestName(p).toLowerCase())}</span>` : ''}</div><div class="tr" style="grid-row:${row}"></div>${runs(showMonths(p)).map(([a, c]) => `<div class="bar${isPale(showCol(p)) ? ' pale' : ''}" style="grid-row:${row};grid-column:${a + 1} / ${c + 2};background:${esc(showCol(p) || '#C9D3B8')}"></div>`).join('')}`; }).join('')}</div>` }));
  }
  SEC.pricing = () => {
    if (b.prices === 'none') return;
    const supply = pal.reduce((t, r) => t + num(r.p.cost) * r.qty, 0), count = pal.reduce((t, r) => t + r.qty, 0), rough = !itemised;
    /* rough: plant supply is a rounded range, the designer's own lines stay exact, and the totals become ranges */
    const sR = rough ? roughRange(supply, b.band) : [supply, supply];
    const lines = [...(b.includeSupply ? [{ label: `Plant supply (${count} plants)${rough ? ', estimated' : ''}${unpricedNote(pal)}`, range: sR, supply: true }] : []), ...b.lines.filter(l => num(l.amount)).map(l => ({ label: l.label, range: [num(l.amount), num(l.amount)] }))];
    const add = (a, c) => [a[0] + c[0], a[1] + c[1]], sub = lines.reduce((t, l) => add(t, l.range), [0, 0]), rate = num(b.vat) > 0 ? num(b.vat) / 100 : 0, vat = sub.map(v => v * rate);
    const amt = r => rough && !(r[0] === r[1] && r[0] % 1) ? moneyRange(r) : money(r[0]), wide = rough && sub[0] !== sub[1];
    const phaseRows = rough && b.includeSupply && phased() ? [...PHT].sort((x, y) => x[0] - y[0]).map(([k, r]) => `<tr class="phs sub"><td>${esc(phaseTitle(k))} <span class="cmn">(${r.qty} plants)</span></td><td class="n">${amt(roughRange(r.cost, b.band))}</td></tr>`).join('') : '';
    pages.push({ html: `${head('Pricing')}<h3>Pricing</h3><p class="bsub">${esc(b.date || '')}${rough ? `${b.date ? '. ' : ''}Plant supply is a rough estimate, give or take ${clamp(num(b.band, 15), 0, 50)}%, as availability and prices change.` : ''}</p>
      <div class="bbody"><div style="flex:1;max-width:640px"><table class="btable${wide ? ' rough' : ''}"><thead><tr><th>Item</th><th class="n">${rough ? 'Estimate' : 'Amount'}</th></tr></thead><tbody>${lines.map(l => `<tr><td>${esc(l.label)}</td><td class="n">${amt(l.range)}</td></tr>${l.supply ? phaseRows : ''}`).join('')}</tbody>
      <tfoot>${rate ? `<tr><td>Subtotal</td><td class="n">${amt(sub)}</td></tr><tr><td style="font-weight:400">VAT at ${num(b.vat)}%</td><td class="n" style="font-weight:400">${amt(vat)}</td></tr>` : ''}<tr class="total"><td>Total</td><td class="n">${amt(add(sub, vat))}</td></tr></tfoot></table>
      ${b.notes ? `<div class="bnotes" data-bkset="notes" style="margin-top:18px">${esc(b.notes)}</div>` : ''}</div></div>` });   // the notes under the total they explain
  }
  /* pages of your own: the same header, heading, line under it and footer as the rest, then your text, sub-headings and pictures in turn.
     An empty line under the heading or caption is left out, so the page is the same on screen and in the PDF */
  for (const x of extraList(b)) SEC[x.id] = () => {
    const f = (n, ph) => `data-bkset="x:${x.id}:${n}" data-ph="${ph}"`, name = (x.title || '').trim() || 'Extra page';
    const blocks = (x.blocks || []).map(bl => {
      if (bl.t === 'h') return `<h4 class="xh" ${f(bl.id, 'Sub-heading')}>${esc(bl.text || '')}</h4>`;
      if (bl.t === 'img') { const u = imgUrl(bl.img);
        return `<figure class="xfig ${['third', 'half'].includes(bl.w) ? bl.w : 'full'}">${u ? `<img src="${esc(u)}" alt="${esc(bl.cap || '')}">` : '<div class="xmiss">This picture is missing</div>'}${(bl.cap || '').trim() ? `<figcaption class="xcap" ${f(bl.id + ':cap', 'Caption')}>${esc(bl.cap)}</figcaption>` : ''}</figure>`; }
      return `<div class="xp" data-multi="1" ${f(bl.id, 'Write here')}>${esc((bl.text || '').replace(/^-[ \t]+/gm, '• '))}</div>`; }).join('');
    pages.push({ cls: 'bextra', html: `${head(name)}<h3 ${f('title', 'Heading')}>${esc(x.title || '')}</h3>${(x.sub || '').trim() ? `<p class="bsub" ${f('sub', 'A line under the heading')}>${esc(x.sub)}</p>` : '<div style="height:16px"></div>'}
      <div class="xbody">${blocks}</div>` });
  };
  /* the pages in the order the designer has put them in; each remembers which part of the booklet it belongs to */
  for (const k of pageOrder(b)) if (b.pages[k]) { const n0 = pages.length; SEC[k](); pages.slice(n0).forEach(pg => { pg.sec = k; }); }
  const cov = pages.find(pg => pg.cls === 'bcover'); if (cov) cov.html = cov.html.replace(/<span data-cs>([^<]*)<\/span><span>\{\{scale\}\}<\/span>/, (_, l) => (t => t ? `<span>${l}</span><span>${t}</span>` : '')(coverScaleText(b, b.pages.plan ? planScale : 0)));
  return pages.map((pg, i) => `<div class="bpage ${pg.cls || ''}" data-sec="${pg.sec}">${pg.html.replace('{{sheet}}', `${i + 1} of ${pages.length}`)}${pg.foot === false ? '' : `<div class="bf"><span>${esc([b.designer, b.date].filter(Boolean).join(' · '))}</span><span>${i + 1} / ${pages.length}</span></div>`}</div>`);
}
function renderPresentation(full) {
  if (getPage() !== 'presentation') return;
  const el = $('presSet');
  if (!S.g) { el.innerHTML = '<p class="empty">Create a garden first.</p>'; $('presPages').innerHTML = ''; $('presStrip').innerHTML = ''; return; }
  if (full || !el.dataset.for || el.dataset.for !== S.g.id) renderPresSettings();
  renderPages();
}
/* The presentation view: a header with the one Download menu, a strip of the booklet's parts (click to go to one,
   switch to leave it out, drag or arrow keys to move it), the pages, and beside them the settings of the part chosen.
   The Download menu's plan sheet and plan files open their own settings in the same place. */
const PRES = { sel: null, view: null };
const presSel = () => { const o = pageOrder(); return o.includes(PRES.sel) ? PRES.sel : o.find(k => bk().pages[k]) || o[0]; };
function renderPresHead() {
  const h = $('presHead'); if (h.dataset.built) return; h.dataset.built = '1';
  h.innerHTML = `<div class="prestitle"><h2 id="presH">Client booklet</h2><span class="note" id="presCount"></span><button type="button" class="btn sm" data-xadd title="Add a page of your own, with your text and pictures">+ Add page</button><div class="prests"><label title="The paper the booklet prints on">Paper ${presChoice('data-bk="paper"', 'Booklet paper size', BK_PAPERS.map(v => [v, v]), bkPaper())}</label><label title="The booklet's body text; headings, margins and the plan's names keep in proportion">Text <select data-bk="textPt" aria-label="Booklet text size">${textChoices()}</select></label></div></div>
    <div class="presdl"><div class="menuwrap dlsplit"><button class="btn primary" type="button" id="presPdf">Download booklet PDF</button><button class="btn primary" type="button" id="presDlBtn" aria-expanded="false" aria-controls="presDlMenu" aria-label="Other downloads" title="Other downloads">▾</button>
      <div class="menu dlmenu" id="presDlMenu" hidden role="group" aria-label="Downloads" style="left:auto;right:0">
        <button class="mi" type="button" data-dl="pdf"><span><b>Booklet PDF</b><small>Every page that is switched on</small></span></button>
        <button class="mi" type="button" data-dl="sheet"><span>Scaled plan sheet…<small>At a true scale, with a title block, for setting out on site</small></span></button>
        <button class="mi" type="button" data-dl="files"><span>Plan as SVG or PNG…<small>For Illustrator, InDesign, Affinity, Canva or Word</small></span></button>
        <button class="mi" type="button" id="xpXlsx"><span>Schedule as Excel<small>Numbered and coded as in the booklet</small></span></button>
        <button class="mi" type="button" id="xpZip"><span>Photos as zip<small>Named by botanical name, with the photo credits</small></span></button>
      </div></div><p class="note" id="presMsg" aria-live="polite"></p></div>`;
}
const closeDlMenu = () => { const m = $('presDlMenu'); if (m && !m.hidden) { m.hidden = true; $('presDlBtn').setAttribute('aria-expanded', 'false'); } };
function renderPresStrip() {
  const b = bk(), cur = PRES.view ? null : presSel(), noGuilds = !guildRows().some(gd => gd.items.length);
  $('presStrip').innerHTML = pageOrder(b).map(k => { const off = k === 'guilds' && noGuilds, on = b.pages[k] && !off;
    return `<div class="pthumb${k === cur ? ' on' : ''}${on ? '' : ' off'}" role="listitem" data-pgsec="${k}">
      <button type="button" class="pthimg" data-pgsel="${k}" aria-label="${esc(pageName(k))}: show it and its settings. Arrow keys move it" title="Click to show; drag to move"${k === cur ? ' aria-current="true"' : ''}><span class="pthpage blank" aria-hidden="true"></span></button>
      <label class="pthlab"${off ? ' title="There are no guilds or planting lists in this garden yet"' : ''}><input type="checkbox" class="sw" data-bkpage="${k}"${on ? ' checked' : ''}${off ? ' disabled' : ''} aria-label="Include ${esc(pageName(k))} in the booklet"><span>${esc(pageName(k))}</span></label></div>`; }).join('');
  fillThumbs();
}
/* each part's first page, drawn small in its strip picture. The copy sits in a closed shadow root, with the app's styles
   adopted, so it looks the same but is never mistaken for a page of the booklet (by the page's own code, tests or a screen reader) */
let THUMB_CSS = null;
function thumbSheets() {
  if (!THUMB_CSS) {
    const css = [...document.styleSheets].map(ss => { try { return [...ss.cssRules].filter(r => !(r instanceof CSSImportRule)).map(r => r.cssText).join('\n'); } catch (err) { return ''; } }).join('\n');
    const a = new CSSStyleSheet(), b = new CSSStyleSheet(); a.replaceSync(css);
    b.replaceSync('.bpage { position: absolute; left: 0; top: 0; transform-origin: 0 0; } .bntools, .bnanchor, .bnsize, .add, .nadd { display: none !important; }');
    THUMB_CSS = [a, b];
  }
  return THUMB_CSS;
}
function fillThumbs() {
  requestAnimationFrame(stripEdges);
  for (const t of $('presStrip').querySelectorAll('.pthumb')) {
    const box = t.querySelector('.pthpage'), pg = $('presPages').querySelector(`.bpage[data-sec="${t.dataset.pgsec}"]`);
    box.classList.toggle('blank', !pg); box.style.width = box.style.height = '';
    const sr = box.shadowRoot || (BK.thumbRoots ||= new WeakMap()).get(box) || box.attachShadow({ mode: 'closed' }); BK.thumbRoots.set(box, sr);
    if (!pg) { sr.replaceChildren(); continue; }
    const c = pg.cloneNode(true), port = c.classList.contains('bport'), k = (port ? 56 : 108) / (port ? pageS() : pageL());
    c.querySelectorAll('[contenteditable]').forEach(e => e.removeAttribute('contenteditable'));
    c.style.transform = `scale(${k})`; box.style.width = (port ? 56 : 108) + 'px'; box.style.height = (port ? 79 : 76) + 'px';
    sr.adoptedStyleSheets = thumbSheets(); sr.replaceChildren(c);
  }
}
const presField = (label, ctl) => `<label class="field"><span>${label}</span>${ctl}</label>`;
/* the details down the cover: a list you can add to, take from and rename. Client comes from Garden settings, Planting and
   Scale are worked out, Site, Designer and Date are typed here (and kept where the plan sheet's title block reads them) */
const META_AUTO = { client: 'From Garden settings', planting: 'Counted from the plan', scale: 'Set below' }, META_KEYS = ['client', 'site', 'designer', 'date', 'planting', 'scale'];
const META_DEFAULT = () => [['client', 'Client'], ['site', 'Site'], ['designer', 'Designer'], ['date', 'Date'], ['planting', 'Planting'], ['scale', 'Scale']].map(([k, l]) => ({ k, l }));
const coverMeta = b => Array.isArray(b.meta) ? b.meta : META_DEFAULT();
/* a cover line moved from one place in the list to another; Undo puts it back */
function moveMeta(from, to) {
  const b = bk(), m = coverMeta(b).map(x => ({ ...x })); to = clamp(to, 0, m.length - 1); if (from === to || !m[from]) return;
  pushHistory(JSON.stringify(S.g)); m.splice(to, 0, m.splice(from, 1)[0]); b.meta = m; S.g.booklet = b; saveGarden(); renderPresSettings(); renderPages();
  $('presSet').querySelector(`[data-mgrip="${to}"]`)?.focus();
}
/* drag a line by its grip: the row follows the pointer and the others make room; it settles where it is let go */
$('presSet').addEventListener('pointerdown', e => {
  const g = e.target.closest('[data-mgrip]'); if (!g || e.button) return; e.preventDefault();
  const list = g.closest('.metalist'), row = g.closest('.metarow'), rows = [...list.children], from = +g.dataset.mgrip, y0 = e.clientY, h = row.offsetHeight + 6;
  let to = from; g.setPointerCapture(e.pointerId); row.classList.add('dragging');
  const move = ev => { const dy = ev.clientY - y0; to = clamp(from + Math.round(dy / h), 0, rows.length - 1); row.style.transform = `translateY(${dy}px)`;
    rows.forEach((r, i) => { if (r === row) return; const sh = from < to && i > from && i <= to ? -h : from > to && i < from && i >= to ? h : 0; r.style.transform = sh ? `translateY(${sh}px)` : ''; }); };
  const up = () => { g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); rows.forEach(r => { r.style.transform = ''; }); row.classList.remove('dragging'); if (to !== from) moveMeta(from, to); };
  g.addEventListener('pointermove', move); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
});
$('presSet').addEventListener('keydown', e => { const g = e.target.closest('[data-mgrip]'); if (!g || !['ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); moveMeta(+g.dataset.mgrip, +g.dataset.mgrip + (e.key === 'ArrowUp' ? -1 : 1)); });
const presChoice = (attr, label, opts, v) => `<select ${attr} aria-label="${label}">${opts.map(([o, l]) => `<option value="${o}"${String(v) === String(o) ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
function presPanel(k, b) {
  const grp = t => `<div class="pgrp">${t}</div>`;
  if (isExtra(k)) return extraPanel(k, b);
  if (k === 'cover') return `      <p class="note">The garden name and client come from Garden settings.</p>
      ${presField('Heading', `<input type="text" data-bk="subtitle" value="${esc(b.subtitle)}">`)}
      ${grp('Details')}<div class="metalist">${coverMeta(b).map((m, i) => `<div class="metarow" data-mrow="${i}"><button type="button" class="metagrip" data-mgrip="${i}" aria-label="Move ${esc(m.l || 'this line')}: drag, or use the up and down arrow keys" title="Drag to move">⠿</button><input type="text" data-meta="${i}" data-mf="l" value="${esc(m.l || '')}" placeholder="Name" aria-label="Name of detail ${i + 1}">${META_AUTO[m.k] ? `<span class="metaauto">${m.k === 'client' && S.g.client ? esc(S.g.client) : META_AUTO[m.k]}</span>` : `<input type="text" data-meta="${i}" data-mf="v" value="${esc(META_KEYS.includes(m.k) ? b[m.k] || '' : m.v || '')}" placeholder="${m.k === 'site' ? 'Address or site name' : m.k === 'designer' ? 'Your name or studio' : 'Text'}" aria-label="${esc(m.l || 'Detail')}">`}<button class="btn sm" type="button" data-metadel="${i}" aria-label="Remove ${esc(m.l || 'this detail')}" title="Remove">×</button></div>`).join('')}</div>
      <div class="row"><button class="btn sm" type="button" data-metaadd>Add line</button>${Array.isArray(b.meta) ? '<button class="btn sm" type="button" data-metareset>Put back the usual lines</button>' : ''}</div>
      <p class="note">Lines left empty are not shown on the cover.</p>
      <div class="field"><span>Logo</span><div class="row" style="flex-wrap:nowrap;align-items:center">${logoUrl() ? `<img src="${esc(logoUrl())}" alt="Your logo" style="max-width:96px;max-height:40px;object-fit:contain">` : ''}<label class="btn sm" style="cursor:pointer">${logoUrl() ? 'Replace' : 'Add your logo'}<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml,.svg" data-logo hidden></label>${logoUrl() ? '<button class="btn sm" type="button" data-logodel>Remove</button>' : ''}</div></div>
      ${presField('Scale', presChoice('data-bk="coverScale"', 'The plan scale named on the cover', [...['A1', 'A2', 'A3'].map(p => [p, paperScale(p) ? `1:${paperScale(p)} on ${p}` : `${p} (too small for this plot)`]), ['A4page', `This ${bkPaper()} page, about`], ['none', 'Not shown']], coverScaleOf(b)))}
      <p class="note">As the plan prints on its own sheet of that size, at 100%.</p>
      ${grp('Introduction')}<textarea rows="4" data-bk="intro" aria-label="Introduction on the cover" placeholder="A short note about the planting concept">${esc(b.intro)}</textarea>`;
  if (k === 'plan') return `${presField('Plan drawing', presChoice('data-bk="planDraw"', 'How the plan is drawn on the page', [['drawn', 'As on the Plan tab'], ['print', 'Laid out for print']], b.planDraw === 'print' ? 'print' : 'drawn'))}
      <p class="note">${b.planDraw === 'print' ? 'Names are moved and resized to print at a set size, beside the plan or on it.' : 'Exactly as on the Plan tab: your labels where you put them, at their size on the plan. Lay them out there and the page follows.'}</p>
      ${presField('Page', presChoice('data-bk="planOrient"', 'Which way up the planting plan page is', [['landscape', 'Landscape'], ['portrait', 'Portrait, for a tall plan'], ['auto', 'Whichever draws the plan larger']], b.planOrient))}
      ${b.planDraw === 'print' ? `${presField('Label plants', presChoice('data-bk="planLabels"', 'How plants are labelled on the presentation plan', [['names', 'With their names'], ['numbers', 'With numbers, listed beside the plan']], b.planLabels))}
      ${b.planLabels === 'numbers' ? `<label class="checks" title="Each number on the plan is followed by how many plants it labels, for example 12 (7)"><input type="checkbox" data-bk="planCounts"${b.planCounts ? ' checked' : ''}> Show how many beside each number</label>` : ''}` : ''}
      ${presField('Number plants', presChoice('data-bk="numberOrder"', 'How the plants are numbered', [['az', 'A–Z by name'], ['layer', 'By layer, canopy first']], b.numberOrder))}
      ${grp('Lettering')}${(b.planDraw === 'print' ? [['planNameSize', 'Plant names'], ['planFigSize', 'Measurements'], ['planKeySize', 'Key']] : [['planKeySize', 'Key']]).map(([f, l]) => presField(l, presChoice(`data-bk="${f}"`, `${l} size`, [70, 85, 100, 120, 140, 170, 200].map(v => [v, v + '%']), num(b[f], 100)))).join('')}
      ${phased() ? `${grp('Phases')}<label class="checks" title="Each phase in full colour on its own plan page, with the other phases faint and grey"><input type="checkbox" data-bk="phasePages"${b.phasePages !== false ? ' checked' : ''}> A plan page for each phase</label>
      ${Array.from({ length: phaseCount() }, (_, i) => i + 1).map(n => `<div class="phrow"><span>${n}</span><input type="text" data-phname="${n}" value="${esc(phaseName(n))}" aria-label="Phase ${n} name" placeholder="Phase ${n} name"><input type="text" data-phdate="${n}" value="${esc(phaseDate(n))}" aria-label="Phase ${n} date" placeholder="When"></div>`).join('')}` : ''}`;
  if (k === 'palette') return `${presField('Plants', presChoice('data-bk="palSplit"', 'How the plant pictures are grouped', [['all', 'All together'], ['zone', 'Split by zone']], b.palSplit === 'zone' ? 'zone' : 'all'))}
      ${b.palSplit === 'zone' ? `<p class="note">${paletteParts() ? 'A page or more for each zone, then one for each hedge, guild and planting list. A plant in more than one is shown in each.' : 'This garden has no zones, hedges or guilds yet, so the plants are shown together.'}</p>` : ''}
      <p class="note">Click “Add photo” on a plant to use your own close-up, or “Find photo” to choose one from Wikimedia Commons.</p>
      <button class="btn" type="button" id="findMissing" style="align-self:flex-start"${paletteRows().some(r => !photoUrl(r.p)) ? '' : ' disabled'}>Find missing photos online</button>
      ${grp('Not on the plan')}<p class="note">Plants to show here and in the schedule without placing them. Type a number, or TBC.</p>${offHtml()}`;
  if (k === 'guilds') return `<p class="note">${guildRows().some(gd => gd.items.length) ? 'Each guild and planting list, and a page for each planting order. Set them up on the plan.' : 'This garden has no guilds or planting lists yet. Make them on the plan, and they appear here.'}</p>`;
  if (k === 'schedule') return `<p class="note">${b.prices === 'itemised' ? 'Shows each plant’s price, as set' : 'Shows no prices, as set'} on the <button type="button" class="linkbtn" data-pgsel="pricing">Pricing</button> page.</p>
      <button class="btn" type="button" data-dl="xlsx" style="align-self:flex-start">Download as Excel</button>
      ${grp('Not on the plan')}<p class="note">Plants to list here and in the plant pictures without placing them. Type a number, or TBC.</p>${offHtml()}`;
  if (k === 'calendar') return `<p class="note">Each plant’s months and colour come from its species. Drag the bars on the Interest calendar tab to change them.</p>`;
  if (k === 'pricing') return `${presField('Prices', presChoice('data-bk="prices"', 'How prices show in the booklet', [['none', 'None'], ['rough', 'Rough estimate'], ['itemised', 'Itemised']], b.prices))}
      ${b.prices === 'rough' ? presField('Give or take %', `<input type="number" min="0" max="50" step="5" data-bk="band" value="${num(b.band, 15)}">`) : ''}
      <p class="note">${b.prices === 'itemised' ? 'The schedule shows each plant’s price and this page the exact total.' : b.prices === 'rough' ? 'The schedule shows no prices; this page gives plant supply as a rounded range.' : 'No prices anywhere, and no pricing page. The Plant schedule tab still shows them to you.'}</p>
      ${b.prices === 'none' ? '' : `${grp('Your items')}${b.lines.map((l, i) => `<div class="bkline"><input type="text" data-bkline="${i}" data-bkfield="label" value="${esc(l.label)}" placeholder="e.g. Site survey" aria-label="Item"><input type="number" step="0.01" data-bkline="${i}" data-bkfield="amount" value="${num(l.amount) || ''}" placeholder="Amount" aria-label="Amount"><button class="btn sm" type="button" data-bkdel="${i}" aria-label="Remove line">×</button></div>`).join('')}
      <button class="btn sm" type="button" data-bkadd style="align-self:flex-start">Add line</button>
      <label class="checks"><input type="checkbox" data-bk="includeSupply"${b.includeSupply ? ' checked' : ''}> Include plant supply from the schedule</label>
      ${presField('VAT %', `<input type="number" min="0" max="50" step="0.5" data-bk="vat" value="${num(b.vat) || ''}" placeholder="None">`)}
      ${grp('Notes')}<textarea rows="3" data-bk="notes" aria-label="Pricing notes">${esc(b.notes)}</textarea>`}`;
  return '';
}
function presViewPanel(v) {
  if (v === 'sheet') { const o = sheetOpts(); return `<p class="note">The plan on its own at a true scale, with a title block and plant key, for setting out on site.</p>
      ${presField('Paper', `<select data-sheet="paper">${Object.keys(PAPER).map(p => `<option${o.paper === p ? ' selected' : ''}>${p}</option>`).join('')}</select>`)}
      ${presField('Orientation', presChoice('data-sheet="orient"', 'Orientation', [['auto', 'Whichever fits best'], ['landscape', 'Landscape'], ['portrait', 'Portrait']], o.orient))}
      ${presField('Scale', `<select data-sheet="scale"><option value="0">Largest that fits</option>${[20, 25, 50, 100, 200, 250, 500].map(n => `<option value="${n}"${o.scale === n ? ' selected' : ''}>1:${n}</option>`).join('')}</select>`)}
      ${phased() || o.phase ? presField('Phase', `<select data-sheet="phase"><option value="0">All phases</option>${Array.from({ length: phaseCount() }, (_, i) => i + 1).map(n => `<option value="${n}"${o.phase === n ? ' selected' : ''}>${esc(phaseTitle(n))}</option>`).join('')}</select>`) : ''}
      <label class="checks"><input type="checkbox" data-sheet="numbered"${o.numbered ? ' checked' : ''}> Number plants to match the schedule</label>
      <p class="note" id="sheetNote">${esc(sheetNote())}</p>
      <button class="btn primary" type="button" id="sheetPdf" style="align-self:flex-start">Download plan sheet</button>`; }
  if (v === 'files') return `<p class="note">The plan as a file, to lay out in InDesign, Affinity, Canva, Word or PowerPoint.</p>
      ${presField('Labels', `<select id="xpLab"><option value="named">As on the booklet plan</option><option value="clean">No labels</option></select>`)}
      ${phased() ? presField('Phase', `<select id="xpPhase"><option value="0">All phases</option>${planPhases().filter(Boolean).map(n => `<option value="${n}">${esc(phaseTitle(n))}</option>`).join('')}</select>`) : ''}
      <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn" type="button" id="xpSvg" title="A drawing that stays sharp at any size: opens in Illustrator, Affinity, Inkscape or InDesign">Plan as SVG</button><button class="btn" type="button" id="xpPng" title="A large picture, about 6000 pixels across, for Canva, Word or PowerPoint">Plan as PNG</button></div>`;
  return '';
}
function renderPresSettings() {
  if (!S.g) return;
  renderPresHead();
  const b = bk(), el = $('presSet'), k = presSel(), v = PRES.view, nEd = Object.keys(b.edits || {}).length; el.dataset.for = S.g.id;
  const title = v === 'sheet' ? 'Scaled plan sheet' : v === 'files' ? 'Plan as SVG or PNG' : pageName(k);
  el.innerHTML = `<div class="psethead"><button type="button" class="psetgrip" data-psetopen aria-label="Show or hide the settings"></button>
      ${v ? `<button type="button" class="linkbtn" data-pgsel="${k}">‹ Back to ${esc(pageName(k))}</button>` : `<span class="lbl">Page settings</span>`}<h3>${esc(title)}</h3>
      ${!v && !b.pages[k] && !(k === 'guilds') ? '<p class="note">Switched off: this page is left out of the booklet.</p>' : ''}${!v && k === 'pricing' && b.pages.pricing && b.prices === 'none' ? '<p class="note">With no prices, there is no pricing page.</p>' : ''}</div>
    <div class="psetbody">${v ? presViewPanel(v) : presPanel(k, b)}
    ${!v && nEd ? `<button type="button" class="btn sm" data-bkreword style="align-self:flex-start">Put back the original wording (${nEd})</button>` : ''}</div>`;
  renderPresStrip();
}
function choosePage(k, scroll) {
  PRES.sel = k; PRES.view = null; renderPresSettings();
  if (scroll) PRES.lock = Date.now() + 900;   // the scroll that follows does not pick another page on its way
  if (scroll) $('presPages').querySelector(`.bpage[data-sec="${k}"]`)?.closest('.pwrap')?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
/* a new place in the booklet for one part; Undo puts it back */
function movePage(k, to) {
  const o = pageOrder(), i = o.indexOf(k); to = clamp(to, 0, o.length - 1); if (i < 0 || i === to) return;
  const before = JSON.stringify(S.g); o.splice(i, 1); o.splice(to, 0, k);
  S.g.booklet = { ...bk(), order: o }; pushHistory(before); saveGarden(); renderPresStrip(); renderPages();
}
$('presView').addEventListener('click', e => {
  if (!S.g) return;
  const t = e.target;
  if (t.closest('#presDlBtn')) { const m = $('presDlMenu'); m.hidden = !m.hidden; $('presDlBtn').setAttribute('aria-expanded', String(!m.hidden)); return; }
  const dl = t.closest('[data-dl]'); if (dl || t.closest('#xpXlsx, #xpZip')) closeDlMenu();
  if (dl) { const d = dl.dataset.dl;
    if (d === 'pdf') exportPdf(); else if (d === 'xlsx') exportScheduleXlsx();
    else { PRES.view = d; renderPresSettings(); $('presSet').classList.add('open'); }
    return; }
  if (BK.dragged) { BK.dragged = false; return; }
  const sel = t.closest('[data-pgsel]'); if (sel) { choosePage(sel.dataset.pgsel, true); return; }
  if (t.closest('[data-psetopen]') || (t.closest('.psethead') && !t.closest('button') && matchMedia('(max-width: 760px)').matches)) { $('presSet').classList.toggle('open'); return; }
  const pg = t.closest('#presPages .bpage'); if (pg?.dataset.sec && (pg.dataset.sec !== presSel() || PRES.view)) { choosePage(pg.dataset.sec, false); return; }
  if (t.id === 'findMissing') { openPhotoPicker(paletteRows().filter(r => !photoUrl(r.p)).map(r => r.id)); return; }
  const b = bk();
  if (t.closest('[data-metaadd]') || t.closest('[data-metadel]') || t.closest('[data-metareset]')) {
    const d = t.closest('[data-metadel]'), m = coverMeta(b).map(x => ({ ...x }));
    b.meta = t.closest('[data-metareset]') ? undefined : d ? m.filter((_, i) => i !== +d.dataset.metadel) : [...m, { l: '', v: '' }];
    if (!b.meta) delete b.meta;
    pushHistory(JSON.stringify(S.g)); S.g.booklet = b; saveGarden(); renderPresSettings(); renderPages();
    if (t.closest('[data-metaadd]')) [...$('presSet').querySelectorAll('[data-mf=l]')].pop()?.focus();
    return;
  }
  if (t.closest('[data-bkadd]')) { b.lines = [...b.lines, { label: '', amount: 0 }]; S.g.booklet = b; saveGarden(); renderPresSettings(); renderPages(); return; }
  const del = t.closest('[data-bkdel]'); if (del) { b.lines = b.lines.filter((_, i) => i !== +del.dataset.bkdel); S.g.booklet = b; saveGarden(); renderPresSettings(); renderPages(); return; }
  if (t.closest('[data-logodel]')) { const old = S.prefs.logoId; delete S.prefs.logoId; savePrefs(); if (BK.localLogo) { URL.revokeObjectURL(BK.localLogo); BK.localLogo = null; } if (old && S.assets) S.assets.delete(old).catch(() => {}); renderPresSettings(); renderPages(); return; }
  if (t.closest('[data-bkreword]')) { const before = JSON.stringify(S.g); S.g.booklet = { ...(S.g.booklet || {}) }; delete S.g.booklet.edits; pushHistory(before); saveGarden(); renderPresSettings(); renderPages(); return; }
  if (t.id === 'presPdf') exportPdf();
  if (t.id === 'sheetPdf') exportSheet();
  if (t.closest('#xpXlsx')) exportScheduleXlsx();
  if (t.closest('#xpZip')) exportPhotosZip();
  if (t.id === 'xpSvg' || t.id === 'xpPng') exportPlanFile(t.id === 'xpSvg' ? 'svg' : 'png');
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('.dlsplit')) closeDlMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('presDlMenu') && !$('presDlMenu').hidden) { closeDlMenu(); $('presDlBtn').focus(); } });
/* moving a part: drag its picture along the strip (with a finger, hold it first), or focus it and use the arrow keys */
/* the settings follow the page you scroll to: the part with the most of its pages in view */
function syncPresToScroll() {
  if (getPage() !== 'presentation' || PRES.view || Date.now() < (PRES.lock || 0) || $('presSet').contains(document.activeElement)) return;
  const box = $('presPages').getBoundingClientRect(), top = Math.max(box.top, 0), bot = Math.min(box.bottom, innerHeight), seen = new Map();
  for (const pg of $('presPages').querySelectorAll('.bpage[data-sec]')) { const r = pg.getBoundingClientRect(), v = Math.min(r.bottom, bot) - Math.max(r.top, top); if (v > 0) seen.set(pg.dataset.sec, (seen.get(pg.dataset.sec) || 0) + v); }
  const best = [...seen].sort((a, b) => b[1] - a[1])[0]?.[0]; if (best && best !== presSel()) { PRES.sel = best; renderPresSettings(); }
}
let presScrollT = 0; const presScrolled = () => { clearTimeout(presScrollT); presScrollT = setTimeout(syncPresToScroll, 160); };
$('presPages').addEventListener('scroll', presScrolled, { passive: true }); addEventListener('scroll', presScrolled, { passive: true });
/* the page strip: a vertical wheel scrolls it sideways, and a fade at either end shows there is more */
function stripEdges() { const s = $('presStrip'); s.classList.toggle('more-l', s.scrollLeft > 2); s.classList.toggle('more-r', s.scrollLeft + s.clientWidth < s.scrollWidth - 2); }
$('presStrip').addEventListener('scroll', stripEdges, { passive: true }); addEventListener('resize', stripEdges);
$('presStrip').addEventListener('wheel', e => { const s = e.currentTarget; if (s.scrollWidth > s.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey) { e.preventDefault(); s.scrollLeft += e.deltaY; } }, { passive: false });
$('presStrip').addEventListener('keydown', e => {
  const btn = e.target.closest('.pthimg'); if (!btn || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
  e.preventDefault(); const k = btn.dataset.pgsel, o = pageOrder(); movePage(k, o.indexOf(k) + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1));
  $('presStrip').querySelector(`[data-pgsel="${k}"]`)?.focus();
});
$('presStrip').addEventListener('pointerdown', e => {
  const btn = e.target.closest('.pthimg'); if (!btn || e.button !== 0) return;
  const th = btn.closest('.pthumb'), D = BK.drag = { k: btn.dataset.pgsel, th, x0: e.clientX, y0: e.clientY, on: false, id: e.pointerId, touch: e.pointerType === 'touch' };
  if (D.touch) D.timer = setTimeout(() => { if (BK.drag === D) startPageDrag(D); }, 350);
});
function startPageDrag(D) { D.on = true; D.th.classList.add('dragging'); $('presStrip').classList.add('dragging'); try { D.th.setPointerCapture(D.id); } catch (err) { /* not captured: moves still arrive on the strip */ } }
addEventListener('pointermove', e => {
  const D = BK.drag; if (!D || e.pointerId !== D.id) return;
  if (!D.on) { if (D.touch) { if (Math.hypot(e.clientX - D.x0, e.clientY - D.y0) > 8) { clearTimeout(D.timer); BK.drag = null; } return; } if (Math.hypot(e.clientX - D.x0, e.clientY - D.y0) < 6) return; startPageDrag(D); }
  /* the picture slides between its neighbours as it passes their middles */
  const strip = $('presStrip'), others = [...strip.querySelectorAll('.pthumb')].filter(x => x !== D.th);
  const next = others.find(x => { const r = x.getBoundingClientRect(); return e.clientX < r.left + r.width / 2; });
  if (next ? D.th.nextElementSibling !== next : strip.lastElementChild !== D.th) strip.insertBefore(D.th, next || null);
});
document.addEventListener('touchmove', e => { if (BK.drag?.on) e.preventDefault(); }, { passive: false });
const endPageDrag = e => {
  const D = BK.drag; if (!D || (e.pointerId != null && e.pointerId !== D.id)) return; clearTimeout(D.timer); BK.drag = null;
  if (!D.on) return;
  BK.dragged = true; setTimeout(() => { BK.dragged = false; }, 0);
  D.th.classList.remove('dragging'); $('presStrip').classList.remove('dragging');
  const to = [...$('presStrip').querySelectorAll('.pthumb')].indexOf(D.th); movePage(D.k, to);
};
addEventListener('pointerup', endPageDrag); addEventListener('pointercancel', endPageDrag);
let pagesGen = 0;
async function renderPages() {
  if (getPage() !== 'presentation' || !S.g) return;
  const gen = ++pagesGen, wrap = $('presPages');
  const img = await planImages();
  if (gen !== pagesGen) return;
  await plexFiles();   // the booklet is set in Plex whatever the app theme
  if (gen !== pagesGen) return;
  const pages = bookletPages(img, false);
  setPageSize(); const PL = pageL(), PSh = pageS(), w = Math.min(wrap.clientWidth - 12, 1123), k = Math.max(0.2, w / PL);
  wrap.innerHTML = pages.length ? pages.map(h => `<div class="pwrap" style="width:${(/^<div class="bpage [^"]*\bbport\b/.test(h) ? PSh : PL) * k}px;height:${(/^<div class="bpage [^"]*\bbport\b/.test(h) ? PL : PSh) * k}px">${h.replace('<div class="bpage', `<div style="transform:scale(${k})" class="bpage`)}</div>`).join('') : '<p class="empty">Turn on at least one page.</p>';
  bookText(wrap, true); applyFmt(wrap); layoutLeaders(wrap);
  const pc = $('presCount'); if (pc) pc.textContent = plural(pages.length, 'page');
  if (BK.drag?.on) fillThumbs(); else renderPresStrip();   // the strip follows Undo; never redrawn under a drag
  if (PRES.keep) { PRES.keep = false; PRES.lock = Date.now() + 600; wrap.querySelector(`.bpage[data-sec="${presSel()}"]`)?.closest('.pwrap')?.scrollIntoView({ block: 'start' }); }
 
  checkExtraFit(wrap);
  for (const im of wrap.querySelectorAll('.xfig img')) if (!im.complete) im.addEventListener('load', () => checkExtraFit(wrap), { once: true });
  if (BK.focusX) { const f = wrap.querySelector(`[data-bkset="${BK.focusX}"]`); BK.focusX = null; if (f) { f.focus(); const r = document.createRange(); r.selectNodeContents(f); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } }
  if (BK.focusNote) { const f = wrap.querySelector(`[data-note="${BK.focusNote}"] [data-nf]`); BK.focusNote = null; f?.focus(); }
}
/* ----- your own wording: click a heading or note on a page and type. Cover, notes and the heading come from the settings
   and change them; every other heading and line is kept by page and place, so the plant lists and tables still update ----- */
const pageSec = pg => pg.classList.contains('bcover') ? 'Cover' : isExtra(pg.dataset.sec) ? 'Page ' + pg.dataset.sec : pg.querySelector('.bh span:last-child')?.textContent || 'Page';
function bookText(root, live) {
  const edits = S.g?.booklet?.edits || {}, seen = {}, pseen = {};
  for (const pg of root.querySelectorAll('.bpage')) {
    const sec = pageSec(pg); pg.dataset.pk = sec + '|' + (pseen[sec] = (pseen[sec] ?? -1) + 1);
    for (const el of pg.querySelectorAll('h1, h3, .eb, .bsub, .intro, .bnotes, th.bth, .xh, .xp, .xcap')) {
      if (el.closest('table') && !el.classList.contains('bth')) continue;
      let t = el;
      if (el.children.length) {   // a heading with its page count after it: only the words before it are yours
        if (![...el.children].every(c => c.classList.contains('pg'))) continue;
        t = document.createElement('span'); while (el.firstChild && !el.firstChild.classList?.contains('pg')) t.appendChild(el.firstChild); el.prepend(t);
      }
      if (!el.dataset.bkset) {
        const kind = el.tagName === 'H1' || el.tagName === 'H3' ? el.tagName.toLowerCase() : el.classList[0], at = sec + '|' + kind;
        const key = t.dataset.ek = at + '|' + (seen[at] = (seen[at] ?? -1) + 1);
        t.dataset.orig = t.textContent.trim();
        if (edits[key] != null) { t.textContent = edits[key] + (t === el ? '' : ' '); t.classList.add('bkedited'); }
      } else if (t !== el) t.dataset.bkset = el.dataset.bkset;
      t.dataset.fk = el.dataset.bkset ? 'set:' + el.dataset.bkset : t.dataset.ek;
      if (live) { t.contentEditable = 'true'; t.spellcheck = true; t.classList.add('bktext'); t.title = el.dataset.bkset?.startsWith('x:') ? 'Click to type. Esc puts back what was there.' : 'Click to change the wording. Clear it to go back to the original.'; }
    }
  }
  bookNotes(root, live);
}
/* ----- your own text boxes on a page: plain text, boxed with a line pointing at something, or a heading with text under
   it. Kept by page (its section, and which page of it), in page units, so they stay put when the pages are drawn smaller ----- */
const NOTE_STYLES = [['plain', 'Plain', 'Plain text'], ['boxed', 'Boxed', 'In a box, with a line to point at something'], ['heading', 'Heading', 'A heading with text under it']];
const noteList = () => S.g?.booklet?.boxes || [];
function bookNotes(root, live) {
  const notes = noteList();
  for (const pg of root.querySelectorAll('.bpage')) {
    if (live) { const w = pg.parentElement; if (w?.classList.contains('pwrap') && !w.querySelector('[data-nadd]')) w.insertAdjacentHTML('beforeend', `<button type="button" class="btn sm nadd" data-nadd="${esc(pg.dataset.pk)}" title="Put a text box of your own on this page">+ Text box</button>`); }
    const mine = notes.filter(n => n.pk === pg.dataset.pk); if (!mine.length) continue;
    const ce = live ? ' contenteditable="true" spellcheck="true"' : '';
    pg.insertAdjacentHTML('beforeend', `<div class="bnl"><svg class="bnlead" width="${pg.offsetWidth || (pg.classList.contains('bport') ? pageS() : pageL())}" height="${pg.offsetHeight || (pg.classList.contains('bport') ? pageL() : pageS())}"></svg>`
      + mine.map(n => `<div class="bnote ${n.style}${live ? ' live' : ''}" data-note="${n.id}" style="left:${n.x * bkPS()}px;top:${n.y * bkPS()}px;width:${n.w * bkPS()}px">`
        + (live ? `<div class="bntools"><span class="bngrip" title="Drag to move">Move</span>${NOTE_STYLES.map(([v, l, t]) => `<button type="button" data-nstyle="${v}"${n.style === v ? ' class="on"' : ''} title="${t}">${l}</button>`).join('')}<button type="button" data-ndel title="Remove this text box">Remove</button></div>` : '')
        + (n.style === 'heading' ? `<div class="bnh" data-nf="head" data-fk="note:${n.id}:head"${ce}>${esc(n.head || '')}</div>` : '')
        + `<div class="bnt" data-nf="text" data-fk="note:${n.id}:text"${ce}>${esc(n.text || '')}</div>${live ? '<span class="bnsize" title="Drag to change the width"></span>' : ''}</div>`
        + (live && n.style === 'boxed' ? `<span class="bnanchor" data-nanchor="${n.id}" title="Drag to point at something"></span>` : '')).join('') + '</div>');
  }
}
/* the pointer lines, once the boxes have their heights: from the nearest point of the box to the dot */
function layoutLeaders(root) {
  for (const pg of root.querySelectorAll('.bpage')) {
    const svg = pg.querySelector('.bnlead'); if (!svg) continue;
    let out = '';
    for (const n of noteList().filter(n => n.pk === pg.dataset.pk && n.style === 'boxed' && n.ax != null)) {
      const el = pg.querySelector(`[data-note="${n.id}"]`); if (!el) continue;
      const q = bkPS(), nx = n.x * q, ny = n.y * q, ax = n.ax * q, ay = n.ay * q, h = el.offsetHeight, px = clamp(ax, nx, nx + n.w * q), py = clamp(ay, ny, ny + h);
      if (px !== ax || py !== ay) out += `<line x1="${px}" y1="${py}" x2="${ax}" y2="${ay}" stroke="#1F2B26" stroke-width="1"/><circle cx="${ax}" cy="${ay}" r="3" fill="#1F2B26"/>`;
      const a = pg.querySelector(`[data-nanchor="${n.id}"]`); if (a) { a.style.left = ax + 'px'; a.style.top = ay + 'px'; }
    }
    svg.innerHTML = out;
  }
}
function noteEdit(fn) {
  if (!S.g) return;
  const before = JSON.stringify(S.g); S.g.booklet = { ...(S.g.booklet || {}) }; const list = S.g.booklet.boxes = [...noteList()];
  fn(list); if (!list.length) delete S.g.booklet.boxes;
  if (before === JSON.stringify(S.g)) return false;
  pushHistory(before); saveGarden(); return true;
}
function addNote(pk) {
  const pg = $('presPages').querySelector(`.bpage[data-pk="${CSS.escape(pk)}"]`), W = (pg?.offsetWidth || pageL()) / bkPS(), H = (pg?.offsetHeight || pageS()) / bkPS();   // in 10 pt sheet units, as boxes are kept
  const id = 'n' + Date.now().toString(36);
  noteEdit(l => l.push({ id, pk, style: 'plain', x: Math.round(W / 2 - 140), y: Math.round(H / 2 - 40), w: 280, head: '', text: '' }));
  BK.focusNote = id; renderPages();
}
function saveNoteField(f, to) {
  const el = f.closest('[data-note]'), id = el?.dataset.note; if (!id) return;
  const v = f.innerText.replace(/\u00a0/g, ' ').replace(/\n{3,}/g, '\n\n').trim(), key = f.dataset.nf === 'head' ? 'head' : 'text';
  const leaving = !(to && el.contains(to)), empty = !v && !el.querySelector(`[data-nf="${key === 'head' ? 'text' : 'head'}"]`)?.innerText.trim();
  noteEdit(l => { const i = l.findIndex(n => n.id === id); if (i < 0) return; if (leaving && empty) l.splice(i, 1); else l[i] = { ...l[i], [key]: (key === 'head' ? v.replace(/\s*\n\s*/g, ' ') : v).slice(0, 2000) }; });
  if (leaving && empty) { el.remove(); layoutLeaders($('presPages')); } else layoutLeaders($('presPages'));
}
$('presPages').addEventListener('focusout', e => { if (e.target.dataset?.nf) saveNoteField(e.target, e.relatedTarget); });
$('presPages').addEventListener('input', e => { if (e.target.dataset?.nf) layoutLeaders(e.target.closest('.bpage').parentElement); });
$('presPages').addEventListener('click', e => {
  const add = e.target.closest('[data-nadd]'); if (add) { addNote(add.dataset.nadd); return; }
  const el = e.target.closest('[data-note]'); if (!el) return;
  const id = el.dataset.note, st = e.target.closest('[data-nstyle]');
  if (st) { const pg = el.closest('.bpage'); noteEdit(l => { const i = l.findIndex(n => n.id === id); if (i < 0) return; const n = l[i] = { ...l[i], style: st.dataset.nstyle };
      if (n.style === 'boxed' && n.ax == null) { n.ax = Math.max(12, n.x - 90); n.ay = Math.min((pg?.offsetHeight || pageS()) / bkPS() - 12, n.y + el.offsetHeight / bkPS() + 60); } }); BK.focusNote = id; renderPages(); return; }
  if (e.target.closest('[data-ndel]')) { noteEdit(l => { const i = l.findIndex(n => n.id === id); if (i >= 0) l.splice(i, 1); }); renderPages(); }
});
/* ----- the look of any text on a page: size, bold, italic, alignment and colour, from a small bar above the text being
   edited. Kept by the same place as the wording, for the whole heading or paragraph ----- */
const FMT_COLS = [['#1F2B26', 'Ink'], ['#5F6964', 'Grey'], ['#2F5A3C', 'Green'], ['#9A4B2C', 'Rust']];
const fmtBlock = t => t.tagName === 'SPAN' ? t.parentElement : t;
function applyFmt(root) {
  const F = S.g?.booklet?.fmt || {};
  for (const t of root.querySelectorAll('[data-fk]')) {
    const b = fmtBlock(t), f = F[t.dataset.fk] || {};
    if (b.dataset.fs0 == null) { b.style.fontSize = ''; b.dataset.fs0 = parseFloat(getComputedStyle(b).fontSize) || 14; }
    b.style.fontSize = f.s ? (+b.dataset.fs0 * f.s).toFixed(1) + 'px' : '';
    b.style.fontWeight = f.b == null ? '' : f.b ? '700' : '400';
    b.style.fontStyle = f.i ? 'italic' : ''; b.style.textAlign = f.a || ''; b.style.color = f.c || '';
  }
}
const FMT = document.createElement('div'); FMT.className = 'fmtbar'; FMT.hidden = true; FMT.setAttribute('role', 'toolbar'); FMT.setAttribute('aria-label', 'Text style'); document.body.appendChild(FMT);
function paintFmt() {
  const t = FMT.target; if (!t?.isConnected || getPage() !== 'presentation') { FMT.hidden = true; return; }
  const f = S.g?.booklet?.fmt?.[t.dataset.fk] || {}, cs = getComputedStyle(fmtBlock(t)), bold = parseInt(cs.fontWeight, 10) >= 600;
  FMT.innerHTML = `<button type="button" data-fm="s-" title="Smaller">A&minus;</button><button type="button" data-fm="s+" title="Larger">A+</button>`
    + `<button type="button" data-fm="b" title="Bold"${bold ? ' class="on"' : ''}><b>B</b></button><button type="button" data-fm="i" title="Italic"${f.i ? ' class="on"' : ''}><i>I</i></button><span class="sep"></span>`
    + [['left', 'Left'], ['center', 'Centre'], ['right', 'Right']].map(([a, l]) => `<button type="button" data-fm="a:${a}" title="Line up on the ${l.toLowerCase()}"${f.a === a ? ' class="on"' : ''}>${l}</button>`).join('') + '<span class="sep"></span>'
    + FMT_COLS.map(([c, l]) => `<button type="button" class="sw${f.c === c ? ' on' : ''}" data-fm="c:${c}" title="${l}" aria-label="${l}" style="background:${c}"></button>`).join('')
    + (Object.keys(f).length ? '<span class="sep"></span><button type="button" data-fm="reset" title="Back to the booklet’s own style">Reset</button>' : '');
  FMT.hidden = false;
  const r = t.getBoundingClientRect(), w = FMT.offsetWidth;
  FMT.style.left = Math.max(6, Math.min(r.left, innerWidth - w - 6)) + 'px';
  FMT.style.top = (r.top - FMT.offsetHeight - 10 < 6 ? r.bottom + 10 : r.top - FMT.offsetHeight - 10) + 'px';
}
function fmtApply(op) {
  const t = FMT.target; if (!t?.isConnected || !S.g) return;
  const k = t.dataset.fk, before = JSON.stringify(S.g); S.g.booklet = { ...(S.g.booklet || {}) };
  const F = S.g.booklet.fmt = { ...(S.g.booklet.fmt || {}) }, f = { ...(F[k] || {}) }, cs = getComputedStyle(fmtBlock(t));
  if (op === 's+' || op === 's-') { f.s = +clamp((f.s || 1) * (op === 's+' ? 1.12 : 1 / 1.12), 0.5, 3).toFixed(3); if (Math.abs(f.s - 1) < 0.02) delete f.s; }
  if (op === 'b') f.b = !(parseInt(cs.fontWeight, 10) >= 600);
  if (op === 'i') { if (f.i) delete f.i; else f.i = true; }
  if (op.startsWith('a:')) { const a = op.slice(2); if (f.a === a) delete f.a; else f.a = a; }
  if (op.startsWith('c:')) { const c = op.slice(2); if (f.c === c) delete f.c; else f.c = c; }
  if (op === 'reset') for (const x in f) delete f[x];
  if (Object.keys(f).length) F[k] = f; else delete F[k];
  if (!Object.keys(F).length) delete S.g.booklet.fmt;
  if (before === JSON.stringify(S.g)) return;
  pushHistory(before); saveGarden(); applyFmt($('presPages')); layoutLeaders($('presPages')); paintFmt();
}
FMT.addEventListener('pointerdown', e => { e.preventDefault(); const b = e.target.closest('[data-fm]'); if (b) fmtApply(b.dataset.fm); });   // the text keeps the cursor
$('presPages').addEventListener('focusin', e => { if (e.target.dataset?.fk) { FMT.target = e.target; paintFmt(); } });
$('presPages').addEventListener('focusout', e => { if (e.target === FMT.target && !FMT.contains(e.relatedTarget)) { FMT.target = null; FMT.hidden = true; } });
$('presPages').addEventListener('scroll', () => { if (!FMT.hidden) paintFmt(); }, true);
addEventListener('scroll', () => { if (!FMT.hidden) paintFmt(); }, true);
let ndrag = null;
$('presPages').addEventListener('pointerdown', e => {
  const h = e.target.closest('.bngrip, .bnsize, .bnanchor'); if (!h || !S.g) return;
  e.preventDefault();
  const pg = h.closest('.bpage'), id = h.dataset.nanchor || h.closest('[data-note]').dataset.note, n = noteList().find(x => x.id === id); if (!n) return;
  const before = JSON.stringify(S.g); S.g.booklet = { ...S.g.booklet, boxes: noteList().map(x => x === n ? { ...x } : x) };
  ndrag = { kind: h.classList.contains('bngrip') ? 'move' : h.classList.contains('bnsize') ? 'size' : 'anchor', n: S.g.booklet.boxes.find(x => x.id === id), n0: { ...n }, sx: e.clientX, sy: e.clientY,
    k: pg.getBoundingClientRect().width / pg.offsetWidth * bkPS(), W: pg.offsetWidth / bkPS(), H: pg.offsetHeight / bkPS(), el: pg.querySelector(`[data-note="${id}"]`), pg, before };
  h.setPointerCapture?.(e.pointerId);
});
$('presPages').addEventListener('pointermove', e => {
  if (!ndrag) return;
  const d = ndrag, n = d.n, dx = (e.clientX - d.sx) / d.k, dy = (e.clientY - d.sy) / d.k;
  if (d.kind === 'move') { n.x = Math.round(clamp(d.n0.x + dx, 0, d.W - 40)); n.y = Math.round(clamp(d.n0.y + dy, 0, d.H - 20)); if (n.ax != null) { n.ax = d.n0.ax; n.ay = d.n0.ay; } }
  if (d.kind === 'size') n.w = Math.round(clamp(d.n0.w + dx, 80, d.W - n.x));
  if (d.kind === 'anchor') { n.ax = Math.round(clamp(d.n0.ax + dx, 0, d.W)); n.ay = Math.round(clamp(d.n0.ay + dy, 0, d.H)); }
  Object.assign(d.el.style, { left: n.x * bkPS() + 'px', top: n.y * bkPS() + 'px', width: n.w * bkPS() + 'px' });
  layoutLeaders(d.pg.parentElement);
});
const endNoteDrag = () => {
  if (!ndrag) return; const d = ndrag; ndrag = null;
  if (JSON.stringify(d.n) !== JSON.stringify(d.n0)) { pushHistory(d.before); saveGarden(); }
};
$('presPages').addEventListener('pointerup', endNoteDrag);
$('presPages').addEventListener('pointercancel', endNoteDrag);
function saveBookText(t) {
  if (!S.g || !t?.isConnected) return;
  if (t.dataset.bkset?.startsWith('x:')) { saveExtraField(t); return; }
  const one = /^(H1|H3|SPAN)$/.test(t.tagName) || t.classList.contains('eb');
  let v = t.innerText.replace(/\u00a0/g, ' ').replace(/\n{3,}/g, '\n\n').trim(); if (one) v = v.replace(/\s*\n\s*/g, ' ');
  const before = JSON.stringify(S.g), b = S.g.booklet = { ...(S.g.booklet || {}) };
  if (t.dataset.bkset) { if ((b[t.dataset.bkset] || '') === v) return; b[t.dataset.bkset] = v; }
  else {
    const k = t.dataset.ek, e = { ...(b.edits || {}) };
    if (!v || v === t.dataset.orig) delete e[k]; else e[k] = v.slice(0, 2000);
    if (Object.keys(e).length) b.edits = e; else delete b.edits;
    t.textContent = e[k] ?? t.dataset.orig; if (t.tagName === 'SPAN') t.textContent += ' ';
    t.classList.toggle('bkedited', e[k] != null);
  }
  if (before === JSON.stringify(S.g)) return;
  pushHistory(before); saveGarden(); renderPresSettings();
  if (t.dataset.bkset) renderPages();   // the heading runs along the top of every page
}
$('presPages').addEventListener('focusout', e => { if (e.target.classList?.contains('bktext')) saveBookText(e.target); });
$('presPages').addEventListener('keydown', e => {
  const f = e.target.dataset?.nf ? e.target : null;
  if (f) { e.stopPropagation(); if (e.key === 'Escape' || (e.key === 'Enter' && f.dataset.nf === 'head')) { e.preventDefault(); f.blur(); } return; }
  const t = e.target.closest?.('.bktext'); if (!t) return;
  e.stopPropagation();   // typing here is not a shortcut
  if (t.dataset.multi) { if (e.key === 'Escape') { e.preventDefault(); t.blur(); } return; }   // a paragraph of your own: Enter starts a new line, Esc finishes
  if (t.dataset.bkset?.startsWith('x:') && e.key === 'Escape') { e.preventDefault(); t.textContent = extraValue(t.dataset.bkset); t.blur(); return; }   // a heading: Esc keeps what was there
  if (e.key === 'Escape') { e.preventDefault(); t.textContent = t.dataset.bkset ? (bk()[t.dataset.bkset] || '') : (S.g.booklet?.edits?.[t.dataset.ek] ?? t.dataset.orig) + (t.tagName === 'SPAN' ? ' ' : ''); t.blur(); }
  if (e.key === 'Enter' && (!e.shiftKey || /^(H1|H3|SPAN)$/.test(t.tagName) || t.classList.contains('eb'))) { e.preventDefault(); t.blur(); }
});
$('presPages').addEventListener('paste', e => {
  if (!e.target.closest?.('.bktext, [data-nf]')) return;
  e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData?.getData('text/plain') || '').replace(/\r/g, ''));
});
window.addEventListener('resize', () => { clearTimeout(BK.timer); BK.timer = setTimeout(() => renderPages(), 200); });
/* ----- pages of your own ----- */
const XW = [['full', 'Full width'], ['half', 'Half width'], ['third', 'A third']];
function extraPanel(k, b) {
  const x = extraList(b).find(e => e.id === k); if (!x) return '';
  const row = (bl, i, n) => `<div class="xrow" data-xb="${bl.id}"><div class="xrow1"><span class="xk">${bl.t === 'img' ? 'Picture' : bl.t === 'h' ? 'Sub-heading' : 'Text'}</span>
      <span class="xpv">${esc(((bl.t === 'img' ? bl.cap : bl.text) || '').split('\n')[0].slice(0, 36)) || '<i>empty</i>'}</span>
      <span class="xbt"><button type="button" class="btn sm quiet" data-xmv="-1" aria-label="Move up"${i ? '' : ' disabled'}>↑</button><button type="button" class="btn sm quiet" data-xmv="1" aria-label="Move down"${i < n - 1 ? '' : ' disabled'}>↓</button><button type="button" class="btn sm quiet" data-xdel aria-label="Take this out of the page">×</button></span></div>
      ${bl.t === 'img' ? `<div class="xrow2"><select data-xw aria-label="Picture width">${XW.map(([v, l]) => `<option value="${v}"${(bl.w || 'full') === v ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <input type="text" data-xcap value="${esc(bl.cap || '')}" placeholder="Caption" aria-label="Caption"><label class="btn sm" style="cursor:pointer">Replace<input type="file" accept="image/*" hidden data-ximg="replace"></label></div>` : ''}</div>`;
  const bl = x.blocks || [];
  return `<p class="note">Click any text on the page to change it; Enter starts a new line. The page takes the booklet’s look, paper and text size.</p>
      ${presField('Heading', `<input type="text" data-xf="title" value="${esc(x.title)}" placeholder="Page heading" maxlength="120">`)}
      ${presField('Line under it', `<input type="text" data-xf="sub" value="${esc(x.sub)}" placeholder="Optional" maxlength="200">`)}
      <div class="pgrp">On this page</div>
      <div class="xrows">${bl.length ? bl.map((q, i) => row(q, i, bl.length)).join('') : '<p class="note">Nothing yet. Add some text or a picture.</p>'}</div>
      <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm" type="button" data-xaddb="p">Add text</button><button class="btn sm" type="button" data-xaddb="h">Add sub-heading</button><label class="btn sm" style="cursor:pointer">Add picture<input type="file" accept="image/*" hidden data-ximg="add"></label></div>
      <p class="note xover" id="xover" role="status" hidden>This page is too full, so the end is cut off. Make some of it smaller, move it to another page, or lower the booklet’s text size.</p>
      <button type="button" class="btn sm" data-xdelpage style="align-self:flex-start">Delete this page</button>`;
}
/* a change to the pages of your own, undoable: fn is given a copy of the booklet to change */
function extraEdit(fn, quiet) {
  if (!S.g) return false;
  const before = JSON.stringify(S.g), b = bk(); b.extra = extraList(b).map(x => ({ ...x, blocks: (x.blocks || []).map(q => ({ ...q })) }));
  fn(b); S.g.booklet = b;
  if (before === JSON.stringify(S.g)) return false;
  if (!quiet) pushHistory(before);
  saveGarden(); return true;
}
const withPage = (b, id, fn) => { const x = b.extra.find(e => e.id === id); if (x) fn(x); };
function addExtraPage() {
  const id = newId('x'), after = presSel();
  extraEdit(b => {
    b.extra.push({ id, title: 'New page', sub: '', blocks: [{ id: newId('b'), t: 'p', text: '' }] });
    b.pages = { ...b.pages, [id]: true };
    const o = pageOrder(b).filter(k => k !== id), i = o.indexOf(after); o.splice(i < 0 ? o.length : i + 1, 0, id); b.order = o;
  });
  PRES.sel = id; PRES.view = null; PRES.keep = true; BK.focusX = `x:${id}:${S.g.booklet.extra.find(e => e.id === id).blocks[0].id}`;
  renderPresSettings(); renderPages();
}
function checkExtraFit(root) {
  let over = false;
  for (const pg of root.querySelectorAll('.bpage.bextra')) {
    const bd = pg.querySelector('.xbody'), full = !!bd && bd.scrollHeight > bd.clientHeight + 1;
    pg.classList.toggle('xover', full); if (full && pg.dataset.sec === presSel()) over = true;
  }
  const n = $('xover'); if (n) n.hidden = !over;
}
/* a picture for a page: a PNG or similar stays as it is (it may be see-through), anything else becomes a JPEG; never wider than 2000 px */
async function pagePicture(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('That picture could not be read.')); img.src = url; });
    const w0 = img.naturalWidth || 800, h0 = img.naturalHeight || 600, k = Math.min(1, 2000 / Math.max(w0, h0)), png = /png|svg|gif|webp/i.test(file.type);
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k));
    const cx = c.getContext('2d'); if (!png) { cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); } cx.drawImage(img, 0, 0, c.width, c.height);
    const type = png ? 'image/png' : 'image/jpeg', blob = await new Promise(res => c.toBlob(res, type, 0.88));
    if (!blob) throw new Error('That picture could not be read.');
    if (S.assets) return (await S.assets.upload(blob, { type })).id;
    const id = newId('L'); BK.localImgs[id] = URL.createObjectURL(blob); return id;
  } finally { URL.revokeObjectURL(url); }
}
/* what is kept for one of these fields, as typed: to put back on Escape */
function extraValue(key) {
  const [, pid, a, c] = key.split(':'), x = extraList().find(e => e.id === pid); if (!x) return '';
  if (a === 'title' || a === 'sub') return x[a] || '';
  const bl = (x.blocks || []).find(q => q.id === a); return (c === 'cap' ? bl?.cap : bl?.text) || '';
}
function saveExtraField(t) {
  const [, pid, a, c] = t.dataset.bkset.split(':'), one = !t.dataset.multi;
  let v = t.innerText.replace(/\u00a0/g, ' ').replace(/\n{3,}/g, '\n\n').trim(); if (one) v = v.replace(/\s*\n\s*/g, ' ');
  v = v.replace(/^-[ \t]+/gm, '• ').slice(0, 4000);
  const ch = extraEdit(b => withPage(b, pid, x => {
    if (a === 'title' || a === 'sub') x[a] = v.slice(0, a === 'title' ? 120 : 200);
    else { const bl = x.blocks.find(q => q.id === a); if (bl) { if (c === 'cap') bl.cap = v.slice(0, 300); else bl.text = v; } }
  }));
  t.textContent = v; t.classList.remove('bkedited');
  if (!ch) return;
  const pg = t.closest('.bpage'); if (a === 'title' && pg) { const h = pg.querySelector('.bh span:last-child'); if (h) h.textContent = v || 'Extra page'; }
  renderPresStrip(); checkExtraFit($('presPages'));
  const p = $('presSet'); if (p.contains(document.activeElement) === false) renderPresSettings();
}
$('presSet').addEventListener('input', e => {
  const t = e.target; if (t.dataset.xf === undefined) return;
  BK.xb ??= JSON.stringify(S.g);
  const ch = extraEdit(b => withPage(b, presSel(), x => { x[t.dataset.xf] = t.value; }), true); if (!ch) return;   // typing in a setting is one Undo step, taken on leaving the box
  const pg = $('presPages').querySelector(`.bpage[data-sec="${presSel()}"]`), el = pg?.querySelector(`[data-bkset="x:${presSel()}:${t.dataset.xf}"]`);
  if (el) { el.textContent = t.value; if (t.dataset.xf === 'title') { const h = pg.querySelector('.bh span:last-child'); if (h) h.textContent = t.value.trim() || 'Extra page'; } }
  else { clearTimeout(BK.timer); BK.timer = setTimeout(() => renderPages(), 250); }
  const lab = $('presStrip').querySelector(`[data-pgsec="${presSel()}"] .pthlab span`); if (lab && t.dataset.xf === 'title') lab.textContent = t.value.trim() || 'Extra page';
  checkExtraFit($('presPages')); fillThumbs();
});
$('presSet').addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset.xf !== undefined) { if (BK.xb && BK.xb !== JSON.stringify(S.g)) pushHistory(BK.xb); BK.xb = null; renderPresSettings(); return; }
  const row = t.closest('[data-xb]'), id = row?.dataset.xb, pid = presSel();
  if (t.dataset.xw !== undefined || t.dataset.xcap !== undefined) {
    extraEdit(b => withPage(b, pid, x => { const bl = x.blocks.find(q => q.id === id); if (!bl) return; if (t.dataset.xw !== undefined) bl.w = t.value; else bl.cap = t.value.slice(0, 300); }));
    renderPresSettings(); renderPages(); return;
  }
  if (t.dataset.ximg && t.files?.[0]) {
    const f = t.files[0], mode = t.dataset.ximg; t.value = ''; const msg = $('presMsg'); msg.textContent = 'Adding the picture…';
    try {
      const img = await pagePicture(f), nb = newId('b');
      extraEdit(b => withPage(b, pid, x => { if (mode === 'replace') { const bl = x.blocks.find(q => q.id === id); if (bl) bl.img = img; } else x.blocks.push({ id: nb, t: 'img', img, cap: '', w: 'full' }); }));
      msg.textContent = 'Picture added.'; renderPresSettings(); renderPages();
    } catch (err) { msg.textContent = 'Couldn’t add the picture: ' + (err?.message || 'try again'); }
  }
});
$('presView').addEventListener('click', e => {
  if (!S.g) return;
  const t = e.target, pid = presSel();
  if (t.closest('[data-xadd]')) { addExtraPage(); return; }
  const add = t.closest('[data-xaddb]');
  if (add) { const nb = newId('b'); extraEdit(b => withPage(b, pid, x => x.blocks.push({ id: nb, t: add.dataset.xaddb, text: '' }))); BK.focusX = `x:${pid}:${nb}`; renderPresSettings(); renderPages(); return; }
  const row = t.closest('[data-xb]'), id = row?.dataset.xb;
  if (t.closest('[data-xdel]') && id) { extraEdit(b => withPage(b, pid, x => { x.blocks = x.blocks.filter(q => q.id !== id); })); renderPresSettings(); renderPages(); return; }
  const mv = t.closest('[data-xmv]');
  if (mv && id) { extraEdit(b => withPage(b, pid, x => { const i = x.blocks.findIndex(q => q.id === id), j = i + +mv.dataset.xmv; if (i >= 0 && j >= 0 && j < x.blocks.length) [x.blocks[i], x.blocks[j]] = [x.blocks[j], x.blocks[i]]; })); renderPresSettings(); renderPages(); return; }
  if (t.closest('[data-xdelpage]')) {
    const o = pageOrder(), i = o.indexOf(pid);
    extraEdit(b => { b.extra = b.extra.filter(x => x.id !== pid); b.pages = { ...b.pages }; delete b.pages[pid]; b.order = pageOrder(b).filter(k => k !== pid); });
    PRES.sel = o[Math.max(0, i - 1)]; $('presMsg').textContent = 'Page deleted. Undo (Ctrl+Z) puts it back.'; renderPresSettings(); renderPages();
  }
});
/* ---------- PDFs: the plan as true vector lines, a scaled plan sheet, and the booklet ---------- */
const pdfText = s => String(s ?? '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/×/g, 'x').replace(/€/g, 'EUR ').replace(/[^\x00-\xFF]/g, '');
async function loadPdfLibs() {
  const base = 'https://cdnjs.cloudflare.com/ajax/libs/';
  if (!window.jspdf) await loadScript(base + 'jspdf/2.5.1/jspdf.umd.min.js');
  if (!window.jspdf.jsPDF.API.svg) { try { await loadScript('https://cdn.jsdelivr.net/npm/svg2pdf.js@2.2.4/dist/svg2pdf.umd.min.js'); } catch {} }
  return !!window.jspdf.jsPDF.API.svg;
}
/* the plan face, embedded in a PDF (once per document): 400, 500 and 600, with 600 also standing in for bold */
function pdfPlex(pdf) {
  if (!PLEX_DATA) return false;
  if (pdf.__plex) return true;
  try {
    for (const [w, b] of Object.entries(PLEX_DATA)) { pdf.addFileToVFS(`plex-${w}.ttf`, b); pdf.addFont(`plex-${w}.ttf`, 'plexcond', 'normal', +w); }
    pdf.addFont('plex-600.ttf', 'plexcond', 'bold'); pdf.addFont('plex-400.ttf', 'plexcond', 'normal'); pdf.addFont('plex-500.ttf', 'plexcondmed', 'normal');
    return (pdf.__plex = true);
  } catch { return false; }
}
/* on screen, line weights are in pixels whatever the zoom; in a PDF they have to be real widths, so convert them. lw is the plan length that one screen pixel of line should print as */
function vectorise(markup, lw) {
  return markup.replace(/<title>[^<]*<\/title>/g, '').replace(/<circle[^>]*fill="transparent"[^>]*>(<\/circle>)?/g, '')
    .replace(/<[a-z]+\b[^>]*vector-effect="non-scaling-stroke"[^>]*>/g, tag => {
      let t = tag.replace(/\s*vector-effect="non-scaling-stroke"/, '');
      t = /stroke-width="/.test(t) ? t.replace(/stroke-width="([\d.]+)"/, (m, n) => `stroke-width="${+(n * lw).toFixed(5)}"`) : t.replace(/^<([a-z]+)/, `<$1 stroke-width="${+lw.toFixed(5)}"`);
      return t.replace(/stroke-dasharray="([^"]+)"/, (m, v) => `stroke-dasharray="${v.trim().split(/[ ,]+/).map(n => +(n * lw).toFixed(5)).join(' ')}"`);
    });
}
async function underlayPicture(u, bg) {
  const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = ulUrl(u); });
  const long = Math.max(u.natW, u.natH), k = u.kind === 'svg' ? 3000 / long : Math.min(1, 3000 / long);
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(u.natW * k)); c.height = Math.max(1, Math.round(u.natH * k));
  const ctx = c.getContext('2d'); ctx.fillStyle = bg; ctx.fillRect(0, 0, c.width, c.height); ctx.globalAlpha = clamp(num(u.opacity, 0.6), 0.1, 1); ctx.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.88);
}
/* a booklet plan is cut to what is drawn: the plot and every piece of lettering (rulers, labels, the scale bar), not the
   margin kept for the longest name either side, so a tall plan fills a tall page and no number is cut off at the edge */
function printBox(markup, vb, font) {
  const W = num(S.g.width), D = num(S.g.depth), m = Math.max(W, D) * 0.01, V = (Array.isArray(vb) ? vb : String(vb).split(' ')).map(Number);
  let x0 = -m, y0 = -m, x1 = W + m, y1 = D + m, seen = 0;
  /* the live plan is hidden on the presentation page, so the lettering is measured in an unseen copy of the drawing */
  const host = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  host.setAttribute('viewBox', V.join(' ')); host.setAttribute('font-family', font || 'sans-serif');
  host.style.cssText = 'position:fixed;left:0;top:0;width:1200px;height:1200px;visibility:hidden;pointer-events:none';
  host.innerHTML = markup; document.body.appendChild(host);
  try {
    const inv = host.getScreenCTM()?.inverse(); if (!inv) return V;
    for (const t of host.querySelectorAll('text')) { if (!t.textContent.trim()) continue; const r = t.getBoundingClientRect(); if (!r.width) continue;
      const a = new DOMPoint(r.left, r.top).matrixTransform(inv), c = new DOMPoint(r.right, r.bottom).matrixTransform(inv); seen++;
      x0 = Math.min(x0, a.x - m); y0 = Math.min(y0, a.y - m); x1 = Math.max(x1, c.x + m); y1 = Math.max(y1, c.y + m); }
  } finally { host.remove(); }
  return seen || !host.querySelector('text') ? [x0, y0, x1 - x0, y1 - y0].map(v => +v.toFixed(4)) : V;
}
/* draws the plan for print and hands back its markup. A booklet plan (S.print.cells set) sizes its own lettering from an
   estimate, so the smallest lettering is measured as it will print and corrected, at most twice. The PDF's vector plan and the
   preview picture are both drawn here, so they always match. */
function printRender(font) {
  renderMap(); let markup = svg.innerHTML, vb = svg.getAttribute('viewBox');
  if (S.print?.cells) for (let i = 0; i < 2; i++) {
    const box = printBox(markup, vb, font), mf = Math.min(...[...markup.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]));
    const px = mf * Math.max(...S.print.cells.map(([cw, ch]) => Math.min(cw / box[2], ch / box[3])));
    const want = 11.2 * Math.min(S.print.ls || 1, S.print.fz || 1);   // the smallest lettering at 8 pt, or the size picked for it
    if (!(px > 0) || Math.abs(px - want) < 0.4) break;
    S.print.fix = clamp((S.print.fix || 1) * want / px, 0.5, 2); renderMap(); markup = svg.innerHTML; vb = svg.getAttribute('viewBox');   // a correction, never a runaway
  }
  return { markup, vb };
}
async function planVectorMarkup(o) {
  if (aerialOn()) await aerialReady(S.g.aerial).p;
  const font = await printFont();
  const save = { zoom: S.zoom, cx: S.cx, cy: S.cy, sel: S.sel, multi: S.multi, mode: S.prefs.labelMode, qty: S.prefs.labelQty, size: S.prefs.labelSize, cv: S.prefs.labelCultivar, show: S.prefs.showLabels, drag: S.drag, cal: S.cal };
  S.zoom = 1; S.cx = null; S.cy = null; S.sel = null; S.multi = []; S.drag = null; S.cal = null; S.print = { counts: bk().planCounts && (o.numbered || bk().planLabels === 'numbers'), vector: true, fs: o.fs, pad: o.pad, sheet: o.sheet, noEdge: o.noEdge, font, phase: o.phase || 0, cells: o.mode && !planDrawn(o.mode) ? planCells(o.mode) : undefined, tk: bkPt() / 10, drawn: planDrawn(o.mode) };
  if (o.numbered) { S.prefs.labelMode = 'number'; S.prefs.labelQty = false; S.prefs.labelSize = Math.max(num(save.size, 1), 1.5); }
  if (o.mode === 'clean') S.prefs.showLabels = false;   // the presentation's two plans, as planImage draws them
  if (o.mode === 'named' && !planDrawn(o.mode)) { S.prefs.showLabels = true; if (bk().planLabels === 'numbers') { S.prefs.labelMode = 'number'; S.prefs.labelQty = false; S.prefs.labelSize = Math.max(num(save.size, 1), 1.6); }   /* as planImage draws it */ else { S.prefs.labelMode = 'common'; S.prefs.labelCultivar = true; } }
  let markup, vb;
  try { ({ markup, vb } = printRender(font)); vb = vb.split(' ').map(Number); if (!o.sheet) vb = printBox(markup, vb, font); }
  finally { S.print = null; Object.assign(S, { zoom: save.zoom, cx: save.cx, cy: save.cy, sel: save.sel, multi: save.multi, drag: save.drag, cal: save.cal }); S.prefs.labelMode = save.mode; S.prefs.labelQty = save.qty; S.prefs.labelSize = save.size; S.prefs.labelCultivar = save.cv; S.prefs.showLabels = save.show; renderMap(); }
  const cs = getComputedStyle(document.querySelector('.sheetref')), bg = cs.getPropertyValue('--ground').trim() || '#F1EBDF';
  markup = pdfText(vectorise(markup.replace(/var\((--[\w-]+)\)/g, (m, n) => cs.getPropertyValue(n).trim() || '#999'), o.lw));
  for (const h of [...new Set([...markup.matchAll(/<image class="aert" href="([^"]+)"/g)].map(m => m[1]))]) {
    try { const blob = await (await fetch(h.replace(/&amp;/g, '&'))).blob(); const data = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(blob); }); markup = markup.split(`href="${h}"`).join(`href="${data}"`); } catch {}
  }
  const tag = markup.match(/<image class="ul"[^>]*>(<\/image>)?/);
  if (tag) { let data = null; try { data = await underlayPicture(S.g.underlay, bg); } catch {} markup = markup.replace(tag[0], data ? tag[0].replace(/href="[^"]*"/, `href="${data}"`).replace(/\sopacity="[^"]*"/, '') : ''); }
  return { markup, vb, font };
}
async function drawPlanVector(pdf, v, x, y, w, h) {
  /* plain upright unless a label says otherwise: svg2pdf would otherwise keep the style of whatever the page drew last */
  const fam = v.font && v.font !== GEORGIA && pdfPlex(pdf) ? 'plexcond' : 'times';
  const doc = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${v.vb.join(' ')}" font-family="${fam}" font-style="normal" font-weight="normal">${v.markup}</svg>`, 'image/svg+xml');
  if (doc.querySelector('parsererror')) throw new Error('the plan could not be drawn');
  pdf.setFont(fam, 'normal');
  await pdf.svg(doc.documentElement, { x, y, width: w, height: h });
}
/* ----- scaled plan sheet ----- */
/* the scale named on the cover: a standard scale on a paper size of your choosing (A1 unless you pick another), as the plan
   would print on its own sheet; or the booklet's A4 page, which is never a round scale, so given to two figures */
const COVER_SCALES = ['A1', 'A2', 'A3', 'A4page', 'none'];
const coverScaleOf = b => COVER_SCALES.includes(b.coverScale) ? b.coverScale : 'A1';
const paperScale = paper => S.g ? sheetLayout({ ...sheetOpts(), paper, scale: 0 }).fit?.scale || 0 : 0;
const roughScale = v => { const k = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1); return Math.round(v / k) * k; };
function coverScaleText(b, a4) {
  const c = coverScaleOf(b); if (c === 'none') return '';
  if (c !== 'A4page') { const s = paperScale(c); if (s) return `1:${s} on ${c}`; }
  return a4 ? `About 1:${roughScale(a4)} on this ${bkPaper()} page` : '';
}
function sheetOpts() { const s = S.g?.sheet || {}; return { paper: PAPER[s.paper] ? s.paper : 'A3', scale: SCALES.includes(+s.scale) ? +s.scale : 0, numbered: !!s.numbered, phase: +s.phase >= 1 && +s.phase <= phaseCount() ? Math.round(+s.phase) : 0, orient: ['landscape', 'portrait'].includes(s.orient) ? s.orient : 'auto' }; }
function sheetLayout(o = sheetOpts()) {
  const g = S.g, [long, short] = PAPER[o.paper], tb = clamp(long * 0.2, 60, 100), m = 10, gap = 4;
  const tryFit = (pw, ph, scale, ne) => { const band = ph > pw, tbH = band ? clamp(ph * 0.17, 52, 110) : 0, fs = 3.4 * scale / 1000, pad = fs * 5.5, needW = (g.width + 2 * pad + 2 * (ne ? 0 : edgeEx(fs, pad, o.numbered))) * 1000 / scale, needH = (g.depth + 2 * pad) * 1000 / scale, availW = pw - 2 * m - (band ? 0 : tb + gap), availH = ph - 2 * m - (band ? tbH + gap : 0); return { ok: needW <= availW && needH <= availH, pw, ph, scale, fs, pad, availW, availH, band, tbH, noEdge: !!ne }; };
  const sides = o.orient === 'landscape' ? [[long, short]] : o.orient === 'portrait' ? [[short, long]] : [[long, short], [short, long]];
  const pick = scale => sides.map(([pw, ph]) => tryFit(pw, ph, scale)).find(f => f.ok) || sides.map(([pw, ph]) => tryFit(pw, ph, scale, true)).find(f => f.ok) || null;   // at the scale asked for, labels go on the plan before the scale changes
  const wanted = o.scale ? pick(o.scale) : null, best = SCALES.map(pick).find(Boolean) || null;
  return { o, fit: wanted || best, fell: !!o.scale && !wanted, tb, m, gap };
}
function sheetNote() {
  if (!S.g) return '';
  const l = sheetLayout(), f = l.fit; if (!f) return `This garden is too large to draw on ${l.o.paper}${l.o.orient === 'auto' ? '' : ' ' + l.o.orient}. Pick a larger sheet${l.o.orient === 'auto' ? '' : ' or the other orientation'}.`;
  const how = `${l.o.paper} ${f.pw > f.ph ? 'landscape' : 'portrait'}`;
  return l.fell ? `Too large for ${l.o.orient === 'auto' ? l.o.paper : how} at 1:${l.o.scale}, so it will print at 1:${f.scale} on ${how}. Pick a larger sheet to keep 1:${l.o.scale}.` : `Prints at 1:${f.scale} on ${how}. Print at 100% (actual size) for the scale to be true.${f.noEdge && edgeLabels() ? ' There isn’t room around the plan for the label columns at this scale, so the labels sit on the plan.' : ''}`;
}
function sheetInput(t) {
  if (!S.g) return; const k = t.dataset.sheet;
  S.g.sheet = { ...sheetOpts(), [k]: k === 'numbered' ? t.checked : k === 'scale' || k === 'phase' ? +t.value : t.value }; saveGarden();
  const n = $('sheetNote'); if (n) n.textContent = sheetNote();
}
async function imageData(url) {
  const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0);
  return { data: c.toDataURL('image/png'), w: c.width, h: c.height };
}
async function exportSheet() {
  if (BK.busy || !S.g) return;
  const msg = $('presMsg'), btn = $('sheetPdf'), g = S.g, b = bk();
  BK.busy = true; btn.disabled = true; msg.textContent = 'Drawing the plan sheet…';
  try {
    if (!(await loadPdfLibs(false))) throw new Error('the drawing library could not be loaded. Check your connection and try again.');
    const lay = sheetLayout(), f = lay.fit; if (!f) throw new Error(`this garden is too large to draw on ${lay.o.paper}.`);
    const pdf = new window.jspdf.jsPDF({ orientation: f.pw > f.ph ? 'landscape' : 'portrait', unit: 'mm', format: lay.o.paper.toLowerCase(), compress: true });
    const mmPerM = 1000 / f.scale, m = lay.m;
    const v = await planVectorMarkup({ numbered: lay.o.numbered, phase: lay.o.phase, fs: f.fs, pad: f.pad, sheet: true, lw: 0.18 / mmPerM, noEdge: f.noEdge });
    const F = pdfPlex(pdf) ? 'plexcond' : 'helvetica';   // the house face, if its files loaded
    const w = v.vb[2] * mmPerM, h = v.vb[3] * mmPerM;
    await drawPlanVector(pdf, v, m + (f.availW - w) / 2, m + (f.availH - h) / 2, w, h);
    /* frame and title block: a strip down the right on a landscape sheet, a band along the bottom on a portrait one,
       with the details on the left of the band and the plant key beside them */
    const band = f.band, bandTop = f.ph - m - (f.tbH || 0), infoW = band ? Math.min(95, (f.pw - 2 * m) * 0.36) : lay.tb;
    const tx = band ? m : f.pw - m - lay.tb, x0 = tx + 5, tw = infoW - 10, bottom = f.ph - m;
    pdf.setDrawColor(31, 43, 38); pdf.setLineWidth(0.35); pdf.rect(m, m, f.pw - 2 * m, f.ph - 2 * m);
    if (band) { pdf.line(m, bandTop, f.pw - m, bandTop); pdf.line(m + infoW, bandTop, m + infoW, bottom); } else pdf.line(tx, m, tx, bottom);
    let y = band ? bandTop + 7 : m + 7;
    const rule = () => { pdf.setLineWidth(0.15); pdf.setDrawColor(204, 210, 202); pdf.line(tx, y, tx + infoW, y); y += 5; };
    const small = t => { pdf.setFont(F, 'normal'); pdf.setFontSize(8); pdf.setTextColor(95, 105, 100); pdf.text(pdfText(t), x0, y); y += 4; };
    const para = (t, size, style = 'normal') => { pdf.setFont(F, style === 'bold' ? 'bold' : 'normal'); pdf.setFontSize(size); pdf.setTextColor(31, 43, 38); const lines = pdf.splitTextToSize(pdfText(t), tw); pdf.text(lines, x0, y); y += lines.length * size * 0.42 + 1.6; };
    if (logoUrl()) { try { const im = await imageData(logoUrl()), k = Math.min(tw / im.w, 18 / im.h); pdf.addImage(im.data, 'PNG', x0, y - 2, im.w * k, im.h * k); y += im.h * k + 5; } catch {} }
    { const cs0 = getComputedStyle(document.querySelector('.sheetref')); LAYER_ORDER.forEach((k, i) => { pdf.setFillColor(cs0.getPropertyValue('--r-' + k).trim() || '#999999'); pdf.rect(x0, y - 2.5 + i * 0.85, 6, 0.5, 'F'); }); y += 8; }
    para(g.name || 'Planting plan', 13, 'bold'); if (g.client) para(g.client, 9);
    para((lay.o.phase ? phaseTitle(lay.o.phase) : 'Planting plan') + (lay.o.numbered ? ', numbered' : ''), 9.5, 'bold'); y += 1; rule();
    const meta = [['Scale', `1:${f.scale} at ${lay.o.paper}`], ['Date', b.date], ['Drawn by', b.designer], ['Site', b.site], ['Plants shown', S.view === 'planted' ? 'Trees and shrubs as planted (pot size)' : 'Trees and shrubs at mature spread']].filter(([, v]) => v);
    if (band) { for (const [k, val] of meta) { pdf.setFont(F, 'normal'); pdf.setFontSize(8); pdf.setTextColor(95, 105, 100); pdf.text(pdfText(k), x0, y); pdf.setFontSize(8); pdf.setTextColor(31, 43, 38); pdf.text(pdfText(val), x0 + 24, y); y += 4; } }
    else { for (const [k, val] of meta) { small(k); para(val, 8.5); y += 0.6; } rule(); }
    // plant key: under the details on a landscape sheet; beside them, in up to two columns, on a portrait one
    const rows = paletteRows(), ex = existingRows().filter(r => r.retain + r.prune > 0), cs = getComputedStyle(document.querySelector('.sheetref'));
    const keyX = band ? m + infoW + 5 : x0, keyW = band ? f.pw - 2 * m - infoW - 10 : tw;
    if (band) y = bandTop + 7;
    const sm = t => { pdf.setFont(F, 'normal'); pdf.setFontSize(8); pdf.setTextColor(95, 105, 100); pdf.text(pdfText(t), keyX, y); y += 4; };
    sm(`Plant key · ${rows.reduce((t, r) => t + r.qty, 0)} plants`); y += 1;
    const keyTop = y, noteH = band ? 10 : 18, room = bottom - noteH - y - (ex.length ? 6 : 0), cols = band && rows.length * 4.2 > room ? 2 : 1, colW = (keyW - (cols - 1) * 6) / cols;
    let rh = 4.2, size = 8.5; if (rows.length * rh > room * cols) { const k = Math.max(8 / 8.5, room * cols / (rows.length * rh)); rh *= k; size *= k; }
    const fitN = Math.max(0, Math.floor(room / rh) * cols), shown = rows.length > fitN ? rows.slice(0, Math.max(0, fitN - 1)) : rows, lblW = lay.o.numbered ? 6 : 13, perCol = Math.ceil(shown.length / cols);
    let x0k = keyX;
    for (const [ri, r] of shown.entries()) {
      if (ri && ri % perCol === 0) { x0k += colW + 6; y = keyTop; }
      const x0 = x0k, tw = colW;
      { const sw = new DOMParser().parseFromString(plantSwatch(r.p, 12).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '), 'image/svg+xml').documentElement; const z = size * 0.42; try { await pdf.svg(sw, { x: x0 + 1 - z / 2, y: y - size * 0.12 - z / 2, width: z, height: z }); } catch {} }
      pdf.setTextColor(31, 43, 38); pdf.setFontSize(size); pdf.setFont(F, 'bold'); pdf.text(pdfText(lay.o.numbered ? String(r.n) : code(r.p)), x0 + 3.2, y);
      /* the common name and cultivar first, then the Latin name in faint italics, cut short to fit */
      const maxW = tw - lblW - 3.2 - 8, fit = (t, w) => { let n = t; while (n.length > 4 && pdf.getTextWidth(n) > w) n = n.slice(0, -2); return n === t ? t : n.replace(/\s+$/, '') + '.'; };
      const cm = r.p.common ? pdfText(withCultivar(r.p.common, r.p)) : '', lat = pdfText(r.p.common ? latinOf(r.p) : withCultivar(latinOf(r.p) || r.p.botanical || '', r.p));
      let nx = x0 + 3.2 + lblW;
      if (cm) { pdf.setFont(F, 'bold'); const t = fit(cm, maxW); pdf.text(t, nx, y); nx += pdf.getTextWidth(t + ' '); }
      if (lat) { pdf.setFont('times', 'italic'); const room = x0 + 3.2 + lblW + maxW - nx; if (room > 6) { pdf.setTextColor(cm ? 120 : 31, cm ? 128 : 43, cm ? 124 : 38); pdf.text(fit(lat, room), nx, y); pdf.setTextColor(31, 43, 38); } }
      pdf.setFont(F, 'normal'); pdf.text(String(r.qty), x0 + tw, y, { align: 'right' }); y += rh;
    }
    if (shown.length < rows.length) { pdf.setFont('times', 'italic'); pdf.setFontSize(size); pdf.text(`and ${rows.length - shown.length} more species: see the plant schedule`, x0k, y); y += rh; }
    if (ex.length) { y += 1.5; pdf.setFont(F, 'normal'); pdf.setFontSize(8); pdf.setTextColor(95, 105, 100); pdf.text(`Dashed outlines: ${plural(ex.reduce((t, r) => t + r.retain + r.prune, 0), 'existing plant')} kept`, keyX, y); }
    pdf.setFont(F, 'normal'); pdf.setFontSize(8); pdf.setTextColor(95, 105, 100);
    pdf.text(pdf.splitTextToSize(`Print at 100% (actual size) on ${lay.o.paper} for the scale to be true. Check all dimensions on site.`, band ? keyW : tw), band ? keyX : x0, bottom - noteH + (band ? 3.5 : 5));
    const blob = pdf.output('blob'), name = `${(g.name || 'Planting plan').replace(/[\\/:*?"<>|]+/g, '').trim()} - planting plan 1-${f.scale} ${lay.o.paper}.pdf`;
    await saveFile(name, blob);
    msg.textContent = `Plan sheet saved at 1:${f.scale} on ${lay.o.paper}.`;
  } catch (e) { msg.textContent = 'Couldn’t make the plan sheet: ' + (e?.message || 'try again'); }
  finally { BK.busy = false; btn.disabled = false; }
}
/* ----- booklet ----- */
/* ----- booklet pages drawn straight into the PDF ----------
   The page is laid out by the browser exactly as on screen (in Times, which the PDF has built in), then each piece is
   drawn into the PDF in its place: coloured blocks and rules as shapes, words as real text, photos cropped to fill
   their frame, swatches as vector shapes. Nothing is turned into a picture, so it's quick, sharp, and searchable. */
async function paintPage(pdf, page, notesOnly) {
  const box = page.getBoundingClientRect(), k = bkMm() / pageL(), X = v => (v - box.left) * k, Y = v => (v - box.top) * k;
  const rgba = c => { const m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null; const v = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); const a = v.length > 3 ? v[3] : 1; return a > 0.02 ? { r: v[0], g: v[1], b: v[2], a } : null; };
  const opacity = a => { try { pdf.setGState(new pdf.GState({ opacity: a })); } catch {} };
  const range = document.createRange();
  /* the nearest box that hides what overflows it, for clipped and "…" text */
  const clipOf = el => { for (let a = el; a && a !== page; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.overflow !== 'visible') return { r: a.getBoundingClientRect(), dots: cs.textOverflow === 'ellipsis' }; } return null; };
  /* Plex is embedded (it has no italic, so italic Plex sets upright; botanical names are in the serif); the rest map to the PDF's own Times and Helvetica */
  const plex = pdfPlex(pdf), wt = cs => parseInt(cs.fontWeight, 10) || 400;
  const fontOf = cs => { const ff = cs.fontFamily.replace(/sans-serif/gi, ''); return /plex/i.test(ff) && plex ? (wt(cs) >= 500 && wt(cs) < 600 ? 'plexcondmed' : 'plexcond') : /serif|times|georgia|garamond/i.test(ff) ? 'times' : 'helvetica'; };
  const styleOf = cs => fontOf(cs).startsWith('plex') ? (wt(cs) >= 600 ? 'bold' : 'normal') : (wt(cs) >= 600 ? 'bold' : '') + (cs.fontStyle === 'italic' ? 'italic' : '') || 'normal';
  function words(node, cs) {
    const size = parseFloat(cs.fontSize) || 12, col = rgba(cs.color); if (!col) return;
    const up = cs.textTransform === 'uppercase', clip = clipOf(node.parentElement);
    pdf.setFont(fontOf(cs), styleOf(cs)); pdf.setFontSize(size * k / 0.352778); pdf.setTextColor(col.r, col.g, col.b);
    let line = null, cut = false;
    const flush = () => {
      if (!line) return; let s = line.words.join(' '); if (up) s = s.toUpperCase(); if (line.dots) s += '...'; s = pdfText(s);
      const nat = pdf.getTextWidth(s), want = (line.right - line.left) * k;
      if (col.a < 1) opacity(col.a);
      try { pdf.text(s, X(line.left), Y(line.bottom - size * 0.24), { horizontalScale: nat > 0 && !line.dots ? clamp(want / nat, 0.7, 1.4) : 1 }); } catch {}
      if (col.a < 1) opacity(1); line = null;
    };
    /* a word broken across two lines (at a hyphen) is split where the line breaks */
    const pieces = [];
    for (const m of node.nodeValue.matchAll(/\S+/g)) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      if (range.getClientRects().length < 2) { pieces.push([m[0], range.getBoundingClientRect()]); continue; }
      let st = 0, top = null;
      for (let i = 0; i <= m[0].length; i++) {
        let t = null; if (i < m[0].length) { range.setStart(node, m.index + i); range.setEnd(node, m.index + i + 1); t = range.getBoundingClientRect().top; }
        if (i === m[0].length || (top != null && Math.abs(t - top) > 2)) { range.setStart(node, m.index + st); range.setEnd(node, m.index + i); pieces.push([m[0].slice(st, i), range.getBoundingClientRect()]); st = i; }
        if (t != null) top = t;
      }
    }
    for (const m of pieces.map(([w, r]) => Object.assign([w], { r }))) {
      if (cut) break;
      const r = m.r; if (!r.width) continue;
      if (clip && (r.right > clip.r.right + 0.5 || r.bottom > clip.r.bottom + 2)) { if (line && clip.dots) line.dots = true; cut = true; continue; }
      if (line && Math.abs(r.top - line.top) < size * 0.5) { line.words.push(m[0]); line.right = r.right; }
      else { flush(); line = { words: [m[0]], left: r.left, right: r.right, top: r.top, bottom: r.bottom }; }
    }
    flush();
  }
  async function picture(el, r) {
    const nw = el.naturalWidth, nh = el.naturalHeight; if (!nw || !nh || !r.width || !r.height) return;
    const fit = getComputedStyle(el).objectFit; let sx = 0, sy = 0, sw = nw, sh = nh, dx = r.left, dy = r.top, dw = r.width, dh = r.height;
    if (fit === 'cover') { const sc = Math.max(r.width / nw, r.height / nh); sw = r.width / sc; sh = r.height / sc; sx = (nw - sw) / 2; sy = (nh - sh) / 2; }
    else if (fit === 'contain' || fit === 'scale-down') { const sc = Math.min(r.width / nw, r.height / nh, fit === 'scale-down' ? 1 : Infinity); dw = nw * sc; dh = nh * sc; dx = r.left + (r.width - dw) / 2; dy = r.top + (r.height - dh) / 2; }
    const png = /^data:image\/png|\.png($|\?)/i.test(el.currentSrc || el.src) || el.classList.contains('blogo');
    const out = Math.min(1, (dw * 3) / sw), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(sw * out)); c.height = Math.max(1, Math.round(sh * out));
    const cx = c.getContext('2d'); if (!png) { cx.fillStyle = '#FFFFFF'; cx.fillRect(0, 0, c.width, c.height); }
    try { cx.drawImage(el, sx, sy, sw, sh, 0, 0, c.width, c.height); pdf.addImage(c.toDataURL(png ? 'image/png' : 'image/jpeg', 0.88), png ? 'PNG' : 'JPEG', X(dx), Y(dy), dw * k, dh * k, undefined, 'FAST'); } catch {}
  }
  async function walk(el) {
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (el.classList.contains('bnl') && !notesOnly) return;   // your own text boxes go on last, over the plan
    if (el.classList.contains('bnlead')) {
      pdf.setDrawColor(31, 43, 38); pdf.setFillColor(31, 43, 38); pdf.setLineWidth(1 * k);
      for (const l of el.querySelectorAll('line')) pdf.line(+l.getAttribute('x1') * k, +l.getAttribute('y1') * k, +l.getAttribute('x2') * k, +l.getAttribute('y2') * k);
      for (const c of el.querySelectorAll('circle')) pdf.circle(+c.getAttribute('cx') * k, +c.getAttribute('cy') * k, 3 * k, 'F');
      return;
    }
    const r = el.getBoundingClientRect(), w = r.width * k, h = r.height * k;
    const bg = rgba(cs.backgroundColor), rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, r.width / 2, r.height / 2) * k;
    if (bg && w > 0 && h > 0) { if (bg.a < 1) opacity(bg.a); pdf.setFillColor(bg.r, bg.g, bg.b); if (rad > 0.15) pdf.roundedRect(X(r.left), Y(r.top), w, h, rad, rad, 'F'); else pdf.rect(X(r.left), Y(r.top), w, h, 'F'); if (bg.a < 1) opacity(1); }
    if (el.classList.contains('tr') && el.parentElement?.classList.contains('bcal')) {   // the month lines of the interest calendar
      pdf.setDrawColor(223, 227, 220); pdf.setLineWidth(1 * k); for (let i = 0; i < 12; i++) { const x = X(r.left + r.width * i / 12); pdf.line(x, Y(r.top), x, Y(r.bottom)); }
    }
    const sides = ['Top', 'Right', 'Bottom', 'Left'].map(sd => ({ sd, w: cs[`border${sd}Style`] === 'none' ? 0 : parseFloat(cs[`border${sd}Width`]) || 0, c: rgba(cs[`border${sd}Color`]) }));
    if (sides.every(b => b.w > 0 && b.c) && rad > 0.15) { const b = sides[0]; if (b.c.a < 1) opacity(b.c.a); pdf.setDrawColor(b.c.r, b.c.g, b.c.b); pdf.setLineWidth(b.w * k); pdf.roundedRect(X(r.left) + b.w * k / 2, Y(r.top) + b.w * k / 2, w - b.w * k, h - b.w * k, rad, rad, 'S'); if (b.c.a < 1) opacity(1); }
    else for (const b of sides) {
      if (!(b.w > 0 && b.c)) continue; const t = b.w * k; pdf.setDrawColor(b.c.r, b.c.g, b.c.b); pdf.setLineWidth(t); if (b.c.a < 1) opacity(b.c.a);
      if (b.sd === 'Top') pdf.line(X(r.left), Y(r.top) + t / 2, X(r.right), Y(r.top) + t / 2);
      if (b.sd === 'Bottom') pdf.line(X(r.left), Y(r.bottom) - t / 2, X(r.right), Y(r.bottom) - t / 2);
      if (b.sd === 'Left') pdf.line(X(r.left) + t / 2, Y(r.top), X(r.left) + t / 2, Y(r.bottom));
      if (b.sd === 'Right') pdf.line(X(r.right) - t / 2, Y(r.top), X(r.right) - t / 2, Y(r.bottom));
      if (b.c.a < 1) opacity(1);
    }
    if (el.tagName === 'IMG') { await picture(el, r); return; }
    if (el.tagName.toLowerCase() === 'svg') {
      if (pdf.svg && w > 0 && h > 0) { const c = el.cloneNode(true); c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); try { await pdf.svg(c, { x: X(r.left), y: Y(r.top), width: w, height: h }); } catch {} }
      return;
    }
    for (const ch of el.childNodes) { if (ch.nodeType === 3) { if (ch.nodeValue.trim()) words(ch, cs); } else if (ch.nodeType === 1) await walk(ch); }
  }
  if (!notesOnly) await walk(page); else { const l = page.querySelector('.bnl'); if (l) await walk(l); }
}
async function exportPdf() {
  if (BK.busy || !S.g) return;
  const msg = $('presMsg'), btn = $('presPdf');
  BK.busy = true; btn.disabled = true; msg.textContent = 'Preparing the PDF…';
  const host = document.createElement('div'); host.className = 'pdfhost'; setPageSize(); host.style.cssText = `position:fixed;left:-20000px;top:0;width:${pageL()}px;`;
  try {
    const canVector = await loadPdfLibs(false);
    const img = await planImages();
    if (!(await plexFiles())) host.classList.add('noplex');
    BK.noplex = host.classList.contains('noplex'); host.innerHTML = bookletPages(img, true).join(''); BK.noplex = false; bookText(host, false); document.body.appendChild(host); applyFmt(host); layoutLeaders(host);
    await Promise.all([...host.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
    await document.fonts?.ready;
    const els = [...host.children], k = bkMm() / pageL(), orient = el => el.classList.contains('bport') ? 'portrait' : 'landscape';
    const pdf = new window.jspdf.jsPDF({ orientation: orient(els[0]), unit: 'mm', format: bkPaper().toLowerCase(), compress: true });
    const vecs = {};   // the plan as vector lines, drawn over the page picture where the plan image sits: one for each kind of plan
    for (let i = 0; i < els.length; i++) {
      msg.textContent = `Building page ${i + 1} of ${els.length}…`;
      const pim = canVector ? els[i].querySelector('img[data-plan]') : null; let spot = null;
      if (pim) {
        try {
          const pb = els[i].getBoundingClientRect(), r = pim.getBoundingClientRect(), bw = r.width * k;
          const mode = pim.dataset.plan || 'named', ph = +pim.dataset.phase || 0; let vec = vecs[mode + ph];
          if (!vec || Math.abs(vec.forW - bw) > 20) { const M = Math.max(S.g.width, S.g.depth); vec = vecs[mode + ph] = await planVectorMarkup({ mode, phase: ph, lw: 0.13 / (bw / (M * 1.14)) }); vec.forW = bw; }
          const asp = vec.vb[2] / vec.vb[3], w = Math.min(r.width, r.height * asp) * k, h = w / asp;
          spot = { vec, x: (r.left - pb.left) * k + (r.width * k - w) / 2, y: (r.top - pb.top) * k + (r.height * k - h) / 2, w, h }; pim.style.visibility = 'hidden';
        } catch { spot = null; pim.style.visibility = ''; }
      }
      if (i) pdf.addPage(bkPaper().toLowerCase(), orient(els[i]));
      await paintPage(pdf, els[i]);
      if (spot) { pdf.setFillColor('#F8F9F5'); pdf.rect(spot.x, spot.y, spot.w, spot.h, 'F'); await drawPlanVector(pdf, spot.vec, spot.x, spot.y, spot.w, spot.h); }
      if (els[i].querySelector('.bnl')) await paintPage(pdf, els[i], true);
    }
    const blob = pdf.output('blob'), name = `${(S.g.name || 'Planting plan').replace(/[\\/:*?"<>|]+/g, '').trim()} - planting proposal.pdf`;
    await saveFile(name, blob);
    msg.textContent = 'PDF saved.';
  } catch (e) {
    msg.textContent = 'Couldn’t make the PDF: ' + (e?.message || 'try again');
  } finally { host.remove(); BK.busy = false; btn.disabled = false; }
}


/* ----- export for your own layout: the plan as a drawing or a large picture ----- */
const fileSafe = n => String(n || 'Garden').replace(/[\\/:*?"<>|]+/g, '-').trim();
async function exportPlanFile(kind) {
  const msg = $('presMsg'), mode = $('xpLab')?.value === 'clean' ? 'clean' : 'named', ph = +($('xpPhase')?.value || 0);
  const say = t => { if (msg) msg.textContent = t; };
  say('Drawing the plan…');
  try {
    await planImage(mode, ph);
    const c = BK.plans?.[mode + (ph || '')]; if (!c?.svg) throw new Error('the plan could not be drawn');
    const name = `${fileSafe(S.g.name)} - planting plan${ph ? ' - phase ' + ph : ''}${mode === 'clean' ? ' (no labels)' : ''}`;
    if (kind === 'svg') { await saveFile(name + '.svg', new Blob([c.svg], { type: 'image/svg+xml' })); say('Saved ' + name + '.svg'); return; }
    const W = 6000, H = Math.round(W * c.vb[1] / c.vb[0]), url = URL.createObjectURL(new Blob([c.svg], { type: 'image/svg+xml' }));
    try {
      const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
      ctx.fillStyle = '#F8F9F5'; ctx.fillRect(0, 0, W, H); ctx.drawImage(img, 0, 0, W, H);
      const blob = await new Promise(res => cv.toBlob(res, 'image/png'));
      await saveFile(name + '.png', blob); say('Saved ' + name + '.png');
    } finally { URL.revokeObjectURL(url); }
  } catch (e) { say('Could not export the plan: ' + (e.message || e)); }
}
/* the plant schedule as an Excel file: numbered and coded as in the booklet, with the costs as numbers, and a total */
async function exportScheduleXlsx() {
  const msg = $('presMsg'), say = t => { if (msg) msg.textContent = t; };
  try {
    if (!window.XLSX) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
    const pick = z => scheduleRows(z).filter(r => r.p).sort((a, b) => (paletteNumber(a.id) || 1e9) - (paletteNumber(b.id) || 1e9)), rows = pick();
    const head = ['No.', 'Common name', 'Botanical name', 'Layer', 'Supply', 'Qty', 'Unit cost', 'Line total', 'Supplier'];
    const line = r => [paletteNumber(r.id) || '', r.p.common || '', botText(r.p), ROLES[r.p.role] || '', r.p.supply || '', qtyText(r),
      r.p.cost == null || r.p.cost === '' ? '' : num(r.p.cost), r.tbc && !r.qty ? 'TBC' : r.p.cost == null || r.p.cost === '' ? '' : Math.round(num(r.p.cost) * r.qty * 100) / 100, r.p.supplier || ''];
    const sum = (rs, lbl) => ['', lbl, '', '', '', rs.reduce((t, r) => t + r.qty, 0), '', Math.round(rs.reduce((t, r) => t + num(r.p.cost) * r.qty, 0) * 100) / 100, ''];
    const parts = scheduleParts((z, g, its) => scheduleRows(z, g, its).filter(r => r.p).sort((a, b) => (paletteNumber(a.id) || 1e9) - (paletteNumber(b.id) || 1e9)));
    const body = !parts ? rows.map(line) : parts   // split by zone, hedge and guild, each zone with a subtotal
      .flatMap((pt, i) => [...(i ? [[]] : []), ['', pt.name], ...pt.rows.map(line), ...pt.subs.flatMap(q => [['', '  ' + q.name], ...q.rows.map(line)]), sum(pt.all, pt.name + ' total')]);
    const total = ['', 'Total', '', '', '', rows.reduce((t, r) => t + r.qty, 0), '', Math.round(rows.reduce((t, r) => t + num(r.p.cost) * r.qty, 0) * 100) / 100, ''];
    const ws = XLSX.utils.aoa_to_sheet([head, ...body, [], total]);
    ws['!cols'] = [5, 26, 34, 14, 14, 6, 10, 11, 20].map(w => ({ wch: w }));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Plant schedule');
    const name = `${fileSafe(S.g.name)} - plant schedule.xlsx`;
    await saveFile(name, new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    say('Saved ' + name);
  } catch (e) { say('Could not make the spreadsheet: ' + (e.message || e)); }
}
/* the plants' photos in one zip, numbered as in the booklet and named by botanical name, with their credits */
const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_T[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
/* a plain zip, stored without compression (photos are compressed already) */
function makeZip(files) {
  const enc = new TextEncoder(), parts = [], dir = []; let off = 0;
  for (const f of files) {
    const name = enc.encode(f.name), data = f.data, crc = crc32(data), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    dir.push(new Uint8Array(c.buffer), name); off += 30 + name.length + data.length;
  }
  const size = dir.reduce((t, x) => t + x.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...dir, new Uint8Array(e.buffer)], { type: 'application/zip' });
}
async function exportPhotosZip() {
  const msg = $('presMsg'), say = t => { if (msg) msg.textContent = t; };
  try {
    const rows = paletteRows().filter(r => photoUrl(plantById(r.id))), files = [], credits = [], pad = String(Math.max(1, ...paletteRows().map(r => r.n))).length;
    if (!rows.length) { say('None of the plants has a photo yet. Add them from the plant palette below.'); return; }
    for (const [i, r] of rows.entries()) {
      say(`Collecting photos (${i + 1} of ${rows.length})…`);
      const p = plantById(r.id), blob = await (await fetch(photoUrl(p))).blob();
      const ext = /png/.test(blob.type) ? 'png' : /webp/.test(blob.type) ? 'webp' : 'jpg', name = `${String(r.n).padStart(pad, '0')} ${fileSafe(p.botanical || p.common)}.${ext}`;
      files.push({ name, data: new Uint8Array(await blob.arrayBuffer()) });
      credits.push(`${name}: ${withCultivar(p.common || '', p)}${p.photoCredit ? ' · photo ' + p.photoCredit : ''}`);
    }
    files.push({ name: 'Photo credits.txt', data: new TextEncoder().encode(credits.join('\r\n') + '\r\n') });
    const zname = `${fileSafe(S.g.name)} - plant photos.zip`;
    await saveFile(zname, makeZip(files)); say(`Saved ${zname} (${rows.length} photos)`);
  } catch (e) { say('Could not collect the photos: ' + (e.message || e)); }
}
