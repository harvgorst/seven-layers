'use strict';
/* A realistic test garden, as a designer would plant it: the complex garden's plot, house, lawn and beds, but a small themed
   palette (24 species) in drifts that repeat across every bed, with a grass matrix between. Two tulip cultivars of one species
   check that order lists keep cultivars apart. The same every time, so pictures can be compared. */
const { complexGarden } = require('./complex-garden.js');

function themedGarden() {
  const seed = complexGarden();
  const g = seed['gardens/g1'];
  const sp = id => seed['plants/' + id];
  const find = re => g.palette.find(id => re.test(`${sp(id).botanical} ${sp(id).cultivar}`));
  // a blue-purple and buff prairie scheme: matrix grasses, repeated perennials, a few emergents
  const matrix = [/Sporobolus/, /Deschampsia.*Goldtau/].map(find);
  const repeat = [/Salvia nemorosa.*Caradonna/, /Nepeta.*Walker/, /Echinacea.*Magnus/, /Sanguisorba.*Tanna/, /Persicaria.*Firetail/, /Achillea.*Terracotta/, /Geranium.*Rozanne/, /Agastache.*Blue Fortune/].map(find);
  const emerg = [/Verbena bonariensis/, /Eupatorium.*Atropurpureum/, /Veronicastrum/].map(find);
  const trees = g.palette.filter(id => ['canopy', 'understory'].includes(sp(id).role)).slice(0, 3);
  const shrubs = g.palette.filter(id => sp(id).role === 'shrub' && sp(id).spread >= 0.8).slice(0, 4);
  const bulbs = [/Allium.*Purple Sensation/, /Tulipa/, /Narcissus/].map(find);
  // two cultivars of one genus on purpose, to test the order list
  const tulips = g.palette.filter(id => /Tulipa/.test(sp(id).botanical)).slice(0, 2);
  const keep = new Set([...matrix, ...repeat, ...emerg, ...trees, ...shrubs, ...bulbs, ...tulips].filter(Boolean));
  const per = g.plantings.filter(q => ['herbaceous', 'ground'].includes(sp(q.plantId).role) || (sp(q.plantId).role === 'shrub' && sp(q.plantId).spread < 0.9));
  per.forEach(q => {
    // repeating diagonal bands of the same drifts across every bed, with the grass matrix between
    const band = Math.floor((q.x + q.y * 0.6) / 1.8), cell = Math.floor(q.y / 2.2);
    const h = (band * 7 + cell * 3) % 10;
    q.plantId = h < 3 ? matrix[(band + cell) % 2] : h === 9 ? emerg[band % 3] : repeat[(band + cell * 2) % repeat.length];
  });
  let ti = 0, si = 0, bi = 0;
  g.plantings.forEach(q => {
    const r = sp(q.plantId).role;
    if (r === 'canopy' || r === 'understory') q.plantId = trees[ti++ % trees.length];
    else if (r === 'shrub' && sp(q.plantId).spread >= 0.8 && !keep.has(q.plantId)) q.plantId = shrubs[si++ % shrubs.length];
    else if (r === 'tuber') q.plantId = [bulbs[0], tulips[0], tulips[1], bulbs[2]][bi++ % 4];
  });
  const used = new Set(g.plantings.map(q => q.plantId));
  for (const id of g.palette) if (!used.has(id)) delete seed['plants/' + id];
  g.palette = g.palette.filter(id => used.has(id));
  g.name = 'Themed test garden';
  return seed;
}
module.exports = { themedGarden };
