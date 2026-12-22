/* ---------- text boxes and pictures on the booklet's pages: click one, drag it, pull its handles, or style it from the bar
   above the pages. They are kept in booklet.boxes by page (its section, and which page of it), in 10 pt sheet units, so they
   keep their place on the sheet whatever the text size ---------- */
const NOTE_STYLES = [['plain', 'Text'], ['sub', 'Heading'], ['heading', 'Heading and text'], ['boxed', 'Box with a pointer']];
const noteList = () => S.g?.booklet?.boxes || [];
const noteOf = id => noteList().find(n => n.id === id);
const noteEl = id => id ? $('presPages').querySelector(`[data-note="${CSS.escape(id)}"]`) : null;
const pageUnits = pg => ({ W: pg.offsetWidth / bkPS(), H: pg.offsetHeight / bkPS() });
const onOwnPage = n => /^Page /.test(n.pk);   // on a page of your own an empty text box stays, waiting for its words
/* ----- the words of a box: plain text, with runs of bold and italic kept beside it when there are any: [words, flags],
   b bold, r regular inside a bold box, i italic ----- */
const noteRuns = n => Array.isArray(n.runs) && n.runs.map(r => r[0]).join('') === (n.text || '') ? n.runs : [[n.text || '', '']];
const runsText = runs => runs.map(r => r[0]).join('');
function runLines(runs) {
  const L = [[]];
  for (const [t, f] of runs) t.split('\n').forEach((s, i) => { if (i) L.push([]); if (s) L[L.length - 1].push([s, f]); });
  return L;
}
function joinLines(L) {
  const out = [], put = (t, f) => { const l = out[out.length - 1]; if (l && l[1] === f) l[0] += t; else out.push([t, f]); };
  L.forEach((ln, i) => { if (i) put('\n', out.length ? out[out.length - 1][1] : ''); for (const [t, f] of ln) put(t, f); });
  return out;
}
const runHtml = ([t, f]) => { let h = esc(t); if (f.includes('b')) h = `<b>${h}</b>`; if (f.includes('r')) h = `<span style="font-weight:400">${h}</span>`; if (f.includes('i')) h = `<em>${h}</em>`; return h; };
const wordsHtml = runs => runsText(runs) ? runLines(runs).map(l => `<div${/^• /.test(runsText(l)) ? ' class="li"' : ''}>${l.map(runHtml).join('') || '<br>'}</div>`).join('') : '';
/* what has been typed, read back as lines and runs however the browser has nested it */
function readRuns(el) {
  const out = []; let started = false, fresh = false, pending = false;
  const put = (t, f) => { const l = out[out.length - 1]; if (l && l[1] === f) l[0] += t; else out.push([t, f]); };
  const inline = f => { if (pending) put('\n', f); pending = false; started = true; fresh = false; };
  const walk = (node, f) => {
    for (const c of node.childNodes) {
      if (c.nodeType === 3) { const t = c.nodeValue.replace(/\u00a0/g, ' ').replace(/\r/g, ''); if (t) { inline(f); put(t, f); } continue; }
      if (c.nodeType !== 1) continue;
      if (c.tagName === 'BR') { inline(f); if (c.nextSibling || node.tagName === 'B' || node.tagName === 'EM') put('\n', f); continue; }
      const fw = c.style.fontWeight, bold = /^(B|STRONG)$/.test(c.tagName) || fw === 'bold' || +fw >= 600, reg = fw === 'normal' || (+fw && +fw < 600);
      let g = f; if (bold) g = g.replace(/[br]/g, '') + 'b'; else if (reg) g = g.replace(/[br]/g, '') + 'r';
      if ((/^(I|EM)$/.test(c.tagName) || c.style.fontStyle === 'italic') && !g.includes('i')) g += 'i';
      if (c.style.fontStyle === 'normal') g = g.replace('i', '');
      g = [...g].sort().join('');
      if (/^(DIV|P|LI|UL)$/.test(c.tagName)) { if (pending || (started && !fresh)) put('\n', f); pending = false; started = true; fresh = true; walk(c, g); pending = true; } else walk(c, g);
    }
  };
  walk(el, '');
  let all = runsText(out), a = all.length - all.trimStart().length, z = all.trimEnd().length; z = Math.min(z, a + 4000);
  let at = 0; const cut = []; for (const [t, f] of out) { const s = t.slice(Math.max(0, a - at), Math.max(0, z - at)); at += t.length; if (s) cut.push([s, f]); }
  return joinLines(runLines(cut).map(l => /^-[ \t]+/.test(runsText(l)) ? [['• ', ''], ...dropFront(l, runsText(l).match(/^-[ \t]+/)[0].length)] : l));
}
function dropFront(line, n) { const out = []; for (const [t, f] of line) { const s = t.slice(n); n = Math.max(0, n - t.length); if (s) out.push([s, f]); } return out; }
function setWords(n, runs) { n.text = runsText(runs); if (runs.some(r => r[1])) n.runs = runs; else delete n.runs; }
/* ----- drawing them ----- */
function bookNotes(root, live) {
  const notes = noteList(), q = bkPS();
  for (const pg of root.querySelectorAll('.bpage')) {
    const mine = notes.filter(n => n.pk === pg.dataset.pk); if (!mine.length) continue;
    const W = pg.offsetWidth || (pg.classList.contains('bport') ? pageS() : pageL()), H = pg.offsetHeight || (pg.classList.contains('bport') ? pageL() : pageS());
    const f = (n, k, cls, html) => `<div class="${cls}" data-nf="${k}" data-fk="note:${n.id}:${k}">${html}</div>`;
    const hd = l => live ? l.map(h => `<span class="bnhd ${h}" data-h="${h}"></span>`).join('') : '';
    pg.insertAdjacentHTML('beforeend', `<div class="bnl"><svg class="bnlead" width="${W}" height="${H}"></svg>`
      + mine.map(n => {
        const pic = n.t === 'img', u = pic ? imgUrl(n.img) : '', name = pic ? 'Picture' + (n.cap ? ': ' + n.cap : '') : 'Text box' + (n.text || n.head ? ': ' + (n.head || n.text).slice(0, 60) : '');
        if (!live && !pic && !(n.text || '').trim() && !(n.head || '').trim()) return '';
        return `<div class="bnote ${pic ? 'pic' : n.style}${live ? ' live' : ''}" data-note="${esc(n.id)}"${live ? ` tabindex="0" role="group" aria-label="${esc(name)}"` : ''} style="left:${n.x * q}px;top:${n.y * q}px;width:${n.w * q}px">`
          + (pic ? `<div class="bnbox" style="height:${n.w * n.r * q}px">${u ? `<img class="bnpic" draggable="false" src="${esc(u)}" alt="${esc(n.cap || '')}">` : '<div class="xmiss">This picture is missing</div>'}${hd(['nw', 'ne', 'sw', 'se'])}</div>${n.cap != null && (live || n.cap) ? f(n, 'cap', 'xcap', esc(n.cap)) : ''}`
            : (n.style === 'heading' ? f(n, 'head', 'bnh', esc(n.head || '')) : '') + f(n, 'text', n.style === 'sub' ? 'bnt bnh' : 'bnt', wordsHtml(noteRuns(n))) + hd(['w', 'e']))
          + '</div>' + (live && n.style === 'boxed' ? `<span class="bnanchor" data-nanchor="${esc(n.id)}" title="Drag to point at something"></span>` : ''); }).join('') + '</div>');
  }
}
/* the pointer lines, once the boxes have their heights: from the nearest point of the box to the dot */
function layoutLeaders(root) {
  for (const pg of root.querySelectorAll('.bpage')) {
    const svg = pg.querySelector('.bnlead'); if (!svg) continue;
    let out = '';
    for (const n of noteList().filter(n => n.pk === pg.dataset.pk && n.style === 'boxed' && n.ax != null)) {
      const el = pg.querySelector(`[data-note="${CSS.escape(n.id)}"]`); if (!el) continue;
      const q = bkPS(), nx = n.x * q, ny = n.y * q, ax = n.ax * q, ay = n.ay * q, h = el.offsetHeight, px = clamp(ax, nx, nx + n.w * q), py = clamp(ay, ny, ny + h);
      if (px !== ax || py !== ay) out += `<line x1="${px}" y1="${py}" x2="${ax}" y2="${ay}" stroke="#1F2B26" stroke-width="1"/><circle cx="${ax}" cy="${ay}" r="3" fill="#1F2B26"/>`;
      const a = pg.querySelector(`[data-nanchor="${CSS.escape(n.id)}"]`); if (a) { a.style.left = ax + 'px'; a.style.top = ay + 'px'; }
    }
    svg.innerHTML = out;
  }
}
/* the boxes again, without drawing the pages again */
function refreshNotes() {
  commitEdit(); const wrap = $('presPages');
  for (const l of wrap.querySelectorAll('.bpage > .bnl')) l.remove();
  bookNotes(wrap, true); applyFmt(wrap); layoutLeaders(wrap); notesPainted();
}
function notesPainted() {
  if (BK.sel && !noteOf(BK.sel)) BK.sel = null;
  for (const el of $('presPages').querySelectorAll('[data-note]')) el.classList.toggle('sel', el.dataset.note === BK.sel);
  checkExtraFit($('presPages')); fillThumbs(); paintFmt();
}
/* ----- changing them: every change is one Undo step ----- */
function noteEdit(fn, quiet) {
  if (!S.g) return false;
  const before = JSON.stringify(S.g); S.g.booklet = { ...(S.g.booklet || {}) }; const list = S.g.booklet.boxes = noteList().map(n => ({ ...n }));
  fn(list); if (!list.length) delete S.g.booklet.boxes;
  if (before === JSON.stringify(S.g)) return false;
  if (!quiet) pushHistory(before); saveGarden(); return true;
}
const oneNote = (id, fn, quiet) => noteEdit(l => { const n = l.find(x => x.id === id); if (n) fn(n, l); }, quiet);
/* the page new things go on: the one last clicked, or the one most in view of the part that is showing */
function currentPage() {
  const all = [...$('presPages').querySelectorAll('.bpage')], sec = all.filter(p => p.dataset.sec === presSel()), box = $('presPages').getBoundingClientRect();
  const seen = p => { const r = p.getBoundingClientRect(); return Math.min(r.bottom, box.bottom, innerHeight) - Math.max(r.top, box.top, 0); };
  return sec.find(p => p.dataset.pk === BK.pk) || sec.sort((a, b) => seen(b) - seen(a))[0] || all[0] || null;
}
/* where a new box goes: on a page of your own under what is there already, elsewhere in the middle; never quite on top of another */
function placeNote(pg, w, h) {
  const { W, H } = pageUnits(pg), mine = noteList().filter(n => n.pk === pg.dataset.pk), q = bkPS();
  let x = (W - w) / 2, y = (H - h) / 2;
  if (pg.classList.contains('bextra')) {
    const low = Math.max(ownTop(), ...mine.map(n => { const el = noteEl(n.id); return el ? (el.offsetTop + el.offsetHeight) / q + 16 : 0; }));
    if (low + h <= H - 50 / q) { x = 60 / q; y = low; }
  }
  while (mine.some(n => Math.abs(n.x - x) < 8 && Math.abs(n.y - y) < 8)) { x += 20; y += 20; }
  return { x: Math.round(clamp(x, 0, W - w)), y: Math.round(clamp(y, 0, Math.max(0, H - 20))) };
}
const ownTop = () => 160 / bkPS();   // under the heading of a page of your own
function addNote(pg, style = 'plain') {
  if (!pg) return; commitEdit();
  const id = newId('n'), w = pg.classList.contains('bextra') ? 460 : 280;
  noteEdit(l => l.push({ id, pk: pg.dataset.pk, style, ...placeNote(pg, w, 40), w, head: '', text: '' }));
  BK.sel = id; refreshNotes(); editNote(id);
}
async function addPicture(file, pg, at, replace) {
  if (!file || !/^image\//.test(file.type)) return;
  const msg = $('presMsg'), pk = pg?.dataset.pk; msg.textContent = 'Adding the picture…';
  try {
    const p = await pagePicture(file);
    if (replace) oneNote(replace, n => { n.img = p.id; n.r = p.r; });
    else {
      pg = [...$('presPages').querySelectorAll('.bpage')].find(e => e.dataset.pk === pk); if (!pg) throw new Error('that page has gone');
      const { W, H } = pageUnits(pg), w = Math.round(Math.min(W * 0.42, H * 0.5 / p.r)), h = w * p.r, id = newId('n');
      const xy = at ? { x: Math.round(clamp(at[0] - w / 2, 0, W - w)), y: Math.round(clamp(at[1] - h / 2, 0, Math.max(0, H - h))) } : placeNote(pg, w, h);
      noteEdit(l => l.push({ id, pk, t: 'img', img: p.id, r: p.r, ...xy, w })); BK.sel = id;
    }
    msg.textContent = 'Picture added.'; refreshNotes(); noteEl(BK.sel)?.focus({ preventScroll: true });
  } catch (err) { msg.textContent = 'Couldn’t add the picture: ' + (err?.message || 'try again'); }
}
function removeNote(id) { noteEdit(l => { const i = l.findIndex(n => n.id === id); if (i >= 0) l.splice(i, 1); }); dropFmt(id); BK.sel = null; refreshNotes(); }
function dropFmt(id) { const F = S.g?.booklet?.fmt; if (!F) return; for (const k of Object.keys(F)) if (k.startsWith(`note:${id}:`)) delete F[k]; if (!Object.keys(F).length) delete S.g.booklet.fmt; }
function copyFmt(b, from, to) { const F = b.fmt; if (F) b.fmt = { ...F, ...Object.fromEntries(Object.entries(F).filter(([k]) => k.startsWith(`note:${from}:`)).map(([k, v]) => [k.replace(from, to), { ...v }])) }; }
function copyNote(src, pk, fmt) {
  const id = newId('n'), pg = [...$('presPages').querySelectorAll('.bpage')].find(e => e.dataset.pk === pk); if (!pg) return;
  const { W, H } = pageUnits(pg), off = noteList().some(n => n.pk === pk && Math.abs(n.x - src.x) < 8 && Math.abs(n.y - src.y) < 8) ? 20 : 0;
  noteEdit(l => { l.push({ ...src, id, pk, x: Math.round(clamp(src.x + off, 0, Math.max(0, W - src.w))), y: Math.round(clamp(src.y + off, 0, H - 20)) });
    if (fmt) S.g.booklet.fmt = { ...(S.g.booklet.fmt || {}), ...Object.fromEntries(Object.entries(fmt).map(([k, v]) => [`note:${id}:${k}`, { ...v }])) }; });
  BK.sel = id; refreshNotes(); noteEl(id)?.focus({ preventScroll: true });
}
const noteFmt = id => Object.fromEntries(Object.entries(S.g?.booklet?.fmt || {}).filter(([k]) => k.startsWith(`note:${id}:`)).map(([k, v]) => [k.split(':')[2], v]));
/* ----- choosing and typing ----- */
function selectNote(id, focus = true) {
  if (BK.sel && BK.sel !== id) dropEmpty(BK.sel);
  BK.sel = id || null;
  for (const el of $('presPages').querySelectorAll('[data-note]')) el.classList.toggle('sel', el.dataset.note === BK.sel);
  if (id && focus) noteEl(id)?.focus({ preventScroll: true });
  paintFmt();
}
function dropEmpty(id) {   // a text box left with nothing in it goes, except on a page of your own
  const n = noteOf(id); if (!n || n.t === 'img' || onOwnPage(n) || (n.text || '').trim() || (n.head || '').trim()) return;
  noteEdit(l => { l.splice(l.findIndex(x => x.id === id), 1); }, true); noteEl(id)?.remove(); layoutLeaders($('presPages')); fillThumbs();
}
function editNote(id, key, at) {
  const el = noteEl(id), f = el?.querySelector(`[data-nf="${key || (noteOf(id)?.style === 'heading' && !noteOf(id).head ? 'head' : 'text')}"]`) || el?.querySelector('[data-nf]'); if (!f) return;
  selectNote(id, false); f.contentEditable = 'true'; f.spellcheck = true; el.classList.add('editing'); f.focus({ preventScroll: !!at });
  let r = null;
  if (at) { if (document.caretPositionFromPoint) { const c = document.caretPositionFromPoint(...at); if (c && f.contains(c.offsetNode)) { r = document.createRange(); r.setStart(c.offsetNode, c.offset); } } else if (document.caretRangeFromPoint) { const c = document.caretRangeFromPoint(...at); if (c && f.contains(c.startContainer)) r = c; } }
  if (!r) { r = document.createRange(); r.selectNodeContents(f); r.collapse(false); }
  const s = getSelection(); s.removeAllRanges(); s.addRange(r); paintFmt();
}
function commitEdit() { const f = document.activeElement; if (f?.dataset?.nf && $('presPages').contains(f)) f.blur(); }
function saveNoteField(f, to) {
  const el = f.closest('[data-note]'), id = el?.dataset.note, key = f.dataset.nf; if (!id) return;
  f.contentEditable = 'false'; f.removeAttribute('contenteditable'); el.classList.remove('editing');
  if (!noteOf(id)) return;
  if (key === 'text') { const runs = readRuns(f); oneNote(id, n => { if (n.text !== runsText(runs) || JSON.stringify(noteRuns(n)) !== JSON.stringify(runs)) setWords(n, runs); }); f.innerHTML = wordsHtml(noteRuns(noteOf(id))); }
  else { const v = f.innerText.replace(/\s+/g, ' ').trim().slice(0, 300); oneNote(id, n => { if (key === 'cap' && !v) delete n.cap; else n[key] = v; }); if (key === 'cap' && !v) f.remove(); else f.textContent = v; }
  if (BK.sel !== id || !(to && (el.contains(to) || BAR.contains(to)))) dropEmpty(id);
  layoutLeaders($('presPages')); checkExtraFit($('presPages')); fillThumbs();
}
$('presPages').addEventListener('focusout', e => { if (e.target.dataset?.nf) saveNoteField(e.target, e.relatedTarget); setTimeout(paintFmt, 0); });
$('presPages').addEventListener('focusin', e => { const n = e.target.dataset?.note; if (n && BK.sel !== n) selectNote(n, false); else if (e.target.classList?.contains('bktext')) selectNote(null); else paintFmt(); });
$('presPages').addEventListener('input', e => { const f = e.target; if (!f.dataset?.nf) return; if (!f.textContent.trim() && !f.querySelector('div + div, br + br')) f.innerHTML = ''; layoutLeaders(f.closest('.bpage').parentElement); });
/* keys: in the words, Esc goes back to the box; on the box, arrows move it, Enter types in it, Delete takes it away */
$('presPages').addEventListener('keydown', e => {
  const mod = e.ctrlKey || e.metaKey, f = e.target.dataset?.nf ? e.target : null;
  if ((f || e.target.classList?.contains('bktext')) && mod && /^[bi]$/i.test(e.key)) { e.preventDefault(); e.stopPropagation(); fmtApply(e.key.toLowerCase()); return; }
  if (f) {
    e.stopPropagation(); const id = f.closest('[data-note]').dataset.note;
    if (e.key === 'Escape' || (e.key === 'Enter' && f.dataset.nf !== 'text')) { e.preventDefault(); noteEl(id)?.focus({ preventScroll: true }); return; }
    if (e.key === 'Enter' && !e.shiftKey) {   // a new line in a list starts with its bullet; Enter on an empty one ends the list
      let ln = getSelection().anchorNode; while (ln && ln.parentNode !== f) ln = ln.parentNode;
      if (/^[-•]\s/.test(ln?.textContent || '')) { e.preventDefault(); if (/^[-•]\s*$/.test(ln.textContent) && ln.nodeType === 1) { ln.classList.remove('li'); ln.innerHTML = '<br>'; getSelection().collapse(ln, 0); } else { document.execCommand('insertParagraph'); document.execCommand('insertText', false, '• '); } }
    }
    return;
  }
  const id = e.target.dataset?.note, n = id && noteOf(id); if (!n || e.target !== noteEl(id)) return;
  if (mod && e.key.toLowerCase() === 'd') { e.preventDefault(); e.stopPropagation(); copyNote(n, n.pk, noteFmt(id)); return; }
  if (mod) return;   // Undo, copy and paste as everywhere
  if (e.key !== 'Tab') e.stopPropagation();
  const st = e.shiftKey ? 10 : 1, v = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
  if (v) { e.preventDefault(); const { W, H } = pageUnits(e.target.closest('.bpage')), again = BK.nudge?.id === id && Date.now() - BK.nudge.t < 1000;   // a run of presses is one Undo step
    oneNote(id, m => { m.x = clamp(m.x + v[0], 0, Math.max(0, W - m.w)); m.y = clamp(m.y + v[1], 0, H - 20); }, again); BK.nudge = { id, t: Date.now() }; placeEl(e.target, noteOf(id)); layoutLeaders($('presPages')); fillThumbs(); return; }
  if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); editNote(id); }
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removeNote(id); }
  if (e.key === 'Escape') { e.preventDefault(); e.target.blur(); selectNote(null); }
}, true);
/* ----- moving and sizing: anywhere on a box moves it, its handles size it (a picture keeps its shape). It catches on the
   margins, the middle and the other boxes, with a line to show it; hold Alt to place it freely ----- */
let ndrag = null;
const placeEl = (el, n) => { const q = bkPS(); Object.assign(el.style, { left: n.x * q + 'px', top: n.y * q + 'px', width: n.w * q + 'px' }); const b = el.querySelector('.bnbox'); if (b) b.style.height = n.w * n.r * q + 'px'; };
$('presPages').addEventListener('pointerdown', e => {
  if (!S.g || e.button !== 0) return;
  const pg = e.target.closest('.bpage'); if (pg) BK.pk = pg.dataset.pk;
  const anc = e.target.closest('.bnanchor'), el = e.target.closest('[data-note]'), hd = e.target.closest('.bnhd');
  if (!anc && !el) { if (BK.sel) { commitEdit(); selectNote(null); } return; }
  const id = anc ? anc.dataset.nanchor : el.dataset.note, key = e.target.closest('[data-nf]')?.dataset.nf;
  if (!hd && !anc && el.classList.contains('editing') && e.target.closest('[contenteditable=true]')) return;   // choosing words
  const touch = e.pointerType === 'touch', was = BK.sel === id;
  if (!touch || was || hd || anc) e.preventDefault();
  commitEdit(); const n = noteOf(id), live = noteEl(id); if (!n || !live) return;
  if (!was) selectNote(id, !touch); else live.focus({ preventScroll: true });
  const { W, H } = pageUnits(pg), q = bkPS(), mine = [...pg.querySelectorAll('[data-note]')].filter(x => x !== live);
  const side = getComputedStyle(pg).paddingLeft, mg = Math.max(parseFloat(side) || 0, 28) / q, rects = mine.map(x => [x.offsetLeft / q, x.offsetTop / q, x.offsetWidth / q, x.offsetHeight / q]);
  ndrag = { id, el: live, pg, key, kind: anc ? 'anchor' : hd ? hd.dataset.h : 'move', n0: { ...n }, before: JSON.stringify(S.g), sx: e.clientX, sy: e.clientY, on: false, touch, was, W, H, h: live.offsetHeight / q,
    k: pg.getBoundingClientRect().width / pg.offsetWidth * q, xs: [mg, W / 2, W - mg, ...rects.flatMap(r => [r[0], r[0] + r[2] / 2, r[0] + r[2]])], ys: [mg, H / 2, H - mg, ...rects.flatMap(r => [r[1], r[1] + r[3] / 2, r[1] + r[3]])] };
  if (!touch || was || hd || anc) (anc || live).setPointerCapture?.(e.pointerId);
});
/* the nearest line to catch on, for the edges and middle given: how far to shift, and where the line is */
function snapTo(at, lines, tol) { let best = null; for (const a of at) for (const l of lines) { const d = l - a; if (Math.abs(d) <= tol && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, l }; } return best; }
function showGuides(pg, gx, gy) {
  for (const g of pg.querySelectorAll('.bng')) g.remove(); const q = bkPS();
  if (gx != null) pg.insertAdjacentHTML('beforeend', `<div class="bng v" style="left:${gx * q}px"></div>`);
  if (gy != null) pg.insertAdjacentHTML('beforeend', `<div class="bng h" style="top:${gy * q}px"></div>`);
}
$('presPages').addEventListener('pointermove', e => {
  const d = ndrag; if (!d) return;
  if (!d.on) { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4 || (d.touch && !d.was && d.kind === 'move')) return; d.on = true; d.el.classList.add('moving'); S.g.booklet = { ...S.g.booklet, boxes: noteList().map(n => ({ ...n })) }; }
  const n = noteOf(d.id), o = d.n0; if (!n) { ndrag = null; return; }
  let dx = (e.clientX - d.sx) / d.k, dy = (e.clientY - d.sy) / d.k, gx = null, gy = null; const tol = e.altKey ? -1 : 6 / d.k;
  if (d.kind === 'anchor') { n.ax = Math.round(clamp(o.ax + dx, 0, d.W)); n.ay = Math.round(clamp(o.ay + dy, 0, d.H)); }
  else if (d.kind === 'move') {
    if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; }
    let x = o.x + dx, y = o.y + dy; const sx = snapTo([x, x + n.w / 2, x + n.w], d.xs, tol), sy = snapTo([y, y + d.h / 2, y + d.h], d.ys, tol);
    if (sx) { x += sx.d; gx = sx.l; } if (sy) { y += sy.d; gy = sy.l; }
    n.x = +clamp(x, 0, Math.max(0, d.W - n.w)).toFixed(1); n.y = +clamp(y, 0, Math.max(0, d.H - Math.min(d.h, d.H))).toFixed(1);
  } else {
    const left = d.kind.includes('w'), edge = left ? o.x : o.x + o.w, sx = snapTo([edge + dx], d.xs, tol); if (sx) { dx += sx.d; gx = sx.l; }
    let w = left ? o.w - dx : o.w + dx, top = left ? o.x + o.w : d.W - o.x;
    if (o.t === 'img') top = Math.min(top, (d.kind.startsWith('n') ? o.y + o.w * o.r : d.H - o.y) / o.r);
    w = clamp(w, o.t === 'img' ? 30 : 60, Math.max(60, top)); n.w = +w.toFixed(1); if (left) n.x = +(o.x + o.w - n.w).toFixed(1);
    if (d.kind.startsWith('n')) n.y = +(o.y + (o.w - n.w) * o.r).toFixed(1);
  }
  placeEl(d.el, n); layoutLeaders(d.pg.parentElement); showGuides(d.pg, gx, gy);
});
const endNoteDrag = e => {
  const d = ndrag; if (!d) return; ndrag = null; showGuides(d.pg); d.el.classList.remove('moving');
  if (d.on) { if (d.before !== JSON.stringify(S.g)) { pushHistory(d.before); saveGarden(); } checkExtraFit($('presPages')); fillThumbs(); return; }
  if (e.type === 'pointerup' && d.kind === 'move' && d.key && (!d.touch || d.was)) editNote(d.id, d.key, [e.clientX, e.clientY]);   // a plain click on words types in them
  else if (e.type === 'pointerup' && d.touch) selectNote(d.id);
};
$('presPages').addEventListener('pointerup', endNoteDrag);
$('presPages').addEventListener('pointercancel', endNoteDrag);
/* ----- copy, paste, and pictures dropped from the desktop or pasted from anywhere ----- */
const typingNow = () => { const a = document.activeElement; return !!a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)); };
const copyBox = e => {
  if (getPage() !== 'presentation' || typingNow() || !noteOf(BK.sel) || !noteEl(BK.sel)?.contains(document.activeElement)) return;
  const n = noteOf(BK.sel); BK.clip = { n: { ...n }, fmt: noteFmt(n.id), text: n.t === 'img' ? 'Picture' : [n.head, n.text].filter(Boolean).join('\n') || 'Text box' };
  e.preventDefault(); e.clipboardData.setData('text/plain', BK.clip.text); if (e.type === 'cut') removeNote(n.id);
};
document.addEventListener('copy', copyBox); document.addEventListener('cut', copyBox);
document.addEventListener('paste', e => {
  if (getPage() !== 'presentation' || !S.g) return;
  const pic = [...(e.clipboardData?.files || [])].find(f => /^image\//.test(f.type)), text = (e.clipboardData?.getData('text/plain') || '').replace(/\r/g, '').trim(), pg = currentPage();
  if (!pg || (typingNow() && !(pic && !text && $('presPages').contains(document.activeElement)))) return;
  if (pic && !text) { e.preventDefault(); commitEdit(); addPicture(pic, pg); return; }
  if (!text) return; e.preventDefault();
  if (BK.clip && BK.clip.text === text) { copyNote(BK.clip.n, pg.dataset.pk, BK.clip.fmt); return; }
  const id = newId('n'), w = 460; noteEdit(l => l.push({ id, pk: pg.dataset.pk, style: 'plain', ...placeNote(pg, w, 60), w, head: '', text: text.slice(0, 4000) })); BK.sel = id; refreshNotes(); noteEl(id)?.focus({ preventScroll: true });
});
$('presPages').addEventListener('dragover', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } });
$('presPages').addEventListener('drop', async e => {
  const fs = [...(e.dataTransfer?.files || [])]; if (!fs.length) return; e.preventDefault();
  const pg = e.target.closest('.bpage'), pics = fs.filter(f => /^image\//.test(f.type)); if (!pg) return;
  if (!pics.length) { $('presMsg').textContent = 'Only pictures can be dropped on a page.'; return; }
  const r = pg.getBoundingClientRect(), k = r.width / pg.offsetWidth * bkPS(); let i = 0;
  for (const f of pics) { await addPicture(f, pg, [(e.clientX - r.left) / k + i * 20, (e.clientY - r.top) / k + i * 20]); i++; pg.isConnected; }
});
/* ----- the look of any text on a page: size, bold, italic, alignment and colour, from the bar above the pages. Kept by the
   same place as the wording, for the whole heading or box; bold and italic can also be given to a few words of a box ----- */
const FMT_COLS = [['#1F2B26', 'Ink'], ['#5F6964', 'Grey'], ['#2F5A3C', 'Green'], ['#9A4B2C', 'Rust'], ['#FFFFFF', 'White']];
const FMT_PTS = [5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 54, 60, 72, 88, 104];
const fmtBlock = t => t.tagName === 'SPAN' ? t.parentElement : t;
const pxPt = () => bkMm() / pageL() / 0.352778;   // a page pixel in points on the paper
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
const ICO = { left: 'M2 3h12M2 6.5h7M2 10h12M2 13.5h7', center: 'M2 3h12M4.5 6.5h7M2 10h12M4.5 13.5h7', right: 'M2 3h12M7 6.5h7M2 10h12M7 13.5h7', ul: 'M6 4h8M6 8h8M6 12h8M2.5 4h.01M2.5 8h.01M2.5 12h.01', undo: 'M6 3 3 6l3 3M3.5 6H10a3.5 3.5 0 0 1 0 7H7', redo: 'm10 3 3 3-3 3M12.5 6H6a3.5 3.5 0 0 0 0 7h3', front: 'M2.5 2.5h8v8h-8zM13.5 6v7.5H6', back: 'M10 2.5H2.5V10M5.5 5.5h8v8h-8z', dup: 'M5.5 5.5h8v8h-8zM3 10.5h-.5v-8h8V3M9.5 7.7v3.6M7.7 9.5h3.6', del: 'M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4M6.7 6.5v4.5M9.3 6.5v4.5' };
const ico = k => `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="${k === 'ul' ? 1.8 : 1.5}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
const BAR = $('presBar');
BAR.innerHTML = `<div class="bargrp"><button type="button" data-nb="undo" id="prUndo" title="Undo (Ctrl+Z)" aria-label="Undo">${ico('undo')}</button><button type="button" data-nb="redo" id="prRedo" title="Redo (Ctrl+Y)" aria-label="Redo">${ico('redo')}</button></div>
  <div class="bargrp"><button type="button" class="lab" data-nb="plain" title="Add a text box to this page">+ Text</button><button type="button" class="lab" data-nb="sub" title="Add a heading to this page">+ Heading</button><button type="button" class="lab" data-nb="pic" title="Add a picture to this page. You can also drop one on the page, or paste it">+ Picture</button></div>
  <div class="fmtbar" role="group" aria-label="What is selected" hidden></div><span class="note barhint">Click text to type. Drag a box or picture to move it.</span><input type="file" id="presPic" accept="image/*" hidden>`;
const FMT = BAR.querySelector('.fmtbar');
/* what the bar acts on: the words being typed in, or every piece of text in the chosen box */
function fmtTargets() {
  const a = document.activeElement; if (a?.dataset?.fk && $('presPages').contains(a)) return [a];
  return [...(noteEl(BK.sel)?.querySelectorAll('[data-nf]') || [])];
}
function paintFmt() {
  updateUndo(); const T = fmtTargets(), t = T[0], n = noteOf(BK.sel), had = FMT.contains(document.activeElement) ? document.activeElement.dataset.fm || document.activeElement.dataset.nb : null;
  FMT.hidden = !t && !n; BAR.querySelector('.barhint').hidden = !FMT.hidden; if (FMT.hidden) { FMT.innerHTML = ''; return; }
  const btn = (k, title, html, on, cls = '') => `<button type="button" class="${cls}${on ? ' on' : ''}" data-fm="${k}" title="${title}" aria-label="${title}"${on == null ? '' : ` aria-pressed="${!!on}"`}>${html}</button>`, sep = '<span class="sep"></span>'; let h = '';
  if (n && n.t !== 'img') h += `<select data-nstyle aria-label="Kind of box" title="Kind of box">${NOTE_STYLES.map(([v, l]) => `<option value="${v}"${n.style === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  if (t) {
    const f = S.g?.booklet?.fmt?.[t.dataset.fk] || {}, cs = getComputedStyle(fmtBlock(t)), al = f.a || { start: 'left', end: 'right' }[cs.textAlign] || cs.textAlign;
    h += btn('s-', 'Smaller', 'A&minus;') + `<span class="fmsz" title="Size on the printed page">${Math.round(parseFloat(cs.fontSize) * pxPt())} pt</span>` + btn('s+', 'Larger', 'A+') + sep
      + btn('b', 'Bold (Ctrl+B)', '<b>B</b>', parseInt(cs.fontWeight, 10) >= 600) + btn('i', 'Italic (Ctrl+I)', '<i>I</i>', !!f.i) + (n && t.dataset.nf === 'text' ? btn('ul', 'Bullets', ico('ul'), /^• /.test(n.text || '')) : '') + sep
      + [['left', 'Line up on the left'], ['center', 'Centre'], ['right', 'Line up on the right']].map(([a, l]) => btn('a:' + a, l, ico(a), al === a)).join('') + sep
      + FMT_COLS.map(([c, l]) => btn('c:' + c, l, '', f.c === c, 'sw').replace('data-fm', `style="background:${c}" data-fm`)).join('')
      + (Object.keys(f).length ? `<button type="button" data-fm="reset" title="Back to the booklet’s own style">Reset</button>` : '');
  }
  if (n) h += (t ? sep : '') + (n.t === 'img' ? `<button type="button" data-nb="swap">Replace</button>${n.cap == null ? '<button type="button" data-nb="cap">Add caption</button>' : ''}` : '')
    + `<button type="button" data-nb="front" title="Bring to the front" aria-label="Bring to the front">${ico('front')}</button><button type="button" data-nb="back" title="Send to the back" aria-label="Send to the back">${ico('back')}</button><button type="button" data-nb="dup" title="Duplicate (Ctrl+D)" aria-label="Duplicate">${ico('dup')}</button><button type="button" data-nb="del" title="Delete" aria-label="Delete">${ico('del')}</button>`;
  FMT.innerHTML = h; if (had) FMT.querySelector(`[data-fm="${had}"], [data-nb="${had}"]`)?.focus();
}
function fmtApply(op) {
  const T = fmtTargets(); if (!T.length || !S.g) return;
  const el = T[0].closest('[data-note]'), id = el?.dataset.note, live = document.activeElement === T[0] && T[0].dataset.nf === 'text', sel = getSelection();
  if (live && (op === 'b' || op === 'i') && !sel.isCollapsed && T[0].contains(sel.anchorNode)) { document.execCommand('styleWithCSS', false, false); document.execCommand(op === 'b' ? 'bold' : 'italic'); return; }   // just the words chosen
  if (id && live && (op === 'b' || op === 'i' || op === 'ul')) { commitEdit(); }
  const before = JSON.stringify(S.g), b = S.g.booklet = { ...(S.g.booklet || {}) }, F = b.fmt = { ...(b.fmt || {}) };
  if (id && (op === 'ul' || op === 'b' || op === 'i' || op === 'reset')) {
    b.boxes = noteList().map(n => ({ ...n })); const n = noteOf(id);
    if (n?.text) {
      if (op === 'ul') { const L = runLines(noteRuns(n)), on = L.filter(l => l.length).every(l => /^• /.test(runsText(l))); setWords(n, joinLines(L.map(l => !l.length ? l : on ? dropFront(l, 2) : /^• /.test(runsText(l)) ? l : [['• ', ''], ...l]))); }
      else setWords(n, joinLines([noteRuns(n).map(([t, f]) => [t, op === 'reset' ? '' : f.replace(op === 'b' ? /[br]/g : 'i', '')])]));   // the whole box: what single words had goes
    }
  }
  if (op !== 'ul') {
    const bold = !(parseInt(getComputedStyle(fmtBlock(T[0])).fontWeight, 10) >= 600), ital = !F[T[0].dataset.fk]?.i;
    for (const t of T) {
      const k = t.dataset.fk, f = { ...(F[k] || {}) }, fs0 = +fmtBlock(t).dataset.fs0 || 14;
      if (op === 's+' || op === 's-') { const pt = fs0 * (f.s || 1) * pxPt(), to = op === 's+' ? FMT_PTS.find(v => v > pt + 0.4) : FMT_PTS.findLast(v => v < pt - 0.4); if (to) f.s = +clamp(to / pxPt() / fs0, 0.3, 8).toFixed(3); if (Math.abs((f.s || 1) - 1) < 0.02) delete f.s; }
      if (op === 'b') f.b = bold;
      if (op === 'i') { if (ital) f.i = true; else delete f.i; }
      if (op.startsWith('a:')) { const a = op.slice(2); if (f.a === a || (a === 'left' && !f.a)) delete f.a; else f.a = a; }
      if (op.startsWith('c:')) { const c = op.slice(2); if (f.c === c) delete f.c; else f.c = c; }
      if (op === 'reset') for (const x in f) delete f[x];
      if (Object.keys(f).length) F[k] = f; else delete F[k];
    }
  }
  if (!Object.keys(F).length) delete b.fmt;
  if (before === JSON.stringify(S.g)) return;
  pushHistory(before); saveGarden();
  if (id && (op === 'ul' || op === 'b' || op === 'i' || op === 'reset')) { refreshNotes(); if (live) editNote(id, 'text'); else if (!BAR.contains(document.activeElement)) noteEl(id)?.focus({ preventScroll: true }); return; }
  applyFmt($('presPages')); layoutLeaders($('presPages')); checkExtraFit($('presPages')); fillThumbs(); paintFmt();
}
function barDo(op) {
  const n = noteOf(BK.sel);
  if (op === 'undo' || op === 'redo') { commitEdit(); if (op === 'undo') undo(); else redo(); return; }
  if (op === 'plain' || op === 'sub') { addNote(currentPage(), op); return; }
  if (op === 'pic' || op === 'swap') { commitEdit(); BK.pic = { pk: currentPage()?.dataset.pk, swap: op === 'swap' ? n?.id : null }; $('presPic').click(); return; }
  if (!n) return; commitEdit();
  if (op === 'del') { removeNote(n.id); return; }
  if (op === 'dup') { copyNote(noteOf(n.id), n.pk, noteFmt(n.id)); return; }
  if (op === 'cap') { oneNote(n.id, m => { m.cap = ''; }, true); refreshNotes(); editNote(n.id, 'cap'); return; }
  if (op === 'front' || op === 'back') { noteEdit(l => { const i = l.findIndex(m => m.id === n.id), [m] = l.splice(i, 1); if (op === 'front') l.push(m); else l.unshift(m); }); refreshNotes(); noteEl(n.id)?.focus({ preventScroll: true }); }
}
const barHit = e => { const b = e.target.closest('[data-fm], [data-nb]'); if (!b || b.disabled) return; if (b.dataset.fm) fmtApply(b.dataset.fm); else barDo(b.dataset.nb); };
BAR.addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });   // the text keeps the cursor
BAR.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
BAR.addEventListener('click', barHit);
BAR.addEventListener('change', e => {
  if (e.target.id === 'presPic') { const f = e.target.files?.[0], p = BK.pic; e.target.value = ''; if (f && p) addPicture(f, [...$('presPages').querySelectorAll('.bpage')].find(x => x.dataset.pk === p.pk), null, p.swap); return; }
  if (e.target.dataset.nstyle !== undefined && noteOf(BK.sel)) {
    const id = BK.sel, v = e.target.value, el = noteEl(id), pg = el.closest('.bpage'), H = pageUnits(pg).H;
    oneNote(id, n => { n.style = v; if (v === 'boxed' && n.ax == null) { n.ax = Math.max(12, Math.round(n.x - 90)); n.ay = Math.round(Math.min(H - 12, n.y + el.offsetHeight / bkPS() + 60)); } });
    refreshNotes(); if (v === 'heading' && !noteOf(id).head) editNote(id, 'head'); else noteEl(id)?.focus({ preventScroll: true });
  }
});
/* ----- pages made before their contents could be moved: each piece becomes a box, just where it stands ----- */
async function freeOldPages(gen) {
  const wrap = $('presPages'), old = () => extraList().filter(x => x.blocks?.length && wrap.querySelector(`.bpage[data-sec="${CSS.escape(x.id)}"] .xbody`));
  if (!old().length) return;
  await Promise.all([...wrap.querySelectorAll('.xfig img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
  if (gen !== pagesGen || !S.g || getPage() !== 'presentation') return;
  const q = bkPS(), b = S.g.booklet = { ...S.g.booklet, boxes: [...noteList()], fmt: { ...(S.g.booklet.fmt || {}) }, extra: extraList().map(x => ({ ...x })) };
  for (const x of b.extra) {
    const pg = wrap.querySelector(`.bpage[data-sec="${CSS.escape(x.id)}"]`), body = pg?.querySelector('.xbody'); if (!body || !x.blocks?.length) continue;
    const H = pageUnits(pg).H, u = v => +(v / q).toFixed(1);
    x.blocks.forEach((bl, i) => {
      const el = body.children[i]; if (!el) return;
      const id = newId('n') + i, n = { id, pk: pg.dataset.pk, x: u(el.offsetLeft), y: Math.min(u(el.offsetTop), H - 40), w: u(el.offsetWidth) }, was = b.fmt[`set:x:${x.id}:${bl.id}`], cap = b.fmt[`set:x:${x.id}:${bl.id}:cap`];
      if (bl.t === 'img') { const im = el.querySelector('img'), r = im?.naturalWidth ? im.naturalHeight / im.naturalWidth : 0.6, w = im ? Math.min(im.offsetWidth, im.offsetHeight / r) : el.offsetWidth; Object.assign(n, { t: 'img', img: bl.img, r: +r.toFixed(4), w: u(w) }); if (bl.cap) n.cap = bl.cap; if (cap) b.fmt[`note:${id}:cap`] = cap; }
      else { const m = document.createRange(); m.selectNodeContents(el); const words = m.getBoundingClientRect().width / (pg.getBoundingClientRect().width / pg.offsetWidth) / q; n.w = Math.round(clamp(words + 30, 200, n.w));   // as wide as its words, so there is room to move it
        Object.assign(n, { style: bl.t === 'h' ? 'sub' : 'plain', head: '', text: bl.text || '' }); if (was) b.fmt[`note:${id}:text`] = was; }
      delete b.fmt[`set:x:${x.id}:${bl.id}`]; delete b.fmt[`set:x:${x.id}:${bl.id}:cap`]; b.boxes.push(n);
    });
    x.blocks = []; body.innerHTML = '';
  }
  if (!Object.keys(b.fmt).length) delete b.fmt;
  saveGarden(); refreshNotes();
}
