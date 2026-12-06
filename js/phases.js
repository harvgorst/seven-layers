/* the phase strip along the top of the plan: All, then each phase by number, name and rough date, then Add phase.
   Picking a phase shows it in full colour with the others faint and grey, and new plants go into it. Double-click a
   phase (or add one) to name and date it; a phase can be removed there too, its plants joining the phase before it */
let phStripKey = '', phEdit = null;   // phEdit: { k, before } while a phase's name and date are being edited
function phaseCounts() {
  const c = {};
  for (const x of S.g?.plantings || []) if (!plantById(x.plantId)?.existing) c[phaseOf(x)] = (c[phaseOf(x)] || 0) + Math.max(1, x.qty || 1);
  for (const a of S.g?.areas || []) if (a.kind === 'drift') c[phaseOf(a)] = (c[phaseOf(a)] || 0) + driftQty(a);
  return c;
}
function renderPhaseStrip() {
  const el = $('phaseStrip'); if (!el) return;
  if (!S.g) { el.hidden = true; phStripKey = ''; return; }
  const n = phaseCount(), v = S.phaseView || 0, cur = curPhase();
  if (v > n) S.phaseView = 0;
  const key = JSON.stringify([S.g.id, n, v, cur, phEdit?.k, Array.from({ length: n }, (_, i) => [phaseName(i + 1), phaseDate(i + 1)])]);
  el.hidden = false; if (key === phStripKey) return; phStripKey = key;
  const chip = k => { const nm = phaseName(k), dt = phaseDate(k), on = v === k, mark = !v && n > 1 && k === cur;
    return `<button type="button" class="phc${on ? ' on' : ''}${mark ? ' cur' : ''}" data-ph="${k}" aria-pressed="${on}" title="${esc(phaseTitle(k))}. ${on ? 'New plants go into this phase. ' : mark ? 'New plants go into this phase while all phases show. ' : 'Click to work on this phase. '}Double-click to name and date it">`
      + `<b>${k}</b>${nm ? `<span class="nm">${esc(nm)}</span>` : n > 1 ? '' : '<span class="nm">Phase 1</span>'}${dt ? `<span class="dt">${esc(dt)}</span>` : ''}</button>`; };
  el.innerHTML = `<span class="lbl">Phases</span>${n > 1 ? `<button type="button" class="phc all${v ? '' : ' on'}" data-ph="0" aria-pressed="${!v}" title="Every phase in its own colours">All</button>` : ''}`
    + Array.from({ length: n }, (_, i) => chip(i + 1)).join('')
    + (n < PHMAX ? `<button type="button" class="phc add" data-phadd title="Add a phase after the last one">+ Add phase</button>` : '');
  paintPhaseEdit();
}
function setPhaseView(k) {
  k = clamp(Math.round(k) || 0, 0, phaseCount());
  if (k) S.phaseCur = k;
  if (S.phaseView === k) { renderPhaseStrip(); return; }
  S.phaseView = k; BK.plans = null; select(null); renderLayers(); renderMap();
}
function openPhaseEdit(k) { closePhaseEdit(); phEdit = { k, before: JSON.stringify(S.g) }; phStripKey = ''; renderPhaseStrip(); const i = $('phEditName'); i?.focus(); i?.select(); }
function closePhaseEdit() {
  if (!phEdit) return;
  const { before } = phEdit; phEdit = null; $('phaseEdit').hidden = true; phStripKey = '';
  if (S.g && before !== JSON.stringify(S.g)) { pushHistory(before); saveGarden(); }
  renderPhaseStrip(); if (getPage() === 'presentation') renderPresSettings();
}
function paintPhaseEdit() {
  const box = $('phaseEdit');
  if (!phEdit || !S.g || phEdit.k > phaseCount()) { box.hidden = true; return; }
  const k = phEdit.k, c = phaseCounts()[k] || 0, n = phaseCount();
  if (!box.hidden && box.dataset.k === String(k) && box.contains(document.activeElement)) return;
  box.dataset.k = k; box.hidden = false;
  box.innerHTML = `<div class="lbl">Phase ${k}${c ? ` · ${plural(c, 'plant')}` : ''}</div>
    <label class="field"><span>Name</span><input type="text" id="phEditName" maxlength="80" value="${esc(phaseName(k))}" placeholder="e.g. ${['Trees and hedging', 'Perennials and grasses', 'Bulbs'][k - 1] || 'Underplanting'}"></label>
    <label class="field"><span>When</span><input type="text" id="phEditDate" maxlength="40" value="${esc(phaseDate(k))}" placeholder="e.g. ${['Winter 2026', 'Spring 2027', 'October 2027'][k - 1] || 'Year ' + k}"></label>
    <div class="row" style="justify-content:space-between;gap:6px">${n > 1 ? `<button type="button" class="btn sm danger" data-phremove="${k}">Remove phase ${k}</button>` : '<span></span>'}<button type="button" class="btn sm" data-phdone>Done</button></div>`;
  const chip = $('phaseStrip').querySelector(`[data-ph="${k}"]`), wrap = box.parentElement.getBoundingClientRect();
  box.style.left = chip ? Math.max(6, Math.min(chip.getBoundingClientRect().left - wrap.left, wrap.width - 300)) + 'px' : '6px';
}
function addPhase() {
  if (!S.g || phaseCount() >= PHMAX) return;
  const before = JSON.stringify(S.g), ps = ensurePhases(); ps.push({ name: '', date: '' });
  pushHistory(before); saveGarden(); S.phaseView = S.phaseCur = ps.length; BK.plans = null; select(null);
  renderLayers(); renderMap(); openPhaseEdit(ps.length);
}
/* a removed phase's plants join the phase before it (or, for phase 1, the next), and later phases move up one */
function removePhase(k) {
  const n = phaseCount(); if (!S.g || n < 2 || k < 1 || k > n) return;
  const c = phaseCounts()[k] || 0, to = k > 1 ? k - 1 : 1;
  if (c && !confirm(`Phase ${k} has ${plural(c, 'plant')}. Removing the phase moves ${c === 1 ? 'it' : 'them'} into ${k > 1 ? 'phase ' + (k - 1) : 'what becomes phase 1'}.`)) return;
  const before = phEdit?.before || JSON.stringify(S.g); phEdit = null; $('phaseEdit').hidden = true;
  const ps = ensurePhases(); ps.splice(k - 1, 1);
  for (const x of [...S.g.plantings, ...S.g.areas]) { const p = phaseOf(x); const q = p === k ? to : p > k ? p - 1 : p; if (q > 1) x.phase = q; else delete x.phase; }
  if (S.g.sheet?.phase) S.g.sheet.phase = S.g.sheet.phase === k ? 0 : S.g.sheet.phase > k ? S.g.sheet.phase - 1 : S.g.sheet.phase;
  pushHistory(before); saveGarden();
  S.phaseView = S.phaseView === k ? (n - 1 > 1 ? Math.min(k, n - 1) : 0) : S.phaseView > k ? S.phaseView - 1 : S.phaseView;
  S.phaseCur = Math.min(S.phaseCur || 1, n - 1);
  BK.plans = null; select(null); refreshDerived(); renderLayers(); renderMap(); if (getPage() === 'presentation') renderPresSettings();
}
$('phaseStrip').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !S.g) return;
  if (b.dataset.phadd !== undefined) { addPhase(); return; }
  if (b.dataset.ph !== undefined) { if (phEdit && phEdit.k !== +b.dataset.ph) closePhaseEdit(); setPhaseView(+b.dataset.ph); }
});
$('phaseStrip').addEventListener('dblclick', e => { const b = e.target.closest('[data-ph]'); if (b && +b.dataset.ph) openPhaseEdit(+b.dataset.ph); });
$('phaseEdit').addEventListener('input', e => {
  if (!phEdit || !S.g) return;
  const ps = ensurePhases(), p = ps[phEdit.k - 1]; if (!p) return;
  if (e.target.id === 'phEditName') p.name = e.target.value.slice(0, 80);
  if (e.target.id === 'phEditDate') p.date = e.target.value.slice(0, 40);
  BK.plans = null; renderPhaseStrip();
});
$('phaseEdit').addEventListener('click', e => {
  if (e.target.closest('[data-phdone]')) closePhaseEdit();
  const r = e.target.closest('[data-phremove]'); if (r) removePhase(+r.dataset.phremove);
});
$('phaseEdit').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closePhaseEdit(); } });
document.addEventListener('pointerdown', e => { if (phEdit && !e.target.closest('#phaseEdit, #phaseStrip')) closePhaseEdit(); });
