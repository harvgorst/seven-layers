'use strict';
/* A large, tall site with few plants, as a forest garden or orchard plan is: a 130 x 190 m plot, a boundary,
   a building, three named areas and 18 named fruit and nut trees around the middle. On the booklet's plan page
   the names sit in columns beside a plan drawn small, so it checks that lettering prints at its set size. */
const { complexGarden } = require('./complex-garden.js');

function orchardGarden() {
  const seed = complexGarden(), g = seed['gardens/g1'];
  const trees = g.palette.filter(id => ['canopy', 'understory'].includes(seed['plants/' + id].role));
  g.name = 'Orchard test garden'; g.width = 130; g.depth = 190; g.phaseNames = ['Phase 1'];
  g.beds = [
    { id: 'site', kind: 'line', name: 'Site', pts: [[30, 10], [80, 15], [125, 120], [120, 185], [5, 70]] },
    { id: 'bld', kind: 'building', straight: true, name: 'Building', pts: [[35, 35], [55, 35], [55, 50], [35, 50]] },
    { id: 'old', name: 'Old orchard', pts: [[35, 70], [65, 70], [65, 105], [35, 105]] },
    { id: 'nut', name: 'Nuttery', pts: [[75, 70], [105, 70], [105, 100], [75, 100]] },
    { id: 'new', name: 'New orchard', pts: [[75, 105], [110, 105], [110, 145], [75, 145]] },
  ];
  const spots = [[42, 78], [52, 76], [60, 80], [40, 90], [50, 88], [60, 92], [45, 100], [56, 102],
    [82, 76], [95, 78], [85, 90], [100, 92], [80, 112], [92, 112], [104, 115], [85, 128], [98, 130], [90, 140]];
  g.plantings = spots.map(([x, y], i) => ({ id: 'o' + i, plantId: trees[i % trees.length], x, y, phase: 1 }));
  const used = new Set(g.plantings.map(q => q.plantId));
  for (const id of g.palette) if (!used.has(id)) delete seed['plants/' + id];
  g.palette = g.palette.filter(id => used.has(id));
  return seed;
}
module.exports = { orchardGarden };
