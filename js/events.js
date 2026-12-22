'use strict';
/* ---------- resizable split between plan and side panels ---------- */
const SIDE_DEFAULT = 360;
function setSideWidth(w, save) {
  const work = document.querySelector('.work'), max = Math.max(260, work.clientWidth * 0.6);
  const v = Math.round(clamp(w, 240, max));
  work.style.setProperty('--side-w', v + 'px');
  $('splitter').setAttribute('aria-valuenow', v);
  if (save) store.set('gpm.sidew', String(v));
  renderMapSoon();
}
/* a trackpad pinch anywhere but the plan (which zooms the drawing itself) would magnify the whole page, leaving the
   app cut off on every side. Chrome and Firefox send a pinch as a ctrl-wheel, Safari as gesture events, a touchscreen
   as touches (see touch-action on html). Ctrl with + and - still zoom the page for anyone who needs larger text */
addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
for (const t of ['gesturestart', 'gesturechange']) addEventListener(t, e => e.preventDefault(), { passive: false });
(() => { const w = num(store.get('gpm.sidew'), 0); if (w) document.querySelector('.work').style.setProperty('--side-w', w + 'px'); })();
$('splitter').addEventListener('pointerdown', e => {
  if (e.button > 0) return;
  e.preventDefault();
  const sp = $('splitter'), right = document.querySelector('.work').getBoundingClientRect().right;
  sp.setPointerCapture(e.pointerId); sp.classList.add('dragging'); document.body.classList.add('resizing');
  const move = ev => setSideWidth(right - ev.clientX - 7, false);
  const up = ev => { sp.removeEventListener('pointermove', move); sp.removeEventListener('pointerup', up); sp.removeEventListener('pointercancel', up); sp.classList.remove('dragging'); document.body.classList.remove('resizing'); setSideWidth(right - ev.clientX - 7, true); renderMap(); };
  sp.addEventListener('pointermove', move); sp.addEventListener('pointerup', up); sp.addEventListener('pointercancel', up);
});
$('splitter').addEventListener('dblclick', () => { setSideWidth(SIDE_DEFAULT, true); renderMap(); });
$('splitter').addEventListener('keydown', e => {
  const cur = $('splitter').nextElementSibling.getBoundingClientRect().width;
  if (e.key === 'ArrowLeft') { e.preventDefault(); setSideWidth(cur + (e.shiftKey ? 80 : 20), true); }
  if (e.key === 'ArrowRight') { e.preventDefault(); setSideWidth(cur - (e.shiftKey ? 80 : 20), true); }
});
window.addEventListener('resize', () => renderMapSoon());
$('lib').addEventListener('dblclick', e => {
  if (e.target.closest('[data-edit], [data-dup]')) return;
  const li = e.target.closest('[data-pid]'); if (!li || !S.g) return;
  const id = li.dataset.pid, p = plantById(id);
  const found = [...S.g.plantings.filter(x => x.plantId === id).map(x => ({ kind: 'planting', id: x.id })), ...S.g.areas.filter(a => a.plantId === id).map(a => ({ kind: 'area', id: a.id }))];
  S.tool = 'select'; renderTools();
  if (p && !isVisible(p)) { if (p.existing) S.showExisting = true; S.layers.add(layerOf(p.role)); saveLayers(); renderLayers(); }
  if (!found.length) { select(null); $('hint').textContent = `${p?.common || 'This species'} isn’t on this plan yet.`; return; }
  selectMany(found);
});
$('libSearch').addEventListener('input', e => { S.filter = e.target.value; renderLibrary(); });
$('libChips').addEventListener('click', e => {
  const b = e.target.closest('[data-lf]'); if (!b) return; const k = b.dataset.lf;
  if (k === 'all') LIBF.layers.clear(); else if (k === 'used') LIBF.used = !LIBF.used; else if (LIBF.layers.has(k)) LIBF.layers.delete(k); else LIBF.layers.add(k);
  saveLibF(); renderLibrary();
});
$('addPlantBtn').addEventListener('click', () => { if (S.g) openAddPlants(); else openPlantEditor(null); });
/* a copy of a species to change (another cultivar, another pot size): the form opens on it as a new species, saved into this garden's library */
function duplicateSpecies(id) {
  const p = plantBase(id); if (!p) return;
  const c = JSON.parse(JSON.stringify(p));
  for (const k of ['example', 'check', 'updatedAt', '_touched', '_pfafGot']) delete c[k];
  Object.assign(c, { id: uid(), _new: true, _dupOk: true, common: `${(p.common || p.botanical || 'Plant').trim()} (copy)` });
  S.editPlant = c; S.confirm = null; renderLibrary();
  setTimeout(() => { const el = $('sp-common'); if (el) { el.focus(); el.select(); } }, 0);
  setStatus(`A copy of ${p.common || p.botanical || 'this species'}: change what differs and save it.`);
}
function openPlantEditor(id) {
  const p = id ? plantBase(id) : null;
  S.editPlant = p ? JSON.parse(JSON.stringify(p)) : { id: uid(), _new: true, common: '', botanical: '', role: 'herbaceous', spread: 0.5, potSpread: 0.2, height: 0.5, light: ['sun'], moisture: ['moist'], cost: null };
  S.confirm = null; renderLibrary();
  setTimeout(() => (id ? $('sp-common') : $('sp-bot'))?.focus(), 0);
}
$('ulImport').addEventListener('click', () => { closeUlMenu(); $('ulFile').click(); });
$('geoImport').addEventListener('click', () => { closeUlMenu(); $('geoFile').click(); });
$('geoFile').addEventListener('change', e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) importGeo(f); });
/* a map file dropped on the plan */
const isGeoFile = f => /\.(geo)?json$|\.kml$/i.test(f?.name || '') || /geo\+json|kml/.test(f?.type || '');
$('map').parentElement.addEventListener('dragover', e => { if ([...(e.dataTransfer?.items || [])].some(i => i.kind === 'file')) e.preventDefault(); });
$('map').parentElement.addEventListener('drop', e => { const f = e.dataTransfer?.files?.[0]; if (!f) return; e.preventDefault(); if (!S.g) return; if (isGeoFile(f)) importGeo(f); else importPlan(f); });
$('ulFile').addEventListener('change', e => { const f = e.target.files?.[0]; e.target.value = ''; importPlan(f); });
$('ulScale').addEventListener('click', () => { closeUlMenu(); setTool(S.tool === 'scale' ? 'select' : 'scale'); });
for (const id of ['cropTool', 'cropTool2']) $(id).addEventListener('click', () => { closeUlMenu(); if (!$('detailsModal').hidden) closeDetails(); if (S.g) setTool(S.tool === 'crop' ? 'select' : 'crop'); });
for (const id of ['cropTrim', 'cropTrim2']) $(id).addEventListener('click', () => { closeUlMenu(); if (!$('detailsModal').hidden) closeDetails(); trimPlot(); });
$('ulToggle').addEventListener('click', () => { S.ulHidden = !S.ulHidden; renderTools(); renderMap(); });
$('aerPick').addEventListener('click', () => { closeUlMenu(); openMapPicker(); });
$('aerToggle').addEventListener('click', () => { S.aerHidden = !S.aerHidden; renderTools(); renderMap(); });
$('aerRemove').addEventListener('click', () => { if (!S.g?.aerial) return; closeUlMenu(); checkpoint(); delete S.g.aerial; saveGarden(); renderAll(); });
for (const id of ['aerOpacity', 'g-aerop']) $(id).addEventListener('input', e => { if (!S.g?.aerial) return; S.g.aerial = { ...S.g.aerial, opacity: clamp(num(e.target.value, 90) / 100, 0.1, 1) }; renderMapSoon(); });
for (const id of ['aerOpacity', 'g-aerop']) $(id).addEventListener('change', () => saveGarden());
let opTimer = null;
for (const id of ['ulOpacity', 'g-ulop']) $(id).addEventListener('input', e => {
  const u = S.g?.underlay; if (!u) return;
  u.opacity = clamp(num(e.target.value, 60) / 100, 0.1, 1); renderMapSoon();
  clearTimeout(opTimer); opTimer = setTimeout(saveGarden, 300);
});
$('ulRemove').addEventListener('click', () => { closeUlMenu(); S.confirm = 'underlay'; renderInspector(); });

const app = document.body;
let fieldCheckpointed = false;
app.addEventListener('focusin', () => { fieldCheckpointed = false; });
app.addEventListener('input', e => {
  if (['bed-type', 'wood-h', 'wood-dens', 'wood-leaf', 'area-bh', 'area-surf', 'area-water', 'area-straight', 'area-leaf', 'area-draw'].includes(e.target.id)) {
    const b = beds().find(x => x.id === S.bedSel), id = e.target.id, v = e.target.value; if (!b) return;
    if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; }
    if (id === 'bed-type') {
      const wood = b.wood, od = odBed(b); delete b.wood; delete b.kind; b.oudolf = od;
      if (v === 'wood') b.wood = wood || { h: 12, dens: 'light', leaf: 'deciduous' };
      else if (AREA_KINDS[v] && v !== 'bed') { b.kind = v; if ((v === 'building' || v === 'hedge') && b.straight == null) b.straight = true; }
      saveGarden(); renderAll(); return;
    }
    if (id === 'area-draw') { b.oudolf = v === 'oudolf'; saveGarden(); renderAll(); return; }
    if (id === 'area-leaf') { b.leaf = v === 'deciduous' ? 'deciduous' : 'evergreen'; saveGarden(); renderMapSoon(); return; }
    if (id === 'area-bh') { b.bh = clamp(num(v, bhOf(b)), 0.3, 100); saveGarden(); renderMapSoon(); return; }
    if (id === 'area-surf' || id === 'area-water') { b[id === 'area-surf' ? 'surf' : 'water'] = v; saveGarden(); renderInspector(); renderMapSoon(); return; }
    if (id === 'area-straight') { b.straight = e.target.checked; saveGarden(); renderMapSoon(); return; }
    b.wood = { ...woodOf(b), [{ 'wood-h': 'h', 'wood-dens': 'dens', 'wood-leaf': 'leaf' }[id]]: id === 'wood-h' ? clamp(num(v, 12), 1, 60) : v };
    saveGarden(); renderMapSoon(); return;
  }
  if (e.target.id === 'bed-name' || e.target.id === 'bed-col') {   // typed or picked: the plan follows at once; one undo step per field
    const b = beds().find(x => x.id === S.bedSel); if (!b) return;
    if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; }
    if (e.target.id === 'bed-name') b.name = e.target.value.slice(0, 60); else b.color = e.target.value;
    saveGarden(); renderMapSoon(); return;
  }
  const t = e.target;
  if (t.id === 'pg-space') { setPref('pgridSpace', clamp(num(t.value, 0.3), 0.05, 2)); renderMapSoon(); return; }
  if (t.id === 'blk-h') { if (S.blk) S.blk.h = clamp(num(t.value, 1.8), 0.1, 100); return; }
  if (t.dataset.txt) { const x = (S.g?.texts || []).find(q => q.id === S.txtSel); if (!x) return; if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; }
    if (t.dataset.txt === 't') x.t = t.value.slice(0, 200); else { const v = num(t.value, NaN); if (!Number.isFinite(v)) return; x.s = r2(clamp(v, 30, 500) / 100); } saveGarden(); renderMapSoon(); return; }
  if (t.dataset.blk === 'h') { const b = (S.g?.blocks || []).find(x => x.id === S.blockSel); if (!b) return; if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; } b.h = clamp(num(t.value, b.h), 0.1, 100); saveGarden(); renderMapSoon(); return; }
  if (t.id === 'g-loc') { setLocation(t.value, true); return; }
  if (t.id === 'row-gap') { S.rowGap = num(t.value, 0) > 0 ? clamp(num(t.value), 0.05, 20) : null; updateLive(); renderMapSoon(); return; }
  if (t.dataset.g) {
    if (!S.g) return;
    if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; }
    const k = t.dataset.g;
    S.g[k] = (k === 'width' || k === 'depth') ? clamp(num(t.value, S.g[k]), 1, 500) : k === 'north' ? ((Math.round(num(t.value, 0)) % 360) + 360) % 360 : t.value;
    if (k === 'north') renderGardenFields();
    if (k === 'width' || k === 'depth') resetView();
    saveGarden(); refreshDerived(); if (k === 'name') renderPicker(); return;
  }
  if (t.dataset.pb) { S.editPlant[t.dataset.pb] = t.checked; renderLibrary(); setTimeout(() => $('sp-existing')?.focus(), 0); return; }
  if (t.dataset.prefRole) {
    S.prefs.roleColors = { ...(S.prefs.roleColors || {}), [t.dataset.prefRole]: t.value };
    applyRoleColours(); savePrefs(); return;
  }
  if (t.dataset.pref) {
    const k = t.dataset.pref;
    const v = t.type === 'checkbox' ? t.checked : t.type === 'range' ? num(t.value, 1) : t.value;
    setPref(k, v); return;
  }
  if (t.dataset.sheet) { sheetInput(t); return; }
  if (t.dataset.bk !== undefined || t.dataset.bkline !== undefined || t.dataset.bkpage !== undefined || t.dataset.phname !== undefined || t.dataset.meta !== undefined) { bookletInput(t); return; }
  if (t.id === 'sp-kind' && S.editPlant) {
    const p = S.editPlant, k = t.value; setInterest(p, k);
    const r = p.pfaf && !p._touched?.months ? pfafFind(p.botanical) : null;
    if (['flowers', 'harvest', 'berries'].includes(k)) {
      if (r) { const [a, b] = k === 'flowers' ? [r.ff, r.ft] : [r.hf, r.ht]; if (a) { p.flowerFrom = a; p.flowerTo = b || a; } else if (k !== 'flowers') { p.flowerFrom = null; p.flowerTo = null; } p._pfafGot = a ? [k === 'flowers' ? 'flowering months' : 'harvest months (when the fruit or seed ripens)'] : k !== 'flowers' ? [] : p._pfafGot; }
      else if (k === 'berries' && !p._touched?.months && !p.flowerFrom) { [, p.flowerFrom, p.flowerTo] = INTEREST.berries; }
    } else if (!p._touched?.months) { [, p.flowerFrom, p.flowerTo] = INTEREST[k]; }
    if (!['flowers', 'harvest'].includes(k) && !p.flowerColor && !p.planColor && INTEREST[k]) { p.flowerColor = INTEREST[k][3]; p.flowerColorName = ''; }
    renderLibrary(); return;
  }
  if ((t.dataset.mr || t.dataset.mnone !== undefined) && S.editPlant) (S.editPlant._touched ||= {}).months = true;
  if (t.dataset.mr && S.editPlant) {
    const p = S.editPlant;
    if (!p.flowerFrom) { p.flowerFrom = +$('sp-ff').value; p.flowerTo = +$('sp-ft').value; $('sp-nofl').checked = false; }
    p[t.dataset.mr] = +t.value; paintMonthSlider(); return;
  }
  if (t.dataset.mnone !== undefined && S.editPlant) {
    const p = S.editPlant;
    if (t.checked) { p.flowerFrom = null; p.flowerTo = null; } else { p.flowerFrom = +$('sp-ff').value; p.flowerTo = +$('sp-ft').value; }
    paintMonthSlider(); return;
  }
  if (t.dataset.if && S.editPlant) {
    const it = (S.editPlant.interest || [])[+t.dataset.ii]; if (!it) return;
    const f = t.dataset.if;
    if (f === 'kind') { const v = INTEREST[t.value] || INTEREST.berries; Object.assign(it, { kind: INTEREST[t.value] ? t.value : 'berries', from: v[1], to: v[2], color: v[3] }); renderLibrary(); }
    else if (f === 'color') it.color = t.value; else it[f] = clamp(Math.round(num(t.value, 1)), 1, 12);
    return;
  }
  if (t.dataset.p === 'flowerColor') { Object.assign(S.editPlant, colourPatch(t.value)); markSwatches(); paintSpSwatch(); return; }
  if ((t.dataset.p === 'planColor' || t.dataset.p === 'planPattern') && S.editPlant) { S.editPlant[t.dataset.p] = t.value || null; const sw = $('sp-swatch'); if (sw) sw.outerHTML = plantSwatch({ ...S.editPlant, existing: false }, 26, true).replace('class="swv"', 'class="swv" id="sp-swatch"'); return; }
  if (t.dataset.p && S.editPlant) (S.editPlant._touched ||= {})[t.dataset.p] = true;
  if (t.dataset.p) { const k = t.dataset.p; S.editPlant[k] = t.type === 'number' ? (t.value === '' ? null : num(t.value)) : (k === 'flowerFrom' || k === 'flowerTo') ? (t.value ? +t.value : null) : t.value; if (t.id === 'sp-bot') paintPfafSug(); return; }
  if (t.dataset.arr) { const k = t.dataset.arr; S.editPlant[k] = [...app.querySelectorAll(`[data-arr="${k}"]:checked`)].map(x => x.value); return; }
  if (t.dataset.mf) {
    const its = selectedItems().filter(m => m.kind === 'planting').map(m => m.it), k = t.dataset.mf;
    if (!its.length || t.value === '__mixed') return;
    if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; }
    for (const it of its) {
      if (k === 'role') { if (t.value) it.role = t.value; else delete it.role; }
      else if (t.value === '' || !(num(t.value) > 0)) delete it[k];
      else it[k] = num(t.value);
    }
    saveGarden(); refreshDerived();
    if (k === 'role') renderInspector();
    return;
  }
  if (t.dataset.f) {
    const it = findSel(); if (!it) return;
    if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; }
    const k = t.dataset.f;
    if (k === 'qty') it.qty = clamp(Math.round(num(t.value, 1)), 1, 500);
    else if (k === 'density') it.density = clamp(num(t.value, it.density), 0.1, 100);
    else if (k === 'smooth') it.smooth = t.checked;
    else if (k === 'height' || k === 'spread') it[k] = t.value === '' ? null : Math.max(0, num(t.value));
    else it[k] = t.value;
    if (k === 'plantId' && it.kind === 'drift') it.density = defaultDensity(plantById(it.plantId));
    saveGarden(); refreshDerived();
    if (k === 'plantId' || k === 'smooth') renderInspector();
    else if (k === 'density') { const q = $('inspector').querySelector('.pv b'); if (q) q.textContent = driftQty(it); }
  }
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'cal-m') { e.preventDefault(); applyScale(num(e.target.value)); } });
function paintSpSwatch() { const sw = $('sp-swatch'); if (sw && S.editPlant) sw.outerHTML = plantSwatch({ ...S.editPlant, existing: false }, 26, true).replace('class="swv"', 'class="swv" id="sp-swatch"'); }
function markSwatches() {
  const p = S.editPlant; if (!p) return;
  for (const b of app.querySelectorAll('[data-color]')) b.setAttribute('aria-pressed', (showCol(p) || '').toLowerCase() === b.dataset.color.toLowerCase());
  const n = $('colName'); if (n) n.innerHTML = showCol(p) ? `<span class="fdot" style="background:${esc(showCol(p))}"></span>${esc(showColName(p) || 'Custom colour')}` : 'No colour chosen';
}
app.addEventListener('click', e => {
  if (e.target.closest('[data-pfafall]') && S.editPlant) { openPfaf(pfafSpecies($('sp-bot')?.value || ''), 'editor'); return; }
  const pk = e.target.closest('[data-pfaf]');
  if (pk && S.editPlant) {
    const r = S.pfafSug?.[+pk.dataset.pfaf]; if (!r) return;
    const p = S.editPlant, typed = (p.botanical || '').trim();
    if (pfafKey(typed) !== r.k) p.botanical = r.b;   // a cultivar of it keeps its full name
    p._pfafGot = pfafFill(p, r); S.pfafSug = []; renderLibrary(); return;
  }
  const us = e.target.closest('[data-usesize]');
  if (us && S.editPlant) {   /* another pot size becomes the one used; the one it replaces is kept with the others */
    const p = S.editPlant, i = +us.dataset.usesize, x = (p.sizes || [])[i]; if (!x) return;
    p.sizes = p.sizes.filter((_, j) => j !== i); if (p.supply || (p.cost != null && p.cost !== '')) p.sizes.push({ supply: p.supply || '', cost: p.cost ?? null });
    p.supply = x.supply; p.cost = x.cost ?? null; renderLibrary(); return;
  }
  const del = e.target.closest('[data-idel]'); if (del && S.editPlant) { S.editPlant.interest = (S.editPlant.interest || []).filter((_, i) => i !== +del.dataset.idel); renderLibrary(); return; }
  const sw = e.target.closest('[data-color]'); if (!sw || !S.editPlant) return;
  Object.assign(S.editPlant, colourPatch(sw.dataset.color, sw.dataset.cname)); paintSpSwatch();
  const c = $('sp-col'); if (c) c.value = sw.dataset.color.toLowerCase();
  if (!app.querySelector('[data-act=clearColour]')) renderLibrary(); else markSwatches();
});
app.addEventListener('click', e => {   // a label's formatting
  const b = e.target.closest('[data-txtf],[data-txta],[data-txtc]'), x = b && (S.g?.texts || []).find(q => q.id === S.txtSel); if (!x) return;
  checkpoint(); const f = b.dataset.txtf;
  if (f === 'b' || f === 'k') x[f] = x[f] === false; else if (f) { if (x[f]) delete x[f]; else x[f] = true; }
  if (b.dataset.txta) { if (b.dataset.txta === 'middle') delete x.a; else x.a = b.dataset.txta; }
  if (b.dataset.txtc != null) { if (b.dataset.txtc) x.c = b.dataset.txtc; else delete x.c; }
  if (x.b !== false) delete x.b; if (x.k !== false) delete x.k;
  saveGarden(); renderInspector(); renderMap();
});
app.addEventListener('click', e => { const b = e.target.closest('[data-bedshape]'); if (!b) return; S.bedShape = b.dataset.bedshape; S.bedDraw = { pts: [] }; renderInspector(); renderMap(); });
app.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act;
  if (act === 'delete') removeSel();
  if (act === 'inspMore') { toggleInspMore(); return; }
  if (act === 'deselect') { S.bedSel = null; select(null); renderAll(); return; }
  if (act === 'clearPhoto' && S.editPlant) { S.editPlant.photoId = null; S.editPlant.photoCredit = null; renderLibrary(); }
  if (act === 'findPhotoEdit' && S.editPlant) openPhotoPicker([S.editPlant.id]);
  if (act === 'deselect') select(null);
  if (act === 'selSpecies') { const pid = selectedItems().find(m => m.kind === 'planting')?.it.plantId; if (pid) selectMany(S.g.plantings.filter(x => x.plantId === pid).map(x => ({ kind: 'planting', id: x.id }))); }
  if (act === 'ownReset') { const its = selectedItems().filter(m => m.kind === 'planting').map(m => m.it); if (its.length) { checkpoint(); for (const it of its) { delete it.height; delete it.spread; delete it.role; } saveGarden(); refreshDerived(); renderInspector(); } }
  if (act === 'duplicate') duplicateSel();
  if (act === 'blkDone') finishBlock(false);
  if (act === 'bedDone') finishBed();
  if (act === 'bedDel') removeBed();
  if (act === 'bedNoCol') { const b = beds().find(x => x.id === S.bedSel); if (b) { checkpoint(); delete b.color; saveGarden(); renderInspector(); renderMap(); } }
  if (act === 'bedOff') setTool('select');
  if (act === 'bedList' && S.bedSel) openList(S.bedSel);
  if (act === 'bedTurn' && S.bedSel) { const t = beds().find(x => x.id === S.bedSel); if (t) { checkpoint(); turnBed(t, bedCentre(t), num(b.dataset.deg, 15), t.pts.map(q => q.slice()), Number.isFinite(t.ox) ? [t.ox, t.oy] : null, bedInside(t)); saveGarden(); refreshDerived(); renderMap(); } }
  if (act === 'bedNew') { S.bedSel = null; renderInspector(); renderMap(); }
  if (act === 'blkCancel') setTool('select');
  if (act === 'resetLabel') { const it = findSel(); if (it) resetLabelAt([(S.sel?.kind === 'area' ? 'a' : 'p') + it.id, 's' + it.plantId]); }
  if (act === 'hideLabel' && S.lblSel) labelState(S.lblSel.key, true);
  if (act === 'showLabel') { const it = findSel(); if (it) { checkpoint(); delete it.lhide; if (S.g.labelHide) { delete S.g.labelHide[it.plantId]; if (!Object.keys(S.g.labelHide).length) delete S.g.labelHide; } saveGarden(); renderInspector(); renderMap(); } }
  if (act === 'showAllLabels' && S.g) { checkpoint(); delete S.g.labelHide; for (const x of [...S.g.plantings, ...S.g.areas, ...beds()]) delete x.lhide; saveGarden(); renderInspector(); renderMap(); }
  if (act === 'resetAllLabels' && S.g) { checkpoint(); delete S.g.labelAt; delete S.g.labelJoin; for (const x of [...S.g.plantings, ...S.g.areas, ...beds()]) for (const k of ['lx', 'ly', 'kx', 'ky']) delete x[k]; saveGarden(); renderInspector(); renderMap(); }
  if (act === 'rowCancel') { S.row = null; S.hover = null; renderTools(); renderInspector(); renderMap(); }
  if (act === 'measClear') { S.meas = null; renderTools(); renderInspector(); renderMap(); }
  if (act === 'bkpGarden') downloadBackup('garden');
  if (act === 'bkpLibrary') downloadBackup('library');
  if (act === 'bkpAll') downloadBackup('all');
  if (act === 'gardenSettings') { openDetails(); return; }
  if (act === 'resetPrefs') { S.prefs = { ...PREF_DEFAULTS, roleColors: {}, theme: S.prefs.theme }; applyRoleColours(); savePrefs(); renderPrefs(); }
  if (act === 'resetRoleCols') { S.prefs.roleColors = {}; applyRoleColours(); savePrefs(); renderPrefs(); }
  if (act === 'addInterest' && S.editPlant) { const used = new Set((S.editPlant.interest || []).map(x => x.kind)), k = Object.keys(INTEREST).find(x => !used.has(x)) || 'berries', v = INTEREST[k]; S.editPlant.interest = [...(S.editPlant.interest || []), { kind: k, from: v[1], to: v[2], color: v[3] }].slice(0, 8); renderLibrary(); }
  if (act === 'autoPlanColour' && S.editPlant) { S.editPlant.planPattern = null; renderLibrary(); }
  if (act === 'spAutoStyle') { const p = barSpecies(); if (p && S.g?.spOver?.[p.id]) { const before = JSON.stringify(S.g), O = S.g.spOver = { ...S.g.spOver }; delete O[p.id]; if (!Object.keys(O).length) delete S.g.spOver; pushHistory(before); saveGarden(); renderMap(); renderInspector(); refreshDerived(); } return; }
  if (act === 'clearColour') { Object.assign(S.editPlant, colourPatch(null)); renderLibrary(); }
  if (act === 'editSpecies') { const it = findSel() || selectedItems()[0]?.it; if (it?.plantId) openPlantEditor(it.plantId); }
  if (act === 'calApply') applyScale(num($('cal-m')?.value));
  if (act === 'calCancel') setTool('select');
  if (act === 'ulRemoveNo') { S.confirm = null; renderInspector(); }
  if (act === 'ulRemoveYes') {
    const u = S.g.underlay; S.confirm = null;
    S.g.underlay = null; clearHistory(); saveGarden();
    if (u?.assetId && S.assets) { try { await S.assets.delete(u.assetId); } catch {} }
    if (S.localUl) { URL.revokeObjectURL(S.localUl); S.localUl = null; }
    if (S.tool === 'scale') S.tool = 'select';
    renderAll();
  }
  if (act === 'unLibrary' && S.editPlant) { if (removeFromLibrary(S.editPlant.id)) { S.editPlant = null; S.confirm = null; renderAll(); } return; }
  if (act === 'cancelPlant') { S.editPlant = null; S.confirm = null; renderLibrary(); }
  if (act === 'askDeletePlant') { S.confirm = 'plant'; renderLibrary(); }
  if (act === 'cancelConfirm') { S.confirm = null; renderLibrary(); }
  if (act === 'deletePlant') {
    const id = S.editPlant.id;
    const was = plantBase(id);
    if (S.online) { try { await S.db.doc('plants/' + id).delete(); } catch (err) { $('plantErr').textContent = 'Couldn’t delete: ' + (err?.message || 'try again'); return; } }
    if (was) pushHistory({ plants: [{ id, before: { ...was }, after: null }] });
    S.plants = S.plants.filter(p => p.id !== id); if (S.activePlant === id) S.activePlant = null;
    S.editPlant = null; S.confirm = null; renderAll();
  }
  if (act === 'saveTwin' && S.editPlant) { S.editPlant._dupOk = true; document.querySelector('[data-act=savePlant]')?.click(); return; }
  if (act === 'useTwin' && S.editPlant) {
    const p = S.editPlant, id = b.dataset.pid; if (!plantById(id)) return;
    if (S.g && getPage() !== 'database' && (p._new || p._toGarden)) addToLibrary([id]);
    const lb = p._toList && beds().find(x => x.id === p._toList); if (lb) addToList(lb, [id]);
    if (p._toList === OFF) { backToOff(id); return; }
    S.editPlant = null; S.activePlant = id; S.tool = 'plant'; renderAll(); if (lb) openList(lb.id); return;
  }
  if (act === 'savePlant') {
    const p = S.editPlant;
    if (!(p.common || '').trim() && (p.botanical || '').trim()) p.common = p.botanical.trim();   // a botanical name alone will do
    if (!(p.common || '').trim()) { $('plantErr').textContent = 'Give the species a common or botanical name.'; return; }
    if (num(p.cost) < 0) { $('plantErr').textContent = 'The price can’t be less than 0.'; return; }
    if (num(p.height) < 0 || num(p.potSpread) < 0 || num(p.spread) < 0) { $('plantErr').textContent = 'Heights and spreads can’t be less than 0.'; return; }
    if (num(p.height) > 120 || num(p.spread) > 60) { $('plantErr').textContent = 'That height or spread looks too big: sizes are in metres.'; return; }
    if (!(num(p.spread) > 0)) { $('plantErr').textContent = 'Mature spread must be more than 0 m.'; return; }
    /* a new species with the name of one already in the database: use that one, or keep a second on purpose */
    const twin = p._new && !p._dupOk && !p.existing && S.plants.find(x => x.id !== p.id && !x.existing && spKey(x) === spKey(p));
    if (twin) { $('plantErr').innerHTML = `${esc(withCultivar(twin.common || twin.botanical, twin))} is already in your plant database. <button class="btn sm" type="button" data-act="useTwin" data-pid="${esc(twin.id)}">Use that one</button> <button class="btn sm quiet" type="button" data-act="saveTwin">Save a second one</button>`; return; }
    const body = { ...p }; delete body._new; delete body._dupOk; delete body.id; delete body.example; delete body._toGarden; delete body._toList; delete body._touched; delete body._pfafGot; delete body.check; body.updatedAt = Date.now();
    const orig = plantBase(p.id);
    if (p.existing && !p._new && orig && !orig.existing && S.g && getPage() !== 'database') {
      /* ticking On site makes this garden its own copy: the database species, and every other garden using it, stay as they were */
      const id = uid(), gBefore = JSON.stringify(S.g); delete body.source; delete body.supplier; delete body.cost; delete body.supply;
      if (S.online) { b.disabled = true; try { await S.db.doc('plants/' + id).set(body); } catch (err) { b.disabled = false; $('plantErr').textContent = 'Couldn’t save: ' + (err?.message || 'try again'); return; } }
      const sw = x => x === p.id ? id : x;
      S.g.palette = (S.g.palette || []).map(sw); for (const x of S.g.plantings) x.plantId = sw(x.plantId); for (const a of S.g.areas) a.plantId = sw(a.plantId); for (const it of S.g.unplaced || []) it.pid = sw(it.pid);
      pushHistory({ plants: [{ id, before: null, after: { id, ...body } }], garden: { id: S.g.id, before: gBefore, after: JSON.stringify(S.g) } });
      upsertPlant({ id, ...body }); saveGarden();
      S.editPlant = null; S.activePlant = id; S.tool = 'plant'; renderAll(); setStatus('Kept as an existing plant in this garden only');
      return;
    }
    if (S.online) { b.disabled = true; try { await S.db.doc('plants/' + p.id).set(body); } catch (err) { b.disabled = false; $('plantErr').textContent = 'Couldn’t save: ' + (err?.message || 'try again'); return; } }
    const was = plantBase(p.id);
    pushHistory({ plants: [{ id: p.id, before: was ? { ...was } : null, after: { id: p.id, ...body } }] });
    upsertPlant({ id: p.id, ...body });
    if (S.g && getPage() !== 'database' && (p._new || p._toGarden)) addToLibrary([p.id]);   // made from this garden's library: it joins it
    const lb = p._toList && beds().find(x => x.id === p._toList);   // made from an area's plant list: it goes on the list, which opens again
    if (lb) addToList(lb, [p.id]);
    if (p._toList === OFF) { backToOff(p.id); return; }
    S.editPlant = null; S.activePlant = p.id; S.tool = 'plant'; renderAll(); if (lb) openList(lb.id);
  }
});
$('vPlanted').addEventListener('click', () => { S.view = S.view === 'planted' ? 'mature' : 'planted'; renderAll(); });   // mature spread is the usual view; As planted switches to pot size and back
$('undoBtn').addEventListener('click', undo); $('dbUndo').addEventListener('click', undo); $('dbRedo').addEventListener('click', redo);
$('redoBtn').addEventListener('click', redo);
$('zIn').addEventListener('click', () => zoomBy(1.4));
$('zOut').addEventListener('click', () => zoomBy(1 / 1.4));
/* label size, beside the View menu: the same setting as in Preferences */
const LSZ = Array.from({ length: 31 }, (_, i) => r2(0.5 + i * 0.05));   // 50% to 200% in fives
function stepLabelSize(dir) { const v = num(S.prefs.labelSize, 1), n = dir > 0 ? LSZ.find(s => s > v + 1e-6) : [...LSZ].reverse().find(s => s < v - 1e-6); if (n != null) setPref('labelSize', n); }
$('lszDown').addEventListener('click', () => stepLabelSize(-1));
$('lszUp').addEventListener('click', () => stepLabelSize(1));
$('zFit').addEventListener('click', () => { resetView(); renderMap(); });
$('gardenSel').addEventListener('change', e => { if (e.target.value === '__new') { e.target.value = S.g?.id || ''; startNewGarden(); } else openGarden(e.target.value); });
function startNewGarden() { $('detailsModal').hidden = true; if (getPage() !== 'plan') location.hash = 'plan'; S.newGarden = true; renderOverlay(); }
function openDetails() { if (!S.g) { startNewGarden(); return; } renderGardenFields(); $('sizeNote').textContent = S.g.underlay ? 'The size comes from your site plan once its scale is set. Change it here only if you need more room around the plan.' : 'Width runs left to right and depth top to bottom, with north at the top.'; $('detailsModal').hidden = false; $('g-name').focus(); }
function closeDetails() { $('detailsModal').hidden = true; $('detailsBtn').focus(); renderLayers(); renderTools(); }
$('detailsBtn').addEventListener('click', openDetails);
$('detailsDone').addEventListener('click', closeDetails);
$('aerPick2').addEventListener('click', () => { closeDetails(); openMapPicker(); });
/* the garden settings window works the same controls as the Site plan and Layers menus */
$('g-ulImport').addEventListener('click', () => { closeDetails(); $('ulFile').click(); });
$('g-ulScale').addEventListener('click', () => { closeDetails(); if (S.tool !== 'scale') setTool('scale'); });
$('g-ulRemove').addEventListener('click', () => { closeDetails(); $('ulRemove').click(); });
$('g-aerRemove').addEventListener('click', () => { $('aerRemove').click(); paintGardenSettings(); });
$('g-key').addEventListener('change', e => { if (S.g) togglePlanKey(e.target.checked); });
$('g-areaInfo').addEventListener('change', e => setAreaInfo(e.target.checked));
$('toPrefs').addEventListener('click', () => { $('detailsModal').hidden = true; });
$('detailsModal').addEventListener('click', e => { if (e.target.id === 'detailsModal') nudgeModal(e.target); });
function layerCounts() {
  const c = {}; if (!S.g) return c;
  const add = (p, q) => { if (!p) return; const k = p.existing ? 'existing' : layerOf(p.role); c[k] = (c[k] || 0) + q; };
  for (const pl of S.g.plantings) add(plantById(pl.plantId), pl.qty || 1);
  for (const a of S.g.areas) if (a.kind === 'drift') add(plantById(a.plantId), driftQty(a));
  return c;
}
function renderLayers() {
  const n = Object.keys(ROLES).filter(k => S.layers.has(k)).length, all = n === 7 && S.showExisting;
  $('layerBtn').textContent = `Layers: ${all ? 'all' : n === 0 ? 'none' : n === 7 ? 'all, no existing' : n + ' of 7'} ▾`;
  $('layerBtn').classList.toggle('on', !all);
  if ($('layerMenu').hidden) return;
  $('keyToggle').checked = !!S.g?.planKey; $('areaInfoToggle').checked = !!S.g?.areaInfo;
  const cnt = layerCounts();
  const row = (k, l, sw, on) => `<label class="lrow"><input type="checkbox" data-layer="${k}"${on ? ' checked' : ''}><span class="sw round" style="${sw}"></span><span>${l}</span><span class="n">${cnt[k] || ''}</span></label>`;
  $('layerList').innerHTML = Object.entries(ROLES).map(([k, l]) => row(k, l, `background:var(--r-${k});border-color:var(--r-${k})`, S.layers.has(k))).join('')
    + `<div style="border-top:1px solid var(--line);margin:4px 0"></div>` + row('existing', 'Existing plants', 'background:none;border:1.5px dashed var(--exist)', S.showExisting);
}
/* a new key goes just below the plot, to the right of the scale bar; it can then be dragged anywhere */
function togglePlanKey(on) {
  const before = JSON.stringify(S.g), W = num(S.g.width, 10), D = num(S.g.depth, 8), M = Math.max(W, D);
  if (on) S.g.planKey = { x: r2(W * 0.45), y: r2(D + M * 0.05) }; else delete S.g.planKey;
  pushHistory(before); saveGarden(); renderMap();
}
function setAreaInfo(on) { if (!S.g) return; checkpoint(); if (on) S.g.areaInfo = true; else delete S.g.areaInfo; BK.plans = null; saveGarden(); renderMap(); }
function saveLayers() { store.set('gpm.layers', JSON.stringify({ on: [...S.layers], existing: S.showExisting })); }
(() => { try { const v = JSON.parse(store.get('gpm.layers') || 'null'); S.layers = new Set(v?.on || Object.keys(ROLES)); S.showExisting = v?.existing ?? true; } catch { S.layers = new Set(Object.keys(ROLES)); } })();
$('layerBtn').addEventListener('click', e => { e.stopPropagation(); const open = $('layerMenu').hidden; $('layerMenu').hidden = !open; $('layerBtn').setAttribute('aria-expanded', String(open)); renderLayers(); });
$('layerMenu').addEventListener('change', e => {
  if (e.target.id === 'keyToggle') { if (S.g) togglePlanKey(e.target.checked); return; }
  if (e.target.id === 'areaInfoToggle') { setAreaInfo(e.target.checked); return; }
  const k = e.target.dataset.layer; if (!k) return;
  if (k === 'existing') S.showExisting = e.target.checked; else if (e.target.checked) S.layers.add(k); else S.layers.delete(k);
  afterLayerChange();
});
$('layerMenu').addEventListener('click', e => {
  const b = e.target.closest('[data-layers]'); if (!b) return;
  if (b.dataset.layers === 'all') { S.layers = new Set(Object.keys(ROLES)); S.showExisting = true; } else { S.layers = new Set(); S.showExisting = false; }
  afterLayerChange();
});
function afterLayerChange() {
  saveLayers();
  const keep = m => isVisible(plantById(m.it.plantId));
  if (S.multi.length) S.multi = selectedItems().filter(keep).map(({ kind, id }) => ({ kind, id }));
  const it = findSel(); if (it && !isVisible(plantById(it.plantId))) S.sel = null;
  renderLayers(); renderInspector(); renderMap();
}
function closeLayerMenu() { $('layerMenu').hidden = true; $('layerBtn').setAttribute('aria-expanded', 'false'); }
function closeViewMenu() { $('viewMenu').hidden = true; $('viewBtn').setAttribute('aria-expanded', 'false'); }
$('viewBtn').addEventListener('click', e => { e.stopPropagation(); const open = $('viewMenu').hidden; $('viewMenu').hidden = !open; $('viewBtn').setAttribute('aria-expanded', String(open)); });
document.addEventListener('pointerdown', e => { if (!$('viewMenu').hidden && !e.target.closest('#viewMenu, #viewBtn')) closeViewMenu(); });
/* the View button says what is switched on, so a changed view is never a mystery */
function paintViewBtn() {
  const on = [['vPlanted', 'As planted'], ['oudolfBtn', 'Drift'], ['sunBtn', 'Sun']].filter(([id]) => $(id).getAttribute('aria-pressed') === 'true').map(([, l]) => l);
  if (+$('seasonSel').value) on.push(MONTH_NAMES[+$('seasonSel').value - 1]);
  $('viewBtn').textContent = (on.length ? 'View: ' + on.join(', ') : 'View') + ' ▾'; $('viewBtn').classList.toggle('on', !!on.length);
}
new MutationObserver(paintViewBtn).observe($('viewMenu'), { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
$('seasonSel').addEventListener('change', paintViewBtn);
function toggleKeys(open = $('keysPop').hidden) { $('keysPop').hidden = !open; $('keysBtn').setAttribute('aria-expanded', String(open)); }
$('keysBtn').addEventListener('click', () => toggleKeys()); $('keysClose').addEventListener('click', () => toggleKeys(false));
function closeUlMenu() { $('ulMenu').hidden = true; $('ulMenuBtn').setAttribute('aria-expanded', 'false'); }
$('ulMenuBtn').addEventListener('click', e => { e.stopPropagation(); const open = $('ulMenu').hidden; $('ulMenu').hidden = !open; $('ulMenuBtn').setAttribute('aria-expanded', String(open)); });
document.addEventListener('pointerdown', e => { const w = e.target.closest('.menuwrap'); if (!$('ulMenu').hidden && !(w && w.contains($('ulMenu')))) closeUlMenu(); if (!$('layerMenu').hidden && !(w && w.contains($('layerMenu')))) closeLayerMenu(); }, true);
$('newGardenBtn').addEventListener('click', startNewGarden);
$('overlay').addEventListener('click', e => { if (e.target.id === 'ngCancel') { S.newGarden = false; renderOverlay(); } });
$('overlay').addEventListener('submit', async e => {
  e.preventDefault();
  const file = $('ng-file').files?.[0], toMap = !!$('ng-map')?.checked;
  const g = { id: uid(), name: $('ng-name').value.trim() || 'Untitled garden', client: $('ng-client').value.trim(), width: clamp(num($('ng-w').value, 10), 1, 500), depth: clamp(num($('ng-d').value, 8), 1, 500), underlay: null, areas: [], plantings: [], palette: [], updatedAt: Date.now() };
  if (S.online) { const body = { ...g }; delete body.id; try { await S.db.doc('gardens/' + g.id).set(body); } catch (err) { setStatus('Couldn’t create garden: ' + (err?.message || ''), true); return; } setStatus('Saved'); }
  S.gardens.push(g); S.newGarden = false; S.g = JSON.parse(JSON.stringify(g)); clearHistory(); S.sel = null; store.set('gpm.last', g.id); resetView();
  S.tool = 'select'; renderAll();
  if (file) importPlan(file); else if (toMap) openMapPicker(true);
});
$('orderLists').addEventListener('click', e => { const b = e.target.closest('[data-copyorder]'); if (!b) return; const g = orderGroups()[+b.dataset.copyorder]; if (g) copyText(orderText(g), b, 'Copy order'); });
$('copyBtn').addEventListener('click', async () => {
  const rows = scheduleRows();
  const lines = [['Botanical name', 'Common name', 'Layer', 'Qty', 'Supply', 'Unit cost', 'Line total', 'Supplier'].join('\t')]
    .concat(rows.map(r => [botText(r.p), r.p?.common || '', ROLES[r.p?.role] || '', qtyText(r), r.p?.supply || '', num(r.p?.cost).toFixed(2), r.tbc && !r.qty ? 'TBC' : (num(r.p?.cost) * r.qty).toFixed(2), r.p?.supplier || ''].join('\t')));
  const text = lines.join('\n'), b = $('copyBtn');
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
  catch { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); b.textContent = 'Copied'; } catch { b.textContent = 'Copy failed'; } ta.remove(); }
  setTimeout(() => { b.textContent = 'Copy for spreadsheet'; }, 1600);
});
function plural(n, w) { return `${n} ${w}${n === 1 ? '' : 's'}`; }
function openClear() {
  S.confirmMode = 'clear'; $('clearH').textContent = 'Clear this plan?'; $('clearYes').textContent = 'Clear plan';
  $('detailsModal').hidden = true;
  if (!S.g) return;
  const plants = S.g.plantings.reduce((t, x) => t + (x.qty || 1), 0), drifts = S.g.areas.filter(a => a.kind === 'drift').length, beds = S.g.areas.filter(a => a.kind === 'bed').length;
  const parts = [plants && plural(plants, 'plant'), drifts && plural(drifts, 'drift'), beds && plural(beds, 'bed outline')].filter(Boolean);
  $('clearMsg').innerHTML = `This removes ${esc(parts.join(', ').replace(/, ([^,]*)$/, ' and $1'))} from <b>${esc(S.g.name)}</b>. ${S.g.underlay ? 'Your imported site plan stays. ' : ''}If you change your mind, press Undo straight afterwards.`;
  $('clearModal').hidden = false; $('clearNo').focus();
}
function closeClear() { $('clearModal').hidden = true; $('detailsBtn').focus(); }
$('clearBtn').addEventListener('click', openClear);
$('clearNo').addEventListener('click', closeClear);
$('clearModal').addEventListener('click', e => { if (e.target.id === 'clearModal') closeClear(); });
function openDeleteGarden() {
  if (!S.g) return;
  $('detailsModal').hidden = true; S.confirmMode = 'delete';
  const n = S.g.plantings.reduce((t, x) => t + (x.qty || 1), 0) + S.g.areas.length;
  $('clearH').textContent = 'Delete this garden?';
  $('clearMsg').innerHTML = `This permanently deletes <b>${esc(S.g.name)}</b>${n ? `, its ${plural(n, 'plant')}` : ''}${S.g.underlay ? ', its site plan' : ''} and its booklet settings. Your plant library isn’t affected. This can’t be undone.`;
  $('clearYes').textContent = 'Delete garden';
  $('clearModal').hidden = false; $('clearNo').focus();
}
$('deleteGardenBtn').addEventListener('click', openDeleteGarden);
$('backupGardenBtn').addEventListener('click', () => downloadBackup('garden'));
async function deleteGarden() {
  const g = S.g; if (!g) return;
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  unsaved.delete(g.id); if (saving) await saving.catch(() => {});
  try {
    if (S.online) await S.db.doc('gardens/' + g.id).delete();
    const others = S.gardens.filter(x => x.id !== g.id).map(x => libIds(x)), own = [...libIds(g)].filter(id => plantById(id)?.existing && !others.some(l => l.has(id)));
    for (const id of own) { try { if (S.online) await S.db.doc('plants/' + id).delete(); S.plants = S.plants.filter(p => p.id !== id); } catch {} }   // its existing plants go with it
    if (g.underlay?.assetId && S.assets) { try { await S.assets.delete(g.underlay.assetId); } catch {} }
    if (S.assets) for (const q of [...(g.booklet?.extra || []).flatMap(x => x.blocks || []), ...(g.booklet?.boxes || [])]) if (q.img) { try { await S.assets.delete(q.img); } catch {} }
  } catch (e) { setStatus('Couldn’t delete the garden: ' + (e?.message || 'try again'), true); return; }
  S.gardens = S.gardens.filter(x => x.id !== g.id);
  S.g = null; clearHistory(); S.sel = null; S.multi = []; S.cal = null; S.confirm = null; resetView();
  const next = S.gardens.find(x => !x.example) || S.gardens[0];
  if (next) { S.g = JSON.parse(JSON.stringify(next)); store.set('gpm.last', next.id); }
  setStatus(`Deleted “${g.name}”.`);
  renderAll();
}
$('clearYes').addEventListener('click', () => {
  if (S.confirmMode === 'delete') { S.confirmMode = 'clear'; closeClear(); deleteGarden(); return; }
  checkpoint();
  S.g.plantings = []; S.g.areas = []; S.sel = null; S.multi = []; S.hover = null;
  saveGarden(); closeClear(); renderAll();
  setStatus('Plan cleared. Press Undo to bring it back.');
});
document.addEventListener('keydown', e => {
  if (!$('pfafModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closePfaf(); } return; }
  if (!$('batchModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closeBatch(); } return; }
  if (!$('listModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closeList(); } return; }
  if (!$('importModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closeImport(); } return; }
  if (!$('detailsModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closeDetails(); } return; }
  if (!$('ulMenu').hidden && e.key === 'Escape') { closeUlMenu(); $('ulMenuBtn').focus(); return; }
  if (!$('layerMenu').hidden && e.key === 'Escape') { closeLayerMenu(); $('layerBtn').focus(); return; }
  if (!$('plantModal').hidden && e.key === 'Escape') { S.editPlant = null; S.confirm = null; renderLibrary(); return; }
  if (!$('clearModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closeClear(); } return; }
  if (!$('photoModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closePhotoPicker(); } return; }
  if (!$('mapModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); if (!cancelMpDrag()) closeMapPicker(); } return; }
  if (!$('addModal').hidden) { if (e.key === 'Escape') { e.preventDefault(); closeAddPlants(); } return; }
  const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName || '');
  if ((e.ctrlKey || e.metaKey) && !typing && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) { e.preventDefault(); redo(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); undo(); return; }
  if ((e.ctrlKey || e.metaKey) && !typing && !e.altKey && getPage() === 'plan') {
    const k = e.key.toLowerCase();
    if (k === 'd' && (S.sel || S.multi.length)) { e.preventDefault(); duplicateSel(); return; }
    if (k === 'c' && !String(window.getSelection?.() || '') && copySel()) { e.preventDefault(); return; }
    if (k === 'v' && S.clip) { e.preventDefault(); pasteClip(); return; }
  }
  if (document.activeElement?.id === 'txt-t' && (e.key === 'Enter' || e.key === 'Escape')) {   // a label's text: Enter finishes it, Escape leaves the Label tool too
    e.preventDefault(); document.activeElement.blur(); if (e.key === 'Escape') { setTool('select'); select(null); } else renderMap(); return; }
  if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
  if (getPage() !== 'plan') return;   // the plan's keys (Delete, Space, zoom, tools) only work on the plan
  if (e.key.startsWith('Arrow') && getPage() === 'plan' && (S.sel || S.multi.length) && document.activeElement?.id !== 'splitter') {
    const st = snapStep() * (e.shiftKey ? 10 : 1), v = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (v) { e.preventDefault(); nudge(v[0], v[1]); return; }
  }
  if (e.key === '+' || e.key === '=') { zoomBy(1.4); return; }
  if (e.key === '-' || e.key === '_') { zoomBy(1 / 1.4); return; }
  if (e.key === '0') { resetView(); renderMap(); return; }
  if (e.key === ' ') { if (document.activeElement?.closest?.('button, a, summary, [role=button], [role=menuitem]')) return; e.preventDefault(); if (!e.repeat) setTool('select'); return; }   // a focused button still presses with Space
  if ((e.key === 'Delete' || e.key === 'Backspace') && S.lblSel) { e.preventDefault(); labelState(S.lblSel.key, true); return; }
  if (e.key === 'Delete' || e.key === 'Backspace') { if (S.sel || S.multi.length || S.blockSel || S.txtSel || (S.bedSel && S.tool === 'bed')) { e.preventDefault(); removeSel(); } return; }
  if (e.key === 'Enter' && S.tool === 'block') { e.preventDefault(); finishBlock(false); return; }
  if (e.key === 'Enter' && S.tool === 'bed') { e.preventDefault(); finishBed(); return; }
  if (e.key === 'Escape' && S.tool === 'bed' && S.bedDraw?.pts.length) { S.bedDraw = { pts: [] }; renderInspector(); renderMap(); return; }
  if (e.key === 'Escape' && S.tool === 'bed' && S.bedSel) { S.bedSel = null; renderInspector(); renderMap(); return; }
  if (e.key === 'Escape' && !$('keysPop').hidden) { toggleKeys(false); return; }
  if (e.key === 'Escape') { setTool('select'); select(null); return; }
  if (e.key === '?') { toggleKeys(); return; }
  if (e.key.toLowerCase() === 'o' && getPage() === 'plan') { setOudolf(!oudolfOn()); return; }
  const t = TOOLS.find(x => x.key.toLowerCase().split(' or ').includes(e.key.toLowerCase())); if (t) setTool(t.id);
});

