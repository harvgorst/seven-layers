'use strict';
/* ---------- data ---------- */
/* a point stored as [x, y] or { x, y } with real numbers: anything else is dropped as damaged */
const okPt = q => Array.isArray(q) ? Number.isFinite(q[0]) && Number.isFinite(q[1]) : !!q && Number.isFinite(q.x) && Number.isFinite(q.y);
/* a species record read back from storage: names are text, lists are lists, so one damaged record can't stop the tool */
function readPlant(id, d) {
  const x = { id, ...d }, str = v => (v == null ? '' : typeof v === 'string' ? v : String(v));
  for (const k of ['common', 'botanical', 'cultivar']) x[k] = str(x[k]);
  for (const k of ['supply', 'supplier', 'floweringGroup', 'flowerColorName']) if (x[k] != null) x[k] = str(x[k]);
  for (const k of ['light', 'moisture', 'interest']) if (x[k] != null && !Array.isArray(x[k])) x[k] = [];
  if (!(num(x.spread) > 0)) x.spread = 0.5;
  if (x.source != null && typeof x.source !== 'object') delete x.source;
  x.role = layerOf(x.role); return foldCrop(x);
}
function normGarden(id, d) {
  d = d && typeof d === 'object' ? d : {};
  return { id, name: d.name || 'Untitled garden', client: d.client || '', width: num(d.width, 10), depth: num(d.depth, 8), north: num(d.north, 0),
    underlay: d.underlay && d.underlay.natW ? d.underlay : null,
    areas: Array.isArray(d.areas) ? d.areas.filter(a => a && a.kind === 'drift' && Array.isArray(a.pts) && a.pts.length >= 3 && a.pts.every(okPt)) : [],
    plantings: Array.isArray(d.plantings) ? d.plantings.filter(x => x && typeof x.plantId === 'string' && Number.isFinite(x.x) && Number.isFinite(x.y)) : [], updatedAt: d.updatedAt || 0, example: !!d.example,
    booklet: d.booklet && typeof d.booklet === 'object' ? d.booklet : undefined, spOver: d.spOver && typeof d.spOver === 'object' ? d.spOver : undefined, colors: d.colors && typeof d.colors === 'object' ? d.colors : undefined, sheet: d.sheet && typeof d.sheet === 'object' ? d.sheet : undefined, planKey: d.planKey && Number.isFinite(d.planKey.x) && Number.isFinite(d.planKey.y) ? { x: d.planKey.x, y: d.planKey.y } : undefined, texts: Array.isArray(d.texts) ? d.texts.filter(x => x && Number.isFinite(x.x) && Number.isFinite(x.y) && typeof x.t === 'string' && x.t.trim()) : undefined,
    lat: Number.isFinite(d.lat) ? d.lat : undefined, phaseNames: Array.isArray(d.phaseNames) ? d.phaseNames : undefined, phases: Array.isArray(d.phases) ? d.phases : undefined, lon: Number.isFinite(d.lon) ? d.lon : undefined,
    blocks: Array.isArray(d.blocks) ? d.blocks.filter(b => b && Array.isArray(b.pts) && b.pts.length >= 2) : undefined,
    beds: Array.isArray(d.beds) ? d.beds.filter(b => b && Array.isArray(b.pts) && b.pts.length >= 3) : undefined,
    aerial: d.aerial && Number.isFinite(d.aerial.lat) && Number.isFinite(d.aerial.lon) ? d.aerial : undefined,
    rows: Array.isArray(d.rows) ? d.rows.filter(r => r && Array.isArray(r.a) && Array.isArray(r.b) && Array.isArray(r.c)) : undefined,
    unplaced: Array.isArray(d.unplaced) ? d.unplaced.filter(x => x && typeof x.pid === 'string').map(x => ({ pid: x.pid, qty: num(x.qty, 0) > 0 ? num(x.qty) : null })) : undefined,
    palette: Array.isArray(d.palette) ? d.palette.filter(x => typeof x === 'string') : undefined, oudolf: typeof d.oudolf === 'boolean' ? d.oudolf : undefined,
    labelAt: d.labelAt && typeof d.labelAt === 'object' ? d.labelAt : undefined, labelHide: d.labelHide && typeof d.labelHide === 'object' ? d.labelHide : undefined, labelJoin: d.labelJoin && typeof d.labelJoin === 'object' ? d.labelJoin : undefined };
}
function openGarden(id) {
  if (saveTimer) { clearTimeout(saveTimer); flushSave(); }
  const g = S.gardens.find(x => x.id === id); if (!g) return;
  S.g = JSON.parse(JSON.stringify(g)); clearHistory(); S.sel = null; S.multi = []; S.cal = null; S.confirm = null; S.phaseView = 0;
  if (S.tool === 'scale') S.tool = 'select';
  store.set('gpm.last', id); resetView(); renderAll();
}
async function init() {
  renderAll();
  const { db, assets, persistent } = await openStorage();
  S.assets = assets; S.db = db; S.online = true; S.persistent = persistent; setStatus('Loading…');
  let gotPlants = false, gotGardens = false;
  const ready = () => { if (gotPlants && gotGardens && !S.loaded) { S.loaded = true; setStatus(persistent ? 'Saved' : 'Not saved: this browser is blocking storage' + (S.storageError ? ' (' + S.storageError + ')' : ''), !persistent); renderAll(); } };
  let prefSeen;
  db.doc('settings/prefs').onSnapshot(snap => {
    if (prefTimer) return;
    const seen = snap.exists ? JSON.stringify(snap.data()) : '';   // every save wakes this; only a real change to the preferences redraws (or a half-typed name would lose its focus)
    if (seen === prefSeen) return; prefSeen = seen;
    const first = !S.prefsLoaded; S.prefsLoaded = true; S.prefsExist = !!snap.exists;
    S.prefs = { ...PREF_DEFAULTS, ...(snap.exists ? snap.data() : {}) };
    if (snap.exists && !snap.data().themeV && S.prefs.theme === 'eiderdown') S.prefs.theme = 'drafting';   // saved before Drafting table existed, when Eiderdown was simply the default
    applyRoleColours(); applyTheme(S.prefs.theme);
    if (getPage() === 'preferences' && !document.activeElement?.dataset?.pref) renderPrefs();
    if (S.loaded) renderAll();
  }, () => {});
  db.collection('availability').onSnapshot(snap => {
    AV.lists = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (getPage() === 'database' && DB.view === 'avail' && !AV.busy) renderAvailability();
  }, () => {});
  db.collection('plants').onSnapshot(snap => {
    S.plants = snap.docs.flatMap(d => { try { const v = d.data(); return v && typeof v === 'object' ? [readPlant(d.id, v)] : []; } catch { return []; } });
    gotPlants = true;
    if (S.loaded) { if (!S.editPlant) renderLibrary(); refreshDerived(); if (S.sel) renderInspector(); renderTools(); }
    ready();
  }, err => setStatus('Plant library unavailable: ' + (err?.message || ''), true));
  db.collection('gardens').onSnapshot(snap => {
    S.gardens = snap.docs.flatMap(d => { try { return [normGarden(d.id, d.data())]; } catch { return []; } }).sort((a, b) => a.name.localeCompare(b.name));
    gotGardens = true;
    if (!S.g) {
      const last = store.get('gpm.last');
      const pick = S.gardens.find(g => g.id === last) || S.gardens.find(g => !g.example) || S.gardens[0];
      if (pick) S.g = JSON.parse(JSON.stringify(pick));
      if (S.loaded) renderAll();
    } else if (!busy() && !snap.metadata.hasPendingWrites) {
      const remote = S.gardens.find(g => g.id === S.g.id);
      if (remote && remote.updatedAt > (S.g.updatedAt || 0)) { S.g = JSON.parse(JSON.stringify(remote)); if (S.sel && !findSel()) S.sel = null; renderAll(); }
      else renderPicker();
    } else renderPicker();
    ready();
  }, err => setStatus('Gardens unavailable: ' + (err?.message || ''), true));
}
$('navPlan').addEventListener('click', () => { location.hash = 'plan'; });
$('navCal').addEventListener('click', () => { location.hash = 'flowering'; });
$('navSched').addEventListener('click', () => { location.hash = 'schedule'; });
$('navPrefs').addEventListener('click', () => { location.hash = 'preferences'; });
$('navPres').addEventListener('click', () => { location.hash = 'presentation'; });
$('navDb').addEventListener('click', () => { location.hash = 'database'; });
$('dbSearch').addEventListener('input', e => { DB.q = e.target.value; renderDatabase(); });
$('dbLayer').addEventListener('change', e => { DB.layer = e.target.value; renderDatabase(); });
$('dbAdd').addEventListener('click', () => openPlantEditor(null));
/* the table's own sticky header (Drafting theme) sits just under the pinned toolbar */
if (window.ResizeObserver) { const bar = $('dbAdd').closest('.row'); new ResizeObserver(() => $('dbView').style.setProperty('--dbbar', (bar.offsetHeight - 20) + 'px')).observe(bar); }
$('dbListBtn').addEventListener('click', () => { const l = $('dbList'); l.hidden = !l.hidden; if (!l.hidden) $('dbListText').focus(); });
$('dbListCancel').addEventListener('click', () => { $('dbList').hidden = true; });
$('dbPfafBtn').addEventListener('click', () => openPfaf(DB.q || ''));
$('dbListGo').addEventListener('click', async () => {
  const names = [...new Set($('dbListText').value.split(/\r?\n/).map(v => v.replace(/^[\s•*\-–\d.)]+/, '').replace(/\s+/g, ' ').trim()).filter(Boolean))].slice(0, 500);
  if (!names.length) { $('dbListMsg').textContent = 'Paste some botanical names first.'; return; }
  const b = $('dbListGo'), have = new Set(S.plants.filter(p => !p.existing).map(p => avName(p.botanical, p.cultivar))), changes = [], missed = [];   /* botanical and cultivar together; plants on one site don't count */
  let added = 0, filled = 0, skipped = 0, failed = 0;
  b.disabled = true;
  for (const nm of names) {
    const sp = splitCv(nm), key = avName(sp.b, sp.cv);
    if (have.has(key)) { skipped++; continue; }
    $('dbListMsg').textContent = `Adding ${added + 1} of ${names.length - skipped}…`;
    const base = { _new: true, common: '', botanical: sp.b, ...(sp.cv ? { cultivar: sp.cv } : {}), role: 'herbaceous', spread: 0.5, potSpread: 0.2, height: 0.5, light: ['sun'], moisture: ['moist'], cost: null }, r = pfafFind(sp.b);
    if (r) { pfafFill(base, r); filled++; } else missed.push(nm);
    delete base._new; if (!base.common) base.common = nm;
    const id = uid();
    try { if (S.online) await S.db.doc('plants/' + id).set(base); upsertPlant({ id, ...base }); changes.push({ id, before: null, after: { id, ...base } }); have.add(key); added++; }
    catch { failed++; }
  }
  if (changes.length) pushHistory({ plants: changes });
  b.disabled = false;
  $('dbListMsg').textContent = [added ? `Added ${added} species${filled ? `, ${filled} filled in from Plants For A Future` : ''}.` : 'Nothing new to add.', skipped ? `${skipped} already in your database.` : '', failed ? `${failed} couldn’t be saved.` : '',
    missed.length ? `Not in Plants For A Future, so fill these in yourself: ${missed.slice(0, 12).join(', ')}${missed.length > 12 ? ` and ${missed.length - 12} more` : ''}.` : ''].filter(Boolean).join(' ');
  if (added && !missed.length && !failed) $('dbListText').value = '';
  renderDatabase(); renderLibrary();
});

/* ---------- supplier availability lists ---------- */
const AV = { lists: [], listId: store.get('gpm.avlist') || '', items: [], loadedFor: '', q: '', show: '', sel: new Set(), busy: false, imp: null, delArm: false };
const AV_FIELDS = [
  ['b', 'Botanical name', /botan|latin|scientific|plant ?name|^name$|^plant$|description|product/i],
  ['genus', 'Genus (if separate)', /^genus/i], ['species', 'Species (if separate)', /^species/i], ['cv', 'Cultivar / variety', /cultivar|variety|^var/i],
  ['c', 'Common name', /common/i], ['sz', 'Pot size / grade', /size|pot|container|grade|spec|format|litre/i],
  ['fg', 'Flowering group', /flower(ing)?\s*gr(ou)?p|pollinat|^f\.?\s?g\.?$|^group$/i], ['pr', 'Price', /price|cost|£|€|\$|each|unit|rate|net/i], ['st', 'Stock available', /stock|avail|qty|quantity|in hand/i],
  ['h', 'Height', /height|^ht/i], ['sp', 'Spread', /spread|width/i], ['code', 'Code', /code|sku|ref|item ?no|^id$/i],
  ['fc', 'Flower colour', /colou?r/i], ['fm', 'Flowering months', /flower(ing)?\s*(time|months?|period|season)|in flower|interest|^months?$/i],
];
const normName = v => String(v || '').toLowerCase().replace(/['"‘’“”]/g, '').replace(/\s+/g, ' ').trim();
/* a list line's botanical name and cultivar, kept apart: "Malus domestica 'Bramley'" is Malus domestica, cultivar Bramley */
const unquote = v => String(v || '').trim().replace(/^['‘’"“”]+|['‘’"“”]+$/g, '').trim();
function splitCv(b, cv) {
  b = String(b || '').trim(); cv = unquote(cv);
  /* a quoted cultivar at the end may hold an apostrophe ('Bramley's Seedling'); otherwise the first quoted part, with text after it kept */
  const e = b.match(/^(.*?)\s*['‘"“](.+)['’"”]\s*$/), m = e ? [e[0], e[1], e[2], ''] : b.match(/^(.*?)\s*['‘’"“”]([^'‘’"“”]+)['‘’"“”]\s*(.*)$/);
  if (m && (!cv || normName(m[2]) === normName(cv))) return { b: (m[1] + ' ' + m[3]).trim(), cv: cv || m[2].trim() };
  if (m) return { b, cv };
  const l = looseCv(b);
  if (!cv) return l;
  return l.cv && normName(l.cv) === normName(cv) ? { b: l.b, cv } : { b, cv };
}
/* a cultivar written without quotes: "Sanguisorba officinalis Red Thunder", "Geranium Rozanne". After the genus, a hybrid sign,
   the species word and any subsp./var./f. part, a capitalised word starts the cultivar. Marks like AGM and a trailing pot size are left out. */
function looseCv(b) {
  const w = String(b || '').trim().split(/\s+/); if (w.length < 2 || !/^[A-Z×]/.test(w[0])) return { b, cv: '' };
  let i = 1; if (/^[×x]$/.test(w[i] || '')) i++;
  if (/^[a-z][a-z-]*$/.test(w[i] || '')) { i++; while (/^(subsp|ssp|var|f|forma)\.?$/.test(w[i] || '') && w[i + 1]) i += 2; }
  if (/^cv\.?$/i.test(w[i] || '')) i++;
  const rest = w.slice(i).filter(x => !/^(AGM|PBR|RHS)$/.test(x)); while (rest.length && /^[\d(]/.test(rest[rest.length - 1])) rest.pop();
  if (!rest.length || !/^[A-Z]/.test(rest[0])) return { b, cv: '' };
  return { b: w.slice(0, i).filter(x => !/^cv\.?$/i.test(x)).join(' '), cv: rest.join(' ') };
}
/* flowering months written in a list: "June–August", "Jun-Sep", "6-8", "July", "Summer" */
const MONTH_RE = /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/g;
function monthsOf(v) {
  const t = String(v || '').toLowerCase(); if (!t.trim()) return null;
  let ms = [...t.matchAll(MONTH_RE)].map(m => ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(m[1].slice(0, 3)) + 1);
  if (!ms.length) ms = (t.match(/\b(1[0-2]|[1-9])\b/g) || []).map(Number);
  if (!ms.length) { const S4 = { spring: [3, 5], summer: [6, 8], autumn: [9, 11], fall: [9, 11], winter: [12, 2] }, ss = [...t.matchAll(/spring|summer|autumn|fall|winter/g)].map(m => S4[m[0]]); if (ss.length) ms = [ss[0][0], ss[ss.length - 1][1]]; }
  return ms.length ? [ms[0], ms[ms.length - 1]] : null;
}
/* a colour written in a list, or one guessed from a plant's name ("Alba", "Rubra", "Blue Paradise", "Rozanne") */
const COLOUR_WORDS = [[/\bpale pink|blush|shell pink/, 'Pale pink'], [/\bpale yellow|lemon|primrose|sulph?ur/, 'Pale yellow'], [/\bsky blue|pale blue|powder blue/, 'Sky blue'], [/\bhot pink|cerise|fuchsia/, 'Hot pink'], [/\blime/, 'Lime green'],
  [/\bwhite|\bsnow|\bivory|\bblanc/, 'White'], [/\bcream/, 'Cream'], [/\byellow/, 'Yellow'], [/\bgold/, 'Gold'], [/\borange|tangerine/, 'Orange'], [/\bapricot|\bpeach/, 'Apricot'], [/\bcoral|salmon/, 'Coral'],
  [/\bcrimson/, 'Crimson'], [/\bburgundy|maroon|\bwine/, 'Burgundy'], [/\bmagenta/, 'Magenta'], [/\bscarlet|\bred\b|\bruby/, 'Red'], [/\bpink|\brose\b/, 'Pink'], [/\blilac|mauve/, 'Lilac'], [/\blavender/, 'Lavender'],
  [/\bviolet|indigo/, 'Violet'], [/\bpurple|plum/, 'Purple'], [/\bblue/, 'Blue'], [/\bbronze|copper/, 'Bronze'], [/\bgreen/, 'Green']];
const colourNamed = name => FLOWER_COLOURS.find(([n]) => n === name) || null;
function colourOf(v) { const t = String(v || '').toLowerCase(); if (!t.trim()) return null; for (const [re, n] of COLOUR_WORDS) if (re.test(t)) return colourNamed(n); return null; }
const NAME_COLOURS = [[/^(alba|album|albus|albiflor[ao]|nivea|niveum|candidum|candida)$/, 'White'], [/^(rubra|rubrum|rubens|coccinea|coccineum|sanguinea)$/, 'Red'], [/^(rosea|roseum|roseus)$/, 'Pink'],
  [/^(caerulea|coerulea|caeruleum|azurea|azureum)$/, 'Blue'], [/^(purpurea|purpureum)$/, 'Purple'], [/^(violacea|violaceum)$/, 'Violet'], [/^(lutea|luteum|lutescens|citrina)$/, 'Yellow'], [/^(aurantiaca|aurantiacum)$/, 'Orange'],
  [/^rozanne$/, 'Violet'], [/^hidcote$/, 'Purple'], [/^munstead$/, 'Lavender'], [/^caradonna$/, 'Violet'], [/^(snowflake|schneeflocke|schneewittchen|iceberg)$/, 'White']];
/* the guess and the word it came from; the species word itself counts ("Echinacea purpurea"), the genus never does */
function colourGuess(cv, b) {
  const words = [...String(cv || '').split(/[\s'’-]+/), ...String(b || '').split(/\s+/).slice(1)].filter(Boolean);
  for (const w of words) { const lw = w.toLowerCase(); for (const [re, n] of NAME_COLOURS) if (re.test(lw)) return [...colourNamed(n), w]; }
  const c = colourOf(cv); return c ? [...c, unquote(cv)] : null;
}
const avName = (b, cv) => { const n = normName(b), c = normName(cv); return c && !(' ' + n + ' ').includes(' ' + c + ' ') ? n + ' ' + c : n; };   /* whole words: cultivar 'Rose' isn't already in Rosa 'Roseum' */
const avKey = it => { const x = splitCv(it.b, it.cv); return avName(x.b, x.cv); };
/* a plant in my list and a list line: the same plant in the same pot size, or in one of its other sizes */
const sameSize = (p, it) => !normName(p.supply) || normName(p.supply) === normName(it.sz) || (p.sizes || []).some(x => normName(x.supply) === normName(it.sz));
let mineIndex = null, mineIndexOf = null;
function myPlantFor(it, supplier) {
  if (mineIndexOf !== S.plants) {
    mineIndex = new Map();
    for (const p of S.plants) { if (p.existing) continue; const x = splitCv(p.botanical, p.cultivar), k = avName(x.b, x.cv); (mineIndex.get(k) || mineIndex.set(k, []).get(k)).push(p); }
    mineIndexOf = S.plants;
  }
  const list = mineIndex.get(avKey(it)); if (!list) return null;
  const sup = normName(supplier), ok = list.filter(p => normName(p.supplier) === sup), pick = ps => ps.find(p => sameSize(p, it)) || ps[0];
  /* a second pot size of a plant is the same species, with another size and price; never another supplier's record */
  return ok.length ? pick(ok) : list.find(p => !p.supplier) || (!supplier ? pick(list) : null);
}
function curList() { return AV.lists.find(l => l.id === AV.listId) || null; }
async function loadListItems() {
  const l = curList();
  if (!l) { AV.items = []; AV.loadedFor = ''; return; }
  if (AV.loadedFor === l.id) return;
  if (l.local) { AV.items = l.local; AV.loadedFor = l.id; return; }
  $('avInfo').textContent = 'Loading list…';
  try {
    const snap = await S.db.collection('availability/' + l.id + '/chunks').get();
    AV.items = [...snap.docs].sort((a, b) => +a.id - +b.id).flatMap(d => d.data().items || []);
    AV.loadedFor = l.id;
  } catch (e) { AV.items = []; $('avInfo').textContent = 'Couldn’t load this list: ' + (e?.message || ''); }
}
function parseDelimited(text) {
  const first = text.split(/\r?\n/).slice(0, 10).join('\n');
  const delim = (first.match(/\t/g) || []).length > (first.match(/,/g) || []).length / 2 ? '\t' : (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',';
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; continue; }
    if (ch === '"' && cell === '') { q = true; continue; }
    if (ch === delim) { row.push(cell); cell = ''; continue; }
    if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; continue; }
    cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
async function parseSheetFile(file) {
  if (/\.(xlsx|xls|ods)$/i.test(file.name)) {
    if (!window.XLSX) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js').catch(() => { throw new Error('The spreadsheet reader could not load. Save the list as CSV and import that instead.'); });
    const wb = window.XLSX.read(await file.arrayBuffer(), { type: 'array' });
    /* every sheet is kept, so one that isn't the longest can be chosen; the longest is used first */
    const sheets = wb.SheetNames.map(name => ({ name, rows: window.XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, raw: false, defval: '' }) }));
    let pick = 0; sheets.forEach((x, i) => { if (x.rows.length > sheets[pick].rows.length) pick = i; });
    const out = sheets[pick]?.rows || []; out.sheets = sheets; out.sheet = pick; return out;
  }
  return parseDelimited(await file.text());
}
/* takes a sheet's rows for the import, finding its heading row and columns; false when it has none */
function useRows(I, rows) {
  const r = rows.map(x => x.map(c => String(c ?? ''))).filter(x => x.some(c => c.trim()));
  if (!r.length) return false;
  I.rows = r; I.header = guessHeader(r); I.map = guessMap(I.header >= 0 ? r[I.header] : r[0].map(() => ''), r.slice(I.header + 1)); return true;
}
function guessHeader(rows) {
  let best = 0, bestScore = -1;
  for (let r = 0; r < Math.min(20, rows.length); r++) {
    const score = rows[r].filter(c => Object.keys(AV_CLUES).some(k => clueScore(k, c) >= 6)).length;
    if (score > bestScore) { bestScore = score; best = r; }
  }
  return bestScore > 0 ? best : -1;
}
/* how well a heading fits each field: the strongest clue wins, so "Product Code" is a code, "Price per pot" a price and "Units in stock" the stock */
const AV_CLUES = {
  b: [[/botan|latin|scientific/i, 10], [/plant ?name|^name$|^plant$|^species name/i, 7], [/description|product|item|^title$/i, 3]],
  genus: [[/^genus/i, 10]], species: [[/^species$/i, 9]],
  cv: [[/cultivar/i, 10], [/variety|^var\b/i, 6]],
  c: [[/common/i, 10]],
  sz: [[/pot ?size|container|grade|^size$|^pot$/i, 9], [/size|pot|spec|format|litre/i, 4]],
  fg: [[/flower(ing)?\s*gr(ou)?p|pollinat|^f\.?\s?g\.?$|^group$/i, 10]],
  pr: [[/price|cost/i, 9], [/£|€|\$/, 6], [/each|^unit|rate|^net/i, 2]],
  st: [[/stock|avail|in hand/i, 9], [/qty|quantity/i, 6]],
  h: [[/height|^ht\b/i, 10]], sp: [[/spread|width/i, 10]],
  code: [[/code|sku|item ?no|^ref|^id$|^cat(alogue)? ?no/i, 9]],
  fc: [[/colou?r/i, 9]],
  fm: [[/flower(ing)?\s*(time|months?|period|season)|in flower|^months?$|^season$/i, 10], [/interest|harvest/i, 6]],
};
function clueScore(k, h) { h = String(h || '').trim(); let best = 0; for (const [re, w] of AV_CLUES[k] || []) if (re.test(h) && w > best) best = w; return best; }
/* what the cells under a heading look like: a binomial ("Salvia nemorosa") or a sum of money */
function cellScore(k, data, i) {
  const vals = data.slice(0, 30).map(r => String(r[i] ?? '').trim()).filter(Boolean); if (!vals.length) return 0;
  const share = re => vals.filter(v => re.test(v)).length / vals.length;
  if (k === 'b') return 4 * share(/^[A-Z][a-z]+\s+(?:[a-z][a-z-]+|×|x\s|['‘"])/);
  if (k === 'pr') return 2 * share(/^[£€$]?\s*\d+[.,]\d{2}\b/);
  return 0;
}
function guessMap(head, data = []) {
  const map = {}, used = new Set(), pairs = [];
  head.forEach((h, i) => { for (const k of Object.keys(AV_CLUES)) { const sc = clueScore(k, h); if (sc) pairs.push([sc + cellScore(k, data, i), k, i]); } });
  pairs.sort((a, b) => b[0] - a[0] || a[2] - b[2]);
  for (const [, k, i] of pairs) if (map[k] == null && !used.has(i)) { map[k] = i; used.add(i); }
  if (map.b == null && map.genus == null) {   // no heading says so: the column that reads most like botanical names
    let bi = -1, bs = 0; head.forEach((_, i) => { if (used.has(i)) return; const sc = cellScore('b', data, i); if (sc > bs) { bs = sc; bi = i; } });
    if (bi < 0) bi = head.findIndex((_, i) => !used.has(i));
    if (bi >= 0) map.b = bi;
  }
  return map;
}
/* a flowering group as written in a list: "3", "3 to 4", "C", or taken out of "Flowering group 3, self fertile"; anything else ("Self fertile") is not one */
const fgOf = v => { v = String(v || '').trim(); const g = '[0-9A-H](?:\\s*(?:to|-|–|/)\\s*[0-9A-H])?'; return (v.match(new RegExp('\\b(?:flowering\\s+)?gr(?:ou)?p[.:#]?\\s*(' + g + ')\\b', 'i')) || v.match(new RegExp('^(' + g + ')$', 'i')) || [])[1] || ''; };
/* the first number in a cell: "£3.50 (3 for £9)" is 3.5, "1,250" is 1250, "3,50" is 3.5 */
const toNum = v => { const t = String(v ?? '').replace(/(\d),(\d{3})(?!\d)/g, '$1$2').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?|-?\.\d+/); const n = t ? parseFloat(t[0]) : NaN; return Number.isFinite(n) ? n : null; };
/* a height or spread in metres: "60 cm" is 0.6, "30–60cm" takes the mature 0.6, "1.5m" 1.5, "3 ft" 0.91; a bare number takes the heading's unit,
   and one over 30 with no unit at all is read as centimetres. Below 0, or still too big, it is left out. */
function sizeM(v, head) {
  const t = String(v ?? '').toLowerCase().replace(/(\d),(\d)/g, '$1.$2'); if (!t.trim()) return null;
  const ns = (t.match(/\d+(?:\.\d+)?|\.\d+/g) || []).map(parseFloat); if (!ns.length || /^\s*-/.test(t)) return null;
  const n = Math.max(...ns), unit = s => /mm\b/.test(s) ? 0.001 : /cm\b|cms\b|centim/.test(s) ? 0.01 : /\bft\b|feet|foot|\d\s*'/.test(s) ? 0.3048 : /\bin\b|inch|"/.test(s) ? 0.0254 : /\d\s*m\b|\bm\b|metre|meter/.test(s) ? 1 : 0;
  const f = unit(t) || unit(String(head || '').toLowerCase().replace(/height|spread|width/g, '')) || (n > 30 ? 0.01 : 1);
  const m = +(n * f).toFixed(3);
  return m > 0 && m <= 60 ? m : null;
}
function rowsToItems(imp) {
  const m = imp.map, data = imp.rows.slice(imp.header + 1), out = [];
  const g = (r, k) => m[k] == null || m[k] === '' ? '' : String(r[m[k]] ?? '').trim(), hd = k => imp.header >= 0 && m[k] != null && m[k] !== '' ? imp.rows[imp.header][m[k]] : '';
  data.forEach((r, n) => {
    let b = g(r, 'b');
    if (!b) b = [g(r, 'genus'), g(r, 'species')].filter(Boolean).join(' ');
    const sp = splitCv(b, g(r, 'cv')), c = g(r, 'c'); b = sp.b;
    if (!b && !c) return;
    out.push({ id: 'i' + n, b, cv: sp.cv, c, sz: g(r, 'sz'), pr: (x => x != null && x >= 0 ? x : null)(toNum(g(r, 'pr'))), fg: fgOf(g(r, 'fg')), st: g(r, 'st'), h: sizeM(g(r, 'h'), hd('h')), sp: sizeM(g(r, 'sp'), hd('sp')), code: g(r, 'code'), fc: g(r, 'fc'), fm: monthsOf(g(r, 'fm')) });
  });
  return out;
}
const monthRange = ([a, c]) => a === c ? MONTH_NAMES[a - 1].slice(0, 3) : MONTH_NAMES[a - 1].slice(0, 3) + '–' + MONTH_NAMES[c - 1].slice(0, 3);
function monthYear() { return new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); }
function openImport() { AV.imp = { step: 1, supplier: curList()?.supplier || '', name: monthYear(), rows: null, header: 0, map: {}, err: '' }; renderImport(); $('importModal').hidden = false; setTimeout(() => $('imp-sup')?.focus(), 0); }
function closeImport() { $('importModal').hidden = true; AV.imp = null; }
function renderImport() {
  const I = AV.imp, el = $('importBody'); if (!I) return;
  const head = I.rows ? (I.header >= 0 ? I.rows[I.header] : I.rows[0].map((_, i) => 'Column ' + (i + 1))) : [];
  const cols = head.map((h, i) => `<option value="${i}">${esc(String(h || 'Column ' + (i + 1)).slice(0, 40))}</option>`).join('');
  const items = I.rows ? rowsToItems(I) : [];
  el.innerHTML = `<div class="card-h"><h2 id="impH">Import availability list</h2><button class="btn sm" type="button" data-imp="cancel">Cancel</button></div>
    <div class="mapgrid">
      <label><span>Supplier</span><input type="text" id="imp-sup" value="${esc(I.supplier)}" placeholder="e.g. Babylon Plants"></label>
      <label><span>List name</span><input type="text" id="imp-name" value="${esc(I.name)}" placeholder="e.g. Autumn 2026"></label>
    </div>
    ${!I.rows ? `<div class="field" style="grid-template-columns:110px 1fr"><span>File</span><input type="file" id="imp-file" accept=".csv,.tsv,.txt,.xlsx,.xls,.ods,text/csv"></div>
      <p class="note" style="margin:0">Excel (.xlsx), CSV or TSV. Or paste rows copied from a spreadsheet:</p>
      <textarea id="imp-paste" rows="6" style="width:100%;font:inherit;font-size:13px;border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--panel)" placeholder="Paste the list here, including the heading row"></textarea>
      <div class="row"><button class="btn primary" type="button" data-imp="parse">Next: check columns</button><span class="note" style="color:var(--crit)">${esc(I.err)}</span></div>`
    : `<p class="note" style="margin:0">Match the list’s columns to what they mean. Leave anything the list doesn’t have as “Not in list”.</p>
      ${I.sheets?.length > 1 ? `<div class="row"><label class="pf"><span>Sheet</span><select id="imp-sheet">${I.sheets.map((x, i) => `<option value="${i}"${i === I.sheet ? ' selected' : ''}>${esc(String(x.name).slice(0, 40))} (${plural(x.rows.filter(r => r.some(c => String(c ?? '').trim())).length, 'row')})</option>`).join('')}</select></label><span class="note">This file has ${I.sheets.length} sheets.</span></div>` : ''}
      <div class="row"><label class="checks"><input type="checkbox" id="imp-hashead"${I.header >= 0 ? ' checked' : ''}> The list has a heading row</label>${I.header >= 0 ? `<label class="pf"><span>Heading row</span><input id="imp-hrow" class="n" type="number" min="1" max="${I.rows.length}" value="${I.header + 1}"></label>` : ''}</div>
      <div class="mapgrid">${AV_FIELDS.map(([k, l]) => `<label><span>${l}</span><select data-impmap="${k}"><option value="">Not in list</option>${cols}</select></label>`).join('')}</div>
      <div style="overflow-x:auto"><table class="sched preview"><thead><tr><th>Botanical name</th><th>Common</th><th>Pot size</th><th>Flowering group</th><th class="n">Price</th><th>Stock</th><th>Code</th><th>Flower colour</th><th>Flowering</th></tr></thead><tbody>${items.slice(0, 8).map(it => `<tr><td><i>${esc(it.b)}</i>${it.cv ? ` ‘${esc(it.cv)}’` : ''}</td><td>${esc(it.c)}</td><td>${esc(it.sz)}</td><td>${esc(it.fg)}</td><td class="n">${it.pr != null ? money(it.pr) : ''}</td><td>${esc(it.st)}</td><td>${esc(it.code)}</td><td>${colourOf(it.fc) ? `<span class="fdot" style="background:${colourOf(it.fc)[1]}"></span>${esc(colourOf(it.fc)[0])}` : esc(it.fc || '')}</td><td>${it.fm ? monthRange(it.fm) : ''}</td></tr>`).join('') || '<tr><td class="empty" colspan="9">No plant lines found with these columns.</td></tr>'}</tbody></table></div>
      <div class="row"><button class="btn" type="button" data-imp="back">Back</button><button class="btn primary" type="button" data-imp="save"${items.length ? '' : ' disabled'}>Save ${items.length.toLocaleString('en-GB')} lines</button><span class="note" style="color:var(--crit)">${esc(I.err)}</span></div>`}`;
  if (I.rows) for (const sel of el.querySelectorAll('[data-impmap]')) sel.value = I.map[sel.dataset.impmap] ?? '';
}
$('importBody').addEventListener('input', e => {
  const I = AV.imp; if (!I) return; const t = e.target;
  if (t.id === 'imp-sup') I.supplier = t.value;
  else if (t.id === 'imp-name') I.name = t.value;
  else if (t.dataset.impmap) { I.map[t.dataset.impmap] = t.value === '' ? null : +t.value; renderImport(); }
  else if (t.id === 'imp-hashead') { I.header = t.checked ? Math.max(0, guessHeader(I.rows)) : -1; I.map = guessMap(I.header >= 0 ? I.rows[I.header] : I.rows[0].map(() => ''), I.rows.slice(I.header + 1)); renderImport(); }
  else if (t.id === 'imp-sheet') { const x = I.sheets[+t.value]; if (x && !useRows(I, x.rows)) I.err = 'That sheet has no rows.'; else I.err = ''; I.sheet = +t.value; renderImport(); }
  else if (t.id === 'imp-hrow') { I.header = clamp(Math.round(num(t.value, 1)) - 1, 0, I.rows.length - 1); I.map = guessMap(I.rows[I.header], I.rows.slice(I.header + 1)); renderImport(); }
});
$('importBody').addEventListener('click', async e => {
  const b = e.target.closest('[data-imp]'); if (!b || !AV.imp) return;
  const I = AV.imp, act = b.dataset.imp;
  if (act === 'cancel') { closeImport(); return; }
  if (act === 'back') { I.rows = null; I.err = ''; renderImport(); return; }
  if (act === 'parse') {
    I.err = '';
    try {
      const f = $('imp-file').files?.[0], pasted = $('imp-paste').value;
      const rows = (f ? await parseSheetFile(f) : pasted.trim() ? parseDelimited(pasted) : null);
      if (!rows) { I.err = 'Choose a file or paste the list first.'; renderImport(); return; }
      I.sheets = rows.sheets || null; I.sheet = rows.sheet || 0;
      if (!useRows(I, rows) && !(I.sheets?.length > 1)) { I.rows = null; I.err = 'That file has no rows.'; renderImport(); return; }
      if (!I.rows) { const i = I.sheets.findIndex(x => useRows(I, x.rows)); if (i < 0) { I.rows = null; I.err = 'That file has no rows.'; renderImport(); return; } I.sheet = i; }
      if (!I.supplier && f) I.supplier = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\b(availability|stock|list|price ?list)\b/ig, '').trim();
    } catch (err) { I.rows = null; I.err = err?.message || 'That file could not be read.'; }
    renderImport(); return;
  }
  if (act === 'save') {
    const items = rowsToItems(I);
    if (!I.supplier.trim()) { I.err = 'Give the supplier’s name, so plants you add record who they’re from.'; renderImport(); return; }
    b.disabled = true; b.textContent = 'Saving…';
    const meta = { supplier: I.supplier.trim(), name: I.name.trim() || monthYear(), importedAt: Date.now(), count: items.length };
    const id = uid();
    try {
      if (S.online) {
        const CH = 400;
        for (let n = 0, c = 0; n < items.length; n += CH, c++) await S.db.doc(`availability/${id}/chunks/${c}`).set({ items: items.slice(n, n + CH) });
        await S.db.doc('availability/' + id).set(meta);
      } else { AV.lists.push({ id, ...meta, local: items }); }
      if (S.online && !AV.lists.some(x => x.id === id)) AV.lists.push({ id, ...meta });   // shown straight away, before the stored lists are read again
      AV.listId = id; store.set('gpm.avlist', id); AV.loadedFor = ''; AV.sel.clear();
      closeImport(); await renderAvailability();
    } catch (err) { b.disabled = false; b.textContent = 'Save'; I.err = err?.code === 'quota_exceeded' ? 'Storage is full. Delete an old availability list first.' : 'Couldn’t save: ' + (err?.message || 'try again'); renderImport(); }
  }
});
$('importModal').addEventListener('click', e => { if (e.target.id === 'importModal') nudgeModal(e.target); });
async function renderAvailability() {
  const L = $('avList');
  L.innerHTML = AV.lists.length ? AV.lists.slice().sort((a, b) => b.importedAt - a.importedAt).map(l => `<option value="${l.id}"${l.id === AV.listId ? ' selected' : ''}>${esc(l.supplier)} · ${esc(l.name)} (${(l.count || 0).toLocaleString('en-GB')})</option>`).join('') : '<option value="">No lists imported yet</option>';
  if (!curList() && AV.lists.length) { AV.listId = L.value; }
  L.disabled = !AV.lists.length; $('avDelete').disabled = !AV.lists.length; $('avDelete').textContent = AV.delArm ? 'Click again to delete' : 'Delete list';
  $('avFilters').hidden = !AV.lists.length;
  const ls = $('avLayer'); if (!ls.options.length) ls.innerHTML = '<option value="" selected>Automatic</option>' + Object.entries(ROLES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
  const l = curList();
  if (!l) { $('avTable').innerHTML = `<tbody><tr><td class="empty">${S.loaded ? 'Import a supplier’s availability list (Excel, CSV or pasted rows) to browse it here.' : 'Loading…'}</td></tr></tbody>`; $('avInfo').textContent = ''; $('avBar').hidden = true; return; }
  await loadListItems();
  if (AV.loadedFor !== l.id) return;
  $('avInfo').textContent = `Imported ${new Date(l.importedAt).toLocaleDateString('en-GB')} · ${AV.items.length.toLocaleString('en-GB')} lines`;
  const q = AV.q.trim().toLowerCase();
  const rows = AV.items.map(it => ({ it, mine: myPlantFor(it, l.supplier) }))
    .filter(({ it, mine }) => (!AV.show || (AV.show === 'mine') === !!mine) && (!q || [it.b, it.cv, it.c, it.sz, it.code].join(' ').toLowerCase().includes(q)));
  const shown = rows.slice(0, 400);
  const allOn = shown.length && shown.every(r => AV.sel.has(r.it.id));
  $('avTable').innerHTML = !rows.length ? '<tbody><tr><td class="empty">No lines match.</td></tr></tbody>'
    : `<thead><tr><th class="ck"><input type="checkbox" id="avAll" aria-label="Select all shown"${allOn ? ' checked' : ''}></th><th>Plant</th><th>Pot size</th><th>Flowering group</th><th>Code</th><th>Stock</th><th class="n">Price</th><th></th></tr></thead><tbody>${shown.map(({ it, mine }) => `<tr>
      <td class="ck"><input type="checkbox" data-av="${it.id}"${AV.sel.has(it.id) ? ' checked' : ''} aria-label="Select ${esc(it.b)}"></td>
      <td><i>${esc(it.b)}</i>${it.cv ? ` ‘${esc(it.cv)}’` : ''}${it.c ? `<span class="cn"> · ${esc(it.c)}</span>` : ''}</td><td>${esc(it.sz)}</td><td>${esc(it.fg || '')}</td><td>${esc(it.code)}</td><td>${esc(it.st)}</td>
      <td class="n">${it.pr != null ? money(it.pr) : ''}</td>
      <td>${mine && !sameSize(mine, it) ? `<span class="mine-tag" title="${esc(mine.common || mine.botanical)}, ${esc(mine.supply)}">In my plants · new pot size</span>` : mine ? `<span class="mine-tag" title="${esc(mine.common || mine.botanical)}${mine.cost != null && it.pr != null && Math.abs(num(mine.cost) - it.pr) > 0.004 ? ' · your price ' + money(num(mine.cost)) : ''}">In my plants${mine.cost != null && it.pr != null && Math.abs(num(mine.cost) - it.pr) > 0.004 ? ' · price differs' : ''}</span>` : !pfafFind(splitCv(it.b, it.cv).b) ? `<button class="btn sm quiet" type="button" data-avpfaf="${esc(String(it.b).split(/\s+/)[0])}" title="Not in Plants For A Future under this name">Find in PFAF</button>` : ''}</td></tr>`).join('')}</tbody>
      ${rows.length > shown.length ? `<tfoot><tr><td colspan="8" class="note" style="font-weight:400">Showing 400 of ${rows.length.toLocaleString('en-GB')} lines. Search to narrow the list.</td></tr></tfoot>` : ''}`;
  renderAvBar();
}
function renderAvBar() {
  const n = AV.sel.size;
  $('avBar').hidden = !n && !AV.busy;
  $('avSelN').textContent = `${n} selected`;
  $('avAdd').disabled = AV.busy || !n; $('avClear').disabled = AV.busy;
  $('avToGardenL').hidden = !S.g; $('avToGardenN').textContent = S.g ? `Add to ${S.g.name}` : '';
}
$('dbTabMine').addEventListener('click', () => { DB.view = 'mine'; showDbView(); });
$('dbTabAvail').addEventListener('click', () => { DB.view = 'avail'; showDbView(); });
/* one Add plants menu for every way in: a species, a pasted list, the Plants For A Future list, a nursery's list */
function closeDbAddMenu() { $('dbAddMenu').hidden = true; $('dbAddMenuBtn').setAttribute('aria-expanded', 'false'); }
$('dbAddMenuBtn').addEventListener('click', e => { e.stopPropagation(); const open = $('dbAddMenu').hidden; $('dbAddMenu').hidden = !open; $('dbAddMenuBtn').setAttribute('aria-expanded', String(open)); });
$('dbAddMenu').addEventListener('click', e => { if (e.target.closest('.mi')) closeDbAddMenu(); });
document.addEventListener('pointerdown', e => { if (!$('dbAddMenu').hidden && !e.target.closest('#dbAddMenu, #dbAddMenuBtn')) closeDbAddMenu(); });
$('dbImportBtn').addEventListener('click', () => $('dbTabAvail').click());
function showDbView() {
  const av = DB.view === 'avail';
  $('dbMine').hidden = av; $('dbAvail').hidden = !av;
  $('dbTabMine').setAttribute('aria-pressed', !av); $('dbTabAvail').setAttribute('aria-pressed', av);
  if (av) renderAvailability(); else renderDatabase();
}
$('avList').addEventListener('change', e => { AV.listId = e.target.value; store.set('gpm.avlist', AV.listId); AV.sel.clear(); AV.delArm = false; renderAvailability(); });
$('avSearch').addEventListener('input', e => { AV.q = e.target.value; renderAvailability(); });
$('avShow').addEventListener('change', e => { AV.show = e.target.value; renderAvailability(); });
$('avImport').addEventListener('click', openImport);
$('avSum').addEventListener('click', e => {
  const b = e.target.closest('[data-avsum]'); if (!b) return;
  if (b.dataset.avsum === 'check') { DB.layer = '__check'; DB.view = 'mine'; showDbView(); $('dbLayer').value = '__check'; }
  $('avSum').hidden = true;
});
$('avClear').addEventListener('click', () => { AV.sel.clear(); renderAvailability(); });
$('avTable').addEventListener('click', e => { const b = e.target.closest('[data-avpfaf]'); if (b) openPfaf(b.dataset.avpfaf); });
$('avTable').addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'avAll') { for (const cb of $('avTable').querySelectorAll('[data-av]')) { cb.checked = t.checked; if (t.checked) AV.sel.add(cb.dataset.av); else AV.sel.delete(cb.dataset.av); } renderAvBar(); return; }
  if (t.dataset.av) { if (t.checked) AV.sel.add(t.dataset.av); else AV.sel.delete(t.dataset.av); renderAvBar(); }
});
$('avDelete').addEventListener('click', async () => {
  const l = curList(); if (!l) return;
  if (!AV.delArm) { AV.delArm = true; renderAvailability(); setTimeout(() => { if (AV.delArm) { AV.delArm = false; renderAvailability(); } }, 4000); return; }
  AV.delArm = false;
  try {
    if (!l.local && S.online) { const ch = await S.db.collection('availability/' + l.id + '/chunks').get(); for (const d of ch.docs) await S.db.doc(`availability/${l.id}/chunks/${d.id}`).delete(); await S.db.doc('availability/' + l.id).delete(); }
    AV.lists = AV.lists.filter(x => x.id !== l.id); AV.listId = AV.lists[0]?.id || ''; AV.loadedFor = ''; AV.sel.clear();
    renderAvailability();
  } catch (e) { $('avInfo').textContent = 'Couldn’t delete: ' + (e?.message || ''); }
});
$('avAdd').addEventListener('click', async () => {
  const l = curList(); if (!l || !AV.sel.size || AV.busy) return;
  const items = AV.items.filter(it => AV.sel.has(it.id)); if (!items.length) return;
  AV.busy = true; renderAvBar();
  const layerPick = ROLES[$('avLayer').value] ? $('avLayer').value : '', pfafMine = $('avPfaf').checked, toGarden = !!S.g && $('avToGarden').checked;
  let added = 0, updated = 0, sized = 0, failed = 0; const changes = [], ids = [], report = [];
  for (let n = 0; n < items.length; n++) {
    const it = items[n], mine = myPlantFor(it, l.supplier);
    $('avProgress').textContent = `Saving ${n + 1} of ${items.length}…`;
    const sp = splitCv(it.b, it.cv);   // lists imported before cultivars were kept apart have them in the name
    const base = mine ? JSON.parse(JSON.stringify(mine)) : { common: it.c || '', botanical: sp.b, cultivar: sp.cv, role: 'herbaceous', light: [], moisture: [] };
    delete base.id;
    const got = [], check = new Set(base.check || []), r = pfafFind(sp.b);
    if (mine) { const x = splitCv(base.botanical, base.cultivar); base.botanical = x.b; if (x.cv) base.cultivar = x.cv; }   // a cultivar once kept in the name goes to its own field
    else {   // a new species is filled in from Plants For A Future: its layer, size, months and foliage
      if (r) { base._new = true; got.push(...pfafFill(base, r)); delete base._new; } else { base.role = pfafGenusLayer(sp.b) || 'herbaceous'; check.add('Not in Plants For A Future: check its layer, size and months'); }
      if (layerPick) base.role = layerPick;
    }
    const fill = (k, v) => { if (v != null && v !== '' && (base[k] == null || base[k] === '' || !mine)) base[k] = v; };
    base.botanical = base.botanical || sp.b;
    fill('cultivar', sp.cv);
    fill('common', it.c);
    if (!mine && !base.common) base.common = sp.b;
    /* the same pot size updates the price; another pot size is kept beside it, to pick in the species form */
    const other = mine && !!normName(base.supply) && normName(base.supply) !== normName(it.sz);
    if (other) { base.sizes = [...(base.sizes || []).filter(x => normName(x.supply) !== normName(it.sz)), { supply: it.sz || '', cost: it.pr ?? null, code: it.code || '' }]; sized++; }
    else {
      base.supply = it.sz || base.supply || '';
      if (it.pr != null) base.cost = it.pr;
      base.source = { list: l.id, listName: `${l.supplier} · ${l.name}`, code: it.code || '', stock: it.st || '', checkedAt: Date.now() };
    }
    base.supplier = l.supplier;
    fill('floweringGroup', it.fg);
    fill('height', it.h); fill('spread', it.sp);
    if (it.fm && (!mine || !base.flowerFrom)) [base.flowerFrom, base.flowerTo] = it.fm;
    const fc = colourOf(it.fc); if (fc && (!mine || !base.flowerColor)) { base.flowerColor = fc[1]; base.flowerColorName = fc[0]; }
    if (mine && pfafMine && r) got.push(...pfafFill(base, r));   // only the blanks of a plant I already have
    if (!base.flowerColor && interestOf(base) === 'flowers') {
      const gc = colourGuess(base.cultivar, base.botanical);
      if (gc) { base.flowerColor = gc[1]; base.flowerColorName = gc[0]; got.push('flower colour (a guess)'); check.add(`Flower colour guessed from the name “${gc[2]}”`); }
    }
    if (got.some(x => /^spread \(estimated/.test(x))) check.add('Spread estimated from its height');
    if (!(num(base.spread) > 0)) base.spread = 0.5;
    if (check.size) base.check = [...check]; else delete base.check;
    const id = mine?.id || uid();
    try {
      if (S.online) await S.db.doc('plants/' + id).set(base);
      changes.push({ id, before: mine ? { ...mine } : null, after: { id, ...base } });
      upsertPlant({ id, ...base }); ids.push(id);
      if (mine) updated++; else added++;
      report.push({ name: `<i>${esc(base.botanical)}</i>${base.cultivar ? ` ‘${esc(base.cultivar)}’` : ''}${other ? ` (${esc(it.sz || 'another size')})` : ''}`, got: got.filter(x => x !== 'flower colour (a guess)' && x !== 'common name'), check: [...check].filter(x => !(mine?.check || []).includes(x)) });
    } catch { failed++; }
  }
  /* the open garden gets them in its plant library, undone with the plants in one step */
  let inGarden = 0; const gBefore = toGarden ? JSON.stringify(S.g) : null;
  if (toGarden) { const have = libIds(), add = [...new Set(ids)].filter(id => !have.has(id)); if (add.length) { S.g.palette = [...new Set([...(S.g.palette || [...have]), ...add])]; inGarden = add.length; saveGarden(); } }
  if (changes.length || inGarden) pushHistory({ plants: changes, ...(inGarden ? { garden: { id: S.g.id, before: gBefore, after: JSON.stringify(S.g) } } : {}) });
  AV.busy = false; AV.sel.clear();
  $('avProgress').textContent = '';
  const filled = report.filter(x => x.got.length), toCheck = report.filter(x => x.check.length), list = (xs, f) => `<ul>${xs.slice(0, 12).map(f).join('')}${xs.length > 12 ? `<li>and ${xs.length - 12} more</li>` : ''}</ul>`;
  $('avSum').innerHTML = `<div class="avsum-h"><b>${[added && plural(added, 'plant') + ' added', updated && plural(updated, 'plant') + ' updated', failed && `${failed} couldn’t be saved`].filter(Boolean).join(', ') || 'Nothing changed'}.</b>
      <span>${[sized && `${plural(sized, 'other pot size')} kept on ${sized === 1 ? 'its' : 'their'} species`, inGarden && `${inGarden} added to ${esc(S.g.name)}`].filter(Boolean).join('; ')}${sized || inGarden ? '.' : ''} Find them under My plants.</span>
      <button class="btn sm" type="button" data-avsum="close">Dismiss</button></div>
    ${filled.length ? `<p>Filled in from Plants For A Future:</p>${list(filled, x => `<li>${x.name}: ${esc(x.got.join(', '))}</li>`)}` : ''}
    ${toCheck.length ? `<p>Still to check:</p>${list(toCheck, x => `<li>${x.name}: ${esc(x.check.join('; '))}</li>`)}<button class="btn sm" type="button" data-avsum="check">Show the plants to check</button>` : ''}`;
  $('avSum').hidden = false;
  renderAvailability(); renderLibrary();
  setTimeout(() => { if (!AV.busy && !AV.sel.size) $('avBar').hidden = true; }, 6000);
});
function renderDbBar() {
  const n = DB.sel.size; $('dbBar').hidden = !n && !$('dbBarMsg').textContent;
  $('dbSelN').textContent = `${n} selected`;
  $('dbSelRemove').textContent = DB.arm ? `Click again to remove ${n}` : 'Remove selected';
  $('dbSelRemove').disabled = !n; $('dbSelClear').disabled = !n; $('dbEdit').disabled = !n;
  $('dbToGarden').disabled = !n || !S.g; $('dbToGarden').title = S.g ? `Add the ticked species to ${S.g.name}’s plant library` : 'Open a garden first';
}
/* ---------- edit several species together: values they all share show, mixed ones stay as they are unless changed ---------- */
const BATCH = { ids: [], pick: new Set(), set: {}, msg: '' };
const BATCH_F = {
  role: { label: 'Layer', opts: () => ROLES },
  height: { label: 'Height', unit: 'm', num: [0, 120, 0.1] },
  spread: { label: 'Spread', unit: 'm', num: [0.05, 60, 0.1] },
  potSpread: { label: 'Spread as planted', unit: 'm', num: [0.05, 60, 0.05] },
  kind: { label: 'Interest', get: interestOf, opts: () => Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, v[0]])) },
  flowerFrom: { label: 'From', opts: () => Object.fromEntries(MONTH_NAMES.map((m, i) => [String(i + 1), m])), blank: 'No months' },
  flowerTo: { label: 'To', opts: () => Object.fromEntries(MONTH_NAMES.map((m, i) => [String(i + 1), m])), blank: 'No months' },
  flowerColor: { label: 'Colour', get: p => (p.planColor || p.flowerColor || '').toLowerCase(), opts: () => Object.fromEntries(FLOWER_COLOURS.map(([n, h]) => [h.toLowerCase(), n])), blank: 'Not set' },
  foliage: { label: 'Foliage', opts: () => FOLIAGE, blank: 'Not set' },
  floweringGroup: { label: 'Flowering group' },
  supplier: { label: 'Supplier' },
  supply: { label: 'Pot size' },
  cost: { label: 'Price', num: [0, 1e6, 0.01] },
  planColor: { label: 'Plan colour', colour: true, get: p => (p.planColor || '').toLowerCase() },
  planPattern: { label: 'Plan pattern', get: p => p.planPattern || '', opts: () => PATTERNS, blank: 'Automatic' },
};
const BATCH_GROUPS = [['Layer and size', ['role', 'height', 'spread', 'potSpread']], ['Interest', ['kind', 'foliage', 'months', 'flowerColor']], ['Supply', ['floweringGroup', 'supplier', 'supply', 'cost']], ['On the plan', ['planPattern']]];
const batchPicked = () => BATCH.ids.filter(id => BATCH.pick.has(id)).map(plantById).filter(Boolean);
const batchVals = (f, ps) => ps.map(p => String(BATCH_F[f].get ? BATCH_F[f].get(p) : p[f] ?? ''));
/* the months, as the species form's slider: mixed months stay as they are until a handle is moved */
function batchMonthsState(ps) {
  if ('flowerFrom' in BATCH.set) return { f: +BATCH.set.flowerFrom || 0, t: +BATCH.set.flowerTo || 0, touched: true };
  const ff = batchVals('flowerFrom', ps), ft = batchVals('flowerTo', ps);
  if (ff.some(v => v !== ff[0]) || ft.some(v => v !== ft[0])) return { mixed: true };
  return { f: +ff[0] || 0, t: +ft[0] || +ff[0] || 0 };
}
function batchMonths(ps) {
  const st = batchMonthsState(ps), mixed = !!st.mixed, ps0 = mixed ? ps.find(p => p.flowerFrom) : null;
  const f = st.f || ps0?.flowerFrom || 6, t = st.t || ps0?.flowerTo || ps0?.flowerFrom || 8;
  return `<div class="field bf wide${st.touched ? ' on' : ''}" style="align-items:start"><span style="padding-top:4px">Months</span><div class="mslider" id="bmsl">
    <div class="mcells">${MONTHS.map((m, i) => `<span data-m="${i + 1}"></span>`).join('')}</div>
    <input type="range" id="bf-ff" min="1" max="12" step="1" value="${f}" data-bm="from" aria-label="Months from">
    <input type="range" id="bf-ft" min="1" max="12" step="1" value="${t}" data-bm="to" aria-label="Months to">
    <div class="mlabels">${MONTHS.map(m => `<span>${m[0]}</span>`).join('')}</div>
    <div class="mrow"><span id="bmsl-txt"></span><span class="row" style="gap:10px">${st.touched && batchMonthsMixed(ps) ? '<button class="btn sm quiet" type="button" data-bact="monthsAsIs">Leave as they were</button>' : ''}<label class="checks"><input type="checkbox" id="bf-nofl" data-bm="none"${!mixed && !st.f ? ' checked' : ''}> No months</label></span></div>
  </div></div>`;
}
function batchMonthsMixed(ps) { const ff = batchVals('flowerFrom', ps), ft = batchVals('flowerTo', ps); return ff.some(v => v !== ff[0]) || ft.some(v => v !== ft[0]); }
function paintBatchMonths() {
  const box = $('bmsl'); if (!box) return;
  const st = batchMonthsState(batchPicked()), ms = st.mixed ? [] : flowerMonths({ flowerFrom: st.f, flowerTo: st.t });
  box.classList.toggle('off', !!st.mixed || !st.f);
  for (const c of box.querySelectorAll('[data-m]')) c.classList.toggle('in', ms.includes(+c.dataset.m));
  $('bmsl-txt').textContent = st.mixed ? 'Mixed: left as they are unless you move a handle' : !st.f ? 'No months set' : ms.length === 12 ? 'All year' : `${MONTHS[st.f - 1]} – ${MONTHS[(st.t || st.f) - 1]}${st.t && st.t < st.f ? ' · over new year' : ''}`;
}
/* the colour, as the species form's swatches, with a custom colour beside them */
function batchColourVal(ps) {
  if ('flowerColor' in BATCH.set) return BATCH.set.flowerColor;
  const vals = batchVals('flowerColor', ps); return vals.some(v => v !== vals[0]) ? null : vals[0] ?? '';
}
function batchColour(ps) {
  const v = batchColourVal(ps), touched = 'flowerColor' in BATCH.set;
  return `<div class="field bf wide${touched ? ' on' : ''}" style="align-items:start"><span style="padding-top:4px">Colour</span><div style="display:flex;flex-direction:column;gap:8px">
    <div class="swatches" role="group" aria-label="Colour">${FLOWER_COLOURS.map(([n, h]) => `<button type="button" data-bcolor="${h.toLowerCase()}" title="${n}" aria-label="${n}" aria-pressed="${v === h.toLowerCase()}" style="background:${h}"></button>`).join('')}</div>
    <div class="colrow"><label style="display:inline-flex;gap:6px;align-items:center">Custom <input type="color" id="bf-flowerColor" data-bf="flowerColor" value="${esc(v || '#c9a7d9')}"></label><span id="bf-colName"></span>
      ${v !== '' ? '<button class="btn sm" type="button" data-bact="colClear">Clear</button>' : ''}${touched && batchColourMixed(ps) ? '<button class="btn sm quiet" type="button" data-bact="colAsIs">Leave as they were</button>' : ''}</div>
  </div></div>`;
}
function batchColourMixed(ps) { const vals = batchVals('flowerColor', ps); return vals.some(v => v !== vals[0]); }
function paintBatchColour() {
  const v = batchColourVal(batchPicked()), el = $('bf-colName'); if (!el) return;
  for (const b of $('batchBody').querySelectorAll('[data-bcolor]')) b.setAttribute('aria-pressed', v === b.dataset.bcolor);
  const named = FLOWER_COLOURS.find(c => c[1].toLowerCase() === v);
  el.innerHTML = v === null ? 'Mixed: left as they are unless you pick one' : v === '' ? 'No colour chosen' : `<span class="fdot" style="background:${esc(v)}"></span>${esc(named ? named[0] : 'Custom colour')}`;
}
function batchField(f, ps) {
  if (f === 'months') return batchMonths(ps);
  if (f === 'flowerColor') return batchColour(ps);
  const d = BATCH_F[f], vals = batchVals(f, ps), mixed = vals.some(v => v !== vals[0]), touched = f in BATCH.set;
  const v = touched ? BATCH.set[f] : mixed ? null : vals[0] ?? '';
  const lab = d.label + (d.unit ? ` (${d.unit})` : f === 'cost' ? ` (${esc(S.prefs.currency || '£')})` : '');
  let ctl;
  if (d.opts) {
    const o = d.opts();
    ctl = `<select id="bf-${f}" data-bf="${f}">${v === null ? '<option value="__mixed" selected>Mixed — leave as is</option>' : ''}${d.blank ? `<option value=""${v === '' ? ' selected' : ''}>${d.blank}</option>` : ''}${v && !(v in o) ? `<option value="${esc(v)}" selected>${esc(f === 'flowerColor' ? 'Own colour' : v)}</option>` : ''}${Object.entries(o).map(([k, l]) => `<option value="${k}"${k === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  } else if (d.colour) {   /* a colour can't be blank or mixed: the swatch shows the first species' colour and the note says what it stands for */
    const show = v || speciesStyle(ps[0] || {}).col;
    ctl = `<span class="row" style="flex-wrap:nowrap;gap:6px"><input id="bf-${f}" data-bf="${f}" type="color" value="${esc(show)}" style="width:40px;height:26px;padding:1px">
      <span class="note">${v === null ? 'Mixed' : v === '' ? 'Automatic' : 'Own colour'}</span>${v !== '' ? `<button class="btn sm quiet" type="button" data-bact="autocol" title="Each species goes back to its automatic colour">Automatic</button>` : ''}</span>`;
  } else ctl = `<input id="bf-${f}" data-bf="${f}" type="${d.num ? 'number' : 'text'}"${d.num ? ` min="${d.num[0]}" max="${d.num[1]}" step="${d.num[2]}"` : ''} value="${esc(v ?? '')}" placeholder="${v === null ? 'Mixed — leave as is' : ''}" data-mixed="${v === null && !touched ? 1 : ''}">`;
  return `<label class="field bf${touched ? ' on' : ''}"><span>${lab}</span>${ctl}</label>`;
}
function renderBatch() {
  const ps = batchPicked(), n = ps.length, all = BATCH.ids.map(plantById).filter(Boolean);
  $('batchBody').innerHTML = `<h2 id="batchH">Edit several species</h2>
    <p class="note" style="margin:0">Changes go to the species themselves, so every plan using them follows. A value all the ticked species share is shown; a <b>Mixed</b> field is left as it is unless you change it. Only the fields you change are applied.</p>
    <div class="bt-h"><b>${n} of ${all.length} species ticked</b>${all.length > 1 ? '<button class="btn sm" type="button" data-bact="all">All</button><button class="btn sm" type="button" data-bact="none">None</button>' : ''}</div>
    <div class="bt-list" role="group" aria-label="Species to change">${all.map(p => `<label class="checks"><input type="checkbox" data-bpick="${p.id}"${BATCH.pick.has(p.id) ? ' checked' : ''}> <span>${plantSwatch(p, 12)}${esc(withCultivar(p.common || '', p) || p.botanical || 'Unnamed')}${p.botanical ? ` <i>${esc(p.botanical)}</i>` : ''}</span></label>`).join('')}</div>
    ${BATCH_GROUPS.map(([h, fs]) => `<h3 class="bt-g">${h}</h3><div class="bt-fs">${fs.map(f => batchField(f, ps)).join('')}</div>`).join('')}
    <p class="note" id="batchMsg" role="status" style="margin:0">${esc(BATCH.msg)}</p>
    <div class="row" style="justify-content:flex-end;flex-wrap:wrap;gap:8px"><button class="btn" type="button" data-bact="pfaf"${n ? '' : ' disabled'} title="Fill only the empty height, spread, months and foliage of the ticked species from Plants For A Future">Fill blanks from PFAF</button><span class="spacer"></span><button class="btn" type="button" data-bact="close">Close</button><button class="btn primary" type="button" data-bact="apply" id="batchApply"${n ? '' : ' disabled'}>Apply to ${n} species</button></div>`;
  paintBatchMonths(); paintBatchColour();
}
function openSpeciesBatch(ids, pick) {
  BATCH.ids = [...new Set(ids)].filter(id => plantById(id)).sort((a, b) => (plantById(a).common || '').localeCompare(plantById(b).common || ''));
  BATCH.pick = new Set(pick || BATCH.ids); BATCH.set = {}; BATCH.msg = '';
  renderBatch(); $('batchModal').hidden = false; setTimeout(() => $('batchBody').querySelector('[data-bf]')?.focus(), 0);
}
function closeBatch() { $('batchModal').hidden = true; }
/* an area's plant list, in its own window: one undo step for everything changed while it's open */
const LST = { id: null, cp: false };
const lstBed = () => beds().find(b => b.id === LST.id);
function openList(id, back = false) { if (!back || LST.sid !== id) LST.cp = false; LST.id = LST.sid = id;   /* back from Add plants: still the same undo step */ renderList(); $('listModal').hidden = false; setTimeout(() => $('lst-add')?.focus(), 0); }
function closeList() { $('listModal').hidden = true; LST.id = null; renderAll(); }
function listChanged() { if (!LST.cp) { checkpoint(); LST.cp = true; } }
function renderList() {
  const b = lstBed(); if (!b) { closeList(); return; }
  const focus = document.activeElement?.closest('#listBody') ? (document.activeElement.id || document.activeElement.dataset.lf) : null;
  const items = listItems(b), steps = seqSteps(b), L = areaLength(b), mix = listMixTotal(b), name = (b.name || '').trim() || (areaKind(b) === 'guild' ? guildName(b) : areaDefault(b));
  $('listBody').innerHTML = `<div class="card-h"><h2 id="listH">Plant list · ${esc(name)}</h2><button class="btn sm primary" type="button" data-lst="close">Done</button></div>
    <p class="note" style="margin:0">Plants for this area that aren’t placed one by one on the plan. They’re counted in the schedule and listed under “${esc(name)}” in the presentation. Type how many of each, or give each a share of a mix and set the spacing: the numbers are worked out from its length, about ${L.toFixed(1)} m.</p>
    <div class="row" style="gap:16px"><label class="pf"><span>Plants per metre</span><input id="lst-per" data-lf="per" class="n" type="number" min="0" max="50" step="0.5" value="${num(b.listPer, 0) || ''}" placeholder="–"></label>
      <label class="pf"><span>Rows</span><input id="lst-rows" data-lf="rows" class="n" type="number" min="1" max="6" step="1" value="${listRowsOf(b)}"></label>
      <span class="pv">${seqCounts(b, new Set(items.map(r => r.pid))).size ? 'Counted from the planting order below' : mix ? `${mix} plants in the mix` : 'No spacing: type the numbers, or set a planting order'}</span></div>
    ${items.length ? `<table class="sched"><thead><tr><th>Plant</th><th class="n">Mix %</th><th class="n">Qty</th><th></th></tr></thead><tbody>${items.map((r, i) => `<tr><td><span class="sgrip" data-spid="${esc(r.pid)}" title="Drag into the planting order below">⋮⋮</span>${plantSwatch(r.p, 12)} ${esc(withCultivar(r.p.common || r.p.botanical || 'Plant', r.p))} <i class="note">${esc(r.p.botanical || '')}</i></td>
      <td class="n"><input data-lpct="${i}" data-lf="pct${i}" id="lst-pct${i}" class="n" type="number" min="0" max="100" step="1" value="${r.pct || ''}" placeholder="–" aria-label="Share of the mix, per cent" style="width:4.5em"></td>
      <td class="n"><input data-lqty="${i}" data-lf="qty${i}" id="lst-qty${i}" class="n" type="number" min="0" max="100000" step="1" value="${r.set ? r.qty : ''}" placeholder="${r.auto || 0}" aria-label="How many" style="width:5.5em"></td>
      <td><button class="btn sm quiet" type="button" data-ldel="${i}" aria-label="Take ${esc(r.p.common || 'it')} off the list">Remove</button></td></tr>`).join('')}</tbody>
      <tfoot><tr><td><b>Total</b></td><td></td><td class="n"><b>${listTotal(b)}</b></td><td></td></tr></tfoot></table>` : '<p class="note" style="margin:0">Nothing on the list yet.</p>'}
    <div class="row"><button class="btn sm" type="button" id="lst-add" data-lf="add">Add plants…</button></div>
    <p class="note" style="margin:0">A typed quantity overrides the worked-out one. Clear it to go back. With a planting order, each plant is counted from it: each time it appears in the order is one plant.</p>
    ${items.length ? `<h3 style="margin:6px 0 0">Planting order</h3>
    <p class="note" style="margin:0">The order the plants go in along the line, with any gaps, such as a gateway or room for a tree later. It’s shown with the list in the schedule and presentation.</p>
    <ol class="seqlist" id="seqList">${steps.length ? '' : '<li class="sempty">Drag plants here from the list above</li>'}${steps.map((x, i) => `<li data-si="${i}"><span><span class="sgrip" data-sgrip tabindex="0" role="button" aria-label="Drag to move, or use the arrow keys" title="Drag to move">⋮⋮</span>${x.gap > 0 ? `<span class="pv">Gap</span><input data-sgap="${i}" data-lf="sgap${i}" id="seq-gap${i}" class="n" type="number" min="0.1" max="100" step="0.1" value="${+(+x.gap).toFixed(2)}" aria-label="Gap in metres" style="width:5em"><span class="pv">m</span>` : (p => `${plantSwatch(p, 12)} ${esc(withCultivar(p.common || p.botanical || 'Plant', p))}`)(plantById(x.pid))}
      <button class="btn sm quiet" type="button" data-sdel="${i}">Remove</button></span></li>`).join('')}</ol>
    <div class="row"><select id="seq-add" data-lf="seqadd" aria-label="Add the next plant in the order"><option value="">Add the next plant…</option>${items.map(r => `<option value="${r.pid}">${esc(withCultivar(r.p.common || r.p.botanical || 'Plant', r.p))}</option>`).join('')}</select>
      <button class="btn sm" type="button" data-sgapadd="1">Add a gap</button>
      <label class="checks"><input type="checkbox" id="seq-rep"${b.seqRepeat ? ' checked' : ''}> Repeat along its length</label></div>
    ${steps.length ? `<div class="note" style="margin:0"><b>${seqHead(b)}</b>${seqList(b, steps)}</div>` : ''}` : ''}`;
  if (focus) { const el = $('listBody').querySelector(`[data-lf="${focus}"]`) || $(focus); el?.focus(); }
}
$('listModal').addEventListener('click', e => {
  if (e.target.id === 'listModal' || e.target.closest('[data-lst=close]')) { closeList(); return; }
  if (e.target.closest('#lst-add')) { const id = LST.id; $('listModal').hidden = true; LST.id = null; openAddPlants(id); return; }
  const b0 = lstBed(), sb = e.target.closest('[data-sdel], [data-sgapadd]');
  if (sb && b0) {
    const st = seqSteps(b0); listChanged();
    if (sb.dataset.sgapadd) st.push({ gap: 1 });
    else st.splice(+sb.dataset.sdel, 1);
    if (st.length) b0.seq = st; else delete b0.seq;
    saveGarden(); renderList(); return;
  }
  const d = e.target.closest('[data-ldel]'), b = lstBed(); if (!d || !b) return;
  listChanged(); b.list = (b.list || []).filter(it => plantById(it.pid)).filter((_, i) => i !== +d.dataset.ldel); if (!b.list.length) delete b.list;
  saveGarden(); renderList();
});
$('listModal').addEventListener('change', e => {
  const b = lstBed(), t = e.target; if (!b) return;
  const L = (b.list || []).filter(it => plantById(it.pid)), v = t.value.trim(), n = v === '' ? null : num(v, 0);
  listChanged();
  if (t.id === 'lst-per') { if (n > 0) b.listPer = clamp(n, 0.1, 50); else delete b.listPer; }
  else if (t.id === 'lst-rows') { const r = clamp(Math.round(num(v, 1)), 1, 6); if (r > 1) b.listRows = r; else delete b.listRows; }
  else if (t.dataset.lpct != null) { const it = L[+t.dataset.lpct]; if (it) it.pct = n == null ? null : clamp(n, 0, 100); b.list = L; }
  else if (t.dataset.lqty != null) { const it = L[+t.dataset.lqty]; if (it) { it.qty = n == null ? null : clamp(Math.round(n), 0, 100000); if (n == null) delete it.typed; else it.typed = true; } b.list = L; }
  else if (t.id === 'seq-add') { if (!t.value) return; b.seq = [...seqSteps(b), { pid: t.value }]; }
  else if (t.dataset.sgap != null) { const st = seqSteps(b), x = st[+t.dataset.sgap]; if (x) x.gap = clamp(n ?? 1, 0.1, 100); b.seq = st; }
  else if (t.id === 'seq-rep') { if (t.checked) b.seqRepeat = true; else delete b.seqRepeat; }
  else return;
  saveGarden(); renderList(); if (t.id === 'seq-add') $(t.id)?.focus();
});
/* species changed together are saved one by one and undone together */
async function saveBatch(ps, change) {
  const changes = []; let failed = 0;
  for (const p of ps) {
    const next = JSON.parse(JSON.stringify(p)), note = change(next);
    if (note === false || JSON.stringify(next) === JSON.stringify(p)) continue;
    const body = { ...next, updatedAt: Date.now() }; delete body.id;
    try { if (S.online) await S.db.doc('plants/' + p.id).set(body); changes.push({ id: p.id, before: { ...p }, after: { id: p.id, ...body } }); upsertPlant({ id: p.id, ...body }); }
    catch { failed++; }
  }
  if (changes.length) pushHistory({ plants: changes });
  return { n: changes.length, failed };
}
async function applyBatch() {
  const ps = batchPicked(), set = BATCH.set, keys = Object.keys(set), say = m => { BATCH.msg = m; $('batchMsg').textContent = m; };
  if (!ps.length) return say('Tick at least one species.');
  if (!keys.length) return say('Change a field first: only the fields you change are applied.');
  const nv = f => f in set && set[f] !== '' ? +set[f] : null;
  if ('spread' in set && !(nv('spread') > 0)) return say('Mature spread must be more than 0 m.');
  if (['height', 'potSpread', 'cost'].some(f => nv(f) < 0)) return say('Sizes and prices can’t be less than 0.');
  if (nv('height') > 120 || nv('spread') > 60) return say('That height or spread looks too big: sizes are in metres.');
  const { n, failed } = await saveBatch(ps, p => {
    for (const f of keys) {
      const v = set[f];
      if (f === 'kind') setInterest(p, v);
      else if (f === 'flowerColor') { const c = FLOWER_COLOURS.find(c => c[1].toLowerCase() === v); Object.assign(p, colourPatch(c ? c[1] : v || null)); }
      else if (BATCH_F[f].num || f === 'flowerFrom' || f === 'flowerTo') p[f] = v === '' ? null : +v;
      else if (f === 'planColor' || f === 'planPattern') p[f] = v || null;
      else p[f] = v;
    }
    if (set.flowerFrom === '' || set.flowerTo === '') { p.flowerFrom = null; p.flowerTo = null; }
    else if (p.flowerFrom && !p.flowerTo) p.flowerTo = p.flowerFrom;
    else if (p.flowerTo && !p.flowerFrom) p.flowerFrom = p.flowerTo;
  });
  BATCH.set = {};
  BATCH.msg = (n ? `Changed ${n} species${n < ps.length ? `; ${ps.length - n} already matched` : ''}. Press Undo to put them back.` : 'Nothing to change: the ticked species already match.') + (failed ? ` ${failed} couldn’t be saved.` : '');
  renderBatch(); renderAll();
}
async function batchPfaf() {
  const ps = batchPicked(), none = [], what = new Set();
  const { n, failed } = await saveBatch(ps, p => { const r = pfafFind(p.botanical); if (!r) { none.push(p.common || p.botanical || 'Unnamed'); return false; } const got = pfafFill(p, r); if (!got.length) return false; got.forEach(g => what.add(g.replace(/ \(.*/, ''))); });
  BATCH.msg = (n ? `Filled blanks for ${n} species from Plants For A Future (${[...what].join(', ')}). Press Undo to put them back.` : 'No blanks to fill from Plants For A Future.') + (none.length ? ` Not in PFAF: ${none.join(', ')}.` : '') + (failed ? ` ${failed} couldn’t be saved.` : '');
  BATCH.set = {}; renderBatch(); renderAll();
}
$('batchModal').addEventListener('input', e => {
  const t = e.target, f = t.dataset.bf; e.stopPropagation();
  if (t.dataset.bm) {   /* a month handle or No months: both ends are set together */
    const none = $('bf-nofl'); if (t.dataset.bm !== 'none') none.checked = false;
    if (none.checked) { BATCH.set.flowerFrom = ''; BATCH.set.flowerTo = ''; } else { BATCH.set.flowerFrom = $('bf-ff').value; BATCH.set.flowerTo = $('bf-ft').value; }
    t.closest('.bf')?.classList.add('on'); paintBatchMonths();
    if (batchMonthsMixed(batchPicked()) && !$('batchBody').querySelector('[data-bact=monthsAsIs]')) none.closest('.row').insertAdjacentHTML('afterbegin', '<button class="btn sm quiet" type="button" data-bact="monthsAsIs">Leave as they were</button>');
    return;
  }
  if (!f) return;
  if (t.value === '__mixed' || (t.value === '' && t.dataset.mixed)) delete BATCH.set[f]; else BATCH.set[f] = t.value;
  t.closest('.bf')?.classList.toggle('on', f in BATCH.set);
  if (f === 'flowerColor') return paintBatchColour();
  if (t.type === 'color') { const nt = t.parentElement.querySelector('.note'); if (nt) nt.textContent = 'Own colour'; }
});
$('batchModal').addEventListener('change', e => {
  const t = e.target; e.stopPropagation();
  if (t.dataset.bpick) { if (t.checked) BATCH.pick.add(t.dataset.bpick); else BATCH.pick.delete(t.dataset.bpick); BATCH.msg = ''; renderBatch(); $('batchBody').querySelector(`[data-bpick="${t.dataset.bpick}"]`)?.focus(); }
});
$('batchModal').addEventListener('click', e => {
  if (e.target.id === 'batchModal') return nudgeModal(e.target);
  const sw = e.target.closest('[data-bcolor]');
  if (sw) { e.stopPropagation(); BATCH.set.flowerColor = sw.dataset.bcolor; renderBatch(); $('batchBody').querySelector(`[data-bcolor="${sw.dataset.bcolor}"]`)?.focus(); return; }
  const b = e.target.closest('[data-bact]'); if (!b) return; e.stopPropagation();
  const a = b.dataset.bact;
  if (a === 'close') closeBatch();
  if (a === 'all' || a === 'none') { BATCH.pick = new Set(a === 'all' ? BATCH.ids : []); BATCH.msg = ''; renderBatch(); }
  if (a === 'apply') applyBatch();
  if (a === 'autocol') { BATCH.set.planColor = ''; renderBatch(); }
  if (a === 'colClear') { BATCH.set.flowerColor = ''; renderBatch(); }
  if (a === 'colAsIs') { delete BATCH.set.flowerColor; renderBatch(); }
  if (a === 'monthsAsIs') { delete BATCH.set.flowerFrom; delete BATCH.set.flowerTo; renderBatch(); }
  if (a === 'pfaf') batchPfaf();
});
$('dbEdit').addEventListener('click', () => { if (DB.sel.size) openSpeciesBatch([...DB.sel]); });
$('libBatchBtn').addEventListener('click', () => { const ids = [...libIds()]; if (ids.length) openSpeciesBatch(ids, []); else setStatus('Add plants to this garden’s library first.'); });
$('dbTable').addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'dbAll') { for (const cb of $('dbTable').querySelectorAll('[data-dbsel]')) { cb.checked = t.checked; if (t.checked) DB.sel.add(cb.dataset.dbsel); else DB.sel.delete(cb.dataset.dbsel); } }
  else if (t.dataset.dbsel) { if (t.checked) DB.sel.add(t.dataset.dbsel); else DB.sel.delete(t.dataset.dbsel); }
  else return;
  DB.arm = false; $('dbBarMsg').textContent = ''; $('dbForce').hidden = true; renderDbBar();
});
$('dbToGarden').addEventListener('click', () => {
  const ids = [...DB.sel].filter(id => !plantById(id)?.existing), skipped = DB.sel.size - ids.length, n = addToLibrary(ids);
  $('dbBarMsg').textContent = `Added ${n} species to ${S.g?.name || 'this garden'}${n < ids.length ? ` (${ids.length - n} already there)` : ''}${skipped ? `; ${skipped} existing on another site left out` : ''}.`;
  renderDbBar(); renderLibrary();
});
$('dbSelClear').addEventListener('click', () => { DB.sel.clear(); DB.arm = false; $('dbBarMsg').textContent = ''; $('dbForce').hidden = true; renderDatabase(); });
$('dbSelRemove').addEventListener('click', async () => {
  if (!DB.sel.size) return;
  if (!DB.arm) { DB.arm = true; renderDbBar(); setTimeout(() => { if (DB.arm) { DB.arm = false; renderDbBar(); } }, 4000); return; }
  DB.arm = false;
  const usage = usageByPlant(), ids = [...DB.sel], keep = ids.filter(id => (usage.get(id) || []).length), go = ids.filter(id => !keep.includes(id));
  const { removed, failed } = await deletePlants(go);
  DB.sel = new Set(keep); DB.forceArm = false;
  const gardens = [...new Set(keep.flatMap(id => usage.get(id) || []))];
  $('dbBarMsg').textContent = [removed && `${removed} species removed.`, keep.length && `${keep.length} still ticked because ${keep.length === 1 ? 'it’s' : 'they’re'} used in ${gardens.map(n => '“' + n + '”').join(', ')}.`, failed && `${failed} couldn’t be removed.`].filter(Boolean).join(' ');
  $('dbForce').hidden = !keep.length;
  renderDatabase(); renderLibrary();
});
async function deletePlants(ids, also) {
  let removed = 0, failed = 0; const gone = new Set(), was = [];
  for (const id of ids) { const p = plantBase(id); try { if (S.online) await S.db.doc('plants/' + id).delete(); gone.add(id); removed++; if (p) was.push({ id, before: { ...p }, after: null }); } catch { failed++; } }
  if (was.length || also?.garden || also?.gardens?.length) pushHistory({ plants: was, ...also });   /* one undo puts the species and the plans they were taken off back together */
  S.plants = S.plants.filter(p => !gone.has(p.id)); if (gone.has(S.activePlant)) S.activePlant = null;
  return { removed, failed };
}
$('dbForce').addEventListener('click', async () => {
  const ids = new Set(DB.sel); if (!ids.size) return;
  const b = $('dbForce');
  if (!DB.forceArm) { DB.forceArm = true; b.textContent = 'Click again: remove them from every garden and delete'; setTimeout(() => { if (DB.forceArm) { DB.forceArm = false; b.textContent = 'Remove from gardens too'; } }, 5000); return; }
  DB.forceArm = false; b.disabled = true; b.textContent = 'Removing…';
  let changed = 0; const also = { gardens: [] };
  try {
    for (const g of S.gardens) {
      const cur = S.g && S.g.id === g.id ? S.g : g;
      const uses = cur.plantings.some(x => ids.has(x.plantId)) || cur.areas.some(x => ids.has(x.plantId)) || (cur.unplaced || []).some(x => ids.has(x.pid));
      if (!uses) continue;
      if (cur === S.g) {
        const before = JSON.stringify(S.g);
        S.g.plantings = S.g.plantings.filter(x => !ids.has(x.plantId)); S.g.areas = S.g.areas.filter(x => !ids.has(x.plantId)); if (S.g.unplaced) S.g.unplaced = S.g.unplaced.filter(x => !ids.has(x.pid)); S.sel = null; S.multi = [];
        also.garden = { id: S.g.id, before, after: JSON.stringify(S.g) };
        saveGarden(); if (saveTimer) { clearTimeout(saveTimer); await flushSave(); }
      } else {
        const body = JSON.parse(JSON.stringify(g)); delete body.id;
        body.plantings = body.plantings.filter(x => !ids.has(x.plantId)); body.areas = body.areas.filter(x => !ids.has(x.plantId)); if (body.unplaced) body.unplaced = body.unplaced.filter(x => !ids.has(x.pid)); body.updatedAt = Date.now();
        if (S.online) await S.db.doc('gardens/' + g.id).set(body);
        also.gardens.push({ id: g.id, before: JSON.parse(JSON.stringify(g)), after: { id: g.id, ...body } });
        S.gardens = S.gardens.map(x => x.id === g.id ? { id: g.id, ...body } : x);
      }
      changed++;
    }
    const { removed, failed } = await deletePlants([...ids], also);
    DB.sel.clear();
    $('dbBarMsg').textContent = `${removed} species removed${changed ? `, and taken off the plan in ${plural(changed, 'garden')}` : ''}.${failed ? ` ${failed} couldn’t be removed.` : ''}`;
  } catch (e) { $('dbBarMsg').textContent = 'Couldn’t finish removing: ' + (e?.message || 'try again'); }
  b.disabled = false; b.textContent = 'Remove from gardens too'; b.hidden = true;
  renderAll(); renderDatabase();
});
$('dbTable').addEventListener('click', e => {
  const sb = e.target.closest('[data-sort]'); if (sb) { const k = sb.dataset.sort; DB.dir = DB.sort === k ? -DB.dir : 1; DB.sort = k; renderDatabase(); return; }
  const ed = e.target.closest('[data-edit]'); if (ed) openPlantEditor(ed.dataset.edit);
});
/* clicking off the species pop-up, or back on the plan, saves it through the same checks as Save species; with nothing changed it just closes */
function autoSavePlant() {
  const p = S.editPlant; if (!p) return;
  const norm = o => JSON.stringify(Object.entries(o || {}).filter(([k, v]) => !['_new', 'example', 'id'].includes(k) && v != null && v !== '' && !(Array.isArray(v) && !v.length)).sort(([a], [b]) => a.localeCompare(b)));
  const was = plantBase(p.id), untouched = was ? norm(was) === norm(p) : !(p.common || '').trim() && !(p.botanical || '').trim();
  if (untouched) { S.editPlant = null; S.confirm = null; renderLibrary(); return; }
  $(getPage() === 'database' ? 'plantModalBody' : 'editPane').querySelector('[data-act=savePlant]')?.click();
}
$('plantModal').addEventListener('click', e => { if (e.target.id === 'plantModal') autoSavePlant(); });
$('dbCopy').addEventListener('click', async () => {
  const head = ['Common name', 'Botanical name', 'Cultivar / rootstock', 'Flowering group', 'Layer', 'Interest', 'Interest from', 'Interest to', 'Interest colour', 'Height (m)', 'Spread (m)', 'Spread as planted (m)', 'Supply', 'Unit cost', 'Supplier', 'Gardens used in'];
  const lines = [head.join('\t')].concat(S.plants.filter(p => !p.existing).sort((a, b) => (a.common || '').localeCompare(b.common || '')).map(p => [p.common, p.botanical, p.cultivar, p.floweringGroup, ROLES[p.role], interestName(p), p.flowerFrom ? MONTHS[p.flowerFrom - 1] : '', p.flowerTo ? MONTHS[p.flowerTo - 1] : '', p.flowerColorName || '', p.height ?? '', p.spread ?? '', p.potSpread ?? '', p.supply, p.existing ? '' : num(p.cost).toFixed(2), p.supplier, gardensUsing(p.id).length].map(v => String(v ?? '').replace(/[\t\n]/g, ' ')).join('\t')));
  const text = lines.join('\n'), b = $('dbCopy');
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
  catch { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); b.textContent = 'Copied'; } catch { b.textContent = 'Copy failed'; } ta.remove(); }
  setTimeout(() => { b.textContent = 'Copy all for spreadsheet'; }, 1600);
});

/* the planting order is put in order by dragging: a step by its grip, or a plant from the list above into the order at
   the place it is let go. The grip also moves a step with the arrow keys */
let LDRAG = null;
function seqMove(b, from, to, pid) {
  const st = seqSteps(b); listChanged();
  if (pid) st.splice(to, 0, { pid }); else { const [x] = st.splice(from, 1); st.splice(to, 0, x); }
  b.seq = st; saveGarden(); renderList();
}
$('listModal').addEventListener('pointerdown', e => {
  const g = e.target.closest('.sgrip'), ol = $('seqList'); if (!g || !ol || !lstBed()) return;
  e.preventDefault();
  let el = g.closest('li[data-si]');
  if (!el) { el = document.createElement('li'); el.className = 'snew'; el.innerHTML = g.closest('td').innerHTML; ol.querySelector('.sempty')?.remove(); ol.appendChild(el); }   // in place from the start, so the window does not shift under the pointer
  el.classList.add('sdragging'); LDRAG = { el, ol, pid: g.dataset.spid || null, from: el.dataset.si != null ? +el.dataset.si : -1 };
  g.setPointerCapture?.(e.pointerId);
});
$('listModal').addEventListener('pointermove', e => {
  if (!LDRAG) return;
  const { el, ol, pid } = LDRAG, r = ol.getBoundingClientRect();
  if (pid) { const over = e.clientY > r.top - 40 && e.clientY < r.bottom + 40; el.classList.toggle('sout', !over); if (!over) return; }
  const next = [...ol.children].find(li => li !== el && !li.classList.contains('sempty') && e.clientY < li.getBoundingClientRect().top + li.getBoundingClientRect().height / 2);
  if (next) ol.insertBefore(el, next); else ol.appendChild(el);
});
const endSeqDrag = () => {
  if (!LDRAG) return; const { el, ol, pid, from } = LDRAG; LDRAG = null;
  const to = [...ol.children].filter(li => li.dataset.si != null || li === el).indexOf(el), b = lstBed();
  if (!b || el.classList.contains('sout') || to < 0 || (!pid && to === from)) { renderList(); return; }
  seqMove(b, from, to, pid);
};
$('listModal').addEventListener('pointerup', endSeqDrag);
$('listModal').addEventListener('pointercancel', () => { LDRAG = null; renderList(); });
$('listModal').addEventListener('keydown', e => {
  const g = e.target.closest?.('li[data-si] .sgrip'); if (!g || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
  const b = lstBed(), i = +g.closest('li').dataset.si, j = i + (e.key === 'ArrowUp' ? -1 : 1); e.preventDefault();
  if (!b || j < 0 || j >= seqSteps(b).length) return;
  seqMove(b, i, j); $('seqList')?.querySelector(`li[data-si="${j}"] .sgrip`)?.focus();
});
