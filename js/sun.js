'use strict';
/* ---------- sun study: where the sun is, and the shadows it casts ---------- */
const SUN_DEFAULT = { lat: 51.5072, lon: -0.1276 };   // London, until the garden has its own location
const RAD = Math.PI / 180;
/* sun altitude and azimuth (clockwise from north), in radians, for a moment and a place; good to a fraction of a degree */
function sunPos(date, lat, lon) {
  const dn = date.getTime() / 86400000 - 10957.5;                        // days since 1 Jan 2000, 12:00 UTC
  const L = (280.46 + 0.9856474 * dn) % 360, gm = ((357.528 + 0.9856003 * dn) % 360) * RAD;
  const lam = (L + 1.915 * Math.sin(gm) + 0.02 * Math.sin(2 * gm)) * RAD, eps = (23.439 - 0.0000004 * dn) * RAD;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)), dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  const ha = ((18.697374558 + 24.06570982441908 * dn) % 24) * 15 * RAD + lon * RAD - ra, la = lat * RAD;
  const alt = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
  const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(ha));
  return { alt, az: (az + 2 * Math.PI) % (2 * Math.PI) };
}
const sunPlace = () => (S.g && S.g.lat != null && S.g.lon != null ? { lat: S.g.lat, lon: S.g.lon, set: true } : { ...SUN_DEFAULT, set: false });
const sunDate = (doy, mins) => new Date(new Date().getFullYear(), 0, doy, 0, mins);   // clock time in this computer's time zone
function sunAt(doy, mins) { const pl = sunPlace(); return sunPos(sunDate(doy, mins), pl.lat, pl.lon); }
let sunDayKey = '', sunDayVal = null;
function sunDay(doy) {
  const pl = sunPlace(), key = [doy, pl.lat, pl.lon].join('|');
  if (key === sunDayKey) return sunDayVal;
  let rise = null, set = null, noon = 720, top = -9;
  for (let m = 0; m < 1440; m += 5) { const a = sunPos(sunDate(doy, m), pl.lat, pl.lon).alt; if (a > -0.833 * RAD) { if (rise == null) rise = m; set = m + 5; } if (a > top) { top = a; noon = m; } }
  sunDayKey = key; sunDayVal = { rise, set, noon, top };
  return sunDayVal;
}
const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(Math.round(m) % 60).padStart(2, '0');
const compass = az => ['north', 'north-north-east', 'north-east', 'east-north-east', 'east', 'east-south-east', 'south-east', 'south-south-east', 'south', 'south-south-west', 'south-west', 'west-south-west', 'west', 'west-north-west', 'north-west', 'north-north-west'][Math.round(az / RAD / 22.5) % 16];
/* everything that casts a shadow: plants (with their height), old drifts, and the buildings, walls and fences drawn for the sun study */
function sunCasters() {
  const g = S.g, out = [];
  for (const pl of g.plantings) {
    const p = plantAt(pl); if (!p || !isVisible(p) || (p.existing && pl.status === 'remove')) continue;
    let h = num(p.height, 0.5);
    if (!p.existing && S.view === 'planted') h *= clamp(num(p.potSpread, 0.2) / Math.max(0.05, num(p.spread, 0.5)), 0.1, 1);
    if (!(h > 0.02)) continue;
    const role = layerOf(p.role), lift = role === 'canopy' ? 0.4 : role === 'understory' ? 0.3 : 0;
    out.push({ x: pl.x, y: pl.y, r: radiusOf(pl), h, h0: h * lift });
  }
  for (const a of g.areas) { const p = plantById(a.plantId); if (p && isVisible(p) && num(p.height) > 0.02) out.push({ pts: sampled(a), h: num(p.height), closed: true }); }
  for (const b of g.blocks || []) out.push({ pts: b.pts, h: b.h, closed: b.closed, wall: true });
  for (const b of beds()) if (areaKind(b) === 'building') out.push({ pts: shadePoly(b), h: bhOf(b), closed: true, wall: true });
  for (const b of beds()) if (areaKind(b) === 'hedge') out.push({ pts: shadePoly(b), h: bhOf(b), closed: true, block: leafOf(b) === 'deciduous' && !inLeaf(S.sun.doy) ? 0.5 : 0.92 });
  for (const b of beds()) { const w = woodOf(b); if (w) out.push({ pts: shadePoly(b), h: w.h, closed: true, block: WOOD_DENS[w.dens][1] * (w.leaf === 'deciduous' && !inLeaf(S.sun.doy) ? 0.35 : 1) }); }
  return out;
}
/* shadow shapes on the ground for one sun position: capsules (two ends and a radius) and polygons */
/* an area's outline for working out shade: its curve has many short pieces, which shade calculations do not need; a few dozen corners are plenty */
function shadePoly(b) { const P = bedPoly(b); if (P.length <= 28) return P; const k = P.length / 28; return Array.from({ length: 28 }, (_, i) => P[Math.floor(i * k)]); }
function shadowShapes(casters, sun, maxLen) {
  const th = num(S.g.north, 0) * RAD + sun.az, vx = -Math.sin(th), vy = Math.cos(th), k = 1 / Math.tan(Math.max(sun.alt, 0.5 * RAD));
  const out = [], len = h => Math.min(h * k, maxLen);
  casters.forEach((c, ci) => { const n0 = out.length;
    if (c.pts) {
      const L = len(c.h), P = c.pts, n = P.length, far = P.map(([x, y]) => [x + vx * L, y + vy * L]);
      for (let i = 0; i < (c.closed ? n : n - 1); i++) { const j = (i + 1) % n; out.push({ poly: [P[i], P[j], far[j], far[i]] }); }
      if (c.closed) { out.push({ poly: far }); out.push({ poly: P }); }
    } else {
      const L0 = len(c.h0), L1 = len(c.h);
      out.push({ a: [c.x + vx * L0, c.y + vy * L0], b: [c.x + vx * L1, c.y + vy * L1], r: c.r, own: c.h0 ? null : c });
      if (c.h0) out.push({ a: [c.x, c.y], b: [c.x + vx * L0, c.y + vy * L0], r: Math.max(0.04, c.r * 0.05) });
    }
    for (let q = n0; q < out.length; q++) { out[q].ci = ci; out[q].block = c.block ?? 1; }   // which caster each shape came from, and how much light it stops
  });
  for (const s of out) {
    const xs = s.poly ? s.poly.map(q => q[0]) : [s.a[0] - s.r, s.a[0] + s.r, s.b[0] - s.r, s.b[0] + s.r], ys = s.poly ? s.poly.map(q => q[1]) : [s.a[1] - s.r, s.a[1] + s.r, s.b[1] - s.r, s.b[1] + s.r];
    s.box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }
  return out;
}
function inShadow(s, x, y) {
  if (x < s.box[0] || y < s.box[1] || x > s.box[2] || y > s.box[3]) return false;
  if (s.poly) return pointInPoly(x, y, s.poly);
  if (s.own && Math.hypot(x - s.own.x, y - s.own.y) <= s.own.r) return false;   // a low plant doesn't count as shading its own spot
  const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], l2 = dx * dx + dy * dy, t = l2 ? clamp(((x - s.a[0]) * dx + (y - s.a[1]) * dy) / l2, 0, 1) : 0;
  return Math.hypot(x - s.a[0] - dx * t, y - s.a[1] - dy * t) <= s.r;
}
const f3 = v => +v.toFixed(3);
function shapeMarkup(s) {
  if (s.poly) return `<path d="M${s.poly.map(q => f3(q[0]) + ' ' + f3(q[1])).join('L')}Z"/>`;
  const [ax, ay] = s.a, [bx, by] = s.b, L = Math.hypot(bx - ax, by - ay), r = s.r;
  if (L < 1e-6) return `<circle cx="${f3(ax)}" cy="${f3(ay)}" r="${f3(r)}"/>`;
  const nx = -(by - ay) / L * r, ny = (bx - ax) / L * r;
  return `<circle cx="${f3(ax)}" cy="${f3(ay)}" r="${f3(r)}"/><circle cx="${f3(bx)}" cy="${f3(by)}" r="${f3(r)}"/><path d="M${f3(ax + nx)} ${f3(ay + ny)}L${f3(bx + nx)} ${f3(by + ny)}L${f3(bx - nx)} ${f3(by - ny)}L${f3(ax - nx)} ${f3(ay - ny)}Z"/>`;
}
/* hours of direct sun on each patch of ground over the chosen day */
const SUN_BANDS = [[2, 'Full shade, under 2 h', '#34425F'], [4, 'Part shade, 2–4 h', '#8090B4'], [6, 'Part sun, 4–6 h', '#EAD27A'], [99, 'Full sun, 6 h or more', '#F0A92B']];
let sunHoursKey = '', sunHoursVal = null;
function sunHours() {
  const g = S.g, pl = sunPlace(), casters = sunCasters(), day = sunDay(S.sun.doy);
  const key = JSON.stringify([g.id, g.updatedAt, S.sun.doy, pl.lat, pl.lon, g.north, S.view, [...S.layers], S.showExisting, S.plants.length]);
  if (key === sunHoursKey) return sunHoursVal;
  const STEP = 20, times = []; if (day.rise != null) for (let m = day.rise + STEP / 2; m < day.set; m += STEP) times.push(m);
  const cost = casters.reduce((t, c) => t + (c.pts ? c.pts.length + 2 : 1.5), 0), cells = clamp(Math.round(9e6 / (Math.max(1, times.length) * Math.max(4, cost))), 500, 3200), cell = Math.sqrt(g.width * g.depth / cells);
  const nx = Math.max(1, Math.ceil(g.width / cell)), ny = Math.max(1, Math.ceil(g.depth / cell)), hrs = new Float32Array(nx * ny), M = Math.max(g.width, g.depth);
  for (const m of times) {
    const sun = sunAt(S.sun.doy, m); if (sun.alt < 1 * RAD) continue;
    const shapes = shadowShapes(casters, sun, 3 * M);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + 0.5) * cell, y = (j + 0.5) * cell; let light = 1, last = -1; for (const s of shapes) { if (s.ci === last || !inShadow(s, x, y)) continue; last = s.ci; light *= 1 - s.block; if (light < 0.02) break; } hrs[j * nx + i] += STEP / 60 * light; }
  }
  sunHoursKey = key; sunHoursVal = { cell, nx, ny, hrs };
  return sunHoursVal;
}
function sunLayer(W, D, M, pad, fs, px, halo) {
  const g = S.g, s = S.sun, out = [`<clipPath id="planClip"><rect x="0" y="0" width="${W}" height="${D}"/></clipPath>`], sun = sunAt(s.doy, s.mins), up = sun.alt > 0.5 * RAD;
  if (s.hours) {
    const hm = sunHours(), band = h => SUN_BANDS.findIndex(b => h < b[0]);
    const rects = [];
    for (let j = 0; j < hm.ny; j++) for (let i = 0; i < hm.nx;) { const b = band(hm.hrs[j * hm.nx + i]); let e = i + 1; while (e < hm.nx && band(hm.hrs[j * hm.nx + e]) === b) e++; rects.push(`<rect x="${f3(i * hm.cell)}" y="${f3(j * hm.cell)}" width="${f3((e - i) * hm.cell)}" height="${f3(hm.cell)}" fill="${SUN_BANDS[b][2]}"/>`); i = e; }
    out.push(`<g opacity="0.5" clip-path="url(#planClip)" pointer-events="none" shape-rendering="crispEdges">${rects.join('')}</g>`);
  } else if (up) {
    out.push(`<rect class="sunwash" x="0" y="0" width="${W}" height="${D}" style="fill:var(--sun)" fill-opacity="0.09" pointer-events="none"/>`);
    const sh = shadowShapes(sunCasters(), sun, 3 * M), soft = new Map();
    for (const x of sh) if (x.block < 1) { if (!soft.has(x.ci)) soft.set(x.ci, []); soft.get(x.ci).push(x); }
    out.push(`<g id="shadows" style="fill:var(--shade)" opacity="0.3" clip-path="url(#planClip)" pointer-events="none">${sh.filter(x => !(x.block < 1)).map(shapeMarkup).join('')}</g>`);
    for (const list of soft.values()) out.push(`<g class="softshade" style="fill:var(--shade)" opacity="${+(0.3 * list[0].block).toFixed(3)}" clip-path="url(#planClip)" pointer-events="none">${list.map(shapeMarkup).join('')}</g>`);
  } else out.push(`<rect x="0" y="0" width="${W}" height="${D}" style="fill:var(--shade)" fill-opacity="0.3" pointer-events="none"/>`);
  for (const b of g.blocks || []) {
    const dd = 'M' + b.pts.map(q => q[0] + ' ' + q[1]).join('L') + (b.closed ? 'Z' : ''), sel = S.blockSel === b.id, cx = b.pts.reduce((t, q) => t + q[0], 0) / b.pts.length, cy = b.pts.reduce((t, q) => t + q[1], 0) / b.pts.length;
    out.push(`<g data-kind="block" data-id="${b.id}" style="cursor:pointer"><path d="${dd}" fill="none" stroke="transparent" stroke-width="14" vector-effect="non-scaling-stroke"/><path d="${dd}" style="fill:${b.closed ? 'var(--ink)' : 'none'};stroke:${sel ? 'var(--accent)' : 'var(--ink)'}" fill-opacity="0.14" stroke-width="${sel ? 4 : 2.5}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${halo(cx, cy + fs * 0.3, fs * 0.8, b.h + ' m')}</g>`);
  }
  if (S.tool === 'block' && S.blk?.pts.length) {
    const P = S.blk.pts, tip = S.hover ? [...P, [snap(S.hover.x), snap(S.hover.y)]] : P;
    out.push(`<path d="M${tip.map(q => q[0] + ' ' + q[1]).join('L')}" fill="none" style="stroke:var(--accent)" stroke-width="2.5" stroke-dasharray="6 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
    P.forEach((q, i) => out.push(`<circle cx="${q[0]}" cy="${q[1]}" r="${px * (i ? 4 : 6)}" style="fill:var(--panel);stroke:var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke" pointer-events="none"/>`));
  }
  if (up) {   // a small sun at the edge of the plan, on the side the light comes from
    const th = num(g.north, 0) * RAD + sun.az, ux = Math.sin(th), uy = -Math.cos(th), m = pad * 0.55;
    const t = Math.min(Math.abs(ux) > 1e-6 ? (W / 2 + m) / Math.abs(ux) : Infinity, Math.abs(uy) > 1e-6 ? (D / 2 + m) / Math.abs(uy) : Infinity), sx = W / 2 + ux * t, sy = D / 2 + uy * t, r = fs * 0.62;
    const rays = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `M${f3(sx + Math.cos(a) * r * 1.35)} ${f3(sy + Math.sin(a) * r * 1.35)}L${f3(sx + Math.cos(a) * r * 1.9)} ${f3(sy + Math.sin(a) * r * 1.9)}`; }).join('');
    out.push(`<g id="sunMark" pointer-events="none"><path d="${rays}" fill="none" style="stroke:var(--sun)" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${f3(sx)}" cy="${f3(sy)}" r="${f3(r)}" style="fill:var(--sun);stroke:var(--ink)" stroke-opacity="0.35" stroke-width="1" vector-effect="non-scaling-stroke"/></g>`);
  }
  return out.join('');
}
function sunReadout() {
  const s = S.sun, pl = sunPlace(), day = sunDay(s.doy), sun = sunAt(s.doy, s.mins);
  const date = sunDate(s.doy, 0).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const dl = day.rise == null ? 'no daylight' : `sunrise ${hhmm(day.rise)}, sunset ${hhmm(day.set)}, ${Math.floor((day.set - day.rise) / 60)} h ${(day.set - day.rise) % 60} min of daylight`;
  const now = sun.alt > 0.5 * RAD ? `sun <b>${Math.round(sun.alt / RAD)}°</b> high in the <b>${compass(sun.az)}</b>` : 'the sun is below the horizon';
  return { date, text: (s.hours ? `<b>Hours of direct sun on ${esc(date)}</b>` : `<b>${esc(date)}, ${hhmm(s.mins)}</b>: ${now}`) + ` · ${dl}${pl.set ? '' : ' · <b>using London until you set the location</b>'}` };
}
function renderSunBar(live) {
  const bar = $('sunBar'), s = S.sun, on = s.on && !!S.g;
  $('sunBtn').setAttribute('aria-pressed', String(on)); $('sunBtn').classList.toggle('on', on); $('sunBtn').disabled = !S.g;
  bar.hidden = !on; if (!on) { if (s.play) { clearInterval(s.play); s.play = null; } return; }
  const day = sunDay(s.doy), lo = day.rise ?? 0, hi = day.set ?? 1435;
  s.mins = clamp(s.mins, lo, hi);
  const r = sunReadout();
  if (live && bar.dataset.for === S.g.id && $('sunRead')) {   // sliders are being dragged: update the read-outs, leave the controls alone
    $('sunRead').innerHTML = r.text; $('sunDateLbl').textContent = r.date; $('sunTimeLbl').textContent = hhmm(s.mins);
    const t = $('sunMin'); t.min = lo; t.max = hi; if (document.activeElement !== t) t.value = s.mins;
    const dd = $('sunDoy'); if (document.activeElement !== dd) dd.value = s.doy;
    return;
  }
  bar.dataset.for = S.g.id;
  const pl = sunPlace(), tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'your computer’s time zone';
  bar.innerHTML = `<div class="r"><span id="sunRead" title="Times are clock times in ${esc(tz)}">${r.text}</span>
      <label class="loc"><span>Location</span><input type="text" id="sunLoc" value="${pl.set ? `${pl.lat}, ${pl.lon}` : ''}" placeholder="Latitude, longitude" autocomplete="off" title="Paste the site’s coordinates, e.g. 51.3811, -2.3590. In Google Maps, right-click the site and click the coordinates to copy them."></label>
      <button class="btn sm" type="button" id="sunBlock" title="Draw a building, wall or fence so it casts a shadow">Add building or fence</button></div>
    <div class="r"><label class="sl"><span>Date</span><input type="range" id="sunDoy" min="1" max="365" step="1" value="${s.doy}" aria-label="Day of the year"><output id="sunDateLbl">${esc(r.date)}</output></label>
      <span class="seg" role="group" aria-label="Jump to a season">${[['Mar', 79], ['Jun', 172], ['Sep', 265], ['Dec', 355]].map(([l, n]) => `<button type="button" data-sundoy="${n}" title="${{ Mar: 'Spring equinox', Jun: 'Longest day', Sep: 'Autumn equinox', Dec: 'Shortest day' }[l]}">${l}</button>`).join('')}</span>
      <label class="sl"><span>Time</span><input type="range" id="sunMin" min="${lo}" max="${hi}" step="5" value="${s.mins}" aria-label="Time of day"${s.hours ? ' disabled' : ''}><output id="sunTimeLbl">${hhmm(s.mins)}</output></label>
      <button class="btn sm${s.play ? ' on' : ''}" type="button" id="sunPlay"${s.hours ? ' disabled' : ''}>${s.play ? 'Stop' : 'Play the day'}</button>
      <label class="checks" style="white-space:nowrap"><input type="checkbox" id="sunHoursCk"${s.hours ? ' checked' : ''}> Sun hours map</label></div>
    ${s.hours ? `<div class="r"><span class="sunkey">${SUN_BANDS.map(b => `<span><i style="background:${b[2]}"></i>${b[1]}</span>`).join('')}</span></div>` : ''}`;
}
function setLocation(text, quiet) {
  if (!S.g) return false;
  const m = String(text).match(/(-?\d+(?:\.\d+)?)\s*°?\s*([NS])?[\s,;]+(-?\d+(?:\.\d+)?)\s*°?\s*([EW])?/i), blank = !String(text).trim();
  let lat = m ? +m[1] : NaN, lon = m ? +m[3] : NaN;
  if (m?.[2]?.toUpperCase() === 'S') lat = -Math.abs(lat); if (m?.[4]?.toUpperCase() === 'W') lon = -Math.abs(lon);
  const ok = m && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
  const note = $('locNote'); if (note) note.style.color = ok || blank ? '' : 'var(--crit)';
  if (!ok && !blank) { if (!quiet) setStatus('Type the location as latitude, longitude, for example 51.3811, -2.3590', true); return false; }
  if (!fieldCheckpointed) { checkpoint(); fieldCheckpointed = true; }
  if (blank) { delete S.g.lat; delete S.g.lon; } else { S.g.lat = Math.round(lat * 1e5) / 1e5; S.g.lon = Math.round(lon * 1e5) / 1e5; }
  saveGarden(); if (S.sun.on) { renderSunBar(true); renderMapSoon(); }
  return true;
}
function finishBlock(closed) {
  const b = S.blk; if (!b || b.pts.length < 2 || !S.g) { setTool('select'); return; }
  checkpoint();
  const rec = { id: uid(), pts: b.pts, closed: closed && b.pts.length >= 3, h: clamp(num(b.h, 1.8), 0.1, 100) };
  S.g.blocks = [...(S.g.blocks || []), rec]; S.blk = null; S.tool = 'select'; S.hover = null; S.sel = null; S.multi = []; S.blockSel = rec.id;
  saveGarden(); renderTools(); renderInspector(); renderMap();
}
/* bed points snap to 2 cm, or onto a point of another bed (or another point of this one) within a few pixels, so beds can share an edge */
function bedSnap(x, y, bedId, skip) {
  const lim = 9 / pxPerM(); let best = null, bd = lim;
  for (const b of beds()) b.pts.forEach((q, i) => { if (b.id === bedId && i === skip) return; const d = Math.hypot(q[0] - x, q[1] - y); if (d < bd) { bd = d; best = q; } });
  return best ? [best[0], best[1]] : [+(Math.round(x / 0.02) * 0.02).toFixed(2), +(Math.round(y / 0.02) * 0.02).toFixed(2)];
}
/* the Area tool draws an outline point by point, or drags out a rectangle (corner to corner) or a circle (centre out) */
/* turn an area about a centre: its points, its name's anchor and the plants placed inside it, from where they started */
function turnBed(b, c, deg, orig, anchor, plants) {
  const a = deg * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), T = (x, y) => [c[0] + (x - c[0]) * co - (y - c[1]) * si, c[1] + (x - c[0]) * si + (y - c[1]) * co];
  b.pts = orig.map(([x, y]) => T(x, y).map(r2));
  if (anchor) [b.ox, b.oy] = T(anchor[0], anchor[1]).map(r2);
  for (const m of plants || []) { const [x, y] = T(m.x, m.y); m.pl.x = +x.toFixed(3); m.pl.y = +y.toFixed(3); }
}
const bedInside = b => { const P0 = bedPoly(b); return S.g.plantings.filter(pl => onGrid(plantById(pl.plantId)) && pointInPoly(pl.x, pl.y, P0)).map(pl => ({ pl, x: pl.x, y: pl.y })); };
const bedShape = () => ['rect', 'circle'].includes(S.bedShape) ? S.bedShape : 'outline';
function shapePts(a, b) {
  if (bedShape() === 'rect') {
    const [x0, y0] = bedSnap(a.x, a.y, null, -1), [x1, y1] = bedSnap(b.x, b.y, null, -1), w = Math.abs(x1 - x0), h = Math.abs(y1 - y0);
    if (w < 0.1 || h < 0.1) return null;
    const l = Math.min(x0, x1), t = Math.min(y0, y1);
    return { pts: [[l, t], [l + w, t], [l + w, t + h], [l, t + h]].map(([x, y]) => [r2(x), r2(y)]), straight: true, cx: l + w / 2, cy: t + h / 2, label: `${+w.toFixed(2)} × ${+h.toFixed(2)} m` };
  }
  const [cx, cy] = bedSnap(a.x, a.y, null, -1), r = Math.round(Math.hypot(b.x - cx, b.y - cy) * 20) / 20;
  if (r < 0.1) return null;
  const n = 24;
  return { pts: Array.from({ length: n }, (_, i) => [r2(cx + r * Math.cos(2 * Math.PI * i / n)), r2(cy + r * Math.sin(2 * Math.PI * i / n))]), straight: false, cx, cy, label: `${+(2 * r).toFixed(2)} m across` };
}
function finishShape(a, b) {
  const sh = S.g && shapePts(a, b); if (!sh) { setStatus('Drag further to draw the area', true); renderMap(); return; }
  checkpoint();
  const rec = { id: uid(), pts: sh.pts, oudolf: false }; if (sh.straight) rec.straight = true; [rec.ox, rec.oy] = bedCentre(rec);
  S.g.beds = [...beds(), rec]; S.bedSel = rec.id; S.hover = null;
  saveGarden(); renderInspector(); renderMap();
  setStatus(`${bedShape() === 'rect' ? 'Rectangle' : 'Circle'} drawn, ${sh.label}. Choose what it is in the bar above. Ctrl+Z undoes it.`);
}
function finishBed() {
  const b = S.bedDraw; if (!b || b.pts.length < 3 || !S.g) return;
  if (Math.abs(b.pts.reduce((t, [x1, y1], i) => { const [x2, y2] = b.pts[(i + 1) % b.pts.length]; return t + x1 * y2 - x2 * y1; }, 0)) / 2 < 0.01) { setStatus('That area has no size: place its points apart', true); return; }
  checkpoint();
  const rec = { id: uid(), pts: b.pts, oudolf: false }; [rec.ox, rec.oy] = bedCentre(rec);
  S.g.beds = [...beds(), rec]; S.bedDraw = { pts: [] }; S.bedSel = rec.id; S.hover = null;
  saveGarden(); renderInspector(); renderMap();
}
function removeBed() { if (!S.g || !S.bedSel) return; if (!beds().some(b => b.id === S.bedSel)) { S.bedSel = null; renderInspector(); return; } checkpoint(); S.g.beds = beds().filter(b => b.id !== S.bedSel); S.bedSel = null; saveGarden(); renderInspector(); renderMap(); }
function bedAreaOf(b) { const P = bedPoly(b); let a = 0; P.forEach(([x1, y1], i) => { const [x2, y2] = P[(i + 1) % P.length]; a += x1 * y2 - x2 * y1; }); return Math.abs(a / 2); }
function removeBlock() { if (!S.g || !S.blockSel) return; if (!(S.g.blocks || []).some(b => b.id === S.blockSel)) { S.blockSel = null; renderInspector(); return; } checkpoint(); S.g.blocks = (S.g.blocks || []).filter(b => b.id !== S.blockSel); S.blockSel = null; saveGarden(); renderInspector(); renderMap(); }
function sunToggle(on) {
  S.sun.on = on;
  if (on && !S.sun.init) { const n = new Date(); S.sun.init = true; S.sun.doy = clamp(Math.round((n - new Date(n.getFullYear(), 0, 0)) / 86400000), 1, 365); S.sun.mins = 12 * 60; }
  if (!on) { S.blockSel = null; if (S.tool === 'block') S.tool = 'select'; S.blk = null; }
  renderSunBar(); renderTools(); renderInspector(); renderMap();
}
$('seasonSel').innerHTML = '<option value="0">Season: all year</option>' + MONTH_NAMES.map((m, i) => `<option value="${i + 1}">Plan in ${m}</option>`).join('');
$('seasonSel').addEventListener('change', e => { S.season = clamp(Math.round(num(e.target.value, 0)), 0, 12); e.target.classList.toggle('on', !!S.season); renderTools(); renderMap(); });
$('sunBtn').addEventListener('click', () => sunToggle(!S.sun.on));
$('oudolfBtn').addEventListener('click', () => setOudolf(!oudolfOn()));
$('sunBar').addEventListener('input', e => {
  const t = e.target, s = S.sun;
  if (t.id === 'sunDoy') s.doy = clamp(Math.round(num(t.value, 172)), 1, 365);
  else if (t.id === 'sunMin') s.mins = num(t.value, 720);
  else return;
  renderSunBar(true); renderMapSoon();
});
$('sunBar').addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'sunHoursCk') { S.sun.hours = t.checked; if (S.sun.play) { clearInterval(S.sun.play); S.sun.play = null; } renderSunBar(); renderMap(); }
  if (t.id === 'sunLoc') { fieldCheckpointed = false; if (setLocation(t.value)) { renderSunBar(); renderGardenFields(); } }
});
$('sunBar').addEventListener('click', e => {
  const s = S.sun, j = e.target.closest('[data-sundoy]');
  if (j) { s.doy = +j.dataset.sundoy; renderSunBar(true); renderMap(); return; }
  if (e.target.id === 'sunBlock') { setTool('block'); return; }
  if (e.target.id === 'sunPlay') {
    if (s.play) { clearInterval(s.play); s.play = null; }
    else { const day = sunDay(s.doy); if (day.rise == null) return; if (s.mins >= day.set - 5) s.mins = day.rise;
      s.play = setInterval(() => { const d = sunDay(s.doy); s.mins += 10; if (s.mins > d.set) s.mins = d.rise; renderSunBar(true); renderMapSoon(); }, 90); }
    renderSunBar();
  }
});

