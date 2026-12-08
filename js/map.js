'use strict';
/* ---------- map ---------- */
const svg = $('map');
function ulUrl(u) { return u?.assetId ? blobUrl(u.assetId) : (S.localUl || ''); }
let rafPending = false;
/* Move plan labels apart so no two overlap. Labels keep their spot in order of importance (dragged labels and bed names first,
   then rows, blocks and areas, then trees and shrubs, then single plants); a label that is in the way of one already placed
   tries nearby spots, closest first, and gets a fine leader line back to its plant if it ends up more than a line away. */
/* labels around the edge: the plan widens on both sides by edgeEx to make room for a column of labels */
let labelsTiny = false;   // set as the plan is drawn: plant labels would be too small to read at this zoom (see renderMap)
function edgeLabels() { return S.prefs.labelPlace !== 'plan' && S.prefs.showLabels !== false && !S.print?.noEdge && !(labelsTiny && !S.print); }
function edgeEx(fs, pad, numbered) {
  if (!edgeLabels() || !S.g) return 0;
  const isNum = numbered || S.prefs.labelMode === 'number', ls = fs * (numbered ? Math.max(num(S.prefs.labelSize, 1), 1.5) : num(S.prefs.labelSize, 1)), size = ls * (isNum ? 0.62 : 0.68);
  let n = 0;
  for (const id of libIds(S.g)) {   // the garden's whole library, so the margin stays put while plants are added
    const p = plantById(id); if (!p) continue;
    n = Math.max(n, isNum ? String(paletteNumber(p.id) || code(p)).length + (S.print?.counts ? 5 : 0) + (p.existing ? 8 : 0) : (S.prefs.labelQty ? 4 : 0) + plantLabel(p).length + (p.existing ? 8 : 0));
  }
  /* a guild's or plant list's list dragged to the side needs room for its longest line */
  for (const gd of guildRows()) { const b = gd.b; if (b.lx == null || b.ly == null || b.lhide) continue; const [cx, cy] = bedCentre(b), x = cx + b.lx, y = cy + b.ly;
    if (x < 0 || x > S.g.width || y < 0 || y > S.g.depth) for (const r of gd.items) n = Math.max(n, String(r.qty).length + 3 + withCultivar(r.p.common || r.p.botanical || 'Plant', r.p).length); }
  return n ? Math.max(0, pad * 0.8 + n * size * 0.52 * planWk() + fs * 0.6 - pad) : 0;
}
/* Labels in a column down each side of the plan, in the order of what they label, each joined to its plants by a fine line
   that runs straight, then at 45°, then straight, like a metro map. A species is labelled once, with its total for the whole
   plan, and its one line goes to its lead patch (see leadPatch); its other patches carry its code, small, on the plan.
   On a large plan a species can be labelled in a row along the top or bottom instead (see REACH); one deep inside goes to
   the nearer side column, so with edge labels chosen no name is ever left beside its plants. */
const REACH = 6;   // metres: a line runs at most this far in from the side it comes from
/* the patch a species' line goes to: its biggest, unless a patch at least half that size sits at most half as far from the edge.
   dist(q) is how far patch q is from the edges in question */
function leadPatch(pts, dist) {
  const B = pts.reduce((b, q) => q.n > b.n || (q.n === b.n && dist(q) < dist(b)) ? q : b);
  const C = pts.filter(q => q !== B && q.n >= B.n / 2 && dist(q) <= dist(B) * 0.5);
  return C.length ? C.reduce((b, q) => dist(q) < dist(b) ? q : b) : B;
}
function edgeLayout(LBL, halo, e) {
  const { W, D, pad, fs, NAME, NUM } = e, gx = pad * 0.8, out = [], extra = [], f = v => +v.toFixed(3), groups = new Map();
  const blocks = [];
  LBL.forEach((l, i) => {
    if (l.raw) { out[i] = l.raw; return; }
    out[i] = '';
    if (l.blk) { blocks.push({ blk: l.blk, n: 1, slots: l.blk.n, at: i, l, side: l.blk.side, ay: l.blk.y, pin: true, pts: [[l.ax, l.ay]], jp: [] }); return; }   // a planting list dragged to the side
    const k = (l.pid ?? 'x' + i) + '|' + (l.name ?? l.txt);
    if (!groups.has(k)) groups.set(k, { n: 0, pts: [] });
    const gp = groups.get(k); gp.n += l.n ?? 1; gp.pts.push({ ax: l.ax, ay: l.ay, n: l.n ?? 1, i, l });
  });
  const skey = (l, gp) => gp?.patch ? { key: 'p' + l.plid, plid: l.plid, ax: l.ax, ay: l.ay } : { key: l.pid != null ? 's' + l.pid : undefined, plid: l.plid, ax: l.ax, ay: l.ay };   // a species' label (or a patch's own, dragged to the edge), to drag or hide
  /* a number label says how many follow it, "12 (7)", when the booklet asks for counts on the plan */
  const qtyTxt = (l, n) => l.o.bold ? (S.print?.counts && n > 1 && l.name != null ? `${l.name}<tspan style="font-weight:${planType().num}"> (${n})</tspan>` : (l.name ?? l.txt))
    : !S.prefs.labelQty || n < 2 || l.name == null ? (l.name ?? l.txt) : n + ' ' + l.name;
  const sideD = q => Math.min(q.ax, W - q.ax), endD = q => Math.min(q.ay, D - q.ay);
  /* where each species is labelled: in a side column if a patch is within REACH of a side (as on most gardens), else in a
     row along the top or bottom if one is within REACH of those, else on the plan in full beside its biggest patch */
  const all = [], rows = { T: [], B: [] }, inner = [];
  /* a patch whose code was dropped on its species' label (see joinLabels) gets a line to the label instead, unless join is off */
  const J = S.g?.labelJoin || {};
  const others = (gp, lead, join = true) => { const pid = gp.pts[0]?.l?.pid; for (const q of gp.pts) if (q !== lead && q.l) {
    if (join && pid != null && q.l.plid && J['p' + q.l.plid] === 's' + pid) gp.jp.push([q.ax, q.ay]);
    else {   /* with counts on, a patch labelled on its own carries its own count, and the species' label counts only the rest */
      const cnt = S.print?.counts && q.l.o?.bold; if (cnt) gp.n -= q.n;
      extra.push({ i: q.i, ax: q.ax, ay: q.ay, txt: cnt ? qtyTxt(q.l, q.n) : q.l.name ?? q.l.txt, plid: q.l.plid }); } } };
  const toCol = (gp, lead) => { Object.assign(gp, { ax: lead.ax, ay: lead.ay, at: lead.i, l: lead.l, side: lead.ax < W / 2 ? 'L' : 'R' }); others(gp, lead); gp.pts = [[lead.ax, lead.ay]]; all.push(gp); };
  const onPlan = gp => { const B = gp.pts.reduce((b, q) => q.n > b.n ? q : b); others(gp, B, false); inner.push({ i: B.i, l: B.l, txt: qtyTxt(B.l, gp.n) }); };
  /* a species whose label was dragged is drawn where it was put, joined to its nearest patch; a hidden one is left out (its
     other patches keep their codes) */
  const LA = S.g?.labelAt || {}, LH = S.g?.labelHide || {}, moved = [];
  const place = gp => {
    const pid = gp.pts[0].l.pid;
    if (pid != null && LH[pid]) { others(gp, leadPatch(gp.pts, sideD), false); return; }
    if (pid != null && LA[pid]) {
      const at = LA[pid], dd = q => Math.hypot(q.ax - at.x, q.ay - at.y), lead = gp.pts.reduce((b, q) => dd(q) < dd(b) ? q : b);
      /* dropped in a side margin: it joins that column, in line with the rest, at the height it was put; dropped above or
         below the plan: it joins that row. Only a label put on the plan itself stays exactly where it was dropped */
      if (at.x < 0 || at.x > W) { toCol(gp, lead); Object.assign(gp, { side: at.x < 0 ? 'L' : 'R', ay: at.y, pin: true }); return; }
      if (at.y < 0 || at.y > D) { Object.assign(gp, { ax: lead.ax, ay: lead.ay, at: lead.i, l: lead.l, lead, deep: -1, cx: clamp(at.x, 0, W) }); rows[at.y < 0 ? 'T' : 'B'].push(gp); return; }
      others(gp, lead); moved.push({ gp, lead, at, pid }); return;
    }
    let lead = leadPatch(gp.pts, sideD);
    if (sideD(lead) <= REACH) { toCol(gp, lead); return; }
    const side = lead;
    lead = leadPatch(gp.pts, endD);
    if (endD(lead) <= REACH) { Object.assign(gp, { ax: lead.ax, ay: lead.ay, at: lead.i, l: lead.l, lead, deep: endD(lead) }); rows[lead.ay < D / 2 ? 'T' : 'B'].push(gp); return; }
    toCol(gp, side);   // deep in a large plan: still labelled at the edge, as asked, never back beside the plant
  };
  /* a patch's own label dragged off the plan into a margin joins the column (or row) there, in line with the species' labels,
     instead of sitting just where it was dropped */
  const PLM = new Map((S.g?.plantings || []).map(q => [q.id, q])), patches = [];
  for (const gp of groups.values()) {
    const pid = gp.pts[0].l?.pid; if (pid == null || gp.pts.length < 2) continue;
    const out = gp.pts.filter(q => { const pl = q.l?.plid && PLM.get(q.l.plid); if (!pl || pl.kx == null || pl.ky == null || pl.lhide || J['p' + pl.id] === 's' + pid) return false;
      const x = q.ax + pl.kx, y = q.ay + pl.ky; if (x >= 0 && x <= W && y >= 0 && y <= D) return false; q.to = { x, y }; return true; });
    if (!out.length) continue;
    if (out.length === gp.pts.length) out.splice(out.indexOf(gp.pts.reduce((b, q) => q.n > b.n ? q : b)), 1);   // the species keeps one patch for its own label
    gp.pts = gp.pts.filter(q => !out.includes(q));
    for (const q of out) {
      const e = { n: 1, pts: [q], jp: [], patch: true, ax: q.ax, ay: q.ay, at: q.i, l: q.l };
      if (q.to.x < 0 || q.to.x > W) Object.assign(e, { side: q.to.x < 0 ? 'L' : 'R', ay: q.to.y, pin: true, pts: [[q.ax, q.ay]] }), all.push(e);
      else { Object.assign(e, { lead: q, deep: -1, cx: clamp(q.to.x, 0, W) }); rows[q.to.y < 0 ? 'T' : 'B'].push(e); }
    }
  }
  /* a species' label dropped on another's is stacked with it (placed once the other's place is known) */
  const byPid = new Map(), stk = [];
  for (const gp of groups.values()) { gp.jp = []; const pid = gp.pts[0].l.pid; if (pid != null && !byPid.has(String(pid))) byPid.set(String(pid), gp); }
  for (const gp of groups.values()) {
    const pid = gp.pts[0].l.pid, r = pid != null && joinRoot('s' + pid), T = r && r !== 's' + pid ? byPid.get(r.slice(1)) : null;
    if (T && !LH[pid] && !LH[r.slice(1)]) stk.push([gp, T]); else place(gp);
  }
  /* a row along the top or bottom that is too full sends the species deepest in to the side columns */
  for (const r of ['T', 'B']) {
    const lo = r === 'B' ? Math.min(e.sbEnd || 0, W / 2) : 0, gap = NAME * 0.9, PT = planType();
    const wOf = gp => textW(plainText(qtyTxt(gp.l, gp.n)), gp.l.o.bold ? PT.bold : PT.name) * (gp.l.o.bold ? NUM : NAME) + gap;
    rows[r].sort((p, q) => p.deep - q.deep);
    while (rows[r].length && rows[r].reduce((t, gp) => t + wOf(gp), 0) > W - lo) { const gp = rows[r].pop(); gp.pts = gp.pts.filter(q => !Array.isArray(q)); toCol(gp, leadPatch(gp.pts, sideD)); }
  }
  for (const [gp, T] of stk) {
    const m = moved.find(x => x.gp === T);
    if (m) { const at = m.at, dd = q => Math.hypot(q.ax - at.x, q.ay - at.y), lead = gp.pts.reduce((b, q) => dd(q) < dd(b) ? q : b); others(gp, lead); (m.stack ||= []).push({ gp, lead, pid: gp.pts[0].l.pid }); continue; }
    if (all.includes(T)) { toCol(gp, leadPatch(gp.pts, sideD)); gp.under = T; continue; }   // next to it in its column
    const r = rows.T.includes(T) ? 'T' : rows.B.includes(T) ? 'B' : null;
    if (r) { const lead = leadPatch(gp.pts, endD); Object.assign(gp, { ax: lead.ax, ay: lead.ay, at: lead.i, l: lead.l, lead, deep: T.deep, cx: T.ax + 1e-6 * rows[r].length }); rows[r].push(gp); continue; }
    place(gp);   // the other is labelled on the plan: this one goes where it would anyway
  }
  all.push(...blocks);
  const slots = gp => gp.slots || 1, rowsOf = items => items.reduce((t, it) => t + slots(it), 0);
  const pitch0 = NAME * 1.42, top = -pad * 0.6, bot = D + pad * 0.6, cap = Math.max(1, Math.floor((bot - top) / pitch0));
  const side = c => all.filter(gp => gp.side === c);
  /* keep the two columns about even: if one side is full, the labels nearest the middle cross over */
  for (const [a, b] of [['L', 'R'], ['R', 'L']]) {
    const A = side(a).sort((p, q) => a === 'L' ? q.ax - p.ax : p.ax - q.ax);
    let over = A.length - cap, room = cap - side(b).length;
    for (const gp of A) { if (over <= 0 || room <= 0) break; if (gp.under || gp.pin) continue; gp.side = b; over--; room--; }
  }
  let ui = 0; for (const gp of all) if (gp.under) { gp.side = gp.under.side; gp.ay = gp.under.ay + 1e-6 * ++ui; }   // stacked labels sit just after the one they were dropped on
  const lines = [], boxes = [];   // boxes: what the side columns cover (labels and their lines), so ruler figures in the way can drop out
  /* both columns letter at one size: the fuller column sets it, so numbers on the left and right match */
  const kAll = Math.min(1, ...['L', 'R'].map(c => side(c)).filter(cs => cs.length).map(cs => (bot - top) / rowsOf(cs) / pitch0));
  for (const c of ['L', 'R']) {
    const col = side(c).sort((p, q) => p.ay - q.ay || p.ax - q.ax);
    if (!col.length) continue;
    const pitch = Math.min(pitch0, (bot - top) / rowsOf(col));
    /* pack the column: each label as near level with its plants as it can be, clusters spreading evenly about their middle */
    const cl = [];
    for (const gp of col) {
      cl.push({ items: [gp], y0: gp.ay - pitch / 2 });
      while (cl.length > 1) {
        const b = cl[cl.length - 1], a = cl[cl.length - 2];
        if (a.y0 + rowsOf(a.items) * pitch <= b.y0 + 1e-9) break;
        const items = [...a.items, ...b.items];
        let off = 0; cl.splice(-2, 2, { items, y0: items.reduce((t, it) => { const v = t + it.ay - pitch / 2 - off * pitch; off += slots(it); return v; }, 0) / items.length });
      }
    }
    let lo = top;
    for (const c2 of cl) { c2.y0 = Math.max(lo, c2.y0); lo = c2.y0 + rowsOf(c2.items) * pitch; }
    let hi = bot;
    for (let j = cl.length - 1; j >= 0; j--) { const c2 = cl[j]; c2.y0 = Math.min(c2.y0, hi - rowsOf(c2.items) * pitch); hi = c2.y0; }
    for (const c2 of cl) { let off = 0; c2.items.forEach(gp => {
      const l = gp.l, isN = !!l.o?.bold, size = (isN ? NUM : NAME) * Math.max(0.55, kAll), yc = c2.y0 + off * pitch + pitch / 2; off += slots(gp);
      const x = c === 'L' ? -gx : W + gx, sx = c === 'L' ? x + size * 0.3 : x - size * 0.3, edge = c === 'L' ? 0 : W;
      boxes.push(c === 'L' ? [-W * 2, x, yc - pitch / 2, yc - pitch / 2 + slots(gp) * pitch] : [x, W * 3, yc - pitch / 2, yc - pitch / 2 + slots(gp) * pitch]);
      if (gp.blk) out[gp.at] = gp.blk.draw(f(x), f(yc - pitch / 2), pitch, size, c === 'L' ? 'end' : 'start');
      else out[gp.at] = halo(f(x), f(yc + size * 0.34), f(size), qtyTxt(l, gp.n), { ...l.o, anchor: c === 'L' ? 'end' : 'start', ...skey(l, gp) });
      for (const [ax, ay] of [...gp.pts, ...gp.jp]) {
        const dy = ay - yc, ad = Math.abs(dy), sg = Math.sign(dy);
        const xk = c === 'L' ? Math.max(edge, ax - ad) : Math.min(edge, ax + ad), run = Math.abs(ax - xk);
        const pts = [[sx, yc], [xk, yc], [ax, yc + sg * run], [ax, ay]].filter((q, i, A) => !i || Math.hypot(q[0] - A[i - 1][0], q[1] - A[i - 1][1]) > 1e-6);
        for (let i = 1; i < pts.length; i++) boxes.push([Math.min(pts[i - 1][0], pts[i][0]), Math.max(pts[i - 1][0], pts[i][0]), Math.min(pts[i - 1][1], pts[i][1]), Math.max(pts[i - 1][1], pts[i][1])]);
        lines.push(`M${pts.map(q => f(q[0]) + ' ' + f(q[1])).join('L')}`);
        lines.push(`M${f(ax)} ${f(ay)}m${f(-fs * 0.1)} 0a${f(fs * 0.1)} ${f(fs * 0.1)} 0 1 0 ${f(fs * 0.2)} 0a${f(fs * 0.1)} ${f(fs * 0.1)} 0 1 0 ${f(-fs * 0.2)} 0`);
      }
    }); }
  }
  /* the rows along the top and bottom: each label as near above (or below) its plants as it can be, within the plan's width
     (clear of the scale bar along the bottom); if a row is full, the species deepest in go on the plan instead */
  for (const r of ['T', 'B']) {
    const lo = r === 'B' ? Math.min(e.sbEnd || 0, W / 2) : 0, hi = W, gap = NAME * 0.9, PT = planType();
    let row = rows[r].map(gp => { const size = gp.l.o.bold ? NUM : NAME, txt = qtyTxt(gp.l, gp.n); return { gp, size, txt, w: textW(plainText(txt), gp.l.o.bold ? PT.bold : PT.name) * size + gap, c: gp.cx ?? gp.ax }; });
    row.sort((p, q) => p.gp.deep - q.gp.deep);
    while (row.reduce((t, it) => t + it.w, 0) > hi - lo && row.length) { const it = row.pop(); onPlan(it.gp); }
    row.sort((p, q) => p.c - q.c);
    const cl = [];
    for (const it of row) {
      cl.push({ items: [it], x0: it.c - it.w / 2, w: it.w });
      while (cl.length > 1) {
        const b = cl[cl.length - 1], a = cl[cl.length - 2];
        if (a.x0 + a.w <= b.x0 + 1e-9) break;
        const items = [...a.items, ...b.items];
        let off = 0; const x0 = items.reduce((t, q) => { const v = q.c - q.w / 2 - off; off += q.w; return t + v; }, 0) / items.length;
        cl.splice(-2, 2, { items, x0, w: a.w + b.w });
      }
    }
    let L = lo; for (const c2 of cl) { c2.x0 = Math.max(L, c2.x0); L = c2.x0 + c2.w; }
    let R = hi; for (let j = cl.length - 1; j >= 0; j--) { const c2 = cl[j]; c2.x0 = Math.min(c2.x0, R - c2.w); R = c2.x0; }
    for (const c2 of cl) {
      let x = c2.x0;
      for (const { gp, size, txt, w } of c2.items) {
        const cx = x + w / 2, yb = r === 'T' ? -fs * 2.4 : D + fs * 1.5; x += w;
        out[gp.at] = halo(f(cx), f(yb), f(size), txt, { ...gp.l.o, anchor: 'middle', ...skey(gp.l, gp) });
        const sy = r === 'T' ? yb + size * 0.3 : yb - size * 0.95;
        others(gp, gp.lead);
        for (const [ax, ay] of [[gp.ax, gp.ay], ...gp.jp]) {
          const ad = Math.abs(ax - cx), sg = Math.sign(ax - cx);
          const yk = r === 'T' ? Math.max(0, ay - ad) : Math.min(D, ay + ad), run = Math.abs(ay - yk);
          const pts = [[cx, sy], [cx, yk], [cx + sg * run, ay], [ax, ay]].filter((q, i, A) => !i || Math.hypot(q[0] - A[i - 1][0], q[1] - A[i - 1][1]) > 1e-6);
          lines.push(`M${pts.map(q => f(q[0]) + ' ' + f(q[1])).join('L')}`);
          lines.push(`M${f(ax)} ${f(ay)}m${f(-fs * 0.1)} 0a${f(fs * 0.1)} ${f(fs * 0.1)} 0 1 0 ${f(fs * 0.2)} 0a${f(fs * 0.1)} ${f(fs * 0.1)} 0 1 0 ${f(-fs * 0.2)} 0`);
        }
      }
    }
  }
  const PT = planType(), obst = [];
  const drawAt = (gp, lead, pid, x0, y0) => {
    const l = lead.l, isN = !!l.o.bold, size = isN ? NUM : NAME, txt = qtyTxt(l, gp.n), w = textW(plainText(txt), isN ? PT.bold : PT.name) * size, ex = e.ex || 0;
    const x = clamp(x0, -pad - ex + w / 2, W + pad + ex - w / 2), y = clamp(y0, -pad + size, D + pad);   // never off the sheet
    out[lead.i] = halo(f(x), f(y), f(size), txt, { ...l.o, anchor: 'middle', key: 's' + pid, plid: l.plid, ax: lead.ax, ay: lead.ay });
    obst.push({ x, y, size, w: w * 1.04, h: size * 1.2 });
    for (const [ax, ay] of [[lead.ax, lead.ay], ...gp.jp]) {
      const cy = y - size * 0.34, hw = w / 2 + size * 0.3, adx = Math.abs(ax - x), ady = Math.abs(ay - cy);
      if (adx < hw && ady < size * 0.9) continue;   // sitting on its own plants: no line needed
      const hFirst = adx - hw > ady, sx = hFirst ? x + Math.sign(ax - x) * hw : x, sy = hFirst ? cy : ay > cy ? y + size * 0.3 : y - size * 0.95;
      lines.push(metroPath(sx, sy, ax, ay, hFirst, f));
      lines.push(`M${f(ax)} ${f(ay)}m${f(-fs * 0.1)} 0a${f(fs * 0.1)} ${f(fs * 0.1)} 0 1 0 ${f(fs * 0.2)} 0a${f(fs * 0.1)} ${f(fs * 0.1)} 0 1 0 ${f(-fs * 0.2)} 0`);
    }
    return { x, y, size };
  };
  for (const { gp, lead, at, pid, stack } of moved) {   // a dragged label, and any stacked under it, a line apart
    let { x, y, size } = drawAt(gp, lead, pid, at.x, at.y);
    for (const st of stack || []) { const sz = st.lead.l.o.bold ? NUM : NAME; ({ y, size } = drawAt(st.gp, st.lead, st.pid, x, y + Math.max(size, sz) * 1.3)); }
  }
  const sans = PT.sans, dots = lines.filter(d => d.includes('a')).join('');
  return { out, extra, inner, boxes, moved: obst, wires: lines.filter(d => !d.includes('a')), lines: lines.length ? `<g class="leaders" opacity="${sans ? 0.8 : 0.65}" pointer-events="none"><path d="${lines.filter(d => !d.includes('a')).join('')}" fill="none" style="stroke:var(--label)" stroke-width="${sans ? 0.7 : 0.8}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${sans ? `<path d="${dots}" fill="none" style="stroke:var(--panel)" stroke-width="2" vector-effect="non-scaling-stroke"/>` : ''}<path d="${dots}" style="fill:var(--label)"/></g>` : '' };
}
/* a leader line like a metro map: straight, then at 45°, then straight, from (sx, sy) to (ax, ay); across first or down first */
function metroPts(sx, sy, ax, ay, hFirst) {
  const dx = ax - sx, dy = ay - sy, r = Math.min(Math.abs(dx), Math.abs(dy)), gx = Math.sign(dx), gy = Math.sign(dy);
  return (hFirst ? [[sx, sy], [ax - gx * r, sy], [ax, sy + gy * r], [ax, ay]] : [[sx, sy], [sx, ay - gy * r], [sx + gx * r, ay], [ax, ay]])
    .filter((q, i, A) => !i || Math.hypot(q[0] - A[i - 1][0], q[1] - A[i - 1][1]) > 1e-6);
}
function metroPath(sx, sy, ax, ay, hFirst, f) {
  return `M${metroPts(sx, sy, ax, ay, hFirst).map(q => f(q[0]) + ' ' + f(q[1])).join('L')}`;
}
/* a metro leader from the edge of a label's box (centre cx, cy; half-sizes hw, hh) to a plant at (ax, ay): out of the
   box's side when the plant lies more across than up or down, else out of its top or bottom; the last leg stops trim
   short of the plant (its ring). '' when the plant sits under the box */
function metroLead(ax, ay, cx, cy, hw, hh, f, trim = 0) {
  const adx = Math.abs(ax - cx), ady = Math.abs(ay - cy);
  if (adx < hw && ady < hh) return '';
  const hFirst = adx - hw > ady, sx = hFirst ? cx + Math.sign(ax - cx) * hw : cx, sy = hFirst ? cy : cy + Math.sign(ay - cy) * hh;
  const pts = metroPts(sx, sy, ax, ay, hFirst);
  if (trim > 0 && pts.length > 1) {
    const a = pts[pts.length - 2], b = pts[pts.length - 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len > trim) pts[pts.length - 1] = [b[0] - (b[0] - a[0]) / len * trim, b[1] - (b[1] - a[1]) / len * trim];
    else pts.pop();
  }
  return pts.length > 1 ? `M${pts.map(q => f(q[0]) + ' ' + f(q[1])).join('L')}` : '';
}
const leadPath = (d, op, w) => d ? `<path class="lead" d="${d}" fill="none" style="stroke:var(--label)" stroke-opacity="${op}" stroke-width="${w}" stroke-linejoin="round" vector-effect="non-scaling-stroke" pointer-events="none"/>` : '';
/* place labels on the plan so none overlap: each keeps its spot if it can, else the nearest free spot, with a fine
   leader line back to its plant if it moved far; returns the markup for each, in the order given */
/* a label's text as it reads, without markup or entities, for measuring */
const plainText = t => String(t ?? '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&\w+;/g, 'x');
/* the spots tried round a label that clashes: nine rings, 8 more spots on each ring out (sin, cos, ring) */
const RINGS = []; for (let r = 1; r <= 9; r++) for (let a = 0; a < 8 * r; a++) { const t = a / (8 * r) * Math.PI * 2; RINGS.push([Math.sin(t), Math.cos(t), r]); }
function placeOnPlan(LBL, halo, ls, wires = []) {
  const out = new Array(LBL.length);
  if (!LBL.length) return out;
  const PT = planType(), wk = planWk(), pW = num(S.g.width), pD = num(S.g.depth), reach = Math.max(pW, pD) * 0.08;
  const size = l => {
    if (l.w != null) return { w: l.w, h: l.h ?? l.size * 1.2 };
    if (l.len == null && !l.wk && l.txt) return { w: Math.max(textW(plainText(l.txt), l.o.bold ? PT.bold : PT.name), 0.3) * l.size * 1.04, h: l.size * 1.2 };
    const n = l.len ?? plainText(l.txt).length; return { w: Math.max(1, n) * l.size * (l.wk || 0.52) * wk, h: l.size * 1.2 };
  };
  const cell = Math.max(ls, 1e-6) * 2.5, H = new Map(), gap = ls * 0.16;
  const cells = (b, f) => { const j0 = Math.floor(b.y0 / cell), j1 = Math.floor(b.y1 / cell); for (let i = Math.floor(b.x0 / cell), i1 = Math.floor(b.x1 / cell); i <= i1; i++) for (let j = j0; j <= j1; j++) f(i * 1048576 + j); };   // numeric cell keys: no string per lookup
  const clash = b => { let hit = false; cells(b, k => { if (!hit) for (const o of H.get(k) || []) if (b.x0 < o.x1 + gap && o.x0 < b.x1 + gap && b.y0 < o.y1 + gap && o.y0 < b.y1 + gap) { hit = true; break; } }); return hit; };
  const overlap = b => { let a = 0; const seen = new Set(); cells(b, k => { for (const o of H.get(k) || []) if (!seen.has(o)) { seen.add(o); a += Math.max(0, Math.min(b.x1, o.x1 + gap) - Math.max(b.x0, o.x0 - gap)) * Math.max(0, Math.min(b.y1, o.y1 + gap) - Math.max(b.y0, o.y0 - gap)); } }); return a; };
  const keep = (b, G = H) => cells(b, k => { if (!G.has(k)) G.set(k, []); G.get(k).push(b); });
  /* leader lines: only bed and area names keep off them (a name with a line through it reads badly); cut into short pieces
     so a diagonal run blocks only the strip it crosses */
  const WH = new Map(), wireHit = b => { let hit = false; cells(b, k => { if (!hit) for (const o of WH.get(k) || []) if (b.x0 < o.x1 && o.x0 < b.x1 && b.y0 < o.y1 && o.y0 < b.y1) { hit = true; break; } }); return hit; };
  for (const d of wires) {
    const P = (d.match(/-?[\d.]+/g) || []).map(Number);
    for (let i = 2; i + 1 < P.length; i += 2) {
      const [x0, y0, x1, y1] = [P[i - 2], P[i - 1], P[i], P[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / Math.max(ls, 1e-6)));
      for (let j = 0; j < n; j++) { const a = j / n, c = (j + 1) / n; keep({ x0: Math.min(x0 + (x1 - x0) * a, x0 + (x1 - x0) * c), x1: Math.max(x0 + (x1 - x0) * a, x0 + (x1 - x0) * c), y0: Math.min(y0 + (y1 - y0) * a, y0 + (y1 - y0) * c), y1: Math.max(y0 + (y1 - y0) * a, y0 + (y1 - y0) * c) }, WH); }
    }
  }
  const boxAt = (l, x, y, d) => ({ x0: x - d.w / 2, x1: x + d.w / 2, y0: y - l.size * 0.9, y1: y - l.size * 0.9 + d.h });
  const order = LBL.map((l, i) => i).sort((a, b) => (LBL[b].fixed - LBL[a].fixed) || (LBL[b].pri - LBL[a].pri) || (LBL[a].y - LBL[b].y) || (LBL[a].x - LBL[b].x));
  /* a label with others stacked on it (see planJoin) is placed as one block, its stacked lines under it */
  const block = l => { const d = size(l), st = (l.stack || []).filter(m => !m.merged).map(size); return st.length ? { w: Math.max(d.w, ...st.map(q => q.w)), h: d.h + st.reduce((t, q) => t + q.h, 0) } : d; };
  const f = v => +v.toFixed(3);
  const leadTo = (ax, ay, cx, cy, hw, hh, op = 0.55) => {   // a leader line from a plant to the edge of a label's box
    return leadPath(metroLead(ax, ay, cx, cy, hw, hh, f), op, 0.8);
  };
  for (const i of order) {
    if (LBL[i].joined) { out[i] = ''; continue; }   // drawn with the label it was dropped on
    const l = LBL[i], d = block(l);
    let x = l.x, y = l.y, b = boxAt(l, x, y, d);
    /* a bed name crossed by a leader line slides a little along its line to a clear gap; with no gap close by it stays put */
    if (l.raw && !l.fixed && WH.size && wireHit(b)) {
      const step = d.h * 0.4, lim = d.w * 0.6;
      for (let k = 1; k * step <= lim; k++) {
        const c = [k, -k].map(s => boxAt(l, l.x + s * step, l.y, d)).find(c => !clash(c) && !wireHit(c));
        if (c) { x = (c.x0 + c.x1) / 2; b = c; break; }
      }
    }
    const blocked = clash;
    /* on a print a name moved aside stays near the plot: pushed far out by a crowd, it would widen the picture, shrink
       every name in it, and the lettering correction would push it further still */
    const nearPlot = c => !S.print || (c.x0 >= -reach && c.x1 <= pW + reach && c.y0 >= -reach && c.y1 <= pD + reach);
    if (!l.fixed && x === l.x && blocked(b)) {
      const tries = [], sx = d.w * 0.55 + d.h * 0.3, sy = d.h;
      for (const [s, c, r] of RINGS) tries.push([s * r * sx, -c * r * sy, (s * r * sx / d.w) ** 2 + (c * r * sy / d.h) ** 2]);
      tries.sort((p, q) => p[2] - q[2]);   // nearest first, measured in label widths and heights
      let found = false;
      for (const [dx, dy] of tries) { const c = boxAt(l, l.x + dx, l.y + dy, d); if (!blocked(c) && nearPlot(c)) { x = l.x + dx; y = l.y + dy; b = c; found = true; break; } }
      if (!found) {   // nowhere clear nearby: the spot (in the nearer half of the search) where it covers the least of the others
        let least = overlap(b);
        for (const [dx, dy] of tries.slice(0, tries.length / 2)) { const c = boxAt(l, l.x + dx, l.y + dy, d); if (!nearPlot(c)) continue; const o = overlap(c); if (o < least - 1e-9) { least = o; x = l.x + dx; y = l.y + dy; b = c; } }
      }
    }
    if (!(S.drag?.lbl && S.drag.moved && l.o?.key === S.drag.key)) keep(b);   // the label being dragged pushes no others aside, so the one it will join stays put
    if (l.raw) { const dx = +(x - l.x).toFixed(3), dy = +(y - l.y).toFixed(3); out[i] = dx || dy ? `<g transform="translate(${dx} ${dy})">${l.raw}</g>` : l.raw; continue; }
    let s = '';
    const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, dx = cx - l.ax, dy = cy - l.ay, dist = Math.hypot(dx, dy);
    const far = l.forceLead ? dist > d.h * 0.9 : (x !== l.x || y !== l.y) && Math.hypot(x - l.x, y - l.y) > d.h * 0.9;
    if (!l.noLeader && far && dist > 1e-6) {   // a leader line from the plant to the label's edge
      s += leadPath(metroLead(l.ax, l.ay, cx, cy, d.w / 2 + l.size * 0.15, d.h / 2 + l.size * 0.1, f), 0.55, 0.8);
    }
    out[i] = s + halo(f(x), f(y), l.size, l.txt, l.o);
    if (l.stack) {   // each plant joined to this label keeps a line to it: the same plant's to this line, another's to its own line below
      const d0 = size(l), hw = d0.w / 2 + l.size * 0.15, hh = d0.h / 2 + l.size * 0.1, cy0 = y - l.size * 0.9 + d0.h / 2;
      let yb = y - l.size * 0.9 + d0.h, add = '';
      for (const m of l.stack) {
        if (m.merged) { add += leadTo(m.ax, m.ay, x, cy0, hw, hh); continue; }
        const dm = size(m); yb += dm.h;
        add += leadTo(m.ax, m.ay, x, yb - dm.h / 2, dm.w / 2 + m.size * 0.15, dm.h / 2 + m.size * 0.1) + halo(f(x), f(yb - dm.h + m.size * 0.9), m.size, m.txt, m.o);
      }
      out[i] = add + out[i];
    }
  }
  return out;
}
const rlBox = (x0, x1, y0, y1) => `data-rl="${[x0, x1, y0, y1].map(v => +v.toFixed(3)).join(' ')}"`;   // a ruler figure's rough outline
function spreadLabels(html, LBL, halo, ls, pr, edge) {
  if (edge && LBL.length) {
    const r = edgeLayout(LBL, halo, edge);
    /* a species' other patches: its code, small, in the middle of each, kept clear of one another */
    const cs = edge.NAME, plm = new Map((S.g?.plantings || []).map(q => [q.id, q])), codes = r.extra.filter(x => !plm.get(x.plid)?.lhide);
    const small = codes.map(x => { const q = plm.get(x.plid), mv = q?.kx != null && q?.ky != null, o = x.plid ? { key: 'p' + x.plid, plid: x.plid, ax: x.ax, ay: x.ay } : {};
      return { x: x.ax + (mv ? q.kx : 0), y: x.ay + (mv ? q.ky : cs * 0.34), size: cs, txt: x.txt, o, ax: x.ax, ay: x.ay, fixed: mv, forceLead: mv, pri: 0 }; });   // a code dragged by hand stays put, with a line back to its plants
    const held = (r.moved || []).map(m => ({ ...m, raw: ' ', fixed: true, pri: 2000, ax: m.x, ay: m.y, noLeader: true }));   // labels dragged into place: the rest keep clear of them
    /* and the species labelled on the plan, in full, placed first so their codes keep clear of them */
    const full = r.inner.map(({ l, txt }) => { const size = l.o.bold ? edge.NUM : edge.NAME; return { ...l, o: { ...l.o, key: l.pid != null ? 's' + l.pid : undefined, plid: l.plid, ax: l.ax, ay: l.ay }, txt, len: undefined, size, x: l.ax, y: l.ay + size * 0.34, pri: (l.pri || 0) + 1 }; });
    const areas = LBL.map((l, i) => ({ l, i })).filter(x => x.l.raw), idx = [...areas, ...r.inner, ...codes, ...held.map(() => ({ i: -1 }))].map(x => x.i);
    placeOnPlan([...areas.map(x => x.l), ...full, ...small, ...held], halo, ls, r.wires).forEach((m, j) => { if (idx[j] >= 0) r.out[idx[j]] = m; });
    /* a ruler figure that a side label or its line runs through is left out; the rest of the ruler and the scale bar still give the size */
    html = html.replace(/<text data-rl="([-\d.e ]+)"[^>]*>[^<]*<\/text>/g, (t, bb) => { const [x0, x1, y0, y1] = bb.split(' ').map(Number); return r.boxes.some(b => b[0] < x1 && b[1] > x0 && b[2] < y1 && b[3] > y0) ? '' : t; });
    return html.replace('\u0002', r.lines).replace(/\u0001(\d+)\u0001/g, (_, n) => r.out[n] ?? '');
  }
  html = html.replace('\u0002', '');
  if (!LBL.length) return html;
  planJoin(LBL);
  const out = placeOnPlan(LBL, halo, ls);
  return html.replace(/\u0001(\d+)\u0001/g, (_, n) => out[n] ?? '');
}
/* the north arrow sits just after the scale bar under the plan, where the bottom row of labels already keeps clear and no
   canopy or leader line reaches; sized to the margin so the N, wherever it turns, stays clear of the plan's edge */
const planInfo = (W, D) => `Plot ${+W.toFixed(1)} × ${+D.toFixed(1)} m   ·   ${fitScaleText()}`;
/* the scale bar's length in metres: a booklet picture's is long enough to see on the page, about a twelfth of the site */
const scaleBarM = M => (S.print?.cells || M > 20 ? [2, 5, 10, 20, 50, 100].find(v => v >= Math.max(M / 12, S.print?.cells ? 0 : 5)) : 2) || 200;   // a round length about a twelfth of the plot: 2 m or 5 m on a small garden, longer on a big site
function northAt(W, D, pad, fs) {
  const M = Math.max(W, D), sb = scaleBarM(M), sy = D + pad * 0.55, cells = !!S.print?.cells;
  /* the arrow and its N sit centred on the scale bar's line, sized to stay clear of the map above and the page edge below */
  const h = Math.min(sy - D, D + pad - sy) - fs * 0.2;
  const u = Math.max(fs * 0.4, Math.min(fs * 0.85, cells ? (2 * h - 1.21 * fs) / 1.7 : h / 1.46));
  const nfs = cells ? Math.max(u * 0.9, fs * 0.9) : u * 0.9;
  /* on screen it also keeps clear of the plot size and print scale written under the scale bar */
  const info = S.print ? 0 : planInfo(W, D).replace(/\s+/g, " ").length * fs * 0.8 * 0.6 + fs * 0.5;   // allows for a wider fallback font
  const nx = Math.max(sb + fs * (2.4 + String(sb).length * 0.5) + u * (S.print ? 0.6 : 2.3), info + u * 2.6)   /* just past the scale bar's "20 m" */, ny = sy + (0.3 * u + 1.34 * nfs) / 2;
  return { nx, ny, u, nfs, end: nx + u * 2.4 };
}
function renderMapSoon() { if (rafPending) return; rafPending = true; requestAnimationFrame(() => { rafPending = false; renderMap(); }); }
const PHGREY = '#9C9A94';   // plants of the phases not being viewed
function renderMap() {
  renderPhaseStrip();
  const g = S.g;
  if (!g) { svg.innerHTML = ''; return; }
  svg.classList.toggle('over-photo', !S.print && aerialOn());
  if (!S.drag && beds().some(b => !Number.isFinite(b.ox))) settleBeds();
  const W = g.width, D = g.depth, M = Math.max(W, D);
  const pr = S.print, showScale = S.prefs.showScale || !!pr?.sheet;
  let pad = pr?.pad ?? M * 0.07;
  /* a label with a halo in the sheet colour; the print version draws the halo as its own layer, which PDFs need */
  const PT = planType(), PV = phaseView(), phS = x => phaseState(x, PV);
  const halo = (x, y, size, txt, o = {}) => {
    const base = `x="${x}" y="${y}" font-size="${size}" text-anchor="${o.anchor || 'middle'}"`, fw = `font-weight:${o.bold ? PT.bold : PT.name}`;
    const body = PT.sans ? String(txt).replace(/^(\d+) /, `<tspan style="font-weight:${PT.num}">$1</tspan> `) : txt;
    /* on screen, a plant label can be grabbed and moved (o.key says which label it is: 's' + species, 'p' + planting, or 'a' + area) */
    const lk = o.key && !pr ? ` data-kind="lbl" data-lk="${esc(o.key)}"${o.plid ? ` data-plid="${esc(o.plid)}"` : ''}${o.ax != null ? ` data-ax="${+(+o.ax).toFixed(3)}" data-ay="${+(+o.ay).toFixed(3)}"` : ''}` : '';
    return `<text ${base}${lk} style="fill:var(--label);${fw}" pointer-events="${o.live ? 'auto' : 'none'}">${body}</text>`;   // plain lettering, no outline
  };
  /* plant and bed labels are gathered as the plan is drawn and spread apart at the end so none overlap.
     m.ax/m.ay is what the label belongs to (a leader line runs back to it if the label had to move far);
     m.fixed keeps a label where it is (one the designer dragged); m.pri decides who keeps their spot first */
  const LBL = [];
  const tag = (x, y, size, txt, o = {}, m = {}) => { LBL.push({ x, y, size, txt, o, ax: m.ax ?? x, ay: m.ay ?? y, fixed: !!m.fixed, pri: m.pri || 0, raw: m.raw, wk: m.wk, len: m.len, w: m.w, h: m.h, noLeader: m.noLeader, pid: m.pid, n: m.n, name: m.name, plid: m.plid, blk: m.blk }); return `\u0001${LBL.length - 1}\u0001`; };
  let px = (M / 900) / S.zoom;
  if (S.cx == null) { S.cx = W / 2; S.cy = D / 2; }
  S.cx = clamp(S.cx, -pad, W + pad); S.cy = clamp(S.cy, -pad, D + pad);
  /* plant labels are lettering on the drawing, as on paper: a fixed size on the ground (a 55th of the plot's longer side, times
     the label size), so zooming in enlarges them and zooming out shrinks them. Once a name would be under 5 px on screen it
     can't be read, so the labels (and their edge columns) are left off until you zoom in. The rulers and scale figures stay one
     size on screen. Prints keep their own sizes. */
  let fs = pr?.fs ?? M / 55 / S.zoom;
  const fs0 = pr ? fs : M / 55;
  let lfs = fs0;
  labelsTiny = false;
  if (!pr) { const bb = svg.getBoundingClientRect(); if (bb.width > 0 && bb.height > 0) {
    const mpp = Math.max((W + pad * 2) / S.zoom / bb.width, (D + pad * 2) / S.zoom / bb.height);   // metres a screen pixel, near enough
    labelsTiny = lfs * 0.68 * num(S.prefs.labelSize, 1) / mpp < 5; } }
  /* (pr.tk: the booklet's text size over 10 pt; its floors shrink with it, as the sheet's lettering does)
     a booklet picture is told the space it will fill on the page (pr.cells, in px of an A4 sheet 1123 px wide, so 0.75 pt a px),
     and its lettering is settled so the smallest prints at 11.2 px, a little over 8 pt, however big the site: the plant labels
     (names at 0.68 of the label size, an area's plant count at 0.62) and the edge figures (0.9 of fs) each on their own. The
     margin round the plot stays as drawn (printBox takes in any figure past it). The biggest cell wins: the page takes whichever way up draws it larger. */
  if (pr?.cells) {
    const T = 11.2 * (pr.fix || 1), lsz = num(S.prefs.labelSize, 1), minL = (beds().some(b => listTotal(b)) ? 0.62 : 0.68) * lsz, fs1 = fs, pad1 = pad;
    /* names in a column down each side print at 8 pt whatever the scale, so each column takes a fixed width of the page.
       As the two near the cell's whole width the plan shrinks towards nothing (past it, no size fits and the sizes run away), so
       once they would take more than two thirds of the widest cell the names go on the plan instead, as on a scaled sheet */
    if (edgeLabels() && 2 * edgeEx(1, 0, false) * T * (pr.ls || 1) / minL > Math.max(...pr.cells.map(([cw]) => cw)) * 2 / 3) pr.noEdge = true;
    for (let i = 0; i < 5; i++) {
      const e = edgeEx(lfs, pad, false), pp = Math.min(...pr.cells.map(([cw, ch]) => Math.max((W + pad * 2 + e * 2) / cw, (D + pad * 2 + fs * 3) / ch)));
      lfs = Math.max(fs0 * (pr.tk || 1) * Math.min(1, pr.ls || 1), T * (pr.ls || 1) * pp / minL); fs = Math.max(fs1 * (pr.tk || 1) * Math.min(1, pr.fz || 1), T * (pr.fz || 1) * pp / 0.9);   // the booklet's own name and figure sizes
    }
  }
  const ex = edgeEx(lfs, pad, false), vw = (W + pad * 2 + ex * 2) / S.zoom, vh = (D + pad * 2) / S.zoom;
  svg.setAttribute('viewBox', `${S.cx - vw / 2} ${S.cy - vh / 2} ${vw} ${vh}`);
  /* metres per screen pixel; a print is drawn as though the plan were 1000 pixels across (see vectorise), whatever size
     the hidden map happens to be on screen, which would make the centre crosses and other marks metres long */
  if (pr) px = vw / 1000; else { const k = svg.getScreenCTM()?.a; if (k > 0) px = 1 / k; }
  $('zoomLbl').textContent = Math.round(S.zoom * 100) + '%';
  const u = g.underlay, showUl = u && !S.ulHidden && ulUrl(u);
  const parts = [];
  parts.push(`<rect x="0" y="0" width="${W}" height="${D}" style="fill:var(--ground)"/>`);
  if (aerialOn()) parts.push(aerialLayer(W, D, pad, px, pr));
  if (showUl) parts.push(`<clipPath id="ulclip"><rect x="0" y="0" width="${W}" height="${D}"/></clipPath><image class="ul" clip-path="url(#ulclip)" href="${esc(ulUrl(u))}" x="${num(u.ox, 0)}" y="${num(u.oy, 0)}" width="${u.natW * u.mPerPx}" height="${u.natH * u.mPerPx}" preserveAspectRatio="none" opacity="${num(u.opacity, 0.6)}" pointer-events="none"/>`);
  // grid
  const step = S.prefs.gridStep === 'auto' ? (M > 30 ? 5 : 1) : num(S.prefs.gridStep, 1);
  const gop = ({ faint: 0.35, normal: 0.6, strong: 1 }[S.prefs.gridStrength] ?? 0.6) * (showUl ? 0.35 : aerialOn() ? 0.5 : 1), maj = v => Math.abs(v / 5 - Math.round(v / 5)) < 1e-6;
  if (S.prefs.showGrid) for (let x = step; x < W - 1e-6; x += step) parts.push(`<line x1="${x}" y1="0" x2="${x}" y2="${D}" style="stroke:var(${maj(x) ? '--grid-major' : '--grid'})" stroke-opacity="${gop}" stroke-width="1" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  if (S.prefs.showGrid) for (let y = step; y < D - 1e-6; y += step) parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" style="stroke:var(${maj(y) ? '--grid-major' : '--grid'})" stroke-opacity="${gop}" stroke-width="1" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  const lab = [1, 2, 5, 10, 20, 50, 100, 200].find(st => st >= M / 14 && (pr ? st >= fs * 3.2 : st / px >= 38)) || 500;   // never closer than about 38 px, nor more than 14 or so along a side
  if (S.prefs.showRulers) for (let x = 0; x <= W + 1e-6; x += lab) parts.push(`<text ${rlBox(x - String(x).length * fs * 0.26, x + String(x).length * fs * 0.26, -fs * 1.45, -fs * 0.55)} x="${x}" y="${-fs * 0.7}" font-size="${fs * 0.9}" text-anchor="middle" style="fill:var(--muted)" pointer-events="none">${x}</text>`);
  if (S.prefs.showRulers) for (let y = lab; y <= D + 1e-6; y += lab) parts.push(`<text ${rlBox(-fs * 0.6 - String(y).length * fs * 0.52, -fs * 0.5, y - fs * 0.45, y + fs * 0.45)} x="${-fs * 0.6}" y="${y + fs * 0.3}" font-size="${fs * 0.9}" text-anchor="end" style="fill:var(--muted)" pointer-events="none">${y}</text>`);
  if (S.prefs.showRulers) parts.push(`<text ${rlBox(W + fs * 1.1, W + fs * 2.2, -fs * 1.45, -fs * 0.55)} x="${W}" y="${-fs * 0.7}" dx="${fs * 1.2}" font-size="${fs * 0.9}" style="fill:var(--muted)" pointer-events="none">m</text>`);
  const ls = lfs * num(S.prefs.labelSize, 1), showL = S.prefs.showLabels && !(labelsTiny && !pr);
  const NAME = ls * 0.68, NUM = NAME;   // every plant label on the plan, name, number or code, is one size
  if (aerialOn()) {   // the photo's credit in its bottom corner, on a pale strip, as maps do, so the row under the plan stays clear for the scale bar and north arrow
    const cf = fs * 0.5, cw = ESRI_ATTR.length * cf * 0.47 + cf * 0.8;
    parts.push(`<g pointer-events="none"><rect x="${W - cw}" y="${D - cf * 1.5}" width="${cw}" height="${cf * 1.5}" style="fill:var(--panel)" fill-opacity="0.8"/><text x="${W - cf * 0.4}" y="${D - cf * 0.42}" font-size="${cf}" text-anchor="end" style="fill:var(--ink)">${esc(ESRI_ATTR)}</text></g>`);
  }
  if (S.sun.on && !pr) parts.push(sunLayer(W, D, M, pad, fs, px, halo));
  {
    const edit = S.tool === 'bed' && !pr;
    for (const b of beds()) {
      const d = bedPath(b), sel = edit && S.bedSel === b.id;
      parts.push(`<clipPath id="bedclip-${b.id}"><path d="${d}"/></clipPath>`);
      if (!plantable(b)) continue;   // buildings, paths and water are drawn over the planting, further on
      if (b.wood) {   // existing woodland: its plain outline and a light canopy tone
        parts.push(`<g data-kind="bed" data-id="${b.id}"${edit ? ' style="cursor:move"' : ' pointer-events="none"'}><path d="${d}" style="fill:${bedFill(b)};stroke:${sel ? 'var(--accent)' : 'var(--ink)'}" fill-opacity="0.36" stroke-width="${sel ? 2.5 : 1.2}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></g>`); continue; }
      parts.push(`<g data-kind="bed" data-id="${b.id}"${edit ? ' style="cursor:move"' : ' pointer-events="none"'}><path d="${d}" style="fill:${bedFill(b)};stroke:${sel ? 'var(--accent)' : 'var(--ink)'}" fill-opacity="${b.color ? 0.4 : 0.55}" stroke-width="${sel ? 2.5 : 1.8}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></g>`);
    }
  }
  ensureColours();
  const defs = new Map(), patT = +Math.max(0.03, Math.min(0.08, px * 7)).toFixed(4);
  /* how a plant looks on the plan, the same for every kind: its species colour and pattern (or its season colour),
     with a dashed edge for existing trees and shrubs */
  const look = (p, se) => { if (se) return { fill: se.col || 'var(--muted)', op: se.op, line: 'var(--muted)', dash: false }; const f = spFill(p); return { ...f, dash: !!p?.existing && !onGrid(p) }; };
  const spFill = p => { const st = speciesStyle(p); if (st.pat === 'solid') return { fill: st.col, op: S.print ? 0.82 : 0.65, line: st.col, edge: strokeOf(st.col) }; /* stronger in the presentation, where colour has to carry the plan */ const id = 'pat-' + String(p.id).replace(/[^\w-]/g, ''); if (!defs.has(id)) defs.set(id, patternDef(id, st.col, st.pat, patT)); return { fill: `url(#${id})`, op: 1, line: st.col, edge: strokeOf(st.col) }; };
  /* touching plants of one species (on the grid, or shrubs and trees whose canopies meet) form a block that is labelled once */
  let blockLab = null; const driftSets = [];   // runs of one shrub or tree, joined by a fine line through their centres
  {
    blockLab = new Map(); const by = new Map(), rows = new Map(), BM = S.blockMem = new Map();
    /* a block's label stays on the plant that holds it: one dragged by hand, then one stacked on another label, then one
       others are stacked on; so a block that grows, shrinks or shifts keeps its stack instead of the label moving to another plant */
    const LJ = g.labelJoin || {}, LT = new Set(Object.values(LJ)), hold = q => q.lx != null ? 3 : LJ['p' + q.id] ? 2 : LT.has('p' + q.id) ? 1 : 0;
    const holdRep = (mem, r) => { for (const q of mem) if (hold(q) > hold(r)) r = q; for (const q of mem) BM.set(q.id, mem); return r; };
    /* a row of one plant is labelled once, at its middle plant, with the count for the whole row */
    for (const pl of g.plantings) { if (!pl.row) continue; const p = plantById(pl.plantId); if (!p || !isVisible(p) || phS(pl)) continue; const k = pl.row + '|' + p.id; if (!rows.has(k)) rows.set(k, []); rows.get(k).push(pl); }
    for (const mem of rows.values()) {
      if (mem.length < 2) continue;
      mem.sort((a, b) => (a.rowI ?? 0) - (b.rowI ?? 0));
      const rp = holdRep(mem, mem[(mem.length - 1) >> 1]), n = mem.reduce((t, q) => t + Math.max(1, q.qty || 1), 0);
      if (!onGrid(plantById(mem[0].plantId))) driftSets.push(mem);
      for (const q of mem) blockLab.set(q.id, q === rp ? n : 0);
    }
    for (const pl of g.plantings) { const p = plantById(pl.plantId); if (!p || (pl.qty || 1) > 1 || !isVisible(p) || phS(pl) || blockLab.has(pl.id)) continue; if (!by.has(p.id)) by.set(p.id, []); by.get(p.id).push(pl); }
    for (const [pid, list] of by) {
      if (list.length < 2) continue;
      const P0 = plantById(pid), lim = onGrid(P0) ? spacingOf(P0) * 1.2 : num(P0.spread, 0.5) * 1.3 + 0.6,   /* grid plants a spacing apart; shrubs and trees whose canopies touch */ up = list.map((_, i) => i), find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, H = new Map(), key = (a, b) => a + ',' + b;
      list.forEach((q, i) => { const k = key(Math.floor(q.x / lim), Math.floor(q.y / lim)); if (!H.has(k)) H.set(k, []); H.get(k).push(i); });
      list.forEach((q, i) => { const cx = Math.floor(q.x / lim), cy = Math.floor(q.y / lim); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const j of H.get(key(cx + a, cy + b)) || []) if (j > i && Math.hypot(list[j].x - q.x, list[j].y - q.y) <= lim) up[find(j)] = find(i); });
      const groups = new Map(); list.forEach((q, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(q); });
      for (const mem of groups.values()) {
        if (mem.length < 2) continue;
        if (!onGrid(P0)) driftSets.push(mem);
        const mx = mem.reduce((t, q) => t + q.x, 0) / mem.length, my = mem.reduce((t, q) => t + q.y, 0) / mem.length;
        const ay = kindOf(plantById(pid)) === 'bulb' ? Math.max(...mem.map(q => q.y)) : my;   // bulb labels sit below their block, clear of the planting's
        let rep = mem[0]; for (const q of mem) if (Math.hypot(q.x - mx, q.y - ay) < Math.hypot(rep.x - mx, rep.y - ay)) rep = q;
        rep = holdRep(mem, rep);
        for (const q of mem) blockLab.set(q.id, q === rep ? mem.length : 0);
      }
    }
  }
  const areas = g.areas;
  const planted = S.view === 'planted';
  for (const a of areas) {
    const p = plantById(a.plantId), ph = phS(a);
    if (!isVisible(p) || ph === 'hide') continue;
    const d = pathD(a.pts, a.smooth), isSel = isSelected('area', a.id), c = centreOf(a);
    const ex = !!p?.existing && !onGrid(p), sea = S.season && !pr && !ph ? seasonOf(p, S.season) : null, col = ph ? PHGREY : sea ? (sea.col || 'var(--muted)') : p ? speciesStyle(p).col : 'var(--muted)';
    const dots = planted && !ex ? driftDots(a) : null, potr = potR(p);
    parts.push(`<g data-kind="area" data-id="${a.id}" ${ph ? 'opacity="0.45" pointer-events="none"' : 'style="cursor:move"'}><path d="${d}" style="fill:${col};stroke:${isSel ? 'var(--accent)' : col}" fill-opacity="${sea ? sea.op : ex ? 0.13 : planted ? 0.07 : 0.32}" stroke-width="${isSel ? 2.5 : planted ? 1 : 1.5}" ${ex || planted ? 'stroke-dasharray="5 3"' : ''} vector-effect="non-scaling-stroke"/>${dots ? dots.map(([x, y]) => `<circle cx="${+x.toFixed(3)}" cy="${+y.toFixed(3)}" r="${potr}" style="fill:${col}" fill-opacity="0.75"/>`).join('') : ''}${showL && !ph && !(a.lhide && !edgeLabels()) ? (amv => tag(c.x + (amv ? a.lx : 0), c.y + (amv ? a.ly : ls * 0.25), NAME, (S.prefs.labelQty ? driftQty(a) + ' ' : '') + esc(plantLabel(p)), { bold: S.prefs.labelMode === 'number', italic: ex, live: true, key: 'a' + a.id, ax: c.x, ay: c.y }, { ax: c.x, ay: c.y, fixed: amv, pri: 60, pid: p?.id, n: driftQty(a), name: esc(plantLabel(p)) }))(a.lx != null && a.ly != null) : ''}</g>`);
  }
  /* single plants and groups, in three layers: structure under the planting (with its outline and label drawn again on top),
     then the planting, then bulbs; largest first within each. While placing bulbs the rest fades back, and the other way round */
  const pls = [...g.plantings].sort((a, b) => radiusOf(b) - radiusOf(a));
  const f3m = v => +v.toFixed(3);
  const L = { under: [], field: [], bulb: [], over: [] }, act = S.tool === 'plant' && !pr ? kindOf(plantById(S.activePlant)) : null, od = anyOudolf() ? oudolfRegions() : null;
  const plMap = new Map(g.plantings.map(x => [x.id, x]));
  /* each run of one shrub or tree is joined by a fine line, nearest centre to nearest centre */
  for (const mem of driftSets) {
    /* Prim's tree: each plant keeps its nearest joined plant, so a long run stays quick */
    const n = mem.length, done = new Uint8Array(n), bd = new Float64Array(n).fill(Infinity), from = new Int32Array(n), seg = [];
    let cur = 0; done[0] = 1;
    for (let k = 1; k < n; k++) {
      const c = mem[cur]; let bi = -1, best = Infinity;
      for (let i = 0; i < n; i++) { if (done[i]) continue; const d = Math.hypot(mem[i].x - c.x, mem[i].y - c.y); if (d < bd[i]) { bd[i] = d; from[i] = cur; } if (bd[i] < best) { best = bd[i]; bi = i; } }
      done[bi] = 1; cur = bi; const a = mem[from[bi]], q = mem[bi]; seg.push(`M${f3m(a.x)} ${f3m(a.y)}L${f3m(q.x)} ${f3m(q.y)}`);
    }
    L.over.push(`<path class="drift" d="${seg.join('')}" fill="none" style="stroke:var(--ink)" stroke-opacity="0.55" stroke-width="0.8" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  }
  if (od) {
    for (const r of od.regions) {
      const p = plantById(r.pid); if (!isVisible(p)) continue;
      const se = S.season && !pr ? seasonOf(p, S.season) : null, f = se ? { fill: se.col || 'var(--muted)', op: se.op } : spFill(p);
      const clip = r.bed ? ` clip-path="url(#bedclip-${r.bed})"` : '', mv = S.drag?.bed && S.drag.off && r.bed === S.drag.bed.id ? ` transform="translate(${S.drag.off[0]} ${S.drag.off[1]})"` : '';
      L.field.push(`<g data-kind="region" data-ids="${r.ids.join(',')}" style="cursor:move"${clip}><path${mv} d="${r.d}" fill-rule="evenodd" style="fill:${f.fill};stroke:var(--label)" fill-opacity="${f.op}" stroke-opacity="0.8" stroke-width="1.1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></g>`);
      if (!pr && r.ids.every(id => isSelected('planting', id))) L.over.push(`<path d="${r.d}" fill="none" style="stroke:var(--accent)" stroke-width="3" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
      if (showL) { const t = S.prefs.labelMode === 'number' ? String(paletteNumber(p.id) || '') : (S.prefs.labelQty ? r.qty + ' ' : '') + plantLabel(p), size = S.prefs.labelMode === 'number' ? NUM : NAME; L.over.push(tag(r.lx, r.ly + size * 0.34, size, esc(t), { bold: S.prefs.labelMode === 'number' }, { ax: r.lx, ay: r.ly, pri: 50 + Math.min(40, r.qty), pid: p.id, n: r.qty, name: esc(S.prefs.labelMode === 'number' ? t : plantLabel(p)) })); }
    }
    for (const c of od.singles) {
      const p = plantById(c.pid); if (!isVisible(p)) continue;
      const sr = spacingOf(p) / 2;
      const se = S.season && !pr ? seasonOf(p, S.season) : null, f = se ? { fill: se.col || 'var(--muted)', op: se.op } : spFill(p), sel = !pr && isSelected('planting', c.id);
      L.field.push(`<g data-kind="planting" data-id="${c.id}" style="cursor:move"><circle cx="${f3m(c.x)}" cy="${f3m(c.y)}" r="${sr}" style="fill:var(--ground)"/><circle cx="${f3m(c.x)}" cy="${f3m(c.y)}" r="${sr}" style="fill:${f.fill};stroke:var(--label)" fill-opacity="${f.op}" stroke-opacity="0.8" stroke-width="1.1" vector-effect="non-scaling-stroke"/>${sel ? `<circle cx="${f3m(c.x)}" cy="${f3m(c.y)}" r="${sr + fs * 0.5}" fill="none" style="stroke:var(--accent)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>` : ''}</g>`);
      if (showL) { const t = S.prefs.labelMode === 'number' ? String(paletteNumber(p.id) || '') : plantLabel(p), size = S.prefs.labelMode === 'number' ? NUM : NAME; const cp = plMap.get(c.id); if (!(cp?.lhide && !edgeLabels())) L.over.push(tag(c.x + (cp?.lx ?? 0), cp?.lx != null ? c.y + cp.ly : c.y + sr + size * 0.95, size, esc(t), { bold: S.prefs.labelMode === 'number', key: 'p' + c.id, plid: c.id, ax: c.x, ay: c.y }, { plid: c.id, fixed: cp?.lx != null, ax: c.x, ay: c.y, pri: 5, pid: p.id, n: 1, name: esc(t) })); }
    }
  }
  for (const pl of pls) {
    const p = plantAt(pl), ph = phS(pl);
    if (!isVisible(p) || ph === 'hide') continue;
    const mv = ph ? 'opacity="0.45" pointer-events="none"' : 'style="cursor:move"';
    const kind = kindOf(p), grid = kind === 'field' || kind === 'bulb';
    if (od && od.inc.has(pl.id)) continue;   // drawn as part of an Oudolf area
    const ex = !!p?.existing, st = pl.status || 'retain', qty = Math.max(1, pl.qty || 1);
    const se = S.season && !pr && !ph ? seasonOf(p, S.season) : null;
    const lk = ph ? { fill: PHGREY, op: 0.35, line: PHGREY, edge: PHGREY, dash: false } : p ? look(p, se) : { fill: 'var(--muted)', op: 0.3, line: 'var(--muted)', dash: false }, spf = !se && kind !== 'bulb' && p ? lk : null;
    const c = se ? (se.col || 'var(--muted)') : lk.line, sc = se ? 'var(--muted)' : c, fo = se ? se.op : lk.op;
    const fillOf = () => lk.fill, opOf = () => lk.op;
    const isSel = isSelected('planting', pl.id);
    let lbl = (S.prefs.labelQty && qty > 1 ? qty + ' ' : '') + plantLabel(p) + (ex && st === 'prune' ? ' · prune' : '');
    let body, ringR;
    if (kind === 'bulb') {
      const s = spacingOf(p), r = s * 0.3, bc = ph ? PHGREY : se ? (se.col || 'var(--muted)') : speciesStyle(p).col;
      const one = (x, y) => `<circle cx="${+x.toFixed(3)}" cy="${+y.toFixed(3)}" r="${r}" style="fill:${bc};stroke:var(--ground)" fill-opacity="${se ? Math.max(se.op, 0.2) : 0.9}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
      body = qty > 1 ? HEX.slice(0, qty).map(([hx, hy]) => one(pl.x + hx * s, pl.y + hy * s)).join('') : one(pl.x, pl.y);
      ringR = hexR(qty) * s + r;
    } else if (grid) {
      const s = spacingOf(p), r = s / 2;
      const one = (x, y) => `<circle cx="${+x.toFixed(3)}" cy="${+y.toFixed(3)}" r="${r}" style="fill:${fillOf()};stroke:${se ? sc : lk.edge || 'var(--ink)'}" fill-opacity="${se ? se.op : spf ? (spf.op < 1 ? 0.6 : 1) : 0.38}" stroke-opacity="${se ? 1 : lk.edge ? 0.9 : 0.5}" stroke-width="${se ? 1 : 0.8}" vector-effect="non-scaling-stroke"/>`;
      body = qty > 1 ? HEX.slice(0, qty).map(([hx, hy]) => one(pl.x + hx * s, pl.y + hy * s)).join('') : one(pl.x, pl.y);
      ringR = hexR(qty) * s + r;
    } else if (planted && !ex) {
      const pr = potR(p), R = (num(p?.spread, 0.5) / 2) * Math.sqrt(qty);
      if (qty > 1) {
        const dots = [];
        for (let n = 0; n < qty; n++) { const rr = Math.max(0, R - pr) * Math.sqrt((n + 0.5) / qty), an = n * 2.39996; dots.push(`<circle cx="${+(pl.x + rr * Math.cos(an)).toFixed(3)}" cy="${+(pl.y + rr * Math.sin(an)).toFixed(3)}" r="${pr}" style="fill:${c}" fill-opacity="${se ? Math.max(se.op, 0.12) : 0.75}"/>`); }
        body = `<circle cx="${pl.x}" cy="${pl.y}" r="${R}" style="fill:${c};stroke:${c}" fill-opacity="0.06" stroke-width="1" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>${dots.join('')}`;
        ringR = R;
      } else {
        body = `<circle cx="${pl.x}" cy="${pl.y}" r="${Math.max(pr, px * 11)}" fill="transparent"/><circle cx="${pl.x}" cy="${pl.y}" r="${pr}" style="fill:${c};stroke:${sc}" fill-opacity="${se ? Math.max(se.op, 0.12) : 0.75}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
        ringR = Math.max(pr, px * 5);
      }
    } else {
      const r = radiusOf(pl), k = r * 0.7071, tree = !se && TREE_LAYERS.has(layerOf(p?.role)), arm = Math.max(px * 4, Math.min(r * 0.28, ls * 1.1));
      body = `<circle cx="${pl.x}" cy="${pl.y}" r="${r}" style="fill:${fillOf()};stroke:${se ? sc : lk.edge || 'var(--ink)'}" fill-opacity="${tree ? (S.print?.img ? 0.36 : 0.2) : opOf()}" stroke-opacity="${se ? 1 : lk.edge ? 0.95 : 0.75}" stroke-width="1" ${ex ? 'stroke-dasharray="5 3"' : ''} vector-effect="non-scaling-stroke"/>
      ${ex && st === 'remove' ? `<path d="M${pl.x - k} ${pl.y - k} L${pl.x + k} ${pl.y + k} M${pl.x + k} ${pl.y - k} L${pl.x - k} ${pl.y + k}" style="stroke:var(--crit)" stroke-width="2" vector-effect="non-scaling-stroke"/>` : ''}
      ${ex && tree ? `<circle cx="${pl.x}" cy="${pl.y}" r="${+Math.max(px * 2.5, Math.min(r * 0.05, 0.2)).toFixed(3)}" style="fill:var(--ink)" fill-opacity="0.8" pointer-events="none"/>` : ''}
      ${S.prefs.labelMode === 'number' && showL ? '' : `<path class="ctr" d="M${+(pl.x - arm).toFixed(3)} ${pl.y}H${+(pl.x + arm).toFixed(3)}M${pl.x} ${+(pl.y - arm).toFixed(3)}V${+(pl.y + arm).toFixed(3)}" style="stroke:var(--ink)" stroke-opacity="0.8" stroke-width="0.9" vector-effect="non-scaling-stroke"/>`}`;   // trees and shrubs are marked at their centre with a fine cross
      ringR = r;
    }
    /* the label: above or inside the plant by default, or wherever it has been dragged, with a leader line back to the plant */
    let lab = '';
    const blk = blockLab?.get(pl.id);
    if (showL && !ph && blk !== 0 && !(pl.lhide && !edgeLabels())) {
      const isNum = S.prefs.labelMode === 'number', moved = pl.lx != null && pl.ly != null, inside = isNum || grid;
      if (blk > 1) lbl = (S.prefs.labelQty ? blk + ' ' : '') + plantLabel(p);
      /* inside the plant, a label is sized to fit it; a block's one label may spread across its neighbours */
      const size = /^\d+$/.test(lbl) ? NUM : NAME;   // one size everywhere: a name too long for its plant is moved clear rather than shrunk
      const bx = pl.x + (moved ? pl.lx : 0), by = pl.y + (moved ? pl.ly : kind === 'bulb' && !isNum ? spacingOf(p) * 0.3 + size * 0.95 : inside ? size * 0.34 : -(planted && !ex && qty === 1 ? ringR + ls * 0.25 : ls * 0.32));
      const tw = lbl.length * size * 0.5 * planWk(), cy = by - size * 0.32;
      /* stacked on another label (see planJoin): drawn there, with its own line to it, so no leader or handle of its own here */
      const jr = !edgeLabels() && joinRoot('p' + pl.id), joined = !!jr && jr !== 'p' + pl.id && plMap.has(jr.slice(1));
      if (moved && !joined) {
        const dx = bx - pl.x, dy = cy - pl.y, dist = Math.hypot(dx, dy);
        if (dist > ringR + size * 0.9) {
          lab += leadPath(metroLead(pl.x, pl.y, bx, cy, tw / 2 + size * 0.25, size * 0.62, v => +v.toFixed(3), ringR), 0.6, 1);
        }
      }
      const handle = !pr && !joined && !edgeLabels() && S.tool === 'select' && !S.multi.length && S.sel?.kind === 'planting' && S.sel.id === pl.id;
      lab += tag(bx, by, size, esc(lbl), { bold: /^\d+$/.test(lbl), live: true, key: 'p' + pl.id, plid: pl.id, ax: pl.x, ay: pl.y }, { plid: pl.id, ax: pl.x, ay: pl.y, fixed: moved || handle, pri: blk > 1 ? 50 + Math.min(40, blk) : grid ? 10 : 20 + Math.min(30, ringR), pid: p?.id, n: blk > 1 ? blk : qty, name: esc(/^\d+$/.test(lbl) ? lbl : plantLabel(p) + (ex && st === 'prune' ? ' · prune' : '')) });   // only palette numbers are bold
      if (handle)
        lab += `<circle data-kind="lblh" data-id="${pl.id}" data-lx="${+(bx - pl.x).toFixed(3)}" data-ly="${+(by - pl.y).toFixed(3)}" cx="${bx + tw / 2 + px * 10}" cy="${cy}" r="${px * 5}" style="fill:var(--panel);stroke:var(--accent);cursor:grab" stroke-width="2" vector-effect="non-scaling-stroke"><title>Drag to move this label</title></circle>`;
    }
    const selRing = isSel ? `<circle cx="${pl.x}" cy="${pl.y}" r="${ringR + fs * 0.6}" fill="none" style="stroke:var(--accent)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>` : '';
    if (kind === 'bulb') L.bulb.push(`<g data-kind="planting" data-id="${pl.id}" ${mv}>${body}${selRing}${lab}</g>`);
    else if (grid) { L.field.push(`<g data-kind="planting" data-id="${pl.id}" ${mv}>${body}${selRing}</g>`); if (lab) L.over.push(`<g data-kind="over" data-id="${pl.id}" ${mv}>${lab}</g>`); }
    else {
      L.under.push(`<g data-kind="planting" data-id="${pl.id}" ${mv}>${body}</g>`);
      const r = radiusOf(pl);
      L.over.push(`<g data-kind="over" data-id="${pl.id}" ${mv}><circle cx="${pl.x}" cy="${pl.y}" r="${r}" fill="none" style="stroke:${se ? sc : 'var(--ink)'}" stroke-opacity="${se ? 1 : 0.75}" stroke-width="1" ${ex ? 'stroke-dasharray="5 3"' : ''} vector-effect="non-scaling-stroke" pointer-events="none"/>${selRing}${lab}</g>`);
    }
  }
  const fade = on => on ? ' opacity="0.4"' : '';
  /* an area's name and what it is, as one unit: measured in the plan face (capitals tracked 0.08em), placed at the widest point inside the area,
     and free to move off it (with the other labels) when a plant's name is already there */
  const capW = t => textW(t, 400) + t.length * 0.08;
  const sideOut = (x, y) => x < 0 || x > W || y < 0 || y > D;
  const areaTag = (x, y, nm, s1, sub, s2, at, b) => {
    /* on screen the name can be dragged (and hidden or put back) like a plant's label; it stays where it was put */
    const mv = b && b.lx != null && b.ly != null, x1 = mv ? +(x + b.lx).toFixed(3) : x, y1 = mv ? +(y + b.ly).toFixed(3) : y;
    const live = b && !pr ? ` data-kind="lbl" data-lk="b${esc(b.id)}" data-bx="${x}" data-by="${y}"` : '', pe = live ? 'auto' : 'none';
    ({ x, y } = { x: x1, y: y1 });
    /* a guild's or plant list's name dragged off the plot, to the side: it heads a list of what is in it and how many. With the
       plant names down the sides it joins that column, the names making room for it; otherwise it stays where it was put */
    const gd = mv && sideOut(x, y) && guildRows().find(g => g.b.id === b.id);
    if (gd && gd.items.length) {
      const rows = gd.items.map(r => [r.qty, withCultivar(r.p.common || r.p.botanical || 'Plant', r.p)]), lk = live;
      const draw = (x0, y0, pitch, size, anc) => `<text x="${x0}" y="${+(y0 + pitch / 2 + size * 0.34).toFixed(3)}"${lk} font-size="${+size.toFixed(4)}" text-anchor="${anc}" style="fill:var(--label);letter-spacing:0.08em;font-weight:600" pointer-events="${pe}">${esc(nm)}</text>`
        + rows.map(([q, t], i) => `<text x="${x0}" y="${+(y0 + (i + 1.5) * pitch + size * 0.3).toFixed(3)}" font-size="${+size.toFixed(4)}" text-anchor="${anc}" style="fill:var(--label);font-weight:${PT.name}" pointer-events="none">${esc(t)}<tspan style="font-variant-numeric:tabular-nums"> × ${q}</tspan></text>`).join('');
      const blk = { side: x < W / 2 ? 'L' : 'R', y, n: rows.length + 1, draw, w: Math.max(capW(nm) * 1.05, ...rows.map(([q, t]) => textW(t + ' × ' + q, PT.name))) };   // its plants in the same face and size as the plant names
      if (edgeLabels()) return tag(x, y, s1, '', {}, { pri: 1000, blk, ax: at[0], ay: at[1] });
      const pitch = s1 * 1.4, anc = x < W / 2 ? 'end' : 'start', w = blk.w * s1 * 1.04, h = blk.n * pitch;
      return tag(anc === 'end' ? +(x - w / 2).toFixed(3) : +(x + w / 2).toFixed(3), +(y + h / 2 - pitch / 2).toFixed(3), s1, '', {}, { pri: 1000, raw: draw(x, y - pitch / 2, pitch, s1, anc), w, h, ax: at[0], ay: at[1], fixed: true, noLeader: true });
    }
    const w = Math.max(capW(nm) * s1, sub ? textW(sub, 400) * s2 * 1.05 : 0) * 1.04, h = s1 * 1.15 + (sub ? s2 * 1.6 : 0);
    const raw = `<text x="${x}" y="${y}"${live} font-size="${+s1.toFixed(4)}" text-anchor="middle" style="fill:var(--label);letter-spacing:0.08em" pointer-events="${pe}">${esc(nm)}</text>`
      + (sub ? `<text x="${x}" y="${+(y + s2 * 1.5).toFixed(3)}"${live} font-size="${+s2.toFixed(4)}" text-anchor="middle" style="fill:var(--label);font-style:italic" pointer-events="${pe}">${esc(sub)}</text>` : '');
    return tag(x, y, s1, '', {}, { pri: 1000, raw, w, h, ax: mv ? x : at[0], ay: mv ? y : at[1], noLeader: true, fixed: mv });
  };
  const bedNames = showL ? beds().filter(b => (areaKind(b) !== 'bed' || (b.name || '').trim()) && areaKind(b) !== 'line' && !b.lhide).map(b => { const P = bedPoly(b);
    if (!['bed', 'guild', 'zone'].includes(areaKind(b))) {   // woodland, buildings, paths and water are named in their middle, with what they are beneath
      const [cx, cy] = innerPoint(P).map(v => +v.toFixed(3)), nm = ((b.name || '').trim() || areaDefault(b)).toUpperCase(), sub = S.g?.areaInfo ? areaSub(b) : listTotal(b) ? plural(listTotal(b), 'plant') : '',   /* heights and surfaces only when asked for (Layers menu); a plant list's count always */ s1 = ls * 0.85, s2 = ls * 0.62;
      if (areaKind(b) === 'hedge' && b.lx != null && b.ly != null && sideOut(cx + b.lx, cy + s2 * 0.35 + b.ly) && listItems(b).length) return areaTag(cx, +(cy + s2 * 0.35).toFixed(3), nm, s1, '', s2, [cx, cy], b);
      if (areaKind(b) === 'hedge') { const y0 = +(cy + s2 * 0.35).toFixed(3), mv = b.lx != null && b.ly != null, x = mv ? +(cx + b.lx).toFixed(3) : cx, y = mv ? +(y0 + b.ly).toFixed(3) : y0;
        const live = !pr ? ` data-kind="lbl" data-lk="b${esc(b.id)}" data-bx="${cx}" data-by="${y0}"` : '';
        return tag(x, y, s2, '', {}, { pri: 1000, w: (capW(nm) + textW('  ' + sub, 400)) * s2 * 1.04, ax: mv ? x : cx, ay: mv ? y : cy, fixed: mv, noLeader: true, raw: `<text x="${x}" y="${y}"${live} font-size="${+s2.toFixed(4)}" text-anchor="middle" style="fill:var(--label)" pointer-events="${live ? 'auto' : 'none'}"><tspan style="letter-spacing:0.08em">${esc(nm)}</tspan>  <tspan style="font-style:italic">${esc(sub)}</tspan></text>` }); }
      return areaTag(cx, cy, nm, s1, sub, s2, [cx, cy], b);
    }
    const top = P.reduce((m, q) => q[1] < m[1] ? q : m, P[0]), xs = P.map(q => q[0]);
    const s1 = ls * 0.85, x = +(((Math.min(...xs) + Math.max(...xs)) / 2 + top[0]) / 2).toFixed(3);
    // above the bed, unless that would run into the rulers over the drawing: then just inside its top edge
    const y = +(top[1] - ls * 0.35 - s1 * 0.8 < 0 ? top[1] + s1 * 1.15 : top[1] - ls * 0.35).toFixed(3), nm = (areaKind(b) === 'guild' ? guildName(b) : areaKind(b) === 'zone' ? zoneName(b) : b.name.trim()).toUpperCase();
    return areaTag(x, y, nm, s1, '', 0, [x, top[1]], b); }).join('') : '';
  const psc = +Math.max(1, M / 30).toFixed(3), apats = new Set();
  const hardAreas = beds().filter(b => !plantable(b)).map(b => {
    const k = areaKind(b), d = bedPath(b), sel = S.tool === 'bed' && !pr && S.bedSel === b.id;
    if (k === 'line' || k === 'zone') return `<g data-kind="bed" data-id="${b.id}"${S.tool === 'bed' && !pr ? ' style="cursor:move"' : ' pointer-events="none"'}><path d="${d}" fill="none" stroke="transparent" stroke-width="14" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" style="stroke:${sel ? 'var(--accent)' : /^#[0-9a-f]{6}$/i.test(b.color || '') ? b.color : 'var(--ink)'}" stroke-width="${sel ? 2.5 : 1.6}"${k === 'zone' ? ' stroke-dasharray="9 5"' : ''} stroke-linejoin="round" vector-effect="non-scaling-stroke" pointer-events="none"/></g>`;   // a zone's outline is dashed
    const pid = 'apat-' + (k === 'path' ? surfOf(b) : k);
    if (!apats.has(pid)) { apats.add(pid); parts.push(areaPattern(pid, psc)); }
    const tex = areaPattern(pid, psc) ? `<path d="${d}" fill="url(#${pid})" pointer-events="none"/>` : '';   // water, hedges and lawn stay flat
    return `<g data-kind="bed" data-id="${b.id}"${S.tool === 'bed' && !pr ? ' style="cursor:move"' : ' pointer-events="none"'}><path d="${d}" style="fill:${bedFill(b)};stroke:${sel ? 'var(--accent)' : k === 'water' ? '#4F7F9C' : k === 'hedge' ? '#4E6B44' : 'var(--ink)'}" fill-opacity="${k === 'hedge' ? 0.8 : 0.92}" stroke-width="${sel ? 2.5 : k === 'building' ? 2.2 : k === 'hedge' ? 1 : 1.3}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${tex}</g>`;
  }).join('');
  const bedLines = beds().filter(plantable).map(b => `<path d="${bedPath(b)}" fill="none" style="stroke:${S.tool === 'bed' && !pr && S.bedSel === b.id ? 'var(--accent)' : 'var(--ink)'}" stroke-width="${S.tool === 'bed' && S.bedSel === b.id ? 2.5 : b.wood ? 1.2 : 1.8}" stroke-linejoin="round" vector-effect="non-scaling-stroke" pointer-events="none"/>`).join('');   // the bed edge, crisp over the planting
  parts.push(`<g${fade(act === 'bulb')}>${hardAreas}${L.under.join('')}${L.field.join('')}${bedLines}${bedNames}</g>`, `<g${fade(act === 'field')}>${L.bulb.join('')}</g>`, '\u0002', `<g${fade(act === 'bulb')}>${L.over.join('')}</g>`);
  if (S.drag?.pending === 'crop' && S.drag.moved && !pr) { const r = cropRect(normRect(S.drag.start, S.drag.cur)), bigR = M * 20;
    parts.push(`<path d="M${-bigR} ${-bigR}H${bigR}V${bigR}H${-bigR}ZM${r.x} ${r.y}v${r.h}h${r.w}v${-r.h}Z" fill-rule="evenodd" style="fill:var(--ink)" fill-opacity="0.28" pointer-events="none"/>`,
      `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" style="stroke:var(--accent)" stroke-width="2" stroke-dasharray="6 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`,
      `<text x="${r.x + r.w / 2}" y="${r.y + r.h / 2}" text-anchor="middle" dominant-baseline="middle" font-size="${M / 30 / S.zoom}" style="fill:var(--accent);font-weight:600;paint-order:stroke;stroke:var(--paper, #fff);stroke-width:${M / 200 / S.zoom}" pointer-events="none">${+r.w.toFixed(2)} × ${+r.h.toFixed(2)} m</text>`); }
  else if (S.drag?.pending === 'bed' && S.drag.moved && !pr && bedShape() !== 'outline') { const sh = shapePts(S.drag.start, S.drag.cur);
    if (sh) parts.push(`<path d="${pathD(sh.pts, true, false, sh.straight ? 0 : BED_K)}" style="fill:var(--accent);stroke:var(--accent)" fill-opacity="0.1" stroke-width="2" stroke-dasharray="6 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`,
      `<text x="${sh.cx}" y="${sh.cy}" text-anchor="middle" dominant-baseline="middle" font-size="${px * 13}" style="fill:var(--accent);font-weight:600;paint-order:stroke;stroke:var(--paper, #fff);stroke-width:${px * 3}" pointer-events="none">${esc(sh.label)}</text>`); }
  else if (S.drag?.pending === 'tree' && S.drag.moved && !pr) { const c = S.drag.start, r = Math.hypot(S.drag.cur.x - c.x, S.drag.cur.y - c.y);
    parts.push(`<circle cx="${c.x}" cy="${c.y}" r="${r}" style="fill:var(--exist, var(--accent));stroke:var(--ink)" fill-opacity="0.12" stroke-width="1.5" stroke-dasharray="5 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`,
      `<circle cx="${c.x}" cy="${c.y}" r="${px * 3}" style="fill:var(--ink)" pointer-events="none"/>`,
      `<text x="${c.x}" y="${c.y - r - px * 8}" text-anchor="middle" font-size="${px * 13}" style="fill:var(--ink);font-weight:600;paint-order:stroke;stroke:var(--paper, #fff);stroke-width:${px * 3}" pointer-events="none">${Math.max(0.3, 2 * r).toFixed(1)} m across</text>`); }
  else if (S.drag?.marquee && S.drag.moved && !S.drag.pan) { const r = normRect(S.drag.start, S.drag.cur); parts.push(`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" style="fill:var(--accent);stroke:var(--accent)" fill-opacity="0.08" stroke-width="1.5" stroke-dasharray="5 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`); }
  // handles for the selected curve
  const sa = S.sel?.kind === 'area' ? findSel() : null;
  if (sa && S.tool === 'select') sa.pts.forEach((pt, i) => parts.push(`<circle data-kind="handle" data-id="${sa.id}" data-i="${i}" cx="${pt[0]}" cy="${pt[1]}" r="${px * 6}" style="fill:var(--panel);stroke:var(--accent);cursor:grab" stroke-width="2" vector-effect="non-scaling-stroke"/>`));
  // scale calibration line
  if (S.cal?.a) {
    const b = S.cal.b || S.hover;
    if (b) parts.push(`<line x1="${S.cal.a.x}" y1="${S.cal.a.y}" x2="${b.x}" y2="${b.y}" style="stroke:var(--crit)" stroke-width="2" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
    for (const q of [S.cal.a, S.cal.b].filter(Boolean)) parts.push(`<circle cx="${q.x}" cy="${q.y}" r="${px * 5}" style="fill:var(--panel);stroke:var(--crit)" stroke-width="2" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  }
  if (S.tool === 'plant' && gridOn() && S.hover && !S.hoverShift && !pr && !S.drag) {
    const p = plantById(S.activePlant), q = latticeSnap(S.hover.x, S.hover.y, latticeOf(p)), outside = pbeds().length && !bedAt(S.hover.x, S.hover.y);
    if (outside) parts.push(`<circle cx="${S.hover.x}" cy="${S.hover.y}" r="${spacingOf(p) * (kindOf(p) === 'bulb' ? 0.3 : 0.5)}" fill="none" style="stroke:var(--accent)" stroke-width="1.5" vector-effect="non-scaling-stroke" pointer-events="none"/>`); else
    if (kindOf(p) === 'field' && oudolfAt(q.x, q.y)) { const R = gridSpace() / Math.sqrt(3); parts.push(`<path d="M${[0, 1, 2, 3, 4, 5].map(k => { const a = (30 + 60 * k) * Math.PI / 180; return +(q.x + R * Math.cos(a)).toFixed(3) + ' ' + +(q.y + R * Math.sin(a)).toFixed(3); }).join('L')}Z" style="fill:${speciesStyle(p).col};stroke:var(--accent)" fill-opacity="0.35" stroke-width="1.5" vector-effect="non-scaling-stroke" pointer-events="none"/>`); } else
    parts.push(`<circle cx="${q.x}" cy="${q.y}" r="${spacingOf(p) * (kindOf(p) === 'bulb' ? 0.3 : 0.5)}" fill="none" style="stroke:var(--accent)" stroke-width="1.5" stroke-dasharray="3 2" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  }
  if (S.tool === 'row' && !pr) for (const r of rowsLive()) {
    const m = rowMid(r), on = S.drag?.rowBend === r.id;
    parts.push(`<path d="M${r.a[0]} ${r.a[1]} Q${r.c[0]} ${r.c[1]} ${r.b[0]} ${r.b[1]}" fill="none" style="stroke:var(--accent)" stroke-opacity="${on ? 0.9 : 0.45}" stroke-width="1.5" stroke-dasharray="5 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
    parts.push(`<circle data-kind="rowc" data-id="${r.id}" cx="${+m[0].toFixed(3)}" cy="${+m[1].toFixed(3)}" r="${px * 6}" style="fill:var(--panel);stroke:var(--accent);cursor:grab" stroke-width="2" vector-effect="non-scaling-stroke"><title>Drag to bend this row</title></circle>`);
  }
  if (S.tool === 'row' && S.row?.a && !pr) {
    const p = plantById(S.activePlant), a = S.row.a, b = S.hover ? rowEnd(a, S.hover, S.hoverShift) : null, col = `var(--r-${p?.role || 'herbaceous'})`, rr = Math.max(spreadOf(p) / 2, px * 3);
    if (b) parts.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" style="stroke:var(--accent)" stroke-width="1.5" stroke-dasharray="5 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
    for (const [x, y] of b ? rowPoints(a, b) : [[a.x, a.y]]) parts.push(`<circle cx="${+x.toFixed(3)}" cy="${+y.toFixed(3)}" r="${rr}" style="fill:${col};stroke:${col}" fill-opacity="0.3" stroke-width="1" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  }
  if (S.meas?.a && !pr) {
    const a = S.meas.a, b = S.meas.b || (S.tool === 'measure' ? S.hover : null);
    if (b) {
      const L = Math.hypot(b.x - a.x, b.y - a.y);
      parts.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" style="stroke:var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
      parts.push(halo((a.x + b.x) / 2, (a.y + b.y) / 2 - fs * 0.5, fs * 0.95, L.toFixed(2) + ' m', { bold: true }));
    }
    for (const q of [a, S.meas.b].filter(Boolean)) parts.push(`<circle cx="${q.x}" cy="${q.y}" r="${px * 4.5}" style="fill:var(--panel);stroke:var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  }
  parts.push(`<rect x="0" y="0" width="${W}" height="${D}" fill="none" style="stroke:var(--ink)" stroke-opacity="${showUl ? 0.35 : 1}" stroke-width="${showUl ? 1 : 2}" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
  const sb = scaleBarM(M), sy = D + pad * 0.55;
  if (showScale) parts.push(`<g pointer-events="none"><rect x="0" y="${sy - fs * 0.25}" width="${sb / 2}" height="${fs * 0.5}" style="fill:var(--ink)"/><rect x="${sb / 2}" y="${sy - fs * 0.25}" width="${sb / 2}" height="${fs * 0.5}" style="fill:var(--panel);stroke:var(--ink)" stroke-width="1" vector-effect="non-scaling-stroke"/><text x="${sb + fs * 0.5}" y="${sy + fs * 0.35}" font-size="${fs * 0.9}" style="fill:var(--muted)">${sb} m</text>${S.print ? '' : `<text x="0" y="${sy + fs * 1.6}" font-size="${fs * 0.8}" style="fill:var(--muted)" class="planinfo">${planInfo(W, D)}</text>`}</g>`);
  if (showScale) {
    const { nx, ny, u, nfs } = northAt(W, D, pad, fs), deg = num(g.north, 0), rad = deg * Math.PI / 180, isN = S.drag?.north;
    const lx = nx + Math.sin(rad) * (u * 1.9 + nfs - u * 0.9), ly = ny - Math.cos(rad) * (u * 1.9 + nfs - u * 0.9);   // a booklet's N is as big as its edge figures
    parts.push(`<g data-kind="north" style="cursor:${isN ? 'grabbing' : 'grab'}"><title>Drag to turn north to match your site plan (Shift snaps to 15°)</title>
      <circle cx="${nx}" cy="${ny}" r="${u * 2.6}" fill="transparent"/>
      ${pr ? '' : `<circle cx="${nx}" cy="${ny}" r="${u * 2.3}" style="fill:var(--panel)" fill-opacity="0.92"/>`}
      ${isN ? `<circle cx="${nx}" cy="${ny}" r="${u * 1.7}" fill="none" style="stroke:var(--accent)" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>` : ''}
      <g transform="translate(${nx} ${ny}) rotate(${deg})"><path d="M0 ${-u * 1.4} L${u * 0.55} ${u * 0.7} L0 ${u * 0.3} L${-u * 0.55} ${u * 0.7} Z" style="fill:var(--ink)"/></g>
      <text x="${lx}" y="${ly + nfs * 0.36}" font-size="${nfs}" text-anchor="middle" style="fill:var(--ink)">N</text>
      ${isN ? `<text x="${nx + u * 2.5}" y="${ny + u * 0.3}" font-size="${u * 0.8}" text-anchor="start" style="fill:var(--muted)">${Math.round(deg)}°</text>` : ''}</g>`);
  }
  /* the plant key, a box on the plan the designer can move: swatch, number or code, and the name with its cultivar */
  if (g.planKey && !pr) {
    const rows = paletteRows(), md = S.prefs.labelMode, isNum = md === 'number', isCode = !['common', 'botanical', 'number'].includes(md);
    const sz = fs * 0.8, rh = sz * 1.5, pk = sz * 0.8, sw = sz * 0.95, tagOf = r => isNum ? String(r.n) : isCode ? code(r.p) : '';
    const nm = r => withCultivar(String(r.p.common || '').trim() || latinOf(r.p) || r.p.botanical || '?', r.p);
    const tw = rows.length ? Math.max(...rows.map(r => tagOf(r).length)) * sz * 0.62 : 0, nw = Math.max(9, ...rows.map(r => nm(r).length)) * sz * 0.53;
    const tx = pk + sw + sz * 0.6, nx0 = tx + (tw ? tw + sz * 0.5 : 0), kw = nx0 + nw + pk, kh = pk * 2 + rh * (Math.max(rows.length, 1) + 1), { x: kx, y: ky } = g.planKey;
    parts.push(`<g data-kind="pkey" style="cursor:${S.drag?.pkey ? 'grabbing' : 'grab'}"><title>Plant key: drag it to move it; turn it off in the Layers menu</title>
      <rect x="${kx}" y="${ky}" width="${kw}" height="${kh}" rx="${sz * 0.25}" style="fill:var(--panel);stroke:var(--${S.drag?.pkey ? 'accent' : 'line'})" fill-opacity="0.95" stroke-width="1" vector-effect="non-scaling-stroke"/>
      <text x="${kx + pk}" y="${ky + pk + rh * 0.68}" font-size="${sz}" font-weight="600" style="fill:var(--ink)">Plant key</text>
      ${rows.length ? rows.map((r, i) => { const y = ky + pk + rh * (i + 1), f = spFill(r.p); return `<circle cx="${kx + pk + sw / 2}" cy="${y + rh * 0.45}" r="${sw / 2}" style="fill:${f.fill};stroke:${f.edge}" fill-opacity="${f.op}" stroke-width="1" vector-effect="non-scaling-stroke"/>${tw ? `<text x="${kx + tx}" y="${y + rh * 0.68}" font-size="${sz}" font-weight="600" style="fill:var(--ink)">${esc(tagOf(r))}</text>` : ''}<text x="${kx + nx0}" y="${y + rh * 0.68}" font-size="${sz}" style="fill:var(--ink)">${esc(nm(r))}</text>`; }).join('')
        : `<text x="${kx + pk}" y="${ky + pk + rh * 1.68}" font-size="${sz}" style="fill:var(--muted)">No plants yet</text>`}</g>`);
  }
  /* your own labels (the Label tool), in the plan's lettering at the label size; an empty one shows only while you type it */
  if (!pr || S.prefs.showLabels !== false) for (const x of g.texts || []) {
    const t = String(x.t || '').trim(), on = !pr && x.id === S.txtSel; if (!t && !on) continue;
    const st = txtStyle(x), ts = NAME * 1.3 * num(x.s, 1), w = Math.max(t.length || 14, 2) * ts * (st.caps ? 0.72 : 0.56) * (st.bold ? 1.04 : 1), h = ts * 1.25, x0 = st.align === 'start' ? x.x : st.align === 'end' ? x.x - w : x.x - w / 2;
    parts.push(`<g data-kind="txt" data-id="${x.id}" style="cursor:${S.drag?.txt?.id === x.id ? 'grabbing' : 'grab'}">${pr ? '' : `<rect x="${x0 - ts * 0.3}" y="${x.y - h * 0.8}" width="${w + ts * 0.6}" height="${h * 1.1}" fill="transparent"${on ? ' style="stroke:var(--accent)" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"' : ''}/>`}<text x="${x.x}" y="${x.y}" font-size="${ts}" font-weight="${st.bold ? 600 : 400}"${st.italic ? ' font-style="italic"' : ''}${st.under ? ' text-decoration="underline"' : ''}${st.caps ? ' letter-spacing="0.08em"' : ''} text-anchor="${st.align}" style="fill:${st.col || 'var(--label)'}${t ? '' : ';fill-opacity:0.45'}">${esc(st.caps ? t.toUpperCase() : t) || 'Type the label'}</text></g>`);
  }
  if (defs.size) parts.unshift(`<defs>${[...defs.values()].join('')}</defs>`);
  /* the bed being drawn, and the corners of the selected bed */
  if (S.tool === 'bed' && !pr) {
    const B = S.bedDraw?.pts || [];
    if (B.length) {
      const tip = S.hover ? [...B, bedSnap(S.hover.x, S.hover.y, null, -1)] : B;
      parts.push(`<path d="${pathD(tip, true, false, BED_K)}" fill="none" style="stroke:var(--accent)" stroke-width="2.5" stroke-dasharray="6 3" vector-effect="non-scaling-stroke" pointer-events="none"/>`);
      B.forEach((q, i) => parts.push(`<circle cx="${q[0]}" cy="${q[1]}" r="${px * (i ? 4 : 7)}" style="fill:var(--panel);stroke:var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke" pointer-events="none"/>`));
    }
    const sb = beds().find(b => b.id === S.bedSel);
    if (sb && !B.length && !(S.drag?.bed && S.drag.vert == null)) segs(sb.pts, true, sb.straight ? 0 : BED_K).forEach(([p1, c1, c2, p2], i) => { const mx = +((p1[0] + 3 * c1[0] + 3 * c2[0] + p2[0]) / 8).toFixed(3), my = +((p1[1] + 3 * c1[1] + 3 * c2[1] + p2[1]) / 8).toFixed(3); parts.push(`<circle data-kind="bedm" data-id="${sb.id}" data-i="${i}" data-x="${mx}" data-y="${my}" cx="${mx}" cy="${my}" r="${px * 4}" style="fill:var(--accent);stroke:var(--panel);cursor:copy" fill-opacity="0.75" stroke-width="1.5" vector-effect="non-scaling-stroke"><title>Drag to add a point here</title></circle>`); });
    if (sb && !B.length && !(S.drag?.bed && S.drag.vert == null && !S.drag.rot)) {   // the turn handle, above the area
      const [cx] = bedCentre(sb), top = Math.min(...sb.pts.map(q => q[1])), hy = top - px * 30;
      parts.push(`<line x1="${cx}" y1="${top}" x2="${cx}" y2="${hy}" style="stroke:var(--accent)" stroke-width="1.5" vector-effect="non-scaling-stroke" pointer-events="none"/>`,
        `<g data-kind="bedr" data-id="${sb.id}" style="cursor:grab"><title>Drag to turn the area (Shift: 15° steps)</title><circle cx="${cx}" cy="${hy}" r="${px * 8}" style="fill:var(--accent);stroke:var(--panel)" stroke-width="2" vector-effect="non-scaling-stroke"/>
        <path d="M${cx - px * 3.6} ${hy + px * 1.2} A${px * 3.8} ${px * 3.8} 0 1 1 ${cx + px * 1.5} ${hy + px * 3.5}" fill="none" style="stroke:var(--panel)" stroke-width="1.6" vector-effect="non-scaling-stroke" pointer-events="none"/></g>`);
    }
    if (sb && !B.length) sb.pts.forEach((q, i) => parts.push(`<circle data-kind="bedh" data-id="${sb.id}" data-i="${i}" cx="${q[0]}" cy="${q[1]}" r="${px * 6}" style="fill:var(--panel);stroke:var(--accent);cursor:grab" stroke-width="2" vector-effect="non-scaling-stroke"/>`));
  }
  svg.innerHTML = spreadLabels(parts.join(''), LBL, halo, ls, pr, edgeLabels() ? { W, D, pad, ex, fs: lfs, NAME, NUM, sbEnd: showScale ? northAt(W, D, pad, fs).end : 0 } : null);
  /* on screen each plant label gets a clear box over it to grab (the browser picks tiny scaled text badly), and the one
     you clicked is outlined, so Delete clearly hides that label and nothing else */
  if (!pr) {
    const NS = 'http://www.w3.org/2000/svg', box = (b, q, at) => { const r = document.createElementNS(NS, 'rect'); for (const [k, v] of Object.entries({ x: b.x - q, y: b.y - q, width: b.width + q * 2, height: b.height + q * 2, rx: q, ...at })) r.setAttribute(k, v); return r; };
    let found = false;
    for (const t of svg.querySelectorAll('text[data-kind=lbl]')) {
      /* measured from the text, not getBBox: the browser's boxes for tiny scaled text are far too big */
      const size = num(t.getAttribute('font-size')), w = textW(t.textContent, num(t.style.fontWeight, 400)) * size, a = t.getAttribute('text-anchor'), x = num(t.getAttribute('x')), y = num(t.getAttribute('y'));
      if (!(w > 0)) continue;
      const b = { x: a === 'end' ? x - w : a === 'middle' ? x - w / 2 : x, y: y - size * 0.82, width: w, height: size * 1.06 };
      t.dataset.cx = +(b.x + w / 2).toFixed(3);
      const r = box(b, px * 2, { class: 'lblhit', 'data-kind': 'lbl', 'pointer-events': 'fill', style: `fill:none${S.tool === 'select' ? ';cursor:grab' : ''}` });
      Object.assign(r.dataset, t.dataset); t.after(r);
      if (S.lblDrop && S.lblDrop === t.dataset.lk) r.after(box(b, px * 4, { class: 'lbldrop', style: `fill:var(--accent);fill-opacity:.12;stroke:var(--accent);stroke-width:${px * 1.5};stroke-dasharray:${px * 4} ${px * 3};pointer-events:none` }));
      if (S.lblSel?.key === t.dataset.lk) { found = true; r.after(box(b, px * 3, { class: 'lblsel', style: `fill:none;stroke:var(--accent);stroke-width:${px * 1.5};pointer-events:none` })); }
    }
    if (S.lblSel && !found) S.lblSel = null;
  }
  $('dims').textContent = `${(W * D).toFixed(1).replace(/\.0$/, '')} m²`;
}

