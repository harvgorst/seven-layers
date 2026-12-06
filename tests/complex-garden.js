'use strict';
/* A complex test garden: a 30 x 22 m plot with dense perennial beds, about 230 species, trees and shrubs over the
   planting and bulbs through it, in three phases. The same every time (seeded random), so pictures can be compared. */

const GENERA = [   // genus, common name, role, spread (m), months [from, to], colour, cultivars
  ['Achillea millefolium', 'Yarrow', 'herbaceous', 0.45, [6, 9], '#E9C46A', ['Terracotta', 'Walther Funcke', 'Credo', 'Lilac Beauty']],
  ['Agastache', 'Giant hyssop', 'herbaceous', 0.45, [7, 9], '#7B5BB5', ['Blue Fortune', 'Black Adder', 'Blackadder', 'Kudos Mandarin']],
  ['Allium', 'Ornamental onion', 'tuber', 0.15, [5, 6], '#9C6ADE', ['Purple Sensation', 'Globemaster', 'Mount Everest', 'Summer Drummer']],
  ['Amsonia', 'Blue star', 'herbaceous', 0.6, [5, 6], '#8FB3E0', ['hubrichtii', 'tabernaemontana', 'Blue Ice']],
  ['Anemone × hybrida', 'Japanese anemone', 'herbaceous', 0.6, [8, 10], '#F2D7E3', ['Honorine Jobert', 'September Charm', 'Königin Charlotte', 'Wild Swan']],
  ['Aquilegia', 'Columbine', 'herbaceous', 0.35, [5, 6], '#B0A0D8', ['Hensol Harebell', 'William Guiness', 'Yellow Queen']],
  ['Aruncus', 'Goat’s beard', 'herbaceous', 0.9, [6, 7], '#F4F1E1', ['Horatio', 'dioicus', 'Misty Lace']],
  ['Aster', 'Aster', 'herbaceous', 0.5, [8, 10], '#9F8FD6', ['Little Carlow', 'Mönch', 'Jindai', 'Twilight', 'Prairie Sky']],
  ['Astrantia major', 'Masterwort', 'herbaceous', 0.45, [6, 8], '#C78BA0', ['Roma', 'Buckland', 'Claret', 'Shaggy']],
  ['Baptisia', 'False indigo', 'herbaceous', 0.8, [5, 6], '#4A6FC2', ['australis', 'Purple Smoke', 'alba']],
  ['Calamagrostis', 'Feather reed grass', 'herbaceous', 0.5, [6, 11], '#D8C79A', ['Karl Foerster', 'Overdam', 'brachytricha']],
  ['Campanula', 'Bellflower', 'herbaceous', 0.45, [6, 8], '#8E9FE0', ['Loddon Anna', 'Prichard’s Variety', 'Kent Belle']],
  ['Carex', 'Sedge', 'ground', 0.4, [4, 6], '#9BB37A', ['testacea', 'oshimensis Everest', 'muskingumensis', 'pensylvanica']],
  ['Centaurea', 'Knapweed', 'herbaceous', 0.45, [6, 8], '#B13F6E', ['montana Amethyst in Snow', 'Jordy', 'scabiosa']],
  ['Cirsium rivulare', 'Brook thistle', 'herbaceous', 0.5, [6, 7], '#9B2242', ['Atropurpureum']],
  ['Deschampsia cespitosa', 'Tufted hair grass', 'herbaceous', 0.5, [6, 9], '#D8CFA0', ['Goldtau', 'Bronzeschleier', 'Pixie Fountain']],
  ['Digitalis', 'Foxglove', 'herbaceous', 0.35, [6, 7], '#C493B8', ['ferruginea', 'lutea', 'Pam’s Choice', 'parviflora']],
  ['Echinacea', 'Coneflower', 'herbaceous', 0.4, [7, 9], '#D86F9A', ['purpurea Magnus', 'pallida', 'White Swan', 'Fatal Attraction']],
  ['Echinops', 'Globe thistle', 'herbaceous', 0.6, [7, 8], '#6E8CD0', ['ritro Veitch’s Blue', 'bannaticus Taplow Blue']],
  ['Epimedium', 'Barrenwort', 'ground', 0.4, [4, 5], '#F2D45C', ['× perralchicum Frohnleiten', '× versicolor Sulphureum', 'grandiflorum Lilafee']],
  ['Eryngium', 'Sea holly', 'herbaceous', 0.45, [7, 8], '#8AA4D0', ['bourgatii', 'Big Blue', 'yuccifolium', 'planum Blaukappe']],
  ['Eupatorium maculatum', 'Joe Pye weed', 'herbaceous', 0.9, [8, 9], '#A0507A', ['Atropurpureum', 'Riesenschirm', 'Purple Bush']],
  ['Euphorbia', 'Spurge', 'herbaceous', 0.6, [4, 6], '#C9D65B', ['palustris', 'griffithii Fireglow', 'polychroma', 'characias Wulfenii']],
  ['Filipendula', 'Meadowsweet', 'herbaceous', 0.6, [6, 8], '#EFC2D0', ['rubra Venusta', 'ulmaria', 'purpurea']],
  ['Gaura lindheimeri', 'Gaura', 'herbaceous', 0.6, [7, 10], '#F6E6EE', ['Whirling Butterflies', 'Siskiyou Pink']],
  ['Geranium', 'Cranesbill', 'ground', 0.6, [5, 10], '#4A6FC2', ['Rozanne', 'phaeum Samobor', 'sanguineum Album', 'Patricia', 'wlassovianum', 'macrorrhizum White-Ness']],
  ['Geum', 'Avens', 'herbaceous', 0.35, [5, 7], '#E8862F', ['Mai Tai', 'Totally Tangerine', 'rivale', 'Princess Juliana']],
  ['Gillenia trifoliata', 'Bowman’s root', 'herbaceous', 0.5, [6, 7], '#F7F2EE', ['trifoliata']],
  ['Hakonechloa macra', 'Japanese forest grass', 'ground', 0.45, [7, 10], '#B8C46A', ['Aureola', 'macra', 'Albostriata']],
  ['Helenium', 'Sneezeweed', 'herbaceous', 0.5, [7, 9], '#C9562C', ['Moerheim Beauty', 'Sahin’s Early Flowerer', 'Waltraut', 'Rubinzwerg']],
  ['Helleborus', 'Hellebore', 'ground', 0.45, [1, 3], '#B9A6C9', ['× hybridus', 'Rodney Davey Marbled Group', 'argutifolius']],
  ['Hemerocallis', 'Daylily', 'herbaceous', 0.6, [6, 8], '#E9A13B', ['Corky', 'Stafford', 'Gentle Shepherd']],
  ['Iris sibirica', 'Siberian iris', 'herbaceous', 0.45, [5, 6], '#3E4FA8', ['Caesar’s Brother', 'Perry’s Blue', 'White Swirl']],
  ['Knautia macedonica', 'Macedonian scabious', 'herbaceous', 0.45, [6, 9], '#8E1F3E', ['macedonica', 'Melton Pastels', 'Mars Midget']],
  ['Kniphofia', 'Red hot poker', 'herbaceous', 0.5, [7, 9], '#E8862F', ['Tawny King', 'Toffee Nosed', 'Bees’ Sunset']],
  ['Lavandula angustifolia', 'Lavender', 'shrub', 0.6, [6, 8], '#A894D2', ['Hidcote', 'Munstead', 'Imperial Gem']],
  ['Liatris spicata', 'Gayfeather', 'herbaceous', 0.3, [7, 9], '#A54EA8', ['Kobold', 'Alba']],
  ['Lysimachia', 'Loosestrife', 'herbaceous', 0.5, [7, 8], '#F4EFE0', ['clethroides', 'ephemerum', 'atropurpurea Beaujolais']],
  ['Molinia caerulea', 'Purple moor grass', 'herbaceous', 0.5, [8, 10], '#B9A777', ['Transparent', 'Moorhexe', 'Poul Petersen', 'Edith Dudszus']],
  ['Monarda', 'Bee balm', 'herbaceous', 0.5, [7, 9], '#B8466E', ['Scorpion', 'Jacob Cline', 'fistulosa', 'Gardenview Scarlet']],
  ['Nepeta', 'Catmint', 'herbaceous', 0.6, [5, 9], '#8C8FD3', ['Walker’s Low', 'Six Hills Giant', 'govaniana', 'racemosa Snowflake']],
  ['Origanum', 'Marjoram', 'ground', 0.4, [7, 9], '#C08CB8', ['laevigatum Herrenhausen', 'Rosenkuppel', 'vulgare']],
  ['Panicum virgatum', 'Switchgrass', 'herbaceous', 0.6, [8, 11], '#9E8B5A', ['Shenandoah', 'Heavy Metal', 'Northwind', 'Rehbraun']],
  ['Papaver orientale', 'Oriental poppy', 'herbaceous', 0.6, [5, 6], '#D2462F', ['Patty’s Plum', 'Beauty of Livermere', 'Karine']],
  ['Penstemon', 'Beardtongue', 'herbaceous', 0.45, [6, 9], '#B23A5A', ['Garnet', 'Sour Grapes', 'digitalis Husker Red']],
  ['Perovskia', 'Russian sage', 'shrub', 0.6, [8, 9], '#8DA0D8', ['Blue Spire', 'Little Spire', 'Lacey Blue']],
  ['Persicaria', 'Knotweed', 'herbaceous', 0.7, [7, 10], '#B23452', ['amplexicaulis Firetail', 'amplexicaulis Alba', 'bistorta Superba', 'Fat Domino']],
  ['Phlomis', 'Jerusalem sage', 'herbaceous', 0.6, [6, 8], '#C5A0C0', ['russeliana', 'tuberosa Amazone', 'fruticosa']],
  ['Polystichum setiferum', 'Soft shield fern', 'ground', 0.6, [5, 10], '#6F8F4E', ['Proliferum', 'Herrenhausen', 'Divisilobum']],
  ['Rudbeckia', 'Black-eyed Susan', 'herbaceous', 0.5, [8, 10], '#E5B53A', ['fulgida Goldsturm', 'subtomentosa Henry Eilers', 'triloba', 'maxima']],
  ['Salvia nemorosa', 'Woodland sage', 'herbaceous', 0.45, [6, 9], '#5C3E9E', ['Caradonna', 'Amethyst', 'Schneehügel', 'Ostfriesland']],
  ['Sanguisorba', 'Burnet', 'herbaceous', 0.5, [7, 9], '#7E1F3A', ['officinalis Tanna', 'Red Thunder', 'menziesii', 'Pink Tanna', 'tenuifolia Alba']],
  ['Scabiosa', 'Scabious', 'herbaceous', 0.4, [6, 9], '#9FA4DE', ['columbaria', 'Butterfly Blue', 'ochroleuca']],
  ['Sedum', 'Stonecrop', 'herbaceous', 0.45, [8, 10], '#B65A6A', ['Matrona', 'Herbstfreude', 'Purple Emperor', 'Mr Goodbud']],
  ['Selinum wallichianum', 'Milk parsley', 'herbaceous', 0.6, [7, 9], '#F5F3E6', ['wallichianum']],
  ['Sesleria autumnalis', 'Autumn moor grass', 'ground', 0.4, [8, 10], '#C9CF8A', ['autumnalis', 'nitida']],
  ['Sporobolus heterolepis', 'Prairie dropseed', 'herbaceous', 0.5, [8, 10], '#C8B88A', ['heterolepis', 'Tara']],
  ['Stachys', 'Betony', 'ground', 0.4, [6, 8], '#B35A9A', ['officinalis Hummelo', 'byzantina Big Ears', 'monieri']],
  ['Stipa', 'Feather grass', 'herbaceous', 0.6, [6, 9], '#E3C99A', ['gigantea', 'tenuissima', 'calamagrostis']],
  ['Symphyotrichum', 'Aster', 'herbaceous', 0.5, [9, 10], '#7E6FC8', ['Little Carlow', 'laeve Calliope', 'oblongifolium October Skies']],
  ['Thalictrum', 'Meadow rue', 'herbaceous', 0.5, [6, 8], '#C9A8DA', ['delavayi', 'Elin', 'rochebrunianum']],
  ['Verbena', 'Vervain', 'herbaceous', 0.4, [7, 10], '#8C4FB0', ['bonariensis', 'hastata', 'Lollipop']],
  ['Veronicastrum virginicum', 'Culver’s root', 'herbaceous', 0.5, [7, 8], '#A9A3D8', ['Fascination', 'Lavendelturm', 'Album', 'Erica']],
  ['Narcissus', 'Daffodil', 'tuber', 0.15, [3, 4], '#F6E27A', ['Thalia', 'Jenny', 'poeticus recurvus', 'Hawera']],
  ['Tulipa', 'Tulip', 'tuber', 0.12, [4, 5], '#D2462F', ['Ballerina', 'Queen of Night', 'sylvestris', 'Spring Green', 'Brown Sugar']],
  ['Camassia', 'Quamash', 'tuber', 0.15, [5, 5], '#7A8BD8', ['leichtlinii Caerulea', 'quamash']],
  ['Galanthus nivalis', 'Snowdrop', 'tuber', 0.1, [2, 3], '#FFFFFF', ['nivalis']],
  ['Crocus tommasinianus', 'Crocus', 'tuber', 0.1, [2, 3], '#B8A3E0', ['Ruby Giant', 'Barr’s Purple']]
];
const SHRUBS = [
  ['Cornus sanguinea', 'Dogwood', 'Midwinter Fire', 2], ['Hydrangea arborescens', 'Hydrangea', 'Annabelle', 1.5], ['Hydrangea paniculata', 'Hydrangea', 'Limelight', 2],
  ['Viburnum × bodnantense', 'Viburnum', 'Dawn', 2], ['Sarcococca confusa', 'Christmas box', '', 1], ['Rosa glauca', 'Rose', '', 2], ['Rosa', 'Rose', 'Ghislaine de Féligonde', 2],
  ['Euonymus alatus', 'Spindle', 'Compactus', 1.5], ['Hamamelis × intermedia', 'Witch hazel', 'Arnold Promise', 2.5], ['Cotinus coggygria', 'Smoke bush', 'Grace', 2.5],
  ['Buxus sempervirens', 'Box', '', 0.8], ['Taxus baccata', 'Yew', '', 1.2], ['Ilex crenata', 'Japanese holly', '', 0.9], ['Philadelphus', 'Mock orange', 'Belle Etoile', 2],
  ['Ribes sanguineum', 'Flowering currant', 'White Icicle', 1.8], ['Pittosporum tenuifolium', 'Kohuhu', 'Tom Thumb', 0.9], ['Abelia × grandiflora', 'Abelia', '', 1.5],
  ['Spiraea japonica', 'Spiraea', 'Anthony Waterer', 1.2], ['Physocarpus opulifolius', 'Ninebark', 'Diabolo', 2], ['Salix purpurea', 'Purple willow', 'Nana', 1.5]
];
const TREES = [
  ['Amelanchier lamarckii', 'Snowy mespilus', 'understory', 5, 6], ['Cornus kousa', 'Kousa dogwood', 'understory', 5, 6], ['Malus', 'Crab apple', 'understory', 5, 5],
  ['Prunus', 'Ornamental cherry', 'understory', 5.5, 7], ['Betula utilis var. jacquemontii', 'Himalayan birch', 'canopy', 6, 12], ['Acer griseum', 'Paperbark maple', 'understory', 5, 8],
  ['Cercis canadensis', 'Redbud', 'understory', 5, 6], ['Parrotia persica', 'Persian ironwood', 'canopy', 7, 8], ['Stewartia pseudocamellia', 'Stewartia', 'understory', 4.5, 6],
  ['Cercidiphyllum japonicum', 'Katsura', 'canopy', 7, 12]
];
const TREE_CV = { Malus: 'Evereste', Prunus: 'Tai Haku', 'Cercis canadensis': 'Forest Pansy', 'Cornus kousa': 'China Girl' };

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function complexGarden() {
  const R = rng(20261206), pick = a => a[Math.floor(R() * a.length)];
  const seed = {}, palette = [], species = [];
  let n = 0;
  const add = p => { const id = 'k' + n++; seed['plants/' + id] = p; palette.push(id); species.push({ id, ...p }); return id; };
  for (const [bot, common, role, spread, [f, t], col, cvs] of GENERA) for (const cv of cvs) {
    /* "hubrichtii" or "officinalis Tanna": a species (and maybe a cultivar) under the genus, not a cultivar of the listed name */
    let b = bot, c = cv;
    if (/^[a-z×]/.test(cv)) { const w = cv.split(' '), k = w.findIndex(s => /^[A-Z]/.test(s)); b = bot.split(' ')[0] + ' ' + (k < 0 ? w : w.slice(0, k)).join(' '); c = k < 0 ? '' : w.slice(k).join(' '); }
    add({ common, botanical: b, cultivar: c, role, spread: +(spread * (0.85 + R() * 0.3)).toFixed(2), height: role === 'tuber' ? 0.4 : +(0.3 + R() * 1.5).toFixed(1),
      flowerFrom: f, flowerTo: t, flowerColor: col, cost: role === 'tuber' ? 0.4 : 6 + Math.round(R() * 6), supply: role === 'tuber' ? 'Bulb' : '9cm' });
  }
  for (const [bot, common, cv, spread] of SHRUBS) add({ common, botanical: bot, cultivar: cv, role: 'shrub', spread, height: spread * 1.1, flowerFrom: 5, flowerTo: 6, flowerColor: '#E8E2D0', cost: 25, supply: '10L' });
  for (const [bot, common, role, spread, h] of TREES) add({ common, botanical: bot, cultivar: TREE_CV[bot] || '', role, spread, height: h, flowerFrom: 4, flowerTo: 5, flowerColor: '#F3EBDD', cost: 180, supply: 'Multi-stem 250-300cm' });

  const W = 30, D = 22;
  /* the layout: a house along the bottom, a terrace, a lawn, gravel paths, and four big irregular beds */
  const beds = [
    { id: 'house', kind: 'building', straight: true, name: 'House', pts: [[6, 20], [24, 20], [24, 22], [6, 22]] },
    { id: 'terrace', kind: 'path', straight: true, name: 'Terrace', pts: [[8, 17.5], [22, 17.5], [22, 20], [8, 20]] },
    { id: 'lawn', kind: 'path', surf: 'grass', name: 'Lawn', pts: [[11, 9], [19, 8.5], [20.5, 12], [18, 15.5], [12, 15.5], [10, 12.5]] },
    { id: 'bedW', name: 'West border', pts: [[0.5, 0.5], [9.5, 0.5], [9, 7], [8.5, 12], [7, 17], [0.5, 19.5]] },
    { id: 'bedN', name: 'Prairie bed', pts: [[10.5, 0.5], [21, 0.5], [20.5, 4.5], [17, 7.2], [12, 7.5], [10, 5]] },
    { id: 'bedE', name: 'East border', pts: [[22, 0.5], [29.5, 0.5], [29.5, 19.5], [23.5, 17], [22, 12], [21.5, 6]] },
    { id: 'bedC', name: 'Terrace bed', pts: [[9.5, 16.5], [11.5, 15.8], [18.5, 15.8], [21, 16.5], [20.5, 17.4], [9.8, 17.4]] }
  ];
  const inPoly = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const planting = beds.filter(b => !b.kind);
  const plantings = [];
  let q = 0;
  const peren = species.filter(s => s.role === 'herbaceous' || s.role === 'ground' || (s.role === 'shrub' && s.spread < 0.9));
  const bulbs = species.filter(s => s.role === 'tuber'), shrubs = species.filter(s => s.role === 'shrub' && s.spread >= 0.8), trees = species.filter(s => s.role === 'canopy' || s.role === 'understory');
  /* perennials: each bed is filled on a jittered grid; neighbouring cells tend to repeat a species, so groups form */
  for (const b of planting) {
    const xs = b.pts.map(p => p[0]), ys = b.pts.map(p => p[1]);
    let prev = null;
    for (let y = Math.min(...ys) + 0.5; y < Math.max(...ys); y += 1.05) for (let x = Math.min(...xs) + 0.5; x < Math.max(...xs); x += 1.05) {
      const jx = x + (R() - 0.5) * 0.4, jy = y + (R() - 0.5) * 0.4;
      if (!inPoly(jx, jy, b.pts)) continue;
      const sp = prev && R() < 0.35 ? prev : pick(peren); prev = sp;
      plantings.push({ id: 'g' + q++, plantId: sp.id, x: +jx.toFixed(2), y: +jy.toFixed(2), qty: 3 + Math.floor(R() * 9), phase: 2 });
    }
  }
  /* shrubs at the backs of the borders, trees over the beds, bulbs in drifts through them */
  const spots = (k, P, pad) => { const out = []; let tries = 0; while (out.length < k && tries++ < 4000) { const x = pad + R() * (W - 2 * pad), y = pad + R() * (D - 2 * pad); if (P.some(b => inPoly(x, y, b.pts))) out.push([x, y]); } return out; };
  for (const [x, y] of spots(26, planting, 1)) plantings.push({ id: 'g' + q++, plantId: pick(shrubs).id, x: +x.toFixed(2), y: +y.toFixed(2), qty: 1 });
  for (const [x, y] of spots(11, planting, 2)) plantings.push({ id: 'g' + q++, plantId: pick(trees).id, x: +x.toFixed(2), y: +y.toFixed(2), qty: 1 });
  for (const [x, y] of spots(40, planting, 0.8)) plantings.push({ id: 'g' + q++, plantId: pick(bulbs).id, x: +x.toFixed(2), y: +y.toFixed(2), qty: 15 + Math.floor(R() * 45), phase: 3 });
  seed['gardens/g1'] = {
    name: 'Complex test garden', client: 'Test client', width: W, depth: D, north: 0, updatedAt: 1, palette, areas: [], beds, plantings,
    phaseNames: ['Trees and shrubs', 'Perennials and grasses', 'Bulbs'],
    booklet: { designer: 'Test designer' }
  };
  return seed;
}

module.exports = { complexGarden };
