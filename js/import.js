'use strict';
/* ---------- plan underlay import ---------- */
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('The PDF reader could not load. Check your connection, or export the plan as SVG or PNG.')); document.head.appendChild(s); }); }
function canvasBlob(c) {
  return new Promise(res => c.toBlob(b => {
    if (b && b.size < 19.5e6) return res(b);
    c.toBlob(j => res(j), 'image/jpeg', 0.85);
  }, 'image/png'));
}
function rasterSize(w, h) { const k = Math.min(6000 / Math.max(w, h), Math.sqrt(32e6 / (w * h))); return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)) }; }
async function pdfToImage(file) {
  const base = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  if (!window.pdfjsLib) { await loadScript(base + 'pdf.min.js'); await loadScript(base + 'pdf.worker.min.js'); }
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js';
  const doc = await window.pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
  const page = await doc.getPage(1);
  const v1 = page.getViewport({ scale: 1 });
  const { w } = rasterSize(v1.width, v1.height);
  const vp = page.getViewport({ scale: w / v1.width });
  const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  return { blob: await canvasBlob(c), type: 'image', natW: c.width, natH: c.height, note: doc.numPages > 1 ? `Used page 1 of ${doc.numPages}.` : '' };
}
async function svgPrepare(file) {
  const text = await file.text();
  const docx = new DOMParser().parseFromString(text, 'image/svg+xml');
  const root = docx.documentElement;
  if (!root || root.nodeName.toLowerCase() !== 'svg' || docx.querySelector('parsererror')) throw new Error('This SVG file could not be read.');
  const vb = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  let natW = vb.length === 4 && vb[2] > 0 ? vb[2] : parseFloat(root.getAttribute('width')) || 1000;
  let natH = vb.length === 4 && vb[3] > 0 ? vb[3] : parseFloat(root.getAttribute('height')) || 1000;
  if (!(vb.length === 4 && vb[2] > 0)) root.setAttribute('viewBox', `0 0 ${natW} ${natH}`);
  root.setAttribute('preserveAspectRatio', 'none');
  const out = new XMLSerializer().serializeToString(docx);
  const needsRaster = /<style[\s>]/i.test(out) || /href\s*=\s*["']data:/i.test(out) || /<foreignObject/i.test(out) || /class\s*=/.test(out) && /<style/i.test(out) || out.length > 1.9e6;
  if (!needsRaster) return { blob: new Blob([out], { type: 'image/svg+xml' }), type: 'svg', natW, natH, note: '' };
  // keep its look: draw it to a high-resolution image instead
  const { w, h } = rasterSize(natW, natH);
  root.setAttribute('width', w); root.setAttribute('height', h);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(docx)], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('This SVG could not be drawn. Try exporting it as PDF.')); img.src = url; });
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
    return { blob: await canvasBlob(c), type: 'image', natW, natH, note: 'Converted to a high-resolution image to keep its styling.' };
  } finally { URL.revokeObjectURL(url); }
}
async function imagePrepare(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('This image could not be read.')); img.src = url; });
    return { blob: file, type: 'image', natW: img.naturalWidth, natH: img.naturalHeight, note: '' };
  } finally { URL.revokeObjectURL(url); }
}
async function importPlan(file) {
  if (!file || !S.g) return;
  const name = file.name || 'plan';
  const isPdf = /pdf$/i.test(file.type) || /\.pdf$/i.test(name);
  const isSvg = /svg/i.test(file.type) || /\.svg$/i.test(name);
  if (!isPdf && !isSvg && !/^image\/(png|jpeg|webp)$/.test(file.type)) { setStatus('Use an SVG, PDF, PNG or JPEG plan. Export DWG/DXF drawings from your CAD app as PDF or SVG.', true); return; }
  S.busy = true; renderTools(); setStatus('Reading plan…');
  try {
    const prep = isPdf ? await pdfToImage(file) : isSvg ? await svgPrepare(file) : await imagePrepare(file);
    let assetId = null;
    if (S.assets) {
      setStatus('Uploading plan…');
      const res = await S.assets.upload(prep.blob, { type: prep.blob.type || (prep.type === 'svg' ? 'image/svg+xml' : 'image/png') });
      assetId = res.id;
    } else {
      if (S.localUl) URL.revokeObjectURL(S.localUl);
      S.localUl = URL.createObjectURL(prep.blob);
    }
    checkpoint();
    const fitW = S.g.width || 10;
    const mPerPx = fitW / prep.natW;
    S.g.underlay = { assetId, kind: prep.type, name, natW: prep.natW, natH: prep.natH, mPerPx, opacity: S.g.underlay?.opacity ?? 0.6, calibrated: false };
    S.g.width = r2(prep.natW * mPerPx); S.g.depth = r2(prep.natH * mPerPx);
    S.ulHidden = false; resetView(); saveGarden();
    S.tool = 'scale'; S.cal = { a: null, b: null }; S.sel = null;
    setStatus(S.online ? 'Plan imported. ' + prep.note : 'Plan shown but not saved in this view');
    renderAll();
  } catch (e) {
    const m = e?.code === 'too_large' ? 'That plan is too large to store (20 MB limit). Export it at a lower resolution.' : e?.code === 'quota_or_state' ? 'Plan storage is full. Remove plans from old gardens first.' : (e?.message || 'The plan could not be imported.');
    setStatus(m, true);
  } finally { S.busy = false; renderTools(); }
}
function applyScale(real) {
  const a = S.cal.a, b = S.cal.b, cur = Math.hypot(b.x - a.x, b.y - a.y);
  if (!(real > 0) || !(cur > 0)) return;
  const k = real / cur;
  checkpoint();
  const g = S.g;
  if (g.underlay) { const u = g.underlay; u.mPerPx *= k; u.calibrated = true; if (u.ox) u.ox = r2(u.ox * k); if (u.oy) u.oy = r2(u.oy * k); }
  g.width = r2(g.width * k); g.depth = r2(g.depth * k);
  for (const pl of g.plantings) { pl.x = r2(pl.x * k); pl.y = r2(pl.y * k); }
  for (const ar of g.areas) ar.pts = ar.pts.map(([x, y]) => [r2(x * k), r2(y * k)]);
  S.cal = null; S.tool = 'select'; resetView(); saveGarden();
  setStatus(`Scale set. The plan is ${g.width} × ${g.depth} m.`);
  renderAll();
}

/* crop the plot: the box becomes the whole plot. Everything is moved so its top-left corner is the new origin, the site plan
   and aerial photo with it, and anything left wholly outside is dropped. One checkpoint, so Ctrl+Z puts it all back. */
function cropRect(r) {
  const W = S.g.width, D = S.g.depth, sn = v => Math.round(v * 10) / 10;
  const x0 = clamp(sn(r.x), 0, W), y0 = clamp(sn(r.y), 0, D), x1 = clamp(sn(r.x + r.w), 0, W), y1 = clamp(sn(r.y + r.h), 0, D);
  return { x: x0, y: y0, w: r2(x1 - x0), h: r2(y1 - y0) };
}
/* move everything on the plan by -dx, -dy: plantings, areas, beds, buildings, rows, moved labels and the site plan */
function shiftPlan(g, dx, dy) { if (dx || dy) movePlan(g, ([x, y]) => [r2(x - dx), r2(y - dy)]); }
/* every point drawn on the plan through f; the site plan follows only when it can (it moves, but never turns) */
function movePlan(g, mv, withUnderlay = true) {
  for (const pl of g.plantings) [pl.x, pl.y] = mv([pl.x, pl.y]);
  for (const a of g.areas) a.pts = a.pts.map(mv);
  for (const b of [...(g.beds || []), ...(g.blocks || [])]) b.pts = b.pts.map(mv);
  for (const rw of g.rows || []) for (const k of ['a', 'b', 'c']) if (rw[k]) rw[k] = mv(rw[k]);
  if (g.labelAt) for (const v of Object.values(g.labelAt)) [v.x, v.y] = mv([v.x, v.y]);
  if (g.underlay && withUnderlay) { const u = g.underlay; [u.ox, u.oy] = mv([num(u.ox, 0), num(u.oy, 0)]); if (!u.ox) delete u.ox; if (!u.oy) delete u.oy; }
}
/* take out whatever lies wholly outside a plot W × D; with count only, just say how many would go */
function dropOutside(g, W, D, countOnly = false) {
  const hits = pts => { const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]); return Math.max(...xs) > 0 && Math.min(...xs) < W && Math.max(...ys) > 0 && Math.min(...ys) < D; };
  let gone = 0;
  const keep = (arr, ok) => { const out = arr.filter(ok); gone += arr.length - out.length; return countOnly ? arr : out; };
  g.plantings = keep(g.plantings, pl => pl.x >= 0 && pl.x <= W && pl.y >= 0 && pl.y <= D);
  g.areas = keep(g.areas, a => hits(a.pts));
  if (g.beds) g.beds = keep(g.beds, b => hits(b.pts));
  if (g.blocks) g.blocks = keep(g.blocks, b => hits(b.pts));
  if (g.rows && !countOnly) { const live = new Set(g.plantings.map(p => p.row).filter(Boolean)); g.rows = g.rows.filter(rw => live.has(rw.id)); }
  return gone;
}
function cropPlot(box, how = 'Cropped') {
  const g = S.g; if (!g) return false;
  const r = cropRect(box);
  if (r.w < 1 || r.h < 1) { setStatus('Drag a larger box: the plot needs to be at least 1 m each way.', true); renderMap(); return false; }
  if (r.x === 0 && r.y === 0 && r.w === g.width && r.h === g.depth) { setStatus('The plot is already that size.'); renderMap(); return false; }
  checkpoint();
  const dx = r.x, dy = r.y;
  shiftPlan(g, dx, dy); const gone = dropOutside(g, r.w, r.h);
  if (g.aerial && (dx || dy)) {
    const a = g.aerial, z = 20, m = MERC.mpp(a.lat, z), [ax, ay] = MERC.px(a.lat, a.lon, z), th = -num(g.north, 0) * Math.PI / 180;
    const [lat, lon] = MERC.ll(ax + (dx * Math.cos(th) - dy * Math.sin(th)) / m, ay + (dx * Math.sin(th) + dy * Math.cos(th)) / m, z);
    g.aerial = { ...a, lat: +lat.toFixed(7), lon: +lon.toFixed(7) };
  }
  g.width = r.w; g.depth = r.h;
  S.sel = null; S.multi = []; S.lblSel = null; S.tool = 'select';
  resetView(); saveGarden();
  setStatus(`${how}. The plot is now ${r.w} × ${r.h} m${gone ? `; ${gone} item${gone === 1 ? '' : 's'} outside it ${gone === 1 ? 'was' : 'were'} removed` : ''}. Ctrl+Z undoes it.`);
  renderAll(); return true;
}
/* the Existing plants tool: a plant already on site, drawn from its trunk or centre out to its spread. A new name makes an
   on-site species for this garden only (filled from PFAF where the name is known); the size dragged is that plant's own */
const UNNAMED_EX = 'Unnamed tree or shrub';
async function placeExisting(c, r) {
  const g = S.g; if (!g) return;
  if (!inPlot(c.x, c.y)) { setStatus('Put the trunk or centre inside the plot', true); renderMap(); return; }
  const q = toPlot({ x: snap(c.x), y: snap(c.y) }), spread = r != null && r * pxPerM() >= 4 ? clamp(Math.round(2 * r * 10) / 10, 0.3, 60) : null;
  let p = S.exPick ? plantById(S.exPick) : null; if (p && !p.existing) p = null;
  const gBefore = JSON.stringify(g), pl = { id: uid(), plantId: '', x: q.x, y: q.y, qty: 1, status: 'retain' }; let made = null;
  const name = (S.exName || '').trim();
  if (!p && !name) p = [...libIds()].map(plantById).find(x => x?.existing && x.common === UNNAMED_EX) || null;   // unnamed ones share one species, each at its own size
  if (!p) {
    const lc = name.toLowerCase(), list = pfafList().list, hit = !name ? null : pfafFind(name) || list.find(x => x.lc === lc) || list.find(x => x.lc.split(/\s*[,;]\s*/).includes(lc)) || null;
    const w = spread || hit?.w || 4;
    made = { id: uid(), _new: true, _touched: { spread: true }, common: hit ? '' : name || UNNAMED_EX, botanical: '', role: w >= 6 ? 'canopy' : w >= 3 ? 'understory' : 'shrub', existing: true, spread: w, height: null, potSpread: null, cost: null, light: ['sun'], moisture: ['moist'] };
    if (hit) pfafFill(made, hit);
    if (!(num(made.height) > 0)) made.height = Math.min(120, Math.round(w * 1.5 * 10) / 10);
    delete made._new; delete made._touched; delete made._pfafGot;
    const body = { ...made, updatedAt: Date.now() }; delete body.id;
    if (S.online) { try { await S.db.doc('plants/' + made.id).set(body); } catch (err) { setStatus('Couldn’t save the plant: ' + (err?.message || 'try again'), true); return; } }
    upsertPlant({ id: made.id, ...body }); p = plantById(made.id);
    g.palette = [...new Set([...(g.palette || [...libIds()]), made.id])];
  } else if (spread && Math.abs(spread - num(p.spread)) >= 0.05) {
    pl.spread = spread; if (num(p.height) > 0 && num(p.spread) > 0) pl.height = Math.round(clamp(num(p.height) * spread / num(p.spread), 0.1, 120) * 10) / 10;
  }
  pl.plantId = p.id; g.plantings.push(pl);
  pushHistory(made ? { plants: [{ id: made.id, before: null, after: { ...plantById(made.id) } }], garden: { id: g.id, before: gBefore, after: JSON.stringify(g) } } : gBefore);
  S.exPick = p.id; S.exName = ''; S.sel = { kind: 'planting', id: pl.id }; S.multi = [];
  saveGarden(); renderLibrary(); renderInspector(); refreshDerived();
  setStatus(`${p.common || 'Existing plant'} added, ${num(plantAt(pl).spread).toFixed(1)} m across${made ? ' (a new existing plant in this garden only)' : ''}${p.common === UNNAMED_EX ? '; Edit species names it' : ''}. Drag again for another; press E to choose a different one. Ctrl+Z undoes it.`);
}
/* ---------- map shapes from Land App (or anything that exports GeoJSON or KML) ----------
   Outlines become areas and points become existing trees, at their real place on the ground: through the garden's
   position on the aerial map when it has one; otherwise the plot is put on the map round them. One undo step. */
function parseGeo(text, name) {
  const feats = [], nameOf = o => { if (!o || typeof o !== 'object') return ''; for (const k of ['name', 'Name', 'NAME', 'title', 'label', 'Label', 'feature_name', 'land_use', 'landuse', 'LandCover', 'land_cover', 'type', 'description']) if (typeof o[k] === 'string' && o[k].trim()) return o[k].trim(); return ''; };
  if (/\.kml$/i.test(name) || /^\s*<(\?xml|kml)/i.test(text)) {
    const doc = new DOMParser().parseFromString(text, 'application/xml'); if (doc.querySelector('parsererror')) throw new Error('This KML file couldn’t be read.');
    const coords = el => (el?.textContent || '').trim().split(/\s+/).map(t => t.split(',').map(Number)).filter(c => c.length >= 2 && c.every(Number.isFinite)).map(c => [c[0], c[1]]);
    for (const pm of doc.getElementsByTagName('Placemark')) {
      const nm = (pm.getElementsByTagName('name')[0]?.textContent || '').trim();
      for (const pg of pm.getElementsByTagName('Polygon')) { const ob = pg.getElementsByTagName('outerBoundaryIs')[0] || pg; feats.push({ kind: 'poly', name: nm, ring: coords(ob.getElementsByTagName('coordinates')[0]) }); }
      for (const ls of pm.getElementsByTagName('LineString')) feats.push({ kind: 'line', name: nm, ring: coords(ls.getElementsByTagName('coordinates')[0]) });
      for (const pt of pm.getElementsByTagName('Point')) { const c = coords(pt.getElementsByTagName('coordinates')[0])[0]; if (c) feats.push({ kind: 'point', name: nm, at: c }); }
    }
    return feats;
  }
  let j; try { j = JSON.parse(text); } catch { throw new Error('This file isn’t GeoJSON or KML.'); }
  const geom = (gm, nm) => {
    if (!gm) return;
    if (gm.type === 'Polygon') feats.push({ kind: 'poly', name: nm, ring: gm.coordinates?.[0] || [] });
    else if (gm.type === 'MultiPolygon') for (const p of gm.coordinates || []) feats.push({ kind: 'poly', name: nm, ring: p?.[0] || [] });
    else if (gm.type === 'Point') feats.push({ kind: 'point', name: nm, at: gm.coordinates });
    else if (gm.type === 'MultiPoint') for (const c of gm.coordinates || []) feats.push({ kind: 'point', name: nm, at: c });
    else if (gm.type === 'LineString' || gm.type === 'MultiLineString') feats.push({ kind: 'line', name: nm, ring: [] });
    else if (gm.type === 'GeometryCollection') for (const x of gm.geometries || []) geom(x, nm);
  };
  const walk = o => { if (!o) return; if (o.type === 'FeatureCollection') (o.features || []).forEach(walk); else if (o.type === 'Feature') geom(o.geometry, nameOf(o.properties)); else geom(o, ''); };
  walk(j);
  const crs = j?.crs?.properties?.name || '';
  if (crs && !/4326|CRS84/i.test(crs)) throw new Error('This file is in map grid coordinates (' + crs.replace(/^.*::?/, 'EPSG ') + '). Export it again as GeoJSON in latitude and longitude (WGS84, EPSG 4326).');
  return feats;
}
const AREA_BY_NAME = [[/hedge/i, 'hedge'], [/build|house|barn|shed|garage|stable|greenhouse|polytunnel/i, 'building'], [/path|track|drive|road|paving|patio|yard|hardstanding/i, 'path'], [/pond|water|lake|stream|ditch|reservoir/i, 'water'], [/wood|copse|plantation|forest|spinney|shelterbelt/i, 'wood']];
async function importGeo(file) {
  const g = S.g; if (!g) return;
  let feats;
  try { feats = parseGeo(await file.text(), file.name || ''); } catch (err) { setStatus(err.message || 'This file couldn’t be read.', true); return; }
  const ok = c => Array.isArray(c) && Math.abs(c[0]) <= 180 && Math.abs(c[1]) <= 90;
  const lines = feats.filter(f => f.kind === 'line').length;
  feats = feats.filter(f => f.kind === 'point' ? ok(f.at) : f.kind === 'poly' && f.ring.length >= 4 && f.ring.every(ok));
  if (!feats.length) { setStatus(lines ? 'That file only has lines in it. Draw lines as areas in Land App (or here with the Area tool) and try again.' : 'No outlines or points in latitude and longitude found in that file. From Land App, export the map as GeoJSON or KML.', true); return; }
  /* latitude and longitude to plan metres, about a corner of the plot (the garden's own, or one put round the shapes) */
  const z = 20, n = num(g.north, 0) * Math.PI / 180;
  const plan = (o, [lon, lat]) => { const m = MERC.mpp(o.lat, z), [ax, ay] = MERC.px(o.lat, o.lon, z), [px, py] = MERC.px(lat, lon, z), dx = px - ax, dy = py - ay; return [(dx * Math.cos(n) - dy * Math.sin(n)) * m, (dx * Math.sin(n) + dy * Math.cos(n)) * m]; };
  const first = feats[0].at || feats[0].ring[0], hadMap = !!g.aerial, empty = !g.plantings.length && !g.areas.length && !beds().length;
  let o = hadMap ? g.aerial : { lat: first[1], lon: first[0] };
  const all = feats.flatMap(f => f.at ? [plan(o, f.at)] : f.ring.map(c => plan(o, c)));
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys);
  if (x1 - x0 > 3000 || y1 - y0 > 3000) { setStatus(`Those shapes spread over ${Math.round(Math.max(x1 - x0, y1 - y0) / 1000)} km. Export just the garden or field from Land App and try again.`, true); return; }
  const gBefore = JSON.stringify(g), margin = 1;
  let sx = 0, sy = 0;
  if (!hadMap) {   /* put the plot on the map: its corner a metre above and left of the shapes */
    sx = x0 - margin; sy = y0 - margin;
    const m = MERC.mpp(o.lat, z), [ax, ay] = MERC.px(o.lat, o.lon, z), th = -n, [lat, lon] = MERC.ll(ax + (sx * Math.cos(th) - sy * Math.sin(th)) / m, ay + (sx * Math.sin(th) + sy * Math.cos(th)) / m, z);
    g.aerial = { lat: +lat.toFixed(7), lon: +lon.toFixed(7), opacity: 0.9 };
    if (g.lat == null) { g.lat = +lat.toFixed(4); g.lon = +lon.toFixed(4); }
    const W = Math.ceil(r2(x1 - x0 + 2 * margin) * 2) / 2, D = Math.ceil(r2(y1 - y0 + 2 * margin) * 2) / 2;   // to the half metre above, after rounding off float noise
    if (empty) { g.width = clamp(W, 1, 2000); g.depth = clamp(D, 1, 2000); } else { g.width = Math.max(g.width, W); g.depth = Math.max(g.depth, D); }
  }
  const at = (c, ref = o) => { const [x, y] = plan(ref, c); return [r2(x - sx), r2(y - sy)]; };
  const nb = [], made = [], places = [];
  for (const f of feats.filter(f => f.kind === 'poly')) {
    let pts = f.ring.map(c => at(c)); const a = pts[0], b = pts[pts.length - 1]; if (a[0] === b[0] && a[1] === b[1]) pts.pop();
    pts = pts.filter((p, i) => !i || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]);
    if (pts.length > 400) { const k = Math.ceil(pts.length / 400); pts = pts.filter((_, i) => i % k === 0); }
    if (pts.length < 3) continue;
    const bed = { id: uid(), pts, straight: true }, kind = (AREA_BY_NAME.find(([re]) => re.test(f.name)) || [])[1];
    if (f.name) bed.name = f.name.slice(0, 60);
    if (kind === 'wood') bed.wood = { h: 12, dens: 'light', leaf: 'deciduous' }; else if (kind) bed.kind = kind;
    nb.push(bed);
  }
  /* trees: one existing species for each name, filled from Plants For A Future when the name is one it knows */
  const byName = new Map();
  for (const f of feats.filter(f => f.kind === 'point')) {
    const nm = (f.name || '').trim() || 'Tree', key = nm.toLowerCase();
    let p = byName.get(key) || S.plants.find(x => x.existing && (g.palette || []).includes(x.id) && [x.common, x.botanical].some(v => (v || '').toLowerCase() === key));
    if (!p) {
      const list = pfafList().list, hit = pfafFind(nm) || list.find(x => x.lc === key) || list.find(x => x.lc.split(/\s*[,;]\s*/).includes(key)) || null, w = hit?.w || 4;
      const sp = { _new: true, common: hit ? '' : nm, botanical: '', role: w >= 6 ? 'canopy' : w >= 3 ? 'understory' : 'shrub', existing: true, spread: w, height: null, potSpread: null, cost: null, light: ['sun'], moisture: ['moist'] };
      if (hit) pfafFill(sp, hit);
      if (!(num(sp.height) > 0)) sp.height = Math.min(120, Math.round(w * 1.5 * 10) / 10);
      delete sp._new; delete sp._touched; delete sp._pfafGot;
      const id = uid(), body = { ...sp, updatedAt: Date.now() };
      if (S.online) { try { await S.db.doc('plants/' + id).set(body); } catch (err) { setStatus('Couldn’t save the trees: ' + (err?.message || 'try again'), true); g.aerial = JSON.parse(gBefore).aerial; Object.assign(g, { width: JSON.parse(gBefore).width, depth: JSON.parse(gBefore).depth }); return; } }
      upsertPlant({ id, ...body }); p = plantById(id); made.push(id);
    }
    byName.set(key, p);
    const [x, y] = at(f.at); places.push({ id: uid(), plantId: p.id, x, y, qty: 1, status: 'retain' });
  }
  if (made.length) g.palette = [...new Set([...(g.palette || [...libIds()]), ...made])];
  if (nb.length) g.beds = [...beds(), ...nb];
  g.plantings.push(...places);
  pushHistory({ plants: made.map(id => ({ id, before: null, after: { ...plantById(id) } })), garden: { id: g.id, before: gBefore, after: JSON.stringify(g) } });
  const out = [...nb.flatMap(b => b.pts), ...places.map(p => [p.x, p.y])].filter(([x, y]) => x < 0 || y < 0 || x > g.width || y > g.depth).length;
  S.sel = null; S.multi = []; S.bedSel = null; S.aerHidden = false;
  saveGarden(); resetView(); renderAll();
  const what = [nb.length ? plural(nb.length, 'area') : '', places.length ? plural(places.length, 'existing tree') : ''].filter(Boolean).join(' and ');
  setStatus(S.note = `Imported ${what} from ${file.name || 'the file'}${!hadMap ? `. The plot is ${g.width} × ${g.depth} m and now sits on the aerial map` : ''}${out ? '. Some of it reaches past the plot edge: Site plan → Move on the map… takes it in' : ''}${lines ? `. ${plural(lines, 'line')} left out` : ''}. Ctrl+Z undoes it.`);
}

/* the box round everything drawn on the plan, with a margin */
function trimPlot(margin = 0.5) {
  const g = S.g; if (!g) return false;
  const xs = [], ys = [], add = (x, y, rr = 0) => { xs.push(x - rr, x + rr); ys.push(y - rr, y + rr); };
  for (const pl of g.plantings) add(pl.x, pl.y, radiusOf(pl));
  for (const a of [...g.areas, ...(g.beds || []), ...(g.blocks || [])]) for (const [x, y] of a.pts) add(x, y);
  if (!xs.length) { setStatus('There is nothing on the plan to trim to yet.', true); return false; }
  const x0 = Math.floor((Math.min(...xs) - margin) * 10) / 10, y0 = Math.floor((Math.min(...ys) - margin) * 10) / 10;
  const x1 = Math.ceil((Math.max(...xs) + margin) * 10) / 10, y1 = Math.ceil((Math.max(...ys) + margin) * 10) / 10;
  return cropPlot({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, 'Trimmed to the design');
}

/* ---------- map interaction ---------- */
function toXY(x, y) { const pt = svg.createSVGPoint(); pt.x = x; pt.y = y; const m = svg.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
function toM(e) { return toXY(e.clientX, e.clientY); }
const ZMIN = 0.6, ZMAX = 16;
function resetView() { S.zoom = 1; S.cx = null; S.cy = null; }
function zoomAt(factor, x, y) {
  if (!S.g) return;
  const z = clamp(S.zoom * factor, ZMIN, ZMAX); if (z === S.zoom) return;
  const before = toXY(x, y); S.zoom = z; renderMap();
  const after = toXY(x, y); S.cx += before.x - after.x; S.cy += before.y - after.y; renderMap();
}
function zoomBy(f) { const r = svg.getBoundingClientRect(); zoomAt(f, r.left + r.width / 2, r.top + r.height / 2); }
function pxPerM() { return svg.getScreenCTM()?.a || 1; }
const ptrs = new Map();
function cancelDrag() {
  const d = S.drag; if (!d) return;
  if ((d.paint ? d.changed : d.moved) && d.before) { S.g = JSON.parse(d.before); S.history.pop(); updateUndo(); }   // a plant painted by the first finger of a pinch goes too
  S.drag = null; svg.classList.remove('panning'); renderInspector(); refreshDerived();
}
function startPinch() {
  cancelDrag();
  const [a, b] = [...ptrs.values()];
  S.pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: S.zoom, anchor: toXY((a.x + b.x) / 2, (a.y + b.y) / 2) };
}
function movePinch() {
  const [a, b] = [...ptrs.values()];
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  S.zoom = clamp(S.pinch.z0 * Math.hypot(a.x - b.x, a.y - b.y) / S.pinch.d0, ZMIN, ZMAX);
  renderMap(); const now = toXY(mx, my);
  S.cx += S.pinch.anchor.x - now.x; S.cy += S.pinch.anchor.y - now.y; renderMap();
}
function beginPan(d, e) { d.pan = true; d.sx = e ? e.clientX : d.sx; d.sy = e ? e.clientY : d.sy; d.cx = S.cx; d.cy = S.cy; svg.classList.add('panning'); }
const snapStep = () => clamp(num(S.prefs.snap, 0.1), 0.05, 1);
/* rows: evenly spaced single plants between two points */

