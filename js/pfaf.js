'use strict';
/* ---------- Plants For A Future: a built-in list of about 8,800 useful plants, from pfaf.org (CC BY 4.0) ----------
   Typing a botanical name in the species form offers matches; picking one fills in what you haven't set yourself.
   A cultivar takes its parent species' details. Harvest months come from when the fruit or seed ripens. */
const PFAF_LAYER = { c: 'canopy', u: 'understory', s: 'shrub', h: 'herbaceous', g: 'ground', t: 'tuber', l: 'climber' };
const pfafSpecies = name => String(name || '').replace(/\s*['‘’"“”].*$/, '').replace(/\s+(cv\.?|var\.|subsp\.|ssp\.|f\.)\s.*$/i, '').replace(/\s+/g, ' ').trim();
const pfafKey = name => pfafSpecies(name).toLowerCase().replace(/[×]/g, 'x').replace(/(^|\s)x\s/g, '$1').trim();
let PFAF = null;
function pfafList() {
  if (PFAF) return PFAF;
  const list = (typeof PFAF_DATA === 'string' ? PFAF_DATA : '').split('\n').filter(l => l.includes('|')).map(l => {
    const [b, c, L, h, w, ff, ft, hf, ht, fol, ed] = l.split('|'), n = v => +v > 0 ? +v : null;
    return { b, c, role: PFAF_LAYER[L] || 'herbaceous', h: n(h), w: n(w), ff: n(ff), ft: n(ft), hf: n(hf), ht: n(ht), fol: fol === 'e' ? 'evergreen' : fol === 'd' ? 'deciduous' : '', ed: n(ed) || 0, k: pfafKey(b), lc: (c || '').toLowerCase() };
  });
  PFAF = { list, by: new Map(list.map(r => [r.k, r])) };
  return PFAF;
}
const pfafFind = name => pfafList().by.get(pfafKey(name)) || null;
/* other common names people search by, beside the one PFAF gives */
const PFAF_ALSO = { 'sorbus aucuparia': 'rowan', 'allium ursinum': 'ramsons', 'sambucus nigra': 'elder', 'corylus avellana': 'hazel cobnut', 'quercus robur': 'english oak', 'prunus spinosa': 'sloe',
  'crataegus monogyna': 'may quickthorn', 'malus domestica': 'eating apple', 'symphytum x uplandicum': 'russian comfrey', 'viburnum opulus': 'snowball tree', 'ilex aquifolium': 'english holly', 'cornus sanguinea': 'common dogwood' };
/* a genus PFAF knows, for a species it doesn't: the layer most of its species take (Malus, Morus, Vitis…) */
let PFAF_GENUS = null;
function pfafGenusLayer(name) {
  if (!PFAF_GENUS) { const c = new Map(); for (const r of pfafList().list) { const gk = r.k.split(' ')[0], m = c.get(gk) || c.set(gk, {}).get(gk); m[r.role] = (m[r.role] || 0) + 1; } PFAF_GENUS = new Map([...c].map(([gk, m]) => [gk, Object.entries(m).sort((a, b) => b[1] - a[1])[0][0]])); }
  return PFAF_GENUS.get(pfafKey(name).split(' ')[0]) || null;
}
function pfafSearch(q, max = 6) {
  const k = q.trim().toLowerCase(); if (k.length < 3) return [];
  const sp = pfafKey(q), exact = pfafList().by.get(sp), out = exact ? [exact] : [];
  for (const r of pfafList().list) { if (out.length >= max) break; if (r !== exact && (r.k.startsWith(sp) || r.lc.split(/[\s-]+/).some(w => w.startsWith(k)) || r.lc.startsWith(k) || (PFAF_ALSO[r.k] || '').split(' ').some(w => w.startsWith(k)))) out.push(r); }
  return out;
}
/* fill a species from its PFAF record: only what isn't set (for a new species, anything you haven't typed yourself) */
function pfafFill(p, r) {
  const t = p._touched || {}, free = k => !t[k] && (p._new || p[k] == null || p[k] === ''), got = [];
  if (!(p.botanical || '').trim()) p.botanical = r.b;
  if (!(p.common || '').trim() && r.c) { p.common = r.c; got.push('common name'); }
  if (p._new && !t.role) { p.role = r.role; got.push('layer'); }
  if (r.h && free('height')) { p.height = r.h; got.push('height'); }
  const w = r.w || (r.h && ['canopy', 'understory'].includes(r.role) ? +(r.h * 0.7).toFixed(1) : r.h && r.role === 'shrub' ? +(r.h * 0.8).toFixed(1) : null);
  if (w && free('spread')) { p.spread = w; got.push(r.w ? 'spread' : 'spread (estimated from its height)'); }
  if (!t.months && (p._new || !p.flowerFrom)) {
    const k = interestOf(p), [a, b] = k === 'flowers' ? [r.ff, r.ft] : k === 'harvest' || k === 'berries' ? [r.hf, r.ht] : [];
    if (a) { p.flowerFrom = a; p.flowerTo = b || a; got.push(k === 'flowers' ? 'flowering months' : k === 'berries' ? 'fruiting months (when the fruit ripens)' : 'harvest months (when the fruit or seed ripens)'); }
  }
  if (r.fol && !p.foliage) { p.foliage = r.fol; got.push('foliage'); }
  p.pfaf = true;
  return got;
}
function paintPfafSug() {
  const box = $('pfafSug'), row = $('pfafRow'); if (!box || !row) return;
  const q = $('sp-bot')?.value || '', m = S.editPlant ? pfafSearch(q) : [];
  S.pfafSug = m; row.hidden = !m.length;
  box.innerHTML = m.length ? m.map((r, i) => `<button type="button" data-pfaf="${i}"><i>${esc(r.b)}</i> <span class="pc">${esc(r.c)}</span>${r.ed >= 3 ? '<span class="ex edb">Edible</span>' : ''}</button>`).join('') + '<div class="ph">From Plants For A Future: pick one to fill in its details. <button type="button" class="linkish" data-pfafall>Search all of PFAF…</button></div>' : '';
}

/* ---------- the whole Plants For A Future list, to search, filter and add from ----------
   From the species form it fills in that species; from the Existing tool it names the plant on site; elsewhere it adds species to My plants
   (and to the open garden), or adds one and picks it to place. */
const PF = { q: '', layer: '', ed: false, hmin: '', hmax: '', n: 50, mode: '', shown: [] };
const foldText = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['‘’"“”×()]/g, ' ').replace(/\s+/g, ' ').trim();
function pfafMatches() {
  const qk = foldText(PF.q), words = qk.split(' ').filter(Boolean), lo = numOrNull(PF.hmin), hi = numOrNull(PF.hmax), out = [];
  for (const r of pfafList().list) {
    if (PF.layer && r.role !== PF.layer) continue;
    if (PF.ed && !(r.ed >= 3)) continue;
    if (lo != null && !(r.h >= lo)) continue;
    if (hi != null && !(r.h > 0 && r.h <= hi)) continue;
    if (words.length) { const ws = r.fw || (r.fw = foldText(`${r.b} ${r.c} ${PFAF_ALSO[r.k] || ''}`).split(/[\s-]+/)); if (!words.every(w => ws.some(x => x.startsWith(w)))) continue; }
    out.push(r);
  }
  if (qk) {   /* the name itself first, then names that start with it */
    const rank = r => { const b = foldText(r.b), c = foldText(r.c); return b === qk || c === qk || PFAF_ALSO[r.k] === qk ? 0 : b.startsWith(qk) || c.startsWith(qk) ? 1 : 2; };
    return out.map(r => [rank(r), r]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }
  return out;
}
function openPfaf(q = '', mode = '') {
  Object.assign(PF, { q: String(q || '').trim(), mode, n: 50 });
  renderPfaf(); $('pfafModal').hidden = false;
  setTimeout(() => { const i = $('pf-q'); if (i) { i.focus(); i.select(); } }, 0);
}
function closePfaf() { $('pfafModal').hidden = true; if (PF.mode === 'existing') $('ex-name')?.focus(); }
function renderPfaf() {
  const what = PF.mode === 'existing' ? 'Pick what the plant on site is. Its layer and height come with it.'
    : PF.mode === 'editor' ? 'Pick one to fill in the species you are editing: only what you haven’t set yourself.'
    : `Adding one makes a species in My plants${S.g ? ` and puts it in ${esc(S.g.name)}’s plant library` : ''}, with its layer, size, months and foliage filled in. Add its colour and price yourself.`;
  $('pfafBody').innerHTML = `<div class="card-h"><h2 id="pfH">Search Plants For A Future</h2><button class="btn sm quiet" type="button" data-pf="close" style="margin-left:auto">Close</button></div>
    <p class="note" style="margin:0 0 10px">About 8,800 useful plants from <a href="https://pfaf.org" target="_blank" rel="noopener">pfaf.org</a> (CC BY 4.0). ${what}</p>
    <div class="row pf-filters"><input type="search" id="pf-q" placeholder="Common or botanical name, e.g. rowan" aria-label="Search Plants For A Future" value="${esc(PF.q)}" autocomplete="off" style="flex:1;min-width:200px">
      <select id="pf-layer" aria-label="Layer"><option value="">All layers</option>${Object.entries(ROLES).map(([k, v]) => `<option value="${k}"${PF.layer === k ? ' selected' : ''}>${v}</option>`).join('')}</select>
      <label class="checks"><input type="checkbox" id="pf-ed"${PF.ed ? ' checked' : ''}> Edible</label>
      <label class="checks">Height <input type="number" id="pf-hmin" min="0" step="0.5" placeholder="from" value="${esc(PF.hmin)}" style="width:5em" aria-label="Height from, in metres"> to <input type="number" id="pf-hmax" min="0" step="0.5" placeholder="any" value="${esc(PF.hmax)}" style="width:5em" aria-label="Height up to, in metres"> m</label></div>
    <div id="pf-res" aria-live="polite"></div>`;
  renderPfafRes();
}
function renderPfafRes() {
  const m = pfafMatches(), shown = PF.shown = m.slice(0, PF.n);
  const have = new Map(S.plants.filter(p => !p.existing && !p.cultivar && p.botanical).map(p => [pfafKey(p.botanical), p]));
  const act = (r, i) => PF.mode === 'existing' || PF.mode === 'editor' ? `<button class="btn sm" type="button" data-pfuse="${i}">Use this</button>`
    : have.has(r.k) ? `<span class="mine-tag">In my plants</span>${S.g ? ` <button class="btn sm" type="button" data-pfplace="${i}">Place</button>` : ''}`
    : `<button class="btn sm" type="button" data-pfadd="${i}">Add to plants</button>${S.g ? ` <button class="btn sm" type="button" data-pfplace="${i}">Add and place</button>` : ''}`;
  const sz = v => v ? (+v).toLocaleString('en-GB', { maximumFractionDigits: 1 }) + ' m' : '?';
  $('pf-res').innerHTML = `<p class="note" id="pf-count" style="margin:10px 0 6px">${m.length.toLocaleString('en-GB')} ${m.length === 1 ? 'plant' : 'plants'}${m.length > shown.length ? `, showing the first ${shown.length.toLocaleString('en-GB')}` : ''}</p>
    ${m.length ? `<div style="overflow-x:auto"><table class="sched wide dbt pft"><thead><tr><th>Botanical name</th><th>Common name</th><th>Layer</th><th class="n">Height × spread</th><th>Flowers</th><th>Edible</th><th></th></tr></thead><tbody>${shown.map((r, i) => `<tr>
      <td><i>${esc(r.b)}</i></td><td>${esc(r.c)}</td><td>${esc(ROLES[r.role] || '')}</td><td class="n">${sz(r.h)} × ${sz(r.w)}</td><td>${r.ff ? monthRange([r.ff, r.ft || r.ff]) : ''}</td>
      <td title="Edibility rating from Plants For A Future, out of 5">${r.ed ? `${r.ed} of 5` : ''}</td><td class="pfact">${act(r, i)}</td></tr>`).join('')}</tbody></table></div>
      ${m.length > shown.length ? `<p style="margin:8px 0 0"><button class="btn sm" type="button" data-pf="more">Show ${Math.min(50, m.length - shown.length)} more</button></p>` : ''}`
    : '<p class="note">No plants match. Try fewer letters, or clear a filter.</p>'}`;
}
/* a species from its PFAF record, or the one already in My plants; in the open garden's library too, undone in one step */
async function pfafAdd(r, place) {
  let p = S.plants.find(x => !x.existing && !x.cultivar && x.botanical && pfafKey(x.botanical) === r.k);
  const changes = [];
  if (!p) {
    const base = { _new: true, common: '', botanical: r.b, role: 'herbaceous', spread: 0.5, potSpread: 0.2, height: 0.5, light: ['sun'], moisture: ['moist'], cost: null };
    pfafFill(base, r); delete base._new; if (!base.common) base.common = r.b;
    const id = uid();
    try { if (S.online) await S.db.doc('plants/' + id).set(base); } catch { setStatus('Couldn’t save that plant. Try again.', true); return; }
    p = { id, ...base }; upsertPlant(p); changes.push({ id, before: null, after: { ...p } });
  }
  let gch = null;
  if (S.g && !libIds().has(p.id)) { const before = JSON.stringify(S.g); S.g.palette = [...new Set([...(S.g.palette || [...libIds()]), p.id])]; saveGarden(); gch = { id: S.g.id, before, after: JSON.stringify(S.g) }; }
  if (changes.length || gch) pushHistory({ plants: changes, ...(gch ? { garden: gch } : {}) });
  const nm = p.common || p.botanical;
  if (place && S.g) {
    closePfaf(); S.editPlant = null; $('plantModal').hidden = true;
    if (getPage() !== 'plan') location.hash = '#plan';
    S.activePlant = p.id; setTool('plant'); renderAll();
    setStatus(`Click the plan to place ${nm}`); return;
  }
  renderPfafRes(); renderLibrary(); if (getPage() === 'database') renderDatabase();
  setStatus(`${nm} ${changes.length ? 'added to My plants' : 'is in My plants'}${gch ? ` and ${S.g.name}’s plant library` : ''}`);
}
$('pfafModal').addEventListener('click', e => {
  if (e.target.id === 'pfafModal') return nudgeModal(e.target);
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.pf === 'close') return closePfaf();
  if (b.dataset.pf === 'more') { PF.n += 50; renderPfafRes(); return; }
  const r = PF.shown[+(b.dataset.pfadd ?? b.dataset.pfplace ?? b.dataset.pfuse)]; if (!r) return;
  if (b.dataset.pfuse != null && PF.mode === 'existing') { S.exPick = ''; S.exName = r.b; closePfaf(); renderInspector(); return; }
  if (b.dataset.pfuse != null && PF.mode === 'editor' && S.editPlant) {
    const p = S.editPlant; if (pfafKey(p.botanical || '') !== r.k) { p.botanical = r.b; if (!p._touched?.common) p.common = ''; }
    p._pfafGot = pfafFill(p, r); S.pfafSug = []; closePfaf(); renderLibrary(); return;
  }
  b.disabled = true; pfafAdd(r, b.dataset.pfplace != null);
});
$('pfafModal').addEventListener('input', e => {
  const t = e.target; if (!t.id?.startsWith('pf-')) return;
  if (t.id === 'pf-q') PF.q = t.value; else if (t.id === 'pf-hmin') PF.hmin = t.value; else if (t.id === 'pf-hmax') PF.hmax = t.value; else return;
  PF.n = 50; renderPfafRes();
});
$('pfafModal').addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'pf-layer') PF.layer = t.value; else if (t.id === 'pf-ed') PF.ed = t.checked; else return;
  PF.n = 50; renderPfafRes();
});

