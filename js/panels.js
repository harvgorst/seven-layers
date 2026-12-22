'use strict';
/* ---------- panels ---------- */
function toolSwatch(t) {
  if (t.icon === 'row') return '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M2 6H14" style="stroke:var(--muted)" stroke-width="1"/><circle cx="2.5" cy="6" r="2" style="fill:var(--r-shrub)"/><circle cx="8" cy="6" r="2" style="fill:var(--r-shrub)"/><circle cx="13.5" cy="6" r="2" style="fill:var(--r-shrub)"/></svg>';
  if (t.icon === 'bed') return '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M2 9 C1 4 5 2 9 2.5 C13 3 15 6 13.5 9 C12 11 4 11.5 2 9 Z" fill="none" style="stroke:currentColor" stroke-width="1.4"/></svg>';
  if (t.icon === 'tree') return '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><circle cx="8" cy="6" r="5" fill="none" style="stroke:currentColor" stroke-width="1.3" stroke-dasharray="2.2 1.6"/><circle cx="8" cy="6" r="1.3" style="fill:currentColor"/></svg>';
  if (t.icon === 'text') return '<span class="sw" style="border:0;background:none;line-height:12px;font:700 13px Georgia, serif">T</span>';
  if (t.icon === 'measure') return '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1.5 6H14.5M1.5 2.5V9.5M14.5 2.5V9.5" fill="none" style="stroke:currentColor" stroke-width="1.3"/></svg>';
  if (!t.sw) return '<span class="sw" style="border:0;background:none;line-height:12px">↖</span>';
  if (t.blob) return `<svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true"><path d="M2 7 C1 3 5 1 8 2 C12 3 13 6 11 9 C9 11 4 11 2 7 Z" style="fill:${t.sw};stroke:var(--muted)" stroke-width="1" ${t.dashed ? 'stroke-dasharray="2 1.5"' : ''}/></svg>`;
  return `<span class="sw${t.round ? ' round' : ''}" style="background:${t.sw}"></span>`;
}
function renderTools() {
  $('tools').innerHTML = TOOLS.map(t => `<button type="button" class="tool" data-tool="${t.id}" aria-pressed="${S.tool === t.id}" title="${t.label} (${t.key})">${toolSwatch(t)}${t.label}</button>`).join('');
  const needSp = (S.tool === 'plant' || S.tool === 'row') && !S.activePlant;
  const ap = plantById(S.activePlant)?.common || '';
  let h = HINTS[S.tool] || '';
  if (needSp) h = 'Pick a species in the plant library first.';
  else if (S.tool === 'plant') h = `Placing ${ap}. Click the plan to drop one anywhere; set the quantity for a group.`;
  else if (S.tool === 'row' && S.row?.a) h = 'Now click where the row ends. Hold Shift to keep it level, upright or at 45°. Esc cancels.';
  else if (S.tool === 'measure' && S.meas?.a && !S.meas.b) h = 'Now click the second point.';
  else if (S.tool === 'scale' && S.cal?.a && !S.cal.b) h = 'Now click the second point.';
  else if (S.season && S.tool === 'select' && S.g) {
    const sp = new Map(); for (const x of [...S.g.plantings, ...S.g.areas]) { const p = plantById(x.plantId); if (p && isVisible(p)) sp.set(p.id, seasonOf(p, S.season).what); }
    const v = [...sp.values()], n = k => v.filter(k).length;
    h = `${MONTH_NAMES[S.season - 1]}: ${n(w => w === 'flower')} of ${v.length} species in flower, ${n(w => w && w !== 'flower' && w !== 'evergreen')} with a harvest, berries, autumn colour, stems or foliage, ${n(w => w === 'evergreen')} evergreen. The rest are drawn faint.`;
  }
  else if (S.tool === 'select' && S.g && !S.g.underlay) h = 'Start with Background ▾ to bring in your survey, or draw straight onto the plot. ' + HINTS.select;
  else if (S.tool === 'select' && S.g?.underlay && !S.g.underlay.calibrated) h = 'Your plan isn’t scaled yet. Use Set scale and click two points a known distance apart.';
  $('hint').textContent = h; $('hint').title = h;
  const u = S.g?.underlay;
  $('ulImport').disabled = !S.g || S.busy || (S.loaded && S.online && !S.assets); $('geoImport').disabled = !S.g;
  $('ulImport').textContent = S.busy ? 'Importing…' : u ? 'Replace plan…' : 'Import plan…';
  $('ulMenuBtn').textContent = (u && !u.calibrated ? 'Background · not scaled' : 'Background') + ' ▾';
  updateClear();
  $('ulScale').disabled = !u; $('ulRemove').disabled = !u; $('ulToggle').disabled = !u; $('ulOpacity').disabled = !u;
  $('ulScale').setAttribute('aria-pressed', S.tool === 'scale');
  $('cropTool').setAttribute('aria-pressed', S.tool === 'crop'); $('cropTool').disabled = $('cropTrim').disabled = !S.g;
  $('ulToggle').textContent = S.ulHidden ? 'Show plan' : 'Hide plan';
  { const a = S.g?.aerial; $('aerPick').disabled = !S.g; $('aerPick').textContent = a ? 'Move on the map…' : 'Aerial photo from map…'; for (const id of ['aerOpacity', 'aerToggle', 'aerRemove']) $(id).disabled = !a; $('aerToggle').textContent = S.aerHidden ? 'Show aerial photo' : 'Hide aerial photo'; if (a && document.activeElement !== $('aerOpacity')) $('aerOpacity').value = Math.round(num(a.opacity, 0.9) * 100); renderAerBanner(); }
  if (u && document.activeElement !== $('ulOpacity')) $('ulOpacity').value = Math.round(num(u.opacity, 0.6) * 100);
}
/* library filters: any mix of layers, and "In this garden"; remembered on this computer */
const LIBF = (() => { try { const v = JSON.parse(store.get('gpm.libfilter') || 'null'); return { layers: new Set((v?.layers || []).filter(k => ROLES[k])), used: !!v?.used }; } catch { return { layers: new Set(), used: false }; } })();
const saveLibF = () => store.set('gpm.libfilter', JSON.stringify({ layers: [...LIBF.layers], used: LIBF.used }));
/* each garden has its own plant library: the species chosen for that design (and anything already on its plan).
   Gardens from before this kept no list, so theirs is simply what's on the plan. */
function libIds(g = S.g) { const ids = new Set(g?.palette || []); if (g) { for (const x of g.plantings) ids.add(x.plantId); for (const a of g.areas) ids.add(a.plantId); for (const it of g.unplaced || []) ids.add(it.pid); } return ids; }
function addToLibrary(ids) {
  if (!S.g || !ids.length) return 0;
  const have = libIds(), add = ids.filter(id => !have.has(id) && plantById(id)); if (!add.length) return 0;
  checkpoint(); S.g.palette = [...new Set([...(S.g.palette || [...have]), ...add])]; saveGarden(); return add.length;
}
function removeFromLibrary(id) {
  if (!S.g) return false;
  const used = usedHere(); if (used.has(id) || offList().some(it => it.pid === id)) return false;
  checkpoint(); S.g.palette = [...libIds()].filter(x => x !== id); if (S.activePlant === id) S.activePlant = null; saveGarden(); return true;
}
function usedHere() { const u = new Set(); if (S.g) { for (const x of S.g.plantings) u.add(x.plantId); for (const a of S.g.areas) u.add(a.plantId); } return u; }
function renderLibChips() {
  const el = $('libChips'); if (!el) return;
  const lib = libIds(), mine = S.plants.filter(p => lib.has(p.id)), count = {}; for (const p of mine) { const k = layerOf(p.role); count[k] = (count[k] || 0) + 1; }
  const present = LAYER_ORDER.filter(k => count[k] || LIBF.layers.has(k));   // a chosen layer stays on show (even empty) so it can be switched off
  el.hidden = mine.length < 2;
  el.innerHTML = `<button type="button" data-lf="all" aria-pressed="${!LIBF.layers.size}">All <i>${mine.length}</i></button>`
    + present.map(k => `<button type="button" data-lf="${k}" aria-pressed="${LIBF.layers.has(k)}"><span class="d" style="width:8px;height:8px;border-radius:50%;background:var(--r-${k})"></span>${esc(ROLES[k])} <i>${count[k] || 0}</i></button>`).join('')
    + `<span class="sep"></span><button type="button" data-lf="used" aria-pressed="${LIBF.used}" title="Only the species already on the plan">On the plan <i>${S.plants.filter(p => usedHere().has(p.id)).length}</i></button>`;
}
/* going from the list to a species' editor and back keeps the list where it was scrolled to */
function renderLibrary() {
  const card = $('libPane').closest('.card'), inList = !$('libPane').hidden && $('editPane').hidden, toEdit = !!S.editPlant && getPage() !== 'database';
  if (inList && toEdit) S.libScroll = card.scrollTop;
  drawLibrary();
  if (inList && toEdit) card.scrollTop = 0;
  else if (!inList && !toEdit && S.libScroll != null) { const y = S.libScroll; S.libScroll = null; card.scrollTop = y; requestAnimationFrame(() => { card.scrollTop = y; }); }   // again once the list is laid out
}
function drawLibrary() {
  ensureColours();   // so the swatches match the plan from the start
  $('libPane').hidden = !!S.editPlant; $('editPane').hidden = !S.editPlant; $('addPlantBtn').hidden = !!S.editPlant;
  const inDb = getPage() === 'database';
  $('plantModal').hidden = !(S.editPlant && inDb);
  if (S.editPlant && inDb) { $('libPane').hidden = false; $('editPane').hidden = true; $('addPlantBtn').hidden = false; renderPlantEditor($('plantModalBody')); return; }
  if (S.editPlant) { renderPlantEditor($('editPane')); return; }
  $('editPane').innerHTML = '';
  const q = S.filter.trim().toLowerCase(), used = LIBF.used ? usedHere() : null;
  const lib = libIds();
  if (S.g && !lib.size) { $('lib').innerHTML = `<li class="empty" style="display:block;cursor:default">This garden’s plant library is empty. Use <b>Add plants</b> to bring species in from your plant database, or to make new ones. Each garden keeps its own list; your plant database stays as it is.</li>`; return; }
  const list = S.plants.map(p => plantById(p.id)).filter(p => (!S.g || lib.has(p.id)) && (!q || [p.common, p.botanical, p.cultivar, ROLES[p.role]].join(' ').toLowerCase().includes(q)) && (!LIBF.layers.size || LIBF.layers.has(layerOf(p.role))) && (!used || used.has(p.id)))
    .sort((a, b) => (LAYER_ORDER.indexOf(layerOf(a.role)) - LAYER_ORDER.indexOf(layerOf(b.role))) || (a.common || '').localeCompare(b.common || ''));
  renderLibChips();
  if (!S.plants.length) { $('lib').innerHTML = `<li class="empty" style="display:block;cursor:default">${S.loaded ? 'Your plant database is empty. Use <b>Add plants</b> to make your first species, or to pick from Plants For A Future. Every species you add is kept for all your gardens.' : 'Loading your plant library…'}</li>`; return; }
  if (!list.length) { $('lib').innerHTML = `<li class="empty" style="display:block;cursor:default">${q ? `No species match “${esc(S.filter)}”` : 'No species'}${LIBF.layers.size || LIBF.used ? ' with these filters. Click All to see everything.' : '.'}</li>`; return; }
  /* grouped under each layer, so a long library is easy to scan */
  const groups = new Set(list.map(p => layerOf(p.role))).size > 1, onPlan = usedHere(); S.libUsed = usedKey();
  $('lib').innerHTML = list.map((p, i) => (groups && (i === 0 || layerOf(list[i - 1].role) !== layerOf(p.role)) ? `<li class="lh" aria-hidden="true" style="--lc:var(--r-${layerOf(p.role)})">${esc(ROLES[layerOf(p.role)])}</li>` : '') + `<li data-pid="${p.id}" aria-selected="${S.activePlant === p.id}" title="Click to plant · double-click to select all of these on the plan">${plantSwatch(p)}<span class="nm"><b><span class="cn" title="${esc(p.common ? withCultivar(p.common, p) : 'Unnamed')}">${esc(p.common ? withCultivar(p.common, p) : 'Unnamed')}</span>${p.existing ? '<span class="ex exist">Existing</span>' : ''}${p.example ? '<span class="ex">Example</span>' : ''}${onPlan.has(p.id) && !p.existing ? '<span class="ex onplan" title="Already placed on this plan">On plan</span>' : ''}</b><i>${esc(p.botanical)}</i></span><span class="meta">${num(p.spread).toFixed(1)} m<br>${p.existing ? 'on site' : p.cost == null || p.cost === '' ? 'no price' : money(num(p.cost))}</span><span class="lacts"><button type="button" class="btn sm" data-edit="${p.id}" aria-label="Edit ${esc(p.common)}">Edit</button><button type="button" class="btn sm" data-dup="${p.id}" aria-label="Duplicate ${esc(p.common)}" title="Make a copy of this species to change, such as another cultivar">Duplicate</button></span></li>`).join('');
}
function opt(map, v, blank) { return (blank ? `<option value="">${blank}</option>` : '') + Object.entries(map).map(([k, l]) => `<option value="${k}"${k === v ? ' selected' : ''}>${l}</option>`).join(''); }
/* height, spread and layer for one planting or many at once, over their species' own: a blank field follows the species */
function ownSize(pls, label, part) {   // part: 'size' for the size alone, 'layer' for the layer and reset, or both
  const sp = pls.map(x => plantById(x.plantId)), multi = pls.length > 1;
  const same = f => pls.every(x => (x[f] ?? '') === (pls[0][f] ?? '')) ? (pls[0][f] ?? '') : null;
  const oneSp = sp.every(p => p.id === sp[0].id) ? sp[0] : null;
  const ph = f => oneSp ? num(oneSp[f]).toFixed(1) : '';
  const h = same('height'), s = same('spread'), r = same('role');
  const grid = sp.some(p => onGrid(p)), lays = OWN_LAYERS[kindOf(sp[0])], sameLays = lays && sp.every(p => (OWN_LAYERS[kindOf(p)] || []).join() === lays.join());
  const id = k => multi ? 'ms-' + k : 'pl-' + k, of = multi ? 'these plants' : 'this plant';
  const num1 = (f, v, aria) => `<input id="${id(f[0])}" class="n" aria-label="${aria} of ${of} in metres" type="number" min="0" step="0.1" data-mf="${f}" value="${v ?? ''}" placeholder="${v === null ? '' : ph(f)}">`;
  const own = pls.some(x => num(x.height) > 0 || num(x.spread) > 0 || x.role);
  const size = `<span class="pf" title="Leave blank to follow the species"><span>${label}</span>${num1('height', h, 'Height')}${grid ? '<span class="pv">m tall</span>' : `<span class="pv">×</span>${num1('spread', s, 'Spread')}<span class="pv">m</span>`}</span>`;
  const rest = (sameLays ? `<label class="pf"><span>Layer</span><select id="${id('layer')}" data-mf="role">${r === null ? '<option value="__mixed" selected disabled></option>' : ''}<option value=""${r === '' ? ' selected' : ''}>As species${oneSp ? ' (' + esc(ROLES[oneSp.role] || oneSp.role) + ')' : ''}</option>${lays.map(k => `<option value="${k}"${r === k ? ' selected' : ''}>${ROLES[k]}</option>`).join('')}</select></label>` : '')
    + (own ? `<button class="btn sm" type="button" data-act="ownReset" title="Clear ${of}' own height, spread and layer">Use species size</button>` : '');
  return part === 'size' ? size : part === 'layer' ? rest : size + rest;
}
function speciesOpts(sel) { return S.plants.slice().sort((a, b) => (a.common || '').localeCompare(b.common || '')).map(x => `<option value="${x.id}"${x.id === sel ? ' selected' : ''}>${esc(x.common)}</option>`).join(''); }
/* the species' own plan settings, in the bar beside its name: colour, pattern and size, kept with the species and undoable */
function speciesBar(p, part) {   // part: 'colour' for the colour alone, 'rest' for everything else, or all of it
  if (!p) return '';
  const st = speciesStyle(p), k = kindOf(p), reset = S.g?.spOver?.[p.id] ? '<button class="btn sm" type="button" data-act="spAutoStyle" title="Use the colour, pattern and size from the plant database again">Reset</button>' : '';
  const colour = `<div class="pf"><span>Colour</span><input type="color" data-sp="planColor" data-spid="${esc(p.id)}" value="${st.col}" aria-label="Colour of every ${esc(p.common || 'plant of this species')}" style="width:34px;height:24px;padding:1px">${part ? '' : reset}</div>`;
  if (part === 'colour') return colour;
  return `<span class="ssub">Every ${esc(withCultivar(p.common || 'plant of this species', p))} in this garden</span>
    ${part ? (reset ? `<div class="pf"><span></span>${reset.replace('>Reset<', '>Use plant database settings<')}</div>` : '') : colour}
    ${k === 'bulb' ? '' : `<label class="pf"><span>Pattern</span><select data-sp="planPattern" data-spid="${esc(p.id)}" aria-label="Plan pattern"><option value="">Automatic</option>${opt(PATTERNS, p.planPattern || '')}</select></label>`}
    ${k === 'bulb' ? `<label class="pf"><span>Spacing</span><input class="n" type="number" min="0.05" max="2" step="0.01" data-sp="spacing" data-spid="${esc(p.id)}" value="${+spacingOf(p).toFixed(2)}" aria-label="Bulb spacing in metres"><span class="pv">m</span></label>` : ''}
    ${k === 'structure' ? `<label class="pf"><span>Height</span><input class="n" type="number" min="0" max="60" step="0.1" data-sp="height" data-spid="${esc(p.id)}" value="${num(p.height)}" aria-label="Height in metres"><span class="pv">m</span></label>
    <label class="pf"><span>Spread</span><input class="n" type="number" min="0.05" max="40" step="0.1" data-sp="spread" data-spid="${esc(p.id)}" value="${num(p.spread, 0.5)}" aria-label="Spread in metres"><span class="pv">m</span></label>` : ''}`;
}
/* several species selected: the same fields as for one, set on all of them. Like a font size over mixed text, a field
   they differ in is left blank, and whatever is picked there is given to every one */
function speciesBarMany(sps, part) {
  if (sps.length === 1) return speciesBar(sps[0], part);
  const ids = esc(sps.map(p => p.id).join()), same = f => { const v = sps.map(f); return v.every(x => x === v[0]) ? v[0] : null; };
  const col = same(p => speciesStyle(p).col.toLowerCase()), pat = same(p => p.planPattern || ''), k = same(kindOf);
  const n1 = (f, v, min, max, step, aria) => `<input class="n" type="number" min="${min}" max="${max}" step="${step}" data-sp="${f}" data-spids="${ids}" value="${v ?? ''}" aria-label="${aria} of all ${sps.length} species">`;
  const colour = `<div class="pf"><span>Colour</span><input type="color"${col ? '' : ' class="blank"'} data-sp="planColor" data-spids="${ids}" value="${col || '#000000'}" aria-label="Colour of all ${sps.length} species" title="${col ? 'Sets the colour of all of them' : 'They differ now; a colour picked here is given to all of them'}" style="width:34px;height:24px;padding:1px"></div>`;
  if (part === 'colour') return colour;
  return `<span class="ssub">${sps.length === 2 ? 'Both species' : `All ${sps.length} species`} in this garden</span>
    ${part ? '' : colour}
    ${sps.some(p => kindOf(p) === 'bulb') ? '' : `<label class="pf"><span>Pattern</span><select data-sp="planPattern" data-spids="${ids}" aria-label="Plan pattern of all ${sps.length} species">${pat === null ? '<option value="__mixed" selected disabled></option>' : ''}<option value="">Automatic</option>${opt(PATTERNS, pat ?? '__none')}</select></label>`}
    ${k === 'bulb' ? `<label class="pf"><span>Spacing</span>${n1('spacing', same(p => +spacingOf(p).toFixed(2)), 0.05, 2, 0.01, 'Bulb spacing')}<span class="pv">m</span></label>` : ''}
    ${k === 'structure' ? `<label class="pf"><span>Height</span>${n1('height', same(p => num(p.height)), 0, 60, 0.1, 'Height')}<span class="pv">m</span></label>
    <label class="pf"><span>Spread</span>${n1('spread', same(p => num(p.spread, 0.5)), 0.05, 40, 0.1, 'Spread')}<span class="pv">m</span></label>` : ''}`;
}
/* whatever is selected is edited in a panel of its own above the plant library, where every field has room;
   in a narrow window, where the library sits below the plan, it stays under the toolbar and wraps onto more lines */
let INSP_SIDE = false;
const sideRoom = () => false;   // the selection bar sits along the top of the plan, whatever the window
/* the bar keeps what is changed while planting; the rest opens from More, in a card under the bar */
let inspMoreOpen = false, inspMoreHtml = '';
const inspMoreBtn = html => { inspMoreHtml = html; return `<button class="btn sm" type="button" data-act="inspMore" aria-expanded="${inspMoreOpen}" aria-controls="inspMore">More ▾</button>`; };
const INSP_MORE = document.createElement('div'); INSP_MORE.id = 'inspMore'; INSP_MORE.className = 'insp inside inspmore'; INSP_MORE.hidden = true; document.body.appendChild(INSP_MORE);
function paintInspMore() {
  const btn = $('inspector').hidden ? null : $('inspector').querySelector('[data-act=inspMore]');
  if (!btn || !inspMoreOpen || !inspMoreHtml) { INSP_MORE.hidden = true; if (!btn) inspMoreOpen = false; return; }
  const key = JSON.stringify([S.sel, S.multi]), typing = INSP_MORE.contains(document.activeElement) && /^(INPUT|SELECT)$/.test(document.activeElement.tagName);
  if (!typing || INSP_MORE.dataset.key !== key) { INSP_MORE.innerHTML = inspMoreHtml; INSP_MORE.dataset.key = key; }   // a field being typed in is left alone
  INSP_MORE.hidden = false;
  const r = btn.getBoundingClientRect(), w = INSP_MORE.offsetWidth;
  INSP_MORE.style.left = Math.max(6, Math.min(r.right - w, innerWidth - w - 6)) + 'px'; INSP_MORE.style.top = (r.bottom + 6) + 'px';
}
function toggleInspMore(open = !inspMoreOpen) { inspMoreOpen = open; $('inspector').querySelector('[data-act=inspMore]')?.setAttribute('aria-expanded', open); paintInspMore(); }
document.addEventListener('pointerdown', e => { if (inspMoreOpen && !e.target.closest('#inspMore, [data-act=inspMore]')) toggleInspMore(false); });
addEventListener('resize', () => { if (inspMoreOpen) paintInspMore(); });
function renderInspector() { flushSpLive(); INSP_SIDE = false; inspMoreHtml = ''; renderInspectorBody(); placeInspector(); paintInspMore(); }
function placeInspector() {
  const el = $('inspector'), sel = INSP_SIDE && !el.hidden, side = sel && sideRoom(), home = side ? $('selPane') : document.querySelector('.props');
  if (el.parentElement !== home) home.prepend(el);
  $('selCard').hidden = !side; el.classList.toggle('inside', side);
  if (side) { $('hint').hidden = false; $('selH').textContent = S.multi.length ? 'Selected' : 'Selected: ' + (el.querySelector('.pk')?.textContent.trim() || ''); }
}
matchMedia('(min-width: 1201px)').addEventListener?.('change', () => renderInspector());
function renderInspectorBody() {
  paintOudolfBtn();
  const el = $('inspector'), hint = $('hint'); el.classList.remove('wrap');
  if (S.confirm === 'underlay') {
    hint.hidden = true; el.hidden = false;
    el.innerHTML = `<span class="confirm-inline"><span>Remove <i>${esc(S.g?.underlay?.name || 'the plan')}</i> from this garden? Your plants stay where they are. This can’t be undone.</span><button class="btn sm danger" type="button" data-act="ulRemoveYes">Remove plan</button><button class="btn sm" type="button" data-act="ulRemoveNo">Keep it</button></span>`;
    return;
  }
  if (S.tool === 'scale' && S.cal?.b) {
    hint.hidden = true; el.hidden = false;
    const cur = Math.hypot(S.cal.b.x - S.cal.a.x, S.cal.b.y - S.cal.a.y);
    el.innerHTML = `<span class="pk">Set scale</span>
      <label class="pf"><span>Real distance between the points</span><input id="cal-m" class="n" type="number" min="0.01" step="0.01" value="${cur.toFixed(2)}"><span class="pv">m</span></label>
      <span class="pv">Currently measures ${cur.toFixed(2)} m</span>
      <span class="acts"><button class="btn sm primary" type="button" data-act="calApply">Apply scale</button><button class="btn sm" type="button" data-act="calCancel">Cancel</button></span>`;
    setTimeout(() => { const i = $('cal-m'); if (i) { i.focus(); i.select(); } }, 0);
    return;
  }
  if (S.tool === 'bed') {
    const n = S.bedDraw?.pts.length || 0, sb = beds().find(b => b.id === S.bedSel);
    if (n || sb) {
      hint.hidden = true; el.hidden = false; INSP_SIDE = !n;
      el.innerHTML = n ? `<span class="pk">New area</span><span class="pv">${plural(n, 'corner')}. Click the first corner again, or press Enter, to close the bed. Esc starts again.</span>
        <span class="acts"><button class="btn sm primary" type="button" data-act="bedDone"${n < 3 ? ' disabled' : ''}>Close area</button></span>`
        : `<span class="pk">${esc((sb.name || '').trim() || areaDefault(sb))}</span>
          <label class="pf"><span>Name</span><input id="bed-name" type="text" maxlength="60" value="${esc(sb.name || '')}" placeholder="e.g. Front border" style="width:11em"></label>
          <label class="pf"><span>Type</span><select id="bed-type" aria-label="Area type">${Object.entries(AREA_KINDS).map(([k, l]) => `<option value="${k}"${areaKind(sb) === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
          ${areaKind(sb) === 'hedge' ? `<label class="pf"><span>Leaf</span><select id="area-leaf" aria-label="Evergreen or deciduous"><option value="evergreen">Evergreen</option><option value="deciduous"${leafOf(sb) === 'deciduous' ? ' selected' : ''}>Deciduous</option></select></label>` : ''}
          ${['building', 'hedge'].includes(areaKind(sb)) ? `<label class="pf"><span>Height</span><input id="area-bh" type="number" min="0.5" max="100" step="0.5" value="${bhOf(sb)}" style="width:4.5em" aria-label="Height in metres"></label>` : ''}
          ${areaKind(sb) === 'path' ? `<label class="pf"><span>Surface</span><select id="area-surf" aria-label="Surface">${Object.entries(SURFACES).map(([k, [l]]) => `<option value="${k}"${surfOf(sb) === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}
          ${areaKind(sb) === 'water' ? `<label class="pf"><span>Kind</span><select id="area-water" aria-label="Kind of water">${Object.entries(WATERS).map(([k, l]) => `<option value="${k}"${waterOf(sb) === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}
          ${sb.wood ? (w => `<label class="pf"><span>Canopy height</span><input id="wood-h" type="number" min="1" max="60" step="0.5" value="${w.h}" style="width:4.5em" aria-label="Canopy height in metres"></label>
          <label class="pf"><span>Canopy</span><select id="wood-dens" aria-label="Canopy density">${Object.entries(WOOD_DENS).map(([k, [l]]) => `<option value="${k}"${w.dens === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
          <label class="pf"><span>Leaf</span><select id="wood-leaf" aria-label="Deciduous or evergreen"><option value="deciduous">Deciduous</option><option value="evergreen"${w.leaf === 'evergreen' ? ' selected' : ''}>Evergreen</option></select></label>`)(woodOf(sb)) : ''}
          <label class="pf"><span>Colour</span><input id="bed-col" type="color" value="${/^#[0-9a-f]{6}$/i.test(sb.color || '') ? sb.color : ['line', 'zone'].includes(areaKind(sb)) ? '#2F2B25' : /^#/.test(bedFill(sb)) ? bedFill(sb) : '#E9E1D2'}" aria-label="Area colour" style="width:34px;height:24px;padding:1px"></label>${sb.color ? '<button class="btn sm" type="button" data-act="bedNoCol">No colour</button>' : ''}
          ${plantable(sb) ? `<label class="pf"><span>Drawing</span><select id="area-draw" aria-label="How the planting in this bed is drawn"><option value="circles">Tight circles</option><option value="oudolf"${odBed(sb) ? ' selected' : ''}>Oudolf</option></select></label>` : ''}
          <label class="checks"><input type="checkbox" id="area-straight"${sb.straight ? ' checked' : ''}> Straight edges</label>
          <span class="pv">${({ wood: `${bedAreaOf(sb).toFixed(0)} m² of existing woodland, kept. Its canopy casts shade in the Sun view, and shade plants can go beneath it as in any bed. `, building: 'A building: it casts shade in the Sun view at its height. Plants can still go on it, for a green roof. ', hedge: 'A hedge: it casts shade in the Sun view at its height (lighter when a deciduous hedge is bare), Draw it as a strip along its line. ', path: 'A path or hard surface. ', line: 'Just a line: a boundary drawn on the plan, with no fill, name or planting. Pick it by clicking its line. ', zone: 'A zone: a dashed outline with its name on the plan. Plants inside it are listed under its name in the plant schedule. Pick it by clicking its line. ', water: 'Water: aquatic and marginal plants can go in it or along its edge. ', guild: 'A guild: a group of plants that support each other, named after its tallest plant unless you name it, and listed together in the schedule and presentation. ', bed: 'A border bed. ' })[areaKind(sb)] || ''}${bedAreaOf(sb).toFixed(2)} m² · drag it to move it (its planting comes too), drag a point to reshape it, drag a small dot between points to add one, double-tap a point to remove it.${plantable(sb) ? ' The planting grid is centred on the bed, and Oudolf areas stop at its edge.' : ''}</span>
        <span class="acts">${['line', 'zone'].includes(areaKind(sb)) && !listItems(sb).length ? '' : `<button class="btn sm" type="button" data-act="bedList" title="Plants for this area that aren’t placed one by one, such as a mixed hedge: counted in the schedule and listed under its name">Plant list${listItems(sb).length ? ` (${listTotal(sb)})` : '…'}</button>`}<span class="seg" role="group" aria-label="Turn the area"><button class="btn sm" type="button" data-act="bedTurn" data-deg="-15" title="Turn 15° anticlockwise (or drag the round handle above the area)" aria-label="Turn 15 degrees anticlockwise">↺</button><button class="btn sm" type="button" data-act="bedTurn" data-deg="15" title="Turn 15° clockwise (or drag the round handle above the area)" aria-label="Turn 15 degrees clockwise">↻</button></span><button class="btn sm danger" type="button" data-act="bedDel">Remove area</button><button class="btn sm" type="button" data-act="bedNew" title="Draw another area: outline, rectangle or circle (Esc)">New area</button><button class="btn sm" type="button" data-act="bedOff">Done</button></span>`;
      return;
    }
    hint.hidden = true; el.hidden = false; const sh = bedShape();
    el.innerHTML = `<span class="pk">New area</span>
      <div class="seg" role="group" aria-label="Shape">${[['outline', 'Outline'], ['rect', 'Rectangle'], ['circle', 'Circle']].map(([k, l]) => `<button type="button" class="btn sm" data-bedshape="${k}" aria-pressed="${sh === k}">${l}</button>`).join('')}</div>
      <span class="pv">${{ outline: 'Click round the edge, then click the first point again to close it.', rect: 'Drag from one corner to the opposite corner.', circle: 'Drag from the centre out to the edge.' }[sh]} Click an area to change it.</span>`;
    return;
  }
  if (S.tool === 'block') {
    hint.hidden = true; el.hidden = false; const n = S.blk?.pts.length || 0;
    el.innerHTML = `<span class="pk">Building or fence</span>
      <label class="pf"><span>Height</span><input id="blk-h" class="n" type="number" min="0.1" max="100" step="0.1" value="${S.blk?.h ?? 1.8}"><span class="pv">m</span></label>
      <span class="pv">${n ? plural(n, 'corner') + '. ' : ''}Click each corner. Click the first corner again to close a building; Finish leaves it open, for a fence or wall.</span>
      <span class="acts"><button class="btn sm primary" type="button" data-act="blkDone"${n < 2 ? ' disabled' : ''}>Finish</button><button class="btn sm" type="button" data-act="blkCancel">Cancel</button></span>`;
    return;
  }
  const txt = S.txtSel && S.g ? (S.g.texts || []).find(x => x.id === S.txtSel) : null;
  if (txt) { INSP_SIDE = true;
    hint.hidden = true; el.hidden = false;
    el.innerHTML = `<span class="pk">Label</span>
      <label class="pf"><span>Text</span><input id="txt-t" type="text" data-txt="t" maxlength="200" value="${esc(txt.t)}" placeholder="Type the label" style="width:clamp(120px, 16vw, 240px)"></label>
      <label class="pf"><span>Size</span><span class="txtsz"><input type="number" data-txt="s" min="30" max="500" step="5" value="${Math.round(num(txt.s, 1) * 100)}" aria-label="Label size, per cent">%</span></label>
      <span class="pf"><span class="txtcap">Style</span><span class="seg txtfmt" role="group" aria-label="Formatting">${(st => [['b', 'Bold', '<b>B</b>', st.bold], ['i', 'Italic', '<i>I</i>', st.italic], ['u', 'Underline', '<u>U</u>', st.under], ['k', 'Capitals', 'AA', st.caps]].map(([k, l, g, on]) => `<button type="button" data-txtf="${k}" aria-pressed="${on}" title="${l}" aria-label="${l}">${g}</button>`).join(''))(txtStyle(txt))}</span></span>
      <span class="pf"><span class="txtcap">Align</span><span class="seg txtfmt" role="group" aria-label="Alignment">${[['start', 'Left', '⇤'], ['middle', 'Centre', '↔'], ['end', 'Right', '⇥']].map(([k, l, g]) => `<button type="button" data-txta="${k}" aria-pressed="${txtStyle(txt).align === k}" title="Align ${l.toLowerCase()} on the point" aria-label="${l}">${g}</button>`).join('')}</span></span>
      <span class="pf"><span class="txtcap">Colour</span><span class="txtcols" role="group" aria-label="Colour">${TXT_COLS.map(([c, l]) => `<button type="button" data-txtc="${c}" aria-pressed="${txtStyle(txt).col === c}" title="${l}" aria-label="${l}"${c ? ` style="background:${c}"` : ' class="auto"'}>${c ? '' : 'A'}</button>`).join('')}</span></span>
      <span class="acts"><button class="btn sm danger" type="button" data-act="delete">Remove</button></span>`;
    return;
  }
  const blkSel = S.blockSel && S.g ? (S.g.blocks || []).find(b => b.id === S.blockSel) : null;
  if (blkSel) { INSP_SIDE = true;
    hint.hidden = true; el.hidden = false;
    el.innerHTML = `<span class="pk">${blkSel.closed ? 'Building' : 'Fence or wall'}</span>
      <label class="pf"><span>Height</span><input id="blk-eh" class="n" type="number" min="0.1" max="100" step="0.1" data-blk="h" value="${blkSel.h}"><span class="pv">m</span></label>
      <span class="pv">Casts shadows in the sun study. It isn’t part of the planting plan, schedule or booklet.</span>
      <span class="acts"><button class="btn sm danger" type="button" data-act="delete">Remove</button></span>`;
    return;
  }
  if (S.tool === 'tree' && !S.sel && !S.multi.length) {
    const ex = [...libIds()].map(plantById).filter(p => p?.existing).sort((a, b) => (a.common || '').localeCompare(b.common || ''));
    if (S.exPick && !ex.some(p => p.id === S.exPick)) S.exPick = '';
    hint.hidden = true; el.hidden = false;
    el.innerHTML = `<span class="pk">Existing plant</span>
      <label class="pf"><span>What it is</span><select id="ex-pick" aria-label="Which existing plant">${ex.map(p => `<option value="${p.id}"${S.exPick === p.id ? ' selected' : ''}>${esc(withCultivar(p.common || p.botanical || 'Unnamed', p))}</option>`).join('')}<option value=""${S.exPick ? '' : ' selected'}>A new one…</option></select></label>
      ${S.exPick ? '' : `<label class="pf"><span>Name</span><input id="ex-name" type="text" list="ex-pfaf" placeholder="Optional, e.g. Oak" value="${esc(S.exName || '')}" autocomplete="off" style="width:15em"></label><datalist id="ex-pfaf"></datalist><button class="btn sm quiet" type="button" id="exPfafBtn">Find in PFAF…</button>`}
      <span class="pv" title="A name the PFAF list knows fills in its layer and height. With no name, it goes in as an unnamed tree or shrub to name later.">Drag from the trunk out to the edge of its spread.</span>`;
    return;
  }
  if (S.tool === 'plant' && S.activePlant && !S.sel && !S.multi.length) {
    const p = plantById(S.activePlant);
    hint.hidden = true; el.hidden = false;
    el.innerHTML = `<span class="pk">${plantSwatch(p, 14)}${esc(p?.common || 'Plant')}</span>
      ${speciesBar(p)}
      ${kindOf(p) === 'field' && anyOudolf() ? `<label class="pf"><span>Plants per m²</span><input id="pt-dens" class="n" type="number" min="0.1" max="200" step="0.5" value="${+densityOf(p).toFixed(1)}"></label>` : ''}
      ${kindOf(p) === 'field' ? `<label class="pf"><span>Grid</span><input id="pg-space" class="n" type="number" min="0.05" max="2" step="0.05" value="${gridSpace()}"><span class="pv">m</span></label>` : ''}
      <span class="pv">${{ field: (anyOudolf() ? 'In an Oudolf bed, paint this plant’s area; painting over a neighbour moves the border between them. In other beds, click or drag to paint onto the grid. ' : 'In a bed, click or drag to paint onto the planting grid; hold Shift to place one off the grid. ') + 'Outside the beds, each click places one plant. Alt-drag rubs out.',
        bulb: `Bulbs are their own layer, planned over the planting: paint them on a ${Math.round(spacingOf(p) * 100)} cm grid among the perennials. Alt-drag rubs out bulbs only.`,
        structure: 'Trees, shrubs and climbers go exactly where you click, drawn at their own size under the planting.',
        existing: 'Existing plants go exactly where you click, drawn at their measured size.' }[kindOf(p)]}</span>`;
    return;
  }
  if (S.tool === 'row' && S.activePlant) {
    hint.hidden = true; el.hidden = false;
    el.innerHTML = `<span class="pk">${toolSwatch({ icon: 'row' })} Row of ${esc(plantById(S.activePlant)?.common || 'plants')}</span>
      <label class="pf"><span>Spacing</span><input id="row-gap" class="n" type="number" min="0.05" max="20" step="0.05" value="${rowGap()}"><span class="pv">m apart</span></label>
      <span class="pv" id="row-info">${esc(rowInfo())}</span>
      ${S.row?.a ? '<span class="acts"><button class="btn sm" type="button" data-act="rowCancel">Cancel row</button></span>' : ''}`;
    return;
  }
  if (S.tool === 'measure' && S.meas?.b) {
    hint.hidden = true; el.hidden = false;
    const a = S.meas.a, b = S.meas.b;
    el.innerHTML = `<span class="pk">${toolSwatch({ icon: 'measure' })} ${Math.hypot(b.x - a.x, b.y - a.y).toFixed(2)} m</span>
      <span class="pv">${Math.abs(b.x - a.x).toFixed(2)} m across · ${Math.abs(b.y - a.y).toFixed(2)} m up or down · click the plan to measure again</span>
      <span class="acts"><button class="btn sm" type="button" data-act="measClear">Clear</button></span>`;
    return;
  }
  if (S.multi.length) { INSP_SIDE = true;
    const items = selectedItems();
    const rp = anyOudolf() && items.length > 1 && items.every(m => m.kind === 'planting' && m.it.plantId === items[0].it.plantId && oudolfRegions().inc.has(m.id)) ? plantById(items[0].it.plantId) : null;
    if (rp) {
      hint.hidden = true; el.hidden = false;
      const set = new Set(items.map(m => m.id)), regs = oudolfRegions().regions.filter(r => r.ids.some(id => set.has(id))), area = regs.reduce((t, r) => t + r.area, 0), qty = regs.reduce((t, r) => t + r.qty, 0);
      el.innerHTML = `<span class="pk">${plantSwatch(rp, 14)}${esc(rp.common || rp.botanical || 'Plant')}</span>
        ${speciesBar(rp)}
        <label class="pf"><span>Plants per m²</span><input id="rg-dens" class="n" type="number" min="0.1" max="200" step="0.5" value="${+densityOf(rp).toFixed(1)}"></label>
        <span class="pv">${area.toFixed(2)} m² · ${plural(qty, 'plant')} · drag to move the area, Delete removes it</span>
        <span class="acts"><button class="btn sm" type="button" data-act="editSpecies">Edit species</button><button class="btn sm danger" type="button" data-act="delete">Remove</button></span>`;
      return;
    }
    if (items.length > 1) {
      hint.hidden = true; el.hidden = false;
      const plants = items.filter(m => m.kind === 'planting').reduce((t, m) => t + (m.it.qty || 1), 0), drifts = items.filter(m => m.it.kind === 'drift').length, beds = items.filter(m => m.it.kind === 'bed').length;
      const bits = [plants && plural(plants, 'plant'), drifts && plural(drifts, 'drift'), beds && plural(beds, 'bed outline')].filter(Boolean).join(', ');
      const pls = items.every(m => m.kind === 'planting') ? items.map(m => m.it).filter(x => plantById(x.plantId)) : [];
      const one = pls.length && pls.every(x => x.plantId === pls[0].plantId) ? plantById(pls[0].plantId) : null;
      const sps = [...new Set(pls.map(x => x.plantId))].map(plantById).filter(p => p && !p.existing), n = pls.reduce((t, x) => t + (x.qty || 1), 0);
      el.innerHTML = `<span class="pk">${one ? plantSwatch(one, 14) + esc(one.common || 'Plant') + ' · ' : ''}${items.length} selected</span>${pls.length === items.length && sps.length ? speciesBarMany(sps, 'colour') + ownSize(pls, 'Size', 'size') : ''}<span class="pv">${esc(bits)} · drag any of them to move them together, Shift-click to add or remove</span><span class="acts">${inspMoreBtn((pls.length === items.length && sps.length ? speciesBarMany(sps, 'rest') + `<span class="ssub">These ${plural(n, 'plant')}</span>` + ownSize(pls, 'Size', 'layer') : '')
        + `<div class="row moreacts">${one && pls.length < S.g.plantings.filter(x => x.plantId === one.id).length ? `<button class="btn sm" type="button" data-act="selSpecies">Select all ${esc(one.common || 'of this species')}</button>` : ''}<button class="btn sm" type="button" data-act="duplicate" title="Duplicate (Ctrl+D)">Duplicate</button></div>`)}<button class="btn sm danger" type="button" data-act="delete">Remove all</button><button class="btn sm" type="button" data-act="deselect" title="Done (Esc)">Done</button></span>`;
      return;
    }
  }
  const it = S.g ? findSel() : null;
  hint.hidden = !!it; el.hidden = !it;
  renderLblActs(true);
  if (!it) { el.innerHTML = ''; return; }
  INSP_SIDE = true;
  const acts = (extra = '') => `<span class="acts">${extra}${S.sel.kind === 'planting' || S.sel.kind === 'area' ? labelActs(it) : ''}<button class="btn sm" type="button" data-act="duplicate" title="Duplicate (Ctrl+D)">Duplicate</button><button class="btn sm danger" type="button" data-act="delete">Remove</button></span>`;
  if (S.sel.kind === 'planting') {
    const p = plantById(it.plantId);
    const fl = p ? (interestText(p).replace(/^./, c => c.toLowerCase()) || 'no interest months set') : '';
    el.classList.toggle('wrap', !!p?.existing);   // an existing plant's fields wrap onto a second line rather than run under the buttons
    if (p && !p.existing) {
      el.innerHTML = `<span class="pk" title="${esc(p.botanical || '')}">${plantSwatch(p, 14)}${esc(withCultivar(p.common || 'Plant', p))}</span>
        ${speciesBar(p, 'colour')}
        <label class="pf"><span>Qty</span><input id="pl-qty" class="n" type="number" min="1" max="500" step="1" data-f="qty" value="${it.qty || 1}"></label>
        ${ownSize([it], 'Size', 'size')}
        <span class="pv">${(z => z ? `<b>${esc(zoneName(z))}</b> · ` : '')(zoneAt(it.x, it.y))}${fl}${p.cost == null || p.cost === '' ? '' : ' · ' + money(num(p.cost)) + ' each'}</span>
        <span class="acts">${inspMoreBtn(speciesBar(p, 'rest') + '<span class="ssub">This plant</span>' + ownSize([it], 'Size', 'layer')
          + `<div class="row moreacts"><button class="btn sm" type="button" data-act="selSpecies" title="Select every ${esc(withCultivar(p.common || 'plant', p))} on this plan, to change them together">Select all ${esc(withCultivar(p.common || 'of this species', p))}</button><button class="btn sm" type="button" data-act="editSpecies">Edit species</button><button class="btn sm" type="button" data-act="duplicate" title="Duplicate (Ctrl+D)">Duplicate</button></div>`)}${labelActs(it)}<button class="btn sm danger" type="button" data-act="delete">Remove</button><button class="btn sm" type="button" data-act="deselect" title="Done (Esc)">Done</button></span>`;
      return;
    }
    el.innerHTML = `<span class="pk">${plantSwatch(p, 14)}${esc(p?.common || 'Missing species')}${p?.existing ? '<span class="ex exist">Existing</span>' : ''}</span>
      ${p && !p.existing ? speciesBar(p) : ''}
      ${p && !p.existing ? '<span class="ssub">This plant</span>' : ''}
      ${p?.existing ? '' : `<label class="pf"><span>Qty</span><input id="pl-qty" class="n" type="number" min="1" max="500" step="1" data-f="qty" value="${it.qty || 1}"></label>`}
      ${p?.existing ? `<label class="pf"><span>Status</span><select id="pl-status" data-f="status">${opt(STATUS, it.status || 'retain')}</select></label>` : ''}
      ${p ? ownSize([it], p.existing ? 'Measured' : 'Size') : ''}
      ${p?.existing ? `<label class="pf"><span>Note</span><input id="pl-note" type="text" data-f="note" value="${esc(it.note)}" placeholder="e.g. crown lift, reduce by a third"></label>` : ''}
      ${p && !p.existing ? `<span class="pv"><i>${esc(p.botanical)}</i> · ${num(p.height).toFixed(1)} × ${num(p.spread).toFixed(1)} m · ${fl}${p.cost == null || p.cost === '' ? '' : ' · ' + money(num(p.cost)) + ' each'}</span>` : p ? `<span class="pv"><i>${esc(p.botanical)}</i></span>` : ''}
      ${acts(p?.existing ? '<button class="btn sm" type="button" data-act="editSpecies">Edit species</button>' : p ? `<button class="btn sm" type="button" data-act="selSpecies" title="Select every ${esc(p.common || 'plant')} on this plan, to change them together">Select all ${esc(p.common || 'of this species')}</button><button class="btn sm" type="button" data-act="editSpecies">Edit species</button>` : '')}`;
    return;
  }
  const smooth = `<label class="pf"><input type="checkbox" id="a-smooth" data-f="smooth"${it.smooth ? ' checked' : ''}><span>Curved</span></label>`;
  const area = `<span class="pv">${areaOf(it).toFixed(1)} m²</span>`;
  if (it.kind === 'drift') {
    const p = plantById(it.plantId);
    el.innerHTML = `<span class="pk">${toolSwatch({ sw: `var(--r-${p?.role || 'herbaceous'})`, blob: true })} Drift</span>
      <label class="pf"><span>Species</span><select id="a-species" data-f="plantId">${speciesOpts(it.plantId)}</select></label>
      <label class="pf"><span>Plants per m²</span><input id="a-density" class="n" type="number" min="0.1" max="100" step="0.1" data-f="density" value="${num(it.density, defaultDensity(p))}"></label>
      ${area}<span class="pv"><b style="color:var(--ink)">${driftQty(it)}</b> plants${p && !p.existing ? ' · ' + priceOr(p, num(p.cost) * driftQty(it)) : p?.existing ? ' · existing' : ''}</span>
      ${smooth}${acts(p ? '<button class="btn sm" type="button" data-act="editSpecies">Edit species</button>' : '')}`;
}
}
function renderGardenFields() {
  paintGardenSettings();
  for (const [id, k] of [['g-name', 'name'], ['g-client', 'client'], ['g-w', 'width'], ['g-d', 'depth'], ['g-north', 'north'], ['g-north-r', 'north']]) {
    const el = $(id); el.disabled = !S.g;
    if (document.activeElement !== el) el.value = S.g ? (S.g[k] ?? '') : '';
  }
  { const el = $('g-loc'); el.disabled = !S.g; if (document.activeElement !== el) el.value = S.g && S.g.lat != null ? `${S.g.lat}, ${S.g.lon}` : ''; }
  if (!S.g) $('dims').textContent = '—';
  else { const n = $('g-north'), r = $('g-north-r'); if (n && document.activeElement !== n && !S.g.north) n.value = 0; if (r && !S.g.north) r.value = 0; $('g-north-needle')?.setAttribute('transform', `rotate(${num(S.g.north, 0)})`); }
}
/* the garden settings window's site plan, aerial photo and On the plan parts */
function paintGardenSettings() {
  if (!$('g-ulInfo')) return;
  const g = S.g, u = g?.underlay, a = g?.aerial, off = !g;
  $('g-ulInfo').textContent = !u ? 'None yet' : (u.name || 'Imported') + (u.calibrated ? '' : ' · scale not set');
  $('g-ulImport').textContent = u ? 'Replace…' : 'Import plan…'; $('g-ulImport').disabled = off || S.busy || (S.loaded && S.online && !S.assets);
  $('g-ulScale').hidden = $('g-ulRemove').hidden = $('g-ulopRow').hidden = !u;
  $('g-aerInfo').textContent = a ? (S.prefs.esriKey ? 'On the plan' : 'Needs a map key in Preferences') : 'None yet';
  $('aerPick2').textContent = a ? 'Move on the map…' : 'Find the garden on the map…'; $('aerPick2').disabled = off;
  $('g-aerRemove').hidden = $('g-aeropRow').hidden = !a;
  if (u && document.activeElement !== $('g-ulop')) $('g-ulop').value = Math.round(num(u.opacity, 0.6) * 100);
  if (a && document.activeElement !== $('g-aerop')) $('g-aerop').value = Math.round(num(a.opacity, 0.9) * 100);
  $('g-key').checked = !!g?.planKey; $('g-areaInfo').checked = !!g?.areaInfo; $('g-key').disabled = $('g-areaInfo').disabled = off;
}
function cropSlider(p) {
  const f = p.cropFrom || 8, t = p.cropTo || p.cropFrom || 9;
  return `<div class="mslider crop" id="mslc">
    <div class="mcells">${MONTHS.map((m, i) => `<span data-m="${i + 1}"></span>`).join('')}</div>
    <input type="range" id="sp-cf" min="1" max="12" step="1" value="${f}" data-mr="cropFrom" aria-label="Harvest from">
    <input type="range" id="sp-ct" min="1" max="12" step="1" value="${t}" data-mr="cropTo" aria-label="Harvest to">
    <div class="mlabels">${MONTHS.map(m => `<span>${m[0]}</span>`).join('')}</div>
    <div class="mrow"><span id="mslc-txt"></span></div>
  </div>`;
}
function paintCropSlider() {
  const p = S.editPlant, box = $('mslc'); if (!p || !box) return;
  const ms = cropMonths(p);
  for (const c of box.querySelectorAll('[data-m]')) c.classList.toggle('in', ms.includes(+c.dataset.m));
  $('mslc-txt').textContent = ms.length === 12 ? 'All year' : `Harvest ${MONTHS[p.cropFrom - 1]} – ${MONTHS[(p.cropTo || p.cropFrom) - 1]}${p.cropTo && p.cropTo < p.cropFrom ? ' · over new year' : ''}`;
}
function monthSlider(p) {
  const on = !!p.flowerFrom, f = p.flowerFrom || 6, t = p.flowerTo || p.flowerFrom || 8;
  return `<div class="mslider${on ? '' : ' off'}" id="msl">
    <div class="mcells" id="msl-cells">${MONTHS.map((m, i) => `<span data-m="${i + 1}"></span>`).join('')}</div>
    <input type="range" id="sp-ff" min="1" max="12" step="1" value="${f}" data-mr="flowerFrom" aria-label="${interestName(p)} from">
    <input type="range" id="sp-ft" min="1" max="12" step="1" value="${t}" data-mr="flowerTo" aria-label="${interestName(p)} to">
    <div class="mlabels">${MONTHS.map(m => `<span>${m[0]}</span>`).join('')}</div>
    <div class="mrow"><span id="msl-txt"></span><label class="checks"><input type="checkbox" id="sp-nofl" data-mnone${on ? '' : ' checked'}> No months</label></div>
  </div>`;
}
function paintMonthSlider() {
  const p = S.editPlant, box = $('msl'); if (!p || !box) return;
  const on = !!p.flowerFrom; box.classList.toggle('off', !on);
  const ms = on ? flowerMonths(p) : [];
  for (const c of box.querySelectorAll('[data-m]')) c.classList.toggle('in', ms.includes(+c.dataset.m));
  $('msl-txt').textContent = on ? (ms.length === 12 ? 'All year' : `${interestName(p)} ${MONTHS[p.flowerFrom - 1]} – ${MONTHS[(p.flowerTo || p.flowerFrom) - 1]}${p.flowerTo && p.flowerTo < p.flowerFrom ? ' · over new year' : ''}`) : 'No months set';
}
function renderPlantEditor(el) {
  const p = S.editPlant;
    const mo = v => `<option value="">None</option>` + MONTHS.map((m, i) => `<option value="${i + 1}"${+v === i + 1 ? ' selected' : ''}>${m}</option>`).join('');
  const cb = (map, arr, f) => Object.entries(map).map(([k, l]) => `<label><input type="checkbox" id="sp-${f}-${k}" data-arr="${f}" value="${k}"${(arr || []).includes(k) ? ' checked' : ''}> ${l}</label>`).join('');
  const used = gardensUsing(p.id).length > 0;
  el.innerHTML = `<div class="card-h sphead"><h2 style="font-size:17px">${p._new ? 'New species' : 'Edit species'}${p.example ? ' <span class="ex">Example</span>' : ''}</h2>
      <span class="row" style="gap:6px"><button class="btn sm" type="button" data-act="cancelPlant">Cancel</button><button class="btn sm primary" type="button" data-act="savePlant">Save</button></span></div>
    <p class="note" id="plantErr" style="margin:0;color:var(--crit)"></p>
    <h3 class="fgrp">Name</h3>
    <label class="field"><span>Botanical</span><input id="sp-bot" type="text" data-p="botanical" value="${esc(p.botanical)}" autocomplete="off" placeholder="Start typing to look it up"></label>
    <div class="field" id="pfafRow" hidden><span></span><div class="pfafsug" id="pfafSug" role="listbox" aria-label="Matches from Plants For A Future"></div></div>
    ${p.pfaf ? `<p class="note" id="pfafNote" style="margin:0">${p._pfafGot ? (p._pfafGot.length ? 'Filled in ' + esc(p._pfafGot.join(', ')) + '. ' : 'Nothing left to fill in. ') : ''}Details from <a href="https://pfaf.org" target="_blank" rel="noopener">Plants For A Future</a> (CC BY 4.0): check them, and choose the colour yourself.</p>` : ''}
    ${p.check?.length ? `<p class="note chknote" style="margin:0"><b>To check:</b> ${esc(p.check.join('. '))}. Saving marks it checked.</p>` : ''}
    <label class="field"><span>Common name</span><input id="sp-common" type="text" data-p="common" value="${esc(p.common)}"></label>
    <label class="field"><span>Layer</span><select id="sp-role" data-p="role">${opt(ROLES, p.role)}</select></label>
    <label class="field"><span>Cultivar / rootstock</span><input id="sp-cult" type="text" data-p="cultivar" value="${esc(p.cultivar)}"></label>
    <label class="field"><span>Flowering group</span><input id="sp-fg" type="text" data-p="floweringGroup" value="${esc(p.floweringGroup)}" placeholder="e.g. 3, to pick pollination partners"></label>
    <h3 class="fgrp">Look and season</h3>
    <div class="field" style="align-items:start"><span style="padding-top:4px">Interest</span><div style="display:flex;flex-direction:column;gap:6px;flex:1">
      <select id="sp-kind" aria-label="What the plant is grown for: its interest" style="align-self:flex-start">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}"${interestOf(p) === k ? ' selected' : ''}>${v[0]}</option>`).join('')}</select>
      ${monthSlider(p)}</div></div>

    <div class="field" style="align-items:start" title="The species’ one colour: on the plan, in the palette and in Through the year"><span style="padding-top:4px">Colour</span><div style="display:flex;flex-direction:column;gap:8px">
      <div class="swatches" role="group" aria-label="Colour">${FLOWER_COLOURS.map(([n, h]) => `<button type="button" data-color="${h}" data-cname="${n}" title="${n}" aria-label="${n}" aria-pressed="${(showCol(p) || '').toLowerCase() === h.toLowerCase()}" style="background:${h}"></button>`).join('')}</div>
      <div class="colrow"><label style="display:inline-flex;gap:6px;align-items:center">Custom <input type="color" id="sp-col" data-p="flowerColor" value="${showCol(p) || '#c9a7d9'}"></label><span id="colName">${showCol(p) ? `<span class="fdot" style="background:${esc(showCol(p))}"></span>${esc(showColName(p) || 'Custom colour')}` : 'No colour chosen'}</span>${p.planColor || p.flowerColor ? '<button class="btn sm" type="button" data-act="clearColour" title="Go back to an automatic plan colour">Automatic</button>' : ''}</div>
    </div></div>
    <h3 class="fgrp">Size</h3>
    <div class="field"><span>${p.existing ? 'Current height × spread' : 'Height × spread'}</span><div class="pair"><input id="sp-h" aria-label="Mature height in metres" type="number" min="0" step="0.05" data-p="height" value="${p.height ?? ''}"><input id="sp-s" aria-label="Mature spread in metres" type="number" min="0.05" step="0.05" data-p="spread" value="${p.spread ?? ''}"></div></div>
    <div class="field"><span>Photo</span><div class="row" style="flex-wrap:nowrap;align-items:center">${photoUrl(p) ? `<img src="${esc(photoUrl(p))}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid var(--line)">` : ''}<label class="btn sm" style="cursor:pointer">${photoUrl(p) ? 'Replace photo' : 'Add a close-up photo'}<input type="file" accept="image/*" data-photo-edit hidden></label><button class="btn sm" type="button" data-act="findPhotoEdit">Find a photo online</button>${p.photoId ? '<button class="btn sm" type="button" data-act="clearPhoto">Remove</button>' : ''}</div>${p.photoCredit && p.photoId ? `<span class="note">${esc(photoCreditText(p.photoCredit))}</span>` : ''}</div>
    ${p.existing ? '' : '<h3 class="fgrp">Buying</h3>'}
    ${p.existing ? '' : `<label class="field"><span>Pot size</span><input id="sp-sup" type="text" data-p="supply" value="${esc(p.supply)}" placeholder="2L pot, bare-root…"></label>
    <label class="field"><span>Price (${esc(S.prefs.currency || '£')})</span><input id="sp-cost" type="number" min="0" step="0.01" data-p="cost" value="${p.cost ?? ''}"></label>
    ${(p.sizes || []).length ? `<div class="field"><span>Other sizes</span><div class="szs">${p.sizes.map((x, i) => `<button class="btn sm" type="button" data-usesize="${i}" title="Use this pot size and price">${esc(x.supply || 'Another size')}${x.cost != null && x.cost !== '' ? ' · ' + money(num(x.cost)) : ''}</button>`).join('')}</div></div>` : ''}`}
    <details class="more" id="sp-more"${S.moreOpen || p.existing ? ' open' : ''}><summary>More details</summary><div class="morebody">
    <h3 class="fgrp">On site</h3>
    ${getPage() === 'database' && !p.existing ? '' : `<div class="field"><span>On site</span><label class="checks"><input type="checkbox" id="sp-existing" data-pb="existing"${p.existing ? ' checked' : ''}> Existing plant, already in the garden</label></div>`}
    <label class="field"><span>Foliage</span><select id="sp-fol" data-p="foliage"><option value="">Not set</option>${opt(FOLIAGE, p.foliage)}</select></label>
    ${'' ? `<div class="field" style="align-items:start"><span style="padding-top:4px">Other interest</span><div style="display:flex;flex-direction:column;gap:6px">
      ${(p.interest || []).map((it, i) => `<div class="irow"><select data-ii="${i}" data-if="kind" aria-label="Kind of interest">${Object.entries(INTEREST).map(([k, v]) => `<option value="${k}"${it.kind === k ? ' selected' : ''}>${v[0]}</option>`).join('')}</select><select data-ii="${i}" data-if="from" aria-label="From month">${mo(it.from).replace('<option value="">None</option>', '')}</select><span class="pv">to</span><select data-ii="${i}" data-if="to" aria-label="To month">${mo(it.to).replace('<option value="">None</option>', '')}</select><input type="color" data-ii="${i}" data-if="color" value="${esc(it.color || '#C92F2F')}" aria-label="Colour"><button class="btn sm" type="button" data-idel="${i}" aria-label="Remove">×</button></div>`).join('')}
      <button class="btn sm" type="button" data-act="addInterest" style="align-self:flex-start">Add berries, autumn colour, stems…</button>
    </div></div>` : ''}
    <h3 class="fgrp">On the plan</h3>
    ${p.existing ? '' : `<label class="field"><span>Spread as planted</span><input id="sp-ps" type="number" min="0.05" step="0.05" data-p="potSpread" value="${p.potSpread ?? ''}"></label>`}
    ${p.existing && !onGrid(p) ? '' : `<label class="field"><span>Planting spacing</span><input id="sp-spc" type="number" min="0.05" max="20" step="0.05" data-p="spacing" value="${p.spacing ?? ''}" placeholder="${spacingDefault(p)} m, centre to centre"></label>`}
    ${`<div class="field"><span>Plan pattern</span><div class="row pcrow">${plantSwatch({ ...p, existing: false }, 26, true).replace('class="swv"', 'class="swv" id="sp-swatch"')}<select id="sp-pp" data-p="planPattern" aria-label="Plan pattern"><option value="">Automatic pattern</option>${opt(PATTERNS, p.planPattern || '')}</select>${p.planPattern ? '<button class="btn sm" type="button" data-act="autoPlanColour">Automatic</button>' : ''}</div></div>`}
    ${p.existing ? '' : `<h3 class="fgrp">Supply</h3><label class="field"><span>Supplier</span><input id="sp-supp" type="text" data-p="supplier" value="${esc(p.supplier)}"></label>`}
    </div></details>
    <p class="note" style="margin:0">${p.existing ? 'Measure the plant’s current height and spread in metres. Existing trees and shrubs are drawn dashed at that size; existing perennials, ground cover and bulbs are painted on the grid like new ones. Existing plants are left out of the plant cost.' : 'Heights and spreads are in metres. Mature spread sets the plant’s size on the plan and the starting spacing for a row.'}</p>
    <div class="row"><button class="btn primary" type="button" data-act="savePlant">Save species</button><button class="btn" type="button" data-act="cancelPlant">Cancel</button>${!p._new && S.g && getPage() !== 'database' && libIds().has(p.id) ? `<button class="btn" type="button" data-act="unLibrary"${usedHere().has(p.id) ? ' disabled title="It’s on the plan: take it off the plan first"' : offList().some(it => it.pid === p.id) ? ' disabled title="It’s in the schedule’s Not on the plan list: take it off that first"' : ''}>Remove from this garden</button>` : ''}${!p._new ? `<span class="spacer"></span><button class="btn danger" type="button" data-act="askDeletePlant">Delete</button>` : ''}</div>
    ${S.confirm === 'plant' ? `<div class="confirm">${used ? (u => `${esc(p.common)} is on the plan in ${u.map(g => '“' + esc(g.name) + '”').join(', ')}. Take it off ${u.length === 1 ? 'that plan' : 'those plans'} first, or tick it in the Plant database and use Remove from gardens too.`)(gardensUsing(p.id)) : `Delete ${esc(p.common)} from the plant database? It goes from every garden’s library. You can undo this.`}<div class="row">${used ? '' : '<button class="btn danger sm" type="button" data-act="deletePlant">Delete species</button>'}<button class="btn sm" type="button" data-act="cancelConfirm">Keep it</button></div></div>` : ''}
`;
  { const card = el.closest('.card'), lh = card?.querySelector(':scope > .card-h:not(.sphead)'), pt = card ? parseFloat(getComputedStyle(card).paddingTop) || 0 : 0;   // pinned just under the library's own pinned header, or at the top of the window
    el.style.setProperty('--sphead-top', (lh && getComputedStyle(lh).position === 'sticky' ? lh.offsetHeight - pt : -pt) + 'px'); }
  paintMonthSlider();
  const mo2 = $('sp-more'); if (mo2) mo2.addEventListener('toggle', () => { S.moreOpen = mo2.open; });
}
/* every new plant on the plan, with where it stands and the hedge or guild it belongs to: a hedge or guild keeps its
   plants together, placed in the zone its middle lies in */
const schedGroups = () => beds().filter(b => ['guild', 'hedge'].includes(areaKind(b)) || listItems(b).length);   // a hedge, a guild, or any area with its own plant list
const schedGroupName = b => areaKind(b) === 'guild' ? guildName(b) : (b.name || '').trim() || areaDefault(b);
function scheduleItems() {
  const out = [], isEx = id => !!plantById(id)?.existing, gs = schedGroups().filter(b => ['guild', 'hedge'].includes(areaKind(b))).map(b => ({ b, P: bedPoly(b), a: bedAreaOf(b) })).sort((x, y) => x.a - y.a);   // plants placed one by one belong to the hedge or guild they stand in
  const grpAt = (x, y) => gs.find(g => pointInPoly(x, y, g.P))?.b || null;
  const add = (pid, qty, x, y, grp = grpAt(x, y)) => { if (qty && !isEx(pid)) out.push({ pid, qty, x, y, grp }); };
  const od = S.g && anyOudolf(), o = od ? oudolfRegions() : null;   // in Oudolf beds the planting is counted from the size of its areas
  for (const pl of S.g?.plantings || []) if (!(o && o.inc.has(pl.id))) add(pl.plantId, pl.qty || 1, pl.x, pl.y);
  if (o) { for (const r of o.regions) add(r.pid, r.qty, r.lx, r.ly); for (const c of o.singles) add(c.pid, 1, c.x, c.y); }
  for (const a of S.g?.areas || []) if (a.kind === 'drift' && a.plantId && a.pts?.length) add(a.plantId, driftQty(a), a.pts.reduce((t, q) => t + q[0], 0) / a.pts.length, a.pts.reduce((t, q) => t + q[1], 0) / a.pts.length);
  for (const b of beds()) { const its = listItems(b); if (!its.length) continue; const [x, y] = innerPoint(bedPoly(b)), grp = b; for (const r of its) add(r.pid, r.qty, x, y, grp); }   // areas' plant lists, not placed one by one
  for (const it of offList()) out.push({ pid: it.pid, qty: it.qty || 0, tbc: !it.qty, off: true });   // in the schedule, but not on the plan: in no zone, hedge or guild
  const gz = new Map(schedGroups().map(b => [b, zoneAt(...innerPoint(bedPoly(b)))]));
  for (const it of out) if (!it.off) it.zone = it.grp ? gz.get(it.grp) : zoneAt(it.x, it.y);
  return out;
}
/* plants in the schedule and booklet that are not placed on the plan: garden.unplaced, a quantity for each, or null while it is to be confirmed */
const offList = () => (S.g?.unplaced || []).filter(it => { const p = plantById(it.pid); return p && !p.existing; });
function addOff(ids) {
  const have = new Set(offList().map(it => it.pid)), add = ids.filter(id => !have.has(id) && plantById(id)); if (!S.g || !add.length) return 0;
  checkpoint(); S.g.unplaced = [...offList(), ...add.map(pid => ({ pid, qty: null }))];
  const lib = libIds(); S.g.palette = [...new Set([...(S.g.palette || []), ...lib])]; offChanged(); return add.length;
}
function offChanged() { if (!S.g.unplaced?.length) delete S.g.unplaced; BK.plans = null; saveGarden(); renderAll(); if (getPage() === 'presentation') renderPresSettings(); }   // the plants' numbers may have moved, on the plan too
const offQty = v => { const n = Math.round(num(String(v).trim(), 0)); return n > 0 ? Math.min(n, 100000) : null; };   // anything but a number is TBC
function offHtml() {
  const L = offList();
  return `${L.length ? `<div class="offrows">${L.map(it => { const p = plantById(it.pid), nm = withCultivar(p.common || p.botanical || 'Plant', p); return `<div class="offrow">${plantSwatch(p, 12)}<span class="offn">${esc(nm)}</span><input type="text" inputmode="text" class="n" data-offqty="${esc(it.pid)}" value="${it.qty || 'TBC'}" aria-label="How many ${esc(nm)}: a number, or TBC" title="A number, or TBC"><button class="btn sm quiet" type="button" data-offdel="${esc(it.pid)}" aria-label="Take ${esc(nm)} off this list">×</button></div>`; }).join('')}</div>` : ''}
    <div class="row"><button class="btn sm" type="button" data-offadd>Add a plant not on the plan…</button></div>`;
}
document.addEventListener('click', e => {
  if (!S.g) return;
  if (e.target.closest('[data-offadd]')) { openAddPlants(OFF); return; }
  const d = e.target.closest('[data-offdel]'); if (d) { checkpoint(); S.g.unplaced = offList().filter(it => it.pid !== d.dataset.offdel); offChanged(); }
});
document.addEventListener('focusin', e => { if (e.target.dataset?.offqty) e.target.select(); });
document.addEventListener('change', e => {
  const id = e.target.dataset?.offqty; if (!id || !S.g) return;
  const q = offQty(e.target.value), it = offList().find(x => x.pid === id); e.target.value = q || 'TBC'; if (!it || (it.qty || null) === q) return;
  checkpoint(); S.g.unplaced = offList().map(x => x.pid === id ? { ...x, qty: q } : x);
  setTimeout(() => { const f = document.activeElement?.dataset || {}, k = f.offqty ? `[data-offqty="${f.offqty}"]` : f.offdel ? `[data-offdel="${f.offdel}"]` : 'offadd' in f ? '[data-offadd]' : '';   // the list is drawn again: keep the cursor where Tab took it
    offChanged(); if (k) [...document.querySelectorAll(k)].find(x => x.offsetParent)?.focus(); }, 0);
});
/* zone: left out for the whole garden; a zone, or null for what lies outside every zone. grp: left out for any; a hedge or guild, or null for none */
function scheduleRows(zone, grp, items = scheduleItems()) {
  const m = new Map(), tbc = new Set();
  for (const it of items) if ((zone === undefined || it.zone === zone) && (grp === undefined || it.grp === grp)) { m.set(it.pid, (m.get(it.pid) || 0) + it.qty); if (it.tbc) tbc.add(it.pid); }
  return [...m.entries()].map(([id, qty]) => ({ p: plantById(id), id, qty, ...(tbc.has(id) ? { tbc: true } : {}) })).sort((a, b) => (a.p?.common || '').localeCompare(b.p?.common || ''));
}
/* the schedule in parts: each zone, with its hedges and guilds under their own subheadings; then each hedge or guild that
   lies outside every zone, as a part of its own; then the rest. null when the garden has no zones, hedges or guilds */
function scheduleParts(pick = scheduleRows) {
  const zs = zones(), items = scheduleItems(), gs = schedGroups().filter(g => items.some(it => it.grp === g)); if (!zs.length && !gs.length) return null;
  const gz = g => items.find(it => it.grp === g)?.zone ?? null, sub = g => ({ name: schedGroupName(g), rows: pick(undefined, g, items) });
  const parts = [...zs.map(z => ({ name: zoneName(z), rows: pick(z, null, items), subs: gs.filter(g => gz(g) === z).map(sub) })),
    ...gs.filter(g => !gz(g)).map(g => ({ ...sub(g), subs: [] })),
    { name: zs.length ? 'Outside any zone' : 'Elsewhere in the garden', rows: pick(null, null, items), subs: [] },
    { name: 'Not on the plan', rows: pick(undefined, undefined, items.filter(it => it.off)), subs: [] }];
  for (const p of parts) { p.subs = p.subs.filter(q => q.rows.length); p.all = [...p.rows, ...p.subs.flatMap(q => q.rows)]; }
  return parts.filter(p => p.all.length);
}
function existingRows() {
  const m = new Map();
  const add = (id, st, q, note) => { const r = m.get(id) || { id, p: plantById(id), retain: 0, prune: 0, remove: 0, notes: new Set() }; r[st] += q; if (note) r.notes.add(note); m.set(id, r); };
  for (const pl of S.g?.plantings || []) if (plantById(pl.plantId)?.existing) add(pl.plantId, STATUS[pl.status] ? pl.status : 'retain', pl.qty || 1, (pl.note || '').trim());
  for (const a of S.g?.areas || []) if (a.kind === 'drift' && plantById(a.plantId)?.existing) add(a.plantId, 'retain', driftQty(a));
  return [...m.values()].sort((a, b) => (a.p?.common || '').localeCompare(b.p?.common || ''));
}
function renderSchedule() {
  const rows = scheduleRows(), exRows = existingRows();
  $('schedH').textContent = S.g ? S.g.name + (S.g.client ? ' · ' + S.g.client : '') : 'Plant schedule';
  const woods = woodRows(), guilds = guildRows();
  $('offBody').innerHTML = S.g ? offHtml() : ''; $('offWrap').hidden = !S.g;
  $('guildWrap').hidden = !guilds.length;
  $('guildH').textContent = groupsTitle();
  const seqRow = gd => seqSteps(gd.b).length ? `<tr><td></td><td colspan="3"><b>${seqHead(gd.b)}</b>${seqList(gd.b)}</td></tr>` : '';
  $('guildT').innerHTML = guilds.length ? `<thead><tr><th>${hasList() ? 'Group' : 'Guild'}</th><th>Layer</th><th>Plant</th><th class="n">Qty</th></tr></thead><tbody>${guilds.map(gd => gd.items.length ? gd.items.map((r, i) => `<tr><td>${i ? '' : `<b>${esc(gd.name)}</b>`}</td><td>${esc(ROLES[layerOf(r.p.role)] || '')}</td><td><i>${esc(r.p.botanical || '')}</i> ${esc(r.p.common || '')}${r.p.existing ? ' <span class="note">existing</span>' : ''}</td><td class="n">${r.qty}</td></tr>`).join('') + seqRow(gd) : `<tr><td><b>${esc(gd.name)}</b></td><td colspan="3" class="note">Nothing planted in it yet</td></tr>`).join('')}</tbody>` : '';
  $('existingWrap').hidden = !exRows.length && !woods.length;
  $('existingT').innerHTML = exRows.length || woods.length ? `<thead><tr><th>Species</th><th>Botanical name</th><th class="n">Retain</th><th class="n">Prune</th><th class="n">Remove</th><th>Notes</th></tr></thead><tbody>${exRows.map(r => `<tr><td>${esc(r.p?.common || '')}</td><td><i>${esc(r.p?.botanical || '')}</i></td><td class="n">${r.retain || '–'}</td><td class="n">${r.prune || '–'}</td><td class="n"${r.remove ? ' style="color:var(--crit)"' : ''}>${r.remove || '–'}</td><td>${esc([...r.notes].join('; '))}</td></tr>`).join('')}${woods.map(w => `<tr><td>${esc(w.name)}</td><td><i>Existing woodland, ${esc(w.desc)}</i></td><td class="n">${Math.round(w.area)} m²</td><td class="n">–</td><td class="n">–</td><td>Kept; not counted as plants</td></tr>`).join('')}</tbody>` : '';
  const t = $('sched');
  let total = 0, count = 0;
  if (!rows.length) t.innerHTML = `<tbody><tr><td class="empty">${exRows.length ? 'No new plants yet.' : 'The schedule fills in as you place plants on the plan.'}</td></tr></tbody>`;
  else {
    const rowHtml = r => { const each = num(r.p?.cost); return `<tr><td>${showCol(r.p) ? `<span class="fdot" style="background:${esc(showCol(r.p))}"></span>` : ''}${esc(r.p?.common || 'Missing species')}</td><td>${botHtml(r.p)}</td><td>${esc(ROLES[r.p?.role] || '')}</td><td>${esc(r.p?.supply || '')}</td><td>${esc(r.p?.supplier || '')}</td><td class="n">${qtyText(r)}</td><td class="n">${priceOr(r.p, each)}</td><td class="n">${lineText(r)}</td></tr>`; };
    for (const r of rows) { total += num(r.p?.cost) * r.qty; count += r.qty; }
    const parts = scheduleParts();   // split by zone, hedge and guild, each zone with its own count and cost
    const zoneSum = rs => { const n = rs.reduce((t, r) => t + r.qty, 0), c = rs.reduce((t, r) => t + num(r.p?.cost) * r.qty, 0); return `<tr class="zsum"><td colspan="5"></td><td class="n">${n}</td><td></td><td class="n">${money(c)}</td></tr>`; };
    t.innerHTML = `<thead><tr><th>Species</th><th>Botanical name</th><th>Layer</th><th>Supply</th><th>Supplier</th><th class="n">Qty</th><th class="n">Each</th><th class="n">Total</th></tr></thead><tbody>${parts ? parts.map(pt => `<tr class="zh"><th colspan="8">${esc(pt.name)}</th></tr>${pt.rows.map(rowHtml).join('')}${pt.subs.map(q => `<tr class="zsub"><th colspan="8">${esc(q.name)}</th></tr>${q.rows.map(rowHtml).join('')}`).join('')}${zoneSum(pt.all)}`).join('') : rows.map(rowHtml).join('')}</tbody><tfoot><tr><td colspan="5">Plant supply${esc(unpricedNote(rows))}</td><td class="n">${count}</td><td></td><td class="n">${money(total)}</td></tr></tfoot>`;
  }
  $('schedSum').textContent = rows.length ? `${rows.length} species · ${count} plants · ${money(total)}${unpricedNote(rows)}` : '';
  renderOrders(rows);
}
/* a botanical name as it is written: the Latin in italics, the cultivar upright in single quotes, so two cultivars of one
   species are never listed as the same plant (on an order a nursery would otherwise read three "Tulipa" lines as one) */
const cvOf = p => withCultivar('', p).replace(/^ ‘|’$/g, '');
const botText = p => withCultivar(p?.botanical || '', p);   // as written, with the cultivar added only when the name lacks it
const botHtml = p => { const l = latinOf(p) || p?.botanical || '', c = cvOf(p); return `<i>${esc(l)}</i>${c ? ` ‘${esc(c)}’` : ''}`; };
function orderGroups(rows = scheduleRows()) {
  const m = new Map();
  for (const r of rows) { if (!r.p) continue; const k = (r.p.supplier || '').trim(); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }
  return [...m.entries()].sort((a, b) => (!a[0] - !b[0]) || a[0].localeCompare(b[0])).map(([supplier, rs]) => ({ supplier, rows: rs.sort((a, b) => (a.p.botanical || a.p.common || '').localeCompare(b.p.botanical || b.p.common || '')) }));
}
const stockNum = v => { const m = String(v ?? '').replace(/,/g, '').match(/\d+(\.\d+)?/); return m ? +m[0] : null; };
function renderOrders(rows) {
  const groups = orderGroups(rows);
  $('orderWrap').hidden = !groups.length; if (!groups.length) { $('orderLists').innerHTML = ''; return; }
  $('orderLists').innerHTML = groups.map((g, gi) => {
    const total = g.rows.reduce((t, r) => t + num(r.p.cost) * r.qty, 0), count = g.rows.reduce((t, r) => t + r.qty, 0);
    const short = g.rows.filter(r => { const s = stockNum(r.p.source?.stock); return s != null && r.qty > s; }), checked = Math.max(0, ...g.rows.map(r => num(r.p.source?.checkedAt)));
    return `<section class="order"><div class="row"><h3>${esc(g.supplier || 'No supplier set')}</h3><span class="note">${count} plants · ${money(total)}${tbcNote(g.rows)}${checked ? ` · stock as listed on ${new Date(checked).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}</span><span class="spacer"></span>${short.length ? `<span class="shortn">${plural(short.length, 'line')} short of stock</span>` : ''}<button class="btn sm" type="button" data-copyorder="${gi}">Copy order</button></div>
      <table class="sched wide"><thead><tr><th>Plant</th><th>Supply</th><th>Code</th><th class="n">Qty</th><th class="n">Each</th><th class="n">Total</th><th class="n">Stock</th></tr></thead><tbody>${g.rows.map(r => { const s = stockNum(r.p.source?.stock), sh = s != null && r.qty > s; return `<tr><td>${botHtml(r.p)} <span class="cn">${esc(r.p.common || '')}</span></td><td>${esc(r.p.supply || '')}</td><td>${esc(r.p.source?.code || '')}</td><td class="n">${qtyText(r)}</td><td class="n">${priceOr(r.p, num(r.p.cost))}</td><td class="n">${lineText(r)}</td><td class="n"${sh ? ' style="color:var(--crit);font-weight:600"' : ''}>${r.p.source?.stock ? esc(r.p.source.stock) + (sh ? ` · short by ${r.qty - s}` : '') : '–'}</td></tr>`; }).join('')}</tbody></table></section>`;
  }).join('');
}
async function copyText(text, b, label) {
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
  catch { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); b.textContent = 'Copied'; } catch { b.textContent = 'Copy failed'; } ta.remove(); }
  setTimeout(() => { b.textContent = label; }, 1600);
}
function orderText(g) {
  const clean = v => String(v ?? '').replace(/[\t\n]/g, ' '), total = g.rows.reduce((t, r) => t + num(r.p.cost) * r.qty, 0);
  return [`Order for ${g.supplier || 'supplier not set'}`, `${S.g?.name || ''}${S.g?.client ? ' · ' + S.g.client : ''} · ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, '',
    ['Code', 'Botanical name', 'Common name', 'Supply', 'Qty', 'Each', 'Total'].join('\t'),
    ...g.rows.map(r => [r.p.source?.code, botText(r.p), r.p.common, r.p.supply, qtyText(r), num(r.p.cost).toFixed(2), r.tbc && !r.qty ? 'TBC' : (num(r.p.cost) * r.qty).toFixed(2)].map(clean).join('\t')),
    ['', '', '', 'Total', g.rows.reduce((t, r) => t + r.qty, 0), '', total.toFixed(2)].join('\t')].join('\n');
}
function renderPicker() {
  const sel = $('gardenSel');
  sel.innerHTML = S.gardens.length ? S.gardens.map(g => `<option value="${g.id}"${g.id === S.g?.id ? ' selected' : ''}>${esc(g.name || 'Untitled garden')}</option>`).join('') + '<option value="__new">+ New garden…</option>' : '<option value="">No gardens yet</option><option value="__new">+ New garden…</option>';
}
function renderOverlay() {
  const ov = $('overlay');
  if (S.newGarden || (S.loaded && !S.g)) {
    ov.hidden = false;
    ov.innerHTML = `<form class="card" id="newGardenForm"><h2>New garden</h2>
      <label class="field"><span>Name</span><input id="ng-name" type="text" required placeholder="e.g. Rear garden, 14 Elm Road"></label>
      <label class="field"><span>Client</span><input id="ng-client" type="text"></label>
      <label class="field"><span>Existing plan</span><input id="ng-file" type="file" accept=".svg,.pdf,image/svg+xml,application/pdf,image/png,image/jpeg,image/webp"></label>
      <div class="field"><span>Size (m)</span><div class="pair"><input id="ng-w" aria-label="Width in metres" type="number" min="1" max="500" step="0.01" value="10" required><input id="ng-d" aria-label="Depth in metres" type="number" min="1" max="500" step="0.01" value="8" required></div></div>
      <label class="checks"><input type="checkbox" id="ng-map"${S.prefs.esriKey ? ' checked' : ''}> Find it on the aerial map next, and draw the plot there</label>
      <p class="note" style="margin:0">Attach your site plan as an SVG, PDF or image. You’ll set its scale next by clicking two points a known distance apart. Without a plan, find the garden on the map or give the plot’s width and depth.</p>
      <div class="row"><button class="btn primary" type="submit">Create garden</button>${S.g ? '<button class="btn" type="button" id="ngCancel">Cancel</button>' : ''}</div></form>`;
    setTimeout(() => $('ng-name')?.focus(), 0);
  } else if (!S.loaded) { ov.hidden = false; ov.innerHTML = '<p class="empty">Loading your gardens…</p>'; }
  else { ov.hidden = true; ov.innerHTML = ''; }
}
function flowerMonths(p) {
  const f = +p?.flowerFrom, to = +(p?.flowerTo || p?.flowerFrom);
  if (!f) return [];
  const out = []; for (let i = 0, m = f; i < 12; i++) { out.push(m); if (m === to) break; m = m % 12 + 1; }
  return out;
}
function runs(ms) {
  const set = new Set(ms), out = [];
  for (let m = 1; m <= 12; m++) if (set.has(m) && !set.has(m - 1)) { let e = m; while (set.has(e + 1)) e++; out.push([m, e]); }
  return out;
}
/* months [from..to], wrapping over the new year */
function monthSpan(from, to) { const f = +from, t = +(to || from); if (!(f >= 1 && f <= 12)) return []; const out = []; for (let i = 0, m = f; i < 12; i++) { out.push(m); if (m === t) break; m = m % 12 + 1; } return out; }
/* each plant has one season, its flowers or (for a crop) its harvest, kept in the same months and colour fields and shown the same way everywhere */
const cropMonths = p => p?.crop ? flowerMonths(p) : [];
const showMonths = p => flowerMonths(p);
const showCol = p => !p ? null : p.existing ? (p.flowerColor || p.planColor || null) : speciesStyle(p).col;   // existing plants stay dark green on the plan
const showColName = p => { const h = showCol(p); if (!h) return null; if (!p.existing && !p.planColor && !p.flowerColor) return 'Automatic';
  const c = FLOWER_COLOURS.find(c => c[1].toLowerCase() === h.toLowerCase()); return c ? c[0] : h.toLowerCase() === (p.flowerColor || '').toLowerCase() && p.flowerColorName || 'Custom colour'; };
/* white and pale flower colours vanish against the paper: they get a firmer edge on the calendar */
const isPale = c => { const m = /^#?([0-9a-f]{6})$/i.exec(String(c || '').trim()); if (!m) return false; const n = parseInt(m[1], 16), ch = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * ch(n >> 16) + 0.7152 * ch(n >> 8 & 255) + 0.0722 * ch(n & 255) > 0.6; };
const seasonWord = p => KINDS[interestOf(p)][1];
function foldCrop(p) {   // a crop from before flowers and crops shared one season: its harvest becomes the season
  if (p?.crop && p.cropFrom) { p.flowerFrom = p.cropFrom; p.flowerTo = p.cropTo || p.cropFrom; if (p.cropColor) { p.flowerColor = p.cropColor; p.flowerColorName = p.cropColorName || ''; } }
  if (p) { delete p.cropFrom; delete p.cropTo; delete p.cropColor; delete p.cropColorName; }
  return p;
}
function interestItems(p) { return []; return (p?.interest || []).filter(x => INTEREST[x.kind] && monthSpan(x.from, x.to).length); }
const spanText = ms => (ms.length ? (ms.length > 1 ? `${MONTHS[ms[0] - 1]}–${MONTHS[ms[ms.length - 1] - 1]}` : MONTHS[ms[0] - 1]) : '');
/* what a plant offers in one month: flowers first, then other interest, then evergreen leaves */
function seasonOf(p, m) {
  if (!p) return null;
  if (showMonths(p).includes(m)) return { col: showCol(p) || '#C9A7D9', op: 0.85, what: interestOf(p) === 'flowers' ? 'flower' : interestOf(p) };
  const it = interestItems(p).find(x => monthSpan(x.from, x.to).includes(m));
  if (it) return { col: it.color, op: 0.7, what: it.kind };
  if (p.foliage === 'evergreen') return { col: EVERGREEN, op: 0.38, what: 'evergreen' };
  return { col: null, op: 0.04, what: null };
}
function renderCalendar() {
  const el = $('calView');
  if (!S.g) { el.innerHTML = '<p class="empty">Create a garden to see its interest calendar.</p>'; return; }
  const list = [
    ...scheduleRows().map(r => ({ p: r.p, qty: r.qty, ex: false })),
    ...existingRows().filter(r => r.retain + r.prune > 0).map(r => ({ p: r.p, qty: r.retain + r.prune, ex: true })),
  ].filter(r => r.p);
  const first = p => { const f = showMonths(p)[0], i = interestItems(p).map(x => x.from); return f || (i.length ? Math.min(...i) : 99); };
  const has = p => flowerMonths(p).length;
  const withI = list.filter(r => has(r.p)).sort((a, b) => (first(a.p) - first(b.p)) || (a.p.common || '').localeCompare(b.p.common || ''));
  const noI = list.filter(r => !has(r.p)).sort((a, b) => (a.p.common || '').localeCompare(b.p.common || ''));
  const inFlower = MONTHS.map((_, i) => withI.filter(r => showMonths(r.p).includes(i + 1)));
  const other = MONTHS.map((_, i) => withI.flatMap(r => interestItems(r.p).filter(x => monthSpan(x.from, x.to).includes(i + 1)).map(x => ({ r, x }))));
  const peak = Math.max(0, ...inFlower.map(x => x.length)), peakM = MONTHS.filter((_, i) => peak && inFlower[i].length === peak);
  const gaps = MONTHS.filter((_, i) => !inFlower[i].length && !other[i].length), evergreens = list.filter(r => r.p.foliage === 'evergreen').length;
  const unsetCol = withI.filter(r => showMonths(r.p).length && !showCol(r.p)).length;
  const row = r => {
    const dv = CAL.drag?.pid === r.p.id && CAL.drag.from ? CAL.drag : null, ms = dv ? monthSpan(dv.from, dv.to) : showMonths(r.p), col = showCol(r.p), its = interestItems(r.p), o = 0;
    let bars = runs(ms).map(([a, b]) => `<div class="cbar${col ? (isPale(col) ? ' pale' : '') : ' unset'}" style="grid-row:1;grid-column:${a} / ${b + 1};${col ? `background:${esc(col)}` : ''}" title="${esc(r.p.common)} ${esc(seasonWord(r.p))}:${spanText(ms)}${col ? ', ' + esc(showColName(r.p) || 'custom colour') : ''}"></div>`).join('');
    its.forEach((x, i) => { const span = monthSpan(x.from, x.to); bars += runs(span).map(([a, b]) => `<div class="cbar sm${isPale(x.color) ? ' pale' : ''}" style="grid-row:${i + 2 + o};grid-column:${a} / ${b + 1};background:${esc(x.color)}" title="${esc(r.p.common)}: ${esc(INTEREST[x.kind][0].toLowerCase())}, ${spanText(span)}"></div>`).join(''); });
    if (false) bars += `<div class="cbar ev" style="grid-row:${its.length + 2 + o};grid-column:1 / 13;background:${EVERGREEN}" title="${esc(r.p.common)}: evergreen"></div>`;
    return `<div class="cname"><b>${esc(withCultivar(r.p.common || '', r.p))}</b> <span class="q">${r.tbc && !r.qty ? 'TBC' : `× ${qtyText(r)}`}</span>${r.ex ? '<span class="ex exist">Existing</span>' : ''}${r.p.crop ? '<span class="ex crop">Crop</span>' : interestOf(r.p) !== 'flowers' ? `<span class="ex">${esc(interestName(r.p))}</span>` : ''}<i>${esc(r.p.botanical)}</i></div><div class="ctrack${CAL.drag?.pid === r.p.id ? ' drag' : ''}" data-cpid="${esc(r.p.id)}" title="Drag the bar to move it, its ends to change the months">${bars || '<span class="cnone">No interest months set: drag along here to set them</span>'}</div>`;
  };
  el.innerHTML = `<div class="calhead"><div><span class="lbl">Interest calendar</span><h2>${esc(S.g.name)}</h2></div>
      <p class="note" style="margin:0;max-width:64ch">${!list.length ? 'Place plants on the plan and they’ll appear here.' : `${withI.length} of ${list.length} species have interest months set. ${peak ? `Most in season in ${peakM.join(', ')}, with ${peak} at once.` : ''} ${gaps.length && gaps.length < 12 ? `Nothing in season in ${gaps.join(', ')}.` : gaps.length ? '' : 'Something in season every month.'}`}</p></div>
    ${list.length ? `<div class="calscroll"><div class="cal-grid">
      <div></div><div class="cal-seasons"><span style="grid-column:1/3">Winter</span><span style="grid-column:3/6">Spring</span><span style="grid-column:6/9">Summer</span><span style="grid-column:9/12">Autumn</span><span style="grid-column:12/13" title="Winter">Winter</span></div>
      <div></div><div class="cal-months">${MONTHS.map(m => `<span>${m}</span>`).join('')}</div>
      ${withI.map(row).join('')}${noI.map(row).join('')}
      <div class="cname csum"><b>Interest through the year</b><i>Flowers, harvests and other interest each month</i></div>
      <div class="csum"><div class="cmix">${MONTHS.map((_, i) => `<div title="${MONTHS[i]}: ${[...inFlower[i].map(r => withCultivar(r.p.common || '', r.p)), ...other[i].map(o => withCultivar(o.r.p.common || '', o.r.p) + ' (' + (INTEREST[o.x.kind]?.[0] || 'Harvest').toLowerCase() + ')')].map(esc).join(', ') || 'nothing of interest'}">${inFlower[i].map(r => `<span style="background:${showCol(r.p) ? esc(showCol(r.p)) : 'var(--accent-soft)'}"></span>`).join('')}${other[i].map(o => `<span style="background:${esc(o.x.color)};flex:0.45"></span>`).join('')}</div>`).join('')}</div>
        <div class="ccount">${MONTHS.map((_, i) => { const n = inFlower[i].length + other[i].length; return `<span class="${n ? '' : 'gap'}">${n || '–'}</span>`; }).join('')}</div></div>
    </div></div>
    <div class="calkey"><span><i style="width:26px;height:11px;background:#C9A7D9"></i>Each plant’s interest (flowers, harvest, berries, autumn colour…) in its colour</span><span>Drag a bar to move it, or its ends to change the months; the species is updated. Ctrl+Z undoes it.</span></div>
    ${(() => { const cr = list.filter(r => cropMonths(r.p).length); if (!cr.length) return ''; const hm = MONTHS.filter((_, i) => cr.some(r => cropMonths(r.p).includes(i + 1))); return `<p class="note" style="margin:0">${plural(cr.length, 'crop')}, with something to harvest in ${hm.length === 12 ? 'every month' : hm.join(', ')}.</p>`; })()}
    ${unsetCol ? `<p class="note" style="margin:0">Hatched bars have no colour yet. Use Edit in the plant library to choose one.</p>` : ''}` : ''}`;
}
/* the calendar's bars can be dragged: the middle moves the season, an end stretches it, an empty row sets one; the species is saved on letting go */
const CAL = { drag: null };
$('calView').addEventListener('pointerdown', e => {
  const tr = e.target.closest('.ctrack[data-cpid]'), p = tr && plantById(tr.dataset.cpid); if (!p || e.button) return;
  const box = tr.getBoundingClientRect(), at = x => clamp(Math.floor((x - box.left) / box.width * 12), 0, 11) + 1, frac = x => ((x - box.left) / box.width * 12) % 1;
  const m = at(e.clientX), ms = showMonths(p), on = ms.includes(m), f = ms[0], t = ms[ms.length - 1];
  const mode = !ms.length || !on ? 'new' : m === f && frac(e.clientX) < 0.35 ? 'start' : m === t && frac(e.clientX) > 0.65 ? 'end' : 'move';
  CAL.drag = { pid: p.id, mode, m0: m, f0: f, t0: t, from: mode === 'new' ? m : f, to: mode === 'new' ? m : t, at, moved: mode === 'new' };
  e.preventDefault(); renderCalendar();
});
window.addEventListener('pointermove', e => {
  const d = CAL.drag; if (!d) return; const m = d.at(e.clientX), dm = m - d.m0, w = x => ((x - 1) % 12 + 12) % 12 + 1;
  let from = d.from, to = d.to;
  if (d.mode === 'move') { from = w(d.f0 + dm); to = w(d.t0 + dm); }
  else if (d.mode === 'start') from = m;
  else if (d.mode === 'end') to = m;
  else { from = Math.min(d.m0, m); to = Math.max(d.m0, m); }
  if (from === d.from && to === d.to) return;
  d.from = from; d.to = to; d.moved = true; renderCalendar();
});
const calDrop = async () => {
  const d = CAL.drag; if (!d) return; CAL.drag = null; const p = plantById(d.pid);
  if (!p || !d.moved || (d.from === p.flowerFrom && d.to === (p.flowerTo || p.flowerFrom))) { renderCalendar(); return; }
  const { n, failed } = await saveBatch([p], q => { q.flowerFrom = d.from; q.flowerTo = d.to; });
  if (failed) setStatus('Couldn’t save the new months. Try again.', true); else if (n) setStatus(`${withCultivar(p.common || p.botanical || 'Plant', p)}: ${interestName(p).toLowerCase()} ${spanText(monthSpan(d.from, d.to))}`);
  renderAll();
};
window.addEventListener('pointerup', calDrop); window.addEventListener('pointercancel', calDrop);
function renderPrefs() {
  const P = S.prefs, el = $('prefsView');
  const sel = (id, k, opts) => `<select id="${id}" data-pref="${k}">${opts.map(([v, l]) => `<option value="${v}"${String(P[k]) === String(v) ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  const chk = (id, k, l) => `<label class="checks"><input type="checkbox" id="${id}" data-pref="${k}"${P[k] ? ' checked' : ''}> ${l}</label>`;
  const sample = labelSample(P);
  el.innerHTML = `<div class="calhead"><div><span class="lbl">Preferences</span><h2 id="prefsH">Preferences</h2></div>
      <div class="row"><span class="note">${S.online ? 'Saved automatically and used for every garden.' : 'Not saved in this view.'}</span><button class="btn sm" type="button" data-act="gardenSettings"${S.g ? '' : ' disabled'} title="Name, size, site plan, plant key and phases of the garden you have open">This garden’s settings…</button><button class="btn sm" type="button" data-act="resetPrefs">Reset to defaults</button></div></div>
    <div class="prefgrid">
      <fieldset class="pref" style="grid-column:1/-1"><legend>Theme</legend>
        <div class="thgrid" role="radiogroup" aria-label="Theme">${Object.entries(THEMES).map(([k, t]) => `<label class="thopt"><input type="radio" name="pf-theme" data-pref="theme" value="${k}"${(THEMES[P.theme] ? P.theme : 'drafting') === k ? ' checked' : ''}>
          <span class="thprev" aria-hidden="true" style="background:${t.bg}"><span class="tb" style="background:${t.bar};color:${t.barInk};font-family:${esc(t.font)}">${t.jp || ''}${esc(t.name)}</span><span class="bd">${t.cols.map((c, i) => `<i style="background:${c};flex:${i ? 1 : 3}"></i>`).join('')}</span></span>
          <b>${esc(t.name)}</b><small>${esc(t.note)}</small></label>`).join('')}</div>
        <p class="note" style="margin:0">The client booklet and plan sheet always use the Drafting table look, whichever theme you work in.</p>
      </fieldset>
      <fieldset class="pref"><legend>Plan labels</legend>
        ${chk('pf-show', 'showLabels', 'Show plant labels')}
        <label class="field"><span>Label size</span><span class="row" style="flex-wrap:nowrap"><input type="range" id="pf-size" data-pref="labelSize" min="0.5" max="2" step="0.05" value="${P.labelSize}" style="flex:1;accent-color:var(--accent)"><output id="pf-size-v" style="min-width:3.5em;text-align:right">${Math.round(P.labelSize * 100)}%</output></span></label>
        <label class="field"><span>Label placement</span>${sel('pf-place', 'labelPlace', [['edge', 'Around the edge, with leader lines'], ['plan', 'On the plan, beside each plant']])}</label>
        <label class="field"><span>Label text</span>${sel('pf-mode', 'labelMode', [['code', 'Short code (Lav ang H)'], ['common', 'Common name'], ['botanical', 'Botanical name'], ['number', 'Numbers, with a numbered list']])}</label>
        ${chk('pf-qty', 'labelQty', 'Show quantity before the name')}
        ${chk('pf-cv', 'labelCultivar', 'Show the cultivar after a common or botanical name')}
        <div class="field"><span>Preview</span><div class="pv-sample"><span id="pf-sample" style="font-size:${Math.round(13 * P.labelSize)}px">${esc(sample)}</span></div></div>
      </fieldset>
      <fieldset class="pref"><legend>Plan display</legend>
        ${chk('pf-grid', 'showGrid', 'Show grid')}
        <label class="field"><span>Grid spacing</span>${sel('pf-step', 'gridStep', [['auto', 'Automatic'], ['0.5', '0.5 m'], ['1', '1 m'], ['2', '2 m'], ['5', '5 m']])}</label>
        <label class="field"><span>Grid strength</span>${sel('pf-gstr', 'gridStrength', [['faint', 'Faint'], ['normal', 'Normal'], ['strong', 'Strong']])}</label>
        ${chk('pf-rulers', 'showRulers', 'Show measurements along the edges')}
        ${chk('pf-scale', 'showScale', 'Show scale bar and north arrow')}
      </fieldset>
      <fieldset class="pref"><legend>Aerial photos</legend>
        <label class="field"><span>Esri API key</span><input type="password" id="pf-esri" data-pref="esriKey" value="${esc(P.esriKey || '')}" autocomplete="off" spellcheck="false" placeholder="Paste your key"></label>
        <p class="note" style="margin:0">Aerial photos under the plan come from Esri World Imagery and need your own free key. Sign up for an ArcGIS Location Platform account at location.arcgis.com, create an API key with the Basemaps privilege, and paste it here. The free allowance (2 million map tiles a month) is far more than one designer uses. The key stays on this computer and is left out of backups.</p>
      </fieldset>
      <fieldset class="pref"><legend>Planting style</legend>
        <p class="note" style="margin:0">Oudolf drawing is set for each bed: select a bed with the Area tool and choose its drawing, or use the Oudolf button (O), which switches the selected bed, or every bed when none is selected. It draws the perennials and ground cover as areas that share their borders, in the manner of Piet Oudolf’s and Henk Gerritsen’s plans, keeping each plant’s colour and pattern. You still paint them onto the grid; each area is labelled with its count, worked out from its size and the plant’s number per square metre, which you set in the bar under the toolbar.</p>
      </fieldset>
      <fieldset class="pref"><legend>Placing plants</legend>
        <label class="field"><span>Snap to</span><span class="row" style="flex-wrap:nowrap"><input type="range" id="pf-snap" data-pref="snap" min="0.05" max="1" step="0.05" value="${clamp(num(P.snap, 0.1), 0.05, 1)}" style="flex:1;accent-color:var(--accent)"><output id="pf-snap-v" style="min-width:3.5em;text-align:right">${snapText(P.snap)}</output></span></label>
        <p class="note" style="margin:0">Plants jump to this spacing when you place or drag them.</p>
      </fieldset>
      <fieldset class="pref"><legend>Layer colours</legend>
        <p class="note" style="margin:0">Used for plants and library dots in every garden. Flower colours are set per species.</p>
        <div class="rolecols">${Object.entries({ ...ROLES, existing: 'Existing plants' }).map(([k, l]) => { const v = (P.roleColors || {})[k] || ROLE_DEFAULTS[k]; return `<label class="rolecol"><input type="color" id="pf-rc-${k}" data-pref-role="${k}" value="${v}"><span>${l}</span></label>`; }).join('')}</div>
        <div class="row"><button class="btn sm" type="button" data-act="resetRoleCols">Reset colours</button></div>
      </fieldset>
      <fieldset class="pref"><legend>Backup</legend>
        <p class="note" style="margin:0">A backup is one file holding gardens, their site plans, the species they use and their photos. Keep a copy somewhere safe. Supplier availability lists aren’t included; import those again from the supplier’s file.</p>
        <div class="row"><button class="btn sm" type="button" data-act="bkpGarden"${S.g ? '' : ' disabled'}>Download this garden</button><button class="btn sm" type="button" data-act="bkpLibrary">Download plant library</button><button class="btn sm" type="button" data-act="bkpAll">Download everything</button></div>
        <div class="row"><label class="btn sm" style="cursor:pointer">Restore from a backup file…<input type="file" accept=".json,application/json" data-restore hidden></label>
          <label class="row" style="gap:6px"><span class="note">A garden already here:</span><select id="bkpSame" aria-label="When the backup holds a garden that is already here"><option value="replace">Replace it with the backup</option><option value="both"${BKP.same === 'both' ? ' selected' : ''}>Keep both</option></select></label></div>
        <p class="note" id="bkpMsg" style="margin:0${BKP.err ? ';color:var(--crit)' : ''}" aria-live="polite">${esc(BKP.msg || 'Restoring adds what’s in the file. A species you already have is updated only when the backup’s copy is newer. Undo takes a restore back.')}</p>
      </fieldset>
      <fieldset class="pref"><legend>Plant schedule</legend>
        <label class="field"><span>Currency</span>${sel('pf-cur', 'currency', [['£', '£ Pound'], ['€', '€ Euro'], ['$', '$ Dollar']])}</label>
      </fieldset>
    </div>`;
}
function snapText(v) { const c = Math.round(clamp(num(v, 0.1), 0.05, 1) * 100); return c >= 100 ? '1 m' : c + ' cm'; }
let prefTimer = null;
function savePrefs() {
  if (!S.online) return;
  clearTimeout(prefTimer);
  prefTimer = setTimeout(async () => { prefTimer = null; try { await S.db.doc('settings/prefs').set({ ...S.prefs }); } catch (e) { setStatus('Couldn’t save preferences: ' + (e?.message || ''), true); } }, 500);
}
function showLabelSize() { const v = num(S.prefs.labelSize, 1), o = $('lszVal'); if (!o) return; o.textContent = Math.round(v * 100) + '%'; $('lszDown').disabled = v <= 0.5 + 1e-6; $('lszUp').disabled = v >= 2 - 1e-6; }
function setPref(k, v) {
  S.prefs[k] = v; savePrefs();
  if (k === 'theme') { applyTheme(v); return; }
  if (k === 'esriKey') { S.aerFail = false; if (S.loaded) { renderMap(); renderTools(); } return; }
  if (k === 'pgridSpace') { if (S.loaded) { renderLibrary(); renderLayers(); renderMap(); } return; }
  if (k === 'oudolf') { if (S.loaded) renderAll(); const c = $('pf-oudolf'); if (c) c.checked = !!v; return; }   // only the drawing and counts change; no plant is moved
  if (k === 'labelSize') { const o = $('pf-size-v'); if (o) o.textContent = Math.round(v * 100) + '%'; const r = $('pf-size'); if (r && +r.value !== v) r.value = v; showLabelSize(); if (S.loaded) renderMap(); }
  if (k === 'snap') { const o = $('pf-snap-v'); if (o) o.textContent = snapText(v); }
  const smp = $('pf-sample');
  if (smp) { smp.style.fontSize = Math.round(13 * S.prefs.labelSize) + 'px'; smp.textContent = labelSample(S.prefs); }
}
function usageByPlant() {
  const gs = S.gardens.map(g => (S.g && g.id === S.g.id) ? S.g : g);
  if (S.g && !gs.some(g => g.id === S.g.id)) gs.push(S.g);
  const m = new Map();
  for (const g of gs) { const ids = new Set([...g.plantings.map(x => x.plantId), ...g.areas.map(x => x.plantId)]); for (const id of ids) (m.get(id) || m.set(id, []).get(id)).push(g.name); }
  return m;
}
function gardensUsing(id) {
  const gs = S.gardens.map(g => (S.g && g.id === S.g.id) ? S.g : g);
  if (S.g && !gs.some(g => g.id === S.g.id)) gs.push(S.g);
  return gs.filter(g => g.plantings.some(x => x.plantId === id) || g.areas.some(x => x.plantId === id) || (g.unplaced || []).some(x => x.pid === id));
}
const DB = { q: '', layer: '', sort: 'common', dir: 1, view: 'mine', sel: new Set(), arm: false };
function renderDatabase() {
  const L = $('dbLayer');
  if (!L.options.length) L.innerHTML = '<option value="">All layers</option>' + Object.entries(ROLES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('') + '<option value="__check">Needs checking</option>';
  const q = DB.q.trim().toLowerCase();
  const fm = p => interestText(p);
  const usage = usageByPlant();
  const dbPlants = S.plants.filter(p => !p.existing);   // plants already on a site belong to that garden's library, not the database
  let rows = dbPlants.map(p => ({ p, used: usage.get(p.id) || [], n: (usage.get(p.id) || []).length }))
    .filter(({ p }) => !DB.layer || (DB.layer === '__check' ? !!p.check?.length : p.role === DB.layer))
    .filter(({ p }) => !q || [p.common, p.botanical, p.cultivar, p.supplier, p.supply, ROLES[p.role], p.flowerColorName].join(' ').toLowerCase().includes(q));
  const key = { common: r => (r.p.common || '').toLowerCase(), botanical: r => (r.p.botanical || '').toLowerCase(), layer: r => Object.keys(ROLES).indexOf(r.p.role), flower: r => +r.p.flowerFrom || 99, height: r => num(r.p.height), spread: r => num(r.p.spread), cost: r => r.p.existing ? -1 : num(r.p.cost), used: r => r.n }[DB.sort];
  rows.sort((a, b) => { const x = key(a), y = key(b); return (x < y ? -1 : x > y ? 1 : 0) * DB.dir; });
  const th = (k, l, n) => `<th${n ? ' class="n"' : ''}><button type="button" class="sortb" data-sort="${k}">${l}${DB.sort === k ? (DB.dir > 0 ? ' ↑' : ' ↓') : ''}</button></th>`;
  $('dbCount').textContent = `${rows.length} of ${dbPlants.length} species`;
  for (const id of [...DB.sel]) if (!plantById(id)) DB.sel.delete(id);
  renderDbBar();
  $('dbTable').innerHTML = !dbPlants.length ? `<tbody><tr><td class="empty">${S.loaded ? 'No plants yet. Use Add species to start your database.' : 'Loading your plants…'}</td></tr></tbody>`
    : !rows.length ? '<tbody><tr><td class="empty">No species match those filters.</td></tr></tbody>'
    : `<thead><tr><th class="ck"><input type="checkbox" id="dbAll" aria-label="Select all shown"${rows.length && rows.every(r => DB.sel.has(r.p.id)) ? ' checked' : ''}></th>${th('common', 'Species')}${th('botanical', 'Botanical name')}${th('layer', 'Layer')}${th('flower', 'Interest')}${th('height', 'Height', 1)}${th('spread', 'Spread', 1)}<th>Pot size</th><th>Flowering group</th><th>Supplier</th>${th('cost', 'Price', 1)}${th('used', 'Gardens', 1)}<th></th></tr></thead><tbody>${rows.map(({ p, n, used }) => `<tr style="--lc:var(--r-${p.role || 'herbaceous'})"${p.existing ? ' class="exr"' : ''}>
      <td class="ck"><input type="checkbox" data-dbsel="${p.id}"${DB.sel.has(p.id) ? ' checked' : ''} aria-label="Select ${esc(p.common || p.botanical)}"></td><td><span class="sw round" style="display:inline-block;vertical-align:-1px;margin-right:6px;${p.existing ? 'background:none;border:1.5px dashed var(--exist)' : `background:var(--r-${p.role || 'herbaceous'});border-color:var(--r-${p.role || 'herbaceous'})`}"></span><span class="cnm">${esc(p.common ? withCultivar(p.common, p) : 'Unnamed')}</span>${p.existing ? '<span class="ex exist">Existing</span>' : ''}${p.example ? '<span class="ex">Example</span>' : ''}${p.check?.length ? `<span class="ex chk" title="${esc(p.check.join('. '))}">Check</span>` : ''}</td>
      <td><i>${esc(p.botanical)}</i>${p.cultivar ? ` ‘${esc(p.cultivar)}’` : ''}</td>
      <td>${esc(ROLES[p.role] || '')}</td>
      <td>${showCol(p) ? `<span class="fdot" style="background:${esc(showCol(p))}" title="${esc(showColName(p) || '')}"></span>` : ''}${fm(p)}</td>
      <td class="n">${p.height != null && p.height !== '' ? num(p.height).toFixed(2) + ' m' : ''}</td><td class="n">${num(p.spread).toFixed(2)} m</td>
      <td>${esc(p.existing ? 'on site' : p.supply || '')}</td><td>${esc(p.floweringGroup || '')}</td><td>${esc(p.existing ? '' : p.supplier || '')}</td>
      <td class="n">${p.existing || p.cost == null || p.cost === '' ? '<span class="nil">–</span>' : money(num(p.cost))}</td>
      <td class="n" title="${esc(used.join(', '))}">${n || '<span class="nil">–</span>'}</td>
      <td class="n"><button class="btn sm" type="button" data-edit="${p.id}">Edit</button></td></tr>`).join('')}</tbody>`;
}
function getPage() { const h = location.hash.slice(1); return ['flowering', 'schedule', 'preferences', 'database', 'presentation'].includes(h) ? h : 'plan'; }
function applyPage() {
  const pg = getPage(), plan = pg === 'plan';
  document.querySelector('.app').classList.toggle('cal', !plan);
  for (const sel of ['.toolbar', '.props', '.work']) document.querySelector(sel).hidden = !plan;
  $('calView').hidden = pg !== 'flowering'; $('schedView').hidden = pg !== 'schedule'; $('prefsView').hidden = pg !== 'preferences'; $('presView').hidden = pg !== 'presentation'; $('navPres').setAttribute('aria-pressed', pg === 'presentation'); $('dbView').hidden = pg !== 'database'; $('navDb').setAttribute('aria-pressed', pg === 'database'); if (pg !== 'database') $('plantModal').hidden = true;
  $('navPlan').setAttribute('aria-pressed', plan); $('navSched').setAttribute('aria-pressed', pg === 'schedule'); $('navCal').setAttribute('aria-pressed', pg === 'flowering'); $('navPrefs').setAttribute('aria-pressed', pg === 'preferences');
  if (pg === 'flowering') renderCalendar(); else if (pg === 'schedule') renderSchedule(); else if (pg === 'preferences') renderPrefs(); else if (pg === 'presentation') renderPresentation(true); else if (pg === 'database') { showDbView(); if (S.editPlant) renderLibrary(); } else { renderMap(); renderInspector(); if (!S.editPlant) renderLibrary(); }
}
/* Oudolf mode, from the toolbar, the O key or Preferences: one shared setting, never switched in the middle of a drag */
function setOudolf(on) {   // only the drawing and counts change; no plant is moved
  if (S.drag || !S.g) return;
  checkpoint(); const sc = odScope();
  if (sc) for (const b of sc) b.oudolf = !!on; else S.g.oudolf = !!on;
  saveGarden(); renderAll();
}
function paintOudolfBtn() { const ob = $('oudolfBtn'); if (!ob) return; const on = oudolfOn(), one = S.tool === 'bed' && !!pbeds().find(b => b.id === S.bedSel); ob.setAttribute('aria-pressed', String(on)); ob.classList.toggle('on', on); ob.disabled = !S.g; ob.title = `Oudolf drawing ${on ? 'on' : 'off'} for ${one ? 'this bed' : pbeds().length ? 'every bed' : 'the plan'}: draws the perennials as areas that share their borders (O)`; }
function renderAll() { paintOudolfBtn(); showLabelSize(); renderLayers(); if (getPage() === 'presentation') renderPresentation(); if (getPage() === 'flowering') renderCalendar(); if (getPage() === 'database') renderDatabase(); renderGardenFields(); renderTools(); renderLibrary(); renderPicker(); renderMap(); renderInspector(); renderSchedule(); renderOverlay(); renderSunBar(); $('seasonSel').disabled = !S.g; $('vPlanted').setAttribute('aria-pressed', S.view === 'planted'); $('vPlanted').classList.toggle('on', S.view === 'planted'); }
function updateClear() { $('clearBtn').disabled = !S.g || !(S.g.plantings.length || S.g.areas.length); }
function refreshDerived() { renderMap(); renderSchedule(); updateClear(); if (!S.editPlant) renderLibChips(); if (!S.editPlant && (LIBF.used || usedKey() !== S.libUsed)) renderLibrary(); }   // the library's On plan notes follow what's placed
const usedKey = () => [...usedHere()].sort().join();

