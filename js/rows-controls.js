'use strict';
/* ---------- rows that bend ----------
   A row keeps its two ends and a bend point; its plants sit evenly along the curve at the row's spacing. Dragging the
   dot at the middle of the row bends it through that dot; plants are added or taken away as the curve grows or shrinks. */
function rowsLive() { const g = S.g; if (!g?.rows?.length) return []; const has = new Set(g.plantings.filter(p => p.row).map(p => p.row)); return g.rows.filter(r => has.has(r.id)); }
const qpt = (r, t) => { const u = 1 - t; return [u * u * r.a[0] + 2 * u * t * r.c[0] + t * t * r.b[0], u * u * r.a[1] + 2 * u * t * r.c[1] + t * t * r.b[1]]; };
const rowMid = r => qpt(r, 0.5);
function rowCurvePoints(r) {
  const N = 240, P = Array.from({ length: N + 1 }, (_, i) => qpt(r, i / N)), acc = [0];
  for (let i = 1; i <= N; i++) acc.push(acc[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = acc[N], n = clamp(Math.round(L / Math.max(0.05, r.gap)) + 1, 2, 400), out = [];
  for (let k = 0; k < n; k++) { const want = L * k / (n - 1); let i = 1; while (i < N && acc[i] < want) i++; const f = acc[i] > acc[i - 1] ? (want - acc[i - 1]) / (acc[i] - acc[i - 1]) : 0; out.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]); }
  return out;
}
/* lay a row's plants along its curve, keeping their ids, adding or removing plants at the far end as needed */
function relayRow(r) {
  const g = S.g, mine = g.plantings.filter(p => p.row === r.id).sort((x, y) => (x.rowI ?? 0) - (y.rowI ?? 0)), pts = rowCurvePoints(r), pid = mine[0]?.plantId;
  if (!pid) return;
  pts.forEach(([x, y], i) => { const pl = mine[i]; if (pl) { pl.x = r2(x); pl.y = r2(y); pl.rowI = i; } else g.plantings.push(stampPhase({ id: uid(), plantId: pid, x: r2(x), y: r2(y), qty: 1, row: r.id, rowI: i }, mine[0])); });
  if (mine.length > pts.length) { const drop = new Set(mine.slice(pts.length).map(p => p.id)); g.plantings = g.plantings.filter(p => !drop.has(p.id)); }
}
/* placements stay on the plot: a point is pulled to its edge */
const inPlot = (x, y) => !!S.g && x >= 0 && y >= 0 && x <= S.g.width && y <= S.g.depth;
const toPlot = q => ({ x: clamp(q.x, 0, S.g.width), y: clamp(q.y, 0, S.g.depth) });
function rowGap() { return clamp(S.rowGap || r2(spacingOf(plantById(S.activePlant))), 0.05, 20); }
function rowEnd(a, p, straight) {
  if (!straight) return { x: snap(p.x), y: snap(p.y) };
  const L = Math.hypot(p.x - a.x, p.y - a.y), ang = Math.round(Math.atan2(p.y - a.y, p.x - a.x) / (Math.PI / 4)) * (Math.PI / 4);
  return { x: r2(a.x + Math.cos(ang) * L), y: r2(a.y + Math.sin(ang) * L) };
}
function rowPoints(a, b) {
  const L = Math.hypot(b.x - a.x, b.y - a.y); if (L < 1e-6) return [[a.x, a.y]];
  const n = clamp(Math.round(L / rowGap()) + 1, 2, 400);
  return Array.from({ length: n }, (_, i) => [a.x + (b.x - a.x) * i / (n - 1), a.y + (b.y - a.y) * i / (n - 1)]);
}
function rowInfo() {
  if (S.row?.a && S.hover) { const b = rowEnd(S.row.a, S.hover, S.hoverShift), n = rowPoints(S.row.a, b).length, L = Math.hypot(b.x - S.row.a.x, b.y - S.row.a.y); return `${plural(n, 'plant')} over ${L.toFixed(2)} m, ${(n > 1 ? L / (n - 1) : 0).toFixed(2)} m apart`; }
  if (S.row?.a) return 'Now click where the row ends.';
  return S.rowMade ? `Placed ${plural(S.rowMade, 'plant')}. Drag the dot in the middle of a row to bend it, or click to start another row.` : rowsLive().length ? 'Drag the dot in the middle of a row to bend it. Spacing starts at the plant’s planting spacing.' : 'Spacing starts at the plant’s planting spacing.';
}
function updateLive() { const el = $('row-info'); if (el) el.textContent = rowInfo(); }
/* duplicate, copy, paste and nudge */
function cloneItems(items, dx, dy) {
  const made = [];
  for (const m of items) {
    const c = JSON.parse(JSON.stringify(m.it)); c.id = uid(); delete c.row; delete c.rowI;   // a copy stands on its own, not bent with the row it came from
    if (m.kind === 'area') { c.pts = c.pts.map(([x, y]) => [r2(x + dx), r2(y + dy)]); S.g.areas.push(c); }
    else { c.x = r2(c.x + dx); c.y = r2(c.y + dy); S.g.plantings.push(c); }
    made.push({ kind: m.kind, id: c.id });
  }
  return made;
}
function duplicateSel() {
  const items = selectedItems(); if (!items.length) return;
  checkpoint(); const off = Math.max(0.5, snapStep());
  selectMany(cloneItems(items, off, off)); saveGarden(); refreshDerived();
}
function copySel() {
  const items = selectedItems(); if (!items.length) return false;
  const n = items.reduce((t, m) => t + (m.kind === 'planting' ? m.it.qty || 1 : 1), 0);
  S.clip = { items: items.map(m => ({ kind: m.kind, it: JSON.parse(JSON.stringify(m.it)) })), n: 0 };
  setStatus(`Copied ${plural(n, 'plant')}. Ctrl+V pastes`); return true;
}
function pasteClip() {
  if (!S.clip || !S.g) return;
  const items = S.clip.items.filter(m => plantById(m.it.plantId)); if (!items.length) return;
  const cs = items.map(m => (m.kind === 'area' ? centreOf(m.it) : m.it)), cx = cs.reduce((t, c) => t + c.x, 0) / cs.length, cy = cs.reduce((t, c) => t + c.y, 0) / cs.length;
  let dx, dy;
  if (S.ptr && S.ptr.x >= 0 && S.ptr.x <= S.g.width && S.ptr.y >= 0 && S.ptr.y <= S.g.depth) { dx = snap(S.ptr.x - cx); dy = snap(S.ptr.y - cy); }
  else { S.clip.n++; dx = dy = 0.5 * S.clip.n; }
  checkpoint(); selectMany(cloneItems(items, dx, dy)); saveGarden(); refreshDerived();
}
let nudgeMark = null, nudgeT = 0;
function nudge(dx, dy) {
  const items = selectedItems(); if (!items.length) return;
  const now = Date.now();
  if (now - nudgeT > 900 || S.history[S.history.length - 1] !== nudgeMark) { checkpoint(); nudgeMark = S.history[S.history.length - 1]; }
  nudgeT = now;
  for (const m of items) { if (m.kind === 'area') m.it.pts = m.it.pts.map(([x, y]) => [r2(x + dx), r2(y + dy)]); else { m.it.x = r2(m.it.x + dx); m.it.y = r2(m.it.y + dy); } }
  saveGarden(); renderMapSoon();
}
const wantsHover = () => (S.tool === 'plant' && S.activePlant && gridOn()) || (S.tool === 'bed' && S.bedDraw?.pts.length) || (S.tool === 'block' && S.blk?.pts.length) || (S.cal?.a && !S.cal.b) || (S.tool === 'row' && S.row?.a) || (S.tool === 'measure' && S.meas?.a && !S.meas.b);
function trackHover(e) {
  const p = toM(e); S.ptr = { x: p.x, y: p.y };
  if (!wantsHover()) return;
  S.hover = { x: r2(p.x), y: r2(p.y) }; S.hoverShift = e.shiftKey; renderMapSoon(); updateLive();
}
/* paint onto the planting grid: one plant per free grid point; with Alt, rub plants out */
function paintAt(d, p) {
  if (!S.g || !(p.x >= 0 && p.y >= 0 && p.x <= S.g.width && p.y <= S.g.depth)) return;
  const np = plantById(S.activePlant), kind = kindOf(np), s = latticeOf(np), q = latticeSnap(p.x, p.y, s);
  if (pbeds().length && !(bedAt(p.x, p.y) && pointInPoly(q.x, q.y, bedPoly(bedAt(p.x, p.y))))) return;   // painting is for the beds; outside them plants go one at a time
  /* each layer only ever touches its own kind: bulbs go in among the planting, the planting ignores the bulbs and the trees above it */
  if (d.erase) {
    const keep = S.g.plantings.filter(x => !((x.qty || 1) === 1 && kindOf(plantById(x.plantId)) === kind && Math.hypot(x.x - p.x, x.y - p.y) < s * 0.55));
    if (keep.length === S.g.plantings.length) return;
    if (!d.changed) { pushHistory(d.before); d.changed = true; }
    S.g.plantings = keep; renderMapSoon(); return;
  }
  if (kind === 'field' && oudolfAt(q.x, q.y)) {
    const here = S.g.plantings.filter(x => (x.qty || 1) === 1 && kindOf(plantById(x.plantId)) === 'field' && Math.hypot(x.x - q.x, x.y - q.y) < s * 0.55);
    if (here.some(x => x.plantId === S.activePlant)) return;
    if (!d.changed) { pushHistory(d.before); d.changed = true; }
    if (here.length) S.g.plantings = S.g.plantings.filter(x => !here.includes(x));
    S.g.plantings.push(stampPhase({ id: uid(), plantId: S.activePlant, x: q.x, y: q.y, qty: 1 })); renderMapSoon(); return;
  }
  const sp = spacingOf(np);
  for (const x of S.g.plantings) {
    const xp = plantById(x.plantId); if (!xp || kindOf(xp) !== kind) continue;
    const reach = (x.qty || 1) > 1 ? hexR(x.qty) * spacingOf(xp) + spacingOf(xp) / 2 + sp / 2 : (sp + spacingOf(xp)) / 2;
    if (Math.hypot(x.x - q.x, x.y - q.y) < reach * 0.9) return;
  }
  if (!d.changed) { pushHistory(d.before); d.changed = true; }
  S.g.plantings.push(stampPhase({ id: uid(), plantId: S.activePlant, x: q.x, y: q.y, qty: 1 })); renderMapSoon();
}
function toolClick(tool, p, shift) {
  const sp = { x: snap(p.x), y: snap(p.y) };
  if (tool === 'bed') {
    const b = S.bedDraw || (S.bedDraw = { pts: [] }), near = a => a && Math.hypot(a[0] - p.x, a[1] - p.y) * pxPerM() < 10;
    if (b.pts.length >= 3 && near(b.pts[0])) { finishBed(); return; }
    S.bedSel = null; b.pts.push(bedSnap(p.x, p.y, null, -1)); S.hover = null; renderInspector(); renderMap(); return;
  }
  if (tool === 'block') {
    const b = S.blk || (S.blk = { pts: [], h: 1.8 }), near = a => a && Math.hypot(a[0] - p.x, a[1] - p.y) * pxPerM() < 10;
    if (b.pts.length >= 3 && near(b.pts[0])) { finishBlock(true); return; }
    if (b.pts.length >= 2 && near(b.pts[b.pts.length - 1])) { finishBlock(false); return; }
    b.pts.push([sp.x, sp.y]); S.hover = null; renderInspector(); renderMap(); return;
  }
  if (tool === 'measure') {
    const q = { x: r2(p.x), y: r2(p.y) };
    if (!S.meas?.a || S.meas.b) S.meas = { a: q, b: null }; else S.meas.b = q;
    S.hover = null; renderTools(); renderInspector(); renderMap(); return;
  }
  if (tool === 'row') {
    if (!S.activePlant) { renderTools(); return; }
    if (!S.row?.a) { if (!inPlot(p.x, p.y)) { setStatus('Start the row inside the plot'); return; } S.row = { a: toPlot(sp) }; S.hover = null; S.rowMade = 0; renderTools(); renderInspector(); renderMap(); return; }
    const b = toPlot(rowEnd(S.row.a, p, shift)), rid = uid();
    const made = rowPoints(S.row.a, b).map(([x, y], i) => ({ id: uid(), plantId: S.activePlant, x: r2(x), y: r2(y), qty: 1, row: rid, rowI: i }));
    checkpoint(); S.g.plantings.push(...made.map(o => stampPhase(o)));
    S.g.rows = [...(S.g.rows || []), { id: rid, a: [S.row.a.x, S.row.a.y], b: [b.x, b.y], c: [r2((S.row.a.x + b.x) / 2), r2((S.row.a.y + b.y) / 2)], gap: rowGap() }];
    S.row = null; S.hover = null; S.rowMade = made.length; S.sel = null; S.multi = made.map(m => ({ kind: 'planting', id: m.id }));
    saveGarden(); renderTools(); renderInspector(); refreshDerived(); return;
  }
  if (tool === 'scale') {
    if (!S.cal || S.cal.b) S.cal = { a: null, b: null };
    if (!S.cal.a) S.cal.a = { x: p.x, y: p.y }; else S.cal.b = { x: p.x, y: p.y };
    renderTools(); renderInspector(); renderMap(); return;
  }
  if (tool === 'plant') {
    if (!S.activePlant) { renderTools(); return; }
    if (!inPlot(p.x, p.y)) { setStatus('Plants go inside the plot: click within its edge'); return; }
    checkpoint();
    const q = toPlot(sp), pl = { id: uid(), plantId: S.activePlant, x: q.x, y: q.y, qty: 1 };
    S.g.plantings.push(stampPhase(pl));
    S.sel = { kind: 'planting', id: pl.id }; S.multi = [];
    saveGarden(); renderInspector(); refreshDerived();
  }
}
/* a double-click selects whatever is under it, with the tool that edits it, whatever tool is in use. The two clicks before it
   may have placed a plant or started a drawing with that tool: they are taken back first, leaving no undo steps behind */
let dblSnap = null;   /* the plan is redrawn under each press, so the browser's own dblclick never comes: a second press close by in time and place is one */
svg.addEventListener('pointerdown', e => {
  if (!S.g || e.button || e.pointerType === 'touch' && ptrs.size) return;
  const now = Date.now(), snap = dblSnap, k0 = e.target.closest?.('[data-kind]')?.dataset.kind;
  if (snap && now - snap.t < 400 && Math.hypot(e.clientX - snap.x, e.clientY - snap.y) < 6 && !e.shiftKey && !e.altKey
      && !['lbl', 'lblh', 'bedh', 'bedm', 'bedr', 'handle', 'rowc', 'north', 'pkey'].includes(snap.k0)) {   // judged by what the first press was on: labels put back, points taken out as before
    dblSnap = null;
    if (pickUnder(e, snap)) { e.stopPropagation(); e.preventDefault(); }
    return;
  }
  dblSnap = { t: now, x: e.clientX, y: e.clientY, g: JSON.stringify(S.g), h: S.history.length, k0 };
}, true);
function pickUnder(e, snap) {
  /* already in Select over something it selects: leave the press alone, so a click then a quick drag still moves it */
  if (S.tool === 'select' && document.elementsFromPoint(e.clientX, e.clientY).some(el => ['planting', 'over', 'region', 'area', 'block'].includes(el.closest?.('#map [data-kind]')?.dataset.kind))) return false;
  if (JSON.stringify(S.g) !== snap.g) { restoreGarden(snap.g); S.history.length = Math.min(S.history.length, snap.h); updateUndo(); saveGarden(); }
  S.drag = null; renderMap();
  const kinds = ['planting', 'over', 'region', 'area', 'block'], hit = document.elementsFromPoint(e.clientX, e.clientY).map(el => el.closest?.('#map [data-kind]')).find(el => el && kinds.includes(el.dataset.kind));
  const p = toM(e), bed = !hit && bedAt(p.x, p.y, true);
  if (hit) {
    const k = hit.dataset.kind, id = hit.dataset.id;
    if (S.tool !== 'select') setTool('select');
    if (k === 'block') { S.sel = null; S.multi = []; S.blockSel = id; renderInspector(); renderMap(); }
    else if (k === 'region') selectMany(hit.dataset.ids.split(',').map(id => ({ kind: 'planting', id })));
    else select(k === 'area' ? 'area' : 'planting', id);
  } else if (bed) { if (S.tool !== 'bed') setTool('bed'); S.bedDraw = { pts: [] }; S.bedSel = bed.id; renderInspector(); renderMap();
    if (['hedge', 'line'].includes(areaKind(bed)) || listItems(bed).length) openList(bed.id);   // a hedge opens its plant list straight away
  }
  else { renderInspector(); return false; }
  return true;
}
svg.addEventListener('pointerdown', e => {
  if (!S.g) return;
  if (S.editPlant && getPage() === 'plan') { e.preventDefault(); autoSavePlant(); return; }   // clicking back on the plan saves and closes the species being edited; this click does nothing else
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  try { svg.setPointerCapture(e.pointerId); } catch {}
  if (ptrs.size === 2) { startPinch(); return; }
  if (ptrs.size > 2) return;
  if (e.button === 1) { e.preventDefault(); S.drag = { moved: false }; beginPan(S.drag, e); return; }
  if (e.button > 0) return;
  const p = toM(e);
  let hit = e.target.closest('[data-kind]');
  if (hit?.dataset.kind === 'rowc' && S.tool === 'row' && !S.row?.a) { S.drag = { rowBend: hit.dataset.id, moved: false, before: JSON.stringify(S.g), start: toM(e) }; return; }
  /* the Bed tool picks a bed wherever you click inside it, even through the planting drawn over it */
  let bedHit = S.tool === 'bed' && !S.bedDraw?.pts.length ? (['bedh', 'bedm', 'bedr'].includes(hit?.dataset.kind) ? beds().find(x => x.id === hit.dataset.id) : (() => { const q = toM(e); return bedAt(q.x, q.y, true); })()) : null;
  /* drawing a rectangle or circle: a drag that starts inside another area draws a new one there (a building on the lawn); a click still picks it */
  if (bedHit && bedShape() !== 'outline' && bedHit.id !== S.bedSel && !['bedh', 'bedm', 'bedr'].includes(hit?.dataset.kind)) bedHit = null;
  if (bedHit) {
    const b = bedHit;
    S.bedSel = b.id; renderInspector(); renderMap();
    const before = JSON.stringify(S.g), P0 = bedPoly(b);
    /* Alt-click a point to take it out; a double tap that doesn't move does too (see endDrag) */
    if (hit?.dataset.kind === 'bedh' && e.altKey) {
      S.bedTap = null;
      if (b.pts.length > 3) { pushHistory(before); b.pts = b.pts.filter((_, i) => i !== +hit.dataset.i); saveGarden(); refreshDerived(); }
      renderInspector(); renderMap(); return;
    }
    if (hit?.dataset.kind === 'bedr') {
      const c = bedCentre(b), q = toM(e);
      S.drag = { bed: b, rot: true, c, a0: Math.atan2(q.y - c[1], q.x - c[0]), start: q, orig: b.pts.map(q => q.slice()), moved: false, before, anchor: Number.isFinite(b.ox) ? [b.ox, b.oy] : null, plants: bedInside(b) };
      return;
    }
    let vert = hit?.dataset.kind === 'bedh' ? +hit.dataset.i : null, moved = false;
    if (hit?.dataset.kind === 'bedm') {   // drag a halfway handle to add a point there
      pushHistory(before); vert = +hit.dataset.i + 1; b.pts.splice(vert, 0, [r2(+hit.dataset.x), r2(+hit.dataset.y)]); moved = true;
    }
    S.drag = { bed: b, vert, start: toM(e), orig: b.pts.map(q => q.slice()), moved, before,
      anchor: Number.isFinite(b.ox) ? [b.ox, b.oy] : null,
      plants: vert == null ? S.g.plantings.filter(pl => onGrid(plantById(pl.plantId)) && pointInPoly(pl.x, pl.y, P0)).map(pl => ({ pl, x: pl.x, y: pl.y })) : [] };
    return;
  }
  /* your own labels: pick one up with Select or the Label tool; the Label tool puts a new one wherever else you click */
  if (hit?.dataset.kind === 'txt' && (S.tool === 'select' || S.tool === 'text') && !e.shiftKey) {
    const x = (S.g.texts || []).find(q => q.id === hit.dataset.id);
    if (x) { S.sel = null; S.multi = []; S.blockSel = null; S.lblSel = null; setTxtSel(x.id); S.drag = { txt: x, start: p, orig: { x: x.x, y: x.y }, moved: false, before: JSON.stringify(S.g) }; renderInspector(); renderMap(); return; }
  }
  if (S.tool === 'text') {
    checkpoint(); const x = { id: uid(), x: r2(p.x), y: r2(p.y), t: '' }; (S.g.texts ||= []).push(x);
    S.sel = null; S.multi = []; setTxtSel(x.id); saveGarden(); renderInspector(); renderMap(); e.preventDefault(); $('txt-t')?.focus(); return;   // ready to type straight away
  }
  if (S.txtSel) { setTxtSel(null); renderInspector(); }
  /* a plant label: drag it anywhere, click it to select it (Delete hides it), double-click it to put it back */
  if (hit?.dataset.kind === 'lbl') {
    if (S.tool === 'select' && !e.shiftKey) { startLabelDrag(hit, p); return; }
    hit = hit.parentElement?.closest('[data-kind]');
  }
  if (hit?.dataset.kind === 'over') hit = svg.querySelector(`[data-kind=planting][data-id="${hit.dataset.id}"]`);   // a tree's outline and label, drawn over the planting
  const tool = S.tool;
  if (hit?.dataset.kind === 'pkey' && S.g.planKey) { S.drag = { pkey: true, start: p, orig: { ...S.g.planKey }, moved: false, before: JSON.stringify(S.g) }; renderMap(); return; }
  if (hit?.dataset.kind === 'north') { S.drag = { north: true, moved: false, before: JSON.stringify(S.g) }; renderMap(); return; }
  if (hit?.dataset.kind === 'block' && tool === 'select') { S.sel = null; S.multi = []; S.blockSel = hit.dataset.id; renderInspector(); renderMap(); return; }
  if (hit?.dataset.kind === 'lblh') { const pl = S.g.plantings.find(x => x.id === hit.dataset.id); if (pl) S.drag = { label: true, pl, start: p, moved: false, before: JSON.stringify(S.g), orig: { x: num(hit.dataset.lx), y: num(hit.dataset.ly) } }; return; }
  /* in Oudolf mode Shift never drops a plant off the grid (it would cut a hole in an area); Shift-click on an area adds it to the selection or takes it out */
  if (e.shiftKey && hit?.dataset.kind === 'region') { for (const id of hit.dataset.ids.split(',')) toggleSelect('planting', id); return; }
  const offGrid = e.shiftKey && !(kindOf(plantById(S.activePlant)) === 'field' && oudolfAt(p.x, p.y));
  if (tool === 'plant' && S.activePlant && gridOn() && !offGrid && hit?.dataset.kind !== 'handle') {
    S.sel = null; S.multi = [];
    const d = { paint: true, erase: e.altKey, last: p, start: p, out: !!(pbeds().length && !bedAt(p.x, p.y)), before: JSON.stringify(S.g), changed: false };
    S.drag = d; paintAt(d, p); renderInspector(); return;
  }
  if (hit?.dataset.kind === 'region' && tool !== 'tree' && (tool === 'select' || !S.activePlant)) {
    const ids = hit.dataset.ids.split(',');
    if (e.shiftKey) { for (const id of ids) toggleSelect('planting', id); return; }
    if (!ids.every(id => isSelected('planting', id))) selectMany(ids.map(id => ({ kind: 'planting', id })));
    const items = selectedItems(); if (!items.length) return;
    S.drag = { move: true, lattice: true, start: p, moved: false, before: JSON.stringify(S.g), items: items.map(m => ({ m, orig: m.kind === 'area' ? m.it.pts.map(q => q.slice()) : { x: m.it.x, y: m.it.y } })) };
    return;
  }
  /* with the Plant tool, a click selects only a plant of the species being placed, so a shrub can go in under a tree */
  const selecting = tool === 'select' || (tool === 'plant' && hit && ((hit.dataset.kind === 'planting' && S.g.plantings.find(x => x.id === hit.dataset.id)?.plantId === S.activePlant) || hit.dataset.kind === 'handle' || !S.activePlant));
  if (selecting && hit) {
    const kind = hit.dataset.kind, id = hit.dataset.id;
    if (kind === 'handle') { S.drag = { handle: true, id, i: +hit.dataset.i, moved: false, before: JSON.stringify(S.g) }; return; }
    if (e.shiftKey) { toggleSelect(kind, id); return; }
    if (!isSelected(kind, id)) select(kind, id);
    const items = selectedItems(); if (!items.length) return;
    S.drag = { move: true, start: p, moved: false, before: JSON.stringify(S.g),
      items: items.map(m => ({ m, orig: m.kind === 'area' ? m.it.pts.map(q => q.slice()) : { x: m.it.x, y: m.it.y } })) };
    return;
  }
  // empty space (or any click with a drawing tool): a click acts, a drag selects or pans, a press-and-hold pans
  const d = { pending: tool, marquee: e.shiftKey || tool === 'crop', start: p, cur: p, sx: e.clientX, sy: e.clientY, moved: false, add: e.ctrlKey || e.metaKey };
  S.drag = d;
});
svg.addEventListener('pointermove', e => {
  if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (S.pinch) { if (ptrs.size >= 2) movePinch(); return; }
  const d = S.drag;
  if (!d) { trackHover(e); return; }
  if (d.rowBend) {
    const p = toM(e), r = (S.g.rows || []).find(x => x.id === d.rowBend); if (!r) return;
    if (!d.moved && Math.hypot(p.x - d.start.x, p.y - d.start.y) * pxPerM() < 3) return;
    if (!d.moved) { pushHistory(d.before); d.moved = true; }
    const mx = snap(p.x), my = snap(p.y), was = r.c; r.c = [r2(2 * mx - (r.a[0] + r.b[0]) / 2), r2(2 * my - (r.a[1] + r.b[1]) / 2)];   // the curve passes through the dot
    if (!rowCurvePoints(r).every(([x, y]) => inPlot(x, y)) && rowCurvePoints({ ...r, c: was }).every(([x, y]) => inPlot(x, y))) { r.c = was; return; }   /* a bend that would carry the row off the plot stops at the edge */
    relayRow(r); renderMapSoon(); return;
  }
  if (d.bed) {
    const p = toM(e), dx = p.x - d.start.x, dy = p.y - d.start.y;
    if (!d.moved && Math.hypot(dx, dy) * pxPerM() < 3) return;
    if (!d.moved) pushHistory(d.before); d.moved = true;
    const b = beds().find(x => x.id === d.bed.id); if (!b) return;
    if (d.rot) {
      let a = (Math.atan2(p.y - d.c[1], p.x - d.c[0]) - d.a0) * 180 / Math.PI; a = ((a + 540) % 360) - 180;
      a = e.shiftKey ? Math.round(a / 15) * 15 : Math.round(a); const q = Math.round(a / 90) * 90; if (!e.shiftKey && Math.abs(a - q) <= 3) a = q;
      turnBed(b, d.c, a, d.orig, d.anchor, d.plants); d.angle = a; setStatus(`Turned ${a > 0 ? '+' : ''}${a}°`); renderMapSoon(); return;
    }
    if (d.vert != null) { const q = bedSnap(d.orig[d.vert][0] + dx, d.orig[d.vert][1] + dy, b.id, d.vert); b.pts = d.orig.map((o, i) => i === d.vert ? q : o.slice()); }
    else {
      const mx = r2(dx), my = r2(dy); b.pts = d.orig.map(([x, y]) => [r2(x + mx), r2(y + my)]); d.off = [mx, my];
      if (d.anchor) { b.ox = r2(d.anchor[0] + mx); b.oy = r2(d.anchor[1] + my); }
      for (const m of d.plants) { m.pl.x = +(m.x + mx).toFixed(3); m.pl.y = +(m.y + my).toFixed(3); }
    }
    renderMapSoon(); return;
  }
  if (d.paint) {
    const p = toM(e), L = Math.hypot(p.x - d.last.x, p.y - d.last.y), n = Math.max(1, Math.ceil(L / (gridSpace() / 3)));
    for (let k = 1; k <= n; k++) paintAt(d, { x: d.last.x + (p.x - d.last.x) * k / n, y: d.last.y + (p.y - d.last.y) * k / n });
    d.last = p; return;
  }
  if (d.pan) {
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 3) return;
    d.moved = true;
    const k = pxPerM(); S.cx = d.cx - (e.clientX - d.sx) / k; S.cy = d.cy - (e.clientY - d.sy) / k;
    renderMapSoon(); return;
  }
  if (d.pending) {
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) { trackHover(e); return; }
    if (!d.marquee && d.pending !== 'tree' && !(d.pending === 'bed' && bedShape() !== 'outline')) { d.moved = true; beginPan(d); d.sx = d.sx; return; }
    d.moved = true; d.cur = toM(e); renderMapSoon(); return;
  }
  const p = toM(e);
  if (d.txt) {
    if (!d.moved && Math.hypot(p.x - d.start.x, p.y - d.start.y) * pxPerM() < 3) return;
    if (!d.moved) { pushHistory(d.before); d.moved = true; }
    d.txt.x = r2(d.orig.x + p.x - d.start.x); d.txt.y = r2(d.orig.y + p.y - d.start.y); renderMapSoon(); return;
  }
  if (d.pkey) {
    if (!d.moved && Math.hypot(p.x - d.start.x, p.y - d.start.y) * pxPerM() < 3) return;
    if (!d.moved) { pushHistory(d.before); d.moved = true; }
    S.g.planKey = { x: r2(d.orig.x + p.x - d.start.x), y: r2(d.orig.y + p.y - d.start.y) }; renderMapSoon(); return;
  }
  if (d.north) {
    const W = S.g.width, D = S.g.depth, M = Math.max(W, D), { nx, ny } = northAt(W, D, M * 0.07, M / 55 / S.zoom);
    let deg = Math.atan2(p.x - nx, -(p.y - ny)) * 180 / Math.PI;
    deg = ((Math.round(deg / (e.shiftKey ? 15 : 1)) * (e.shiftKey ? 15 : 1)) % 360 + 360) % 360;
    if (!d.moved) { pushHistory(d.before); d.moved = true; }
    S.g.north = deg; renderMapSoon(); renderGardenFields(); return;
  }
  if (d.lbl) {
    const dx = p.x - d.start.x, dy = p.y - d.start.y;
    if (!d.moved && Math.hypot(dx, dy) * pxPerM() < 3) return;
    if (!d.moved) { pushHistory(d.before); d.moved = true; S.lblTap = null; unjoinLabel(d.key); }   // a stacked label pulled away stands alone again
    /* over another label, dropping it there stacks the two (see joinLabels) */
    const over = [...svg.querySelectorAll('rect.lblhit')].find(el => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom && canJoin(d.key, el.dataset.lk); });   // by the box's own shape: the browser counts a wide margin round it
    d.drop = S.lblDrop = over ? over.dataset.lk : null;
    setLabelPos(d.key, d.x0 + dx, d.y0 + dy, d); renderMapSoon(); return;
  }
  if (d.label) {
    const dx = p.x - d.start.x, dy = p.y - d.start.y;
    if (!d.moved && Math.hypot(dx, dy) * pxPerM() < 3) return;
    if (!d.moved) { pushHistory(d.before); d.moved = true; unjoinLabel('p' + d.pl.id); }   // a stacked label dragged by its handle comes out of the stack
    d.pl.lx = r2(d.orig.x + dx); d.pl.ly = r2(d.orig.y + dy); renderMapSoon(); return;
  }
  if (d.handle) {
    const a = S.g.areas.find(x => x.id === d.id); if (!a) return;
    if (!d.moved) { pushHistory(d.before); d.moved = true; }
    a.pts[d.i] = [r2(p.x), r2(p.y)]; renderMapSoon(); return;
  }
  if (d.move) {
    let dx = p.x - d.start.x, dy = p.y - d.start.y;
    if (!d.moved && Math.hypot(dx, dy) * pxPerM() < 3) return;
    if (!d.moved && d.before) pushHistory(d.before);
    d.moved = true;
    const one = d.items.length === 1;
    ({ dx, dy } = plotShift(d, dx, dy));
    if (d.lattice) {   // an area moves a whole number of grid steps, so it stays on the grid
      const s = gridSpace(), ry = s * Math.sqrt(3) / 2, j = Math.round(dy / ry), i = Math.round((dx - j * s / 2) / s), qx = i * s + j * s / 2, qy = j * ry;
      for (const { m, orig } of d.items) if (m.kind === 'planting') { m.it.x = +(orig.x + qx).toFixed(3); m.it.y = +(orig.y + qy).toFixed(3); }
      renderMapSoon(); return;
    }
    for (const { m, orig } of d.items) {
      if (m.kind === 'area') m.it.pts = orig.map(([x, y]) => [r2(x + dx), r2(y + dy)]);
      else if (one && !e.shiftKey && gridFor(plantById(m.it.plantId)) && m.kind === 'planting' && (m.it.qty || 1) === 1) { const q = latticeSnap(orig.x + dx, orig.y + dy, latticeOf(plantById(m.it.plantId))); m.it.x = q.x; m.it.y = q.y; }
      else if (one) { m.it.x = snap(orig.x + dx); m.it.y = snap(orig.y + dy); if (inPlot(orig.x, orig.y)) Object.assign(m.it, toPlot(m.it)); }
      else { m.it.x = r2(orig.x + dx); m.it.y = r2(orig.y + dy); }
    }
    renderMapSoon();
  }
});
/* how far a selection may move: never further off the plot than it started */
function plotShift(d, dx, dy) {
  if (!S.g) return { dx, dy };
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const { m, orig } of d.items) for (const [x, y] of m.kind === 'area' ? orig : [[orig.x, orig.y]]) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  if (!(x1 >= x0)) return { dx, dy };
  return { dx: clamp(dx, Math.min(0, -x0), Math.max(0, S.g.width - x1)), dy: clamp(dy, Math.min(0, -y0), Math.max(0, S.g.depth - y1)) };
}
function endDrag() {
  const d = S.drag; if (!d) return;
  S.drag = null;
  if (d.paint) {
    /* a click outside the beds places one plant just there; a drag only ever paints inside them */
    if (d.out && !d.erase && !d.changed && Math.hypot(d.last.x - d.start.x, d.last.y - d.start.y) < 0.15) { toolClick('plant', d.start); return; }
    if (d.changed) saveGarden(); renderInspector(); refreshDerived(); return;
  }
  if (d.bed) {
    if (d.moved) { S.bedTap = null; saveGarden(); refreshDerived(); }
    else if (d.vert != null) {
      /* two still taps on the same point within 400 ms remove it; a drag in between never counts */
      const now = Date.now(), t = S.bedTap;
      if (t && t.id === d.bed.id && t.i === d.vert && now - t.t < 400) {
        S.bedTap = null;
        if (d.bed.pts.length > 3) { pushHistory(d.before); d.bed.pts = d.bed.pts.filter((_, i) => i !== d.vert); saveGarden(); refreshDerived(); }
      } else S.bedTap = { id: d.bed.id, i: d.vert, t: now };
    } else S.bedTap = null;
    renderInspector(); renderMap(); return;
  }
  if (d.rowBend) { if (d.moved) { S.sel = null; S.multi = S.g.plantings.filter(p => p.row === d.rowBend).map(p => ({ kind: 'planting', id: p.id })); saveGarden(); refreshDerived(); } renderInspector(); renderMap(); return; }   // the whole bent row stays selected, plants added included   // S.drag is cleared first, so the areas are worked out afresh
  if (d.pan) { svg.classList.remove('panning'); renderMap(); return; }
  if (d.north || d.pkey || d.txt) { if (d.moved) saveGarden(); renderMap(); return; }
  if (d.lbl) {
    S.lblDrop = null;
    if (d.moved && d.drop) joinLabels(d.key, d.drop);
    if (d.moved) saveGarden();
    const pl = d.plid && S.g.plantings.find(x => x.id === d.plid);
    const ar = !pl && lblArea(d.key);
    if (pl) select('planting', pl.id); else if (ar) select('area', ar.id); else select(null);
    S.lblSel = { key: d.key, plid: pl ? pl.id : null }; renderInspector(); renderMap(); return;
  }
  if (d.pending) {
    if (d.pending === 'crop') { if (d.moved && S.tool === 'crop') cropPlot(normRect(d.start, d.cur)); else renderMap(); return; }
    if (d.pending === 'tree') { placeExisting(d.start, d.moved ? Math.hypot(d.cur.x - d.start.x, d.cur.y - d.start.y) : null); return; }
    if (d.pending === 'bed' && bedShape() !== 'outline') {
      if (d.moved) { finishShape(d.start, d.cur); return; }
      const b = bedAt(d.start.x, d.start.y, true); S.bedSel = b ? b.id : null; renderInspector(); renderMap(); return;
    }
    if (d.marquee && d.moved) {
      const r = normRect(d.start, d.cur), inR = (x, y) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
      const found = [
        ...S.g.plantings.filter(pl => isVisible(plantById(pl.plantId)) && !phaseState(pl) && inR(pl.x, pl.y)).map(pl => ({ kind: 'planting', id: pl.id })),
        ...S.g.areas.filter(a => isVisible(plantById(a.plantId)) && !phaseState(a) && a.pts.every(([x, y]) => inR(x, y))).map(a => ({ kind: 'area', id: a.id })),
      ];
      if (d.add) { const cur = S.multi.length ? S.multi.slice() : S.sel ? [S.sel] : []; for (const f of found) if (!cur.some(c => c.kind === f.kind && c.id === f.id)) cur.push(f); selectMany(cur); }
      else selectMany(found);
      return;
    }
    if (d.pending === 'select') { select(null); return; }
    toolClick(d.pending, d.start, d.marquee); return;
  }
  if (d.moved && d.items) settleMoved(d.items.map(x => x.m).filter(m => m?.kind === 'planting').map(m => m.it.id));
  if (d.moved) { saveGarden(); renderInspector(); }
  refreshDerived();
}
function startLabelDrag(h, p) {
  const key = h.dataset.lk, now = Date.now(), t = [...svg.querySelectorAll('text[data-kind=lbl]')].find(x => x.dataset.lk === key) || h;
  if (S.lblTap && S.lblTap.key === key && now - S.lblTap.t < 400) { S.lblTap = null; resetLabelAt([key]); return; }   // a double-click puts it back
  S.lblTap = { key, t: now };
  const sh = key[0] === 'b' && t.parentElement?.getAttribute('transform')?.match(/translate\(([-\d.e]+) ([-\d.e]+)\)/), tx = sh ? +sh[1] : 0, ty = sh ? +sh[2] : 0;   // an area name moved aside to clear other labels
  const x0 = num(t.dataset.cx, num(t.getAttribute('x'))) + tx, y0 = num(t.getAttribute('y')) + ty;
  S.drag = { lbl: true, key, plid: t.dataset.plid || null, start: p, moved: false, before: JSON.stringify(S.g), x0, y0,
    ax: num(t.dataset.ax), ay: num(t.dataset.ay), bx: num(t.dataset.bx), by: num(t.dataset.by) };
}
/* after a move, planting on the grid behaves as if painted there: it sits on its bed's grid, takes the spot from any
   plant of its own kind already there (as painting over a neighbour does); anything moved out of the beds stays where it was put */
function settleMoved(ids) {
  if (!S.g || !ids.length) return;
  const moved = new Set(ids), mine = S.g.plantings.filter(pl => moved.has(pl.id) && (pl.qty || 1) === 1 && onGrid(plantById(pl.plantId)));
  if (!mine.length) return;
  const key = (pl, q) => kindOf(plantById(pl.plantId)) + ':' + q.x + ',' + q.y, taken = new Map(), drop = new Set(); let over = 0;
  for (const pl of mine) {
    const q = latticeSnap(pl.x, pl.y, latticeOf(plantById(pl.plantId)));
    if (pbeds().length && !(bedAt(q.x, q.y) && pointInPoly(q.x, q.y, bedPoly(bedAt(q.x, q.y))))) continue;   // moved out of the beds: it stays just where it was put
    pl.x = q.x; pl.y = q.y; taken.set(key(pl, q), pl.id);
  }
  for (const pl of S.g.plantings) {
    if (moved.has(pl.id) || (pl.qty || 1) !== 1 || !onGrid(plantById(pl.plantId))) continue;
    const q = latticeSnap(pl.x, pl.y, latticeOf(plantById(pl.plantId))), k = key(pl, q);
    if (taken.has(k)) { drop.add(pl.id); over++; }
  }
  if (!drop.size) return;
  S.g.plantings = S.g.plantings.filter(pl => !drop.has(pl.id));
  S.multi = S.multi.filter(m => !drop.has(m.id));
  S.note = `Moved over ${plural(over, 'plant')} of a neighbour, as painting would · Undo puts them back`;   // shown once the move is saved
}
function onUp(e) { ptrs.delete(e.pointerId); if (S.pinch) { if (ptrs.size < 2) S.pinch = null; return; } endDrag(); }
svg.addEventListener('pointerup', onUp);
svg.addEventListener('pointercancel', onUp);
svg.addEventListener('pointerleave', () => { S.ptr = null; if (S.hover && !S.drag) { S.hover = null; renderMapSoon(); updateLive(); } });
/* the bar above the plan keeps one height: fields that run past its edge scroll sideways with the wheel, with no scrollbar */
$('inspector').addEventListener('change', e => { if (e.target.id === 'ex-pick') { S.exPick = e.target.value; renderInspector(); } });
$('inspector').addEventListener('click', e => { if (e.target.closest('#exPfafBtn')) openPfaf(S.exName || '', 'existing'); });
$('inspector').addEventListener('input', e => {
  if (e.target.id !== 'ex-name') return;
  S.exName = e.target.value; const dl = $('ex-pfaf'); if (!dl) return;
  dl.innerHTML = pfafSearch(S.exName, 8).map(r => `<option value="${esc(r.b)}">${esc(r.c || '')}</option>`).join('');
});
$('inspector').addEventListener('wheel', e => { const el = e.currentTarget; if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; el.scrollLeft += e.deltaY; e.preventDefault(); }, { passive: false });
svg.addEventListener('wheel', e => {
  if (!S.g) return;
  e.preventDefault();
  if (e.ctrlKey) { zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY); return; }
  const k = pxPerM(), unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? svg.clientHeight : 1;
  const dx = (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * unit, dy = (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * unit;
  S.cx += dx / k; S.cy += dy / k; renderMapSoon();
}, { passive: false });

/* ---------- controls ---------- */
function setTool(t) {
  if (t !== 'scale') S.cal = null; else S.cal = { a: null, b: null };
  S.row = null; S.rowMade = 0; if (t !== 'measure') S.meas = null;
  S.blk = t === 'block' ? { pts: [], h: S.blk?.h || 1.8 } : null; if (t !== 'select') S.blockSel = null;
  S.bedDraw = t === 'bed' ? { pts: [] } : null; if (t !== 'bed') S.bedSel = null;
  if (t === 'tree') { S.sel = null; S.multi = []; }   // the bar shows what to place next
  if (t !== 'select' && t !== 'text') setTxtSel(null);
  S.tool = t; S.hover = null; renderTools(); renderInspector(); renderMap();
}
$('tools').addEventListener('click', e => { const b = e.target.closest('[data-tool]'); if (b) setTool(b.dataset.tool); });
$('lib').addEventListener('click', e => {
  const ed = e.target.closest('[data-edit]'); if (ed) { openPlantEditor(ed.dataset.edit); return; }
  const dp = e.target.closest('[data-dup]'); if (dp) { duplicateSpecies(dp.dataset.dup); return; }
  const li = e.target.closest('[data-pid]'); if (!li) return;
  S.activePlant = li.dataset.pid;
  if (S.tool !== 'row') { S.tool = 'plant'; S.sel = null; S.multi = []; } else S.rowGap = null;
  renderTools(); renderInspector(); renderMapSoon();
  for (const el of $('lib').querySelectorAll('[data-pid]')) el.setAttribute('aria-selected', el.dataset.pid === S.activePlant);
});
