'use strict';
/* ---------- Oudolf mode: the planting drawn as areas that share their borders ---------- */
/* each bed has its own drawing: tight circles or Oudolf. Beds from before this was a per-bed choice follow the old app-wide setting;
   with no beds drawn at all, the garden has one setting for the whole plan */
const odBed = b => !!b && plantable(b) && (b.oudolf ?? !!S.prefs.oudolf);
const oudolfAt = (x, y) => pbeds().length ? odBed(bedAt(x, y)) : !!(S.g?.oudolf ?? S.prefs.oudolf);
const anyOudolf = () => !!S.g && (pbeds().length ? pbeds().some(odBed) : !!(S.g.oudolf ?? S.prefs.oudolf));
/* the toolbar button and the O key work on the bed selected in the Area tool, or on every bed */
function odScope() { if (!S.g) return null; const sb = S.tool === 'bed' ? pbeds().find(b => b.id === S.bedSel) : null; return sb ? [sb] : pbeds().length ? pbeds() : null; }
function oudolfOn() { if (!S.g) return false; const sc = odScope(); return sc ? sc.every(odBed) : !!(S.g.oudolf ?? S.prefs.oudolf); }
function densityOf(p) { return num(p?.density) > 0 ? clamp(num(p.density), 0.1, 200) : defaultDensity(p); }
const cellArea = s => s * s * Math.sqrt(3) / 2;
function latticeIdx(x, y, s, f) { const q = latticeSnap(x, y, s, f), ox = f.ox - (f.id ? s / 4 : 0); return [q.i, q.j, ox + q.i * s + ((q.j & 1) ? s / 2 : 0), f.oy + q.j * s * Math.sqrt(3) / 2]; }   // exact centres, so neighbouring cells share their corners
let REG = { key: '', val: null };
/* Each painted grid point owns one hexagonal cell. Cells of one species that touch make an area; the edges between
   different areas (or open ground) are the borders. Every border vertex is shared, so smoothing the vertices (keeping the
   points where three areas meet fixed) bends neighbouring areas together and they never gap or overlap. */
function oudolfRegions() {
  const g = S.g, s = gridSpace();
  const field = g.plantings.filter(pl => kindOf(plantById(pl.plantId)) === 'field' && oudolfAt(pl.x, pl.y));   // only the planting in beds drawn the Oudolf way
  const key = s + '|' + !!(g.oudolf ?? S.prefs.oudolf) + '|' + !!S.prefs.oudolf + '|' + JSON.stringify(beds()) + '|' + field.map(pl => pl.id + ':' + pl.plantId + ':' + pl.x + ':' + pl.y + ':' + (pl.qty || 1)).join(';');
  const counted = v => { for (const r of v.regions) r.qty = Math.max(1, Math.round(r.area * densityOf(plantById(r.pid)))); return v; };   // counts follow the current plants per m²
  if (REG.key === key && REG.g === g.id) return counted(REG.val);
  if (S.drag?.bed && REG.val && REG.g === g.id) return counted(REG.val);   // while a bed is dragged, keep the areas as they were (moved along with it), and redo them on release
  const R = s / Math.sqrt(3), cells = new Map(), ck = (f, i, j) => f.id + ':' + i + ',' + j;
  for (const pl of field) {
    const pts = (pl.qty || 1) > 1 ? HEX.slice(0, pl.qty).map(([hx, hy]) => [pl.x + hx * s, pl.y + hy * s]) : [[pl.x, pl.y]];
    for (const [x0, y0] of pts) { const f = frameAt(x0, y0), [i, j, x, y] = latticeIdx(x0, y0, s, f); cells.set(ck(f, i, j), { i, j, x, y, f, pid: pl.plantId, id: pl.id }); }
  }
  /* a plant with none of its own kind next to it stays a circle, drawn over the planting; the area round it carries on underneath */
  const nb0 = (c, k) => { const a = (60 + 60 * k) * Math.PI / 180, [i, j] = latticeIdx(c.x + s * Math.cos(a), c.y + s * Math.sin(a), s, c.f); return cells.get(ck(c.f, i, j)); };
  const singles = [], swap = [];
  for (const [kk, c] of cells) {
    const around = [0, 1, 2, 3, 4, 5].map(k => nb0(c, k)).filter(Boolean);
    if (around.some(b => b.pid === c.pid)) continue;
    singles.push({ id: c.id, pid: c.pid, x: c.x, y: c.y });
    const tally = new Map(); for (const b of around) tally.set(b.pid, (tally.get(b.pid) || 0) + 1);
    swap.push([kk, [...tally].sort((a, b) => b[1] - a[1])[0]?.[0]]);
  }
  for (const [kk, pid] of swap) { const c = cells.get(kk); if (pid) Object.assign(c, { pid, id: null, virt: true }); else cells.delete(kk); }
  /* in a bed, a plant at the edge also owns the cells just outside it, so its area reaches the bed's edge (and is cut off there) */
  for (const c of [...cells.values()]) {
    if (!c.f.id) continue;
    for (let k = 0; k < 6; k++) {
      const a = (60 + 60 * k) * Math.PI / 180, nx = c.x + s * Math.cos(a), ny = c.y + s * Math.sin(a);
      if (pointInPoly(nx, ny, c.f.poly)) continue;
      const [i, j, x, y] = latticeIdx(nx, ny, s, c.f), kk = ck(c.f, i, j);
      if (!cells.has(kk)) cells.set(kk, { i, j, x, y, f: c.f, pid: c.pid, id: null, virt: true });
    }
  }
  const list = [...cells.values()];
  list.forEach((c, n) => { c.n = n; });
  /* areas: cells of one species that touch */
  const up = list.map((_, n) => n), find = n => { while (up[n] !== n) n = up[n] = up[up[n]]; return n; };
  const nbOf = (c, k) => { const a = (60 + 60 * k) * Math.PI / 180, [i, j] = latticeIdx(c.x + s * Math.cos(a), c.y + s * Math.sin(a), s, c.f); return cells.get(ck(c.f, i, j)); };
  for (const c of list) for (let k = 0; k < 6; k++) { const b = nbOf(c, k); if (b && b.pid === c.pid) up[find(b.n)] = find(c.n); }
  /* border edges, each halved so the smoothing has points to bend */
  /* points are named by whole-number grid positions (half a spacing across, a quarter of a cell's height down), never by rounded coordinates, so neighbouring cells always agree on their shared corners */
  const pos = new Map(), nbrs = new Map();
  const vert = (k, x, y) => { if (!pos.has(k)) { pos.set(k, [x, y]); nbrs.set(k, new Set()); } return k; };
  const CX = [1, 0, -1, -1, 0, 1], CY = [1, 2, 1, -1, -2, -1];
  const link = (a, b) => { nbrs.get(a).add(b); nbrs.get(b).add(a); };
  const corners = new Set(), corner = (c, k) => { const a = (30 + 60 * k) * Math.PI / 180, v = vert(c.f.id + ':' + (2 * c.i + (c.j & 1) + CX[k]) + ',' + (3 * c.j + CY[k]), c.x + R * Math.cos(a), c.y + R * Math.sin(a)); corners.add(v); return v; };
  const next = new Map(), seen = new Set();
  for (const c of list) for (let k = 0; k < 6; k++) {
    const b = nbOf(c, k); if (b && b.pid === c.pid) continue;
    const a0 = corner(c, k), a1 = corner(c, (k + 1) % 6), ek = a0 < a1 ? a0 + '|' + a1 : a1 + '|' + a0;
    const m = vert('m' + ek, (pos.get(a0)[0] + pos.get(a1)[0]) / 2, (pos.get(a0)[1] + pos.get(a1)[1]) / 2);
    if (!seen.has(ek)) { seen.add(ek); link(a0, m); link(m, a1); }
    const r = find(c.n); if (!next.has(r)) next.set(r, new Map());
    next.get(r).set(a0, m); next.get(r).set(m, a1);
  }
  /* cut the hexagon corners off, except where three areas meet, so the border runs edge-middle to edge-middle */
  for (const k of corners) {
    const nb = nbrs.get(k); if (!nb || nb.size !== 2) continue;
    const [a, b] = [...nb]; nbrs.get(a).delete(k); nbrs.get(b).delete(k); link(a, b); nbrs.delete(k); pos.delete(k);
    for (const nx of next.values()) for (const [x, y] of nx) if (y === k) nx.set(x, nx.get(k));
    for (const nx of next.values()) nx.delete(k);
  }
  /* smooth without shrinking (Taubin): pull each border point towards its neighbours, then push back a little */
  const P = new Map([...pos].map(([k, v]) => [k, v.slice()]));
  for (let it = 0; it < 30; it++) for (const f of [0.5, -0.53]) {
    const upd = [];
    for (const [k, nb] of nbrs) { if (nb.size !== 2) continue; const [a, b] = [...nb], pa = P.get(a), pb = P.get(b), q = P.get(k); upd.push([k, q[0] + f * ((pa[0] + pb[0]) / 2 - q[0]), q[1] + f * ((pa[1] + pb[1]) / 2 - q[1])]); }
    for (const [k, x, y] of upd) P.set(k, [x, y]);
  }
  /* a free-standing area (one with no point shared by three areas) is scaled back to its true size */
  const done = new Set(), ringArea = (ks, Q) => { let a = 0; ks.forEach((k, i) => { const [x1, y1] = Q.get(k), [x2, y2] = Q.get(ks[(i + 1) % ks.length]); a += x1 * y2 - x2 * y1; }); return Math.abs(a / 2); };
  for (const st of nbrs.keys()) {
    if (done.has(st)) continue;
    const ring = [], todo = [st]; let free = true; done.add(st);
    while (todo.length) { const k = todo.pop(); ring.push(k); if (nbrs.get(k).size !== 2) free = false; for (const n of nbrs.get(k)) if (!done.has(n)) { done.add(n); todo.push(n); } }
    if (!free || ring.length < 3) continue;
    const ord = []; for (let prev = null, k = ring[0], n = 0; n < ring.length; n++) { ord.push(k); const nx = [...nbrs.get(k)].find(v => v !== prev); prev = k; k = nx; if (k === ring[0]) break; }
    const a0 = ringArea(ord, pos), a1 = ringArea(ord, P); if (!(a1 > 0)) continue;
    const k = Math.sqrt(a0 / a1), cx = ord.reduce((t, v) => t + P.get(v)[0], 0) / ord.length, cy = ord.reduce((t, v) => t + P.get(v)[1], 0) / ord.length;
    for (const v of ord) { const [x, y] = P.get(v); P.set(v, [cx + (x - cx) * k, cy + (y - cy) * k]); }
  }
  const f3 = v => +v.toFixed(3);
  const regions = [];
  for (const [r, nx] of next) {
    const all = list.filter(c => find(c.n) === r), mine = all.filter(c => !c.virt), used = new Set(), loops = [];
    if (!mine.length) continue;
    for (const st of nx.keys()) {
      if (used.has(st)) continue;
      const loop = []; let k = st, guard = 0;
      while (k != null && !used.has(k) && guard++ < 1e6) { used.add(k); loop.push(P.get(k)); k = nx.get(k); }
      if (loop.length > 2) loops.push(loop);
    }
    const p = plantById(mine[0].pid), area = mine.length * cellArea(s);
    const mx = mine.reduce((t, c) => t + c.x, 0) / mine.length, my = mine.reduce((t, c) => t + c.y, 0) / mine.length;
    const clear = mine.filter(c => !singles.some(q => Math.abs(q.y - c.y) < s * 1.6 && Math.abs(q.x - c.x) < s * 3)), pool = clear.length ? clear : mine;   // keep the label clear of single plants
    let lab = pool[0]; for (const c of pool) if (Math.hypot(c.x - mx, c.y - my) < Math.hypot(lab.x - mx, lab.y - my)) lab = c;
    regions.push({ pid: mine[0].pid, bed: mine[0].f.id, ids: [...new Set(mine.map(c => c.id))], cells: mine.length, area, qty: Math.max(1, Math.round(area * densityOf(p))),
      d: loops.map(l => 'M' + l.map(([x, y]) => f3(x) + ' ' + f3(y)).join('L') + 'Z').join(''), lx: lab.x, ly: lab.y });
  }
  REG = { key, g: g.id, val: { regions, singles, inc: new Set(field.map(pl => pl.id)) } };
  return counted(REG.val);
}


/* ---------- aerial photo under the plan (Esri World Imagery) ----------
   The garden keeps only where its plan sits on the earth (the top-left corner's latitude and longitude). The photo is
   fetched fresh from Esri with your own key whenever it's shown or exported, and never saved; it always carries Esri's credit. */
const ESRI_ATTR = 'Powered by Esri · Source: Esri, Vantor, Earthstar Geographics, and the GIS User Community';
const esriTile = (z, x, y) => `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}?token=${encodeURIComponent(S.prefs.esriKey || '')}`;
const MERC = {
  px: (lat, lon, z) => { const n = 256 * 2 ** z, sn = Math.sin(clamp(lat, -85, 85) * Math.PI / 180); return [(lon + 180) / 360 * n, (0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * Math.PI)) * n]; },
  ll: (x, y, z) => { const n = 256 * 2 ** z; return [Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI, x / n * 360 - 180]; },
  mpp: (lat, z) => 156543.03392 * Math.cos(lat * Math.PI / 180) / 2 ** z,
};
const aerialOn = () => !!(S.g?.aerial && S.prefs.esriKey && !S.aerHidden);
/* Esri's finest photos don't reach every zoom level everywhere: past them it sends a flat grey "Map data not yet
   available" tile. So look at one tile where the garden is, from the most detailed level down, and use the first real one. */
const AERZ = new Map();
async function tileIsBlank(url) {
  const r = await fetch(url); if (!r.ok) return true;
  const bmp = await createImageBitmap(await r.blob()), c = document.createElement('canvas'); c.width = c.height = 64;
  const cx = c.getContext('2d'); cx.drawImage(bmp, 0, 0, 64, 64); const d = cx.getImageData(0, 0, 64, 64).data; let grey = 0;
  for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - d[i + 1]) < 10 && Math.abs(d[i + 1] - d[i + 2]) < 10 && d[i] > 180 && d[i] < 225) grey++;
  return grey / (d.length / 4) > 0.85;
}
function aerialReady(a) {
  const k = a.lat.toFixed(5) + ',' + a.lon.toFixed(5) + ',' + (S.prefs.esriKey || '').slice(-6);
  if (!AERZ.has(k)) {
    const e = { z: 18 }; AERZ.set(k, e);
    e.p = (async () => {
      for (let z = 20; z >= 14; z--) {
        const [x, y] = MERC.px(a.lat, a.lon, z);
        try { if (!(await tileIsBlank(esriTile(z, Math.floor(x / 256), Math.floor(y / 256))))) { e.z = z; break; } } catch { e.z = 18; break; }   // can't look: a level that's almost always there
      }
      renderMapSoon(); BK.plans = null; return e.z;
    })();
  }
  return AERZ.get(k);
}
/* the tiles covering the plan (and its margin) at a zoom level, placed in plan metres before the plan's north turn */
function aerialTiles(a, box, z) {
  const th = -num(S.g.north, 0) * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th);
  const pts = [[box.x0, box.y0], [box.x1, box.y0], [box.x0, box.y1], [box.x1, box.y1]].map(([x, y]) => [x * cs - y * sn, x * sn + y * cs]);
  for (let zz = z; zz >= 1; zz--) {
    const m = MERC.mpp(a.lat, zz), [ax, ay] = MERC.px(a.lat, a.lon, zz);
    const xs = pts.map(p => ax + p[0] / m), ys = pts.map(p => ay + p[1] / m);
    const tx0 = Math.floor(Math.min(...xs) / 256), tx1 = Math.floor(Math.max(...xs) / 256), ty0 = Math.floor(Math.min(...ys) / 256), ty1 = Math.floor(Math.max(...ys) / 256);
    if ((tx1 - tx0 + 1) * (ty1 - ty0 + 1) > 120) continue;
    const out = [];
    for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) out.push({ href: esriTile(zz, tx, ty), x: +((tx * 256 - ax) * m).toFixed(3), y: +((ty * 256 - ay) * m).toFixed(3), s: +(256 * m).toFixed(4) });
    return out;
  }
  return [];
}
function aerialLayer(W, D, pad, px, pr) {
  const a = S.g.aerial, lat = a.lat, want = pr ? Math.max(W, D) / 2400 : px;   // about one tile pixel per screen pixel; finer for print
  const z = clamp(Math.round(Math.log2(156543.03392 * Math.cos(lat * Math.PI / 180) / Math.max(want, 1e-4))), 1, aerialReady(a).z);
  const tiles = aerialTiles(a, { x0: 0, y0: 0, x1: W, y1: D }, z);
  /* trimmed to the plot, so the rulers and labels round it stay on plain paper */
  return `<clipPath id="aerclip"><rect x="0" y="0" width="${W}" height="${D}"/></clipPath><g clip-path="url(#aerclip)" pointer-events="none"><g class="aer" transform="rotate(${num(S.g.north, 0)})" opacity="${clamp(num(a.opacity, 0.9), 0.1, 1)}">${tiles.map(t => `<image class="aert" href="${esc(t.href)}" x="${t.x}" y="${t.y}" width="${+(t.s * 129 / 128).toFixed(4)}" height="${+(t.s * 129 / 128).toFixed(4)}" preserveAspectRatio="none"/>`).join('')}</g></g>`;
}


/* a garden placed on the map whose photo can't be shown: the key isn't on this computer (a restored backup, another
   browser) or the tiles didn't load. The plan still draws the plot; this says why the photo is missing and how to fix it. */
function renderAerBanner() {
  const el = $('aerBan'); if (!el) return;
  const why = !S.g?.aerial || S.aerHidden ? '' : !S.prefs.esriKey ? 'key' : S.aerFail ? 'fail' : '';
  el.hidden = !why; if (el.dataset.why === why) return; el.dataset.why = why;
  el.innerHTML = why === 'key' ? `<span><b>Aerial photo needs your Esri key.</b> This garden is placed on the map, but the key stays on the computer it was added on, so a backup or another browser doesn’t bring it. Paste it here, or add it in Preferences → Aerial photos.</span>
      <form class="row" data-aer-key style="flex-wrap:nowrap;gap:6px"><input type="password" id="aerKeyIn" placeholder="Paste your Esri API key" autocomplete="off" spellcheck="false" aria-label="Esri API key" style="flex:1;min-width:0"><button class="btn sm primary" type="submit">Show the photo</button><button class="btn sm quiet" type="button" data-aer-hide>Hide for now</button></form>`
    : why === 'fail' ? `<span><b>The aerial photo couldn’t load.</b> Check the internet connection, or that your Esri key in Preferences → Aerial photos is still valid.</span>
      <div class="row" style="gap:6px"><button class="btn sm" type="button" data-aer-retry>Try again</button><button class="btn sm quiet" type="button" data-aer-hide>Hide for now</button></div>` : '';
}
$('aerBan').addEventListener('submit', e => { e.preventDefault(); const k = $('aerKeyIn')?.value.trim(); if (!k) return; S.aerFail = false; setPref('esriKey', k); renderTools(); });
$('aerBan').addEventListener('click', e => {
  if (e.target.closest('[data-aer-hide]')) { S.aerHidden = true; renderTools(); renderMap(); }
  else if (e.target.closest('[data-aer-retry]')) { S.aerFail = false; AERZ.clear(); renderTools(); renderMap(); }
});
$('map').addEventListener('error', e => { if (e.target.classList?.contains('aert') && !S.aerFail && !S.print) { S.aerFail = true; renderAerBanner(); } }, true);

/* the map window: find the garden, then draw the plot on the photo as a box, and move, resize or turn it there.
   The box is held on the ground (its centre, size in metres and turn), so it pans and zooms with the map. */
const MP = { map: null, box: null, mode: 'pan', drag: null };
if (window.__mock) window.__mp = { MERC, MP, curve: pts => sampled({ pts, smooth: true, k: BED_K }), sched: () => scheduleRows().map(r => ({ id: r.id, qty: r.qty })) };   // for the tests
const deg = Math.PI / 180, turn = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const normRot = r => { r = ((r + 180) % 360 + 360) % 360 - 180; return Math.round((r === -180 ? 180 : r) * 10) / 10; };
/* the box's corners on the ground, top-left (the plan's origin) first, then clockwise as on the plan */
function boxLatLngs(b) {
  const z = 20, m = MERC.mpp(b.c[0], z), [cx, cy] = MERC.px(b.c[0], b.c[1], z), a = b.rot * deg;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const [x, y] = turn(u * b.W / 2, v * b.D / 2, a); return MERC.ll(cx + x / m, cy + y / m, z); });
}
/* a box from the garden's place on the map: its top-left corner, its size and its north angle */
function boxOfGarden(g) {
  const a = g.aerial, z = 20, m = MERC.mpp(a.lat, z), [ax, ay] = MERC.px(a.lat, a.lon, z), rot = normRot(-num(g.north, 0)), [x, y] = turn(g.width / 2, g.depth / 2, rot * deg);
  return { c: MERC.ll(ax + x / m, ay + y / m, z), W: g.width, D: g.depth, rot };
}
async function loadLeaflet() {
  if (window.L?.map) return;
  if (!document.querySelector('link[data-leaflet]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; l.dataset.leaflet = '1'; document.head.appendChild(l); }
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js');
}
function closeMapPicker() { $('mapModal').hidden = true; MP.drag = null; if (MP.map) { MP.map.remove(); MP.map = null; } }
const mpHint = () => MP.mode === 'draw' ? 'Drag across the garden, corner to corner, to draw the plot. Scroll or use + and − to zoom; Pan map moves around.'
  : MP.box ? `Drag the box to move it, its edges and corners to make it bigger or smaller, and the round handle to turn it in line with the fence or house${S.g?.aerial ? '. Whatever is already drawn stays where it is on the ground' : ''}.`
  : 'Drag the map and zoom to the garden, then press Draw plot and drag across it, corner to corner.';
function setMpMode(mode) {
  MP.mode = mode; const v = $('mp-view'); if (!v) return;
  v.classList.toggle('drawing', mode === 'draw');
  for (const b of document.querySelectorAll('[data-mpmode]')) b.setAttribute('aria-pressed', String(b.dataset.mpmode === mode));
  if (MP.map) { if (mode === 'draw') MP.map.dragging.disable(); else if (!MP.drag) MP.map.dragging.enable(); }
  $('mp-note').textContent = mpHint();
}
async function openMapPicker(fresh = false) {
  if (!S.g) return;
  MP.fresh = !!fresh && !S.g.aerial; MP.drag = null;
  const body = $('mapBody'); $('mapModal').hidden = false; const skip = MP.fresh ? 'Skip: draw on a blank plan' : 'Close';
  if (!S.prefs.esriKey) {
    body.innerHTML = `<div class="card-h"><h2 id="mapH">${MP.fresh ? 'Where is the garden?' : 'Aerial photo'}</h2><button class="btn sm" type="button" data-mp="close">${skip}</button></div>
      <p class="note" style="margin:0">Aerial photos come from Esri World Imagery and need your own free key, once. Sign up for an ArcGIS Location Platform account at <b>location.arcgis.com</b>, create an API key with the <b>Basemaps</b> privilege, and paste it here. It stays on this computer.</p>
      <form class="row" data-mp-key style="flex-wrap:nowrap"><input type="password" id="mp-key" placeholder="Paste your Esri API key" autocomplete="off" spellcheck="false" style="flex:1"><button class="btn sm primary" type="submit">Save and continue</button></form>`;
    setTimeout(() => $('mp-key')?.focus(), 0); return;
  }
  MP.box = S.g.aerial ? boxOfGarden(S.g) : null;
  body.innerHTML = `<div class="card-h"><h2 id="mapH">${MP.fresh ? 'Where is the garden?' : 'Find the garden'}</h2><button class="btn sm" type="button" data-mp="close">${skip}</button></div>
    <form class="row" data-mp-search style="flex-wrap:nowrap"><input type="text" id="mp-q" placeholder="Address, postcode, or latitude, longitude" style="flex:1" autocomplete="off"><button class="btn sm" type="submit">Search</button></form>
    <div class="mapres" id="mp-res"></div>
    <div class="mapview" id="mp-view"><div class="lf" id="mp-map"></div><svg class="mpbox" id="mp-box" aria-hidden="true"></svg>
      <div class="mp-tools" role="group" aria-label="Map mode"><button type="button" data-mpmode="draw" aria-pressed="false" title="Drag across the map to draw the plot">Draw plot</button><button type="button" data-mpmode="pan" aria-pressed="false" title="Drag to move around the map">Pan map</button></div></div>
    <div class="row" style="justify-content:space-between">
      <span class="row" style="gap:8px 16px"><span class="row" style="gap:8px;flex-wrap:nowrap"><span class="pv">Plot</span><input id="mp-w" class="n" type="number" min="1" max="500" step="0.1" aria-label="Width in metres" style="width:5em"> × <input id="mp-d" class="n" type="number" min="1" max="500" step="0.1" aria-label="Depth in metres" style="width:5em"><span class="pv">m</span></span><span class="row" style="gap:8px;flex-wrap:nowrap"><span class="pv">Turned</span><input id="mp-rot" class="n" type="number" min="-180" max="180" step="1" aria-label="Turned, in degrees clockwise" style="width:4.5em"><span class="pv">°</span></span></span>
      <span class="row" style="gap:6px"><button class="btn sm" type="button" data-mp="close">${MP.fresh ? 'Skip' : 'Cancel'}</button><button class="btn sm primary" type="button" data-mp="use">Use this position</button></span>
    </div>
    <p class="note" id="mp-note" style="margin:0"></p>`;
  setMpMode('pan'); syncMpFields(); setTimeout(() => $('mp-q')?.focus(), 0);
  try { await loadLeaflet(); } catch { $('mp-note').textContent = 'The map couldn’t be loaded. Check your connection and try again.'; return; }
  if ($('mapModal').hidden) return;
  const start = S.g.lat != null ? [S.g.lat, S.g.lon] : null;
  const map = MP.map = window.L.map('mp-map', { zoomSnap: 0.25, zoomDelta: 0.5, maxZoom: 19, inertia: false, attributionControl: true }).setView(start || [53.5, -2], start ? 19 : 6);
  let bad = 0;
  window.L.tileLayer(esriTile('{z}', '{x}', '{y}').replace('%7Bz%7D', '{z}'), { maxNativeZoom: 19, maxZoom: 19, attribution: ESRI_ATTR })
    .on('tileerror', () => { if (++bad === 3) $('mp-note').innerHTML = 'Esri didn’t send the photo. Check your API key in Preferences → Aerial photos (it needs the Basemaps privilege).'; }).addTo(map);
  setMpMode(MP.mode);
  const fit = () => { map.invalidateSize(); if (MP.box) map.fitBounds(window.L.latLngBounds(boxLatLngs(MP.box)), { padding: [50, 50], maxZoom: 19, animate: false }); drawMpBox(); };
  map.on('zoom move resize', drawMpBox); fit(); setTimeout(fit, 60);
}
function syncMpFields() {
  const b = MP.box; for (const [id, v] of [['mp-w', b?.W], ['mp-d', b?.D], ['mp-rot', b?.rot]]) { const el = $(id); if (el && document.activeElement !== el) el.value = v ?? ''; }
  for (const id of ['mp-w', 'mp-d', 'mp-rot']) if ($(id)) $(id).disabled = !b;
  const u = document.querySelector('[data-mp=use]'); if (u) u.disabled = !b;
}
/* the box on screen: dimmed outside, white edge, handles on each edge and corner, a round knob to turn it */
function drawMpBox() {
  const svg = $('mp-box'), map = MP.map; if (!svg || !map) return;
  const b = MP.box; if (!b) { svg.innerHTML = ''; return; }
  const P = boxLatLngs(b).map(ll => { const p = map.latLngToContainerPoint(ll); return [p.x, p.y]; });
  const mid = (i, j) => [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2], ctr = mid(0, 2);
  const s = 1 / MERC.mpp(b.c[0], map.getZoom()), tiny = b.W * s < 24 || b.D * s < 24, poly = P.map(p => p.join(',')).join(' ');
  if (tiny) { svg.innerHTML = `<circle class="pin" data-mb="move" cx="${ctr[0]}" cy="${ctr[1]}" r="8"/>`; return; }
  const H = { nw: P[0], n: mid(0, 1), ne: P[1], e: mid(1, 2), se: P[2], s: mid(2, 3), sw: P[3], w: mid(3, 0) };
  const top = H.n, dl = Math.hypot(top[0] - ctr[0], top[1] - ctr[1]) || 1, knob = [top[0] + (top[0] - ctr[0]) / dl * 26, top[1] + (top[1] - ctr[1]) / dl * 26];
  const cur = k => { const base = { n: 0, ne: 45, e: 90, se: 135, s: 0, sw: 45, w: 90, nw: 135 }[k], a = ((base + b.rot) % 180 + 180) % 180; return ['ns', 'nesw', 'ew', 'nwse'][Math.round(a / 45) % 4] + '-resize'; };
  const lr = b.rot > 90 || b.rot < -90 ? b.rot + 180 : b.rot;   // the label never reads upside down
  svg.innerHTML = `<path class="dim" d="M-9999,-9999H9999V9999H-9999Z M${P.map(p => p.join(',')).join(' L')} Z"/>
    <polygon class="edge-u" points="${poly}"/><polygon class="edge" data-mb="move" points="${poly}"/>
    <line class="stalk" x1="${top[0]}" y1="${top[1]}" x2="${knob[0]}" y2="${knob[1]}"/>
    <text text-anchor="middle" dominant-baseline="middle" transform="translate(${ctr[0]} ${ctr[1]}) rotate(${lr})">${b.W} × ${b.D} m</text>
    ${Object.entries(H).map(([k, [x, y]]) => `<rect class="hd" data-mb="rs" data-mh="${k}" x="${x - 6}" y="${y - 6}" width="12" height="12" rx="2" style="cursor:${cur(k)}"/>`).join('')}
    <circle class="knob" data-mb="rot" cx="${knob[0]}" cy="${knob[1]}" r="8"><title>Drag to turn the plot</title></circle>`;
}
function useMapPosition() {
  const map = MP.map, b = MP.box, g = S.g; if (!map || !b || !g) return;
  const z = 20, [O0, O1] = boxLatLngs(b)[0], newN = Math.round((((-b.rot) % 360 + 360) % 360) * 10) / 10 % 360;
  /* moved, resized or turned on the map: each point goes from the old plan to the ground and into the new plan, so it stays put */
  const a = g.aerial; let f = null, shift = null;
  if (a) {
    const am = MERC.mpp(a.lat, z), [ax, ay] = MERC.px(a.lat, a.lon, z), ra = -num(g.north, 0) * deg;
    const om = MERC.mpp(O0, z), [ox, oy] = MERC.px(O0, O1, z), rb = b.rot * deg;
    f = ([x, y]) => { const [gx, gy] = turn(x, y, ra), px = ax + gx / am - ox, py = ay + gy / am - oy, [u, v] = turn(px * om, py * om, -rb); return [r2(u), r2(v)]; };
    const p0 = f([0, 0]), p1 = f([g.width, g.depth]);
    shift = [-p0[0], -p0[1]];
    if (Math.hypot(p0[0], p0[1]) < 0.02 && Math.hypot(p1[0] - g.width, p1[1] - g.depth) < 0.02) f = null;   // not moved
  }
  const turned = a && Math.abs(normRot(newN - num(g.north, 0))) >= 0.05;
  let drop = false;
  if (f || b.W < g.width || b.D < g.depth) {
    const t = JSON.parse(JSON.stringify(g)); if (f) movePlan(t, f, !turned); const n = dropOutside(t, b.W, b.D, true);
    if (n) drop = confirm(`${plural(n, 'item')} would fall outside the new plot.\n\nOK removes ${n === 1 ? 'it' : 'them'}. Cancel keeps ${n === 1 ? 'it' : 'them'} where ${n === 1 ? 'it is' : 'they are'} on the ground, outside the plot edge.`);
  }
  checkpoint();
  if (f) movePlan(g, f, !turned);
  const gone = drop ? dropOutside(g, b.W, b.D) : 0;
  g.aerial = { lat: +O0.toFixed(7), lon: +O1.toFixed(7), opacity: a?.opacity ?? 0.9 };
  g.width = b.W; g.depth = b.D; g.north = newN;
  if (a && (f || gone)) setStatus(S.note = `Moved on the map. The plot is now ${g.width} × ${g.depth} m; everything drawn stays where it was on the ground${gone ? `, and ${plural(gone, 'item')} outside it ${gone === 1 ? 'was' : 'were'} removed` : ''}${turned && g.underlay ? '. The site plan can’t turn, so it keeps its place on the plot' : ''}. Ctrl+Z undoes it.`);
  if (g.lat == null) { const [la, lo] = b.c; g.lat = +la.toFixed(4); g.lon = +lo.toFixed(4); }   // the sun study uses it too
  S.aerHidden = false; saveGarden(); closeMapPicker(); resetView(); renderAll();
}
$('mapModal').addEventListener('click', e => {
  if (e.target.id === 'mapModal') { nudgeModal(e.target); return; }
  const b = e.target.closest('[data-mp]'); if (b) { if (b.dataset.mp === 'close') closeMapPicker(); if (b.dataset.mp === 'use') useMapPosition(); return; }
  const md = e.target.closest('[data-mpmode]'); if (md) { setMpMode(md.dataset.mpmode); return; }
  const r = e.target.closest('[data-ll]'); if (r && MP.map) { const [la, lo] = r.dataset.ll.split(',').map(Number); MP.map.setView([la, lo], 19); $('mp-res').innerHTML = ''; }
});
/* drawing and changing the box. Screen moves are turned into the box's own axes, which follow its turn */
const mpPt = e => { const r = $('mp-map').getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
$('mapModal').addEventListener('pointerdown', e => {
  const map = MP.map; if (!map || e.button > 0) return;
  const el = e.target.closest('[data-mb]'), onMap = e.target.closest('#mp-map') && !e.target.closest('.leaflet-control');
  if (!el && !(onMap && MP.mode === 'draw')) return;
  e.preventDefault(); e.stopPropagation(); try { (el || e.target).setPointerCapture(e.pointerId); } catch {}
  const p = mpPt(e), b = MP.box, c = b && map.latLngToContainerPoint(b.c), k = el?.dataset.mh || '';
  MP.drag = { kind: el ? el.dataset.mb : 'draw', p0: p, box0: b && { ...b, c: [...b.c] }, c0: c && [c.x, c.y], m: MERC.mpp(b?.c[0] ?? map.getCenter().lat, map.getZoom()),
    sx: k.includes('e') ? 1 : k.includes('w') ? -1 : 0, sy: k.includes('s') ? 1 : k.includes('n') ? -1 : 0, a0: c && Math.atan2(p[1] - c.y, p[0] - c.x) };
  map.dragging.disable();
}, true);
$('mapModal').addEventListener('pointermove', e => {
  const d = MP.drag, map = MP.map; if (!d || !map) return;
  const p = mpPt(e), X = p[0] - d.p0[0], Y = p[1] - d.p0[1], ll = (x, y) => { const q = map.containerPointToLatLng([x, y]); return [q.lat, q.lng]; };
  const r1 = v => Math.round(v * 10) / 10;
  if (d.kind === 'draw') {
    if (Math.abs(X) < 6 && Math.abs(Y) < 6) return;
    MP.box = { c: ll(d.p0[0] + X / 2, d.p0[1] + Y / 2), W: clamp(r1(Math.abs(X) * d.m), 1, 500), D: clamp(r1(Math.abs(Y) * d.m), 1, 500), rot: 0 };
  } else if (d.kind === 'move') {
    MP.box = { ...d.box0, c: ll(d.c0[0] + X, d.c0[1] + Y) };
  } else if (d.kind === 'rs') {
    const b = d.box0, a = b.rot * deg, [lu, lv] = turn(X, Y, -a);
    const W = d.sx ? clamp(r1(b.W + d.sx * lu * d.m), 1, 500) : b.W, D = d.sy ? clamp(r1(b.D + d.sy * lv * d.m), 1, 500) : b.D;
    const [ox, oy] = turn(d.sx * (W - b.W) / 2 / d.m, d.sy * (D - b.D) / 2 / d.m, a);   // the far edge stays put
    MP.box = { ...b, W, D, c: ll(d.c0[0] + ox, d.c0[1] + oy) };
  } else if (d.kind === 'rot') {
    let r = d.box0.rot + (Math.atan2(p[1] - d.c0[1], p[0] - d.c0[0]) - d.a0) / deg;
    r = e.shiftKey ? Math.round(r / 5) * 5 : Math.round(r);
    const q = Math.round(r / 90) * 90; if (Math.abs(r - q) <= 3) r = q;
    MP.box = { ...d.box0, rot: normRot(r) };
  }
  syncMpFields(); drawMpBox();
});
const mpEnd = () => { const d = MP.drag; if (!d) return; MP.drag = null; if (d.kind === 'draw' && MP.box) setMpMode('pan'); else setMpMode(MP.mode); syncMpFields(); };
for (const ev of ['pointerup', 'pointercancel']) $('mapModal').addEventListener(ev, mpEnd);
function cancelMpDrag() { const d = MP.drag; if (!d) return false; MP.box = d.box0; MP.drag = null; setMpMode(MP.mode); syncMpFields(); drawMpBox(); return true; }
$('mapModal').addEventListener('input', e => {
  const b = MP.box, id = e.target.id; if (!b || !['mp-w', 'mp-d', 'mp-rot'].includes(id)) return;
  const v = parseFloat(e.target.value); if (!Number.isFinite(v)) return;
  MP.box = id === 'mp-rot' ? { ...b, rot: normRot(v) } : { ...b, [id === 'mp-w' ? 'W' : 'D']: clamp(Math.round(v * 10) / 10, 1, 500) };
  drawMpBox();
});
$('mapModal').addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.matches('[data-mp-key]')) { const k = $('mp-key').value.trim(); if (!k) return; setPref('esriKey', k); openMapPicker(MP.fresh); return; }
  if (!e.target.matches('[data-mp-search]')) return;
  const q = $('mp-q').value.trim(), res = $('mp-res'); if (!q || !MP.map) return;
  const ll = q.match(/^\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\s*$/);
  if (ll) { MP.map.setView([+ll[1], +ll[2]], 19); return; }
  res.innerHTML = '<span class="pv">Searching…</span>';
  try {   // OpenStreetMap's free address search, asked only when you press Search
    const r = await fetch('https://nominatim.openstreetmap.org/search?' + new URLSearchParams({ format: 'jsonv2', limit: '5', q }));
    if (!r.ok) throw new Error(r.status === 429 ? 'The address search is busy; try again in a moment' : 'The address search didn’t answer');
    const hits = await r.json();
    res.innerHTML = hits.length ? hits.map(h => `<button type="button" data-ll="${+h.lat},${+h.lon}">${esc(h.display_name)}</button>`).join('') + '<span class="pv" style="font-size:11px">Address search © OpenStreetMap contributors</span>' : '<span class="pv">Nothing found. Try a postcode, or pan the map yourself.</span>';
    if (hits.length === 1) MP.map.setView([+hits[0].lat, +hits[0].lon], 19);
  } catch (err) { res.innerHTML = `<span class="pv">${esc(err?.message || 'Search failed')}. You can also type latitude, longitude, or pan the map.</span>`; }
});


/* Add plants: tick species from your plant database to bring into this garden's library, or make a new one.
   Plants recorded as existing on another site are never offered: they belong to that garden. */
const AP = { q: '', sel: new Set(), bed: null, sels: {} };
const OFF = '@off';   // the window's third use: plants for the schedule that are not on the plan
/* a species made from that window: on to its list, and back to the page it was asked for on */
function backToOff(id) { S.editPlant = null; S.activePlant = null; S.tool = 'select'; addOff([id]); location.hash = '#' + (AP.back || 'schedule'); }
const apBed = () => AP.bed === OFF ? { id: OFF, list: offList(), name: 'Not on the plan' } : AP.bed ? beds().find(b => b.id === AP.bed) : null;
function openAddPlants(bedId = null) {   /* ticks made earlier come back if the window was closed before adding them; kept apart for the garden and for each area's list */
  AP.bed = bedId; const key = (S.g?.id || '') + '|' + (bedId || ''); AP.sel = AP.sels[key] ||= new Set();
  AP.q = ''; $('addModal').hidden = false; renderAddPlants(); setTimeout(() => $('ap-q')?.focus(), 0); }
function closeAddPlants() { $('addModal').hidden = true; if (AP.bed) { const id = AP.bed; AP.bed = null; if (beds().some(b => b.id === id)) openList(id, true); } }
/* an area's plant list takes the ticked species; they join this garden's library too */
function addToList(b, ids) {
  if (b.id === OFF) return addOff(ids);
  const L = (b.list || []).filter(it => plantById(it.pid)), have = new Set(L.map(it => it.pid)), add = ids.filter(id => !have.has(id) && plantById(id)); if (!add.length) return 0;
  if (!(LST.cp && LST.sid === b.id)) { checkpoint(); LST.cp = true; LST.sid = b.id; } const mixed = num(b.listPer, 0) > 0;
  for (const id of add) L.push({ pid: id, qty: null, pct: mixed ? Math.max(1, Math.round(100 / (L.length + 1))) : null });
  b.list = L; const lib = libIds(), nl = add.filter(id => !lib.has(id)); if (nl.length) S.g.palette = [...new Set([...(S.g.palette || [...lib]), ...nl])];
  saveGarden(); return add.length;
}
/* windows where work is under way don't close on a stray click outside them: they pulse instead, and close with their own buttons or Esc */
function nudgeModal(m) { const c = m.querySelector('.card'); if (!c) return; c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge'); setTimeout(() => c.classList.remove('nudge'), 450); }
const apFacts = p => { const f = [p.supply, num(p.cost) > 0 ? money(num(p.cost)) : '', p.floweringGroup ? 'Flowering group ' + p.floweringGroup : ''].filter(Boolean); return f.length ? `<span class="apf">${esc(f.join(', '))}</span>` : ''; };   // pot size, price and flowering group
function renderAddPlants() {
  const lib = libIds(), q = AP.q.trim().toLowerCase(), tb = apBed(), onList = new Set((tb?.list || []).map(it => it.pid));
  const all = S.plants.filter(p => !p.existing && (tb || !lib.has(p.id))),   // a list shows what is on it already, ticked and greyed, so nothing looks missing
    list = all.filter(p => !q || [p.common, p.botanical, p.cultivar, p.supply, ROLES[layerOf(p.role)]].join(' ').toLowerCase().includes(q))
    .sort((a, b) => (LAYER_ORDER.indexOf(layerOf(a.role)) - LAYER_ORDER.indexOf(layerOf(b.role))) || (a.common || '').localeCompare(b.common || ''));
  const rows = list.map((p, i) => (i === 0 || layerOf(list[i - 1].role) !== layerOf(p.role) ? `<div class="lh" style="--lc:var(--r-${layerOf(p.role)})">${esc(ROLES[layerOf(p.role)])}</div>` : '')
    + `<label${onList.has(p.id) ? ' class="onlist" title="Already on this list"' : ''}><input type="checkbox" data-ap="${p.id}"${AP.sel.has(p.id) || onList.has(p.id) ? ' checked' : ''}${onList.has(p.id) ? ' disabled' : ''}>${plantSwatch(p)}<span><b>${esc(p.common ? withCultivar(p.common, p) : 'Unnamed')}</b> <i>${esc(p.botanical || '')}</i>${apFacts(p)}</span><span class="pv">${num(p.spread).toFixed(1)} m</span></label>`).join('');
  const tn = tb ? ((tb.name || '').trim() || (areaKind(tb) === 'guild' ? guildName(tb) : areaDefault(tb))) : '';
  $('addBody').innerHTML = `<div class="card-h"><h2 id="addH">${tb?.id === OFF ? 'Add plants not on the plan' : `Add plants to ${esc(tb ? tn + '’s plant list' : S.g?.name || 'this garden')}`}</h2><button class="btn sm" type="button" data-apx="close">${tb && tb.id !== OFF ? 'Back to the list' : 'Close'}</button></div>
    <p class="note" style="margin:0">${tb?.id === OFF ? 'Tick species to show in the schedule and the booklet’s plant pictures without placing them on the plan. Each starts as TBC: type a number once you know how many.' : tb ? `Tick species from your plant database to put on the list, or make a new one. Any not yet in this garden’s library join it too. Plants already on the list are ticked and greyed.` : `Tick species from your plant database to use in this design, or make a new one. Plants already in this garden aren’t listed, and plants recorded as existing on another site stay with that garden.`}</p>
    <input type="text" id="ap-q" value="${esc(AP.q)}" placeholder="Search your plant database" autocomplete="off">
    <div class="addlist" id="ap-list">${rows || `<p class="empty" style="margin:8px">${all.length ? 'Nothing in your database matches. Try Search Plants For A Future below.' : !S.plants.some(p => !p.existing) ? 'Your plant database is empty. Make a New species below, or search Plants For A Future.' : (tb ? 'Every species in your database is already on the list.' : 'Every species in your database is already in this garden.')}</p>`}</div>
    <div class="row" style="justify-content:space-between"><span class="row" style="gap:6px"><button class="btn sm" type="button" data-apx="new">New species…</button>${tb ? '' : '<button class="btn sm" type="button" data-apx="pfaf" title="Search the whole Plants For A Future list and add from it">Search Plants For A Future…</button>'}</span>
      <span class="row" style="gap:6px"><button class="btn sm" type="button" data-apx="close">Cancel</button><button class="btn sm primary" type="button" data-apx="add"${AP.sel.size ? '' : ' disabled'}>Add ${AP.sel.size ? plural(AP.sel.size, 'plant') : 'plants'}</button></span></div>`;
}
$('addModal').addEventListener('click', e => {
  if (e.target.id === 'addModal') { nudgeModal(e.target); return; }
  const b = e.target.closest('[data-apx]'); if (!b) return;
  if (b.dataset.apx === 'close') closeAddPlants();
  if (b.dataset.apx === 'pfaf') { closeAddPlants(); openPfaf(AP.q); }
  if (b.dataset.apx === 'new') { const tb = AP.bed; AP.bed = null; closeAddPlants(); if (tb === OFF) { AP.back = getPage(); if (AP.back !== 'plan') { history.pushState(null, '', '#plan'); applyPage(); } } openPlantEditor(null); if (S.editPlant) { S.editPlant._toGarden = true; if (tb) S.editPlant._toList = tb; } }
  if (b.dataset.apx === 'add') {
    const tb = apBed(), n = tb ? addToList(tb, [...AP.sel]) : addToLibrary([...AP.sel]); AP.sel.clear(); closeAddPlants(); renderLibrary();
    setStatus(n ? `Added ${plural(n, 'plant')} to ${tb ? 'the list' : 'this garden'}` : 'Saved');
  }
});
$('addModal').addEventListener('change', e => { const id = e.target.dataset?.ap; if (!id) return; if (e.target.checked) AP.sel.add(id); else AP.sel.delete(id); const a = $('addBody').querySelector('[data-apx=add]'); a.disabled = !AP.sel.size; a.textContent = `Add ${AP.sel.size ? plural(AP.sel.size, 'plant') : 'plants'}`; });
$('addModal').addEventListener('input', e => { if (e.target.id !== 'ap-q') return; AP.q = e.target.value; const pos = e.target.selectionStart; renderAddPlants(); const i = $('ap-q'); i.focus(); i.setSelectionRange(pos, pos); });

