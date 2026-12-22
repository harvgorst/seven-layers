'use strict';
const ROLES = { canopy: 'Canopy', understory: 'Understory', shrub: 'Shrub', herbaceous: 'Herbaceous', ground: 'Ground cover', tuber: 'Tubers & bulbs', climber: 'Climbers' };
const OLD_ROLES = { structure: 'shrub', screening: 'shrub', feature: 'herbaceous', filler: 'herbaceous', edible: 'understory' };
const layerOf = r => ROLES[r] ? r : (OLD_ROLES[r] || 'herbaceous');
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const FLOWER_COLOURS = [['White','#FFFFFF'],['Cream','#F3EBC8'],['Pale yellow','#F4E58A'],['Yellow','#F2C531'],['Gold','#E0A526'],['Orange','#E8862F'],['Apricot','#F1B48A'],['Coral','#EE7F6E'],
  ['Red','#C92F2F'],['Crimson','#9E1F3A'],['Burgundy','#6E1E33'],['Magenta','#C2307E'],['Hot pink','#E4549A'],['Pink','#EE9BBE'],['Pale pink','#F6CFDB'],['Lilac','#C9A7D9'],
  ['Lavender','#A894D2'],['Violet','#7B5BB5'],['Purple','#5E3A8C'],['Blue','#4A6FC2'],['Sky blue','#8EB6E3'],['Lime green','#B9CF6A'],['Green','#7FA35A'],['Bronze','#9C6B3A']];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const FOLIAGE = { evergreen: 'Evergreen', semi: 'Semi-evergreen', deciduous: 'Deciduous' };
/* interest beyond flowers: [label, usual first month, usual last month, usual colour] */
/* the one season a plant is grown for: its interest. Flowers and harvest keep the older fields (crop), the rest take interestKind */
const KINDS = { flowers: ['Flowers', 'in flower', 'Flower colour'], harvest: ['Harvest', 'harvest', 'Harvest colour'], berries: ['Berries or fruit', 'berries or fruit', 'Berry colour'], foliage: ['Foliage colour', 'foliage colour', 'Leaf colour'], autumn: ['Autumn colour', 'autumn colour', 'Autumn colour'], stems: ['Stems or bark', 'stems or bark', 'Stem colour'], seedheads: ['Seed heads', 'seed heads', 'Seed head colour'] };
const interestOf = p => p?.crop ? 'harvest' : KINDS[p?.interestKind] ? p.interestKind : 'flowers';
const interestName = p => KINDS[interestOf(p)][0];
function setInterest(p, k) { if (!KINDS[k]) k = 'flowers'; p.crop = k === 'harvest'; if (k === 'flowers' || k === 'harvest') delete p.interestKind; else p.interestKind = k; }
/* "Flowers Jun–Aug", or '' when no months are set */
const interestText = p => { const ms = flowerMonths(p); return ms.length ? `${interestName(p)} ${ms.length === 12 ? 'all year' : spanText(ms)}` : ''; };
const INTEREST = { berries: ['Berries or fruit', 9, 12, '#C92F2F'], autumn: ['Autumn colour', 10, 11, '#E8862F'], stems: ['Winter stems or bark', 11, 3, '#9E1F3A'], seedheads: ['Seed heads', 9, 2, '#9C6B3A'], foliage: ['Foliage colour', 4, 10, '#B9CF6A'] };
const EVERGREEN = '#5E8A4E';
const STATUS = { retain: 'Retain', prune: 'Retain & prune', remove: 'Remove' };
const TOOLS = [
  { id: 'select', label: 'Select', key: 'V or Space' },
  { id: 'plant', label: 'Plant', key: 'P', sw: 'var(--r-shrub)', round: true },
  { id: 'row', label: 'Row', key: 'R', icon: 'row' },
  { id: 'measure', label: 'Measure', key: 'M', icon: 'measure' },
  { id: 'text', label: 'Label', key: 'L', icon: 'text' },
  { id: 'bed', label: 'Area', key: 'A or B', icon: 'bed' },
  { id: 'tree', label: 'Existing', key: 'E', icon: 'tree' },
];
/* one short sentence per tool; the full list of keys and mouse moves is under ? */
const HINTS = {
  select: 'Click to select, or double-click to pick whatever is under the pointer. Drag empty space to move around. Press ? for keys and shortcuts.',
  row: 'Click where the row starts, then where it ends: the plants are spaced evenly. Shift keeps it level, upright or at 45°.',
  measure: 'Click two points to measure the distance between them.',
  text: 'Click on the plan to put a label there, then type it in the bar above. Drag a label to move it; Delete removes it.',
  tree: 'Choose the plant below, then drag from its trunk out to the edge of its spread. A click alone uses its usual spread.',
  bed: 'Click round the edge and then on the first point again, or choose Rectangle or Circle and drag. Click an area to change it.',
  block: 'Click each corner; click the first again to close a building. Enter finishes a fence, Esc cancels.',
  plant: 'Pick a species in the plant library, then click or drag on the plan to place it.',
  crop: 'Crop the plot: drag a box round the part to keep. Esc cancels; Ctrl+Z puts it back.',
  scale: 'Click two points a known distance apart, such as the ends of a measured fence.',
};

const PREF_DEFAULTS = { labelSize: 1, showLabels: true, labelMode: 'code', labelQty: true, labelCultivar: true, showGrid: true, gridStep: 'auto', gridStrength: 'normal', showRulers: true, showScale: true, snap: 0.1, currency: '£', roleColors: {}, theme: 'drafting', themeV: 1, pgridSpace: 0.3, oudolf: false, esriKey: '', labelPlace: 'edge' };
/* the lettering on the plan. Each theme names its face in --f-plan; prints set S.print.font. Label widths are measured
   in that face (falling back to whatever the browser actually has), so labels pack tightly and never overlap */
const GEORGIA = 'Georgia, "Times New Roman", serif';
const PLEX = { family: 'IBM Plex Sans Condensed', files: {
  400: 'https://fonts.gstatic.com/s/ibmplexsanscondensed/v15/Gg8lN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHbau.ttf',
  500: 'https://fonts.gstatic.com/s/ibmplexsanscondensed/v15/Gg8gN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHY5a64vr.ttf',
  600: 'https://fonts.gstatic.com/s/ibmplexsanscondensed/v15/Gg8gN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHY527Ivr.ttf' } };
let PLAN_CSS = null, INK_CACHE = null;
const MW = new Map(), MCTX = document.createElement('canvas').getContext('2d');
function planFamily() { return S.print?.font || (PLAN_CSS ??= getComputedStyle(document.documentElement).getPropertyValue('--f-plan').trim() || GEORGIA); }
/* the weights the plan uses: a sans face sets quantities in medium and names in semibold; the serif stays as it was */
function planType() { const fam = planFamily(), sans = /sans/i.test(fam); return sans ? { fam, sans, num: 500, name: 400, bold: 600 } : { fam, sans, num: 400, name: 400, bold: 700 }; }
/* the width of txt at font-size 1, in the plan face */
function textW(txt, weight = 400, fam = planFamily()) {
  const k = weight + '|' + fam + '|' + txt; let w = MW.get(k);
  if (w == null) { MCTX.font = `${weight} 100px ${fam}`; w = MCTX.measureText(txt).width / 100; MW.set(k, w); }
  return w;
}
/* how wide the plan face is next to Georgia, for the few places that still count characters (tuned for Georgia) */
function planWk() { const t = 'Lavandula ang 12 Ger roz', fam = planFamily(); return fam === GEORGIA ? 1 : textW(t, planType().name, fam) / textW(t, 400, GEORGIA); }   // at the weight labels are set in
if (document.fonts) document.fonts.addEventListener('loadingdone', () => { MW.clear(); if (typeof renderMapSoon === 'function' && S.g) renderMapSoon(); });
/* the plan face's files, for prints: registered with the page (so widths measure right) and kept for the PDF */
let PLEX_DATA = null;
async function plexFiles() {
  if (PLEX_DATA) return PLEX_DATA;
  try {
    const out = {};
    for (const [w, url] of Object.entries(PLEX.files)) {
      const buf = await (await fetch(url)).arrayBuffer();
      if (!document.fonts.check(`${w} 12px "${PLEX.family}"`)) { const ff = new FontFace(PLEX.family, buf, { weight: w }); await ff.load(); document.fonts.add(ff); }
      let bin = ''; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
      out[w] = btoa(bin);
    }
    MW.clear(); return (PLEX_DATA = out);
  } catch { return null; }
}
/* the face a print uses: the booklet and plan sheet are always in the Drafting table house style, so Plex whatever the
   app theme, as long as its files load (for the PDF and the booklet picture); else Georgia */
async function printFont() { return await plexFiles() ? `"${PLEX.family}", sans-serif` : GEORGIA; }
const THEMES = {
  drafting: { name: 'Drafting table', note: 'Ink on pale drafting film, with narrow technical lettering.', bar: '#F8F9F5', barInk: '#1F2B26', bg: '#ECEEE8', cols: ['#F8F9F5', '#2F5A3C', '#CCD2CA'], font: '"IBM Plex Sans Condensed", "Arial Narrow", sans-serif' },
  eiderdown: { name: 'Eiderdown', note: 'Cream and calm, with serif type.', bar: '#FBF8F1', barInk: '#2F2B25', bg: '#F4EFE4', cols: ['#FBF8F1', '#667D5E', '#E0D7C6'], font: '"Cormorant Garamond", Georgia, serif' },
  woodwork: { name: 'Woodwork', note: 'Dark oak and walnut browns, serif type.', bar: '#2E231B', barInk: '#EDE0CA', bg: '#241B15', cols: ['#F5ECDC', '#C99A5B', '#4A3A2C'], font: '"Cormorant Garamond", Georgia, serif' },
  xp: { name: '98', note: 'A classic grey, bevelled late-90s-style window on a blue desktop.', bar: 'linear-gradient(90deg, #0A246A, #A6CAF0)', barInk: '#FFFFFF', bg: '#3A6EA5', cols: ['#D4D0C8', '#0A246A', '#FFFFFF'], font: 'Tahoma, Verdana, sans-serif' },
  root: { name: 'root', note: 'Two-tone terminal green on black, monospace, with a little Japanese.', bar: '#111410', barInk: '#9BE86A', bg: '#0C0E0B', cols: ['#121610', '#9BE86A', '#263022'], font: '"IBM Plex Mono", monospace', jp: '庭 ' },
};
const THEME_FONTS = { drafting: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Condensed:wght@400;500;600&display=swap', root: 'https://fonts.googleapis.com/css2?family=DotGothic16&family=IBM+Plex+Mono:ital,wght@0,400;0,600;1,400&family=Noto+Sans+JP:wght@400;600&display=swap' };
function applyTheme(t) {
  if (!THEMES[t]) t = 'drafting';
  PLAN_CSS = null; INK_CACHE = null; MW.clear();
  document.documentElement.dataset.skin = t;
  try { localStorage.setItem('gpm.theme', t); } catch {}
  const href = THEME_FONTS[t];
  if (href && !document.querySelector(`link[data-theme-font="${t}"]`)) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.dataset.themeFont = t; document.head.appendChild(l); }
}
(() => { let t = null; try { t = localStorage.getItem('gpm.theme'); } catch {} applyTheme(t); })();
const ROLE_DEFAULTS = { canopy: '#2F5A3C', understory: '#4B807B', shrub: '#7E9A55', herbaceous: '#9C5378', ground: '#A39543', tuber: '#B97B42', climber: '#5D6FA3', existing: '#3B6B4A' };
function applyRoleColours() {
  const rc = S.prefs.roleColors || {}, mw = document.querySelector('.mapwrap'), sr = document.querySelector('.sheetref');
  for (const k of Object.keys(ROLE_DEFAULTS)) {
    const v = rc[k] && /^#[0-9a-f]{6}$/i.test(rc[k]) ? rc[k] : null, name = k === 'existing' ? '--exist' : '--r-' + k;
    for (const el of [document.documentElement, mw, sr]) { if (!el) continue; if (v) el.style.setProperty(name, v); else el.style.removeProperty(name); }
  }
}
const S = {
  db: null, assets: null, online: false,
  plants: [], gardens: [], g: null,
  tool: 'select', activePlant: null, view: 'mature',
  sel: null, multi: [], editPlant: null, layers: new Set(), showExisting: true, confirm: null,
  drag: null, history: [], future: [], loaded: false, filter: '',
  zoom: 1, cx: null, cy: null, pinch: null, space: false,
  prefs: { ...PREF_DEFAULTS }, prefsLoaded: false,
  draw: null, hover: null, hoverShift: false, ptr: null, cal: null, row: null, rowGap: null, rowMade: 0, meas: null, clip: null, print: null, season: 0, sun: { on: false, doy: 172, mins: 720, hours: false, play: null }, blk: null, blockSel: null, ulHidden: false, localUl: null, busy: false, newGarden: false,
};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const snap = v => { const st = clamp(num(S.prefs.snap, 0.1), 0.05, 1); return st > 0 ? Math.round(Math.round(v / st) * st * 1000) / 1000 : Math.round(v * 1000) / 1000; };
const r2 = v => Math.round(v * 100) / 100;
const num = (v, d = 0) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const moneyFmt = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });   // made once: toLocaleString builds a formatter on every call
const money = v => (S.prefs.currency || '£') + moneyFmt.format(Math.round(v * 100) / 100);
/* a plant with no price shows a dash, not £0.00, and totals say how many are left out */
const priced = p => !!p && p.cost != null && p.cost !== '' && Number.isFinite(parseFloat(p.cost));
const priceOr = (p, v) => priced(p) ? money(v) : '—';
/* a rough estimate: the figure give or take the band, rounded out to £50 (or £100 over £2,000, £10 under £100), shown without pence */
const moneyWhole = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
const roughRange = (v, band = 15) => {
  if (!(v > 0)) return [0, 0];
  const k = clamp(num(band, 15), 0, 50) / 100, hi0 = v * (1 + k), step = hi0 >= 2000 ? 100 : hi0 >= 100 ? 50 : 10;
  return [Math.max(0, Math.floor(v * (1 - k) / step) * step), Math.ceil(hi0 / step) * step];
};
const moneyRange = ([a, c]) => { const m = x => (S.prefs.currency || '£') + moneyWhole.format(x); return a === c ? m(a) : `${m(a)}–${m(c)}`; };
const unpricedNote = rows => { const n = rows.filter(r => !priced(r.p)).length, k = rows.filter(r => r.tbc).length, s = [n && `${n} species not priced`, k && tbcCount(k)].filter(Boolean); return s.length ? ` (${s.join('; ')})` : ''; };
/* a plant that is not on the plan can have its quantity still to be confirmed: it is listed, but left out of every count and cost */
const tbcCount = k => `${k} ${k === 1 ? 'quantity' : 'quantities'} TBC, not counted`;
const tbcNote = rows => { const k = rows.filter(r => r.tbc).length; return k ? ` (${tbcCount(k)})` : ''; };
const qtyText = r => r.tbc ? (r.qty ? `${r.qty} + TBC` : 'TBC') : r.qty;
const lineText = r => r.tbc && !r.qty ? 'TBC' : priceOr(r.p, num(r.p?.cost) * r.qty) + (r.tbc && priced(r.p) ? ' + TBC' : '');
let plantIndex = null, plantIndexOf = null;
const plantBase = id => { if (plantIndexOf !== S.plants) { plantIndex = new Map(S.plants.map(p => [p.id, p])); plantIndexOf = S.plants; } return plantIndex.get(id); };   // the species as kept in the plant database
/* a garden can give a species its own colour, pattern and size (set on its plan), without touching the database or any
   other garden: plantById gives the species as this garden draws it. The database page and the species form use plantBase */
const SP_OWN = ['planColor', 'flowerColor', 'flowerColorName', 'planPattern', 'height', 'spread', 'spacing'], SPO = new WeakMap();
const plantById = id => { const p = plantBase(id), o = p && S.g?.spOver?.[id]; if (!o) return p;
  const k = JSON.stringify(o); let c = SPO.get(p); if (!c || c.k !== k) { c = { k, m: { ...p, ...o } }; SPO.set(p, c); } return c.m; };
const upsertPlant = rec => { S.plants = [...S.plants.filter(x => x.id !== rec.id), rec]; };
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
function setStatus(t, err) { const el = $('status'); el.textContent = t; el.classList.toggle('err', !!err); }
function plantLabel(p) {
  if (!p) return '?';
  if (S.prefs.labelMode === 'number') { const n = paletteNumber(p.id); return n ? String(n) : code(p); }
  const cv = S.prefs.labelCultivar ? n => withCultivar(n, p) : n => n;
  if (S.prefs.labelMode === 'common') return p.common ? cv(p.common) : code(p);
  if (S.prefs.labelMode === 'botanical') return p.botanical ? cv(p.botanical) : p.common ? cv(p.common) : '?';
  return code(p);
}
/* a common name is followed by its cultivar, in single quotes as it is written: Apple 'Bramley' (unless the name already says it).
   The cultivar is its own field, or else the quoted part of the botanical name, as in Lavandula angustifolia 'Hidcote' */
function withCultivar(name, p) {
  const cv = String(p?.cultivar || '').trim() || (String(p?.botanical || '').match(/['‘’"“”]([^'‘’"“”]+)['‘’"“”]/)?.[1] || ''), bare = cv.replace(/^['‘’"“”]+|['‘’"“”]+$/g, '').trim();
  if (!bare || name.toLowerCase().includes(bare.toLowerCase())) return name;
  return `${name} ‘${bare}’`;
}
/* in the presentation a plant is named by its common name and cultivar first, then the Latin name in faint italics;
   the cultivar is already in the common name, so the Latin keeps only the species */
const latinOf = p => String(p?.botanical || '').replace(/\s*['‘’"“”][^'‘’"“”]+['‘’"“”]\s*$/, '').replace(/\s*['‘’"“”][^'‘’"“”]+['‘’"“”]/, '').trim();
/* how the presentation sets its type, on screen and in the PDF (which falls back to Helvetica when Plex can't be embedded) */
const bkFonts = exp => ({ body: exp && BK.noplex ? 'Helvetica, Arimo, "Liberation Sans", Arial, sans-serif' : '"IBM Plex Sans Condensed", "Arial Narrow", sans-serif',
  bot: exp ? '"Times New Roman", Tinos, "Liberation Serif", Times, serif' : '"Source Serif 4", Georgia, serif' });
let measureCtx;
function fontW(t, font) { measureCtx ||= document.createElement('canvas').getContext('2d'); measureCtx.font = font; return measureCtx.measureText(t).width; }
/* the lines a plant's name takes when wrapped word by word to width w: the common name in semibold, the Latin in italic */
function keyLines(p, fs, w, exp) {
  const F = bkFonts(exp), cm = String(p?.common || '').trim(), parts = cm ? [[withCultivar(cm, p), `600 ${fs}px ${F.body}`], [latinOf(p), `italic ${fs}px ${F.bot}`]] : [[withCultivar(latinOf(p) || String(p?.botanical || ''), p), `italic 600 ${fs}px ${F.bot}`]];
  let lines = 1, x = 0;
  for (const [txt, font] of parts) for (const wd of String(txt || '').split(/\s+/).filter(Boolean)) {
    const ww = fontW(wd, font) * 1.04, sp = x ? fontW(' ', font) : 0;
    if (x && x + sp + ww > w) { lines++; x = ww; } else x += sp + ww;
    if (ww > w) { lines += Math.ceil(ww / w) - 1; x = ww % w; }
  }
  return lines;
}
function presName(p) {
  if (!p) return '';
  const cm = String(p.common || '').trim();
  if (!cm) return `<span class="pn"><i>${esc(withCultivar(latinOf(p) || String(p.botanical || ''), p))}</i></span>`;
  const lat = latinOf(p);
  return `<span class="pn">${esc(withCultivar(cm, p))}</span>${lat ? ` <i class="lat">${esc(lat)}</i>` : ''}`;
}
const presText = p => [p?.common ? withCultivar(p.common, p) : '', p?.common ? latinOf(p) : withCultivar(latinOf(p) || p?.botanical || '', p)].filter(Boolean).join(' ');
function labelSample(P) {   // the preview in Settings
  const cv = P.labelCultivar ? ' ‘Hidcote’' : '';
  if (P.labelMode === 'number') return '1  (numbered list in the key)';
  return (P.labelQty ? '5 ' : '') + ({ code: 'Lav ang H', common: 'Lavender' + cv, botanical: 'Lavandula angustifolia' + cv }[P.labelMode] || 'Lav ang H');
}
/* the short code on the plan: 3 + 3 letters of genus and species, then the cultivar's initial (Lav ang H, Lav ang M);
   where two species in the garden would still read the same, a number tells them apart (Lav ang H1, Lav ang H2) */
const cultivarOf = p => (String(p?.cultivar || '').trim() || (String(p?.botanical || '').match(/['‘’"“”]([^'‘’"“”]+)['‘’"“”]/)?.[1] || '')).replace(/^['‘’"“”]+|['‘’"“”]+$/g, '').trim();
function codeBase(p) {
  const b = latinOf(p).replace(/['"‘’“”×]/g, '').split(/\s+/).filter(Boolean), cv = cultivarOf(p);
  if (b.length < 2 && b.length && cv) return b[0].slice(0, 3) + ' ' + cv.replace(/[^\p{L}]/gu, '').slice(0, 3).toLowerCase();   // a genus and cultivar only: Rosa 'Olivia Rose Austin' is Ros oli
  const base = b.length >= 2 ? b[0].slice(0, 3) + ' ' + b[1].slice(0, 3).toLowerCase() : p.common === UNNAMED_EX ? 'Unnamed' : (p.common || b[0] || '?').slice(0, 6);
  return cv ? base + ' ' + cv[0].toUpperCase() : base;
}
let CODES = null;
function code(p) {
  if (!p) return '?';
  const g = S.g, pls = g?.plantings || [];
  if (!CODES || CODES.plants !== S.plants || CODES.g !== g || CODES.n !== pls.length) {
    const ids = [...new Set(pls.map(x => x.plantId))].map(plantById).filter(Boolean).sort((a, b) => String(a.id).localeCompare(String(b.id)));
    const by = new Map(); for (const q of ids) { const k = codeBase(q); by.set(k, [...(by.get(k) || []), q.id]); }
    const m = new Map(); for (const [k, list] of by) list.forEach((id, i) => m.set(id, list.length > 1 ? k + (i + 1) : k));
    CODES = { plants: S.plants, g, n: pls.length, m };
  }
  return CODES.m.get(p.id) || codeBase(p);
}
/* planting spacing, centre to centre: what each plant is drawn at in the Spacing view */
/* colour by species: each species in a garden gets its own colour, and a pattern once the colours run out */
const SPECIES_COLS = ['#A481D8', '#8BC06E', '#F9D451', '#EC8790', '#78B3E4', '#A5AF43', '#DE7E52', '#68B7A1', '#CC70BB', '#E9A940', '#5B86CC', '#CFD15B', '#B7625A', '#87BADB', '#DD83CF', '#5AA46F', '#EEAF72', '#7067C2'];   // planting-plan tones, rich enough to tell apart, each clear of its neighbours and of the paper
const PATTERNS = { solid: 'Solid', hatch: 'Diagonal lines', back: 'Back diagonals', cross: 'Cross-hatch', dots: 'Dots', horiz: 'Horizontal lines', vert: 'Vertical lines', grid: 'Grid' };
const PAT_KEYS = Object.keys(PATTERNS);
/* three kinds of plant in one plan:
   structure (trees, shrubs, climbers and existing plants) goes exactly where it is put, at its own size, in its layer colour;
   planting (perennials and ground cover) is painted onto the interlocked grid, drawn at its spacing, each species in its own colour and pattern;
   bulbs are their own layer over the top, on their own finer grid, free to sit among the planting */
const kindOf = p => { if (!p) return 'field'; const l = layerOf(p.role); return l === 'tuber' ? 'bulb' : ['herbaceous', 'ground'].includes(l) ? 'field' : p.existing ? 'existing' : 'structure'; };   // existing perennials, ground cover and bulbs behave just like new ones
const TREE_LAYERS = new Set(['canopy', 'understory']);   // drawn as open crowns, so the planting beneath shows through
const onGrid = p => !!p && (kindOf(p) === 'field' || kindOf(p) === 'bulb');
function ensureColours() {
  const g = S.g; if (!g) return;
  const map = g.colors && typeof g.colors === 'object' ? g.colors : (g.colors = {}), used = new Set(Object.values(map));
  for (const x of [...g.plantings, ...g.areas]) {
    if (map[x.plantId] != null || !plantById(x.plantId)) continue;
    let i = 0; while (used.has(i)) i++;
    map[x.plantId] = i; used.add(i);
  }
}
/* a plant's outline: a deeper shade of its own colour, mixed toward the theme's ink (darker in light themes, lighter in dark ones) */
function mixHex(a, b, t) {
  const h = s => { s = String(s).trim(); if (/^#[0-9a-f]{3}$/i.test(s)) s = '#' + [...s.slice(1)].map(c => c + c).join(''); return /^#[0-9a-f]{6}$/i.test(s) ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : null; };
  const x = h(a), y = h(b); if (!x || !y) return a;
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

function strokeOf(col) {
  const ink = S.print ? (getComputedStyle(document.querySelector('.sheetref')).getPropertyValue('--ink').trim() || '#1F2B26')
    : (INK_CACHE ??= getComputedStyle(document.querySelector('.mapwrap') || document.documentElement).getPropertyValue('--ink').trim() || '#2F2B25');
  return mixHex(col, ink, 0.45);
}
/* the fields that set a species' one colour: both the plan and flower colour take it, so the two never differ; no colour means automatic */
function colourPatch(hex, name) {
  hex = /^#[0-9a-f]{6}$/i.test(hex || '') ? hex : null; const c = hex && FLOWER_COLOURS.find(c => c[1].toLowerCase() === hex.toLowerCase());
  return { planColor: hex, flowerColor: hex, flowerColorName: hex ? name || (c ? c[0] : 'Custom colour') : null };
}
function speciesStyle(p) {
  if (!p) return { col: '#999999', pat: 'solid' };
  let idx = S.g?.colors?.[p.id];
  if (idx == null) { let h = 0; for (const ch of String(p.id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; idx = h % (SPECIES_COLS.length * PAT_KEYS.length); }
  if (p.existing && !/^#[0-9a-f]{6}$/i.test(p.planColor || '')) {   // plants already on site default to one dark green (Preferences → Existing plants)
    const c = S.prefs?.roleColors?.existing; return { col: /^#[0-9a-f]{6}$/i.test(c || '') ? c : ROLE_DEFAULTS.existing, pat: PATTERNS[p.planPattern] ? p.planPattern : 'solid' };
  }
  /* a species has one colour, on the plan and in the calendar: the one chosen for it (older species may hold it as their plan
     colour), else an automatic plan tone */
  const col = /^#[0-9a-f]{6}$/i.test(p.planColor || '') ? p.planColor : /^#[0-9a-f]{6}$/i.test(p.flowerColor || '') ? p.flowerColor : SPECIES_COLS[idx % SPECIES_COLS.length];
  const pat = kindOf(p) === 'bulb' ? 'solid' : PATTERNS[p.planPattern] ? p.planPattern : idx < SPECIES_COLS.length ? 'solid' : PAT_KEYS[1 + (Math.floor(idx / SPECIES_COLS.length) - 1) % (PAT_KEYS.length - 1)];   // flat colour first; a pattern only once all 18 colours are in use
  return { col, pat };
}
/* the pattern itself, in plan units; t is the repeat */
function patternDef(id, col, pat, t) {
  const sw = +(t * 0.24).toFixed(4), L = `<path d="M0 ${t / 2}H${t}" stroke="${col}" stroke-width="${sw}"/>`, V = `<path d="M${t / 2} 0V${t}" stroke="${col}" stroke-width="${sw}"/>`;
  const [rot, inner] = { hatch: [45, L], back: [-45, L], horiz: [0, L], vert: [0, V], cross: [45, L + V], grid: [0, L + V], dots: [45, `<circle cx="${t / 2}" cy="${t / 2}" r="${+(t * 0.2).toFixed(4)}" fill="${col}"/>`] }[pat] || [0, ''];
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${t}" height="${t}"${rot ? ` patternTransform="rotate(${rot})"` : ''}><rect width="${t}" height="${t}" fill="${col}" fill-opacity="${S.print ? 0.42 : 0.3}"/>${inner}</pattern>`;
}
/* a small key swatch for a species, in whichever colour scheme is on */
function plantSwatch(p, size = 12, force = false) {
  const st = speciesStyle(p), id = 'sws-' + String(p?.id).replace(/[^\w-]/g, '') + '-' + size, r = size / 2 - 0.75;
  return `<svg class="swv" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">${st.pat === 'solid' ? '' : `<defs>${patternDef(id, st.col, st.pat, size / 3.2)}</defs>`}<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="${st.pat === 'solid' ? st.col : `url(#${id})`}"${st.pat === 'solid' ? ' fill-opacity="0.82"' : ''} stroke="#2F2B25" stroke-opacity="0.7" stroke-width="1"${p?.existing && !onGrid(p) && !force ? ' stroke-dasharray="2.2 1.6"' : ''}/></svg>`;
}
/* the interlocked (staggered) planting grid */
const gridFor = p => onGrid(p);   // trees, shrubs, climbers and existing ones of those always go exactly where they are put
const gridOn = () => gridFor(plantById(S.activePlant));
const gridSpace = () => clamp(num(S.prefs.pgridSpace, 0.3), 0.05, 2);
const latticeOf = p => kindOf(p) === 'bulb' ? spacingOf(p) : gridSpace();   // bulbs sit on their own, finer grid
/* beds: drawn with the Bed tool; inside one, the grid is centred on the bed so the rows sit evenly from edge to edge */
const beds = () => S.g?.beds || [];
/* a bed's edge is a smooth curve through the corners you click; this is that curve as many short straight pieces, for working out what is inside it */
const BEDPOLY = new Map();
function bedPoly(b) { const k = JSON.stringify(b.pts) + !!b.straight; let v = BEDPOLY.get(b.id); if (!v || v.k !== k) { v = { k, P: sampled({ pts: b.pts, smooth: !b.straight, k: BED_K }) }; BEDPOLY.set(b.id, v); } return v.P; }
const BED_K = 'cr';   // area edges: round curves through the clicked points that don't overshoot them
const bedPath = b => pathD(b.pts, !b.straight, true, BED_K);
/* an area drawn with the Area tool is a border bed, a guild, existing woodland, a hedge, a building, a path or water. Plants can go anywhere;
   beds (border beds, guilds and woodland) are where the planting grid, tight circles and Oudolf drawing work */
const AREA_KINDS = { bed: 'Border bed', guild: 'Guild', wood: 'Existing woodland', hedge: 'Hedge', building: 'Building', path: 'Path or paving', water: 'Water', line: 'Boundary line', zone: 'Zone' };
const SURFACES = { paving: ['Paving', '#D8D0C2'], gravel: ['Gravel', '#E2DAC6'], bark: ['Bark', '#B99A78'], grass: ['Grass', '#B7CC92'], decking: ['Decking', '#C7A982'] };
const WATERS = { pond: 'Pond', lake: 'Lake', river: 'River', stream: 'Stream', rill: 'Rill' };
const areaKind = b => b?.wood ? 'wood' : ['guild', 'hedge', 'building', 'path', 'water', 'line', 'zone'].includes(b?.kind) ? b.kind : 'bed';
const plantable = b => { const k = areaKind(b); return k === 'bed' || k === 'guild' || k === 'wood'; };
const pbeds = () => beds().filter(plantable);
const surfOf = b => SURFACES[b.surf] ? b.surf : 'paving', waterOf = b => WATERS[b.water] ? b.water : 'pond', bhOf = b => clamp(num(b.bh, b.kind === 'hedge' ? 1.8 : 6), 0.3, 100), leafOf = b => b.leaf === 'deciduous' ? 'deciduous' : 'evergreen';
const groupsTitle = () => { const g = beds().some(b => areaKind(b) === 'guild'), l = hasList(); return g && l ? 'Guilds and planting lists' : l ? 'Planting lists' : 'Guilds'; };
function areaSub(b) {
  const k = areaKind(b), named = !!(b.name || '').trim();   // without a name, the heading already says what it is
  const n = listTotal(b), more = n ? ` · ${n} plants` : '';
  return (k === 'wood' ? woodText(b) + ' · retain' : k === 'hedge' ? `${bhOf(b)} m high, ${leafOf(b)}` : k === 'building' ? (named ? 'building, ' : '') + `${bhOf(b)} m high` : k === 'path' ? SURFACES[surfOf(b)][0].toLowerCase() : k === 'water' && named ? WATERS[waterOf(b)].toLowerCase() : '') + more;
}
const areaDefault = b => areaKind(b) === 'guild' ? guildAuto(b) : areaKind(b) === 'zone' ? zoneName(b) : ({ wood: 'Existing woodland', hedge: 'Hedge', building: 'Building', path: 'Path', water: WATERS[waterOf(b)], line: 'Boundary line' })[areaKind(b)] || 'Border bed';
const bedFill = b => /^#[0-9a-f]{6}$/i.test(b.color || '') ? b.color : b.wood ? WOOD_COL : ({ hedge: '#8BA676', building: '#BDB5AA', path: SURFACES[surfOf(b)][1], water: '#9EC3D8' })[areaKind(b)] || 'var(--ground)';
/* a guild is named after its centre plant (the tallest in it), unless you name it */
function guildAuto(b) {
  const P = bedPoly(b); let best = null;
  for (const pl of S.g?.plantings || []) { if (!pointInPoly(pl.x, pl.y, P)) continue; const p = plantById(pl.plantId); if (p && (!best || num(p.height) > num(best.height))) best = p; }
  return best ? `${best.common || best.botanical || 'Plant'} guild` : 'Guild';
}
/* two unnamed guilds round the same kind of tree are told apart by number: Plum guild 1, Plum guild 2 */
function guildName(b) {
  if ((b.name || '').trim()) return b.name.trim();
  const auto = guildAuto(b), same = beds().filter(o => areaKind(o) === 'guild' && !(o.name || '').trim() && guildAuto(o) === auto);
  return same.length > 1 ? `${auto} ${same.indexOf(b) + 1}` : auto;
}
/* an area's own plant list: plants not placed one by one (a mixed foraging hedge, a wildflower strip). Each is a number typed in,
   or a share of a mix worked out from the area's length, plants per metre and rows; a typed number always wins */
function areaLength(b) {   // the long side of the smallest box round the area
  const P = bedPoly(b); let best = null;
  for (let a = 0; a < 180; a += 1) { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), us = P.map(([x, y]) => x * c + y * s), vs = P.map(([x, y]) => y * c - x * s);
    const w = Math.max(...us) - Math.min(...us), h = Math.max(...vs) - Math.min(...vs); if (!best || w * h < best.a - 1e-9) best = { a: w * h, l: Math.max(w, h) }; }
  return best ? best.l : 0;
}
const listRowsOf = b => clamp(Math.round(num(b.listRows, 1)), 1, 6);
function listMixTotal(b) { const per = num(b.listPer, 0); return per > 0 ? Math.round(areaLength(b) * per * listRowsOf(b)) : 0; }
/* how many of each plant the planting order holds: each time it appears in the order is one plant */
function seqCounts(b, ok) {
  const m = new Map();
  for (const st of Array.isArray(b?.seq) ? b.seq : []) if (st && !(st.gap > 0) && ok.has(st.pid)) m.set(st.pid, (m.get(st.pid) || 0) + 1);
  return m;
}
function listItems(b) {
  const L = (Array.isArray(b?.list) ? b.list : []).filter(it => plantById(it.pid)); if (!L.length) return [];
  const total = listMixTotal(b), pct = L.reduce((t, it) => t + Math.max(0, num(it.pct, 0)), 0), ord = seqCounts(b, new Set(L.map(it => it.pid)));
  /* a number typed in wins; one saved before typed numbers were marked counts only when the order doesn't hold that plant */
  return L.map(it => { const share = Math.max(0, num(it.pct, 0)), set = it.qty != null && it.qty !== '' && (it.typed || !ord.has(it.pid)),
      auto = ord.size ? ord.get(it.pid) || 0 : total ? (pct && share ? Math.max(1, Math.round(total * share / pct)) : 0) : 1;
    return { pid: it.pid, p: plantById(it.pid), qty: set ? Math.max(0, Math.round(num(it.qty, 0))) : auto, auto, pct: share, set, ord: ord.has(it.pid) }; });
}
const listTotal = b => listItems(b).reduce((t, r) => t + r.qty, 0);
/* the order the listed plants go in along the line, with gaps (a gateway, room for a tree later), once or repeated */
function seqSteps(b) { const ok = new Set(listItems(b).map(r => r.pid)); return (Array.isArray(b?.seq) ? b.seq : []).filter(st => st && (st.gap > 0 || ok.has(st.pid))); }
/* the planting order as a numbered list, read down each column; from step `from` (0-based) for a page carried over */
function seqList(b, steps = seqSteps(b), from = 0) {
  return `<ol class="seqol" start="${from + 1}">${steps.map(x => x.gap > 0 ? `<li class="g"><span class="seqgap">gap ${+(+x.gap).toFixed(2)} m</span></li>`
    : (p => `<li>${plantSwatch(p, 10)}${paletteNumber(p.id) ? `<span class="lnum">${paletteNumber(p.id)}</span>` : ''}<span class="sn">${esc(withCultivar(p.common || p.botanical || 'Plant', p))}</span></li>`)(plantById(x.pid))).join('')}</ol>`;
}
const seqHead = b => `Planting order${b.seqRepeat ? ', repeated along its length' : ''}`;
const hasList = () => beds().some(b => listItems(b).length);
/* what each guild holds, and each area's plant list, listed from the tallest layer down */
function guildRows() {
  const gs = beds().filter(b => areaKind(b) === 'guild' || listItems(b).length); if (!gs.length || !S.g) return [];
  const od = anyOudolf() ? oudolfRegions() : null;
  return gs.map(b => {
    const P = bedPoly(b), m = new Map(), add = (pid, n) => m.set(pid, (m.get(pid) || 0) + n), guild = areaKind(b) === 'guild';
    for (const r of listItems(b)) if (r.qty) add(r.pid, r.qty);
    if (guild) {
    for (const pl of S.g.plantings) if (!(od && od.inc.has(pl.id)) && pointInPoly(pl.x, pl.y, P)) add(pl.plantId, pl.qty || 1);
    if (od) { for (const r of od.regions) if (r.bed === b.id) add(r.pid, r.qty); for (const c of od.singles) if (pointInPoly(c.x, c.y, P)) add(c.pid, 1); }
    for (const a of S.g.areas || []) if (a.kind === 'drift' && a.plantId && a.pts?.length) { const cx = a.pts.reduce((t, q) => t + q[0], 0) / a.pts.length, cy = a.pts.reduce((t, q) => t + q[1], 0) / a.pts.length; if (pointInPoly(cx, cy, P)) add(a.plantId, driftQty(a)); }
    }
    const items = [...m].map(([pid, qty]) => ({ p: plantById(pid), qty })).filter(r => r.p)
      .sort((x, y) => LAYER_ORDER.indexOf(layerOf(x.p.role)) - LAYER_ORDER.indexOf(layerOf(y.p.role)) || num(y.p.height) - num(x.p.height) || (x.p.botanical || x.p.common || '').localeCompare(y.p.botanical || y.p.common || ''));
    return { b, name: guild ? guildName(b) : (b.name || '').trim() || areaDefault(b), items, total: items.reduce((t, r) => t + r.qty, 0) };
  });
}
/* the texture drawn over each kind of area, in plan metres, scaled up on large sites so it never turns to noise */
function areaPattern(id, sc) {
  const T = (w, h, body, rot) => `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}" patternTransform="${rot ? 'rotate(45) ' : ''}scale(${sc})"><g style="stroke:var(--ink);fill:var(--ink)" stroke-opacity="0.35" fill-opacity="0.35" stroke-width="0.025" stroke-linecap="round">${body}</g></pattern>`;
  switch (id) {
    case 'apat-building': return T(0.4, 0.4, '<line x1="0" y1="0" x2="0" y2="0.4"/>', true);
    case 'apat-paving': return T(0.9, 0.6, '<path d="M0 0H0.9M0 0.3H0.9M0 0V0.3M0.45 0.3V0.6" fill="none"/>');
    case 'apat-gravel': return T(0.6, 0.6, [[0.1, 0.12], [0.37, 0.07], [0.24, 0.3], [0.52, 0.36], [0.09, 0.48], [0.4, 0.53]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.028" stroke="none"/>`).join(''));
    case 'apat-bark': return T(0.6, 0.5, '<path d="M0.05 0.1l0.12 0.04M0.32 0.2l0.1 -0.06M0.12 0.38l0.11 0.05M0.42 0.42l0.1 0.03" fill="none"/>');
    case 'apat-decking': return T(1.2, 0.15, '<path d="M0 0H1.2M0.8 0V0.15" fill="none"/>');
  }
  return '';
}
/* a bed can stand for existing woodland: drawn once with a crown edge, casting shade from its canopy, listed as kept, never counted as plants */
const WOOD_COL = '#9DB38A', WOOD_DENS = { dense: ['Dense', 0.9], light: ['Dappled', 0.65], open: ['Open', 0.4] };
const woodOf = b => b?.wood ? { h: clamp(num(b.wood.h, 12), 1, 60), dens: WOOD_DENS[b.wood.dens] ? b.wood.dens : 'light', leaf: b.wood.leaf === 'evergreen' ? 'evergreen' : 'deciduous' } : null;
const inLeaf = doy => doy >= 110 && doy <= 300;   // deciduous canopy, roughly late April to October
const woodText = b => { const w = woodOf(b); return `canopy c. ${w.h} m, ${WOOD_DENS[w.dens][0].toLowerCase()}, ${w.leaf}`; };
const woodRows = () => beds().filter(b => b.wood).map(b => ({ name: (b.name || '').trim() || 'Existing woodland', area: bedAreaOf(b), desc: woodText(b) }));
/* a bed's own colour, or the plain ground */
function bedAt(x, y, any) { for (const b of any ? [...beds()].reverse() : beds()) if ((any || plantable(b)) && (['line', 'zone'].includes(areaKind(b)) ? nearOutline(x, y, bedPoly(b), 8 / pxPerM()) : pointInPoly(x, y, bedPoly(b)))) return b; return null; }
/* zones split a site into parts (front garden, orchard...): an outline like a boundary line, named on the plan, Zone A, B, C... unless named.
   A plant belongs to the smallest zone it sits in, and the schedule is split by zone */
const zones = () => beds().filter(b => areaKind(b) === 'zone');
const zoneName = b => (b.name || '').trim() || 'Zone ' + (n => { let s = ''; for (n++; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; })(zones().indexOf(b));
function zoneAt(x, y) { let best = null, ba = Infinity; for (const z of zones()) if (pointInPoly(x, y, bedPoly(z))) { const a = bedAreaOf(z); if (a < ba) { ba = a; best = z; } } return best; }
/* a boundary line is just its line: it is picked on the line, never from inside, so areas can be drawn within it */
function nearOutline(x, y, P, tol) { for (let i = 0; i < P.length; i++) { const [ax, ay] = P[i], [bx, by] = P[(i + 1) % P.length], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? clamp(((x - ax) * dx + (y - ay) * dy) / L, 0, 1) : 0; if (Math.hypot(x - ax - t * dx, y - ay - t * dy) <= tol) return true; } return false; }   // any: every kind of area, topmost first
const NOFRAME = { id: '', ox: 0, oy: 0 };
/* each bed keeps its grid's anchor (set where the bed was first drawn, at its centre), so reshaping the bed never shifts the planting grid;
   moving the whole bed moves the anchor, and its planting, with it */
function bedCentre(b) { const P = bedPoly(b), xs = P.map(q => q[0]), ys = P.map(q => q[1]); return [+((Math.min(...xs) + Math.max(...xs)) / 2).toFixed(3), +((Math.min(...ys) + Math.max(...ys)) / 2).toFixed(3)]; }
function bedFrame(b) {
  if (!b) return NOFRAME;
  const [cx, cy] = Number.isFinite(b.ox) && Number.isFinite(b.oy) ? [b.ox, b.oy] : bedCentre(b);
  return { id: b.id, ox: cx, oy: cy, poly: bedPoly(b) };   // a round-number anchor, so neighbouring cells meet exactly
}
/* beds drawn before they kept an anchor: take the grid most of their planting already sits on, and snap any strays onto it */
function settleBeds() {
  const g = S.g; if (!g || !S.plants.length) return false;
  let changed = false;
  for (const b of beds()) {
    if (Number.isFinite(b.ox) && Number.isFinite(b.oy)) continue;
    const P = bedPoly(b), s = gridSpace(), dy = s * Math.sqrt(3) / 2;
    const inBed = g.plantings.filter(pl => (pl.qty || 1) === 1 && onGrid(plantById(pl.plantId)) && pointInPoly(pl.x, pl.y, P));
    const field = inBed.filter(pl => kindOf(plantById(pl.plantId)) === 'field');
    let best = bedCentre(b), score = -1;
    for (const c of field.slice(0, 40)) {
      const cand = [+(c.x + s / 4).toFixed(3), +c.y.toFixed(3)], f = { id: b.id, ox: cand[0], oy: cand[1] };
      const n = field.reduce((t, pl) => { const q = latticeSnap(pl.x, pl.y, s, f); return t + (Math.hypot(q.x - pl.x, q.y - pl.y) < 0.01 ? 1 : 0); }, 0);
      if (n > score) { score = n; best = cand; }
    }
    b.ox = best[0]; b.oy = best[1]; changed = true;
    const f = { id: b.id, ox: b.ox, oy: b.oy }, seen = new Set(), drop = new Set();
    for (const pl of inBed) {
      const sp = latticeOf(plantById(pl.plantId)), q = latticeSnap(pl.x, pl.y, sp, f), key = kindOf(plantById(pl.plantId)) + ':' + q.x + ',' + q.y;
      if (seen.has(key)) { drop.add(pl); continue; }
      seen.add(key); pl.x = q.x; pl.y = q.y;
    }
    if (drop.size) g.plantings = g.plantings.filter(pl => !drop.has(pl));
  }
  if (changed) saveGarden();
  return changed;
}
const frameAt = (x, y) => bedFrame(bedAt(x, y));
function latticeSnap(x, y, s = gridSpace(), f = frameAt(x, y)) {
  const dy = s * Math.sqrt(3) / 2, ox = f.ox - (f.id ? s / 4 : 0), lx = x - ox, ly = y - f.oy, j0 = Math.round(ly / dy); let best = null;
  for (let j = j0 - 1; j <= j0 + 1; j++) { const off = (j & 1) ? s / 2 : 0, i = Math.round((lx - off) / s), px = i * s + off, py = j * dy, dd = Math.hypot(px - lx, py - ly); if (!best || dd < best.d) best = { x: px + ox, y: py + f.oy, d: dd, i, j }; }
  return { x: +best.x.toFixed(3), y: +best.y.toFixed(3), i: best.i, j: best.j };
}
function spacingDefault(p) { const r = layerOf(p?.role); return r === 'tuber' ? 0.15 : (r === 'herbaceous' || r === 'ground') ? clamp(num(S.prefs.pgridSpace, 0.3), 0.05, 2) : num(p?.spread, 0.5); }
function spacingOf(p) { return p && num(p.spacing) > 0 ? num(p.spacing) : spacingDefault(p); }
/* a group of plants packed on an interlocked grid around its centre: offsets for one-metre spacing, nearest first */
const HEX = (() => { const out = []; for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const x = i + ((j & 1) ? 0.5 : 0), y = j * Math.sqrt(3) / 2; out.push([x, y, Math.hypot(x, y), Math.atan2(y, x)]); } return out.sort((a, b) => a[2] - b[2] || a[3] - b[3]).slice(0, 500); })();
const hexR = n => HEX[clamp(n, 1, 500) - 1][2];
function spreadOf(p) { if (!p) return 0.5; if (p.existing) return num(p.spread, 0.5); return S.view !== 'planted' ? num(p.spread, 0.5) : num(p.potSpread, 0.2); }
/* the layers a planting may be moved to on its own: within its kind, so a tree never turns into a grid of perennials */
const OWN_LAYERS = { structure: ['canopy', 'understory', 'shrub', 'climber'], existing: ['canopy', 'understory', 'shrub', 'climber'], field: ['herbaceous', 'ground'] };
/* a planting's species with this planting's own height, spread and layer over it, where they are set
   (an existing plant's measured size is kept the same way) */
function plantAt(pl) {
  const p = plantById(pl?.plantId); if (!p || (!(num(pl.height) > 0) && !(num(pl.spread) > 0) && !pl.role)) return p;
  return { ...p, role: pl.role && (OWN_LAYERS[kindOf(p)] || []).includes(pl.role) ? pl.role : p.role, height: num(pl.height) > 0 ? num(pl.height) : p.height, spread: num(pl.spread) > 0 ? num(pl.spread) : p.spread };
}
function radiusOf(pl) { const p = plantAt(pl); if (onGrid(p)) { const s = spacingOf(p); return hexR(Math.max(1, pl.qty || 1)) * s + s / 2; } return (spreadOf(p) / 2) * Math.sqrt(Math.max(1, pl.qty || 1)); }
function defaultDensity(p) { const s = num(p?.spread, 0.5); return Math.round((1 / (s * s)) * 10) / 10; }


/* what makes two species the same one: the botanical name with its cultivar, or without one the common name and cultivar */
const spKey = p => { const n = t => String(t || '').trim().toLowerCase().replace(/[‘’`]/g, "'").replace(/\s+/g, ' ');
  return n(p.botanical) ? 'b:' + n(p.botanical) + '|' + n(p.cultivar) : 'c:' + n(p.common) + '|' + n(p.cultivar); };
