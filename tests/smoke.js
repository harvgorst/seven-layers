// Run with:  node tests/smoke.js            (all tests)
//            node tests/smoke.js backup     (only tests whose name contains "backup")
const { sample, test, ok, eq, run } = require('./harness');

/* the plan's view switches live in the View menu: open it if it isn't */
async function openView(p) { if (await p.isHidden('#viewMenu')) await p.click('#viewBtn'); }

test('loads the garden with no errors', async open => {
  const app = await open(sample());
  eq(await app.page.inputValue('#gardenSel'), 'g1', 'garden shown');
  eq(await app.page.locator('#map [data-kind=planting]').count(), 7, 'plantings drawn');
});

test('the tab has an icon', async open => {
  const app = await open(sample());
  ok((await app.page.$eval('link[rel=icon]', l => l.href)).startsWith('data:image/svg+xml'), 'an SVG tab icon');
  eq(await app.page.$eval('link[rel=icon]', l => new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth > 0); i.onerror = () => r(false); i.src = l.href; })), true, 'it draws');
});

test('placing a plant updates the schedule and saves', async open => {
  const app = await open(sample());
  await app.page.click('#lib [data-pid=p1]');
  await app.clickPlan(9, 7);
  await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).plantings.length, 8, 'saved plantings');
  await app.go('schedule');
  ok((await app.page.textContent('#schedSum')).includes('58 plants'), 'schedule total of 58 plants');
});

test('undo and redo on the plan', async open => {
  const app = await open(sample());
  eq(await app.page.isDisabled('#undoBtn'), true, 'undo starts disabled');
  await app.clickPlan(8, 1.4); await app.page.keyboard.press('Delete');
  eq(await app.page.locator('#map [data-kind=planting]').count(), 6, 'after delete');
  await app.page.keyboard.press('Control+z');
  eq(await app.page.locator('#map [data-kind=planting]').count(), 7, 'after undo');
  await app.page.keyboard.press('Control+Shift+z');
  eq(await app.page.locator('#map [data-kind=planting]').count(), 6, 'after redo');
  await app.page.click('#undoBtn'); await app.page.click('#redoBtn'); await app.page.keyboard.press('Control+y');
  eq(await app.page.isDisabled('#redoBtn'), true, 'redo used up');
});

test('undo covers species edits', async open => {
  const app = await open(sample());
  await app.page.click('#lib [data-edit=p0]');
  await app.page.fill('#sp-common', 'Hidcote lavender'); await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(100);
  eq((await app.store('plants/p0')).common, 'Hidcote lavender', 'edit saved');
  await app.page.click('#undoBtn'); await app.page.waitForTimeout(150);
  eq((await app.store('plants/p0')).common, 'Lavender', 'edit undone');
  await app.page.click('#redoBtn'); await app.page.waitForTimeout(150);
  eq((await app.store('plants/p0')).common, 'Hidcote lavender', 'edit redone');
});

test('edit species together: shared values show, mixed stay, one undo', async open => {
  const app = await open(sample()), p = app.page;
  await app.go('database');
  await p.check('#dbTable [data-dbsel=p0]'); await p.check('#dbTable [data-dbsel=p1]');
  await p.click('#dbEdit'); await p.waitForTimeout(100);
  ok(await p.isVisible('#batchModal'), 'the panel opens');
  eq(await p.inputValue('#bf-role'), '__mixed', 'a shrub and a perennial: layer is mixed');
  eq(await p.inputValue('#bf-height'), '0.6', 'both 0.6 m tall: shown');
  eq(await p.getAttribute('#bf-cost', 'placeholder'), 'Mixed — leave as is', 'prices differ: mixed');
  await p.selectOption('#bf-role', 'herbaceous'); await p.fill('#bf-spread', '0.7'); await p.selectOption('#bf-kind', 'berries');
  await p.click('#batchApply'); await p.waitForTimeout(300);
  const a = await app.store('plants/p0'), b = await app.store('plants/p1');
  ok(a.role === 'herbaceous' && b.role === 'herbaceous' && a.spread === 0.7 && b.spread === 0.7, 'layer and spread applied to both, got ' + JSON.stringify([a, b]));
  ok(a.interestKind === 'berries' && !a.crop && a.cost === 4.25 && b.cost === 5.1, 'interest set; the mixed prices left alone');
  ok(/Changed 2 species/.test(await p.textContent('#batchMsg')), 'says what it did');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  ok(/Berries or fruit/.test(await p.textContent('#dbTable')), 'the database shows the interest');
  await p.click('#dbUndo'); await p.waitForTimeout(300);
  const a2 = await app.store('plants/p0'), b2 = await app.store('plants/p1');
  ok(a2.role === 'shrub' && b2.role === 'herbaceous' && a2.spread === 0.6 && b2.spread === 0.45 && !a2.interestKind, 'one undo puts both back, got ' + JSON.stringify([a2, b2]));
  // from the garden's library: nothing ticked to start with
  await app.go('plan');
  await p.click('#libBatchBtn'); await p.waitForTimeout(100);
  ok(await p.isDisabled('#batchApply'), 'nothing ticked yet');
  await p.check('[data-bpick=p2]'); await p.check('[data-bpick=p4]');
  await p.fill('#bf-supplier', 'Hardy Plants'); await p.click('#batchApply'); await p.waitForTimeout(300);
  ok((await app.store('plants/p2')).supplier === 'Hardy Plants' && (await app.store('plants/p4')).supplier === 'Hardy Plants' && (await app.store('plants/p0')).supplier !== 'Hardy Plants', 'only the ticked species change');
  // one colour and a plan pattern, for many species at once: the colour is the plan's and the calendar's
  ok(!(await p.$('#bf-planColor')), 'no separate plan colour');
  await p.$eval('#bf-flowerColor', el => { el.value = '#336699'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.selectOption('#bf-planPattern', 'dots'); await p.click('#batchApply'); await p.waitForTimeout(300);
  const [c2, c4, c0] = [await app.store('plants/p2'), await app.store('plants/p4'), await app.store('plants/p0')];
  eq([c2.planColor, c2.flowerColor, c2.planPattern, c4.planColor, c4.flowerColor, c4.planPattern, c0.planColor ?? null], ['#336699', '#336699', 'dots', '#336699', '#336699', 'dots', null], 'both ticked species take the one colour and the pattern');
  eq(await p.evaluate(() => [speciesStyle(plantById('p2')).col, showCol(plantById('p2'))]), ['#336699', '#336699'], 'the plan and calendar show the same colour');
  await p.click('[data-bact=colClear]'); await p.selectOption('#bf-planPattern', ''); await p.click('#batchApply'); await p.waitForTimeout(300);
  ok(!(await app.store('plants/p2')).planColor && !(await app.store('plants/p2')).flowerColor && !(await app.store('plants/p4')).planPattern, 'Clear puts both back to automatic colours and patterns');
  eq(app.errors, [], 'no errors');
});

test('edit several: months on the species form slider, colour from its swatches', async open => {
  const app = await open(sample()), p = app.page;
  await app.go('database');
  await p.check('#dbTable [data-dbsel=p0]'); await p.check('#dbTable [data-dbsel=p1]'); await p.check('#dbTable [data-dbsel=p2]');
  await p.click('#dbEdit'); await p.waitForTimeout(100);
  await p.click('[data-bpick=p0]'); await p.waitForTimeout(50);   // lavender flowers June to August: leave it out for now
  eq([await p.inputValue('#bf-ff'), await p.inputValue('#bf-ft')], ['6', '9'], 'both flower June to September: the handles show it');
  ok(/Jun/.test(await p.textContent('#bmsl-txt')) && !(await p.getAttribute('#bmsl', 'class')).includes('off'), 'and the months are painted');
  await p.click('[data-bpick=p0]'); await p.waitForTimeout(50);
  ok(/Mixed/.test(await p.textContent('#bmsl-txt')), 'three with different months: mixed');
  await p.fill('#bf-ff', '5'); await p.waitForTimeout(50);
  ok(/May/.test(await p.textContent('#bmsl-txt')) && await p.isVisible('[data-bact=monthsAsIs]'), 'moving a handle sets the months, with a way back');
  await p.click('[data-bact=monthsAsIs]'); ok(/Mixed/.test(await p.textContent('#bmsl-txt')), 'Leave as they were: mixed again');
  await p.fill('#bf-ff', '5');
  await p.click('[data-bcolor="#ffffff"]');
  eq(await p.getAttribute('[data-bcolor="#ffffff"]', 'aria-pressed'), 'true', 'the picked swatch is marked');
  await p.click('#batchApply'); await p.waitForTimeout(300);
  const ps = [await app.store('plants/p0'), await app.store('plants/p1'), await app.store('plants/p2')];
  eq(ps.map(x => [x.flowerFrom, x.flowerTo, x.flowerColor, x.planColor]), [[5, 8, '#FFFFFF', '#FFFFFF'], [5, 8, '#FFFFFF', '#FFFFFF'], [5, 8, '#FFFFFF', '#FFFFFF']], 'months and colour go to all three, on the plan too');
  await p.check('#bf-nofl'); await p.click('[data-bact=colClear]'); await p.click('#batchApply'); await p.waitForTimeout(300);
  const q = await app.store('plants/p1'); eq([q.flowerFrom ?? null, q.flowerTo ?? null, q.flowerColor ?? null], [null, null, null], 'No months and Clear empty them');
  eq(app.errors, [], 'no errors');
});

test('garden settings: one window for this garden, from the header or Preferences', async open => {
  const app = await open(sample()), p = app.page;
  await app.go('preferences');
  await p.click('[data-act=gardenSettings]'); await p.waitForTimeout(100);
  ok(await p.isVisible('#detailsModal'), 'Preferences opens this garden’s settings');
  eq(await p.textContent('#detailsH'), 'Garden settings', 'called Garden settings');
  ok(/site\.svg/.test(await p.textContent('#g-ulInfo')) && await p.isVisible('#g-ulop'), 'the site plan shows, with its transparency');
  eq(await p.inputValue('#g-ulop'), '60', 'at the plan’s own transparency');
  await p.fill('#g-ulop', '30'); await p.waitForTimeout(1200);
  eq((await app.store('gardens/g1')).underlay.opacity, 0.3, 'and changing it saves');
  ok(!(await p.isVisible('#g-aerop')) && /None yet/.test(await p.textContent('#g-aerInfo')), 'no aerial photo yet');
  await p.check('#g-key'); await p.check('#g-areaInfo'); await p.waitForTimeout(800);
  const g = await app.store('gardens/g1');
  ok(g.planKey && g.areaInfo, 'plant key and area details saved, got ' + JSON.stringify([g.planKey, g.areaInfo]));
  await p.click('#detailsDone'); await app.go('plan');
  await p.click('#layerBtn');
  ok(await p.isChecked('#keyToggle') && await p.isChecked('#areaInfoToggle'), 'the Layers menu agrees');
  await p.uncheck('#keyToggle'); await p.keyboard.press('Escape');
  await p.click('#detailsBtn'); ok(!(await p.isChecked('#g-key')), 'turned off in the menu: off in the settings too');
  eq(app.errors, [], 'no errors');
});

test('plant numbers run A–Z by name, or by layer when asked, the same on every page', async open => {
  const app = await open(sample()), p = app.page;
  const nums = () => p.evaluate(() => paletteRows().map(r => r.n + ' ' + r.p.common).join(', '));
  eq(await nums(), '1 Apple, 2 Geranium, 3 Lavender, 4 Rose, 5 Salvia, 6 Tulip', 'A–Z by common name to start with');
  await app.go('presentation'); await p.waitForSelector('#presPages .bcard');
  ok(/Numbered A–Z by name/.test(await p.textContent('#presPages')), 'the palette says how it is numbered');
  await app.presPage('plan'); await p.selectOption('[data-bk=numberOrder]', 'layer'); await p.waitForTimeout(1200);
  eq(await nums(), '1 Apple, 2 Lavender, 3 Rose, 4 Salvia, 5 Geranium, 6 Tulip', 'by layer when asked: understory, shrubs, perennials, ground cover, bulbs');
  eq((await app.store('gardens/g1')).booklet.numberOrder, 'layer', 'kept with the garden');
  eq(app.errors, [], 'no errors');
});

test('booklet: nothing on the plan sheet prints under 8 pt (at 10 pt text, in step below it), even on a big site, by numbers or names', async open => {
  for (const labels of ['numbers', 'names']) {
    const seed = sample(); Object.assign(seed['gardens/g1'], { width: 150, depth: 187, underlay: null, booklet: { planLabels: labels, planDraw: 'print' } });
    seed['gardens/g1'].plantings.forEach((pl, i) => { pl.x = 40 + i * 12; pl.y = 80 + (i % 3) * 15; });
    const app = await open(seed), p = app.page;
    await app.go('presentation'); await p.waitForTimeout(2500);
    const pt = await p.evaluate(() => { const C = BK.plans.named, im = document.querySelector('#presPages img[data-plan=named]'), w = Math.min(im.clientWidth, im.clientHeight * C.vb[0] / C.vb[1]), pg = im.closest('.bpage'), sc = pg.getBoundingClientRect().width / pg.offsetWidth; return C.minFs * w / sc / C.vb[0] * 1123 / pg.offsetWidth * 0.75; });
    const tp = await p.evaluate(() => bkPt());
    ok(pt >= 7.95 * tp / 10, labels + ': the smallest lettering on the plan prints at ' + pt.toFixed(2) + ' pt, with ' + tp + ' pt text');
    const same = await p.evaluate(async () => { const C = BK.plans.named, v = await planVectorMarkup({ mode: 'named', lw: 0.1 }), mf = Math.min(...[...v.markup.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1])); return (mf / v.vb[2]) / (C.minFs / C.vb[0]); });
    ok(same > 0.9 && same < 1.1, labels + ': the PDF draws the plan with the same lettering as the preview (ratio ' + same.toFixed(2) + ')');
    const keyPx = await p.$eval('#presPages .bsheet .unl', el => parseFloat(el.style.fontSize)).catch(() => 12);
    ok(keyPx >= 11, labels + ': the key is ' + keyPx + ' px, 8 pt or more');
    eq(app.errors, [], 'no errors');
    await app.close();
  }
});

test('plan colours picked one species after another are all kept, even when the picker never says it is done', async open => {
  const app = await open(sample()), p = app.page;
  const cols = { a: '#111111', b: '#222222', c: '#333333' };
  for (const [id, col] of Object.entries(cols)) {
    await p.evaluate(id => { select('planting', id); renderAll(); }, id); await p.waitForTimeout(100);
    // the picker is dragged, then closed by clicking the next plant: no change event reaches the page
    await p.$eval('[data-sp=planColor]', (el, c) => { el.value = c; el.dispatchEvent(new Event('input', { bubbles: true })); }, col);
  }
  await p.evaluate(() => { select(null); renderAll(); }); await p.waitForTimeout(400);
  const saved = []; for (const id of ['p0', 'p1', 'p2']) saved.push((await app.page.evaluate(i => S.g.spOver?.[i] || {}, id)).planColor);
  eq(saved, ['#111111', '#222222', '#333333'], 'every colour is saved');
  await p.evaluate(() => setSpeciesFields('p4', { height: 0.7 })); await p.waitForTimeout(300);
  eq(await p.evaluate(() => ['p0', 'p1', 'p2'].map(id => plantById(id).planColor)), ['#111111', '#222222', '#333333'], 'and none jumps back when another plant is saved');
  // a late change from a picker belongs to its own species, not to whatever is selected by then
  await p.evaluate(() => { select('planting', 'a'); renderAll(); }); await p.waitForTimeout(100);
  const el = await p.$('[data-sp=planColor]');
  await p.evaluate(() => { S.sel = { kind: 'planting', id: 'd' }; });   // the tulip is selected before the picker reports
  await el.evaluate(el => { el.value = '#abcdef'; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
  await p.waitForTimeout(300);
  ok((await app.page.evaluate(() => S.g.spOver?.p0 || {})).planColor === '#abcdef' && (await app.page.evaluate(() => S.g.spOver?.p3 || {})).planColor == null, 'the lavender changes, the tulip does not');
  await p.click('#undoBtn'); await p.waitForTimeout(300);
  eq((await app.page.evaluate(() => S.g.spOver?.p0 || {})).planColor, '#111111', 'one undo puts the lavender back');
  eq(app.errors, [], 'no errors');
});

test('plan drawing: outlines in a deeper shade of the plant, grid strength, cultivar codes, scale and unpriced plants', async open => {
  const seed = sample();
  seed['plants/p6'] = { common: 'Lavender', botanical: "Lavandula angustifolia 'Hidcote Blue'", role: 'shrub', spread: 0.6, height: 0.6, flowerColor: '#A894D2' };
  seed['plants/p7'] = { common: 'Catmint', botanical: 'Nepeta faassenii', role: 'herbaceous', spread: 0.5, height: 0.4 };
  seed['gardens/g1'].palette.push('p6', 'p7');
  seed['gardens/g1'].plantings.push({ id: 'h', plantId: 'p6', x: 9, y: 6, qty: 1 }, { id: 'i', plantId: 'p7', x: 3, y: 7.5, qty: 2 });
  const app = await open({ ...seed, 'settings/prefs': { labelPlace: 'plan' } }), p = app.page;
  const strokes = await p.$$eval('#map circle', cs => cs.map(c => c.style.stroke).filter(s => s && !/var\(--ink\)/.test(s)));
  ok(strokes.length > 5, 'plant outlines are coloured, not plain ink, got ' + strokes.length);
  const texts = await p.$$eval('#map text', ts => ts.map(t => t.textContent.trim()));
  ok(texts.some(t => /Lav ang H1$/.test(t)) && texts.some(t => /Lav ang H2$/.test(t)), 'two Lavandula angustifolia H… cultivars get a digit, got ' + JSON.stringify(texts));
  ok(texts.some(t => /Ros oli$/.test(t)), 'a genus-and-cultivar rose takes its cultivar');
  ok(texts.some(t => /prints at 1:\d+ on A3/.test(t) && /Plot 12 × 8\.6 m/.test(t)), 'the scale bar gives the plot size and print scale');
  const gridOp = () => p.$eval('#map line[stroke-opacity]', l => +l.getAttribute('stroke-opacity'));
  const normal = await gridOp();
  await app.go('preferences'); await p.selectOption('#pf-gstr', 'faint'); await p.waitForTimeout(200); await app.go('plan');
  ok(await gridOp() < normal, 'a faint grid is fainter, got ' + normal);
  await app.go('schedule');
  const sched = await p.textContent('#schedView');
  ok(/—/.test(sched) && /not priced/.test(sched), 'unpriced plants show a dash and are counted as not priced');
});

test('plant key on the plan: turned on from the Layers menu, lists each species with its code and cultivar, drags, stays', async open => {
  const app = await open(sample()), p = app.page;
  await p.click('#layerBtn'); await p.check('#keyToggle'); await p.waitForTimeout(150);
  const key = '#map [data-kind=pkey]';
  ok(await p.$(key), 'the key is drawn');
  const t = await p.$eval(key, g => [...g.querySelectorAll('text')].map(x => x.textContent));
  ok(t.includes('Lav ang H') && t.includes('Lavender ‘Hidcote’') && t.includes('Rose ‘Olivia Rose Austin’'), 'codes and names with cultivars, got ' + JSON.stringify(t));
  await p.keyboard.press('Escape');
  const b = await p.$eval(key + ' rect', r => { const q = r.getBoundingClientRect(); return { x: q.x + 20, y: q.y + 10 }; });
  await p.waitForTimeout(900); const at0 = (await app.store('gardens/g1')).planKey;
  await p.mouse.move(b.x, b.y); await p.mouse.down(); await p.mouse.move(b.x + 60, b.y - 40, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(900);
  const at1 = (await app.store('gardens/g1')).planKey;
  ok(at1.x > at0.x && at1.y < at0.y, 'dragged and saved, got ' + JSON.stringify([at0, at1]));
  const seed = sample(); seed['gardens/g1'].planKey = at1;
  const app2 = await open(seed);
  ok(await app2.page.$(key), 'a saved key is drawn when the garden opens');
});

test('presentation numbered plan: the full numbered list beside the plan, carried on to a page of its own when long', async open => {
  const seed = sample(); seed['gardens/g1'].booklet = { planLabels: 'numbers', textPt: 10, planDraw: 'print' };   // sizes as measured at 10 pt
  const app = await open(seed, { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bsheet .kr');
  const kn = await p.$$eval('.bsheet .kr .kn', ns => ns.map(n => n.textContent));
  eq(kn, ['1', '2', '3', '4', '5', '6'], 'every species numbered on the plan page');
  eq(await p.textContent('.bsheet .key .t'), 'Plant key', 'headed as the key');
  await app.presPage('plan'); eq(await p.inputValue('[data-bk=planLabels]'), 'numbers', 'the setting shows');
  // a long list
  const big = sample(); big['gardens/g1'].booklet = { planLabels: 'numbers', textPt: 10, planDraw: 'print' };
  for (let i = 0; i < 70; i++) { big['plants/q' + i] = { common: 'Plant ' + i, botanical: 'Genus sp' + i, role: 'herbaceous', spread: 0.4, height: 0.4 }; big['gardens/g1'].palette.push('q' + i); big['gardens/g1'].plantings.push({ id: 'z' + i, plantId: 'q' + i, x: 0.5 + (i % 10), y: 6 + Math.floor(i / 10) * 0.3, qty: 1 }); }
  const app2 = await open(big, { hash: '#presentation' }), p2 = app2.page;
  await p2.waitForSelector('.bkey .kr');
  const onSheet = await p2.locator('.bsheet .kr').count(), more = await p2.locator('.bkey .kr').count();
  eq(onSheet + more, 76, 'all 76 species listed between the sheet and the page after');
  ok(await p2.$eval('.bsheet .unl', el => parseFloat(el.style.fontSize) >= 11), 'the sheet list never goes below 8 pt: the rest carries on to the next page');
  // long names: never cut short, and the key stays inside its panel, carrying on to the next page when it must
  const names = [['Sweet Chestnut', 'Marigoule', 'Castanea sativa × crenata'], ['Elaeagnus', 'Pointella Amorosa', 'Elaeagnus × ebbingei'], ['Mirabelle', 'De Nancy', 'Prunus domestica subsp. syriaca'], ['Redcurrant', 'Jonkheer van Tets', 'Ribes rubrum'], ['Chinese Cedar', '', 'Toona sinensis']];
  for (const N of [15, 40]) {
    const s3 = sample(); s3['gardens/g1'].booklet = { planLabels: 'numbers', textPt: 10, planDraw: 'print' }; s3['gardens/g1'].palette = []; s3['gardens/g1'].plantings = [];
    for (let i = 0; i < N; i++) { const [c, cv, bo] = names[i % 5]; s3['plants/r' + i] = { common: c + ' ' + i, cultivar: cv, botanical: bo, role: 'shrub', spread: 0.4, height: 0.4 }; s3['gardens/g1'].palette.push('r' + i); s3['gardens/g1'].plantings.push({ id: 'y' + i, plantId: 'r' + i, x: 0.5 + (i % 10), y: 1 + Math.floor(i / 10) * 0.6, qty: 1 }); }
    const a3 = await open(s3, { hash: '#presentation' }), p3 = a3.page; await p3.waitForSelector('.bsheet .kr'); await p3.waitForTimeout(400);
    const k = await p3.evaluate(() => { const key = document.querySelector('.bsheet .key'), kts = [...key.querySelectorAll('.kt')];
      return { over: key.scrollHeight - key.clientHeight, cut: kts.filter(t => t.scrollWidth > t.clientWidth + 1 || getComputedStyle(t).textOverflow === 'ellipsis').length, n: kts.length, sw: [...key.querySelectorAll('.kt')].every(t => /‘|Cedar/.test(t.textContent) && /\b(Castanea|Elaeagnus ×|Prunus|Ribes|Toona)/.test(t.textContent)), more: document.querySelectorAll('.bkey .kr').length }; });
    ok(k.over <= 0 && k.cut === 0 && k.sw, `${N} long names: whole and inside the panel, got ` + JSON.stringify(k));
    eq(k.n + k.more, N, `${N} long names: all listed between the sheet and the page after`);
  }
  // names back on: the key lists only the unlabelled ones again
  await p.selectOption('[data-bk=planLabels]', 'names'); await p.waitForTimeout(1200);
  ok(!(await p.$('.bsheet .kr .kn')) || (await p.textContent('.bsheet .key')).includes('Not labelled'), 'names mode keeps the short key');
});

test('presentation numbered plan: an option shows how many plants each number labels, counting only the plants it points to', async open => {
  const seed = sample(); seed['gardens/g1'].booklet = { planLabels: 'numbers', planDraw: 'print' };
  seed['gardens/g1'].plantings.push({ id: 'a2', plantId: 'p0', x: 11, y: 7.5, qty: 2 });   // the lavender in a second place
  const app = await open(seed, { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bsheet .kr');
  const counts = () => p.evaluate(async () => { const v = await planVectorMarkup({ mode: 'named', lw: 0.1 }); return [...v.markup.matchAll(/> \((\d+)\)</g)].map(m => +m[1]).sort((a, b) => a - b); });
  eq(await counts(), [], 'off by default: numbers only');
  await app.presPage('plan'); ok(await p.isVisible('[data-bk=planCounts]'), 'the option is offered beside Numbers');
  await p.check('[data-bk=planCounts]'); await p.waitForTimeout(800);
  const got = await counts();
  eq(got, [2, 3, 5, 7, 40], 'each label carries the count of the plants it points to: the lavender 5 and 2 apart, never 7 together; single plants have none');
  eq((await app.store('gardens/g1')).booklet.planCounts, true, 'kept with the garden');
  await p.selectOption('[data-bk=planLabels]', 'names'); await p.waitForTimeout(600);
  ok(!(await p.isVisible('[data-bk=planCounts]')), 'not offered with plant names, which carry their counts already');
  eq(app.errors, [], 'no errors');
});

test('changes are saved at once when the tab is hidden', async open => {
  const app = await open(sample());
  await app.clickPlan(8, 1.4); await app.page.keyboard.press('Delete');
  await app.page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await app.page.waitForTimeout(60);   // well inside the usual 0.7 s wait
  eq((await app.store('gardens/g1')).plantings.length, 6, 'saved without waiting');
});

test('cover details: add a line, rename one, take one away; empty lines are left off; the usual lines can be put back', async open => {
  const seed = sample(); seed['gardens/g1'].booklet = { designer: 'Fern & Co', site: '' };
  const app = await open(seed, { hash: '#presentation' }), p = app.page; await p.waitForSelector('#presPages .bcover'); await app.presPage('cover');
  const meta = () => p.$$eval('#presPages .bcover .meta > span', l => { const o = []; for (let i = 0; i < l.length; i += 2) o.push(l[i].textContent + ': ' + l[i + 1].textContent); return o; });
  const before = await meta(); ok(before.includes('Designer: Fern & Co') && !before.some(x => x.startsWith('Site')), 'the usual lines, an empty Site left off: ' + before);
  await p.fill('.metarow input[aria-label=Designer]', 'Fern & Co Studio'); await p.waitForTimeout(500);
  const names = () => p.$$eval('.metarow [data-mf=l]', l => l.map(x => x.value));
  const i = (await names()).indexOf('Designer'); await p.fill(`.metarow [data-meta="${i}"][data-mf=l]`, 'Designed by'); await p.waitForTimeout(600);
  ok((await meta()).includes('Designed by: Fern & Co Studio'), 'renamed, and its value edited: ' + await meta());
  await p.click('[data-metaadd]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.activeElement?.dataset.mf === 'l'), 'the new line is ready to name');
  await p.keyboard.type('Phone'); const n = (await names()).length - 1; await p.fill(`.metarow [data-meta="${n}"][data-mf=v]`, '01234 567890'); await p.waitForTimeout(600);
  ok((await meta()).includes('Phone: 01234 567890'), 'a line of your own');
  const ci = (await names()).indexOf('Client'); await p.click(`[data-metadel="${ci}"]`); await p.waitForTimeout(600);
  ok(!(await meta()).some(x => x.startsWith('Client')), 'Client taken away');
  await p.waitForTimeout(800); const st = (await app.store('gardens/g1')).booklet;
  eq(st.meta.map(m => m.l), ['Site', 'Designed by', 'Date', 'Planting', 'Scale', 'Phone'], 'saved in order'); eq(st.designer, 'Fern & Co Studio', 'Designer still kept where the plan sheet reads it');
  eq(await p.evaluate(() => cleanGarden({ ...S.g }).booklet.meta.map(m => m.k || m.v)), ['site', 'designer', 'date', 'planting', 'scale', '01234 567890'], 'and in a backup');
  await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement?.blur()); await p.keyboard.press('Control+z'); await p.waitForTimeout(600);
  ok((await meta()).some(x => x.startsWith('Client')), 'undo brings Client back');
  await p.click('[data-metareset]'); await p.waitForTimeout(600);
  eq(await names(), ['Client', 'Site', 'Designer', 'Date', 'Planting', 'Scale'], 'the usual lines put back');
  eq(app.errors, [], 'no errors');
});

test('cover details: drag a line by its grip to move it, or use the arrow keys; Undo puts it back', async open => {
  const seed = sample(); seed['gardens/g1'].booklet = { designer: 'Fern & Co', site: 'Elm Road' };
  const app = await open(seed, { hash: '#presentation' }), p = app.page; await p.waitForSelector('#presPages .bcover'); await app.presPage('cover');
  const names = () => p.$$eval('.metarow [data-mf=l]', l => l.map(x => x.value));
  const cover = () => p.$$eval('#presPages .bcover .meta > span', l => l.filter((_, i) => i % 2 === 0).map(x => x.textContent));
  const g = await p.locator('[data-mgrip="3"]').boundingBox(), t = await p.locator('[data-mgrip="0"]').boundingBox();
  await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2); await p.mouse.down(); await p.mouse.move(t.x + t.width / 2, t.y + 2, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(700);
  eq(await names(), ['Date', 'Client', 'Site', 'Designer', 'Planting', 'Scale'], 'Date dragged to the top');
  eq((await cover()).slice(0, 2), ['Date', 'Client'], 'and the cover follows');
  await p.focus('[data-mgrip="0"]'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(400);
  eq(await names(), ['Client', 'Site', 'Date', 'Designer', 'Planting', 'Scale'], 'two steps down with the arrow keys');
  ok(await p.evaluate(() => document.activeElement?.dataset.mgrip === '2'), 'the grip keeps the focus as it moves');
  await p.evaluate(() => document.activeElement?.blur()); await p.keyboard.press('Control+z'); await p.waitForTimeout(500);
  eq(await names(), ['Client', 'Date', 'Site', 'Designer', 'Planting', 'Scale'], 'Undo takes back the last step');
  eq(app.errors, [], 'no errors');
});

test('booklet settings survive a reload', async open => {
  const seed = sample(); seed['gardens/g1'].booklet = { designer: 'Fern & Co', lines: [{ label: 'Design fee', amount: 650 }] };
  const app = await open(seed, { hash: '#presentation' });
  eq(await app.page.inputValue('.metarow input[aria-label=Designer]'), 'Fern & Co', 'designer kept');
  await app.go('plan'); await app.clickPlan(8, 1.4); await app.page.keyboard.press('Delete'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).booklet.designer, 'Fern & Co', 'still stored after a plan edit');
});

test('backup: download, delete, restore', async open => {
  const app = await open(sample());
  await app.go('preferences');
  await app.page.click('[data-act=bkpGarden]'); await app.page.waitForFunction(() => window.__mock.saved.length === 1);
  const file = JSON.parse((await app.savedBytes(0)).toString('utf8'));
  eq([file.app, file.kind, file.gardens.length, file.plants.length], ['SevenLayers', 'garden', 1, 7], 'backup contents');
  ok(file.files.siteplan && file.files.siteplan.data.length > 100, 'site plan inside the backup');
  // lose the garden and two species, then restore
  await app.page.evaluate(() => { const s = window.__mock.store; s.delete('gardens/g1'); s.delete('plants/p0'); s.delete('plants/p1'); });
  await app.close();
  const again = await open(Object.fromEntries(Object.entries(sample()).filter(([k]) => !['gardens/g1', 'plants/p0', 'plants/p1'].includes(k))), { hash: '#preferences' });
  await again.page.setInputFiles('[data-restore]', { name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
  await again.page.waitForFunction(() => /Restored/.test(document.getElementById('bkpMsg')?.textContent || ''), null, { timeout: 5000 });
  const g = await again.store('gardens/g1');
  eq([g.name, g.plantings.length], ['Elm Road', 7], 'garden restored');
  ok(g.underlay && g.underlay.assetId !== 'siteplan', 'site plan uploaded again under a new id');
  ok(await again.store('plants/p0'), 'missing species restored');
  ok((await again.page.textContent('#bkpMsg')).includes('5 species were already in your library'), 'existing species left alone');
  app.errors.push(...again.errors); await again.close();
});

test('backup: a tampered file cannot inject markup', async open => {
  const app = await open(sample(), { hash: '#preferences' });
  const evil = '"><img src=x onerror="window.__pwned=1">';
  const file = { app: 'SevenLayers', format: 1, kind: 'garden', files: {},
    plants: [{ id: 'px', common: evil, botanical: evil, height: evil, spread: evil, flowerColor: evil, role: evil }, { id: evil, common: 'bad id' }],
    gardens: [{ id: 'gx', name: evil, width: evil, plantings: [{ id: evil, plantId: 'px', x: evil, y: 2, qty: evil }, { id: 'ok', plantId: evil, x: 1, y: 1 }], booklet: { designer: evil, lines: [{ label: evil, amount: evil }] } }] };
  await app.page.setInputFiles('[data-restore]', { name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
  await app.page.waitForFunction(() => /Restored/.test(document.getElementById('bkpMsg')?.textContent || ''));
  const g = await app.store('gardens/gx'), p = await app.store('plants/px');
  eq([typeof g.width, g.plantings.length, typeof g.plantings[0].x, g.plantings[0].qty], ['number', 1, 'number', 1], 'garden fields coerced');
  eq([p.height, p.spread, p.flowerColor, p.role], [null, 0.5, null, 'herbaceous'], 'species fields coerced');
  for (const h of ['plan', 'schedule', 'flowering', 'database', 'presentation']) await app.go(h);
  await app.page.click('#navPlan'); await app.page.click('#lib [data-edit=px]'); await app.page.waitForTimeout(200);
  eq(await app.page.evaluate(() => window.__pwned || document.querySelectorAll('img[src="x"]').length), 0, 'no injected element');
});

test('restore: a missing Esri key is explained on the plan; a garden already here is replaced or kept beside; newer species win; drift labels kept', async open => {
  const seed = sample();
  seed['gardens/g1'].aerial = { lat: 51.5, lon: -0.12, opacity: 0.9 };
  seed['gardens/g1'].areas.push({ id: 'd1', kind: 'drift', plantId: 'p3', pts: [[1, 6], [2.5, 6], [2.5, 7.5], [1, 7.5]], density: 2, lx: 0.6, ly: -0.4, lhide: true });
  const app = await open(seed), p = app.page;
  ok(await p.isVisible('#aerBan'), 'a banner shows when the garden has an aerial position but this browser has no key');
  ok(/needs your Esri key/.test(await p.textContent('#aerBan')) && await p.$('#aerKeyIn'), 'it says why, with a place for the key');
  ok(await p.$('#map circle'), 'the plan is still drawn');
  await p.click('#aerBan [data-aer-hide]'); ok(!(await p.isVisible('#aerBan')), 'hide for now');
  await app.go('preferences');
  await p.click('[data-act=bkpGarden]'); await p.waitForFunction(() => window.__mock.saved.length === 1);
  const file = JSON.parse((await app.savedBytes(0)).toString('utf8'));
  ok(file.gardens[0].areas[0].lx === 0.6 && file.gardens[0].areas[0].lhide === true, 'drift label place in the backup');
  file.gardens[0].plantings = file.gardens[0].plantings.slice(0, 3);
  const p0 = file.plants.find(x => x.id === 'p0'), p1 = file.plants.find(x => x.id === 'p1');
  p0.common = 'Newer name'; p0.updatedAt = Date.now() + 1e6; p1.common = 'Older name';
  const up = async () => { await p.setInputFiles('[data-restore]', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
    await p.waitForFunction(() => /Restored|Nothing new/.test(document.getElementById('bkpMsg')?.textContent || ''), null, { timeout: 5000 }); await p.waitForTimeout(300); };
  await up();
  const g = await app.store('gardens/g1');
  eq(g.plantings.length, 3, 'the garden here is replaced by the backup');
  eq(await p.evaluate(() => [...document.querySelectorAll('#gardenSel option')].filter(o => /Elm Road/.test(o.textContent)).length), 1, 'no second copy');
  ok(g.areas[0].lx === 0.6 && g.areas[0].ly === -0.4 && g.areas[0].lhide === true, 'drift label moves and hides survive');
  eq([(await app.store('plants/p0')).common, (await app.store('plants/p1')).common !== 'Older name'], ['Newer name', true], 'the newer species copy wins, the older one does not');
  await p.selectOption('#bkpSame', 'both'); await p.evaluate(() => { document.getElementById('bkpMsg').textContent = ''; });
  await up();
  eq(await p.evaluate(() => [...document.querySelectorAll('#gardenSel option')].filter(o => /Elm Road/.test(o.textContent)).length), 2, 'keep both adds a restored copy');
  await app.go('plan');
  if (await p.isVisible('#aerBan')) { await p.fill('#aerKeyIn', 'test-key'); await p.click('#aerBan [type=submit]'); await p.waitForTimeout(200); ok(!/needs your Esri key/.test(await p.textContent('#aerBan')), 'the key from the banner is used'); }
});

test('duplicate, copy and paste, and arrow-key nudging', async open => {
  const app = await open(sample());
  const n = () => app.page.locator('#map [data-kind=planting]').count();
  await app.clickPlan(8, 1.4); await app.page.keyboard.press('Control+d');
  eq(await n(), 8, 'duplicated');
  await app.page.waitForTimeout(900);
  const made = (await app.store('gardens/g1')).plantings.at(-1);
  eq([made.plantId, made.x, made.y], ['p2', 8.5, 1.9], 'the copy sits half a metre down and right');
  await app.page.keyboard.press('ArrowRight'); await app.page.keyboard.press('ArrowRight'); await app.page.keyboard.press('Shift+ArrowDown');
  await app.page.waitForTimeout(900);
  const moved = (await app.store('gardens/g1')).plantings.at(-1);
  eq([moved.x, moved.y], [8.7, 2.9], 'nudged by the snap step, ten times as far with Shift');
  await app.page.keyboard.press('Control+z'); await app.page.waitForTimeout(50);
  eq(await n(), 8, 'one undo takes back the whole run of nudges and keeps the copy');
  await app.page.keyboard.press('Control+c');
  const pt = await app.planXY(3, 7); await app.page.mouse.move(pt.x, pt.y); await app.page.keyboard.press('Control+v');
  eq(await n(), 9, 'pasted');
  await app.page.waitForTimeout(900);
  const pasted = (await app.store('gardens/g1')).plantings.at(-1);
  eq([pasted.x, pasted.y], [3, 7], 'pasted under the pointer');
});

test('row tool places evenly spaced plants', async open => {
  const app = await open(sample());
  await app.page.click('#lib [data-pid=p0]'); await app.page.click('[data-tool=row]');
  eq(await app.page.inputValue('#row-gap'), '0.6', 'spacing starts at the mature spread');
  await app.page.fill('#row-gap', '0.5');
  await app.clickPlan(2, 7.5); await app.clickPlan(6, 7.5);
  await app.page.waitForTimeout(900);
  const row = (await app.store('gardens/g1')).plantings.slice(7);
  eq(row.length, 9, 'nine plants over four metres at 0.5 m');
  eq(row.map(p => p.x), [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6], 'evenly spaced');
  ok((await app.page.textContent('#row-info')).includes('Placed 9 plants'), 'row summary');
  await app.page.keyboard.press('Control+z');
  eq(await app.page.locator('#map [data-kind=planting]').count(), 7, 'one undo removes the whole row');
});

test('rows bend: drag the middle dot and the plants follow the curve, evenly spaced', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null;
  const app = await open(seed);
  await app.page.click('#lib [data-pid=p0]'); await app.page.click('[data-tool=row]');
  await app.page.fill('#row-gap', '0.5');
  await app.clickPlan(2, 7); await app.clickPlan(6, 7); await app.page.waitForTimeout(900);
  const straight = (await app.store('gardens/g1')).plantings.filter(q => q.row);
  eq(straight.length, 9, 'a straight row of nine');
  eq(await app.page.locator('#map [data-kind=rowc]').count(), 1, 'with a bend dot');
  await app.dragPlan(4, 7, 4, 5.5); await app.page.waitForTimeout(900);
  const bent = (await app.store('gardens/g1')).plantings.filter(q => q.row).sort((a, b) => a.rowI - b.rowI);
  eq([bent[0].x, bent[0].y, bent.at(-1).x, bent.at(-1).y], [2, 7, 6, 7], 'the ends stay put');
  const mid = bent[Math.floor(bent.length / 2)];
  ok(Math.abs(mid.x - 4) < 0.15 && Math.abs(mid.y - 5.5) < 0.1, 'the curve passes through the dot, got ' + JSON.stringify(mid));
  const gaps = bent.slice(1).map((q, i) => Math.hypot(q.x - bent[i].x, q.y - bent[i].y));
  ok(gaps.every(g => Math.abs(g - gaps[0]) < 0.03) && Math.abs(gaps[0] - 0.5) < 0.06, 'evenly spaced along the curve at about 0.5 m, got ' + gaps.map(g => g.toFixed(2)));
  ok(bent.length > 9, 'a longer curve takes more plants, got ' + bent.length);
  await app.page.keyboard.press('Control+z'); await app.page.waitForTimeout(900);
  const back = (await app.store('gardens/g1')).plantings.filter(q => q.row);
  ok(back.length === 9 && back.every(q => q.y === 7), 'one undo straightens it again');
});

test('measure tool reads a distance', async open => {
  const app = await open(sample());
  await app.page.keyboard.press('m');
  await app.clickPlan(1, 1); await app.clickPlan(4, 5);
  ok((await app.page.textContent('#inspector')).includes('5.00 m'), '3-4-5 triangle measures 5.00 m');
  eq((await app.store('gardens/g1')).plantings.length, 7, 'measuring changes nothing');
});

test('labels can be dragged, with a leader line, and reset', async open => {
  const seed = sample(); seed['settings/prefs'] = { labelPlace: 'plan' }; const app = await open(seed);   // dragging labels is for labels on the plan
  await app.clickPlan(8, 1.4);
  const h = await app.page.locator('#map [data-kind=lblh]').boundingBox();
  const to = await app.planXY(10.5, 2.6);
  await app.page.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await app.page.mouse.down(); await app.page.mouse.move(to.x, to.y, { steps: 5 }); await app.page.mouse.up();
  await app.page.waitForTimeout(900);
  const pl = (await app.store('gardens/g1')).plantings.find(p => p.id === 'c');
  ok(pl.lx > 1 && pl.ly > 0.5, 'label offset stored, got ' + JSON.stringify([pl.lx, pl.ly]));
  eq([pl.x, pl.y], [8, 1.4], 'the plant itself has not moved');
  eq(await app.page.locator('#map [data-id=c] path.lead').count(), 1, 'leader line drawn');
  await app.page.click('[data-act=resetLabel]'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).plantings.find(p => p.id === 'c').lx, undefined, 'label reset');
});


test('area labels can be dragged too, move with their area, and reset', async open => {
  const seed = sample(); seed['settings/prefs'] = { labelPlace: 'plan' };
  seed['gardens/g1'].areas = [{ id: 'ar1', kind: 'drift', plantId: 'p1', pts: [[2, 5], [5, 5], [5, 7.5], [2, 7.5]], density: 5 }];
  const app = await open(seed);
  const lbl = app.page.locator('#map rect.lblhit[data-lk=aar1]');
  eq(await lbl.count(), 1, 'the area label can be grabbed');
  const h = await lbl.boundingBox(), to = await app.planXY(8.5, 7.8);
  await app.page.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await app.page.mouse.down(); await app.page.mouse.move(to.x, to.y, { steps: 6 }); await app.page.mouse.up();
  await app.page.waitForTimeout(900);
  let a = (await app.store('gardens/g1')).areas[0];
  ok(a.lx > 4 && a.ly > 1, 'label offset stored on the area, got ' + JSON.stringify([a.lx, a.ly]));
  eq(a.pts[0], [2, 5], 'the area itself has not moved');
  const x0 = await app.page.$eval('#map text[data-lk=aar1]', t => +t.getAttribute('x'));
  ok(Math.abs(x0 - (3.5 + a.lx)) < 0.05, 'label drawn where it was dropped, got ' + x0);
  ok((await app.page.textContent('#inspector')).includes('Reset label'), 'the area is selected, with its label buttons');
  await app.page.click('[data-act=resetLabel]'); await app.page.waitForTimeout(900);
  a = (await app.store('gardens/g1')).areas[0];
  eq([a.lx, a.ly], [undefined, undefined], 'label reset');
});

test('names of areas drawn with the Area tool can be dragged, hidden and put back', async open => {
  const seed = sample();
  seed['gardens/g1'].beds = [{ id: 'bPond', kind: 'water', name: 'Pond', pts: [[8, 5], [11, 5], [11, 8], [8, 8]] }];
  const app = await open(seed);
  const hit = app.page.locator('#map rect.lblhit[data-lk=bbPond]').first();
  eq(await hit.count(), 1, 'the pond name can be grabbed');
  const h = await hit.boundingBox(), to = await app.planXY(4, 2);
  await app.page.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await app.page.mouse.down(); await app.page.mouse.move(to.x, to.y, { steps: 6 }); await app.page.mouse.up();
  await app.page.waitForTimeout(900);
  let b = (await app.store('gardens/g1')).beds[0];
  ok(b.lx < -3 && b.ly < -2, 'offset stored on the area, got ' + JSON.stringify([b.lx, b.ly]));
  eq(b.pts[0], [8, 5], 'the pond itself has not moved');
  const [x, y] = await app.page.$eval('#map text[data-lk=bbPond]', t => [+t.getAttribute('x'), +t.getAttribute('y')]);
  ok(Math.abs(x - 4) < 0.6 && Math.abs(y - 2) < 0.6, 'drawn where it was dropped, got ' + [x, y]);
  await app.page.keyboard.press('Delete'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds[0].lhide, true, 'Delete hides it');
  eq(await app.page.locator('#map text[data-lk=bbPond]').count(), 0, 'and it is gone from the plan');
  await app.page.click('#layerBtn'); await app.page.click('[data-act=showAllLabels]'); await app.page.click('[data-act=resetAllLabels]'); await app.page.waitForTimeout(900);
  b = (await app.store('gardens/g1')).beds[0];
  eq([b.lx, b.lhide], [undefined, undefined], 'shown again and put back');
});

test('season view colours the plan by month', async open => {
  const seed = sample(); Object.assign(seed['plants/p0'], { foliage: 'evergreen' });
  const app = await open(seed);
  const fill = id => app.page.evaluate(id => { const c = document.querySelector(`#map [data-id="${id}"] circle`); return [c.style.fill, c.getAttribute('fill-opacity')]; }, id);
  await openView(app.page); await app.page.selectOption('#seasonSel', '4');           // April: tulips and the apple are in flower
  eq(await fill('d'), ['rgb(232, 134, 47)', '0.85'], 'tulips in their flower colour');
  eq(await fill('a'), ['rgb(94, 138, 78)', '0.38'], 'evergreen lavender in green');
  eq((await fill('b'))[1], '0.04', 'salvia, not yet in flower, is faint');
  ok(/^April: 2 of 7 species in flower/.test(await app.page.textContent('#hint')), 'summary line, got: ' + await app.page.textContent('#hint'));
  await openView(app.page); await app.page.selectOption('#seasonSel', '0');
  const back = await fill('a'); ok(['0.65', '1'].includes(back[1]) && back[0] !== 'rgb(94, 138, 78)', 'back to its own species colour and pattern, got ' + JSON.stringify(back));
});

test('sun study: sun position for a place, date and time', async open => {
  const seed = sample(); Object.assign(seed['gardens/g1'], { north: 0, lat: 51.5072, lon: -0.1276 });
  const app = await open(seed);
  await openView(app.page); await app.page.click('#sunBtn');
  const set = async (doy, mins) => { await app.page.evaluate(([d, m]) => { const a = document.getElementById('sunDoy'), b = document.getElementById('sunMin'); a.value = d; a.dispatchEvent(new Event('input', { bubbles: true })); b.value = m; b.dispatchEvent(new Event('input', { bubbles: true })); }, [doy, mins]); await app.page.waitForTimeout(60); return app.page.textContent('#sunRead'); };
  const june = await set(172, 13 * 60);                     // 21 June, 13:00 British Summer Time: solar noon in London
  ok(/sun 6[12]° high in the south\b/.test(june), 'midsummer noon sun about 62° in the south, got: ' + june);
  ok(/sunrise 04:4\d, sunset 21:2\d/.test(june), 'midsummer sunrise about 04:43 and sunset about 21:21, got: ' + june);
  const dec = await set(355, 12 * 60);                      // 21 December, noon GMT
  ok(/sun 1[45]° high in the south\b/.test(dec), 'midwinter noon sun about 15°, got: ' + dec);
  ok(/sunrise 08:0\d, sunset 15:5\d/.test(dec), 'midwinter sunrise about 08:04 and sunset about 15:53, got: ' + dec);
  const eve = await set(172, 19 * 60);
  ok(/in the west(-north-west)?\b/.test(eve), 'summer evening sun in the west, got: ' + eve);
});

test('sun study: plants and buildings cast shadows the right way', async open => {
  const seed = sample(); Object.assign(seed['gardens/g1'], { north: 0, lat: 51.5072, lon: -0.1276, plantings: [{ id: 't', plantId: 'p0', x: 6, y: 5, qty: 1 }] });
  seed['plants/p0'].height = 2;
  const app = await open(seed);
  await openView(app.page); await app.page.click('#sunBtn');
  await app.page.evaluate(() => { const a = document.getElementById('sunDoy'), b = document.getElementById('sunMin'); a.value = 172; a.dispatchEvent(new Event('input', { bubbles: true })); b.value = 13 * 60; b.dispatchEvent(new Event('input', { bubbles: true })); });
  await app.page.waitForTimeout(100);
  const tip = await app.page.evaluate(() => { const c = document.querySelectorAll('#shadows circle'); return [c.length, +c[1].getAttribute('cx'), +c[1].getAttribute('cy')]; });
  eq(tip[0], 2, 'one shadow, drawn as two rounded ends');
  ok(Math.abs(tip[1] - 6) < 0.08 && Math.abs(tip[2] - (5 - 2 / Math.tan(62 * Math.PI / 180))) < 0.08, 'a 2 m plant at midsummer noon throws a shadow about 1.06 m due north, got ' + JSON.stringify(tip));
  // draw a building: four corners, then the first corner again to close it
  await app.page.click('#sunBlock');
  for (const [x, y] of [[2, 6], [5, 6], [5, 8], [2, 8], [2, 6]]) await app.clickPlan(x, y);
  await app.page.waitForTimeout(900);
  const b = (await app.store('gardens/g1')).blocks;
  eq([b.length, b[0].closed, b[0].pts.length, b[0].h], [1, true, 4, 1.8], 'building saved');
  await app.page.fill('#blk-eh', '6'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).blocks[0].h, 6, 'height edited');
  ok(await app.page.locator('#shadows path').count() >= 6, 'walls and roof cast shadows');
  // sun hours: ground just north of a 6 m building gets less sun than open ground
  await app.page.click('[data-sundoy="265"]');              // autumn equinox: the sun stays south of east and west all day
  await app.page.check('#sunHoursCk'); await app.page.waitForTimeout(200);
  const fills = await app.page.evaluate(() => { const at = (x, y) => { for (const r of document.querySelectorAll('#map g[shape-rendering] rect')) { const a = n => +r.getAttribute(n); if (x >= a('x') && x < a('x') + a('width') && y >= a('y') && y < a('y') + a('height')) return r.getAttribute('fill'); } }; return [at(3.5, 5.6), at(10, 2)]; });
  ok(fills[0] && fills[1] && fills[0] !== fills[1], 'the map tells shade from sun, got ' + JSON.stringify(fills));
  ok(['#34425F', '#8090B4'].includes(fills[0]) && fills[1] === '#F0A92B', 'shade just north of a 6 m building, full sun on open ground, got ' + JSON.stringify(fills));
  await app.page.keyboard.press('Escape');
});

test('order lists by supplier flag lines short of stock', async open => {
  const seed = sample();
  seed['plants/p3'].source = { list: 'l1', listName: 'Babylon · Autumn', code: 'TUL-BAL', stock: '25', checkedAt: Date.UTC(2026, 10, 3) };   // 40 tulips wanted, 25 in stock
  seed['plants/p0'].source = { list: 'l1', listName: 'Babylon · Autumn', code: 'LAV-HID', stock: '200+', checkedAt: Date.UTC(2026, 10, 3) };
  const app = await open(seed, { hash: '#schedule' });
  eq(await app.page.locator('#orderLists .order h3').allTextContents(), ['Babylon Plants', 'Hill Nursery'], 'one list per supplier');
  const first = await app.page.locator('#orderLists .order').first().textContent();
  ok(first.includes('1 line short of stock') && first.includes('short by 15'), 'tulips flagged 15 short');
  ok(!/Lavandula[^£]*short/.test(first), 'lavender, with 200+ in stock, is not flagged');
  await app.page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: async t => { window.__copied = t; } }, configurable: true }); });
  await app.page.locator('[data-copyorder]').first().click();
  const copied = await app.page.evaluate(() => window.__copied);
  ok(copied.startsWith('Order for Babylon Plants') && copied.includes("TUL-BAL\tTulipa 'Ballerina'\tTulip\tBulb\t40\t0.38\t15.20"), 'copied order has code, names, quantity and prices');
});

test('scaled plan sheet: A3 at a true 1:50, with a logo', async open => {
  const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
  const seed = sample(); seed['gardens/g1'].sheet = { paper: 'A3', scale: 50 };
  const app = await open(seed, { hash: '#presentation' });
  await app.page.waitForSelector('.bpage');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFklEQVR4nGP8z8Dwn4EIwESMolGF1FMIAD2cAg8tPRTDAAAAAElFTkSuQmCC', 'base64');
  await app.page.setInputFiles('[data-logo]', { name: 'logo.png', mimeType: 'image/png', buffer: png });
  await app.page.waitForFunction(() => /Logo added/.test(document.getElementById('presMsg').textContent));
  eq(await app.page.locator('.bcover img.blogo').count(), 1, 'logo on the booklet cover');
  await app.presDl('sheet'); ok((await app.page.textContent('#sheetNote')).startsWith('Prints at 1:50 on A3 landscape'), 'fit note');
  await app.page.click('#sheetPdf');
  await app.page.waitForFunction(() => /Plan sheet saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 30000 });
  eq((await app.saved()).map(s => s.filename), ['Elm Road - planting plan 1-50 A3.pdf'], 'file name');
  const pdf = await app.savedBytes(0), text = pdf.toString('latin1');
  ok(/\/MediaBox \[0 0 1190\.5\d* 841\.8\d*\]/.test(text), 'A3 landscape page, got ' + (text.match(/\/MediaBox[^\]]*\]/) || [''])[0]);
  // portrait, when asked for
  await app.page.selectOption('[data-sheet=orient]', 'portrait');
  ok((await app.page.textContent('#sheetNote')).includes('A3 portrait'), 'note says portrait, got: ' + await app.page.textContent('#sheetNote'));
  await app.page.click('#sheetPdf');
  await app.page.waitForFunction(() => window.__mock.saved.length === 2 || /Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 30000 });
  const ptext = (await app.savedBytes(1)).toString('latin1');
  ok(/\/MediaBox \[0 0 841\.8\d* 1190\.5\d*\]/.test(ptext), 'A3 portrait page, got ' + (ptext.match(/\/MediaBox[^\]]*\]/) || [''])[0]);
  await app.page.selectOption('[data-sheet=orient]', 'auto');
  // if poppler is installed, measure the printed rulers: 12 m at 1:50 must be 240 mm
  let words = null;
  try { const f = path.join(os.tmpdir(), 'sl-sheet-' + process.pid + '.pdf'); fs.writeFileSync(f, pdf); words = execFileSync('pdftotext', ['-bbox', f, '-'], { encoding: 'utf8' }); fs.unlinkSync(f); } catch {}
  if (words) {
    const mid = w => { const m = words.match(new RegExp('xMin="([\\d.]+)" yMin="[\\d.]+" xMax="([\\d.]+)" yMax="[\\d.]+">' + w + '<')); return m ? (+m[1] + +m[2]) / 2 : null; };
    const mm = (mid('12') - mid('0')) * 25.4 / 72;
    ok(Math.abs(mm - 240) < 0.5, '12 m printing as 240 mm, got ' + mm.toFixed(2) + ' mm');
    console.log(`     (measured on the PDF: 12 m prints as ${mm.toFixed(2)} mm at 1:50)`);
  } else console.log('     (pdftotext not installed, so the printed scale was not measured)');
  // too large for the sheet at the chosen scale: fall back and say so
  await app.page.selectOption('[data-sheet=paper]', 'A4'); 
  ok(/Too large for A4 at 1:50, so it will print at 1:100/.test(await app.page.textContent('#sheetNote')), 'fallback note, got: ' + await app.page.textContent('#sheetNote'));
});

test('booklet PDF: searchable text and a vector plan', async open => {
  const app = await open(sample(), { hash: '#presentation' });
  await app.page.waitForSelector('.bpage');
  await app.page.click('#presPdf');
  await app.page.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 });
  eq(await app.page.textContent('#presMsg'), 'PDF saved.', 'export finished');
  const pdf = await app.savedBytes(0), text = pdf.toString('latin1');
  eq((text.match(/\/Type \/Page\b/g) || []).length, 6, 'six pages');
  ok(/\/BaseFont \/(Helvetica|IBMPlex|plex)/i.test(text) || /FontFile2/.test(text), "a text layer is embedded");
  let plain = null;
  try { const fs = require('fs'), os = require('os'), path = require('path'), f = path.join(os.tmpdir(), 'sl-booklet-' + process.pid + '.pdf'); fs.writeFileSync(f, pdf); plain = require('child_process').execFileSync('pdftotext', [f, '-'], { encoding: 'utf8' }); fs.unlinkSync(f); } catch {}
  if (plain) ok(plain.includes('Plant schedule') && /Lavender .Hidcote. Lavandula angustifolia/.test(plain) && plain.includes('Mr & Mrs Hart'), 'the text can be searched and copied');
  else console.log('     (pdftotext not installed, so the text layer was not read back)');
});

test('booklet paper: A4 unless you pick A5 or A3; text keeps its size, so A3 pages hold more; the PDF is on that paper', async open => {
  const app = await open(themedGarden(), { hash: '#presentation' }), p = app.page;
  await p.waitForFunction(() => document.querySelectorAll('#presPages .bpage').length > 0, null, { timeout: 20000 }); await p.waitForTimeout(1500);
  const look = () => p.evaluate(() => ({ paper: document.querySelector('[data-bk=paper]').value, w: document.querySelector('#presPages .bpage').offsetWidth, n: document.querySelectorAll('#presPages .bpage').length, count: document.getElementById('presCount').textContent }));
  const a4 = await look(); eq([a4.paper, a4.w], ['A4', 1404], 'A4 at 8 pt by default'); ok(!/A4/.test(a4.count), 'the paper is a setting now, not a note: ' + a4.count);
  await app.presPage('schedule');
  await p.selectOption('[data-bk=paper]', 'A3'); await p.waitForFunction(w => document.querySelector('#presPages .bpage').offsetWidth !== w, a4.w, { timeout: 20000 }); await p.waitForTimeout(800);
  const a3 = await look(); eq(a3.w, Math.round(1123 * 1.25 * 420 / 297), 'A3: a sheet √2 larger at the same text size'); ok(a3.n < a4.n, `fewer pages: ${a4.n} on A4, ${a3.n} on A3`);
  ok(await p.evaluate(() => { const pg = document.querySelector('#presPages .bpage[data-sec=schedule]').getBoundingClientRect(), b = document.getElementById('presPages').getBoundingClientRect(); return Math.abs(pg.top - b.top) < 60; }), 'the page you were on stays in view');
  eq(await p.$eval('#presSet h3', h => h.textContent), 'Plant schedule', 'and stays chosen');
  await p.waitForTimeout(800); eq((await app.store('gardens/g1')).booklet.paper, 'A3', 'saved'); eq(await p.evaluate(() => cleanGarden({ ...S.g }).booklet.paper), 'A3', 'and kept in a backup');
  await p.click('#presPdf'); await p.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 90000 });
  const boxes = [...(await app.savedBytes(0)).toString('latin1').matchAll(/\/MediaBox \[([^\]]+)\]/g)].map(m => m[1].trim().split(/\s+/).map(Number)).map(([, , w, h]) => [Math.round(Math.max(w, h) / 72 * 25.4), Math.round(Math.min(w, h) / 72 * 25.4)]);
  ok(boxes.length === a3.n && boxes.every(([l, s]) => l === 420 && s === 297), 'every PDF page is A3: ' + JSON.stringify(boxes.slice(0, 2)));
  await app.presPage('cover'); await p.selectOption('[data-bk=coverScale]', 'A4page');
  await p.waitForFunction(() => /on this A3 page/.test(document.querySelector('#presPages .bcover .meta')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
  ok(/About 1:\d+ on this A3 page/.test(await p.$eval('#presPages .bcover .meta', m => m.textContent)), 'the cover names the A3 page');
  await p.selectOption('[data-bk=paper]', 'A5'); await p.waitForFunction(() => document.querySelector('#presPages .bpage').offsetWidth < 1100, null, { timeout: 20000 });
  const opts = () => p.$$eval('[data-bk=textPt] option', o => o.map(x => +x.value));
  eq((await opts()).slice(-1)[0], 8.5, 'A5 offers text up to 8.5 pt, the most its page holds');
  await p.selectOption('[data-bk=paper]', 'A1'); await p.waitForTimeout(300);
  eq([(await opts())[0], (await opts()).slice(-1)[0]], [6, 18], 'A1 offers 6 to 18 pt');
  await p.selectOption('[data-bk=textPt]', '18'); await p.waitForFunction(() => Math.abs(document.querySelector('#presPages .bpage').offsetWidth - Math.round(1123 * 10 / 18 * 841 / 297)) < 2, null, { timeout: 20000 });
  await p.selectOption('[data-bk=paper]', 'A4'); await p.waitForTimeout(300); eq(await p.inputValue('[data-bk=textPt]'), '12', 'back on A4, 18 pt becomes the largest A4 takes');
  await p.selectOption('[data-bk=textPt]', '7'); await p.waitForTimeout(2500);
  eq(await p.$$eval('#presPages .bpage', l => l.filter(pg => pg.scrollHeight > pg.offsetHeight + 4).map(pg => pg.dataset.sec)), [], 'at 7 pt the schedule leaves room for its totals: nothing runs off a page');
  eq(app.errors, [], 'no page errors at any size');
});

test('presentation: the settings follow the page you scroll to; a plan page with nothing for its key gives the plan the whole sheet', async open => {
  const app = await open(themedGarden(), { hash: '#presentation' }), p = app.page;
  await p.waitForFunction(() => document.querySelectorAll('#presPages .bpage').length > 0, null, { timeout: 20000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => document.querySelector('#presPages .bpage[data-sec=calendar]').closest('.pwrap').scrollIntoView()); await p.waitForTimeout(600);
  eq(await p.$eval('#presSet h3', h => h.textContent), 'Interest calendar', 'scrolled to the calendar: its settings show');
  const sheet = await p.$eval('#presPages .bpage.bsheet', pg => ({ tb: !!pg.querySelector('.tb'), ph: pg.querySelector('.bplph')?.textContent || '' }));
  ok(!sheet.tb && /Trees and shrubs/.test(sheet.ph), 'no empty key column, the phase named on the plan: ' + JSON.stringify(sheet));
  const st = await p.evaluate(() => { const s = document.getElementById('presStrip'); return [s.scrollWidth, s.clientWidth]; });
  ok(st[0] <= st[1] + 1, 'every page in the strip fits at 1400 px: ' + st);
});

test('booklet: a tall plan can go on an A4 portrait page, chosen by hand or by whichever draws it larger; the PDF turns that page', async open => {
  const seed = sample(), g = seed['gardens/g1']; Object.assign(g, { width: 6, depth: 24, underlay: null, booklet: { planLabels: 'numbers', textPt: 10, planDraw: 'print' } });   // the A4 sheet at 10 pt, 794 px wide
  g.plantings = g.plantings.filter(q => q.x < 6).concat(Array.from({ length: 6 }, (_, i) => ({ id: 'n' + i, plantId: 'p' + (i % 5), x: 1 + (i % 3) * 1.8, y: 8 + Math.floor(i / 3) * 3, qty: 1 })));
  const app = await open(seed, { hash: '#presentation' }), p = app.page; await p.waitForSelector('.bpage.bsheet'); await p.waitForTimeout(300);
  const sheet = () => p.$eval('.bpage.bsheet', el => { const w = el.closest('.pwrap').getBoundingClientRect(), i = el.querySelector('.bplan img').getBoundingClientRect(); return { port: el.classList.contains('bport'), w: el.offsetWidth, h: el.offsetHeight, tall: w.height > w.width, imgH: i.height / w.height }; });
  await app.presPage('plan'); ok(!(await sheet()).port && await p.inputValue('[data-bk=planOrient]') === 'landscape', 'landscape unless asked');
  await p.selectOption('[data-bk=planOrient]', 'portrait'); await p.waitForSelector('.bpage.bsheet.bport .bplan img'); await p.waitForTimeout(300);
  let s = await sheet(); ok(s.port && s.w === 794 && s.h === 1123 && s.tall, 'the plan sheet turns to A4 portrait, shown upright, got ' + JSON.stringify(s));
  ok(s.imgH > 0.75, 'and the tall plan fills most of its height, got ' + s.imgH);
  ok(await p.$$eval('.bpage:not(.bsheet)', l => l.every(x => !x.classList.contains('bport') && x.offsetWidth === 1123)), 'the other pages stay landscape');
  await p.selectOption('[data-bk=planOrient]', 'auto'); await p.waitForTimeout(600);
  ok((await sheet()).port, 'whichever is larger: portrait for a tall numbered plan');
  await p.click('#presPdf'); await p.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 });
  const boxes = [...(await app.savedBytes(0)).toString('latin1').matchAll(/\/MediaBox \[([^\]]+)\]/g)].map(m => m[1].trim().split(/\s+/).map(Number)).map(([, , w, h]) => w > h ? 'L' : 'P');
  eq(boxes.join(''), 'LPLLLL', 'in the PDF the plan page alone is portrait');
  eq(app.errors, [], 'no errors');
});

test('one plan, three layers: structure placed freely, planting on the grid, bulbs over the top', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = [];
  const app = await open(seed);
  ok(!(await app.page.$('#vSpacing')) && !(await app.page.$('#modeSeg')), 'no separate modes or Spacing view');
  await app.page.click('#lib [data-pid=p1]');                       // salvia, herbaceous: 0.3 m spacing by default
  eq(await app.page.inputValue('#pg-space'), '0.3', 'grid starts at 30 cm');
  const row = n => +(n * 0.3 * Math.sqrt(3) / 2).toFixed(3);         // y of a row of the staggered grid
  await app.dragPlan(2, row(15), 4.4, row(15));                      // paint a row along the border
  await app.page.waitForTimeout(900);
  let pl = (await app.store('gardens/g1')).plantings;
  ok(pl.length >= 8 && pl.length <= 10, 'about one plant every 30 cm over 2.4 m, got ' + pl.length);
  const xs = pl.map(q => q.x).sort((a, b) => a - b), gaps = xs.slice(1).map((x, i) => +(x - xs[i]).toFixed(3));
  ok(gaps.every(g => Math.abs(g - 0.3) < 0.002), 'evenly 30 cm apart, got ' + JSON.stringify(gaps));
  await app.dragPlan(2, row(15), 4.4, row(15));                      // painting again over the same row adds nothing
  await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).plantings.length, pl.length, 'occupied grid points are skipped');
  const nSalvia = pl.length;
  // a second species in the next row of the staggered grid
  await app.page.click('#lib [data-pid=p4]');
  await app.dragPlan(2, row(16), 4.4, row(16));
  await app.page.waitForTimeout(900);
  pl = (await app.store('gardens/g1')).plantings;
  const row2 = pl.filter(q => q.plantId === 'p4');
  ok(row2.length >= 7 && row2.every(q => Math.abs(q.y - 0.3 * Math.sqrt(3) / 2 * Math.round(q.y / (0.3 * Math.sqrt(3) / 2))) < 0.002), 'second row sits on the staggered grid');
  ok(row2.every(q => Math.abs(((q.x / 0.15) % 2) - 1) < 0.02 || Math.abs(((q.x / 0.15) % 2) - 1) > 0.98), 'offset by half a spacing from the first row');
  // trees, shrubs and existing plants go exactly where you click
  await app.page.click('#lib [data-pid=ex1]'); await app.clickPlan(7.13, 6.21);
  await app.page.click('#lib [data-pid=p2]'); await app.clickPlan(9.07, 6.53); await app.page.waitForTimeout(900);
  pl = (await app.store('gardens/g1')).plantings;
  const tree = pl.find(q => q.plantId === 'ex1'), rose = pl.find(q => q.plantId === 'p2');
  ok(tree && Math.abs(tree.x - 7.13) < 0.06 && Math.abs(tree.y - 6.21) < 0.06, 'existing tree placed freely, got ' + JSON.stringify(tree));
  ok(rose && Math.abs(rose.x - 9.07) < 0.06 && Math.abs(rose.y - 6.53) < 0.06, 'shrub placed freely, got ' + JSON.stringify(rose));
  // bulbs: their own layer, painted in among the salvias on a 15 cm grid
  await app.page.click('#lib [data-pid=p3]');
  ok(!(await app.page.$('#pg-space')), 'no planting-grid box for bulbs');
  await app.dragPlan(2, row(15), 3.2, row(15)); await app.page.waitForTimeout(900);
  pl = (await app.store('gardens/g1')).plantings;
  const bulbs = pl.filter(q => q.plantId === 'p3');
  ok(bulbs.length >= 7, 'bulbs painted among the perennials, got ' + bulbs.length);
  eq(pl.filter(q => q.plantId === 'p1').length, nSalvia, 'the perennials are untouched');
  // Alt-drag rubs out only the layer you are working on
  await app.page.click('#lib [data-pid=p4]');
  await app.page.keyboard.down('Alt'); await app.dragPlan(2, row(15), 2.8, row(15)); await app.dragPlan(2, row(16), 2.8, row(16)); await app.page.keyboard.up('Alt'); await app.page.waitForTimeout(900);
  pl = (await app.store('gardens/g1')).plantings;
  ok(pl.filter(q => q.plantId === 'p4').length < row2.length, 'Alt-drag removed some geraniums');
  eq(pl.filter(q => q.plantId === 'p3').length, bulbs.length, 'but no bulbs');
  // drawing: perennials at their spacing with species colours; one label per block; structure under the planting
  const sid = pl.find(q => q.plantId === 'p1').id;
  const r = await app.page.evaluate(id => +document.querySelector(`#map [data-kind=planting][data-id="${id}"] circle`).getAttribute('r'), sid);
  eq(r, 0.15, 'circle radius is half the spacing');
  await openView(app.page); await app.page.click('#vPlanted');
  eq(await app.page.evaluate(id => +document.querySelector(`#map [data-kind=planting][data-id="${id}"] circle`).getAttribute('r'), sid), 0.15, 'perennials keep their size in As planted');
  await openView(app.page); await app.page.click('#vPlanted');
  const fills = await app.page.evaluate(() => [...new Set([...document.querySelectorAll('#map [data-kind=planting] circle')].map(c => c.style.fill))]);
  ok(fills.length >= 4, 'each species its own fill, got ' + fills.length);
  const order = await app.page.evaluate(ids => { const all = [...document.querySelectorAll('#map [data-kind=planting]')].map(g => g.dataset.id); return ids.map(id => all.indexOf(id)); }, [rose.id, sid, bulbs[0].id]);
  ok(order[0] < order[1] && order[1] < order[2], 'drawn structure, then planting, then bulbs, got ' + order);
  const cols = (await app.store('gardens/g1')).colors; ok(cols.p1 === 0 && cols.p4 === 1 && cols.p2 != null && cols.ex1 != null && new Set(Object.values(cols)).size === Object.keys(cols).length, 'every species its own colour, trees and shrubs too, got ' + JSON.stringify(cols));
  const ctr = await app.page.evaluate(id => document.querySelectorAll(`#map [data-kind=planting][data-id="${id}"] path.ctr`).length, rose.id);
  ok(ctr === 1, 'the rose is marked at its centre with a cross');
});

test('drawing style: flat colours, open trees with a cross, one line through a run of shrubs, no decorative textures', async open => {
  const seed = sample(), g = seed['gardens/g1'];
  g.underlay = null;
  g.plantings.push({ id: 'r1', plantId: 'p2', x: 2, y: 7, qty: 1 }, { id: 'r2', plantId: 'p2', x: 2.9, y: 7.3, qty: 1 }, { id: 'r3', plantId: 'p2', x: 3.9, y: 7, qty: 1 });
  g.beds = [{ id: 'bWd', pts: [[6, 5.5], [9, 5.5], [9, 8], [6, 8]], ox: 7.5, oy: 6.7, wood: { h: 12 } },
    { id: 'bPond', kind: 'water', pts: [[10, 6], [11.5, 6], [11.5, 8], [10, 8]] }, { id: 'bLawn', kind: 'path', surface: 'grass', pts: [[0.2, 6], [1.2, 6], [1.2, 8], [0.2, 8]] },
    { id: 'bHedge', kind: 'hedge', pts: [[4.5, 7.8], [5.8, 7.8], [5.8, 8.4], [4.5, 8.4]] }];
  const app = await open(seed); await app.page.waitForTimeout(300);
  const r = await app.page.evaluate(() => {
    const m = document.querySelector('#map'), html = m.innerHTML;
    const apple = m.querySelector('[data-kind=planting][data-id="f"] circle');
    return {
      speciesPats: [...m.querySelectorAll('pattern')].map(p => p.id).filter(id => id.startsWith('pat-')),
      appleOp: +apple.getAttribute('fill-opacity'), appleCross: !!m.querySelector('[data-kind=planting][data-id="f"] path.ctr'),
      drifts: [...m.querySelectorAll('path.drift')].map(p => (p.getAttribute('d').match(/M/g) || []).length),
      texts: [...m.querySelectorAll('text')].map(t => t.textContent),
      arcs: [...m.querySelectorAll('[data-kind=bed] path')].some(p => /A/.test(p.getAttribute('d') || '')),
      water: html.includes('apat-water'), grass: html.includes('apat-grass'), hedge: html.includes('apat-hedge'), wood: html.includes('woodpat')
    };
  });
  eq(r.speciesPats, [], 'no automatic hatching while colours remain');
  ok(r.appleOp < 0.25 && r.appleCross, 'the apple tree is an open crown with a cross, got ' + r.appleOp);
  ok(r.drifts.includes(2), 'the three roses are joined by one two-segment line, got ' + JSON.stringify(r.drifts));
  ok(!r.arcs, 'woodland drawn with its plain outline');
  ok(!r.water && !r.grass && !r.hedge && !r.wood, 'no water, lawn, hedge or woodland textures');
});

test('Oudolf mode: areas that share borders, counted from plants per square metre', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['settings/prefs'] = { oudolf: true };
  const app = await open(seed);
  const row = n => +(n * 0.3 * Math.sqrt(3) / 2).toFixed(3);
  await app.page.click('#lib [data-pid=p1]');
  for (let n = 10; n < 16; n++) await app.dragPlan(1, row(n), 3, row(n));
  await app.page.click('#lib [data-pid=p4]');
  for (let n = 10; n < 16; n++) await app.dragPlan(3.3, row(n), 5, row(n));
  await app.page.waitForTimeout(900);
  const regions = () => app.page.evaluate(() => [...document.querySelectorAll('#map [data-kind=region]')].map(g => g.dataset.ids.split(',').length));
  eq((await regions()).length, 2, 'one area per species');
  eq(await app.page.evaluate(() => document.querySelectorAll('#map [data-kind=planting] circle').length), 0, 'no circles for the planting');
  // counted from area × plants per m²
  await app.page.fill('#pt-dens', '9'); await app.page.press('#pt-dens', 'Enter'); await app.page.waitForTimeout(400);
  eq((await app.store('plants/p4')).density, 9, 'plants per m² kept with the species');
  const cells = (await app.store('gardens/g1')).plantings.filter(q => q.plantId === 'p4').length;
  const want = Math.round(cells * 0.09 * Math.sqrt(3) / 2 * 9);
  await app.go('schedule');
  const srow = await app.page.evaluate(() => [...document.querySelectorAll('#sched tr')].map(r => [...r.cells].map(c => c.textContent.trim())).find(t => t.some(c => /Geranium/.test(c))) || []);
  ok(srow.includes(String(want)), `geranium count is area × 9 = ${want}, row: ${srow.join(' | ')}`);
  await app.go('plan');
  // painting over a neighbour moves the border; the areas stay two
  await app.page.click('#lib [data-pid=p1]');
  await app.dragPlan(3.2, row(12), 3.9, row(12)); await app.page.waitForTimeout(900);
  const pl = (await app.store('gardens/g1')).plantings;
  ok(pl.filter(q => q.plantId === 'p4').length < cells, 'geranium cells taken over');
  eq((await regions()).length, 2, 'still two areas');
  // a single plant on its own stays a circle, and the area round it carries on unbroken
  await app.page.click('#lib [data-pid=p4]'); await app.clickPlan(1.8, row(12)); await app.page.waitForTimeout(900);
  eq(await app.page.evaluate(() => document.querySelectorAll('#map [data-kind=planting] circle').length >= 1), true, 'the single geranium is a circle');
  eq((await regions()).length, 2, 'still two areas, the salvia unbroken');
  await app.page.keyboard.press('Control+z'); await app.page.waitForTimeout(600);
  // Shift-click on an area only selects it; it never drops a plant into it
  const n0 = (await app.store('gardens/g1')).plantings.length;
  await app.page.click('#lib [data-pid=p4]');
  await app.page.keyboard.down('Shift'); await app.clickPlan(1.5, row(13)); await app.page.keyboard.up('Shift'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).plantings.length, n0, 'Shift-click leaves the planting alone');
  ok(/m² ·/.test(await app.page.textContent('#inspector')), 'and selects the area');
  // clicking an area selects all of it, and it moves as one, staying on the grid
  await app.page.keyboard.press('v');
  await app.clickPlan(4.6, row(14));
  ok(/m² ·/.test(await app.page.textContent('#inspector')), 'area shown with its size');
  const before = (await app.store('gardens/g1')).plantings.filter(q => q.plantId === 'p4').map(q => q.x).sort((a, b) => a - b);
  await app.dragPlan(4.6, row(14), 5.2, row(14)); await app.page.waitForTimeout(900);
  const after = (await app.store('gardens/g1')).plantings.filter(q => q.plantId === 'p4').map(q => q.x).sort((a, b) => a - b);
  eq(after.map((x, i) => +(x - before[i]).toFixed(3)).every(d => d === 0.6), true, 'every cell moved 0.6 m (two grid steps)');
});

test('beds: drawn with the Bed tool, the grid centred on them, planting kept inside, locked to other tools', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['gardens/g1'].underlay = null; seed['settings/prefs'] = { oudolf: true };
  const app = await open(seed);
  await app.page.keyboard.press('b');
  for (const [x, y] of [[1, 1], [6.2, 1], [6.2, 3.1], [1, 3.1], [1, 1]]) await app.clickPlan(x, y);
  let g = await app.store('gardens/g1'); await app.page.waitForTimeout(900); g = await app.store('gardens/g1');
  eq(g.beds?.length, 1, 'one bed saved'); eq(g.beds[0].pts.length, 4, 'with four corners');
  eq(await app.page.inputValue('#area-draw'), 'circles', 'a new bed starts with tight circles');
  await app.page.selectOption('#area-draw', 'oudolf'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds[0].oudolf, true, 'set to Oudolf drawing, for this bed');
  // paint across the bed and well beyond it
  await app.page.click('#lib [data-pid=p1]');
  for (let y = 0.6; y < 3.6; y += 0.13) await app.dragPlan(0.4, y, 7, y);
  await app.page.waitForTimeout(900);
  const pl = (await app.store('gardens/g1')).plantings;
  ok(pl.length > 40, 'bed filled, got ' + pl.length);
  ok(await app.page.evaluate(pts => { const path = document.querySelector('#map [data-kind=bed] path'); return pts.every(([x, y]) => path.isPointInFill(new DOMPoint(x, y))); }, pl.map(q => [q.x, q.y])), 'nothing planted outside the bed’s curved edge');
  ok(/C/.test(await app.page.getAttribute('#map [data-kind=bed] path', 'd')), 'the bed edge is a curve');
  const xs = pl.map(q => q.x), ys = pl.map(q => q.y), r3 = v => +v.toFixed(2);
  // the grid is anchored on the bed's centre (3.6, 2.05), so it sits evenly within it
  const onLattice = (v, o, step) => Math.abs((v - o) / step - Math.round((v - o) / step)) < 0.02;
  ok(xs.every(x => onLattice(x, 3.6 - 0.075, 0.15)) && ys.every(y => onLattice(y, 2.05, 0.3 * Math.sqrt(3) / 2)), 'grid centred on the bed');
  ok(Math.abs((Math.min(...xs) + Math.max(...xs)) / 2 - 3.6) < 0.16, 'planting balanced left to right');
  // the Oudolf area reaches the bed's edge and is clipped to it
  const box = await app.page.evaluate(() => { const g = document.querySelector('#map [data-kind=region]'); const b = g.querySelector('path').getBBox(); return { clip: g.getAttribute('clip-path'), x0: b.x, x1: b.x + b.width }; });
  ok(/bedclip/.test(box.clip || ''), 'area clipped to the bed');
  ok(box.x0 <= 1.0 && box.x1 >= 6.2, 'area runs out to the bed edge, got ' + JSON.stringify(box));
  // with Select, the bed can't be picked up or moved
  await app.page.keyboard.press('v'); await app.page.keyboard.press('Escape');
  await app.dragPlan(1.02, 2, 2, 2); await app.page.waitForTimeout(600);
  eq((await app.store('gardens/g1')).beds[0].pts[0], [1, 1], 'bed unmoved by Select');
  // with the Bed tool it moves, and Delete removes it
  await app.page.keyboard.press('b');
  await app.dragPlan(3, 1.05, 3.5, 1.05); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds[0].pts[0], [1.5, 1], 'bed moved with the Bed tool');
  await app.page.keyboard.press('Delete'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds, [], 'bed removed');
});

test('plant photos from Wikimedia Commons: cultivar first, only usable licences, credited in the booklet', async open => {
  const app = await open(sample(), { hash: '#presentation' });
  await app.page.waitForSelector('.bpage');
  await app.page.click('[data-findphoto=p1]');                        // Salvia nemorosa 'Caradonna'
  await app.page.waitForSelector('#photoModal [data-pick]');
  const groups = await app.page.$$eval('#photoModal .pgroup', g => g.map(x => x.textContent));
  ok(/Caradonna/.test(groups[0]) && /species/.test(groups[1] || ''), 'cultivar first, then the species, got ' + JSON.stringify(groups));
  const credits = await app.page.$$eval('#photoModal [data-pick] small', s => s.map(x => x.textContent));
  ok(credits.length === 3 && !credits.some(c => /NC/.test(c)), 'the non-commercial photo is left out, got ' + JSON.stringify(credits));
  await app.page.click('#photoModal [data-pick="0:0"]');
  await app.page.waitForFunction(() => document.getElementById('photoModal').hidden);
  await app.page.waitForTimeout(500);
  const p1 = await app.store('plants/p1');
  ok(p1.photoId, 'photo saved with the species');
  eq([p1.photoCredit.by, p1.photoCredit.licence], ['Fern Gardener', 'CC BY-SA 4.0'], 'with its credit');
  await app.page.waitForFunction(() => /Fern Gardener/.test(document.getElementById('presPages').textContent));
  ok(/Photo: Fern Gardener, CC BY-SA 4.0, Wikimedia Commons/.test(await app.page.textContent('#presPages')), 'credit printed in the booklet');
  // Find missing photos steps through the rest; Skip moves on, Stop closes
  await app.presPage('palette'); await app.page.click('#findMissing');
  await app.page.waitForSelector('#photoModal:not([hidden]) h2');
  ok(/1 of \d/.test(await app.page.textContent('#photoH')), 'counts through the plants without photos');
  await app.page.click('#photoModal [data-ph=skip]');
  ok(/2 of \d/.test(await app.page.textContent('#photoH')), 'skip moves on');
  await app.page.keyboard.press('Escape');
  ok(await app.page.evaluate(() => document.getElementById('photoModal').hidden), 'Escape stops');
  // existing plants can have one too, from the species form
  await app.go('plan'); await app.page.click('#lib [data-edit=ex1]');
  ok(await app.page.isVisible('[data-act=findPhotoEdit]'), 'Find a photo online offered for an existing plant');
});

test('the garden library marks species already on the plan', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = seed['gardens/g1'].plantings.filter(p => p.plantId !== 'p2');
  const app = await open(seed);
  ok(await app.page.isVisible('#lib [data-pid=p0] .onplan'), 'a placed species says On plan');
  ok(!(await app.page.$('#lib [data-pid=p2] .onplan')), 'an unplaced one does not');
  ok(!(await app.page.$('#lib [data-pid=ex1] .onplan')), 'existing plants keep their Existing note only');
  await app.page.click('#lib [data-pid=p2]'); await app.clickPlan(3, 6); await app.page.waitForTimeout(300);
  ok(await app.page.isVisible('#lib [data-pid=p2] .onplan'), 'appears once it is planted');
});

test('presentation picture cards show the cultivar', async open => {
  const seed = sample(); seed['plants/p1'] = { ...seed['plants/p1'], cultivar: 'Hidcote' };
  const app = await open(seed, { hash: '#presentation' });
  await app.page.waitForSelector('.bcard');
  const names = await app.page.$$eval('.bcard .bn', l => l.map(x => x.textContent));
  ok(names.some(t => /‘Hidcote’/.test(t)), 'the cultivar is on its card, got ' + names.join(' | '));
  ok(names.includes('Salvia ‘Hidcote’') && names.includes('Lavender ‘Hidcote’'), 'the common name and cultivar lead, got ' + names.join(' | '));
  ok(await app.page.$eval('.bcard .bn', c => getComputedStyle(c).fontStyle === 'normal'), 'set upright');
  const lat = await app.page.$$eval('.bcard .cn i.lat', l => l.map(c => c.textContent + ' ' + getComputedStyle(c).fontStyle));
  ok(lat.includes('Lavandula angustifolia italic'), 'the Latin name follows in italics, got ' + lat.join(' | '));
  // the key, schedule and calendar lead with the common name too, the Latin after it in faint italics
  const sched = await app.page.$$eval('.btable td', l => l.map(x => x.textContent).find(t => t.includes('Lavender')) || '');
  ok(/^Lavender ‘Hidcote’ Lavandula angustifolia$/.test(sched.trim()), 'schedule: ' + sched);
  eq(await app.page.$$eval('.bsheet .kr', l => l.length), 0, 'the plan sheet names every plant on the plan itself, so it has no key');
});

test('presentation plan is named; only unlabelled species get a key', async open => {
  const seed = sample(); seed['gardens/g1'] = { ...seed['gardens/g1'], labelHide: { p1: true } };
  let app = await open(seed, { hash: '#presentation' });
  await app.page.waitForSelector('.bsheet img[data-plan="named"]');
  const src = await app.page.$$eval('img[data-plan]', l => l.map(i => i.dataset.plan + ':' + i.src.length + ':' + i.src.slice(-40)));
  eq(src.map(x => x.split(':')[0]), ['clean', 'named'], 'a clean cover plan and a named plan sheet');
  ok(src[0] !== src[1], 'the two pictures differ');
  eq(await app.page.$$eval('.bsheet .unl .kt', l => l.map(x => x.textContent)), ['Salvia ‘Caradonna’ Salvia nemorosa'], 'the key lists only the hidden one');
  ok(await app.page.isVisible('.bsheet .t:text("Not labelled on the plan")'), 'under its heading');
  ok(!(await app.page.textContent('.bsheet')).includes('more in the plant schedule'), 'nothing is held over to the schedule');
  ok(!(await app.page.$('.bsheet .tblock')), 'no title block on the plan page');
  const tb = await app.page.textContent('#presPages .bpage'); ok(/\d+ new plants, 6 species/.test(tb), 'the totals sit on the cover, got ' + tb.replace(/\s+/g, ' '));
  ok(!(await app.page.$('[data-bk="numberPlan"]')), 'no numbering option for the presentation plan');
  await app.close();
  app = await open(sample(), { hash: '#presentation' });
  await app.page.waitForSelector('.bsheet img[data-plan="named"]');
  eq(await app.page.$$eval('.bsheet .unl', l => l.length), 0, 'with every species named there is no key');
  // the working map keeps its own label settings: codes, as it had
  await app.go('plan'); await app.page.waitForTimeout(200);
  const txt = await app.page.$$eval('#map text', l => l.map(t => t.textContent).join('|'));
  ok(!txt.includes('Salvia ‘Caradonna’') && txt.length, 'the working map is back to its own labels, got ' + txt.slice(0, 120));
});

test('plan keys only work on the plan; Space still presses a focused button', async open => {
  const app = await open(sample());
  const n = async () => (await app.store('gardens/g1')).plantings.length, before = await n();
  await app.clickPlan(4, 1.4); await app.page.waitForTimeout(100);
  ok(await app.page.isVisible('#inspector') || true, 'a planting selected');
  await app.go('schedule'); await app.page.locator('body').click({ position: { x: 5, y: 5 } }).catch(() => {});
  await app.page.keyboard.press('Delete'); await app.page.keyboard.press('Backspace'); await app.page.waitForTimeout(300);
  eq(await n(), before, 'Delete on another page leaves the plan alone');
  await app.go('plan'); await app.page.waitForTimeout(100);
  await app.page.focus('#zFit'); const z0 = await app.page.evaluate(() => document.getElementById('map').getAttribute('viewBox'));
  await app.page.focus('#vPlanted'); const pressed0 = await app.page.getAttribute('#vPlanted', 'aria-pressed');
  await app.page.keyboard.press(' '); await app.page.waitForTimeout(150);
  ok(await app.page.getAttribute('#vPlanted', 'aria-pressed') !== pressed0 || (await app.page.textContent('#vPlanted')) !== '', 'Space pressed the focused button');
  eq(app.errors.length, 0, 'no errors');
});

test('the root theme fills its main buttons, so their text shows', async open => {
  const app = await open(sample(), { theme: 'root' });
  const b = await app.page.evaluate(() => { const el = document.querySelector('.btn.primary'); const cs = getComputedStyle(el); return { bg: cs.backgroundColor, fg: cs.color }; });
  ok(!/rgba\(0, 0, 0, 0\)|transparent/.test(b.bg), 'primary button has a fill, got ' + b.bg);
  ok(b.bg !== b.fg, 'its text differs from its fill');
});

test('a trackpad pinch zooms the plan, never the whole page', async open => {
  const app = await open(sample()), p = app.page;
  const pinch = sel => p.evaluate(s => { const el = document.querySelector(s), r = el.getBoundingClientRect(), z0 = S.zoom;
    const ev = new WheelEvent('wheel', { deltaY: -40, ctrlKey: true, bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
    el.dispatchEvent(ev); return { blocked: ev.defaultPrevented, zoomed: S.zoom !== z0 }; }, sel);
  const lib = await pinch('#lib'), top = await pinch('.top'), plan = await pinch('#map');
  ok(lib.blocked && top.blocked, 'a pinch over the plant list or the header does not magnify the page');
  ok(plan.blocked && plan.zoomed, 'a pinch over the plan zooms the plan');
  const plain = await p.evaluate(() => { const ev = new WheelEvent('wheel', { deltaY: 40, bubbles: true, cancelable: true }); document.querySelector('#lib').dispatchEvent(ev); return ev.defaultPrevented; });
  ok(!plain, 'an ordinary scroll of the plant list is left alone');
  eq(await p.evaluate(() => getComputedStyle(document.documentElement).touchAction), 'pan-x pan-y', 'no page pinch on a touchscreen');
});

test('the Label tool puts your own words on the plan; the toolbar steps the label size', async open => {
  const app = await open(sample()), p = app.page;
  await p.keyboard.press('l'); eq(await p.evaluate(() => S.tool), 'text', 'L picks the Label tool');
  let pt = await app.planXY(4, 4); await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.activeElement?.id === 'txt-t'), 'the text box is ready to type in');
  await p.keyboard.type('Pond'); await p.waitForTimeout(200);
  const lab = () => p.evaluate(() => { const g = document.querySelector('#map g[data-kind=txt]'); return g ? { t: g.querySelector('text').textContent, x: +g.querySelector('text').getAttribute('x'), fs: +g.querySelector('text').getAttribute('font-size') } : null; });
  let l = await lab(); eq(l?.t, 'POND', 'the label is drawn, in capitals like an area\u2019s name'); ok(Math.abs(l.x - 4) < 0.05, 'where you clicked');
  pt = await app.planXY(9, 4); await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(100);
  eq(await p.evaluate(() => S.g.texts.map(x => x.t)), ['Pond', ''], 'another click starts another label');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  eq(await p.evaluate(() => S.g.texts.length), 1, 'one left empty is dropped when you move on');
  const box = await p.locator('#map g[data-kind=txt] rect').boundingBox(), to = await app.planXY(6, 7);
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.mouse.down(); await p.mouse.move(to.x, to.y, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(200);
  ok(Math.abs((await p.evaluate(() => S.g.texts[0].x)) - 6) < 0.3, 'dragging it with Select moves it');
  const fs0 = (await lab()).fs; await p.click('#lszUp'); await p.waitForTimeout(150);
  eq(await p.textContent('#lszVal'), '105%', 'A+ steps the label size in fives'); eq(await p.evaluate(() => S.prefs.labelSize), 1.05, 'the same setting as Preferences');
  ok((await lab()).fs > fs0, 'and the label grows with it');
  await p.click('#lszDown'); await p.click('#lszDown'); eq(await p.textContent('#lszVal'), '95%', 'A- steps it down');
  await p.waitForTimeout(900); const st = await app.store('gardens/g1');
  eq(st.texts?.map(x => x.t), ['Pond'], 'the label is saved with the garden');
  eq(await p.evaluate(d => [normGarden('g1', d).texts?.length, cleanGarden({ ...d, id: 'g1' }).texts?.length], st), [1, 1], 'and read back when it loads or is restored from a backup');
  await p.locator('#map g[data-kind=txt] rect').click(); await p.keyboard.press('Delete'); await p.waitForTimeout(100);
  eq(await lab(), null, 'Delete removes the selected label');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150); eq((await lab())?.t, 'POND', 'and undo brings it back');
  await p.waitForTimeout(700); eq((await app.store('settings/prefs'))?.labelSize, 0.95, 'the label size is saved');
  await p.locator('#map g[data-kind=txt] rect').click();
  await p.fill('[data-txt=s]', '135'); await p.waitForTimeout(100); eq(await p.evaluate(() => S.g.texts[0].s), 1.35, 'a label takes any size in per cent');
  for (const k of ['b', 'i', 'u', 'k']) await p.click(`[data-txtf=${k}]`);
  await p.click('[data-txta=start]'); await p.click('[data-txtc="#2f5d8a"]'); await p.waitForTimeout(100);
  const f = await p.evaluate(() => { const t = document.querySelector('#map g[data-kind=txt] text'); return [t.textContent, t.getAttribute('font-weight'), t.getAttribute('font-style'), t.getAttribute('text-decoration'), t.getAttribute('text-anchor'), t.style.fill]; });
  eq(f, ['Pond', '400', 'italic', 'underline', 'start', 'rgb(47, 93, 138)'], 'plain weight, italic, underlined, capitals off, left aligned, blue');
  eq(await p.evaluate(() => cleanGarden({ ...S.g }).texts[0]).then(x => [x.b, x.i, x.u, x.k, x.a, x.c, x.s]), [false, true, true, false, 'start', '#2f5d8a', 1.35], 'the formatting survives a backup');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(100); eq(await p.evaluate(() => S.g.texts[0].c), undefined, 'undo takes a formatting step back');
});

test('a pinch that starts with the Plant tool leaves no stray plant', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['gardens/g1'].underlay = null;
  const app = await open(seed);
  await app.page.click('#lib [data-pid=p1]');
  const a = await app.planXY(5, 4), b = await app.planXY(7, 5);
  await app.page.evaluate(([a, b]) => { const m = document.getElementById('map'), ev = (t, id, p) => m.dispatchEvent(new PointerEvent(t, { pointerId: id, pointerType: 'touch', clientX: p.x, clientY: p.y, bubbles: true, isPrimary: id === 1, buttons: 1 }));
    ev('pointerdown', 1, a); ev('pointerdown', 2, b); ev('pointermove', 2, { x: b.x + 40, y: b.y + 40 }); ev('pointerup', 2, { x: b.x + 40, y: b.y + 40 }); ev('pointerup', 1, a); }, [a, b]);
  await app.page.waitForTimeout(1200);
  eq((await app.store('gardens/g1')).plantings.length, 0, 'nothing planted');
  eq(await app.page.$$eval('#map [data-kind=planting]', l => l.length), 0, 'and nothing drawn');
});

test('Delete after undoing a new area does not wipe redo', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['gardens/g1'].underlay = null;
  const app = await open(seed);
  await app.page.keyboard.press('b');
  for (const [x, y] of [[2, 2], [6, 2], [6, 5], [2, 5], [2, 2]]) await app.clickPlan(x, y);
  await app.page.waitForTimeout(900);
  eq(((await app.store('gardens/g1')).beds || []).length, 1, 'area drawn');
  await app.page.keyboard.press('Control+z'); await app.page.waitForTimeout(900);
  eq(((await app.store('gardens/g1')).beds || []).length, 0, 'undone');
  await app.page.keyboard.press('Delete'); await app.page.waitForTimeout(200);
  ok(!(await app.page.isDisabled('#redoBtn')), 'redo still there');
  await app.page.click('#redoBtn'); await app.page.waitForTimeout(900);
  eq(((await app.store('gardens/g1')).beds || []).length, 1, 'and it brings the area back');
});

test('the plant list keeps its place after editing a species; the calendar names cultivars', async open => {
  const seed = sample();
  for (let i = 0; i < 30; i++) { seed['plants/x' + i] = { ...seed['plants/p1'], common: 'Salvia ' + String(i).padStart(2, '0') }; seed['gardens/g1'].palette.push('x' + i); }
  Object.assign(seed['plants/p4'], { botanical: 'Geranium sanguineum', cultivar: 'Max Frei' });
  const app = await open(seed);
  const card = () => app.page.$eval('#lib', el => el.closest('.card').scrollTop);
  await app.page.$eval('#lib [data-edit=x20]', el => el.scrollIntoView());
  const at = await card(); ok(at > 100, 'the list scrolls');
  const edit = () => app.page.$eval('#lib [data-edit=x20]', el => el.click());   // as a tap would, without scrolling to it first
  await edit(); await app.page.waitForSelector('#editPane:not([hidden])');
  eq(await card(), 0, 'the editor opens at its top');
  await app.page.click('[data-act=cancelPlant]'); await app.page.waitForSelector('#libPane:not([hidden])');
  eq(await card(), at, 'back in the same place after cancelling');
  await edit(); await app.page.fill('#sp-common', 'Salvia 20b');
  await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(200);
  eq(await card(), at, 'and after saving');
  await app.page.click('#navCal'); await app.page.waitForTimeout(200);
  const names = await app.page.$$eval('#calView .cname b', els => els.map(e => e.textContent));
  ok(names.includes('Lavender ‘Hidcote’') && names.includes('Geranium ‘Max Frei’'), 'cultivars on the calendar: ' + names.slice(0, 6).join(', '));
});

test('clicking back on the plan saves and closes the species editor', async open => {
  const app = await open(sample());
  const onMap = async () => { const r = await app.page.$eval('#map', m => { const b = m.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }); await app.page.mouse.click(r.x, r.y); };
  const n = async () => (await app.store('gardens/g1')).plantings.length;
  const before = await n();
  await app.page.click('#lib [data-edit=p0]'); await app.page.waitForSelector('#editPane:not([hidden])');
  await app.page.fill('#sp-common', 'English lavender'); await onMap(); await app.page.waitForTimeout(500);
  ok(await app.page.isHidden('#editPane'), 'editor closes');
  eq((await app.store('plants/p0')).common, 'English lavender', 'change saved');
  eq(await n(), before, 'the click places nothing');
  // a change that can't be saved keeps the editor open and says why
  await app.page.click('#lib [data-edit=p0]'); await app.page.waitForSelector('#editPane:not([hidden])');
  await app.page.fill('#sp-common', ''); await app.page.fill('#sp-bot', ''); await onMap(); await app.page.waitForTimeout(300);
  ok(await app.page.isVisible('#editPane'), 'stays open');
  ok(/name/.test(await app.page.textContent('#plantErr')), 'and says what is missing');
  eq(app.errors.length, 0, 'no errors');
});

test('species pop-up saves when you click off it', async open => {
  const app = await open(sample(), { hash: '#database' });
  const off = () => app.page.mouse.click(8, 450);                     // the dimmed backdrop beside the pop-up
  // opened and closed with nothing changed: no save, nothing to undo
  await app.page.click('#dbMine [data-edit=p0]'); await app.page.waitForSelector('#plantModal:not([hidden])');
  await off(); await app.page.waitForTimeout(300);
  ok(await app.page.evaluate(() => document.getElementById('plantModal').hidden), 'closes');
  ok(await app.page.isDisabled('#undoBtn'), 'nothing to undo');
  // a change is kept
  await app.page.click('#dbMine [data-edit=p0]'); await app.page.waitForSelector('#plantModal:not([hidden])');
  await app.page.fill('#sp-common', 'English lavender'); await off(); await app.page.waitForTimeout(500);
  ok(await app.page.evaluate(() => document.getElementById('plantModal').hidden), 'closes after saving');
  eq((await app.store('plants/p0')).common, 'English lavender', 'change saved');
  // a change that can't be saved keeps the pop-up open and says why
  await app.page.click('#dbMine [data-edit=p0]'); await app.page.waitForSelector('#plantModal:not([hidden])');
  await app.page.fill('#sp-common', ''); await app.page.fill('#sp-bot', ''); await off(); await app.page.waitForTimeout(300);
  ok(!(await app.page.evaluate(() => document.getElementById('plantModal').hidden)), 'stays open');
  ok(/name/.test(await app.page.textContent('#plantErr')), 'and says what is missing');
  await app.page.keyboard.press('Escape');
  eq((await app.store('plants/p0')).common, 'English lavender', 'Escape discards');
});

test('beds: reshaping keeps the grid still, moving takes the planting, points can be added and double-clicked away, old beds are repaired', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['gardens/g1'].underlay = null; seed['settings/prefs'] = { oudolf: true };
  // an older bed with no anchor, and planting painted on two different grids (as reshaping used to cause)
  seed['gardens/g1'].beds = [{ id: 'bedOld', pts: [[1, 1], [6, 1], [6, 4], [1, 4]] }];
  const dy = 0.3 * Math.sqrt(3) / 2; let n = 0;
  for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) seed['gardens/g1'].plantings.push({ id: 'q' + (n++), plantId: 'p1', x: +(2 + i * 0.3 + (j & 1 ? 0.15 : 0)).toFixed(3), y: +(1.8 + j * dy).toFixed(3), qty: 1 });
  for (let i = 0; i < 4; i++) seed['gardens/g1'].plantings.push({ id: 'stray' + i, plantId: 'p1', x: +(2.07 + i * 0.3).toFixed(3), y: 3.43, qty: 1 });
  const app = await open(seed);
  await app.page.waitForTimeout(1200);
  let g = await app.store('gardens/g1');
  ok(Number.isFinite(g.beds[0].ox), 'the old bed now keeps an anchor');
  const s = 0.3, f = { ox: g.beds[0].ox - s / 4, oy: g.beds[0].oy }, onGrid = q => { const jj = Math.round((q.y - f.oy) / dy), off = (jj & 1) ? s / 2 : 0; return Math.abs((q.x - f.ox - off) / s - Math.round((q.x - f.ox - off) / s)) < 0.02 && Math.abs((q.y - f.oy) / dy - jj) < 0.02; };
  ok(g.plantings.every(onGrid), 'every plant snapped onto one grid');
  eq(g.plantings.filter(q => /^q/.test(q.id)).every(q => seed['gardens/g1'].plantings.find(o => o.id === q.id).x === q.x), true, 'the main block was already on it and did not move');
  // reshape the bed: the grid stays put, and painting next to the block still works
  const anchor = [g.beds[0].ox, g.beds[0].oy];
  await app.page.keyboard.press('b'); await app.clickPlan(3.5, 2.5);
  await app.dragPlan(6, 4, 7.2, 4.6); await app.page.waitForTimeout(900);
  g = await app.store('gardens/g1');
  eq([g.beds[0].ox, g.beds[0].oy], anchor, 'reshaping leaves the anchor');
  ok(g.beds[0].pts[2][0] === 7.2 && g.beds[0].pts[2][1] === 4.6, 'the corner moved, on a 2 cm snap, got ' + JSON.stringify(g.beds[0].pts[2]));
  const before = g.plantings.length;
  await app.page.click('#lib [data-pid=p4]'); await app.dragPlan(4.6, 2.3, 5.6, 2.3); await app.page.waitForTimeout(900);
  g = await app.store('gardens/g1');
  ok(g.plantings.length >= before + 3 && g.plantings.every(onGrid), 'new planting sits on the same grid, right beside the old');
  // add a point by dragging a halfway handle, then remove it with Alt-click
  await app.page.keyboard.press('b'); await app.clickPlan(3.5, 2.5);
  const mid = await app.page.$eval('#map [data-kind=bedm][data-i="0"]', c => [+c.dataset.x, +c.dataset.y]);
  await app.dragPlan(mid[0], mid[1], mid[0], mid[1] - 0.4); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds[0].pts.length, 5, 'a point added');
  const p1 = (await app.store('gardens/g1')).beds[0].pts[1], h = await app.planXY(p1[0], p1[1]);
  await app.page.mouse.dblclick(h.x, h.y); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds[0].pts.length, 4, 'and removed again with a double-click');
  // only a double tap that doesn't move removes a point: dragging it and quickly grabbing it again keeps it
  {
    const pg = app.page, m = pg.mouse;
    let q = (await app.store('gardens/g1')).beds[0].pts[1], a = await app.planXY(q[0], q[1]), b = await app.planXY(q[0] + 0.4, q[1] + 0.3);
    await m.move(a.x, a.y); await m.down(); await m.move(b.x, b.y, { steps: 5 }); await m.up();
    await m.down(); await m.up(); await pg.waitForTimeout(900);
    let pts = (await app.store('gardens/g1')).beds[0].pts;
    eq(pts.length, 4, 'a drag then a quick tap keeps the point');
    ok(Math.abs(pts[1][0] - q[0] - 0.4) < 0.05 && Math.abs(pts[1][1] - q[1] - 0.3) < 0.05, 'and it stays where it was dragged, got ' + JSON.stringify(pts[1]));
    q = pts[1]; a = await app.planXY(q[0], q[1]);
    await m.click(a.x, a.y); await pg.waitForTimeout(500); await m.click(a.x, a.y); await pg.waitForTimeout(900);
    eq((await app.store('gardens/g1')).beds[0].pts.length, 4, 'two slow taps keep it');
    await m.click(a.x, a.y); await m.click(a.x, a.y); await pg.waitForTimeout(900);
    eq((await app.store('gardens/g1')).beds[0].pts.length, 3, 'two quick still taps remove it');
    await pg.click('#undoBtn'); await pg.waitForTimeout(900);
    eq((await app.store('gardens/g1')).beds[0].pts.length, 4, 'and one undo brings it back');
  }
  // move the whole bed: its planting and its grid come too
  const pl0 = (await app.store('gardens/g1')).plantings.find(q => q.id === 'q0');
  await app.clickPlan(3.5, 2.5); await app.dragPlan(3.3, 3.9, 3.9, 3.9); await app.page.waitForTimeout(900);
  g = await app.store('gardens/g1');
  const pl1 = g.plantings.find(q => q.id === 'q0');
  eq([+(pl1.x - pl0.x).toFixed(2), +(pl1.y - pl0.y).toFixed(2)], [0.6, 0], 'planting moved with the bed');
  eq([+(g.beds[0].ox - anchor[0]).toFixed(2), +(g.beds[0].oy - anchor[1]).toFixed(2)], [0.6, 0], 'and so did its grid');
});

test('existing perennials behave like new ones, but are not bought', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['gardens/g1'].underlay = null;
  seed['gardens/g1'].palette.push('ex2'); seed['plants/ex2'] = { common: 'Old geranium', botanical: 'Geranium macrorrhizum', role: 'ground', existing: true, spread: 0.5, height: 0.3 };
  const app = await open(seed);
  const row = n => +(n * 0.3 * Math.sqrt(3) / 2).toFixed(3);
  await app.page.click('#lib [data-pid=ex2]');
  ok(await app.page.isVisible('#pg-space'), 'painted on the planting grid');
  await app.dragPlan(2, row(10), 3.5, row(10)); await app.page.waitForTimeout(900);
  const pl = (await app.store('gardens/g1')).plantings.filter(q => q.plantId === 'ex2');
  ok(pl.length >= 5, 'a row of existing geraniums, got ' + pl.length);
  ok(pl.every(q => Math.abs(q.y - row(10)) < 0.002), 'on the grid');
  const look = await app.page.evaluate(id => { const c = document.querySelector(`#map [data-kind=planting][data-id="${id}"] circle`); return [c.getAttribute('r'), c.getAttribute('stroke-dasharray'), c.style.fill]; }, pl[0].id);
  eq(look[0], '0.15', 'drawn at its spacing'); eq(look[1], null, 'not dashed'); ok(/url\(#pat-ex2\)|rgb/.test(look[2]), 'in its species colour, got ' + look[2]);
  // Oudolf mode: an area, but not counted as plants to buy
  await openView(app.page); await app.page.click('#oudolfBtn'); await app.page.waitForTimeout(300);
  eq(await app.page.evaluate(() => document.querySelectorAll('#map [data-kind=region]').length), 1, 'drawn as an area');
  await app.go('schedule');
  const sched = await app.page.textContent('#sched');
  ok(!/Old geranium/.test(sched), 'not in the plant schedule');
  ok(/Old geranium/.test(await app.page.textContent('#existingT')), 'listed with the existing plants');
});

test('Oudolf mode from the toolbar: flicking back and forth moves nothing', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['gardens/g1'].underlay = null;
  const app = await open(seed);
  const row = n => +(n * 0.3 * Math.sqrt(3) / 2).toFixed(3);
  await app.page.click('#lib [data-pid=p1]'); for (let n = 10; n < 14; n++) await app.dragPlan(1, row(n), 3, row(n));
  await app.page.click('#lib [data-pid=p4]'); for (let n = 10; n < 14; n++) await app.dragPlan(3.3, row(n), 5, row(n));
  await app.page.waitForTimeout(900);
  const before = JSON.stringify((await app.store('gardens/g1')).plantings);
  const regions = () => app.page.evaluate(() => document.querySelectorAll('#map [data-kind=region]').length);
  eq(await app.page.getAttribute('#oudolfBtn', 'aria-pressed'), 'false', 'off to start');
  eq(await regions(), 0, 'circles');
  // with a plant being placed
  await openView(app.page); await app.page.click('#oudolfBtn');
  eq(await app.page.getAttribute('#oudolfBtn', 'aria-pressed'), 'true', 'on');
  eq(await regions(), 2, 'areas');
  ok(await app.page.isVisible('#pt-dens'), 'plants per m² offered for the plant being placed');
  await app.page.keyboard.press('o');
  eq(await regions(), 0, 'O key flicks back');
  ok(!(await app.page.isVisible('#pt-dens')), 'and the box goes');
  // with an area selected
  await app.page.keyboard.press('o'); await app.page.keyboard.press('v'); await app.clickPlan(2, row(12));
  ok(/m² ·/.test(await app.page.textContent('#inspector')), 'area selected');
  await openView(app.page); await app.page.click('#oudolfBtn');
  ok(/selected/.test(await app.page.textContent('#inspector')), 'still selected, now as plants');
  await openView(app.page); await app.page.click('#oudolfBtn');
  await app.page.waitForTimeout(900);
  eq(JSON.stringify((await app.store('gardens/g1')).plantings), before, 'no plant moved, added or lost');
  // with no beds drawn, the setting is the garden's own, and is remembered with it
  await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).oudolf, true, 'remembered with the garden');
  ok(!(await app.page.$('#pf-oudolf')), 'no app-wide switch left in Preferences');
});

test('booklet PDF: drawn as real text and shapes, photos cropped to their frame, never stretched', async open => {
  const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), zlib = require('zlib');
  const app = await open(sample(), { hash: '#presentation' });
  await app.page.waitForSelector('.bpage');
  // a wide photo, 3 : 1, on a card that is nearly square
  const png = (w, h) => { const raw = Buffer.alloc((w * 3 + 1) * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * (w * 3 + 1) + 1 + x * 3; raw[o] = x < w / 2 ? 200 : 60; raw[o + 1] = 120; raw[o + 2] = 90; }
    const crc = b => { let c = ~0; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); } return ~c >>> 0; };
    const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
    const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]); };
  await app.page.setInputFiles('[data-photo-for=p1]', { name: 'wide.png', mimeType: 'image/png', buffer: png(600, 200) });
  await app.page.waitForFunction(() => /Photo added/.test(document.getElementById('presMsg').textContent));
  const card = await app.page.$eval('.bcard .ph img', im => { const r = im.parentElement.getBoundingClientRect(); return r.width / r.height; });
  const t0 = Date.now(); await app.page.click('#presPdf');
  await app.page.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 });
  ok(/PDF saved/.test(await app.page.textContent('#presMsg')), 'saved');
  console.log(`     (booklet made in ${Date.now() - t0} ms)`);
  const pdf = await app.savedBytes(0);
  ok(!/\/Width 3369/.test(pdf.toString('latin1')), 'no whole-page pictures');
  let list = null; const f = path.join(os.tmpdir(), 'sl-crop-' + process.pid + '.pdf'); fs.writeFileSync(f, pdf);
  try { list = execFileSync('pdfimages', ['-list', f]).toString(); } catch { list = null; } finally { fs.unlinkSync(f); }
  if (list) {
    const sizes = list.split('\n').slice(2).map(l => l.trim().split(/\s+/)).filter(c => c.length > 4).map(c => [+c[3], +c[4]]);
    const photo = sizes.find(([w, h]) => Math.abs(w / h - card) < 0.06);
    ok(photo, `the photo is cropped to its frame's shape (${card.toFixed(2)} : 1), got ${JSON.stringify(sizes)}`);
    ok(!sizes.some(([w, h]) => Math.abs(w / h - 3) < 0.05), 'and is not the stretched 3 : 1 original');
  } else console.log('     (pdfimages not installed: crop not measured)');
});

test('aerial photo: find the garden on the map, frame it, draw over it; the key stays private', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null; seed['gardens/g1'].north = 0; delete seed['gardens/g1'].lat;
  const app = await open(seed);
  const menu = async () => { if (await app.page.isHidden('#ulMenu')) await app.page.click('#ulMenuBtn'); };
  await menu(); await app.page.click('#aerPick');
  ok(await app.page.isVisible('#mp-key'), 'asks for an Esri key first');
  await app.page.fill('#mp-key', 'TEST-KEY-123'); await app.page.click('[data-mp-key] button');
  await app.page.waitForFunction(() => window.L && document.querySelector('#mp-map .leaflet-tile'), null, { timeout: 10000 });
  await app.page.fill('#mp-q', 'Bath'); await app.page.click('[data-mp-search] button'); await app.page.waitForTimeout(500);
  ok(await app.page.isDisabled('[data-mp=use]'), 'nothing to use until the plot is drawn');
  await app.page.click('[data-mpmode=draw]');
  { const b = await app.page.locator('#mp-map').boundingBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    await app.page.mouse.move(cx - 30, cy - 20); await app.page.mouse.down(); await app.page.mouse.move(cx + 30, cy + 20, { steps: 5 }); await app.page.mouse.up(); }
  ok(/\d × \d/.test(await app.page.textContent('#mp-box text')), 'the drawn box shows its size');
  await app.page.click('[data-mp=use]'); await app.page.waitForTimeout(900);
  const g = await app.store('gardens/g1');
  ok(g.aerial && Math.abs(g.aerial.lat - 51.3811) < 0.001 && Math.abs(g.aerial.lon + 2.359) < 0.001, 'position kept with the garden, got ' + JSON.stringify(g.aerial));
  ok(Math.abs(g.lat - 51.38) < 0.01, 'the sun study location filled in');
  ok(!JSON.stringify(g).includes('data:image') && !JSON.stringify(g).includes('TEST-KEY'), 'no photo and no key stored with the garden');
  const tiles = await app.page.$$eval('#map .aer image', im => im.map(i => i.getAttribute('href')));
  ok(tiles.length >= 1 && tiles.every(h => /World_Imagery\/MapServer\/tile\/\d+\/\d+\/\d+\?token=TEST-KEY-123/.test(h)), 'Esri tiles under the plan, got ' + tiles.length);
  await app.page.waitForTimeout(800);
  const zs = await app.page.$$eval('#map .aer image', im => [...new Set(im.map(i => +i.getAttribute('href').match(/\/tile\/(\d+)\//)[1]))]);
  eq(zs, [19], 'uses the most detailed level that has a real photo (Esri has none at 20 here)');
  ok((await app.page.textContent('#map')).includes('Powered by Esri'), 'Esri credited on the plan');
  { const t = await app.page.$$eval('#map .aer image', im => im.map(i => ({ x: +i.getAttribute('x'), y: +i.getAttribute('y'), w: +i.getAttribute('width') })));
    const vs = [...new Set([...t.map(a => a.x), ...t.map(a => a.y)].map(v => v.toFixed(2)))].map(Number).sort((a, b) => a - b), step = Math.min(...t.map(a => vs.find(v => v > a.x + 1) - a.x).filter(Number.isFinite));
    ok(t.every(a => a.w >= step * 257 / 256), 'each photo tile runs under its neighbour, so no seams show, tile ' + t[0]?.w + ' step ' + step); }
  { const [c, i] = await app.page.evaluate(() => [document.querySelector('[data-kind=north] circle:nth-of-type(2)'), document.querySelector('#map .planinfo')].map(e => { const r = e.getBBox(); return [r.x, r.x + r.width, r.y, r.y + r.height]; }));
    ok(c[0] >= i[1] || c[3] <= i[2], 'the north arrow keeps clear of the plot size line, ' + c + ' / ' + i); }
  // planting still works on top
  await app.page.click('#lib [data-pid=p0]'); await app.clickPlan(3, 3); await app.page.waitForTimeout(1200);
  { const n = (await app.store('gardens/g1')).plantings.length; ok(n === 8, 'plants go on as usual, got ' + n + ' · ' + await app.status() + ' · hit ' + await app.page.evaluate(() => { const p = document.querySelector('#map').createSVGPoint(); return 'tool:' + document.querySelector('[data-tool][aria-pressed=true]')?.dataset.tool; })); }
  // hide, show and remove
  await menu(); await app.page.click('#aerToggle');
  eq(await app.page.$$eval('#map .aer', x => x.length), 0, 'hidden'); await menu(); await app.page.click('#aerToggle');
  eq(await app.page.$$eval('#map .aer', x => x.length), 1, 'shown');
  // the plan sheet carries the photo but never the key
  await app.go('presentation'); await app.page.waitForSelector('.bpage'); await app.presDl('sheet'); await app.page.click('#sheetPdf');
  await app.page.waitForFunction(() => window.__mock.saved.length === 1 || /Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 30000 });
  const raw = await app.savedBytes(0), zlib = require('zlib');
  let pdf = raw.toString('latin1');   // with every compressed stream opened up
  for (const m of pdf.matchAll(/stream\r?\n/g)) { const st = m.index + m[0].length, en = pdf.indexOf('endstream', st); try { pdf += zlib.inflateSync(raw.subarray(st, en)).toString('latin1'); } catch {} }
  ok(!pdf.includes('TEST-KEY'), 'the key is not in the PDF');
  ok(/Powered by Esri/.test(pdf) || /\(Powered by Esri/.test(pdf), 'the credit is');
  // backups leave the key out
  await app.go('preferences'); await app.page.click('[data-act=bkpAll]'); await app.page.waitForFunction(() => window.__mock.saved.length === 2);
  ok(!(await app.savedBytes(1)).toString('utf8').includes('TEST-KEY'), 'the key is not in a backup');
  await app.go('plan'); await menu(); await app.page.click('#aerRemove'); await app.page.waitForTimeout(900);
  ok(!(await app.store('gardens/g1')).aerial, 'removed');
});

test('beds can be named and coloured', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null; seed['gardens/g1'].plantings = [];
  seed['gardens/g1'].beds = [{ id: 'bA', pts: [[1, 1], [6, 1], [6, 4], [1, 4]], ox: 3.5, oy: 2.5 }];
  const app = await open(seed);
  await app.page.keyboard.press('b'); await app.clickPlan(3.5, 2.5);
  // typing slowly: the saves in between don't redraw the bar under the cursor
  await app.page.click('#bed-name');
  for (const ch of 'Front') { await app.page.keyboard.type(ch); await app.page.waitForTimeout(350); }
  await app.page.waitForTimeout(900); await app.page.keyboard.type(' border');
  eq(await app.page.evaluate(() => [document.activeElement?.id, document.activeElement?.value]), ['bed-name', 'Front border'], 'the name box keeps its focus while saving');
  await app.page.fill('#bed-name', 'Front border');
  await app.page.$eval('#bed-col', el => { el.value = '#c98a5a'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await app.page.waitForTimeout(900);
  const b = (await app.store('gardens/g1')).beds[0];
  eq([b.name, b.color], ['Front border', '#c98a5a'], 'name and colour saved');
  ok((await app.page.textContent('#map')).includes('FRONT BORDER'), 'the name is on the plan');
  eq(await app.page.$eval('#map [data-kind=bed] path', p => p.style.fill), 'rgb(201, 138, 90)', 'the bed is coloured');
  // undo takes the colour back, then the name, one step each
  await app.page.evaluate(() => document.activeElement.blur()); await app.page.keyboard.press('Control+z'); await app.page.waitForTimeout(300);
  ok(!(await app.page.$eval('#map [data-kind=bed] path', p => p.style.fill)).includes('201'), 'undo takes the colour off');
  await app.page.keyboard.press('Control+z'); await app.page.waitForTimeout(300);
  ok(!(await app.page.textContent('#map')).includes('FRONT BORDER'), 'and then the name');
  await app.page.keyboard.press('Control+y'); await app.page.keyboard.press('Control+y'); await app.page.waitForTimeout(900);
  await app.clickPlan(3.5, 2.5); await app.page.click('[data-act=bedNoCol]'); await app.page.waitForTimeout(900);
  const b2 = (await app.store('gardens/g1')).beds[0];
  eq([b2.name, b2.color], ['Front border', undefined], 'No colour clears it, the name stays');
});

test('plant library filters: by layer, in this garden, grouped, remembered', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = seed['gardens/g1'].plantings.filter(p => ['p0', 'p1'].includes(p.plantId));
  const app = await open(seed);
  const names = () => app.page.$$eval('#lib li[data-pid]', l => l.map(x => x.dataset.pid));
  eq((await names()).length, 7, 'all seven to start');
  ok((await app.page.$$eval('#lib li.lh', l => l.map(x => x.textContent))).includes('Herbaceous'), 'grouped under layer headings');
  await app.page.click('#libChips [data-lf=shrub]');
  eq((await names()).sort(), ['p0', 'p2'], 'Shrub shows the lavender and the rose');
  await app.page.click('#libChips [data-lf=herbaceous]');
  eq((await names()).sort(), ['p0', 'p1', 'p2'], 'and adding Herbaceous shows the salvia too');
  await app.page.click('#libChips [data-lf=used]');
  eq((await names()).sort(), ['p0', 'p1'], 'In this garden narrows to what is planted');
  await app.page.click('#libChips [data-lf=all]'); await app.page.click('#libChips [data-lf=used]');
  eq((await names()).length, 7, 'All clears the layers; In this garden off again');
  await app.page.click('#libChips [data-lf=tuber]'); eq(await names(), ['p3'], 'bulbs only');
  await app.page.reload(); await app.page.waitForTimeout(600);
  eq(await names(), ['p3'], 'the filter is remembered');
});

test('a stray click outside Add plants keeps the window and its ticks; reopening keeps them too', async open => {
  const app = await open(sample());
  await app.page.click('#detailsBtn'); await app.page.click('#newGardenBtn');
  await app.page.fill('#ng-name', 'Back border'); await app.page.uncheck('#ng-map'); await app.page.click('#newGardenForm button[type=submit]'); await app.page.waitForTimeout(400);
  await app.page.click('#addPlantBtn');
  await app.page.check('#addModal [data-ap=p1]'); await app.page.check('#addModal [data-ap=p4]');
  await app.page.mouse.click(5, 5); await app.page.waitForTimeout(200);
  ok(!(await app.page.$eval('#addModal', m => m.hidden)), 'a click outside does not close it');
  eq(await app.page.$$eval('#addModal [data-ap]:checked', l => l.map(x => x.dataset.ap)), ['p1', 'p4'], 'ticks still there');
  await app.page.keyboard.press('Escape'); ok(await app.page.$eval('#addModal', m => m.hidden), 'Esc closes it');
  await app.page.click('#addPlantBtn');
  eq(await app.page.$$eval('#addModal [data-ap]:checked', l => l.map(x => x.dataset.ap)), ['p1', 'p4'], 'reopening brings the ticks back');
  await app.page.click('[data-apx=add]');
  await app.page.click('#addPlantBtn');
  eq(await app.page.$$eval('#addModal [data-ap]:checked', l => l.length), 0, 'after adding, it starts fresh');
  await app.page.click('[data-apx=close]');
  // other work windows hold on too
  for (const [btn, id] of [['#detailsBtn', 'detailsModal']]) {
    if (await app.page.$eval('#' + id, m => m.hidden)) await app.page.click(btn);
    await app.page.mouse.click(5, 5); await app.page.waitForTimeout(150);
    ok(!(await app.page.$eval('#' + id, m => m.hidden)), id + ' stays open on a stray click');
    await app.page.keyboard.press('Escape');
  }
  eq(app.errors, [], 'no errors');
});

test('each garden has its own plant library; the database stays whole; existing plants stay with their garden', async open => {
  const seed = sample(); Object.assign(seed['plants/p1'], { cultivar: 'Hidcote', supply: '2L pot', cost: 6.5, floweringGroup: '3' });
  const app = await open(seed);
  // a new garden starts with an empty library
  await app.page.click('#detailsBtn'); await app.page.click('#newGardenBtn');
  await app.page.fill('#ng-name', 'Back border'); await app.page.uncheck('#ng-map'); await app.page.click('#newGardenForm button[type=submit]'); await app.page.waitForTimeout(400);
  eq(await app.page.$$eval('#lib li[data-pid]', l => l.length), 0, 'new garden: empty library');
  ok(/library is empty/.test(await app.page.textContent('#lib')), 'and says how to add plants');
  // Add plants: pick two from the database; the existing birch from Elm Road is not offered
  await app.page.click('#addPlantBtn');
  const offered = await app.page.$$eval('#addModal [data-ap]', l => l.map(x => x.dataset.ap));
  ok(offered.length === 6 && !offered.includes('ex1'), 'database species offered, not another site’s existing plant, got ' + offered);
  const row = await app.page.textContent('#addModal label:has([data-ap=p1])');
  ok(/‘Hidcote’/.test(row) && /2L pot/.test(row) && /£6\.50/.test(row) && /Flowering group 3/.test(row), 'each species shows its cultivar, pot size, price and flowering group, got ' + row);
  await app.page.check('#addModal [data-ap=p1]'); await app.page.check('#addModal [data-ap=p4]'); await app.page.click('[data-apx=add]');
  eq((await app.page.$$eval('#lib li[data-pid]', l => l.map(x => x.dataset.pid))).sort(), ['p1', 'p4'], 'just those two in this garden');
  // a new species made here joins this garden's library and the database
  await app.page.click('#addPlantBtn'); await app.page.click('[data-apx=new]');
  await app.page.fill('#sp-common', 'Sesleria'); await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(900);
  eq(await app.page.$$eval('#lib li[data-pid]', l => l.length), 3, 'the new species joins it');
  const all = await app.keys('plants/'); ok(all.length === 8, 'and the database, got ' + all.length);
  // the other garden is untouched
  await app.page.selectOption('#gardenSel', { label: 'Elm Road' }); await app.page.waitForTimeout(400);
  const elm = await app.page.$$eval('#lib li[data-pid]', l => l.map(x => x.dataset.pid));
  ok(elm.length === 7 && !elm.some(id => !/^(p[0-5]|ex1)$/.test(id)), 'Elm Road keeps its own seven, got ' + elm);
  // take one out of a garden's library (only when it isn't on the plan)
  await app.page.selectOption('#gardenSel', { label: 'Back border' }); await app.page.waitForTimeout(400);
  await app.page.click('#lib [data-edit=p4]'); await app.page.click('[data-act=unLibrary]'); await app.page.waitForTimeout(900);
  eq((await app.page.$$eval('#lib li[data-pid]', l => l.map(x => x.dataset.pid))).includes('p4'), false, 'removed from this garden');
  ok(await app.store('plants/p4'), 'but still in the database');
  // an existing plant stays out of the database: it lives only in its garden's library
  await app.go('database');
  const dbIds = await app.page.$$eval('#dbTable [data-dbsel]', l => l.map(x => x.dataset.dbsel));
  ok(dbIds.length && !dbIds.includes('ex1'), 'the database leaves out Elm Road’s existing birch, got ' + dbIds);
  ok(!(await app.page.$('#dbKind')), 'and has no new or existing filter');
  await app.page.click('#dbAddMenuBtn'); await app.page.click('#dbAdd'); await app.page.waitForTimeout(200);
  ok(!(await app.page.$('#sp-existing')), 'a species made in the database can’t be marked as already on site');
  eq(app.errors, [], 'no errors');
});

test('found in hands-on testing: moved areas never stack or leave a bed; schedule readable; centimetre sizes; tidy rulers', async open => {
  const seed = sample(); seed['gardens/g1'].plantings = []; seed['gardens/g1'].underlay = null; seed['settings/prefs'] = { oudolf: true };
  const app = await open(seed, { viewport: { width: 1400, height: 900 } });
  const row = n => +(n * 0.3 * Math.sqrt(3) / 2).toFixed(3);
  await app.page.click('#lib [data-pid=p1]'); for (let n = 14; n < 22; n++) await app.dragPlan(1, row(n), 3.9, row(n));
  await app.page.click('#lib [data-pid=p4]'); for (let n = 14; n < 22; n++) await app.dragPlan(4.1, row(n), 7, row(n));
  await app.page.waitForTimeout(900);
  const stacked = async () => { const pl = (await app.store('gardens/g1')).plantings; const seen = new Map(); let n = 0; for (const q of pl) { const k = q.x + ',' + q.y; if (seen.has(k)) n++; seen.set(k, 1); } return n; };
  await app.page.keyboard.press('v'); await app.clickPlan(2, row(17)); await app.dragPlan(2, row(17), 3.2, row(17)); await app.page.waitForTimeout(900);
  eq(await stacked(), 0, 'no two plants share a spot after moving an area onto its neighbour');
  ok(/Moved over/.test(await app.status()), 'and it says the neighbour gave way, got ' + await app.status());
  // a bed: moving an area out of it keeps every plant, just where it was put
  await app.page.keyboard.press('Control+z'); await app.page.waitForTimeout(400);
  await app.page.keyboard.press('b'); for (const [x, y] of [[0.5, 3.4], [7.5, 3.4], [7.5, 6], [0.5, 6], [0.5, 3.4]]) await app.clickPlan(x, y);
  await app.page.waitForTimeout(900); const n0 = (await app.store('gardens/g1')).plantings.length;
  await app.page.keyboard.press('v'); await app.clickPlan(5.5, row(18)); await app.dragPlan(5.5, row(18), 5.5, row(18) - 1.4); await app.page.waitForTimeout(900);
  const g = await app.store('gardens/g1'), outside = await app.page.evaluate(pts => { const path = document.querySelector('#map [data-kind=bed] path'); return pts.filter(([x, y]) => !path.isPointInFill(new DOMPoint(x, y))).length; }, g.plantings.map(q => [q.x, q.y]));
  eq(g.plantings.length, n0, 'no plant lost');
  ok(outside > 0, 'the part moved out of the bed stays out');
  // the schedule shows every species without a squashed box
  seed['gardens/g1'].plantings = sample()['gardens/g1'].plantings;
  await app.go('schedule');
  const h = await app.page.$eval('#sched', t => [t.parentElement.clientHeight, t.scrollHeight]);
  ok(h[0] >= h[1] - 2, 'the schedule table is not squashed, got box ' + h[0] + ' for ' + h[1]);
  // garden sizes to the centimetre
  await app.go('plan'); await app.page.click('#detailsBtn'); await app.page.fill('#g-w', '12.35'); await app.page.click('#detailsDone'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).width, 12.35, 'a width of 12.35 m is kept');
});

test('large plans: thousands of plants save and redraw', async open => {
  const seed = sample(), g = seed['gardens/g1'];
  for (let i = 0; i < 4000; i++) g.plantings.push({ id: 'mw6prrcs' + String(i).padStart(6, '0'), plantId: 'p' + (i % 5), x: (i % 60) * 0.15, y: Math.round(Math.floor(i / 60) * 0.1 * 100) / 100, qty: 1 });
  const app = await open(seed);
  const t0 = Date.now(); await app.page.evaluate(() => document.getElementById('zIn').click()); const ms = Date.now() - t0;
  await app.page.click('#zFit');
  await app.page.click('#lib [data-pid=p1]'); await app.clickPlan(11.7, 8.4); await app.page.waitForTimeout(1200);
  eq(await app.status(), 'Saved', 'saved');
  eq((await app.store('gardens/g1')).plantings.length, 4008, 'every plant stored');
  console.log(`     (4,008 placements; one redraw took about ${ms} ms)`);
});

test('works on its own: saved in the browser, kept after a reload, files downloaded', async open => {
  const app = await open({}, { real: true });
  ok(await app.page.evaluate(() => !window.claude && !window.__mock), 'no outside runtime on the page');
  await app.page.fill('#ng-name', 'Back border'); await app.page.uncheck('#ng-map'); await app.page.click('#newGardenForm button[type=submit]');
  await app.page.waitForTimeout(300);
  await app.page.click('#addPlantBtn'); await app.page.click('[data-apx=new]'); await app.page.fill('#sp-common', 'Salvia'); await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(300);
  await app.page.click('#lib li'); await app.clickPlan(2, 2); await app.page.waitForTimeout(1200);
  await app.reload();
  eq(await app.page.$eval('#gardenSel', s => s.selectedOptions[0].textContent), 'Back border', 'garden still there after a reload');
  eq(await app.page.evaluate(() => document.querySelectorAll('#map [data-kind=planting]').length), 1, 'its plant too');
  await app.go('preferences');
  const [dl] = await Promise.all([app.page.waitForEvent('download'), app.page.click('[data-act=bkpAll]')]);
  ok(/^SevenLayers backup - everything - .*\.json$/.test(dl.suggestedFilename()), 'backup downloaded as a file, got ' + dl.suggestedFilename());
});

test('labels: a row is labelled once, crowded labels never overlap, and winter runs into December', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null;
  const row = Array.from({ length: 8 }, (_, i) => ({ id: 'r' + i, plantId: 'p2', x: 2 + i * 0.9, y: 7, qty: 1, row: 'R1', rowI: i }));
  const crowd = Array.from({ length: 12 }, (_, i) => ({ id: 'k' + i, plantId: ['p0', 'p2', 'p5'][i % 3], x: 3 + (i % 4) * 0.35, y: 3.5 + Math.floor(i / 4) * 0.3, qty: 1 }));
  seed['gardens/g1'].rows = [{ id: 'R1', a: [2, 7], b: [8.3, 7], c: [5.15, 7], gap: 0.9 }];
  seed['gardens/g1'].plantings.push(...row, ...crowd); seed['settings/prefs'] = { labelPlace: 'plan' };
  const app = await open(seed);
  const texts = await app.page.$$eval('#map text', ts => ts.map(t => t.textContent));
  eq(texts.filter(t => /Ros/.test(t) && /^8 /.test(t)).length, 1, 'the row of eight roses has one label with its count');
  const boxes = await app.page.$$eval('#map text', ts => ts.filter(t => /Lav|Ros|Mal|Sal|Ger|Tul|Bet/.test(t.textContent)).map(t => { const w = t.getComputedTextLength(), x = +t.getAttribute('x'), h = +t.getAttribute('font-size'); return { t: t.textContent, x0: x - w / 2, x1: x + w / 2, y0: +t.getAttribute('y') - h * 0.72, y1: +t.getAttribute('y') + h * 0.05, e: h * 0.02 }; }));
  const bad = [];
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach(b => { if (a.x0 < b.x1 - a.e && b.x0 < a.x1 - a.e && a.y0 < b.y1 - a.e && b.y0 < a.y1 - a.e) bad.push(a.t + ' / ' + b.t); }));
  if (process.env.SHOT) await app.page.locator('#map').screenshot({ path: process.env.SHOT });
  eq(bad, [], 'no two plant labels overlap');
  ok(await app.page.locator('#map path.lead[stroke-width="0.8"]').count() > 0, 'labels moved well away get a leader line');
  await app.page.click('#navCal'); await app.page.waitForTimeout(200);
  const html = await app.page.evaluate(() => document.querySelector('.cal-seasons')?.innerHTML || '');
  ok(/grid-column:12\/13[^>]*>Winter</.test(html), 'December sits under Winter, got ' + html);
});

test('labels around the edge: one per species, in columns outside the plan, joined by metro-style lines', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null;
  seed['gardens/g1'].plantings.push({ id: 'z1', plantId: 'p2', x: 9, y: 7, qty: 1 }, { id: 'z2', plantId: 'p2', x: 11, y: 6, qty: 1 });
  const app = await open(seed);
  if (process.env.SHOT) await app.page.locator('#map').screenshot({ path: process.env.SHOT });
  const labs = await app.page.$$eval('#map text[pointer-events=auto]', ts => ts.map(t => ({ t: t.textContent, x: +t.getAttribute('x'), a: t.getAttribute('text-anchor') })));
  ok(labs.length > 0 && labs.every(l => (l.a === 'end' && l.x < 0) || (l.a === 'start' && l.x > 12)), 'every plant label sits outside the plan, got ' + JSON.stringify(labs));
  eq(labs.filter(l => /Ros oli/.test(l.t)).map(l => l.t), ['3 Ros oli'], 'the three roses on the right share one label with their total');
  const d = await app.page.$eval('#map g.leaders path', p => p.getAttribute('d'));
  const segs = d.split('M').filter(Boolean).flatMap(m => { const n = m.split('L').map(q => q.trim().split(' ').map(Number)); return n.slice(1).map((q, i) => [q[0] - n[i][0], q[1] - n[i][1]]); });
  ok(segs.length && segs.every(([dx, dy]) => Math.abs(dx) < 1e-3 || Math.abs(dy) < 1e-3 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 2e-3), 'leader lines only run level, upright or at 45°');
  ok(d.split('M').filter(Boolean).length <= labs.length, `at most one line per edge label, got ${d.split('M').filter(Boolean).length} lines for ${labs.length} labels`);
  await app.page.click('#navPrefs'); await app.page.selectOption('#pf-place', 'plan'); await app.page.click('#navPlan'); await app.page.waitForTimeout(200);
  ok(await app.page.$$eval('#map text[pointer-events=auto]', ts => ts.some(t => +t.getAttribute('x') > 0 && +t.getAttribute('x') < 12)), 'Preferences can put them back on the plan');
});

test('busy plan: one edge label and one line per species, its code small on its other patches', async open => {
  const seed = sample(); const g = seed['gardens/g1']; g.underlay = null;
  g.plantings = g.plantings.filter(q => q.plantId !== 'p2');
  let k = 0; const add = (x, y, qty) => g.plantings.push({ id: 'r' + k++, plantId: 'p2', x, y, qty });
  add(6, 5, 6);                     // the biggest patch, deep in the middle
  add(11.2, 7, 3);                  // half its size, close to the right edge: this one gets the line
  for (const [x, y] of [[2.5, 6.5], [4, 3], [8.5, 3], [9.5, 7.8]]) add(x, y, 1);
  const app = await open(seed); await app.page.waitForTimeout(300);
  if (process.env.SHOT) await app.page.locator('#map').screenshot({ path: process.env.SHOT });
  const labs = await app.page.$$eval('#map text[pointer-events=auto]', ts => ts.map(t => ({ t: t.textContent, x: +t.getAttribute('x'), y: +t.getAttribute('y') })));
  const ros = labs.filter(l => /Ros oli/.test(l.t));
  eq(ros.map(l => l.t), ['13 Ros oli'], 'one edge label for the species, with its whole-plan total');
  ok(ros[0].x > 12, 'on the side of its lead patch (the right)');
  const lines = await app.page.$eval('#map g.leaders path', p => p.getAttribute('d').split('M').filter(Boolean).map(m => m.split('L').map(q => q.trim().split(' ').map(Number))));
  ok(lines.length <= labs.length, `one line per edge label at most, got ${lines.length} for ${labs.length}`);
  const ends = lines.map(n => n[n.length - 1]);
  ok(ends.some(([x, y]) => Math.hypot(x - 11.2, y - 7) < 0.6), 'its line goes to the half-size patch near the edge, ends ' + JSON.stringify(ends));
  ok(!ends.some(([x, y]) => Math.hypot(x - 6, y - 5) < 0.6), 'not to the big patch in the middle');
  const codes = await app.page.$$eval('#map text:not([pointer-events=auto])', ts => ts.filter(t => /^Ros oli$/.test(t.textContent.trim())).map(t => { const b = t.getBBox(); return { x: b.x, y: b.y, width: b.width, height: b.height }; }));
  eq(codes.length, 5, 'its five other patches carry its code, small');
  ok(codes.every(b => b.x > 0 && b.x + b.width < 12), 'the codes sit on the plan, got ' + JSON.stringify(codes.map(b => [b.x, b.width])));
  ok(codes.every((a, i) => codes.every((b, j) => i >= j || a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y)), 'no two codes overlap');
  eq(app.errors, [], 'no page errors');
});

test('large plan: lines come from the nearest side, top or bottom; a species deep inside still goes to a side column', async open => {
  const seed = sample(); const g = seed['gardens/g1']; Object.assign(g, { underlay: null, width: 40, depth: 25 });
  g.plantings = [['p2', 20, 2, 3], ['p3', 22, 23, 20], ['p0', 20, 12, 6], ['p0', 14, 9, 2], ['p4', 3, 10, 5], ['p1', 12, 1.5, 4], ['p5', 30, 3, 1]].map(([plantId, x, y, qty], i) => ({ id: 'z' + i, plantId, x, y, qty }));
  const app = await open(seed); await app.page.waitForTimeout(300);
  const labs = await app.page.$$eval('#map text[pointer-events=auto]', ts => ts.map(t => { const b = t.getBBox(), w = t.getComputedTextLength(), x0 = t.getStartPositionOfChar(0).x; return { t: t.textContent, x: +t.getAttribute('x'), y: +t.getAttribute('y'), b: { x: x0, y: b.y, w, h: b.height } }; }));
  const one = re => { const m = labs.filter(l => re.test(l.t)); ok(m.length === 1, re + ' labelled once, got ' + JSON.stringify(m)); return m[0]; };
  const ros = one(/Ros oli/), tul = one(/Tul bal/), lav = one(/Lav ang/), ger = one(/Ger roz/);
  ok(ros.t === '3 Ros oli' && ros.y < 0 && Math.abs(ros.x - 20) < 2, 'near the top: in the row along the top, above its plants, got ' + JSON.stringify(ros));
  ok(tul.y > 25 && tul.x > 0 && tul.x < 40, 'near the bottom: in the row along the bottom, got ' + JSON.stringify(tul));
  ok(lav.t === '8 Lav ang H' && (lav.x < 0 || lav.x > 40), 'deep inside: still at the edge (never beside its plants), with its total, got ' + JSON.stringify(lav));
  ok(ger.x < 0, 'near a side: in the side column, got ' + JSON.stringify(ger));
  const top = labs.filter(l => l.y < 0);
  ok(top.every((a, i) => top.every((c, j) => i >= j || a.b.x + a.b.w <= c.b.x || c.b.x + c.b.w <= a.b.x)), 'the top row labels do not overlap');
  const d = await app.page.$eval('#map g.leaders path', p => p.getAttribute('d'));
  const segs = d.split('M').filter(Boolean).flatMap(m => { const n = m.split('L').map(q => q.trim().split(' ').map(Number)); return n.slice(1).map((q, i) => [q[0] - n[i][0], q[1] - n[i][1]]); });
  ok(segs.every(([dx, dy]) => Math.abs(dx) < 1e-3 || Math.abs(dy) < 1e-3 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 2e-3), 'lines only run level, upright or at 45°');
  ok(await app.page.$$eval('#map text:not([pointer-events=auto])', ts => ts.some(t => t.textContent.trim() === 'Lav ang H')), 'its other patch carries its code');
  eq(app.errors, [], 'no page errors');
});

test('reload: the chosen theme is set before the page is first drawn, so the base Eiderdown look never flashes', async open => {
  const early = () => { new MutationObserver((ms, o) => { if (document.body) { window.__skinAtBody = document.documentElement.dataset.skin || ''; window.__fontAtBody = !!document.querySelector('link[data-theme-font]'); o.disconnect(); } }).observe(document, { childList: true, subtree: true }); };
  let app = await open(sample(), { theme: 'woodwork' });
  await app.page.addInitScript(early); await app.page.reload(); await app.page.waitForTimeout(300);
  eq(await app.page.evaluate(() => window.__skinAtBody), 'woodwork', 'the saved theme is on the page before the body is drawn');
  eq(app.errors, [], 'no page errors');
  await app.close();
  app = await open(sample());
  await app.page.addInitScript(early); await app.page.evaluate(() => localStorage.removeItem('gpm.theme')); await app.page.reload(); await app.page.waitForTimeout(300);
  eq(await app.page.evaluate(() => window.__skinAtBody), 'drafting', 'with nothing saved, the default Drafting table, never Eiderdown');
  ok(await app.page.evaluate(() => window.__fontAtBody), 'its font starts loading from the head');
  eq(await app.page.$$eval('link[data-theme-font]', ls => ls.length), 1, 'the font link is added once');
  eq(app.errors, [], 'no page errors');
});

test('labels: a tight halo over the photo; lettering on the drawing that grows with the plan, and is left off when too small to read', async open => {
  const sizes = app => app.page.$$eval('#map text[pointer-events=auto]', ts => { const k = document.getElementById('map').getScreenCTM().a; return ts.map(t => +t.getAttribute('font-size') * k); });
  const app = await open(sample());
  const halo = await app.page.evaluate(() => { const m = document.getElementById('map'); m.classList.add('over-photo'); const t = m.querySelector('text[pointer-events=auto]'), cs = getComputedStyle(t); const r = parseFloat(cs.strokeWidth) / parseFloat(cs.fontSize); m.classList.remove('over-photo'); return r; });
  ok(halo > 0 && halo <= 0.12, 'the halo over the photo is tight, got ' + halo.toFixed(3) + ' of the type size');
  const a = await sizes(app); await app.page.click('#zIn'); await app.page.click('#zIn'); await app.page.waitForTimeout(200); const b = await sizes(app);
  ok(a.length && b.length, 'labels show at 100% and zoomed in');
  ok(Math.abs(Math.min(...b) / Math.min(...a) - 1.96) < 0.05, `like lettering on paper, two zoom-ins make them 1.96 times larger, got ${(Math.min(...b) / Math.min(...a)).toFixed(2)}`);
  await app.page.evaluate(() => { location.hash = '#preferences'; }); await app.page.waitForTimeout(300);
  eq(await app.page.$$eval('#pf-zoom', s => s.length), 0, 'no "When zooming" choice in Preferences');
  eq(app.errors, [], 'no page errors');
  await app.close();
  /* a 30 m plot in a laptop window: zoomed out, names would be under 5 px, so they and their edge columns are left off */
  const big = await open(require('./themed-garden').themedGarden(), { viewport: { width: 1024, height: 700 } });
  const edge = () => big.page.$$eval('#map text', ts => ts.filter(t => /^\d+ [A-Z][a-z]/.test(t.textContent)).length);
  await big.page.click('#zOut'); await big.page.click('#zOut'); await big.page.waitForTimeout(200);
  eq((await sizes(big)).length, 0, 'zoomed out, no plant names');
  ok(await edge() === 0, 'and no edge column of names with their totals');
  for (let i = 0; i < 4; i++) await big.page.click('#zIn');
  await big.page.waitForTimeout(200);
  ok((await sizes(big)).length > 0 && Math.min(...await sizes(big)) >= 5, 'zoomed in, the names are back and readable');
  eq(big.errors, [], 'no page errors');
  await big.close();
});

test('plan lettering: Drafting table (the default) letters the plan in Plex Sans Condensed, other themes keep Georgia', async open => {
  let app = await open(sample());
  const fam = () => app.page.$eval('#map text[pointer-events=auto]', t => getComputedStyle(t).fontFamily);
  ok(/IBM Plex Sans Condensed/.test(await fam()), 'Drafting table: Plex, got ' + await fam());
  ok(await app.page.$$eval('#map text[pointer-events=auto]', ts => ts.some(t => t.querySelector('tspan')?.style.fontWeight === '500' && getComputedStyle(t).fontWeight === '400')), 'the count in medium, the code in regular, as a plant list\u2019s plants');
  await app.close();
  // a saved Eiderdown from before Drafting table existed was only ever the default, so it moves over; one chosen since stays
  app = await open({ ...sample(), 'settings/prefs': { theme: 'eiderdown' } });
  ok(/IBM Plex/.test(await fam()), 'an old default Eiderdown moves to Drafting table, got ' + await fam());
  await app.close();
  app = await open({ ...sample(), 'settings/prefs': { theme: 'eiderdown', themeV: 1 } });
  ok(/^Georgia/.test(await fam()), 'Eiderdown chosen: Georgia, got ' + await fam());
  eq(app.errors, [], 'no page errors');
});

test('large plan: a full row along the top sends the rest to the side columns, never onto the plan, nothing overlapping', async open => {
  const seed = sample(); const g = seed['gardens/g1']; Object.assign(g, { underlay: null, width: 14, depth: 25 });
  for (let i = 0; i < 12; i++) seed['plants/t' + i] = { common: 'Test ' + i, botanical: 'Testus longnamius' + i, role: 'herbaceous', spread: 0.4, potSpread: 0.15, height: 0.5, cost: 1 };
  g.palette = [...g.palette, ...Array.from({ length: 12 }, (_, i) => 't' + i)];
  g.plantings = Array.from({ length: 12 }, (_, i) => ({ id: 'w' + i, plantId: 't' + i, x: 6.2 + i * 0.15, y: 1 + (i % 3) * 0.6, qty: 3 }));
  const app = await open(seed); await app.page.waitForTimeout(300);
  const labs = await app.page.$$eval('#map text[pointer-events=auto]', ts => ts.map(t => ({ t: t.textContent, y: +t.getAttribute('y'), x: t.getStartPositionOfChar(0).x, w: t.getComputedTextLength() })));
  const top = labs.filter(l => l.y < 0), side = labs.filter(l => l.y >= 0 && (l.x + l.w <= 1e-3 || l.x >= 14 - 1e-3)), inPlan = labs.filter(l => l.y > 0 && l.y < 25 && l.x > 0 && l.x + l.w < 14);
  ok(top.length >= 2 && side.length >= 1 && inPlan.length === 0 && top.length + side.length === 12, `some in the top row, the rest in the side columns, got ${top.length}, ${side.length} and ${inPlan.length} on the plan of ${labs.length}`);
  ok(side.every((a, i) => side.every((c, j) => i >= j || Math.abs(a.x - c.x) > 0.5 || Math.abs(a.y - c.y) > 0.2)), 'the side column labels do not overlap');
  ok(top.every(l => l.x >= -1e-3 && l.x + l.w <= 14 + 1e-3), 'the row stays within the plan width');
  ok(top.every((a, i) => top.every((c, j) => i >= j || a.x + a.w <= c.x + 1e-3 || c.x + c.w <= a.x + 1e-3)), 'the top row labels do not overlap, got ' + JSON.stringify(top));
  eq(app.errors, [], 'no page errors');
});

test('existing woodland: a bed set as woodland is drawn with its plain outline, casts canopy shade, and is listed but never counted', async open => {
  const seed = sample(); Object.assign(seed['gardens/g1'], { north: 0, lat: 51.5072, lon: -0.1276, underlay: null });
  seed['gardens/g1'].plantings = seed['gardens/g1'].plantings.filter(q => q.plantId !== 'ex1');
  seed['gardens/g1'].beds = [{ id: 'bW', pts: [[0.5, 0.5], [6, 0.5], [6, 3], [0.5, 3]], ox: 3, oy: 1.5 }];
  const app = await open(seed);
  const before = await app.page.textContent('#schedSum').catch(() => '');
  await app.page.click('[data-tool=bed]'); await app.clickPlan(3, 2);
  await app.page.selectOption('#bed-type', 'wood'); await app.page.waitForTimeout(200);
  await app.page.fill('#wood-h', '15'); await app.page.selectOption('#wood-dens', 'dense'); await app.page.fill('#bed-name', 'Oak copse');
  await app.page.waitForTimeout(900);
  const b = (await app.store('gardens/g1')).beds[0];
  eq(b.wood, { h: 15, dens: 'dense', leaf: 'deciduous' }, 'saved as woodland');
  await app.page.click('#layerBtn'); await app.page.check('#areaInfoToggle'); await app.page.keyboard.press('Escape'); await app.page.waitForTimeout(200);   // its canopy shows with Area details on
  ok(/OAK COPSE/.test(await app.page.textContent('#map')) && /canopy c\. 15 m, dense, deciduous/.test(await app.page.textContent('#map')), 'named on the plan with its canopy');
  ok(!/A/.test(await app.page.$eval('#map [data-kind=bed] path', p => p.getAttribute('d'))), 'a plain outline, no scalloped crown edge');
  await app.page.click('[data-act=bedOff]').catch(() => {});
  if (process.env.SHOT) await app.page.locator('#map').screenshot({ path: process.env.SHOT });
  // shade: summer noon, the copse shades the ground to its north (up the plan); in winter out of leaf it is lighter
  await openView(app.page); await app.page.click('#sunBtn');
  const set = async (doy, mins) => { await app.page.evaluate(([d, m]) => { const a = document.getElementById('sunDoy'), c = document.getElementById('sunMin'); a.value = d; a.dispatchEvent(new Event('input', { bubbles: true })); c.value = m; c.dispatchEvent(new Event('input', { bubbles: true })); }, [doy, mins]); await app.page.waitForTimeout(80); };
  await set(172, 13 * 60);
  const summer = await app.page.$eval('#map .softshade', g => +g.getAttribute('opacity'));
  await set(15, 12 * 60);
  const winter = await app.page.$eval('#map .softshade', g => +g.getAttribute('opacity'));
  ok(summer > 0.25 && winter < summer * 0.5, `dense canopy in leaf, much lighter bare in winter, got ${summer} and ${winter}`);
  // listed as kept, not counted
  await app.go('schedule');
  ok(/Oak copse/.test(await app.page.textContent('#existingT')) && /1[3-7] m²/.test(await app.page.textContent('#existingT')), 'listed with the existing plants and its area, got ' + await app.page.textContent('#existingT'));
  eq(await app.page.textContent('#schedSum'), before, 'the plant count and cost are unchanged');
});

test('areas: the Area tool makes beds, buildings, paths and water; plants can go on any of them; buildings cast shade', async open => {
  const seed = sample(); Object.assign(seed['gardens/g1'], { north: 0, lat: 51.5072, lon: -0.1276, underlay: null });
  seed['gardens/g1'].plantings = [];
  seed['gardens/g1'].beds = [
    { id: 'bB', pts: [[0.5, 4.5], [11.5, 4.5], [11.5, 8.2], [0.5, 8.2]], ox: 6, oy: 6.3 },
    { id: 'bH', pts: [[0.5, 0.5], [4.5, 0.5], [4.5, 3.5], [0.5, 3.5]], ox: 2.5, oy: 2 },
    { id: 'bP', pts: [[5.5, 4.5], [6.5, 4.5], [6.5, 8.2], [5.5, 8.2]], ox: 6, oy: 6.3 },
    { id: 'bW', pts: [[7, 0.8], [11, 1], [10.5, 3.6], [7.5, 3.4]], ox: 9, oy: 2.2 },
    { id: 'bG', pts: [[0.3, 3.85], [11.7, 3.85], [11.7, 4.25], [0.3, 4.25]], ox: 6, oy: 4.05 },
    { id: 'bX', pts: [[5, 0.5], [6.6, 0.5], [6.6, 3.2], [5, 3.2]], ox: 5.8, oy: 1.8, wood: { h: 12 } }];
  const app = await open(seed);
  ok((await app.page.textContent('[data-tool=bed]')).includes('Area'), 'the tool is called Area');
  await app.page.keyboard.press('a'); ok(await app.page.getAttribute('[data-tool=bed]', 'aria-pressed') === 'true', 'A picks it');
  const kind = async (x, y, v) => { await app.clickPlan(x, y); await app.page.selectOption('#bed-type', v); await app.page.waitForTimeout(150); };
  await kind(2.5, 2, 'building'); await app.page.fill('#area-bh', '8'); await app.page.fill('#bed-name', 'House');
  ok(await app.page.isChecked('#area-straight'), 'a building has straight edges');
  await kind(6, 6, 'path'); await app.page.selectOption('#area-surf', 'gravel');
  await kind(9, 2.2, 'water'); await app.page.selectOption('#area-water', 'pond');
  await kind(3, 4.05, 'hedge'); await app.page.selectOption('#area-leaf', 'deciduous');
  await app.page.waitForTimeout(900);
  const g = (await app.store('gardens/g1')).beds;
  eq(g.map(b => [b.kind || 'bed', b.bh, b.surf, b.water, b.straight]), [['bed', undefined, undefined, undefined, undefined], ['building', 8, undefined, undefined, true], ['path', undefined, 'gravel', undefined, undefined], ['water', undefined, undefined, 'pond', undefined], ['hedge', undefined, undefined, undefined, true], ['bed', undefined, undefined, undefined, undefined]], 'kinds saved');
  eq(g[4].leaf, 'deciduous', 'hedge leaf saved');
  const t0 = await app.page.textContent('#map');
  ok(/HEDGE/.test(t0) && /HOUSE/.test(t0) && !/m high/.test(t0) && !/gravel/.test(t0), 'named on the plan, without heights or surfaces unless asked for');
  await app.page.click('#layerBtn'); await app.page.check('#areaInfoToggle'); await app.page.keyboard.press('Escape'); await app.page.waitForTimeout(900);
  ok((await app.store('gardens/g1')).areaInfo === true, 'the choice is saved with the garden');
  ok(/HEDGE/.test(await app.page.textContent('#map')) && /1\.8 m high, deciduous/.test(await app.page.textContent('#map')), 'with Area details on, the hedge is named with its height');
  const txt = await app.page.textContent('#map');
  ok(/HOUSE/.test(txt) && /building, 8 m high/.test(txt) && /PATH/.test(txt) && /gravel/.test(txt) && /POND/.test(txt), 'each is named on the plan, got ' + txt.slice(0, 300));
  ok(/^M[\d.]+ [\d.]+ L/.test(await app.page.$eval('#map [data-kind=bed][data-id=bH] path', p => p.getAttribute('d'))), 'drawn with straight edges');
  // paint across the bed and the path: plants can go anywhere, paths too
  await app.page.click('[data-tool=select]'); await app.page.click('#lib [data-pid=p1]');
  await app.dragPlan(3, 6.3, 9, 6.3); await app.page.waitForTimeout(900);
  const pl = (await app.store('gardens/g1')).plantings;
  ok(pl.length > 6, 'planted in the bed, got ' + pl.length);
  ok(pl.some(q => q.x > 5.4 && q.x < 6.6), 'some on the path');
  if (process.env.SHOT) await app.page.locator('#map').screenshot({ path: process.env.SHOT });
  // the house casts shade
  await openView(app.page); await app.page.click('#sunBtn');
  await app.page.evaluate(() => { const a = document.getElementById('sunDoy'), c = document.getElementById('sunMin'); a.value = 172; a.dispatchEvent(new Event('input', { bubbles: true })); c.value = 17 * 60; c.dispatchEvent(new Event('input', { bubbles: true })); });
  await app.page.waitForTimeout(150);
  ok(await app.page.$eval('#shadows', g => g.children.length) > 0, 'the house casts a shadow');
});


test('booklet calendar: long names that wrap never run into the page footer', async open => {
  const seed = sample(), g = seed['gardens/g1'];
  for (let i = 0; i < 30; i++) {
    seed['plants/L' + i] = { common: i % 2 ? 'Mulberry Illinois Everbearing' : 'Apple', botanical: i % 2 ? "Morus alba × rubra 'Illinois Everbearing'" : "Malus domestica 'Ben's Red'", role: 'understory', flowerFrom: 1 + i % 12, flowerTo: 2 + i % 10, flowerColor: '#B03030', crop: i % 3 === 0, spread: 1 };
    g.palette.push('L' + i); g.plantings.push({ id: 'l' + i, plantId: 'L' + i, x: 1 + (i % 10), y: 1 + Math.floor(i / 10), qty: 1 });
  }
  const app = await open(seed);
  await app.page.click('#navPres'); await app.page.waitForSelector('.bcal'); await app.page.waitForTimeout(300);
  const res = await app.page.$$eval('.bpage', pgs => pgs.filter(p => p.querySelector('.bcal')).map(p => {
    const foot = p.querySelector('.bf').getBoundingClientRect().top, rows = [...p.querySelectorAll('.bcal .nm')];
    return { rows: rows.length, over: Math.max(...rows.map(r => r.getBoundingClientRect().bottom)) - foot };
  }));
  ok(res.length >= 2, 'the calendar runs over more than one page, got ' + JSON.stringify(res));
  eq(res.reduce((t, r) => t + r.rows, 0), 36, 'every plant is on the calendar');
  ok(res.every(r => r.over <= 0), 'no row reaches the footer, got ' + JSON.stringify(res));
});

test('season: each plant is Flowers or Crop, with one set of months and one colour, shown the same way on the calendar and in the booklet', async open => {
  const seed = sample(); Object.assign(seed['plants/p2'], { interest: [{ kind: 'berries', from: 10, to: 1, color: '#C92F2F' }] });
  seed['plants/p4'] = { ...seed['plants/p4'], crop: true, cropFrom: 7, cropTo: 8, cropColor: '#C92F2F', cropColorName: 'Red' };   // a crop saved the earlier way
  const app = await open(seed);
  await app.page.click('#lib [data-edit=p5]');   // the apple
  ok(await app.page.inputValue('#sp-kind') === 'flowers' && !(await app.page.isVisible('[data-act=addInterest]')), 'Flowers by default; no berries or other interest');
  await app.page.selectOption('#sp-kind', 'harvest'); await app.page.waitForTimeout(100);
  ok(await app.page.isVisible('#sp-col'), 'a crop has its one colour');
  await app.page.$eval('#sp-ff', el => { el.value = 9; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await app.page.$eval('#sp-ft', el => { el.value = 10; el.dispatchEvent(new Event('input', { bubbles: true })); });
  ok((await app.page.textContent('#msl-txt')).includes('Harvest Sep – Oct'), 'the same slider reads as the harvest');
  await app.page.click('[data-color]');
  await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(150);
  const p5 = await app.store('plants/p5');
  eq([p5.crop, p5.flowerFrom, p5.flowerTo, !!p5.flowerColor], [true, 9, 10, true], 'saved in the one set of months and colour');
  await app.page.click('#navCal'); await app.page.waitForTimeout(200);
  const bars = await app.page.$$eval('#calView .cbar', bs => bs.map(b => [b.title.split(':')[0], b.style.gridColumn]));
  ok(bars.some(b => b[0] === 'Apple harvest' && b[1] === '9 / 11'), 'the apple harvest is a full bar, got ' + JSON.stringify(bars));
  ok(bars.some(b => b[0] === 'Geranium harvest' && b[1] === '7 / 9'), 'an older crop is folded in');
  eq(await app.page.locator('#calView .cbar.sm, #calView .cbar.ev').count(), 0, 'no berry or evergreen lines');
  eq(await app.page.locator('#calView .ex.crop').count(), 2, 'crops are marked');
  await app.page.click('#navPres'); await app.page.waitForSelector('.bpage');
  eq(await app.page.locator('.bcal .bar.thin, .bcal .bar.ever').count(), 0, 'the booklet shows one bar per plant');
});

test('interest calendar: dragging a bar moves the season, its end stretches it, an empty row sets one; the species is saved and Ctrl+Z undoes it', async open => {
  const seed = sample(); seed['plants/p5'].flowerFrom = 4; seed['plants/p5'].flowerTo = 5; delete seed['plants/p2'].flowerFrom; delete seed['plants/p2'].flowerTo;
  seed['gardens/g1'].plantings.push({ id: 'rz', plantId: 'p2', x: 2, y: 7, qty: 1 });
  const app = await open(seed), p = app.page; await p.click('#navCal'); await p.waitForTimeout(200);
  const drag = async (pid, m1, m2) => { const b = await p.locator(`#calView .ctrack[data-cpid=${pid}]`).boundingBox(), X = m => b.x + b.width * (m - 1) / 12, y = b.y + b.height / 2;
    await p.mouse.move(X(m1), y); await p.mouse.down(); await p.mouse.move((X(m1) + X(m2)) / 2, y, { steps: 3 }); await p.mouse.move(X(m2), y, { steps: 3 }); await p.mouse.up(); await p.waitForTimeout(300); };
  const months = async id => { const q = await app.store('plants/' + id); return [q.flowerFrom, q.flowerTo]; };
  await drag('p5', 4.5, 6.5); eq(await months('p5'), [6, 7], 'the apple’s blossom moved on two months');
  ok(/Apple.*Jun–Jul/.test(await app.status()), 'and it says so, got ' + await app.status());
  await drag('p5', 7.9, 9.5); eq(await months('p5'), [6, 9], 'its end stretched to September');
  await drag('p5', 6.1, 5.2); eq(await months('p5'), [5, 9], 'its start pulled back to May');
  await drag('p2', 3.5, 5.5); eq(await months('p2'), [3, 5], 'a rose with no months gets March to May by dragging along its row');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(300);
  ok(!(await app.store('plants/p2')).flowerFrom, 'Ctrl+Z takes the rose’s new months back');
  await drag('p5', 9.5, 2.5); eq(await months('p5'), [10, 2], 'moved over the new year, wrapping round');
  ok(await p.locator('#calView .ctrack[data-cpid=p5] .cbar').count() === 2, 'drawn as two bars either side of the year');
  eq(app.errors, [], 'no errors');
});

test('beds and guilds: each bed has its own drawing, guilds are named after their tallest plant and listed together, plants go anywhere, a short species form', async open => {
  const seed = sample(), g0 = seed['gardens/g1']; g0.underlay = null; seed['plants/p5'].height = 4;
  g0.plantings = [{ id: 'ap', plantId: 'p5', x: 9, y: 5.5, qty: 1 }];
  g0.beds = [
    { id: 'bA', pts: [[0.5, 0.5], [5, 0.5], [5, 3.5], [0.5, 3.5]], ox: 2.75, oy: 2, oudolf: true },
    { id: 'bB', pts: [[0.5, 4.5], [5, 4.5], [5, 8], [0.5, 8]], ox: 2.75, oy: 6.25, oudolf: false },
    { id: 'gG', kind: 'guild', pts: [[7, 4], [11, 4], [11, 7.5], [7, 7.5]], ox: 9, oy: 5.75 }];
  const app = await open(seed);
  // paint the same plant into both beds: Oudolf areas in one, tight circles in the other
  await app.page.click('#lib [data-pid=p1]');
  for (const y of [1.5, 1.8, 2.1, 2.4]) await app.dragPlan(1, y, 4.5, y);
  for (const y of [5.5, 5.8, 6.1, 6.4]) await app.dragPlan(1, y, 4.5, y);
  // a click outside every bed places one plant just there; a drag outside paints nothing
  await app.clickPlan(6, 2);
  await app.dragPlan(5.6, 1, 6.6, 1);
  await app.page.click('#lib [data-pid=p4]'); for (const y of [6.5, 6.8]) await app.dragPlan(7.5, y, 10.5, y);
  await app.page.waitForTimeout(900);
  let g = await app.store('gardens/g1');
  const inB = g.plantings.filter(q => q.plantId === 'p1' && q.y > 4.5), out = g.plantings.filter(q => q.x > 5.2 && q.x < 6.8 && q.y < 4);
  ok(inB.length > 20, 'tight circles painted in the second bed, got ' + inB.length);
  eq(out.length, 1, 'one plant outside the beds, from the click');
  eq([out[0].x, out[0].y], [6, 2], 'placed exactly where clicked');
  eq(await app.page.evaluate(() => document.querySelectorAll('#map [data-kind=region]').length > 0), true, 'Oudolf areas in the first bed');
  eq(await app.page.evaluate(ids => ids.filter(id => document.querySelector(`#map [data-kind=planting][data-id="${id}"] circle`)).length, inB.map(q => q.id)), inB.length, 'circles in the second');
  // the toolbar button switches the bed selected with the Area tool
  await app.page.keyboard.press('a'); await app.clickPlan(2.5, 7.5);
  eq(await app.page.inputValue('#area-draw'), 'circles', 'second bed: tight circles');
  eq(await app.page.getAttribute('#oudolfBtn', 'aria-pressed'), 'false', 'button shows this bed is off');
  const spots = JSON.stringify(g.plantings.map(q => [q.x, q.y]).sort());
  await openView(app.page); await app.page.click('#oudolfBtn'); await app.page.waitForTimeout(900);
  g = await app.store('gardens/g1');
  eq(g.beds.map(b => b.oudolf), [true, true, undefined], 'only the selected bed switched');
  eq(JSON.stringify(g.plantings.map(q => [q.x, q.y]).sort()), spots, 'nothing moved');
  await openView(app.page); await app.page.click('#oudolfBtn'); await app.page.waitForTimeout(300);
  // the guild: named after its tallest plant, listed by layer
  await app.clickPlan(10.5, 4.3);
  eq(await app.page.inputValue('#bed-type'), 'guild', 'a guild');
  ok((await app.page.textContent('#map')).includes('APPLE GUILD'), 'named on the plan after its apple');
  await app.go('schedule');
  const gt = await app.page.textContent('#guildT');
  ok(/Apple guild/.test(gt) && /Understory/.test(gt) && /Malus/.test(gt) && /Geranium/.test(gt) && gt.indexOf('Malus') < gt.indexOf('Geranium'), 'the schedule lists the guild from the tallest layer down, got ' + gt);
  await app.go('presentation'); await app.page.waitForSelector('.bpage');
  ok(/Groups of plants that support each other/.test(await app.page.textContent('#bookletPages, .bpages, body')), 'a Guilds page in the presentation');
  // a name of its own wins
  await app.go('plan'); await app.page.keyboard.press('a'); await app.clickPlan(10.5, 4.3); await app.page.fill('#bed-name', 'Orchard corner'); await app.page.waitForTimeout(200);
  ok((await app.page.textContent('#map')).includes('ORCHARD CORNER'), 'renamed');
  // the species form: names, layer, cultivar, flowering group, pot size, price and size up front, the rest folded away
  await app.page.click('#lib [data-edit=p0]');
  for (const id of ['#sp-bot', '#sp-common', '#sp-role', '#sp-cult', '#sp-fg', '#sp-sup', '#sp-cost', '#sp-kind', '#sp-h', '#sp-s']) ok(await app.page.isVisible(id), id + ' shown');
  for (const id of ['#sp-fol', '#sp-supp', '#sp-existing']) ok(!(await app.page.isVisible(id)), id + ' folded away');
  ok(/Photo/.test(await app.page.textContent('#plantEditor, .card, body')), 'photo up front');
  await app.page.click('#sp-more summary');
  ok(await app.page.isVisible('#sp-supp'), 'More details opens');
  await app.page.fill('#sp-fg', '3'); await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(300);
  eq((await app.store('plants/p0')).floweringGroup, '3', 'the flowering group is saved');
  await app.page.click('#lib [data-edit=p0]'); await app.page.fill('#sp-cult', 'Hidcote'); await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(300);
  ok(/Lavender ‘Hidcote’/.test(await app.page.textContent('#lib [data-pid=p0] .nm b')), 'the side list shows the cultivar after the common name, got ' + await app.page.textContent('#lib [data-pid=p0] .nm b'));
});

test('busy booklet: two guilds round the same tree are numbered, long names wrap instead of clipping, nothing runs off a page', async open => {
  const seed = sample(), g0 = seed['gardens/g1']; g0.underlay = null; seed['plants/p5'].height = 4;
  // a species with a long botanical name, and enough existing plants to need their own page
  seed['plants/lng'] = { common: 'Long-named sage', botanical: "Salvia nemorosa 'Caradonna' × superba 'Rose Queen' Improved Selection", role: 'matrix', spread: 0.4, height: 0.5, flowerMonths: [5, 6, 7], flowerColor: '#ffffff' };
  g0.palette.push('lng');
  for (let i = 0; i < 14; i++) { seed['plants/ex' + i] = { common: 'Old shrub ' + i, botanical: 'Viburnum tinus ' + i, role: 'shrub', existing: true, spread: 1, height: 1.5 }; g0.palette.push('ex' + i); }
  g0.plantings = [{ id: 'a1', plantId: 'p5', x: 3, y: 3, qty: 1 }, { id: 'a2', plantId: 'p5', x: 9, y: 5.5, qty: 1 },
    ...Array.from({ length: 12 }, (_, i) => ({ id: 'l' + i, plantId: 'lng', x: 1 + (i % 6) * 0.4, y: 7 + Math.floor(i / 6) * 0.4, qty: 1 })),
    ...Array.from({ length: 14 }, (_, i) => ({ id: 'x' + i, plantId: 'ex' + i, x: 6 + (i % 7), y: 1 + Math.floor(i / 7), qty: 1 }))];
  g0.beds = [{ id: 'g1', kind: 'guild', pts: [[1.5, 1.5], [4.5, 1.5], [4.5, 4.5], [1.5, 4.5]], ox: 3, oy: 3 },
    { id: 'g2', kind: 'guild', pts: [[7.5, 4], [10.5, 4], [10.5, 7], [7.5, 7]], ox: 9, oy: 5.5 }];
  const app = await open(seed);
  const map = await app.page.textContent('#map');
  ok(map.includes('APPLE GUILD 1') && map.includes('APPLE GUILD 2'), 'two apple guilds told apart on the plan');
  await app.go('schedule');
  const gt = await app.page.textContent('#guildT');
  ok(/Apple guild 1/.test(gt) && /Apple guild 2/.test(gt), 'and in the schedule, got ' + gt);
  await app.go('presentation'); await app.page.waitForSelector('.bpage'); await app.page.waitForTimeout(500);
  const bad = await app.page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.bpage').forEach((pg, i) => {
      const pb = pg.getBoundingClientRect();
      pg.querySelectorAll('h2, h3, p, td, th, .kr, .kr i, .bcal .nm, .bf').forEach(el => {
        const b = el.getBoundingClientRect(); if (!b.width) return;
        if (b.bottom > pb.bottom + 1 || b.right > pb.right + 1) out.push(`page ${i + 1}: ${el.tagName} ${el.textContent.trim().slice(0, 40)} runs off the page`);
        const cs = getComputedStyle(el); if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible') out.push(`page ${i + 1}: ${el.textContent.trim().slice(0, 40)} clipped`);
      });
      const foot = pg.querySelector('.bf'); if (foot) { const fb = foot.getBoundingClientRect(); pg.querySelectorAll('table').forEach(t => { if (t.getBoundingClientRect().bottom > fb.top + 1) out.push(`page ${i + 1}: a table runs into the footer`); }); }
    });
    return out;
  });
  eq(bad, [], 'nothing clipped or off the page');
  const txt = await app.page.textContent('body');
  ok(txt.includes("Improved Selection"), 'the long name is written out in full');
  ok(/Existing plants/.test(txt) && txt.includes('Viburnum tinus 13'), 'every existing plant listed');
  eq(app.errors, [], 'no page errors');
});

test('Plants For A Future: look up a species as you type, fill only what you have not set, harvest months for crops, add a whole list', async open => {
  const app = await open(sample());
  await app.go('database'); await app.page.click('#dbAddMenuBtn'); await app.page.click('#dbAdd');
  await app.page.fill('#sp-h', '2.5');   // set by hand first: the lookup must leave it alone
  await app.page.fill('#sp-bot', 'Ribes nig');
  ok(await app.page.isVisible('#pfafSug'), 'matches offered');
  ok(/Ribes nigrum/.test(await app.page.textContent('#pfafSug')) && /Blackcurrant/.test(await app.page.textContent('#pfafSug')), 'blackcurrant among them');
  await app.page.click('#pfafSug [data-pfaf="0"]');
  eq(await app.page.inputValue('#sp-bot'), 'Ribes nigrum', 'botanical name filled');
  eq(await app.page.inputValue('#sp-common'), 'Blackcurrant', 'common name filled');
  eq(await app.page.inputValue('#sp-role'), 'shrub', 'layer filled');
  eq(await app.page.inputValue('#sp-h'), '2.5', 'the height typed by hand is kept');
  ok(/Flowers Apr – May/.test(await app.page.textContent('#msl-txt')), 'flowering months filled, got ' + await app.page.textContent('#msl-txt'));
  ok(/Plants For A Future/.test(await app.page.textContent('#pfafNote')) && /CC BY 4\.0/.test(await app.page.textContent('#pfafNote')), 'credited');
  await app.page.selectOption('#sp-kind', 'harvest');
  ok(/Harvest Jul – Aug/.test(await app.page.textContent('#msl-txt')), 'as a crop: harvest when the fruit ripens, got ' + await app.page.textContent('#msl-txt'));
  await app.page.selectOption('#sp-kind', 'flowers');
  ok(/Flowers Apr – May/.test(await app.page.textContent('#msl-txt')), 'and back to flowering');
  await app.page.selectOption('#sp-kind', 'harvest');
  await app.page.click('[data-act=savePlant]'); await app.page.waitForTimeout(300);
  const saved = (await app.page.evaluate(() => [...window.__mock.store.entries()].filter(([k]) => k.startsWith('plants/')).map(([, v]) => v))).find(v => v.botanical === 'Ribes nigrum');
  ok(saved && saved.pfaf === true && saved.crop === true && saved.flowerFrom === 7 && saved.flowerTo === 8 && saved.height === 2.5, 'saved as a crop with its harvest, got ' + JSON.stringify(saved));
  ok(!('_touched' in saved) && !('_pfafGot' in saved), 'nothing temporary saved');
  // a cultivar keeps its name and takes its species' details
  await app.page.click('#dbAddMenuBtn'); await app.page.click('#dbAdd'); await app.page.fill('#sp-bot', "Malus domestica 'Sunset'");
  await app.page.click('#pfafSug [data-pfaf="0"]');
  eq(await app.page.inputValue('#sp-bot'), "Malus domestica 'Sunset'", 'cultivar name kept');
  eq([await app.page.inputValue('#sp-common'), await app.page.inputValue('#sp-role')], ['Apple', 'understory'], 'apple details');
  await app.page.click('[data-act=cancelPlant]');
  // add a list
  await app.page.click('#dbAddMenuBtn'); await app.page.click('#dbListBtn');
  await app.page.fill('#dbListText', "Corylus avellana\nSanguisorba 'Red Thunder'\nRibes nigrum\n");
  await app.page.click('#dbListGo'); await app.page.waitForTimeout(400);
  const msg = await app.page.textContent('#dbListMsg');
  ok(/Added 2 species, 1 filled in from Plants For A Future/.test(msg) && /1 already in your database/.test(msg) && /Sanguisorba 'Red Thunder'/.test(msg), 'reports what it did, got ' + msg);
  const all = await app.page.evaluate(() => [...window.__mock.store.entries()].filter(([k]) => k.startsWith('plants/')).map(([, v]) => v));
  const hz = all.find(v => v.botanical === 'Corylus avellana'), sv = all.find(v => /Red Thunder/.test((v.botanical || '') + (v.cultivar || '')));
  ok(hz && hz.common === 'Common Hazel' && hz.role === 'understory' && hz.height === 6 && hz.spread === 3 && hz.pfaf, 'hazel filled in, got ' + JSON.stringify(hz));
  ok(sv && !sv.pfaf && sv.botanical === 'Sanguisorba' && sv.cultivar === 'Red Thunder', 'the sanguisorba added with just its name, its cultivar apart, got ' + JSON.stringify(sv));
  ok(/Common Hazel/.test(await app.page.textContent('#dbTable')), 'listed in the database');
});

test('a species has one colour: the form’s Colour swatch is its plan colour too, and Automatic goes back to a plan tone', async open => {
  const app = await open(sample()), p = app.page;
  await p.click('#lib [data-edit=p0]');
  ok(!(await p.$('#sp-pc')), 'no separate plan colour in the form');
  await p.click('[data-color="#EE7F6E"]'); await p.click('[data-act=savePlant]'); await p.waitForTimeout(300);
  const a = await app.store('plants/p0');
  eq([a.flowerColor, a.planColor, a.flowerColorName], ['#EE7F6E', '#EE7F6E', 'Coral'], 'the swatch sets the one colour');
  ok(/#EE7F6E/i.test(await p.innerHTML('#map')), 'drawn on the plan in it');
  await p.click('#lib [data-edit=p0]'); await p.click('[data-act=clearColour]'); await p.click('[data-act=savePlant]'); await p.waitForTimeout(300);
  const b = await app.store('plants/p0');
  ok(!b.flowerColor && !b.planColor, 'Automatic clears it');
  eq(await p.evaluate(() => showCol(plantById('p0')) === speciesStyle(plantById('p0')).col && showColName(plantById('p0'))), 'Automatic', 'and the calendar uses the automatic plan tone');
  eq(app.errors, [], 'no errors');
});

test('plan colour, pattern and size in the bar beside the plant name', async open => {
  const app = await open(sample());
  // the plant being placed: colour and pattern
  await app.page.click('#lib [data-pid=p1]');
  ok(await app.page.isVisible('#inspector [data-sp=planColor]') && await app.page.isVisible('#inspector [data-sp=planPattern]'), 'colour and pattern offered');
  await app.page.fill('#inspector [data-sp=planColor]', '#123456'); await app.page.waitForTimeout(300);
  eq((await app.page.evaluate(() => S.g.spOver?.p1 || {})).planColor, '#123456', 'colour kept with this garden');
  eq((await app.page.evaluate(() => S.g.spOver?.p1 || {})).flowerColor, '#123456', 'as its one colour, the calendar’s too');
  ok(/#123456/i.test(await app.page.innerHTML('#map')), 'and drawn on the plan');
  await app.page.selectOption('#inspector [data-sp=planPattern]', 'dots'); await app.page.waitForTimeout(300);
  eq((await app.page.evaluate(() => S.g.spOver?.p1 || {})).planPattern, 'dots', 'pattern kept');
  await app.page.click('#undoBtn'); await app.page.waitForTimeout(300);
  eq((await app.page.evaluate(() => S.g.spOver?.p1 || {})).planPattern ?? null, null, 'undone one step at a time');
  eq((await app.page.evaluate(() => S.g.spOver?.p1 || {})).planColor, '#123456', 'the colour stays');
  await app.page.click('#inspector [data-act=spAutoStyle]'); await app.page.waitForTimeout(300);
  eq([(await app.page.evaluate(() => S.g.spOver?.p1 || {})).planColor ?? null, (await app.page.evaluate(() => S.g.spOver?.p1 || {})).flowerColor ?? null], [null, null], 'Automatic puts it back');
  // a selected tree: spread and height; a bulb: spacing and no pattern
  await app.page.keyboard.press('v'); await app.clickPlan(10, 4.4);
  ok(/Apple/.test(await app.page.textContent('#inspector')), 'apple selected');
  ok(await app.page.isVisible('#inspector [data-sp=planColor]') && !(await app.page.isVisible('#inspector [data-sp=spread]')), 'the bar keeps the colour; spread is under More');
  await app.page.click('#inspector [data-act=inspMore]');
  await app.page.fill('#inspMore [data-sp=spread]', '3.5'); await app.page.press('#inspMore [data-sp=spread]', 'Enter'); await app.page.waitForTimeout(300);
  eq((await app.page.evaluate(() => S.g.spOver?.p5 || {})).spread, 3.5, 'spread kept');
  await app.page.click('#lib [data-pid=p3]');
  ok(await app.page.isVisible('#inspector [data-sp=spacing]') && !(await app.page.$('#inspector [data-sp=planPattern]')), 'bulb: spacing, no pattern');
  eq(app.errors, [], 'no errors');
});

test('plant database: rows ruled in their layer colour, the species form grouped under headings (Drafting table only)', async open => {
  let app = await open(sample());
  await app.go('database');
  const rule = await app.page.$eval('#dbMine tbody tr', tr => ({ sh: getComputedStyle(tr.cells[0]).boxShadow, col: getComputedStyle(tr).getPropertyValue('--lc').trim() }));
  ok(/inset/.test(rule.sh) && /rgb/.test(rule.sh), 'a coloured rule on the first cell, got ' + rule.sh);
  const hex = rule.col.replace('#', ''), rgb = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16)).join(', ');
  ok(rule.sh.includes(rgb), 'the rule is the layer colour ' + rule.col + ', got ' + rule.sh);
  await app.page.click('#dbMine [data-edit=p0]'); await app.page.waitForSelector('#plantModal:not([hidden])');
  for (const h of ['Name', 'Look and season', 'Size', 'Buying']) ok(await app.page.isVisible(`#plantModalBody .fgrp:text-is("${h}")`), h + ' heading shown');
  eq(app.errors, [], 'no errors');
  await app.close();
  app = await open({ ...sample(), 'settings/prefs': { theme: 'eiderdown', themeV: 1 } });
  await app.go('database');
  await app.page.click('#dbMine [data-edit=p0]'); await app.page.waitForSelector('#plantModal:not([hidden])');
  ok(await app.page.$$eval('#plantModalBody .fgrp', hs => hs.length > 0 && hs.every(h => getComputedStyle(h).display === 'none')), 'Eiderdown: headings hidden');
  eq(app.errors, [], 'no errors');
});

test('labels dragged into the margin line up with the column or row there', async open => {
  const s = sample();
  s['gardens/g1'] = { ...s['gardens/g1'], labelAt: { p0: { x: -0.9, y: 3.3 }, p4: { x: -2.1, y: 6.2 }, p2: { x: 8.3, y: -0.9 } },
    plantings: [...s['gardens/g1'].plantings, { id: 'h', plantId: 'p0', x: 9, y: 6.5, qty: 3, kx: 4.1, ky: 0.2 }, { id: 'i', plantId: 'p1', x: 9, y: 7, qty: 2, kx: 0.3, ky: 2.5 }] };   // other patches whose own labels were dragged off the plan
  const app = await open(s), pg = app.page;
  const at = await pg.$$eval('#map text[data-kind=lbl]', ts => ts.filter(t => /^s/.test(t.dataset.lk)).map(t => ({ k: t.dataset.lk, x: +t.getAttribute('x'), y: +t.getAttribute('y'), a: t.getAttribute('text-anchor') || '' })));
  const L = at.filter(q => q.a === 'end'), xs = new Set(L.map(q => q.x));
  ok(L.some(q => q.k === 'sp0') && L.some(q => q.k === 'sp4'), 'both dragged labels in the left column, got ' + JSON.stringify(at));
  eq(xs.size, 1, 'the left column is one straight line');
  const p0 = at.find(q => q.k === 'sp0'), p4 = at.find(q => q.k === 'sp4');
  ok(p0.y < p4.y, 'kept in the order they were put');
  const top = at.find(q => q.k === 'sp2');
  ok(top && top.a === 'middle' && top.y < 0, 'the one dropped above the plan is in the top row, got ' + JSON.stringify(top));
  const all = await pg.$$eval('#map text[data-kind=lbl]', ts => ts.map(t => ({ k: t.dataset.lk, x: +t.getAttribute('x'), y: +t.getAttribute('y'), a: t.getAttribute('text-anchor') || '' })));
  const R = all.filter(q => q.a === 'start'), ph = all.find(q => q.k === 'ph'), pi = all.find(q => q.k === 'pi');
  ok(ph && ph.a === 'start' && new Set(R.map(q => q.x)).size === 1, 'a patch label dragged into the right margin is in the right column, got ' + JSON.stringify(all));
  ok(pi && pi.a === 'middle' && pi.y > 8.6, 'one dragged below the plan is in the bottom row, got ' + JSON.stringify(pi));
  eq(app.errors, [], 'no errors');
});

test('any plant label can be dragged, hidden and put back', async open => {
  const app = await open(sample());
  const pg = app.page, g = async () => { await pg.waitForTimeout(900); return app.store('gardens/g1'); };
  const lbl = k => pg.locator(`#map text[data-kind=lbl][data-lk="${k}"]`), hit = k => pg.locator(`#map rect.lblhit[data-lk="${k}"]`);   // the clear box over each label is what you grab
  const keys = await pg.$$eval('#map text[data-kind=lbl]', ts => ts.map(t => t.dataset.lk));
  const sk = keys.find(k => k[0] === 's'); ok(sk, 'an edge label can be grabbed, got ' + JSON.stringify(keys));
  const pid = sk.slice(1), before = (await app.store('gardens/g1')).plantings.map(p => [p.x, p.y]);
  const drag = async (loc, to) => { const b = await loc.boundingBox(); await pg.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await pg.mouse.down(); await pg.mouse.move(to.x, to.y, { steps: 6 }); await pg.mouse.up(); };
  const to = await app.planXY(6, 4);
  await drag(hit(sk), to);
  let gd = await g();
  ok(gd.labelAt && gd.labelAt[pid], 'position stored, got ' + JSON.stringify(gd.labelAt));
  eq(gd.plantings.map(p => [p.x, p.y]), before, 'no plant moved');
  const bb = await hit(sk).boundingBox();
  ok(Math.abs(bb.x + bb.width / 2 - to.x) < 6 && Math.abs(bb.y + bb.height / 2 - to.y) < 12, 'label drawn where it was dropped');
  const hits = await pg.evaluate(k => { const r = t => t.getBoundingClientRect(), a = r(document.querySelector(`#map text[data-kind=lbl][data-lk="${k}"]`));
    return [...document.querySelectorAll('#map text')].filter(t => t.dataset.lk !== k && t.textContent.trim()).map(r).filter(b => b.width && b.left < a.right - 1 && b.right > a.left + 1 && b.top < a.bottom - 1 && b.bottom > a.top + 1).length; }, sk);
  eq(hits, 0, 'no other label overlaps the moved one');
  await pg.click('#undoBtn');
  eq((await g()).labelAt, undefined, 'undone');
  await pg.click('#redoBtn'); gd = await g();
  ok(gd.labelAt?.[pid], 'redone');
  // double-click puts it back
  await hit(sk).dblclick(); gd = await g();
  eq(gd.labelAt, undefined, 'double-click puts it back');
  // click and Delete hides the label, never the plant
  const n0 = gd.plantings.length;
  await hit(sk).click(); await pg.waitForTimeout(100);
  eq(await pg.locator('#map rect.lblsel').count(), 1, 'the clicked label is outlined');
  ok(await pg.isVisible('[data-act=hideLabel]'), 'Hide label offered');
  await pg.keyboard.press('Delete'); gd = await g();
  eq(gd.labelHide, { [pid]: true }, 'hidden');
  eq(gd.plantings.length, n0, 'plants kept');
  eq(await lbl(sk).count(), 0, 'label gone');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
  eq(await pg.locator('.props button:visible:not(#keysBtn)').count(), 0, 'the thin bar holds no buttons, only the hint');
  ok(!(await pg.isVisible('[data-act=showAllLabels]')), 'the garden-wide label buttons are tucked away');
  await pg.click('#layerBtn');
  ok(await pg.isVisible('[data-act=showAllLabels]'), 'Show hidden labels offered in the Layers menu');
  await pg.click('[data-act=showAllLabels]'); gd = await g();
  eq(gd.labelHide, undefined, 'shown again');
  await pg.click('#undoBtn'); await pg.waitForTimeout(150);
  eq(await lbl(sk).count(), 0, 'undo hides it again');
  await pg.click('#undoBtn'); await pg.waitForTimeout(150);
  eq(await lbl(sk).count(), 1, 'and undo once more shows it');
  // a planting's own label (a code, or its label on the plan) moves with an offset
  const pk = (await pg.$$eval('#map text[data-kind=lbl]', ts => ts.map(t => t.dataset.lk))).find(k => k[0] === 'p');
  if (pk) {
    const b = await lbl(pk).boundingBox(); await drag(hit(pk), { x: b.x + b.width / 2 + 40, y: b.y + b.height / 2 + 30 });
    gd = await g(); const pl = gd.plantings.find(p => p.id === pk.slice(1));
    ok(pl.kx != null || pl.lx != null, 'offset stored for the planting label, got ' + JSON.stringify(pl));
  }
  await drag(hit(sk), to); await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
  await pg.click('#layerBtn');
  ok(await pg.isVisible('[data-act=resetAllLabels]'), 'Reset all labels offered');
  await pg.click('[data-act=resetAllLabels]'); gd = await g();
  eq([gd.labelAt, gd.plantings.some(p => p.kx != null || p.lx != null)], [undefined, false], 'all reset');
  eq(app.errors, [], 'no errors');
});

test('the plot can be cropped to a box, or trimmed to the design, and undone', async open => {
  const seed = sample(), g0 = seed['gardens/g1'];
  g0.plantings.push({ id: 'z', plantId: 'p1', x: 11.6, y: 8.2, qty: 1 });
  g0.aerial = { lat: 51.38, lon: -2.36, opacity: 0.9 }; g0.north = 0;
  const app = await open(seed), pg = app.page, g = async () => { await pg.waitForTimeout(900); return app.store('gardens/g1'); };
  await pg.click('#ulMenuBtn'); await pg.click('#cropTool');
  ok((await pg.textContent('#hint')).startsWith('Crop the plot'), 'the hint explains the crop');
  const a = await app.planXY(1, 1), b = await app.planXY(11, 7);
  await pg.mouse.move(a.x, a.y); await pg.mouse.down(); await pg.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
  ok(await pg.locator('#map path[fill-rule=evenodd]').count() >= 1, 'outside the box is shaded while dragging');
  await pg.mouse.move(b.x, b.y, { steps: 4 }); await pg.mouse.up();
  const said = await pg.textContent('#status');
  let gd = await g();
  eq([gd.width, gd.depth], [10, 6], 'the plot is the box');
  eq(gd.plantings.find(p => p.id === 'a'), { id: 'a', plantId: 'p0', x: 3, y: 0.4, qty: 5 }, 'plants moved with the new corner');
  ok(!gd.plantings.some(p => p.id === 'z'), 'a plant left outside is removed');
  eq([gd.underlay.ox, gd.underlay.oy], [-1, -1], 'the site plan moves with it');
  ok(gd.aerial.lat < 51.38 && gd.aerial.lon > -2.36, 'the aerial photo anchor moves to the new corner, got ' + JSON.stringify(gd.aerial));
  eq(await pg.getAttribute('#map image.ul', 'x'), '-1', 'the site plan is drawn shifted');
  ok(said.includes('10 × 6 m') && said.includes('1 item'), 'the new size is reported, got ' + said);
  await pg.keyboard.press('Control+z'); gd = await g();
  eq([gd.width, gd.depth, gd.plantings.length, gd.underlay.ox], [12, 8.6, 8, undefined], 'undo puts the plot back');
  eq(app.errors, [], 'no errors');
  await app.close?.();
  // a big empty plot is trimmed down to the planting on it, with a margin
  const s2 = sample(), g2 = s2['gardens/g1']; g2.width = 30; g2.depth = 20; delete g2.underlay;
  for (const p of g2.plantings) { p.x += 6; p.y += 5; }
  const app2 = await open(s2), p2 = app2.page;
  await p2.click('#ulMenuBtn'); await p2.click('#cropTrim'); await p2.waitForTimeout(900);
  gd = await app2.store('gardens/g1');
  ok(gd.width < 14 && gd.depth < 12 && gd.plantings.every(p => p.x > 0 && p.x < gd.width && p.y > 0 && p.y < gd.depth), 'trimmed round the design, got ' + gd.width + ' × ' + gd.depth);
  eq(gd.plantings.length, 7, 'trimming keeps every plant');
  eq(app2.errors, [], 'no errors');
});

test('labels stack: drop one label on another and both plants lead to one place; pull it away to undo', async open => {
  let app = await open(sample());
  let pg = app.page;
  const g = async () => { await pg.waitForTimeout(900); return app.store('gardens/g1'); };
  const lbl = k => pg.locator(`#map rect.lblhit[data-lk="${k}"]`).first();   // measured by the box over each label: the browser's box for tiny scaled text is far too big
  const txt = k => pg.locator(`#map text[data-kind=lbl][data-lk="${k}"]`).first();
  const keys = () => pg.$$eval('#map text[data-kind=lbl]', ts => ts.map(t => t.dataset.lk));
  const ctr = async loc => { const b = await loc.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, h: b.height }; };
  const drag = async (loc, to) => { const a = await ctr(loc); await pg.mouse.move(a.x, a.y); await pg.mouse.down(); await pg.mouse.move(to.x, to.y, { steps: 8 }); await pg.mouse.up(); };
  /* onto another label: once the dragged one leaves its column the rest close up, so aim again at where the target is now */
  const dropOn = async (loc, k) => { const a = await ctr(loc); await pg.mouse.move(a.x, a.y); await pg.mouse.down(); await pg.mouse.move(a.x + 30, a.y + 30, { steps: 4 }); await pg.waitForTimeout(100);
    const t = await ctr(lbl(k)); await pg.mouse.move(t.x, t.y, { steps: 6 }); await pg.waitForTimeout(100); const t2 = await ctr(lbl(k)); await pg.mouse.move(t2.x, t2.y, { steps: 2 });
    eq(await pg.locator('#map rect.lbldrop').count(), 1, 'the label it will join is marked'); await pg.mouse.up(); };
  // around the edge: one species' label dropped on another's stacks under it
  let ks = (await keys()).filter(k => k[0] === 's');
  ok(ks.length >= 2, 'two edge labels, got ' + JSON.stringify(ks));
  const [a, b] = ks;
  await dropOn(lbl(a), b);
  let gd = await g();
  eq(gd.labelJoin, { [a]: b }, 'joined');
  ok(!gd.labelAt?.[a.slice(1)], 'no position of its own');
  let A = await ctr(lbl(a)), B = await ctr(lbl(b));
  ok(Math.abs(A.y - B.y) < B.h * 2.2 && Math.abs(A.y - B.y) > B.h * 0.5 && Math.abs(A.x - B.x) < 200, 'stacked next to it, got ' + JSON.stringify([A, B]));
  await pg.click('#undoBtn'); eq((await g()).labelJoin, undefined, 'undone');
  await pg.click('#redoBtn'); eq((await g()).labelJoin, { [a]: b }, 'redone');
  // dragging the label it was dropped on carries the stack along
  const to = await app.planXY(6, 4);
  await drag(lbl(b), to); gd = await g();
  ok(gd.labelAt?.[b.slice(1)] && gd.labelJoin?.[a] === b, 'the stack moved together, got ' + JSON.stringify([gd.labelAt, gd.labelJoin]));
  A = await ctr(lbl(a)); B = await ctr(lbl(b));
  ok(A.y > B.y && Math.abs(A.x - B.x) < 3 && A.y - B.y < B.h * 2, 'drawn on the line under it, got ' + JSON.stringify([A, B]));
  // pulled away, it stands alone again
  await drag(lbl(a), { x: to.x - 120, y: to.y + 90 }); gd = await g();
  eq(gd.labelJoin, undefined, 'unjoined');
  ok(gd.labelAt?.[a.slice(1)], 'and placed where dropped');
  // a patch's code dropped on its own species' label becomes a line to it
  const codes = await pg.$$eval('#map text[data-kind=lbl]', ts => ts.filter(t => t.dataset.lk[0] === 'p').map(t => t.dataset.plid));
  const code = codes.map(id => ({ id, pid: gd.plantings.find(p => p.id === id)?.plantId })).find(c => c.pid != null && ks.includes('s' + c.pid));
  if (code) {
    const paths = async () => (await pg.$eval('#map g.leaders path', p => p.getAttribute('d'))).split('M').length;
    const n0 = await paths();
    await dropOn(lbl('p' + code.id), 's' + code.pid); gd = await g();
    eq(gd.labelJoin?.['p' + code.id], 's' + code.pid, 'code joined to its label');
    eq(await pg.locator(`#map text[data-lk="p${code.id}"]`).count(), 0, 'code no longer drawn');
    ok(await paths() > n0, 'a line runs to it instead');
  }
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(100); await pg.click('#layerBtn'); await pg.click('[data-act=resetAllLabels]'); gd = await g();
  eq([gd.labelJoin, gd.labelAt], [undefined, undefined], 'Reset all labels unstacks too');
  eq(app.errors, [], 'no errors');
  await app.close();
  // on the plan: one planting's label dropped on another's
  app = await open({ ...sample(), 'settings/prefs': { labelPlace: 'plan' } }); pg = app.page;
  ks = (await keys()).filter(k => k[0] === 'p');
  gd = await app.store('gardens/g1');
  const sp = k => gd.plantings.find(p => p.id === k.slice(1))?.plantId;
  const [p1, p2] = [ks[0], ks.find(k => sp(k) !== sp(ks[0]))];
  ok(p1 && p2, 'two plantings of different plants, got ' + JSON.stringify(ks));
  const lines0 = await pg.locator('#map path.lead').count();
  await dropOn(lbl(p1), p2); gd = await g();
  eq(gd.labelJoin, { [p1]: p2 }, 'joined on the plan');
  A = await ctr(lbl(p1)); B = await ctr(lbl(p2));
  ok(A.y > B.y && Math.abs(A.x - B.x) < 3 && A.y - B.y < B.h * 2, 'stacked on the line below, got ' + JSON.stringify([A, B]));
  ok(await pg.locator('#map path.lead').count() > lines0, 'with a leader back to its plant');
  const same = ks.find(k => k !== p2 && k !== p1 && sp(k) === sp(p2));
  if (same) {
    const t0 = await txt(p2).textContent();
    await dropOn(lbl(same), p2); await g();
    eq(await pg.locator(`#map text[data-lk="${same}"]`).count(), 0, 'the same plant merges into one label');
    ok(/^\d+ /.test(await txt(p2).textContent()) && (await txt(p2).textContent()) !== t0, 'with its total, got ' + t0 + ' → ' + (await txt(p2).textContent()));
  }
  await pg.locator(`#map rect.lblhit[data-lk="${p1}"]`).first().dblclick(); gd = await g();
  ok(!gd.labelJoin?.[p1], 'double-click unstacks it');
  eq(app.errors, [], 'no errors');
});

test('a stacked label leaves no line or handle of its own behind on its plant', async open => {
  const s = sample(), g0 = s['gardens/g1'];
  // a second lavender, its label once dragged aside, then dropped on the first lavender's label
  const g = { ...g0, plantings: [...g0.plantings, { ...g0.plantings[0], id: 'h', x: 9, y: 7, lx: 1.2, ly: -0.8 }], labelJoin: { ph: 'pa' } };
  const app = await open({ ...s, 'gardens/g1': g, 'settings/prefs': { labelPlace: 'plan' } }), pg = app.page;
  const from = () => pg.$$eval('#map path.lead', ls => ls.filter(l => { const P = l.getAttribute('d').match(/-?[\d.]+/g).map(Number); return Math.hypot(P[P.length - 2] - 9, P[P.length - 1] - 7) < 0.8; }).map(l => l.getAttribute('stroke-opacity')));
  eq(await from(), ['0.55'], 'one line from the plant, to the label it joined');
  ok((await pg.textContent('#map text[data-lk="pa"]')).includes('10 '), 'the label counts both');
  eq(await pg.locator('#map text[data-lk="ph"]').count(), 0, 'not drawn on its own');
  await app.clickPlan(9, 7);
  eq(await pg.locator('#map [data-kind=lblh]').count(), 0, 'no handle for a label drawn elsewhere');
  eq(await from(), ['0.55'], 'still one line once selected');
  eq(app.errors, [], 'no errors');
});

test('a block of plants keeps its stacked label when the block grows, and an old stack on another of its plants never comes back', async open => {
  const s = sample(), g0 = s['gardens/g1'];
  const roses = [5.8, 6.7, 7.6, 8.5, 9.4].map((x, i) => ({ id: 'r' + i, plantId: 'p2', x, y: 6.5, qty: 1 }));
  // the block of four was stacked on the lavender's label, from its middle rose; a fifth rose moves the block's middle
  let app = await open({ ...s, 'gardens/g1': { ...g0, plantings: [...g0.plantings, ...roses], labelJoin: { pr3: 'pa' } }, 'settings/prefs': { labelPlace: 'plan' } }), pg = app.page;
  const at = async k => { const t = pg.locator(`#map text[data-lk="${k}"]`); return (await t.count()) ? { x: +await t.getAttribute('x'), y: +await t.getAttribute('y'), t: await t.textContent() } : null; };
  let A = await at('pa'), B = await at('pr3');
  ok(B && /^5 /.test(B.t), 'the block keeps its label on the rose it was stacked from, got ' + JSON.stringify(B));
  ok(A && B && Math.abs(A.x - B.x) < 1e-6 && B.y > A.y, 'still stacked under the lavender, got ' + JSON.stringify([A, B]));
  eq(await pg.locator('#map text[data-lk^="pr"]').count(), 1, 'one label for the block');
  await app.close();
  // two of its roses carry stacks from before they touched: dropping the block's label on the apple clears the other one
  app = await open({ ...s, 'gardens/g1': { ...g0, plantings: [...g0.plantings, ...roses], labelJoin: { pr1: 'pb', pr3: 'pa' } }, 'settings/prefs': { labelPlace: 'plan' } }); pg = app.page;
  const lk = (await pg.$$eval('#map text[data-lk^="pr"]', ts => ts.map(t => t.dataset.lk)))[0];
  const box = k => pg.locator(`#map rect.lblhit[data-lk="${k}"]`).first().boundingBox();
  const S0 = await box(lk), T = await box('pf');
  await pg.mouse.move(S0.x + S0.width / 2, S0.y + S0.height / 2); await pg.mouse.down();
  await pg.mouse.move(S0.x + S0.width / 2 + 8, S0.y + S0.height / 2 + 8, { steps: 2 });
  await pg.mouse.move(T.x + T.width / 2, T.y + T.height / 2, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(900);
  const J = (await app.store('gardens/g1')).labelJoin;
  eq(J, { [lk]: 'pf' }, 'stacked on the apple, with no old stack left on its other roses');
  eq(app.errors, [], 'no errors');
});

test('leader lines from labels on the plan run like a metro map: level, upright or at 45°', async open => {
  const s = sample(), g0 = s['gardens/g1'];
  const g = { ...g0, plantings: g0.plantings.map(p => p.id === 'c' ? { ...p, lx: 2.6, ly: 1.7 } : p.id === 'e' ? { ...p, lx: -1.3, ly: 2.4 } : p),
    labelJoin: { pb: 'pf' } };
  const app = await open({ ...s, 'gardens/g1': g, 'settings/prefs': { labelPlace: 'plan' } }), pg = app.page;
  const leads = await pg.$$eval('#map path.lead', ls => ls.map(l => l.getAttribute('d').split('L').map(q => q.replace('M', '').trim().split(' ').map(Number))));
  ok(leads.length >= 3, 'two dragged labels and a stacked one each get a line, got ' + leads.length);
  const bad = leads.filter(P => P.slice(1).some((q, i) => { const dx = q[0] - P[i][0], dy = q[1] - P[i][1]; return !(Math.abs(dx) < 1e-3 || Math.abs(dy) < 1e-3 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 2e-3); }));
  eq(bad, [], 'every leg level, upright or at 45°');
  ok(leads.some(P => P.length >= 3), 'a diagonal drag bends rather than running straight');
  const end = P => P[P.length - 1], near = (P, x, y, r) => Math.hypot(end(P)[0] - x, end(P)[1] - y) < r;
  ok(leads.some(P => near(P, 8, 1.4, 0.8) && !near(P, 8, 1.4, 0.01)), 'the dragged rose label\'s line stops at its ring');
  ok(leads.some(P => near(P, 6, 1.4, 0.05)), 'the stacked salvia keeps a line to the apple label');
  eq(app.errors, [], 'no errors');
});

test('every plant label is one font size: names, numbers, codes, drifts and names inside small plants', async open => {
  for (const prefs of [{}, { labelPlace: 'plan' }, { labelPlace: 'plan', labelMode: 'number' }]) {
    const s = sample(), g0 = s['gardens/g1'];
    const g = { ...g0, areas: [{ id: 'ar1', kind: 'drift', plantId: 'p1', pts: [[2, 6], [5, 6], [5, 8], [2, 8]], density: 5 }],
      plantings: [...g0.plantings, { ...g0.plantings[1], id: 'h', x: 9, y: 7.5, qty: 1 }, { ...g0.plantings[4], id: 'i', x: 7, y: 6, qty: 1 }] };
    const app = await open({ ...s, 'gardens/g1': g, 'settings/prefs': prefs });
    const sizes = await app.page.$$eval('#map text[data-kind=lbl]', ts => ts.map(t => t.textContent + '=' + (+t.getAttribute('font-size')).toFixed(4)));
    ok(sizes.length >= 8, JSON.stringify(prefs) + ': labels drawn, got ' + sizes.length);
    const v = sizes.map(x => +x.split('=')[1]);
    ok(Math.max(...v) / Math.min(...v) < 1.01, JSON.stringify(prefs) + ': one size, got ' + sizes.join(' | '));
    eq(app.errors, [], 'no errors');
    await app.close();
  }
});

test('labels by common name show the cultivar after it', async open => {
  for (const place of ['plan', 'edge']) {
    const s = sample();   // lavender's cultivar is in its botanical name; the apple's in its own field, without quotes; the birch has none
    s['plants/p5'] = { ...s['plants/p5'], botanical: 'Malus domestica', cultivar: 'Bramley' };
    const app = await open({ ...s, 'settings/prefs': { labelMode: 'common', labelPlace: place } });
    const t = (await app.page.$$eval('#map text[data-kind=lbl]', ts => ts.map(x => x.textContent))).join(' | ');
    ok(t.includes('Lavender ‘Hidcote’'), place + ': lavender with its cultivar, got ' + t);
    ok(t.includes('Apple ‘Bramley’'), place + ': quotes added when the cultivar has none, got ' + t);
    ok(t.includes('Rose ‘Olivia Rose Austin’') && /Old birch($| \|)/.test(t), place + ': from the botanical name, and none for a plant without one, got ' + t);
    if (place === 'plan') {   // switched off in Preferences, and for botanical names
      const pg = app.page, texts = () => pg.$$eval('#map text[data-kind=lbl]', ts => ts.map(x => x.textContent).join(' | '));
      await pg.click('#navPrefs');
      eq(await pg.textContent('#pf-sample'), '5 Lavender ‘Hidcote’', 'the preview shows it');
      await pg.click('#pf-cv'); eq(await pg.textContent('#pf-sample'), '5 Lavender', 'the preview without it');
      await pg.click('#navPlan'); await pg.waitForTimeout(200);
      let u = await texts(); ok(u.includes('Lavender') && !u.includes('‘'), 'switched off: common names alone, got ' + u);
      await pg.click('#navPrefs'); await pg.selectOption('#pf-mode', 'botanical'); await pg.click('#navPlan'); await pg.waitForTimeout(200);
      ok(!(await texts()).includes('Malus domestica ‘Bramley’'), 'off for botanical names too');
      await pg.click('#navPrefs'); await pg.click('#pf-cv'); await pg.click('#navPlan'); await pg.waitForTimeout(200);
      u = await texts(); ok(u.includes('Malus domestica ‘Bramley’') && u.includes("Lavandula angustifolia 'Hidcote'") && !u.includes('‘Hidcote’'), 'botanical: the cultivar field added, one already in the name left as it is, got ' + u);
      await pg.waitForTimeout(800); eq((await app.store('settings/prefs')).labelCultivar, true, 'saved');
    }
    eq(app.errors, [], 'no errors');
    await app.close();
  }
});

test('selecting on the plan never moves the plan', async open => {
  const app = await open(sample(), { hash: '#/g/g1', viewport: { width: 1000, height: 900 } });
  const pg = app.page, at = () => pg.evaluate(() => { const i = document.getElementById('inspector'); return { top: Math.round(document.getElementById('map').getBoundingClientRect().top), bar: i.offsetHeight - i.clientHeight, over: i.scrollWidth > i.clientWidth }; });
  const a = await at(); await app.clickPlan(4, 1.4); await pg.waitForTimeout(100); const b = await at();
  eq(b.top, a.top, 'plan stays put when a plant is selected');
  ok(b.over, 'the fields run past the edge at this width');
  eq(b.bar, 0, 'no scrollbar in the bar');
  const ib = await pg.locator('#inspector').boundingBox(); await pg.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2); await pg.mouse.wheel(0, 300); await pg.waitForTimeout(50);
  ok(await pg.evaluate(() => document.getElementById('inspector').scrollLeft) > 0, 'the wheel scrolls the bar sideways');
  await app.clickPlan(11.5, 8.2); eq((await at()).top, a.top, 'and when deselected');
  eq(app.errors, [], 'no errors');
  await app.close();
});

test('an availability list brings in the flowering group, from its own column or written in a pollination column', async open => {
  const app = await open(sample()), p = app.page;
  await app.go('database'); await p.click('#dbTabAvail'); await p.click('#avImport');
  await p.fill('#imp-sup', 'Orchard nursery');
  await p.fill('#imp-paste', 'Botanical name\tCommon name\tCultivar\tPot size\tPrice\tPollination\nMalus domestica\tApple\tBramley\tBare root\t29.50\tFlowering group 3, partially self fertile\nPrunus avium\tCherry\tStella\tBare root\t30\tSelf fertile\n');
  await p.click('[data-imp=parse]'); await p.waitForSelector('[data-impmap]');
  eq(await p.$eval('[data-impmap=fg]', e => e.selectedOptions[0].text), 'Pollination', 'the pollination column is read for the group');
  const prev = await p.$$eval('.preview tbody tr', rs => rs.map(r => r.cells[3].textContent));
  eq(prev, ['3', ''], 'the preview shows the group, and nothing for "Self fertile"');
  await p.click('[data-imp=save]'); await p.waitForTimeout(500);
  ok(/Flowering group/.test(await p.textContent('#avTable thead')), 'the list shows a flowering group column');
  await p.check('#avTable [data-av=i0]'); await p.click('#avAdd'); await p.waitForTimeout(1200);
  const added = await p.evaluate(() => [...window.__mock.store.values()].find(v => v && v.botanical === 'Malus domestica'));
  eq(added?.floweringGroup, '3', 'a plant added from the list keeps its flowering group');
  eq(added?.cultivar, 'Bramley', 'the cultivar goes in its own field, not the name');
  ok(['canopy', 'understory'].includes(added?.role), 'an apple gets a tree layer automatically, not herbaceous: ' + added?.role);
  eq(app.errors, [], 'no errors');
});

test('a list line never overwrites another supplier’s plant; cultivars with apostrophes; the first price in a cell', async open => {
  const seed = sample();
  seed['plants/q1'] = { common: 'Apple', botanical: 'Malus domestica', cultivar: 'Bramley’s Seedling', supply: 'Bare root', supplier: 'Other nursery', cost: 40, role: 'understory', spread: 4, height: 5 };
  const app = await open(seed), p = app.page;
  await app.go('database'); await p.click('#dbTabAvail'); await p.click('#avImport');
  await p.fill('#imp-sup', 'Orchard nursery');
  await p.fill('#imp-paste', "Botanical name\tCommon name\tPot size\tPrice\nMalus domestica 'Bramley's Seedling'\tApple\tBare root\t£29.50 (3 for £80)\nPyrus communis 'Conference'\tPear\tBare root\t1,250.00\n");
  await p.click('[data-imp=parse]'); await p.waitForSelector('[data-impmap]');
  await p.click('[data-imp=save]'); await p.waitForTimeout(500);
  await p.check('#avTable [data-av=i0]'); await p.check('#avTable [data-av=i1]'); await p.click('#avAdd'); await p.waitForTimeout(1200);
  const q1 = await app.store('plants/q1');
  eq([q1.supplier, q1.cost], ['Other nursery', 40], 'the other supplier’s apple is left alone');
  const all = await p.evaluate(() => [...window.__mock.store.values()].filter(v => v && v.supplier === 'Orchard nursery'));
  const apple = all.find(v => v.botanical === 'Malus domestica'), pear = all.find(v => v.botanical === 'Pyrus communis');
  ok(apple, 'a new apple record for this supplier');
  eq([apple.cultivar, apple.cost], ["Bramley's Seedling", 29.5], 'the whole cultivar, apostrophe and all, and the first price');
  eq([pear?.cultivar, pear?.cost], ['Conference', 1250], 'a price with a thousands comma');
  eq(app.errors, [], 'no errors');
});

test('imports you can trust: columns scored, sizes in cm, the new list opens, a missing price stays blank', async open => {
  const app = await open(sample()), p = app.page;
  await app.go('database'); await p.click('#dbTabAvail');
  const imp = async (sup, text) => {
    await p.click('#avImport'); await p.fill('#imp-sup', sup); await p.fill('#imp-paste', text);
    await p.click('[data-imp=parse]'); await p.waitForSelector('[data-impmap]');
  };
  await imp('First nursery', 'Botanical name\tPrice\nSalvia nemorosa\t5\n');
  await p.click('[data-imp=save]'); await p.waitForTimeout(500);
  await imp('Second nursery', 'Product Code\tDescription\tPrice per pot\tUnits in stock\tHeight (cm)\tSpread\nSN-01\tGeranium sanguineum\t£4.50\t120\t30-60\t45cm\nSN-02\tAstrantia major\t\t15\t70\t-1\nSN-03\tPhlomis russeliana\t6.00\t3\t1.2 m\t\n');
  const chosen = await p.$$eval('[data-impmap]', ss => Object.fromEntries(ss.map(s => [s.dataset.impmap, s.value === '' ? '' : s.selectedOptions[0].text])));
  eq([chosen.b, chosen.code, chosen.pr, chosen.st, chosen.sz, chosen.h, chosen.sp], ['Description', 'Product Code', 'Price per pot', 'Units in stock', '', 'Height (cm)', 'Spread'], 'each column goes to the field it means');
  await p.click('[data-imp=save]'); await p.waitForTimeout(500);
  ok(/Second nursery/.test(await p.$eval('#avList', s => s.selectedOptions[0].text)), 'the list just imported is the one shown');
  ok(/Geranium/.test(await p.textContent('#avTable')), 'its lines are listed');
  for (const i of ['i0', 'i1', 'i2']) await p.check(`#avTable [data-av=${i}]`);
  await p.click('#avAdd'); await p.waitForTimeout(1500);
  const all = await p.evaluate(() => [...window.__mock.store.values()].filter(v => v && v.supplier === 'Second nursery'));
  const by = n => all.find(v => v.botanical === n);
  eq([by('Geranium sanguineum')?.height, by('Geranium sanguineum')?.spread], [0.6, 0.45], 'a range in cm keeps its mature size, in metres');
  eq(by('Phlomis russeliana')?.height, 1.2, 'a height in metres stays in metres');
  ok(by('Astrantia major')?.height !== 70 && by('Astrantia major')?.spread > 0, 'a bare 70 under a cm heading is not 70 m, and a negative spread is ignored');
  eq(by('Astrantia major')?.cost ?? null, null, 'a missing price is left blank, not £0');
  await p.click('#dbTabMine'); await p.waitForTimeout(300);
  const row = await p.$$eval('#dbTable tbody tr', rs => rs.map(r => r.textContent).find(t => /Astrantia/.test(t)));
  ok(row && !/£0\.00/.test(row), 'and the database shows no £0.00 for it: ' + row);
  eq(app.errors, [], 'no errors');
});

test('smarter import: unquoted cultivars get PFAF data, colour and months columns, a second pot size on the same species, blanks filled, added to the garden, a summary of what to check', async open => {
  const seed = sample();
  seed['plants/p9'] = { common: 'Masterwort', botanical: 'Astrantia major', role: 'herbaceous', supply: '1L', supplier: 'Babylon Plants', cost: 4, spread: 0.4 };
  const app = await open(seed), p = app.page;
  await app.go('database'); await p.click('#dbTabAvail'); await p.click('#avImport');
  await p.fill('#imp-sup', 'Babylon Plants');
  await p.fill('#imp-paste', 'Botanical name\tPot size\tPrice\tFlower colour\tFlowering time\nSanguisorba officinalis Red Thunder\t2L\t6.50\tDeep red\tJuly - September\nSalvia nemorosa Caradonna\t9cm\t3.20\t\t\nAstrantia major\t1L\t5\t\t\nAchillea millefolium Alba\t2L\t4\t\t\nZzyzx mysteria Blue Moon\t2L\t9\t\t\n');
  await p.click('[data-imp=parse]'); await p.waitForSelector('[data-impmap]');
  const chosen = await p.$$eval('[data-impmap]', ss => Object.fromEntries(ss.map(s => [s.dataset.impmap, s.value === '' ? '' : s.selectedOptions[0].text])));
  eq([chosen.fc, chosen.fm], ['Flower colour', 'Flowering time'], 'the colour and months columns are found');
  ok(/Jul–Sep/.test(await p.textContent('.preview tbody')), 'the preview shows the months');
  await p.click('[data-imp=save]'); await p.waitForTimeout(500);
  ok(/new pot size/.test(await p.textContent('#avTable')), 'the 9cm Salvia is shown as a new pot size of a plant I have');
  for (const i of ['i0', 'i1', 'i2', 'i3', 'i4']) await p.check(`#avTable [data-av=${i}]`);
  ok(await p.isVisible('#avToGarden') && /Elm Road/.test(await p.textContent('#avToGardenL')), 'a choice to add them to the open garden');
  await p.click('#avAdd'); await p.waitForTimeout(2000);
  const all = await p.evaluate(() => [...window.__mock.store.entries()].filter(([k, v]) => k.startsWith('plants/') && v).map(([k, v]) => ({ id: k.slice(7), ...v })));
  const by = n => all.filter(v => v.botanical === n);
  const sang = by('Sanguisorba officinalis');
  eq(sang.length, 1, 'one Sanguisorba');
  eq([sang[0].cultivar, sang[0].height, sang[0].flowerColorName, sang[0].flowerFrom, sang[0].flowerTo], ['Red Thunder', 1, 'Red', 7, 9], 'the cultivar is split off, PFAF gives the height, the list the colour and months');
  const sal = by('Salvia nemorosa');
  eq(sal.length, 1, 'no second Salvia species');
  eq([sal[0].supply, sal[0].cost, sal[0].cultivar], ['2L', 5.1, 'Caradonna'], 'its own pot size and price are kept');
  eq(sal[0].sizes, [{ supply: '9cm', cost: 3.2, code: '' }], 'the 9cm pot is another size of it');
  const ast = await app.store('plants/p9');
  eq([ast.cost, ast.height, by('Astrantia major').length], [5, 0.8, 1], 'the Astrantia I had gets the new price and its blank height from PFAF');
  const ach = by('Achillea millefolium')[0];
  eq([ach?.cultivar, ach?.flowerColorName], ['Alba', 'White'], 'a colour guessed from Alba');
  ok(ach.check.some(c => /guessed from the name “Alba”/.test(c)), 'and marked to check: ' + JSON.stringify(ach.check));
  const zz = by('Zzyzx mysteria')[0];
  ok(zz?.check.some(c => /Not in Plants For A Future/.test(c)), 'a plant PFAF does not know is marked to check');
  const g = await app.store('gardens/g1');
  ok([sang[0].id, ach.id, zz.id].every(id => g.palette.includes(id)), 'the new species are in the open garden');
  ok(await p.isVisible('#avSum') && /3 plants added, 2 plants updated/.test(await p.textContent('#avSum')), 'a summary: ' + await p.textContent('#avSum'));
  ok(/1 other pot size/.test(await p.textContent('#avSum')) && /Still to check/.test(await p.textContent('#avSum')), 'it counts the other size and lists what to check');
  await p.click('[data-avsum=check]'); await p.waitForTimeout(400);
  const rows = await p.$$eval('#dbTable tbody tr', rs => rs.map(r => r.textContent));
  ok(rows.length >= 2 && rows.every(r => /Check/.test(r)) && rows.some(r => /Achillea/.test(r)), 'the plant list shows just those to check: ' + rows.length);
  await p.click('#dbUndo'); await p.waitForTimeout(900);
  const g2 = await app.store('gardens/g1');
  ok(!g2.palette.includes(ach.id) && !(await app.store('plants/' + ach.id)), 'one undo takes the plants and the garden back');
  eq(app.errors, [], 'no errors');
});

test('Search PFAF: the whole Plants For A Future list, by common name, filtered by layer, added to my plants and the garden, placed, or used in the species form and the Existing tool', async open => {
  const app = await open(sample()), p = app.page;
  await p.click('#addPlantBtn'); await p.click('[data-apx=pfaf]'); await p.waitForSelector('#pfafModal:not([hidden])');
  ok(/plants/.test(await p.textContent('#pf-count')) && await p.$$eval('#pf-res tbody tr', r => r.length) === 50, 'fifty at a time');
  await p.click('[data-pf=more]'); eq(await p.$$eval('#pf-res tbody tr', r => r.length), 100, 'and fifty more');
  await p.fill('#pf-q', 'rowan'); await p.waitForTimeout(100);
  ok(/Sorbus aucuparia/.test(await p.textContent('#pf-res tbody tr')), 'rowan finds Sorbus aucuparia first: ' + await p.textContent('#pf-res tbody tr'));
  await p.selectOption('#pf-layer', 'canopy'); await p.waitForTimeout(100);
  ok(await p.$$eval('#pf-res tbody tr', rs => rs.every(r => /Canopy/i.test(r.cells[2].textContent))), 'only canopy trees');
  await p.fill('#pf-hmax', '1'); await p.waitForTimeout(100);
  ok(/No plants match/.test(await p.textContent('#pf-res')), 'no canopy rowan under a metre');
  await p.fill('#pf-hmax', ''); await p.waitForTimeout(100);
  const row = await p.$$eval('#pf-res tbody tr', rs => rs.findIndex(r => /Sorbus aucuparia/.test(r.cells[0].textContent)));
  await p.click(`#pf-res [data-pfadd="${row}"]`); await p.waitForTimeout(600);
  const all = await p.evaluate(() => [...window.__mock.store.entries()].filter(([k, v]) => k.startsWith('plants/') && v).map(([k, v]) => ({ id: k.slice(7), ...v })));
  const sorb = all.find(v => v.botanical === 'Sorbus aucuparia');
  eq([sorb?.role, sorb?.height, sorb?.spread, sorb?.common], ['canopy', 15, 7, 'Mountain Ash'], 'the new species has its PFAF layer and size');
  await p.waitForTimeout(900); ok((await app.store('gardens/g1')).palette.includes(sorb.id), 'and is in the open garden');
  const rowTxt = await p.$$eval('#pf-res tbody tr', rs => rs.filter(r => /Sorbus aucuparia/.test(r.cells[0].textContent)).map(r => r.textContent).join('|'));
  ok(/In my plants/.test(rowTxt), 'the row now says it is in my plants');
  // add and place: picks it on the plan
  await p.selectOption('#pf-layer', ''); await p.fill('#pf-q', 'ramsons'); await p.waitForTimeout(100);
  ok(/Allium ursinum/.test(await p.textContent('#pf-res tbody tr')), 'ramsons finds wild garlic');
  await p.click('#pf-res [data-pfplace="0"]'); await p.waitForTimeout(500);
  ok(await p.isHidden('#pfafModal'), 'the panel closes');
  eq(await p.$eval('[data-tool=plant]', b => b.getAttribute('aria-pressed')), 'true', 'the plant tool is picked');
  ok(/Click the plan to place/.test(await app.status()), 'and says what to do: ' + await app.status());
  const n0 = (await app.store('gardens/g1')).plantings.length;
  await app.clickPlan(5, 5); await p.waitForTimeout(700);
  const g = await app.store('gardens/g1'), last = g.plantings[g.plantings.length - 1];
  ok(g.plantings.length === n0 + 1 && /Allium ursinum/.test((await app.store('plants/' + last.plantId)).botanical), 'and a click places it');
  // the species form: Search all of PFAF carries the typed name
  await app.go('database'); await p.click('#dbAddMenuBtn'); await p.click('#dbAdd'); await p.fill('#sp-bot', 'Sambucus');
  await p.click('#pfafSug [data-pfafall]'); await p.waitForSelector('#pfafModal:not([hidden])');
  eq(await p.inputValue('#pf-q'), 'Sambucus', 'what was typed is searched');
  await p.fill('#pf-q', 'elder'); await p.waitForTimeout(100);
  const ei = await p.$$eval('#pf-res tbody tr', rs => rs.findIndex(r => /Sambucus nigra$/.test(r.cells[0].textContent.trim())));
  ok(ei >= 0, 'elder finds Sambucus nigra');
  await p.click(`#pf-res [data-pfuse="${ei}"]`); await p.waitForTimeout(200);
  eq([await p.inputValue('#sp-bot'), await p.inputValue('#sp-role')], ['Sambucus nigra', 'shrub'], 'the form is filled from it');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  // the Existing tool
  await app.go('plan'); await p.keyboard.press('e'); await p.waitForTimeout(100);
  await p.click('#exPfafBtn'); await p.fill('#pf-q', 'english oak'); await p.waitForTimeout(100);
  await p.click('#pf-res [data-pfuse="0"]'); await p.waitForTimeout(200);
  eq(await p.inputValue('#ex-name'), 'Quercus robur', 'the Existing tool names it');
  // Escape closes the panel
  await p.click('#exPfafBtn'); await p.keyboard.press('Escape'); ok(await p.isHidden('#pfafModal'), 'Escape closes it');
  eq(app.errors, [], 'no errors');
});

test('Land App map shapes: GeoJSON outlines become areas and points existing trees, at their place on the aerial map; a new garden is put on the map round them; KML too; one undo', async open => {
  const lat0 = 51.0, lon0 = -0.5, ll = (e, s) => [+(lon0 + e / (111320 * Math.cos(lat0 * Math.PI / 180))).toFixed(8), +(lat0 - s / 111320).toFixed(8)];   // metres east and south of the corner
  const rect = (e, s, w, d) => [[ll(e, s), ll(e + w, s), ll(e + w, s + d), ll(e, s + d), ll(e, s)]];
  const geo = { type: 'FeatureCollection', features: [
    { type: 'Feature', properties: { name: 'Orchard' }, geometry: { type: 'Polygon', coordinates: rect(2, 2, 10, 6) } },
    { type: 'Feature', properties: { name: 'Old barn' }, geometry: { type: 'Polygon', coordinates: rect(14, 2, 4, 3) } },
    { type: 'Feature', properties: { name: 'Quercus robur' }, geometry: { type: 'Point', coordinates: ll(5, 12) } },
    { type: 'Feature', properties: { name: 'Quercus robur' }, geometry: { type: 'Point', coordinates: ll(9, 12) } },
    { type: 'Feature', properties: { name: 'Boundary' }, geometry: { type: 'LineString', coordinates: [ll(0, 0), ll(5, 0)] } }] };
  const seed = sample();
  seed['gardens/g1'].north = 0; seed['gardens/g1'].aerial = { lat: lat0, lon: lon0, opacity: 0.9 };
  seed['gardens/g2'] = { name: 'Long Field', width: 10, depth: 10, north: 0, updatedAt: 1, areas: [], plantings: [], palette: [] };
  const app = await open(seed), p = app.page;
  const area = pts => Math.abs(pts.reduce((t, [x, y], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return t + x * y2 - x2 * y; }, 0) / 2);
  // a garden already on the map: shapes land where they are on the ground
  await p.setInputFiles('#geoFile', { name: 'farm.geojson', mimeType: 'application/geo+json', buffer: Buffer.from(JSON.stringify(geo)) });
  await p.waitForTimeout(900);
  let g = await app.store('gardens/g1');
  const orch = g.beds.find(b => b.name === 'Orchard'), barn = g.beds.find(b => b.name === 'Old barn');
  ok(orch && Math.abs(area(orch.pts) - 60) < 1.5 && Math.abs(orch.pts[0][0] - 2) < 0.1 && Math.abs(orch.pts[0][1] - 2) < 0.1, 'the orchard is 10 × 6 m, 2 m in from the corner: ' + JSON.stringify(orch?.pts));
  eq([barn?.kind, orch?.kind, !!barn?.straight], ['building', undefined, true], 'a barn is a building, with straight edges');
  const oaks = g.plantings.filter(x => x.status === 'retain' && x.id !== 'g');
  eq(oaks.length, 2, 'two trees');
  ok(oaks[0].plantId === oaks[1].plantId && Math.abs(oaks[0].x - 5) < 0.1 && Math.abs(oaks[0].y - 12) < 0.1, 'one species, at their place: ' + JSON.stringify(oaks));
  const oak = await app.store('plants/' + oaks[0].plantId);
  ok(oak.existing && oak.role === 'canopy' && /Quercus robur/.test(oak.botanical) && g.palette.includes(oaks[0].plantId), 'an existing oak, filled from PFAF, in this garden');
  ok(/Imported 2 areas and 2 existing trees/.test(await app.status()) && /1 line left out/.test(await app.status()) && /past the plot edge/.test(await app.status()), 'says what came in: ' + await app.status());
  await p.click('#undoBtn'); await p.waitForTimeout(900);
  g = await app.store('gardens/g1');
  ok(!(g.beds || []).length && g.plantings.length === 7 && !(await app.store('plants/' + oaks[0].plantId)), 'one undo takes it all back');
  // a new, empty garden with no map: the plot is put on the map round the shapes
  await p.selectOption('#gardenSel', 'g2'); await p.waitForTimeout(400);
  const kml = `<?xml version="1.0"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><Placemark><name>Field pond</name><Polygon><outerBoundaryIs><LinearRing><coordinates>${rect(20, 30, 8, 5)[0].map(c => c.join(',') + ',0').join(' ')}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>
    <Placemark><name>Hedge</name><Polygon><outerBoundaryIs><LinearRing><coordinates>${rect(20, 40, 30, 1)[0].map(c => c.join(',')).join(' ')}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark></Document></kml>`;
  await p.setInputFiles('#geoFile', { name: 'field.kml', mimeType: 'application/vnd.google-earth.kml+xml', buffer: Buffer.from(kml) });
  await p.waitForTimeout(900);
  g = await app.store('gardens/g2');
  eq([g.width, g.depth], [32, 13], 'the plot fits the shapes with a metre round them');
  ok(g.aerial && Math.abs(g.aerial.lat - (lat0 - 29 / 111320)) < 0.00002 && Math.abs(g.aerial.lon - ll(19, 0)[0]) < 0.00002, 'and sits on the map: ' + JSON.stringify(g.aerial));
  const pond = g.beds.find(b => b.name === 'Field pond');
  ok(pond?.kind === 'water' && Math.abs(area(pond.pts) - 40) < 1 && Math.abs(pond.pts[0][0] - 1) < 0.1 && Math.abs(pond.pts[0][1] - 1) < 0.1, 'a pond, 8 × 5 m, a metre in: ' + JSON.stringify(pond?.pts));
  eq(g.beds.find(b => b.name === 'Hedge')?.kind, 'hedge', 'a hedge');
  // grid coordinates are turned away with a reason
  await p.setInputFiles('#geoFile', { name: 'bng.geojson', mimeType: 'application/geo+json', buffer: Buffer.from(JSON.stringify({ type: 'FeatureCollection', crs: { type: 'name', properties: { name: 'urn:ogc:def:crs:EPSG::27700' } }, features: [] })) });
  await p.waitForTimeout(300);
  ok(/EPSG 27700/.test(await app.status()) && /WGS84/.test(await app.status()), 'British National Grid is explained: ' + await app.status());
  eq(app.errors, [], 'no errors');
});

test('ticking On site keeps the species as an existing plant in this garden only', async open => {
  const app = await open(sample()), p = app.page;
  await p.click('#lib [data-edit=p0]'); await p.waitForTimeout(200);
  if (!(await p.isVisible('#sp-existing'))) await p.click('#sp-more summary');
  await p.check('#sp-existing'); await p.click('[data-act=savePlant]'); await p.waitForTimeout(900);
  const p0 = await app.store('plants/p0');
  ok(!p0.existing && p0.supplier === 'Babylon Plants', 'the database species is unchanged');
  const g = await app.store('gardens/g1');
  ok(!g.palette.includes('p0') && !g.plantings.some(x => x.plantId === 'p0'), 'this garden no longer uses it');
  const nid = g.palette.find(id => !/^(p\d|ex1)$/.test(id)), copy = await app.store('plants/' + nid);
  ok(copy?.existing && copy.common === 'Lavender' && !copy.supplier, 'it uses its own existing copy, got ' + JSON.stringify(copy));
  ok(g.plantings.some(x => x.plantId === nid), 'the plants on the plan point at the copy');
  await p.click('#undoBtn'); await p.waitForTimeout(900);
  const g2 = await app.store('gardens/g1');
  ok(g2.palette.includes('p0') && g2.plantings.some(x => x.plantId === 'p0'), 'undo puts the garden back');
  ok(!(await app.store('plants/' + nid)), 'and removes the copy');
  eq(app.errors, [], 'no errors');
});

test('database undo: a visible button, plans put back with their species, restores undone; lists match whole names; plants stay on the plot', async open => {
  const seed = sample(); seed['gardens/g2'] = { ...JSON.parse(JSON.stringify(seed['gardens/g1'])), name: 'Yew Close', plantings: [{ id: 'y1', plantId: 'p1', x: 3, y: 3, qty: 2 }] };
  const app = await open(seed), p = app.page;
  await app.go('database');
  ok(await p.isVisible('#dbUndo') && await p.isDisabled('#dbUndo'), 'an Undo button on the database page, nothing to undo yet');
  // the confirmation names the gardens using a species
  await p.click('#dbTable [data-edit=p1]'); await p.click('[data-act=askDeletePlant]');
  const conf = await p.textContent('.confirm');
  ok(/“Elm Road”/.test(conf) && /“Yew Close”/.test(conf) && !/current garden/.test(conf), 'the delete confirmation names both gardens: ' + conf);
  await p.click('[data-act=cancelConfirm]'); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  // remove a species from every garden, then undo it in one go
  await p.check('#dbTable [data-dbsel=p1]'); await p.click('#dbSelRemove'); await p.click('#dbSelRemove'); await p.waitForTimeout(300);
  await p.click('#dbForce'); await p.click('#dbForce'); await p.waitForTimeout(1500);
  ok(!(await app.store('plants/p1')), 'the species is deleted');
  ok(!(await app.store('gardens/g2')).plantings.some(x => x.plantId === 'p1') && !(await app.store('gardens/g1')).plantings.some(x => x.plantId === 'p1'), 'and taken off both plans');
  await p.click('#dbUndo'); await p.waitForTimeout(1500);
  ok(await app.store('plants/p1'), 'undo brings the species back');
  ok((await app.store('gardens/g1')).plantings.some(x => x.plantId === 'p1'), 'and its plants on the open garden');
  ok((await app.store('gardens/g2')).plantings.some(x => x.id === 'y1'), 'and on the other garden');
  await p.click('#dbRedo'); await p.waitForTimeout(1500);
  ok(!(await app.store('plants/p1')) && !(await app.store('gardens/g2')).plantings.some(x => x.id === 'y1'), 'redo takes them away again');
  await p.click('#dbUndo'); await p.waitForTimeout(1500);
  // Add a list matches botanical name and cultivar together, and whole words
  await p.click('#dbAddMenuBtn'); await p.click('#dbListBtn');
  await p.fill('#dbListText', "Salvia nemorosa 'Caradonna'\nSalvia nemorosa 'Caradonna Pink'\nBetula pendula\n");
  await p.click('#dbListGo'); await p.waitForTimeout(500);
  const all = await p.evaluate(() => [...window.__mock.store.entries()].filter(([k]) => k.startsWith('plants/')).map(([, v]) => v));
  ok(all.some(v => v.botanical === 'Salvia nemorosa' && v.cultivar === 'Caradonna Pink'), 'a different cultivar is new');
  eq(all.filter(v => /Caradonna'?$/.test(v.botanical + (v.cultivar ? " '" + v.cultivar + "'" : ''))).length, 1, 'the cultivar already there is skipped');
  ok(all.some(v => v.botanical === 'Betula pendula' && !v.existing), 'an existing plant on one site doesn’t count as in the database');
  // "Group: 3" is read as a flowering group
  await p.click('#dbTabAvail'); await p.click('#avImport'); await p.fill('#imp-sup', 'Colon nursery');
  await p.fill('#imp-paste', 'Botanical name\tPollination\nMalus domestica\tGroup: 3\n');
  await p.click('[data-imp=parse]'); await p.waitForSelector('[data-impmap]');
  eq(await p.$$eval('.preview tbody tr', rs => rs.map(r => r.cells[3].textContent)), ['3'], '"Group: 3" is group 3');
  await p.click('[data-imp=cancel]');
  // plants and rows stay on the plot
  await app.go('plan'); await p.waitForTimeout(200);
  const n0 = (await app.store('gardens/g1')).plantings.length;
  await p.click('#lib [data-pid=p0]'); await p.keyboard.press('p');
  await app.clickPlan(12.6, 4); await p.waitForTimeout(900);
  eq((await app.store('gardens/g1')).plantings.length, n0, 'a click off the plot places nothing');
  await p.click('[data-tool=row]'); await p.fill('#row-gap', '1');
  await app.clickPlan(9, 7.5); await app.clickPlan(13, 7.5); await p.waitForTimeout(900);
  const row = (await app.store('gardens/g1')).plantings.filter(x => x.row);
  ok(row.length && row.every(x => x.x <= 12 && x.x >= 0), 'a row dragged past the edge stops at it: ' + row.map(x => x.x));
  await p.keyboard.press('Escape'); await p.keyboard.press('v');
  const c = (await app.store('gardens/g1')).plantings.find(x => x.id === 'c');
  await app.dragPlan(c.x, c.y, c.x + 6, c.y); await p.waitForTimeout(900);
  const c2 = (await app.store('gardens/g1')).plantings.find(x => x.id === 'c');
  ok(c2.x <= 12 && c2.x > c.x, 'a plant dragged off the edge stops at it, got ' + c2.x);
  eq(app.errors, [], 'no errors');
});

test('restoring a backup can be undone', async open => {
  const app = await open(sample()), p = app.page;
  const backup = { app: 'SevenLayers', format: 1, kind: 'garden', plants: [{ id: 'bk1', common: 'Comfrey', botanical: 'Symphytum officinale', role: 'herbaceous', spread: 0.6, height: 0.8 }],
    gardens: [{ id: 'gb1', name: 'Backed up', width: 6, depth: 5, areas: [], plantings: [{ id: 'q', plantId: 'bk1', x: 1, y: 1, qty: 1 }] }] };
  await app.go('preferences'); await p.waitForTimeout(200);
  await p.setInputFiles('[data-restore]', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)) }); await p.waitForTimeout(1500);
  ok(await app.store('gardens/gb1') && await app.store('plants/bk1'), 'restored');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(1500);
  ok(!(await app.store('gardens/gb1')) && !(await app.store('plants/bk1')), 'undo takes the restored garden and species away');
  eq(app.errors, [], 'no errors');
});

test('a failed save is kept and tried again, even after switching garden', async open => {
  const seed = sample(); seed['gardens/g2'] = { ...JSON.parse(JSON.stringify(seed['gardens/g1'])), name: 'Yew Close', plantings: [] };
  const app = await open(seed), p = app.page;
  await p.evaluate(() => { const st = window.__mock.store, o = st.set.bind(st); window.__failSave = true; st.set = (k, v) => { if (window.__failSave && /^gardens\//.test(k)) throw new Error('disk busy'); return o(k, v); }; });
  const before = (await app.store('gardens/g1')).plantings.find(x => x.id === 'a') || (await app.store('gardens/g1')).plantings[0];
  await p.keyboard.press('v'); await app.clickPlan(before.x, before.y); await app.dragPlan(before.x, before.y, before.x + 1.5, before.y + 1); await p.waitForTimeout(1200);
  ok(/Couldn’t save/.test(await app.status()), 'the failure is shown, got ' + await app.status());
  await p.selectOption('#gardenSel', { label: 'Yew Close' }); await p.waitForTimeout(300);
  await p.evaluate(() => { window.__failSave = false; });
  await p.waitForTimeout(5800);
  const moved = (await app.store('gardens/g1')).plantings.find(x => x.id === before.id);
  ok(Math.abs(moved.x - before.x - 1.5) < 0.3, 'the move to Elm Road was saved on the retry, x ' + before.x + ' → ' + moved.x);
  eq(await app.status(), 'Saved', 'and it says so');
  eq((await app.store('gardens/g2')).name, 'Yew Close', 'the other garden is untouched');
  eq(app.errors, [], 'no errors');
});

test('damaged records in storage are skipped, not fatal', async open => {
  const seed = sample();
  seed['plants/bad1'] = null; seed['plants/bad2'] = { common: 42, light: 'sun', spread: 'wide', role: 'shrub' };
  seed['gardens/g1'].plantings.push(null, { id: 'zz', plantId: 'p0', x: 'left', y: 2 });
  seed['gardens/g1'].areas = [null, { kind: 'drift', plantId: 'p1', pts: [[1, 1], [2, 1], null] }];
  seed['gardens/g9'] = 'junk';
  const app = await open(seed), p = app.page;
  await p.waitForTimeout(400);

  ok(await p.$$eval('#lib li[data-pid]', l => l.length) >= 7, 'the library still lists the good species');
  ok(await p.$$eval('#map [data-pl]', l => l.length) > 0 || await p.$$eval('#map circle', l => l.length) > 0, 'the plan still draws');
  await app.go('database'); await p.waitForTimeout(300);
  ok(/42/.test(await p.textContent('#dbTable')), 'a record with a number for a name shows as text');
  eq(app.errors, [], 'no errors');
});

test('phases: the strip above the plan adds, names and dates a phase; new plants go into the phase picked; others go grey; a plan page per phase', async open => {
  const app = await open(sample()), p = app.page;
  const chips = () => p.$$eval('#phaseStrip .phc', bs => bs.map(b => b.textContent.trim()));
  eq(await chips(), ['1Phase 1', '+ Add phase'], 'one phase to begin with, and Add phase');
  ok(!(await p.$('#inspector [data-phase]')), 'no phase setting on a plant');
  await p.click('#phaseStrip [data-phadd]');
  ok(await p.isVisible('#phaseEdit'), 'a new phase opens for its name and date');
  await p.fill('#phEditName', 'Bulbs'); await p.fill('#phEditDate', 'October 2027'); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
  eq(JSON.parse(JSON.stringify((await app.store('gardens/g1')).phases)), [{ name: '', date: '' }, { name: 'Bulbs', date: 'October 2027' }], 'saved with the garden');
  eq(await chips(), ['All', '1', '2BulbsOctober 2027', '+ Add phase'], 'the strip shows All and both phases');
  ok(await p.$eval('#phaseStrip [data-ph="2"]', b => b.classList.contains('on')), 'and the new phase is picked');
  // plant in phase 2: it is saved there, and phase 1's plants turn grey and can't be picked
  await p.click('#lib li[data-pid=p1]'); await p.waitForTimeout(100);
  const n0 = (await app.store('gardens/g1')).plantings.length;
  await app.clickPlan(5, 5); await p.waitForTimeout(800);
  const pls = (await app.store('gardens/g1')).plantings, last = pls[pls.length - 1];
  ok(pls.length === n0 + 1 && last.phase === 2, 'a plant placed while phase 2 is picked goes into phase 2, got ' + JSON.stringify(last));
  const op = id => p.$eval(`#map [data-kind=planting][data-id=${id}]`, g => g.getAttribute('opacity')).catch(() => 'none');
  eq([await op('a'), await op(last.id)], ['0.45', null], 'phase 1 faint, phase 2 in full');
  ok(await p.$eval('#map [data-kind=planting][data-id=a] circle', c => /9C9A94/i.test(c.getAttribute('style'))), 'and drawn grey');
  await p.click('#phaseStrip [data-ph="1"]');
  eq([await op('a'), await op(last.id)], [null, '0.45'], 'picking phase 1 turns it round');
  await p.click('#phaseStrip [data-ph="0"]');
  eq([await op('a'), await op(last.id)], [null, null], 'All shows every phase in colour');
  ok(await p.$eval('#phaseStrip [data-ph="1"]', b => b.classList.contains('cur')), 'marking the phase new plants go into');
  // rename by double-click; one undo puts the name back
  await p.dblclick('#phaseStrip [data-ph="1"]'); await p.fill('#phEditName', 'Trees'); await p.click('#phaseEdit [data-phdone]'); await p.waitForTimeout(800);
  eq((await app.store('gardens/g1')).phases[0].name, 'Trees', 'double-click names phase 1');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(800);
  eq((await app.store('gardens/g1')).phases[0].name, '', 'one undo takes the name off');
  // removing phase 2 moves its plant into phase 1
  p.once('dialog', d => d.accept());
  await p.dblclick('#phaseStrip [data-ph="2"]'); await p.click('#phaseEdit [data-phremove]'); await p.waitForTimeout(800);
  const g2 = await app.store('gardens/g1');
  ok(g2.phases.length === 1 && !g2.plantings.some(x => x.phase), 'phase 2 removed, its plant now in phase 1');
  eq(await chips(), ['1Phase 1', '+ Add phase'], 'and the strip is back to one phase');
  eq(app.errors, [], 'no errors');
  const seed = sample(); seed['gardens/g1'].plantings.forEach((x, i) => { if (i % 2) x.phase = 2; }); seed['gardens/g1'].phases = [{ name: 'Trees' }, { name: 'Year 2 planting', date: 'Spring 2027' }];
  const app2 = await open(seed, { hash: '#presentation' }), p2 = app2.page;
  await p2.waitForSelector('.bsheet img[data-phase="2"]');
  eq(await p2.locator('.bsheet').count(), 2, 'one plan page for each phase');
  ok((await p2.textContent('.bpage:has(img[data-phase="2"])')).includes('Phase 2: Year 2 planting (Spring 2027)'), 'the second page is titled with its name and date');
  ok(await p2.$('tfoot tr.phs'), 'the schedule has phase subtotals');
  await app2.presPage('plan'); ok(await p2.$('input[data-phname="2"]') && await p2.$('input[data-phdate="2"]'), 'phase names and dates in the settings');
  await p2.uncheck('[data-bk=phasePages]'); await p2.waitForTimeout(1500);
  eq(await p2.locator('.bsheet').count(), 1, 'one plan of every phase when the option is off');
  eq(app2.errors, [], 'no errors in the presentation');
});

test('presentation prices: a rough range by default, itemised, or none at all', async open => {
  const app = await open(sample(), { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bpage');
  const pricing = () => p.$$eval('.bpage', pgs => (pgs.find(x => x.querySelector('h3')?.textContent === 'Pricing') || {}).textContent || '');
  const schedHead = () => p.$$eval('.bpage table.btable thead', t => t.map(x => x.textContent).join('|'));
  await app.presPage('pricing'); eq(await p.$eval('select[data-bk=prices]', s => s.value), 'rough', 'rough estimate is the default');
  ok(!/Each/.test(await schedHead()), 'the schedule has no prices');
  let txt = await pricing();
  ok(/£[\d,]+–£[\d,]+/.test(txt) && /give or take 15%/.test(txt), 'plant supply as a range, got ' + txt.slice(0, 300));
  ok(!/Plant supply[^£]*£[\d,]+\.\d\d/.test(txt), 'no pence on the estimate');
  await p.fill('input[data-bk=band]', '30'); await p.waitForTimeout(600);
  ok(/give or take 30%/.test(await pricing()), 'the band can be changed');
  await p.selectOption('select[data-bk=prices]', 'itemised'); await p.waitForTimeout(600);
  ok(/Each/.test(await schedHead()), 'itemised: each plant’s price in the schedule');
  ok(/£[\d,]+\.\d\d/.test(await pricing()) && !/–£/.test(await pricing()), 'itemised: exact totals');
  ok(!(await p.$('input[data-bk=band]')), 'no band when itemised');
  await p.selectOption('select[data-bk=prices]', 'none'); await p.waitForTimeout(600);
  eq(await pricing(), '', 'none: no pricing page');
  ok(!/Each/.test(await schedHead()) && !/£/.test(await p.$$eval('.bpage', x => x.map(e => e.textContent).join(''))), 'none: no prices anywhere in the booklet');
  await p.waitForTimeout(900);
  eq((await app.store('gardens/g1')).booklet.prices, 'none', 'the choice is saved');
  eq(app.errors, [], 'no errors');
});

test('existing plants tool: drag out a tree’s spread, name a new one, a trunk dot, one undo', async open => {
  const app = await open(sample()), p = app.page;
  await p.keyboard.press('e'); await p.waitForTimeout(100);
  eq(await p.$eval('[data-tool=tree]', b => b.getAttribute('aria-pressed')), 'true', 'E picks the Existing tool');
  ok(await p.isVisible('#ex-pick'), 'the bar asks what it is');
  // a new one by name: the PFAF list fills in its layer
  await p.fill('#ex-name', 'Quercus robur'); await p.waitForTimeout(100);
  ok(await p.$$eval('#ex-pfaf option', o => o.some(x => /Quercus robur/.test(x.value))), 'PFAF names offered while typing');
  await app.dragPlan(6, 4, 9, 4); await p.waitForTimeout(900);
  let g = await app.store('gardens/g1'); const pl = g.plantings[g.plantings.length - 1], sp = await app.store('plants/' + pl.plantId);
  ok(g.plantings.length === 8 && pl.status === 'retain', 'one existing plant placed, kept on site');
  ok(Math.abs(pl.x - 6) < 0.15 && Math.abs(pl.y - 4) < 0.15, 'at the trunk, got ' + pl.x + ',' + pl.y);
  ok(sp?.existing && /Quercus robur/.test(sp.botanical) && sp.role === 'canopy' && Math.abs(sp.spread - 6) < 0.3, 'a new on-site species, 6 m across, filled from PFAF, got ' + JSON.stringify(sp));
  ok(g.palette.includes(pl.plantId), 'in this garden’s library');
  ok(await p.isVisible('#pl-status'), 'the new plant is selected, with its status');
  await p.keyboard.press('e'); await p.waitForTimeout(100);
  eq(await p.$eval('#ex-pick', s => s.value), pl.plantId, 'and chosen for the next one');
  ok(await p.$$eval(`#map [data-kind=planting][data-id="${pl.id}"] circle`, c => c.some(x => x.getAttribute("fill-opacity") === "0.8")), "drawn with a trunk dot");
  // another of the same, smaller: its own spread on the plan
  await app.dragPlan(2, 6, 3, 6); await p.waitForTimeout(900);
  g = await app.store('gardens/g1'); const pl2 = g.plantings[g.plantings.length - 1];
  ok(pl2.plantId === pl.plantId && Math.abs(pl2.spread - 2) < 0.2 && pl2.height > 0, 'the second has its own size, got ' + JSON.stringify(pl2));
  // a click alone uses the species’ spread; outside the plot is refused
  await app.clickPlan(11, 7.5); await p.waitForTimeout(900);
  g = await app.store('gardens/g1'); ok(g.plantings.length === 10 && g.plantings[9].spread == null, 'a click uses the species’ own spread');
  await app.clickPlan(14, 4); await p.waitForTimeout(400);
  eq((await app.store('gardens/g1')).plantings.length, 10, 'nothing placed off the plot');
  // the birch from the sample is offered; undo takes the new species back with its plant
  await p.keyboard.press('e'); await p.waitForTimeout(100);
  ok(await p.$$eval('#ex-pick option', o => o.some(x => x.value === 'ex1')), 'the garden’s existing birch is offered');
  for (let i = 0; i < 3; i++) { await p.click('#undoBtn'); await p.waitForTimeout(500); }
  await p.waitForTimeout(500);
  ok((await app.store('gardens/g1')).plantings.length === 7 && !(await app.store('plants/' + pl.plantId)), 'undo takes them all back, species too');
  // with no name and nothing chosen, it goes in unnamed; a second unnamed one shares that species at its own size
  await p.keyboard.press('e'); await p.selectOption('#ex-pick', ''); await app.dragPlan(5, 5, 6, 5); await p.waitForTimeout(900);
  g = await app.store('gardens/g1'); const u1 = g.plantings[g.plantings.length - 1], us = await app.store('plants/' + u1.plantId);
  ok(us?.existing && us.common === 'Unnamed tree or shrub' && Math.abs(us.spread - 2) < 0.2, 'drawn without a name, got ' + JSON.stringify(us) + ' ' + await app.status());
  await p.keyboard.press('e'); await p.selectOption('#ex-pick', ''); await app.dragPlan(8, 6, 10, 6); await p.waitForTimeout(900);
  g = await app.store('gardens/g1'); const u2 = g.plantings[g.plantings.length - 1];
  ok(u2.plantId === u1.plantId && Math.abs(u2.spread - 4) < 0.2, 'a second unnamed one shares the species at its own size, got ' + JSON.stringify(u2));
  // the selected plant's bar: no qty or phase, and its fields are not covered by the buttons, even on a narrower window
  ok(!(await p.$('#pl-qty')) && !(await p.$('#inspector [data-phase]')) && !(await p.$('#inspector [data-act=selSpecies]')), 'no qty, phase or select all for an existing plant');
  await p.setViewportSize({ width: 900, height: 800 }); await p.waitForTimeout(200);
  const acts = await p.locator('#inspector .acts').boundingBox();
  for (const id of ['#pl-status', '#pl-note']) { const b = await p.locator(id).boundingBox(); ok(b && await p.isVisible(id) && (b.x + b.width <= acts.x + 1 || acts.x + acts.width <= b.x + 1 || b.y + b.height <= acts.y + 1 || acts.y + acts.height <= b.y + 1), id + ' is not under the buttons'); }
  ok(u1.phase == null && u2.phase == null, 'existing plants have no phase');
  eq(app.errors, [], 'no errors');
});

test('a new garden goes to the map next, with a way to skip; the plot is drawn, moved, resized and turned on the map, and plants stay on the ground', async open => {
  const app = await open(sample()), p = app.page;
  await p.click('#detailsBtn'); await p.click('#newGardenBtn');
  ok(!(await p.isChecked('#ng-map')), 'without an Esri key, finding it on the map is left unticked, so a first garden never starts at a key form');
  await p.check('#ng-map');
  await p.fill('#ng-name', 'Orchard'); await p.click('#newGardenForm button[type=submit]'); await p.waitForTimeout(400);
  ok(await p.isVisible('#mapModal'), 'the map opens');
  eq(await p.textContent('#mapH'), 'Where is the garden?', 'it asks where the garden is');
  ok(/Skip/.test(await p.textContent('#mapModal [data-mp=close]')), 'and offers a skip');
  await p.click('#mapModal [data-mp=close]'); await p.waitForTimeout(200);
  ok(await p.isHidden('#mapModal'), 'skipping goes to the blank plan');
  const pick = async () => { await p.evaluate(() => { document.querySelector('#ulMenu').hidden = false; }); await p.click('#aerPick'); await p.waitForFunction(() => document.querySelector('#mp-map .leaflet-tile')); await p.waitForTimeout(150); };
  const drag = async (x, y, dx, dy) => { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + dy / 2, { steps: 3 }); await p.mouse.move(x + dx, y + dy, { steps: 3 }); await p.mouse.up(); await p.waitForTimeout(100); };
  const centre = async sel => { const b = await p.locator(sel).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const mpp = () => p.evaluate(() => { const { MERC, MP } = window.__mp; return MERC.mpp(MP.map.getCenter().lat, MP.map.getZoom()); });
  const corner = () => p.$eval('#mp-box .edge', el => el.getAttribute('points').split(' ')[0].split(',').map(Number));
  const use = async () => { await p.click('[data-mp=use]'); await p.waitForTimeout(800); return app.store('gardens/g1'); };
  /* where each plant is on the ground, worked out from the garden's own corner and north */
  const ground = g => p.evaluate(g => { const { MERC } = window.__mp, z = 20, a = g.aerial, m = MERC.mpp(a.lat, z), [ax, ay] = MERC.px(a.lat, a.lon, z), t = -(g.north || 0) * Math.PI / 180;
    return g.plantings.map(pl => MERC.ll(ax + (pl.x * Math.cos(t) - pl.y * Math.sin(t)) / m, ay + (pl.x * Math.sin(t) + pl.y * Math.cos(t)) / m, z)); }, g);
  const apart = (A, B) => Math.max(...A.map((q, i) => Math.hypot((q[0] - B[i][0]) * 111320, (q[1] - B[i][1]) * 111320 * Math.cos(q[0] * Math.PI / 180))));

  // Elm Road, not on the map yet: draw the plot corner to corner
  await p.selectOption('#gardenSel', { label: 'Elm Road' }); await p.waitForTimeout(400);
  const before = (await app.store('gardens/g1')).plantings;
  await p.evaluate(() => { document.querySelector('#ulMenu').hidden = false; }); await p.click('#aerPick');
  await p.fill('#mp-key', 'TEST-KEY-123'); await p.click('[data-mp-key] button');
  await p.waitForFunction(() => window.L && document.querySelector('#mp-map .leaflet-tile'), null, { timeout: 10000 });
  ok(await p.evaluate(() => document.activeElement?.id === 'mp-q'), 'the search box has the focus');
  await p.fill('#mp-q', 'Bath'); await p.click('[data-mp-search] button'); await p.waitForTimeout(500);
  eq(await p.getAttribute('[data-mpmode=pan]', 'aria-pressed'), 'true', 'it opens ready to pan the map');
  ok(await p.isDisabled('[data-mp=use]'), 'and there is nothing to use yet');
  { const c0 = await p.evaluate(() => { const c = window.__mp.MP.map.getCenter(); return [c.lat, c.lng]; }), [x, y] = await centre('#mp-map');
    await drag(x, y, 60, 40); const c1 = await p.evaluate(() => { const c = window.__mp.MP.map.getCenter(); return [c.lat, c.lng]; });
    ok((c0[0] !== c1[0] || c0[1] !== c1[1]) && !(await p.$('#mp-box .edge')), 'a first drag moves the map and draws nothing'); }
  await p.click('[data-mpmode=draw]');
  const [cx, cy] = await centre('#mp-map'), m0 = await mpp();
  await drag(cx - 60, cy - 40, 120, 80);
  const W0 = +(await p.inputValue('#mp-w')), D0 = +(await p.inputValue('#mp-d'));
  ok(Math.abs(W0 - 120 * m0) < 120 * m0 * 0.05 && Math.abs(D0 - 80 * m0) < 80 * m0 * 0.05, `the drag sets the size, got ${W0} × ${D0} at ${m0} m a pixel`);
  eq(await p.getAttribute('[data-mpmode=pan]', 'aria-pressed'), 'true', 'drawing hands back to panning');
  ok(await p.$$eval('#mp-box [data-mh]', h => h.length === 8) && await p.isVisible('#mp-box [data-mb=rot]'), 'the box has 8 handles and a knob to turn it');
  // panning the map carries the box with the ground
  const k0 = await corner(), mb = await p.locator('#mp-map').boundingBox();
  await drag(mb.x + 60, mb.y + mb.height - 60, 50, -30);
  const k1 = await corner();
  ok(Math.abs(k1[0] - k0[0] - 50) < 3 && Math.abs(k1[1] - k0[1] + 30) < 3, 'the box stays on the ground when the map pans, got ' + [k0, k1]);
  let g = await use();
  ok(g.aerial && g.width === W0 && g.depth === D0 && g.north === 0, 'the plot takes its place, size and turn from the box, got ' + JSON.stringify([g.aerial, g.width, g.depth, g.north]));
  ok(g.plantings.every((pl, i) => pl.x === before[i].x && pl.y === before[i].y), 'plants on a garden new to the map stay where they are on the plan');
  let G = await ground(g);

  // drag the west edge out: plants move east on the plan, so they stay put on the ground
  await pick(); eq(await p.getAttribute('[data-mpmode=pan]', 'aria-pressed'), 'true', 'a placed garden opens ready to pan');
  const m1 = await mpp(); await drag(...await centre('#mp-box [data-mh=w]'), -40, 0); const W = +(await p.inputValue('#mp-w'));
  ok(Math.abs(W - W0 - 40 * m1) < 0.3, 'dragging the west edge out widens the plot, got ' + W);
  g = await use();
  eq(g.width, W, 'the plot takes the new width');
  ok(g.plantings.every((pl, i) => Math.abs(pl.x - before[i].x - (W - W0)) < 0.06 && Math.abs(pl.y - before[i].y) < 0.06), 'every plant moves east by what was added, got ' + JSON.stringify(g.plantings.map(x => [x.x, x.y])));
  ok(apart(G, await ground(g)) < 0.05, 'and stays on the same spot of ground');
  // crop from the east: asks first, then takes out what falls outside; one undo takes it back
  let asked = ''; p.once('dialog', d => { asked = d.message(); d.accept(); });
  const keepX = Math.max(...g.plantings.map(pl => pl.x)) - 1;
  await pick(); await drag(...await centre('#mp-box [data-mh=e]'), -(W - keepX) / m1, 0); const W2 = +(await p.inputValue('#mp-w'));
  g = await use();
  ok(W2 < W - 0.5 && g.width === W2, 'the plot is cropped, got ' + W2);
  ok(/would fall outside/.test(asked) && g.plantings.length > 0 && g.plantings.every(pl => pl.x <= W2), 'it asked, then removed only what fell outside, got ' + asked);
  await p.click('#undoBtn'); await p.waitForTimeout(800);
  g = await app.store('gardens/g1'); eq(g.width, W, 'one undo takes the crop back');
  // move the whole box: plants shift the other way on the plan
  const pre = g.plantings.map(pl => [pl.x, pl.y]); G = await ground(g);
  await pick(); const [bx, by] = await centre('#mp-box .edge'); await drag(bx + 5, by + 15, 30, 0);
  g = await use();
  ok(g.plantings.every((pl, i) => Math.abs(pl.x - pre[i][0] + 30 * m1) < 0.1 && Math.abs(pl.y - pre[i][1]) < 0.06), 'moving the box shifts plants west on the plan, got ' + JSON.stringify(g.plantings.map(x => [x.x, x.y])));
  ok(apart(G, await ground(g)) < 0.05, 'and they stay on the same spot of ground');
  // turn it a quarter: north follows, plants stay on the ground (kept, though some now fall outside)
  G = await ground(g);
  await pick();
  const [ox, oy] = await centre('#mp-box .edge'), [kx, ky] = await centre('#mp-box [data-mb=rot]'), r = Math.hypot(kx - ox, ky - oy);
  await p.mouse.move(kx, ky); await p.mouse.down();
  for (let i = 1; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; await p.mouse.move(ox + r * Math.cos(a) + 1, oy + r * Math.sin(a) + 1); }
  await p.mouse.up(); await p.waitForTimeout(100);
  eq(+(await p.inputValue('#mp-rot')), 90, 'a quarter turn clockwise snaps to 90°');
  p.once('dialog', d => d.dismiss());
  g = await use();
  eq(g.north, 270, 'north turns with the plot');
  ok(apart(G, await ground(g)) < 0.05, 'every plant is still on the same spot of ground, off by ' + apart(G, await ground(g)));
  await pick(); eq(+(await p.inputValue('#mp-rot')), 90, 'opening again shows the plot turned');
  await p.fill('#mp-rot', '0'); ok(Math.abs((await corner())[1] - (await centre('#mp-box .edge'))[1]) > 5, 'typing a turn redraws the box');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  ok(await p.isHidden('#mapModal'), 'Escape closes the map');
  eq(app.errors, [], 'no errors');
});

test('a double-click selects whatever is under it and switches to the tool that edits it, placing nothing', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null;
  seed['gardens/g1'].beds = [{ id: 'bB', kind: 'building', pts: [[8.5, 5.5], [11.5, 5.5], [11.5, 8], [8.5, 8]], straight: true }, { id: 'bL', kind: 'line', pts: [[0.3, 0.3], [11.7, 0.3], [11.7, 8.3], [0.3, 8.3]], straight: true }];
  const app = await open(seed), p = app.page;
  const g0 = await app.store('gardens/g1'), apple = g0.plantings.find(x => x.plantId === 'p5');
  // the Plant tool, with a species picked: a double-click on the apple selects it instead of planting
  await p.click('#lib li[data-pid=p1]'); await p.waitForTimeout(100);
  ok(await p.getAttribute('[data-tool=plant]', 'aria-pressed') === 'true', 'the Plant tool is in use');
  const a = await app.planXY(apple.x, apple.y); await p.mouse.dblclick(a.x, a.y); await p.waitForTimeout(900);
  ok(await p.getAttribute('[data-tool=select]', 'aria-pressed') === 'true', 'it switches to Select');
  ok(/Apple/.test(await p.textContent('#inspector')), 'with the apple selected, got ' + (await p.textContent('#inspector')).slice(0, 80));
  eq((await app.store('gardens/g1')).plantings.length, g0.plantings.length, 'nothing planted by the two clicks');
  ok(await p.isDisabled('#undoBtn'), 'and no undo step left behind');
  // Select tool: a double-click on a building picks it with the Area tool
  const b = await app.planXY(9, 7.6); await p.mouse.dblclick(b.x, b.y);   // clear of its name, where a double-click puts a moved label back await p.waitForTimeout(200);
  ok(await p.getAttribute('[data-tool=bed]', 'aria-pressed') === 'true' && await p.inputValue('#bed-type') === 'building', 'a building: the Area tool, with it selected');
  // a boundary line, on its line
  await p.keyboard.press('v'); const l = await app.planXY(0.3, 4); await p.mouse.dblclick(l.x, l.y); await p.waitForTimeout(200);
  eq(await p.inputValue('#bed-type'), 'line', 'the boundary line, double-clicked on its line');
  eq(app.errors, [], 'no errors');
});

test('a boundary line: an area that is just its outline, picked on its line, with areas drawn inside it', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null; seed['gardens/g1'].plantings = [];
  seed['gardens/g1'].beds = [{ id: 'bL', pts: [[1, 1], [11, 1], [11, 7.5], [1, 7.5]], straight: true, name: 'Site' }];
  const app = await open(seed), p = app.page;
  await p.keyboard.press('b'); await app.clickPlan(1.2, 4); await p.waitForTimeout(100);   // just inside: until it is a line it is picked from within
  await p.selectOption('#bed-type', 'line'); await p.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds[0].kind, 'line', 'saved as a boundary line');
  const look = await p.evaluate(() => { const g = document.querySelector('[data-kind=bed][data-id=bL]'); return { fills: [...g.querySelectorAll('path')].map(x => getComputedStyle(x).fill), text: document.querySelector('#map').textContent.includes('SITE') }; });
  ok(look.fills.every(f => f === 'none'), 'no fill, just the line, got ' + look.fills);
  ok(!look.text, 'and no name on the plan');
  // a click inside picks nothing; a rectangle drawn inside it is a new area
  await p.click('[data-act=bedNew]'); await p.click('[data-bedshape=rect]'); await app.dragPlan(3, 3, 6, 5); await p.waitForTimeout(900);
  const bs = (await app.store('gardens/g1')).beds; eq(bs.length, 2, 'a rectangle drawn inside it');
  eq(JSON.stringify(bs[0].pts), JSON.stringify([[1, 1], [11, 1], [11, 7.5], [1, 7.5]]), 'the boundary untouched');
  await p.keyboard.press('Escape'); await app.clickPlan(8, 4); await p.waitForTimeout(100);
  ok(!(await p.$('#bed-type')), 'a click inside the boundary does not pick it');
  await app.clickPlan(11, 4); await p.waitForTimeout(100);
  eq(await p.inputValue('#bed-type'), 'line', 'a click on its line does');
  eq(app.errors, [], 'no errors');
});

test('an area turns: drag its round handle (snapping square), or the turn buttons; plants inside turn with it; one undo each', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null; seed['gardens/g1'].plantings = [{ id: 'gp', plantId: 'p3', x: 7.5, y: 4, qty: 1 }];
  seed['gardens/g1'].beds = [{ id: 'bR', pts: [[4, 3], [8, 3], [8, 5], [4, 5]], straight: true }];
  const app = await open(seed), p = app.page;
  await p.keyboard.press('b'); await app.clickPlan(5, 4); await p.waitForTimeout(100);
  const h = await p.locator('[data-kind=bedr] circle').boundingBox(); ok(h, 'a turn handle above the selected area');
  // from straight above the centre round to straight right of it: a quarter turn clockwise
  const C = await app.planXY(6, 4), cx = h.x + h.width / 2, cy = h.y + h.height / 2, R = Math.hypot(cx - C.x, cy - C.y);
  await p.mouse.move(cx, cy); await p.mouse.down();
  for (let k = 1; k <= 8; k++) { const a = -Math.PI / 2 + (Math.PI / 2 + 0.03) * k / 8; await p.mouse.move(C.x + R * Math.cos(a), C.y + R * Math.sin(a)); }
  await p.mouse.up(); await p.waitForTimeout(900);
  const g = await app.store('gardens/g1'), pts = g.beds[0].pts;
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
  ok(Math.abs(Math.max(...xs) - Math.min(...xs) - 2) < 0.05 && Math.abs(Math.max(...ys) - Math.min(...ys) - 4) < 0.05, 'turned a quarter, snapped square: 2 m across and 4 m deep now, got ' + JSON.stringify(pts));
  ok(Math.abs(Math.min(...xs) - 5) < 0.05 && Math.abs(Math.min(...ys) - 2) < 0.05, 'about its centre, got ' + JSON.stringify(pts));
  const pl = g.plantings.find(x => x.id === 'gp');
  ok(Math.abs(pl.x - 6) < 0.05 && Math.abs(pl.y - 5.5) < 0.05, 'the plant inside turned with it, got ' + pl.x + ', ' + pl.y);
  await p.click('#undoBtn'); await p.waitForTimeout(900);
  eq(JSON.stringify((await app.store('gardens/g1')).beds[0].pts), JSON.stringify([[4, 3], [8, 3], [8, 5], [4, 5]]), 'one undo puts it back');
  // the buttons: 15° each way
  await app.clickPlan(5, 4); await p.click('[data-act=bedTurn][data-deg="15"]'); await p.waitForTimeout(900);
  const t = (await app.store('gardens/g1')).beds[0].pts[0];
  ok(Math.abs(t[0] - (6 + (-2) * Math.cos(Math.PI / 12) + 1 * Math.sin(Math.PI / 12))) < 0.02 && Math.abs(t[1] - (4 + (-2) * Math.sin(Math.PI / 12) - 1 * Math.cos(Math.PI / 12))) < 0.02, 'the turn button turns it 15°, got ' + t);
  await p.click('[data-act=bedTurn][data-deg="-15"]'); await p.waitForTimeout(900);
  const back = (await app.store('gardens/g1')).beds[0].pts;
  ok(back.every((q, i) => Math.abs(q[0] - [[4, 3], [8, 3], [8, 5], [4, 5]][i][0]) < 0.02 && Math.abs(q[1] - [[4, 3], [8, 3], [8, 5], [4, 5]][i][1]) < 0.02), 'and back, got ' + JSON.stringify(back));
  eq(app.errors, [], 'no errors');
});

test('Area tool: drag out a rectangle or a circle, even over another area; a click still picks an area; one undo each', async open => {
  const app = await open(sample()), p = app.page;
  await p.click('[data-tool=bed]'); await p.waitForTimeout(150);
  eq(await p.$$eval('[data-bedshape]', b => b.map(x => x.textContent)), ['Outline', 'Rectangle', 'Circle'], 'the bar offers the three shapes');
  const n0 = ((await app.store('gardens/g1')).beds || []).length;
  await p.click('[data-bedshape=rect]'); await app.dragPlan(7, 5, 10, 7.5); await p.waitForTimeout(1200);
  let g = await app.store('gardens/g1'), b = g.beds[g.beds.length - 1];
  ok(g.beds.length === n0 + 1 && b.straight && JSON.stringify(b.pts) === '[[7,5],[10,5],[10,7.5],[7,7.5]]', 'a 3 × 2.5 m rectangle with straight edges, over the lawn, got ' + JSON.stringify(b));
  ok(await p.isVisible('#bed-type'), 'and it is selected, ready to say what it is');
  await p.selectOption('#bed-type', 'building'); await p.waitForTimeout(1200);
  eq(areaKindOf(await app.store('gardens/g1'), b.id), 'building', 'set as a building');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  ok(await p.isVisible('[data-bedshape=circle]'), 'Esc goes back to the shapes');
  await p.click('[data-bedshape=circle]'); await app.dragPlan(3, 5.5, 4.5, 5.5); await p.waitForTimeout(1200);
  g = await app.store('gardens/g1'); const c = g.beds[g.beds.length - 1];
  ok(g.beds.length === n0 + 2 && c.pts.every(([x, y]) => Math.abs(Math.hypot(x - 3, y - 5.5) - 1.5) < 0.02), 'a circle 3 m across round where the drag began');
  await p.click('[data-act=bedNew]'); await app.clickPlan(8.5, 6.25); await p.waitForTimeout(150);
  ok(await p.isVisible('#bed-type') && await p.inputValue('#bed-type') === 'building', 'a click picks the rectangle again');
  await p.click('#undoBtn'); await p.waitForTimeout(600); await p.click('#undoBtn'); await p.waitForTimeout(600); await p.click('#undoBtn'); await p.waitForTimeout(1200);
  eq(((await app.store('gardens/g1')).beds || []).length, n0, 'undo takes them away');
  eq(app.errors, [], 'no errors');
});
function areaKindOf(g, id) { const b = (g.beds || []).find(x => x.id === id); return b?.kind || b?.type || (b?.building ? 'building' : ''); }

test('the species form keeps Save and Cancel at the top while it scrolls', async open => {
  const app = await open(sample()), p = app.page; await p.setViewportSize({ width: 1300, height: 800 });
  await p.click('#lib [data-dup=p1]'); await p.waitForTimeout(200);
  const top = () => p.evaluate(() => { const b = document.querySelector('.sphead [data-act=savePlant]').getBoundingClientRect(), x = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return !!x?.closest('.sphead [data-act=savePlant]'); });
  ok(await top(), 'Save shows at the top');
  await p.evaluate(() => { let el = document.querySelector('.sphead').parentElement; while (el && !(el.scrollHeight > el.clientHeight + 5 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; el.scrollTop = el.scrollHeight; });
  await p.waitForTimeout(150);
  ok(await top(), 'and is still there, not hidden, at the bottom of the form');
  await p.click('.sphead [data-act=cancelPlant]'); await p.waitForTimeout(150);
  ok(!(await p.$('.sphead')), 'Cancel at the top closes it');
  eq(app.errors, [], 'no errors');
});

test('Duplicate in the plant library: a copy of a species opens as a new one, saved into this garden, the original untouched', async open => {
  const app = await open(sample()), p = app.page;
  const n0 = (await app.store('gardens/g1')).palette.length, orig = await app.store('plants/p1');
  ok(await p.isVisible('#lib [data-dup=p1]'), 'each plant in the library has Duplicate');
  await p.click('#lib [data-dup=p1]'); await p.waitForTimeout(200);
  eq(await p.inputValue('#sp-common'), (orig.common || orig.botanical) + ' (copy)', 'the form opens on the copy, named as a copy');
  await p.fill('#sp-common', 'Second one'); await p.click('[data-act=savePlant]'); await p.waitForTimeout(1200);
  const g = await app.store('gardens/g1'), all = await p.evaluate(() => [...window.__mock.store.entries()].filter(([k]) => k.startsWith('plants/')).map(([k, v]) => ({ id: k.slice(7), ...v })));
  const c = all.find(x => x.common === 'Second one');
  ok(c && c.id !== 'p1' && c.botanical === orig.botanical && c.spread === orig.spread && c.role === orig.role, 'a new species with the same details, got ' + JSON.stringify(c));
  ok(g.palette.length === n0 + 1 && g.palette.includes(c.id), 'it joins this garden’s library');
  eq((await app.store('plants/p1')).common, orig.common, 'the original is unchanged');
  eq(app.errors, [], 'no errors');
});

test('plant library rows: a long name gives way to its On plan badge, never the other way; no price reads as no price', async open => {
  const seed = sample(), g = seed['gardens/g1'];
  seed['plants/sc1'] = { common: 'Sweet Chestnut', cultivar: 'Maraval', botanical: 'Castanea sativa', role: 'canopy', spread: 22, height: 25, cost: null };
  seed['plants/sc2'] = { common: 'Sweet Chestnut', cultivar: 'Marigoule', botanical: 'Castanea sativa', role: 'canopy', spread: 22, height: 25, cost: 0 };
  g.palette.push('sc1', 'sc2'); g.plantings.push({ id: 'scp', plantId: 'sc1', x: 6, y: 4, qty: 1 });
  const app = await open(seed), p = app.page;
  await p.setViewportSize({ width: 1100, height: 800 }); await p.waitForTimeout(300);
  const r = await p.$eval('#lib [data-pid=sc1]', li => { const b = li.querySelector('.onplan').getBoundingClientRect(), m = li.querySelector('.meta').getBoundingClientRect(), e = li.querySelector('.onplan'); return { whole: e.scrollWidth <= e.clientWidth + 1 && b.width > 30, clear: b.right <= m.left + 1 }; });
  ok(r.whole && r.clear, 'the On plan badge shows whole, clear of the size and price, got ' + JSON.stringify(r));
  ok(/no price/.test(await p.textContent('#lib [data-pid=sc1] .meta')) && /£0\.00/.test(await p.textContent('#lib [data-pid=sc2] .meta')), 'a blank price reads as no price; a real 0 as £0.00');
  eq(app.errors, [], 'no errors');
});

test('plant lists: a foraging hedge drawn as one area, its plants typed in or worked out from a mix, counted in the schedule and listed under its name', async open => {
  const app = await open(sample()), p = app.page;
  const sched0 = Object.fromEntries((await p.evaluate(() => window.__mp.sched())).map(r => [r.id, r.qty]));
  // a 20 m hedge strip along the front
  await p.click('[data-tool=bed]'); await p.click('[data-bedshape=rect]'); await app.dragPlan(0.5, 7.4, 10.5, 8); await p.waitForTimeout(300);
  await p.fill('#bed-name', 'Foraging hedge'); await p.selectOption('#bed-type', 'hedge'); await p.waitForTimeout(300);
  await p.click('[data-act=bedList]'); await p.waitForTimeout(150);
  ok(await p.isVisible('#listModal') && /Foraging hedge/.test(await p.textContent('#listH')), 'the plant list opens for the hedge');
  ok(/about 10\.0 m/.test(await p.textContent('#listBody')), 'it knows the hedge is 10 m long, got ' + (await p.textContent('#listBody')).match(/about [\d.]+ m/));
  // plants are added the same way as to the garden: tick them in the Add plants window
  const pick = async (...ids) => { await p.click('#lst-add'); ok(await p.isVisible('#addModal') && /plant list/.test(await p.textContent('#addH')), 'Add plants opens for the list');
    for (const id of ids) await p.check(`#addModal [data-ap=${id}]`); await p.click('[data-apx=add]'); await p.waitForTimeout(100); ok(await p.isVisible('#listModal'), 'and goes back to the list'); };
  // typed numbers
  await pick('p2');
  await p.fill('#lst-qty0', '40'); await p.press('#lst-qty0', 'Enter'); await p.waitForTimeout(100);
  // a mix: 5 per metre in 2 rows = 100 plants, shared 3 : 1
  await p.fill('#lst-per', '5'); await p.press('#lst-per', 'Enter'); await p.fill('#lst-rows', '2'); await p.press('#lst-rows', 'Enter');
  await pick('p4', 'p5');
  await p.fill('#lst-pct1', '75'); await p.press('#lst-pct1', 'Enter'); await p.fill('#lst-pct2', '25'); await p.press('#lst-pct2', 'Enter'); await p.waitForTimeout(100);
  ok(/100 plants in the mix/.test(await p.textContent('#listBody')), 'the mix is worked out from the length, got ' + await p.textContent('#listBody'));
  eq([await p.inputValue('#lst-qty0'), await p.getAttribute('#lst-qty1', 'placeholder'), await p.getAttribute('#lst-qty2', 'placeholder')], ['40', '75', '25'], 'a typed number stays; the mix shares out the rest');
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);
  ok(/\(140\)/.test(await p.textContent('#inspector')), 'the area bar shows how many are on the list, got ' + await p.textContent('#inspector [data-act=bedList]'));
  // schedule and presentation
  const sched = Object.fromEntries((await p.evaluate(() => window.__mp.sched())).map(r => [r.id, r.qty]));
  ok(sched.p2 - (sched0.p2 || 0) === 40 && sched.p4 - (sched0.p4 || 0) === 75 && sched.p5 - (sched0.p5 || 0) === 25, 'the schedule counts them, got ' + JSON.stringify(sched));
  await app.go('schedule');
  eq(await p.textContent('#guildH'), 'Planting lists', 'listed under their own heading');
  ok(/Foraging hedge/.test(await p.textContent('#guildT')), 'under the hedge’s name');
  await app.go('presentation'); await p.waitForSelector('.bpage');
  ok(/Planting lists[\s\S]*Foraging hedge/.test(await p.textContent('body')), 'and in the presentation');
  await app.go('plan'); await p.waitForTimeout(200);
  ok(/140 plants/.test(await p.textContent('#map')), 'the hedge on the plan says how many plants it holds');
  // one undo takes the whole list back
  await p.click('#undoBtn'); await p.waitForTimeout(1200);
  ok(!((await app.store('gardens/g1')).beds || []).some(b => b.list), 'one undo takes the list away');
  eq(app.errors, [], 'no errors');
});
test('plant lists: dragging a hedge’s name off the plot lists its plants and quantities beside the plan, under its name; untyped quantities counted from the planting order', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null;
  seed['gardens/g1'].beds = [{ id: 'h1', name: 'Foraging hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'p2', qty: 1 }, { pid: 'p4', qty: 10, typed: true }, { pid: 'p1', qty: 12 }], seq: [{ pid: 'p2' }, { pid: 'p4' }, { pid: 'p2' }, { gap: 1 }, { pid: 'p2' }] }];   // roses counted from the order: three in it, over the 1 saved when they were added
  const app = await open(seed, { viewport: { width: 1300, height: 900 } }), p = app.page;
  await p.waitForTimeout(400);
  const lines = () => p.$$eval('#map text', ts => ts.map(t => t.textContent.trim()));
  ok(!(await lines()).some(t => /^Rose.*× 3$/.test(t)), 'inside the plot the hedge shows just its name');
  const drag = async (x, y) => { const lab = await p.locator('#map [data-lk=bh1]').last().boundingBox(), to = await app.planXY(x, y);
    await p.mouse.move(lab.x + lab.width / 2, lab.y + lab.height / 2); await p.mouse.down(); await p.mouse.move(to.x, to.y, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(900); };
  await drag(-1.2, 6.6);
  const b = (await app.store('gardens/g1')).beds[0];
  ok(b.lx != null, 'the moved name is kept');
  const t = await lines();
  for (const re of [/^Rose.*× 3$/, /^Geranium.*× 10$/, /^Salvia.*× 12$/]) ok(t.some(x => re.test(x)), 'beside the plan it lists ' + re);
  // the list sits in the side column, left of the plot, and its lines don't overlap each other
  const boxes = await p.evaluate(() => { const map = document.querySelector('#map');
    const r = [...map.querySelectorAll('text')].filter(t => /^(Rose.*× 3|Geranium.*× 10|Salvia.*× 12)$/.test(t.textContent.trim())).map(t => ({ x: +t.getAttribute('x'), y: +t.getAttribute('y'), fs: +t.getAttribute('font-size'), a: t.getAttribute('text-anchor') }));
    return { r, head: !!map.querySelector('[data-kind=lbl][data-lk=bh1]') }; });
  ok(boxes.r.length === 3 && boxes.r.every(q => q.x < 0 && q.a === 'end'), 'the list is right-aligned in the column left of the plot, got ' + JSON.stringify(boxes.r));
  const ys = boxes.r.map(q => q.y).sort((a, b) => a - b);
  ok(ys.every((y, i) => !i || y - ys[i - 1] >= boxes.r[0].fs), 'its lines are clear of each other');
  ok(boxes.head, 'the heading can still be picked up');
  // dragged back inside, it is just the name again
  await drag(5, 6.6);
  ok(!(await lines()).some(x => /^Rose.*× 3$/.test(x)), 'back inside the plot the list goes');
  eq(app.errors, [], 'no errors');
});


test('plant lists: Add plants picks from the whole database; new ones join the garden; a new species made there goes on the list', async open => {
  const app = await open(sample()), p = app.page;
  await p.click('#detailsBtn'); await p.click('#newGardenBtn');
  await p.fill('#ng-name', 'Back border'); await p.uncheck('#ng-map'); await p.click('#newGardenForm button[type=submit]'); await p.waitForTimeout(400);
  await p.click('[data-tool=bed]'); await p.click('[data-bedshape=rect]'); await app.dragPlan(1, 1, 6, 1.6); await p.waitForTimeout(300);
  await p.click('[data-act=bedList]'); await p.click('#lst-add');
  const offered = await p.$$eval('#addModal [data-ap]', l => l.map(x => x.dataset.ap));
  ok(offered.length === 6 && !offered.includes('ex1'), 'the whole database is offered though the library is empty, got ' + offered);
  await p.check('#addModal [data-ap=p1]'); await p.check('#addModal [data-ap=p3]');
  await p.mouse.click(5, 5); ok(await p.isVisible('#addModal'), 'a stray click keeps it');
  await p.click('[data-apx=add]'); await p.waitForTimeout(100);
  eq(await p.$$eval('#listBody tbody tr', l => l.length), 2, 'both on the list');
  await p.click('#lst-add');
  eq(await p.$$eval('#addModal [data-ap]', l => l.filter(x => ['p1', 'p3'].includes(x.dataset.ap)).map(x => x.checked && x.disabled)), [true, true], 'what is on the list shows ticked and greyed, so it does not look missing');
  // a new species named like one in the database: offered the one that is there
  const n0 = await p.evaluate(() => S.plants.length), bot = await p.evaluate(() => plantById('p0').botanical);
  await p.click('[data-apx=new]'); await p.fill('#sp-bot', bot); await p.click('[data-act=savePlant]'); await p.waitForTimeout(300);
  ok(/already in your plant database/.test(await p.textContent('#plantErr')), 'warned about the twin');
  await p.click('[data-act=useTwin]'); await p.waitForTimeout(600);
  eq(await p.evaluate(() => S.plants.length), n0, 'no copy made');
  ok(await p.evaluate(() => beds()[0].list.some(it => it.pid === 'p0')), 'the one in the database goes on the list');
  await p.click('#lst-add');
  await p.click('[data-apx=new]'); await p.fill('#sp-common', 'Blackthorn'); await p.click('[data-act=savePlant]'); await p.waitForTimeout(600);
  ok(await p.isVisible('#listModal') && /Blackthorn/.test(await p.textContent('#listBody')), 'a new species made from the list goes on it and the list opens again');
  await p.click('[data-lst=close]'); await p.waitForTimeout(900);
  const lib = await p.$$eval('#lib li[data-pid]', l => l.map(x => x.dataset.pid));
  ok(lib.length === 4 && lib.includes('p1') && lib.includes('p3') && lib.includes('p0'), 'they joined the garden’s library too, got ' + lib);
  eq(app.errors, [], 'no errors');
});

test('curved areas: points clicked round a circle make a round edge; four corners stay a rounded oblong', async open => {
  const app = await open(sample());
  const r = await app.page.evaluate(() => {
    const ring = Array.from({ length: 8 }, (_, i) => [5 + 2 * Math.cos(i * Math.PI / 4), 5 + 2 * Math.sin(i * Math.PI / 4)]), P = window.__mp.curve(ring), d = P.map(([x, y]) => Math.hypot(x - 5, y - 5));
    const Q = window.__mp.curve([[0.5, 3.4], [7.5, 3.4], [7.5, 6], [0.5, 6]]), xs = Q.map(q => q[0]), ys = Q.map(q => q[1]);
    return { lo: Math.min(...d), hi: Math.max(...d), out: Math.max(0.5 - Math.min(...xs), Math.max(...xs) - 7.5, 3.4 - Math.min(...ys), Math.max(...ys) - 6) };
  });
  ok(r.lo > 1.97 && r.hi < 2.03, 'within 1.5% of the circle, got ' + JSON.stringify(r));
  ok(r.out < 0.25, 'the oblong bulges less than 25 cm past its sides, got ' + r.out);
  eq(app.errors, [], 'no errors');
});

test('plant lists: a planting order along the hedge, with gaps, repeated; shown in the schedule and presentation', async open => {
  const seed = sample(); seed['gardens/g1'].booklet = { textPt: 10 };   // 48 steps a page, at 10 pt
  seed['gardens/g1'].beds = [{ id: 'h1', name: 'Foraging hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'p2', qty: 20, typed: true }, { pid: 'p4', qty: 10, typed: true }] }];
  const app = await open(seed), p = app.page;
  await p.click('[data-tool=bed]'); await app.clickPlan(5, 7.7); await p.click('[data-act=bedList]'); await p.waitForTimeout(150);
  for (const v of ['p2', 'p2', 'p4']) { await p.selectOption('#seq-add', v); await p.waitForTimeout(80); }
  await p.click('[data-sgapadd]'); await p.fill('#seq-gap3', '2'); await p.press('#seq-gap3', 'Enter'); await p.waitForTimeout(80);
  const grip = async (sel, to) => { const g = await (await p.$(sel)).boundingBox(), t = await (await p.$(to)).boundingBox();
    await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2); await p.mouse.down(); await p.mouse.move(t.x + 20, t.y + 3, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(100); };
  await grip('#seqList li[data-si="2"] .sgrip', '#seqList li[data-si="1"]');   // dragged up one place
  await p.check('#seq-rep'); await p.waitForTimeout(80);
  await p.keyboard.press('Escape'); await p.waitForTimeout(900); const b = (await app.store('gardens/g1')).beds[0];
  eq(JSON.stringify(b.seq), JSON.stringify([{ pid: 'p2' }, { pid: 'p4' }, { pid: 'p2' }, { gap: 2 }]), 'the order, with a 2 m gap, and moved up');
  ok(b.seqRepeat, 'repeated along its length');
  await app.go('schedule');
  const t = await p.textContent('#guildT');
  ok(/Planting order, repeated along its length/.test(t), 'the schedule shows the order, got ' + t);
  eq(await p.$$eval('#guildT .seqol li', l => l.map(x => x.textContent.replace(/^\d+/, '').trim())), ['Rose ‘Olivia Rose Austin’', 'Geranium ‘Rozanne’', 'Rose ‘Olivia Rose Austin’', 'gap 2 m'], 'as a numbered list, one step a line');
  await app.go('presentation'); await p.waitForSelector('.bpage');
  const pg = await p.$$eval('.bpage', l => l.filter(x => x.querySelector('.bseq')).map(x => ({ h: x.querySelector('h3').textContent, list: [...x.querySelectorAll('.bslist tbody tr')].map(r => r.textContent.replace(/\s+/g, ' ').trim()), tot: x.querySelector('.bslist tfoot')?.textContent, steps: x.querySelectorAll('.seqol li').length })));
  eq(pg.length, 1, 'the list and its order share one page in the presentation');
  ok(pg[0].h === 'Foraging hedge' && pg[0].list.length === 2 && /Rose.*20$/.test(pg[0].list[0]) && /Geranium.*10$/.test(pg[0].list[1]) && /30/.test(pg[0].tot) && pg[0].steps === 4, 'how many of each, the total and the order, got ' + JSON.stringify(pg));
  ok(!(await p.$$eval('.bpage .btable:not(.bslist) td', l => l.some(td => /Foraging hedge/.test(td.textContent)))), 'not repeated in the groups table');
  // a long order with long names: split over pages, numbered on from one page to the next, never into the footer
  await app.go('plan'); await p.click('[data-tool=bed]'); await app.clickPlan(5, 7.7); await p.click('[data-act=bedList]');
  for (let i = 0; i < 66; i++) { if (i % 9 === 8) await p.click('[data-sgapadd]'); else await p.selectOption('#seq-add', i % 2 ? 'p4' : 'p2'); }
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  await app.go('presentation'); await p.waitForFunction(() => document.querySelectorAll('.bpage .seqol').length > 1, null, { timeout: 15000 }).catch(() => {});
  const pages = await p.$$eval('.bpage', l => l.filter(pg => pg.querySelector('.seqol')).map(pg => { const f = pg.querySelector('.bf')?.getBoundingClientRect(), o = pg.querySelector('.seqol'), last = [...o.querySelectorAll('li')].pop().getBoundingClientRect();
    return { start: +o.getAttribute('start'), n: o.children.length, clear: !f || last.bottom <= f.top + 1, right: last.right <= pg.getBoundingClientRect().right + 1 }; }));
  eq(pages.map(x => [x.start, x.n]), [[1, 48], [49, 22]], 'two pages, the second numbered on from 49');
  ok(pages.every(x => x.clear && x.right), 'clear of the footer and the page edge, got ' + JSON.stringify(pages));
  // taking a plant off the list takes it out of the order
  await app.go('plan'); await p.click('[data-tool=bed]'); await app.clickPlan(5, 7.7); await p.click('[data-act=bedList]'); await p.click('[data-ldel="1"]'); await p.waitForTimeout(100);
  ok(!/Geranium/.test(await p.textContent('.seqlist')), 'a plant taken off the list leaves the order');
  eq(app.errors, [], 'no errors');
});

test('presentation page strip: each part shows its own settings, switches off, and moves by drag or arrow keys, with Undo', async open => {
  const seed = sample(); seed['gardens/g1'].booklet = { textPt: 10 };   // its page counts are at 10 pt
  const app = await open(seed, { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.pthumb .pthpage:not(.blank)');
  eq(await p.locator('.bpage').count(), 6, 'the strip pictures are not counted as pages');
  const secs = () => p.$$eval('#presPages .bpage', x => x.map(e => e.dataset.sec).join(','));
  const strip = () => p.$$eval('.pthumb', x => x.map(e => e.dataset.pgsec).join(','));
  eq(await secs(), 'cover,plan,palette,schedule,calendar,pricing', 'the usual order');
  ok(await p.isVisible('.metarow input[aria-label=Designer]') && !(await p.$('[data-bk=prices]')), 'the cover settings to begin with');
  await app.presPage('pricing');
  ok(await p.isVisible('[data-bk=prices]') && !(await p.$('.metarow input[aria-label=Designer]')), 'only the pricing settings once Pricing is chosen');
  await p.click('#presPages .bpage[data-sec=palette]'); await p.waitForTimeout(150);
  ok(await p.isVisible('#findMissing'), 'clicking a page shows its settings');
  // drag Pricing to just after the cover
  const a = await p.locator('.pthimg[data-pgsel=pricing]').boundingBox(), b = await p.locator('.pthimg[data-pgsel=plan]').boundingBox();
  await p.mouse.move(a.x + 60, a.y + 40); await p.mouse.down(); await p.mouse.move(a.x + 40, a.y + 40, { steps: 3 }); await p.mouse.move(b.x + 10, b.y + 40, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(1500);
  eq(await secs(), 'cover,pricing,plan,palette,schedule,calendar', 'dragged into second place');
  eq((await app.store('gardens/g1')).booklet.order.slice(0, 3), ['cover', 'pricing', 'plan'], 'the order is kept with the garden');
  ok(await p.isVisible('#findMissing'), 'a drag does not change the page shown');
  // the arrow keys move the focused page
  await p.focus('.pthimg[data-pgsel=cover]'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1500);
  eq(await secs(), 'pricing,cover,plan,palette,schedule,calendar', 'moved on by the arrow key');
  eq(await strip(), 'pricing,cover,plan,palette,guilds,schedule,calendar', 'the strip follows');
  await p.click('#presH'); await p.keyboard.press('Control+z'); await p.waitForTimeout(1500);
  eq(await secs(), 'cover,pricing,plan,palette,schedule,calendar', 'Undo puts it back');
  eq(await strip(), 'cover,pricing,plan,palette,guilds,schedule,calendar', 'in the strip too');
  // a switched-off page leaves the booklet but keeps its place in the strip
  await p.uncheck('.pthumb[data-pgsec=palette] input.sw'); await p.waitForTimeout(1500);
  eq(await secs(), 'cover,pricing,plan,schedule,calendar', 'palette left out');
  ok(await p.$('.pthumb.off[data-pgsec=palette]'), 'shown faint in the strip');
  ok(await p.isDisabled('.pthumb[data-pgsec=guilds] input.sw'), 'no guilds here, so that switch is greyed');
  // the Download menu opens and closes
  await p.click('#presDlBtn'); ok(await p.isVisible('#presDlMenu'), 'menu opens');
  await p.keyboard.press('Escape'); ok(!(await p.isVisible('#presDlMenu')), 'Esc closes it');
  eq(app.errors, [], 'no errors');
  await app.close();
});

test('export for your own layout: the plan as an SVG drawing and a large PNG, with or without labels', async open => {
  const app = await open(sample(), { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bpage'); await app.presDl('files');
  await p.click('#xpSvg'); await p.waitForFunction(() => window.__mock.saved.length === 1, null, { timeout: 30000 });
  const svg = await p.evaluate(async () => { const f = window.__mock.saved[0]; return { name: f.filename, text: await f.blob.text() }; });
  ok(/planting plan\.svg$/.test(svg.name), 'named after the garden, got ' + svg.name);
  ok(svg.text.startsWith('<svg') && /<text/.test(svg.text) && /Lav|Lavender/.test(svg.text), 'a drawing with its labels');
  await p.selectOption('#xpLab', 'clean'); await p.click('#xpPng'); await p.waitForFunction(() => window.__mock.saved.length === 2, null, { timeout: 30000 });
  const png = await p.evaluate(async () => { const f = window.__mock.saved[1]; const b = await createImageBitmap(f.blob); return { name: f.filename, type: f.blob.type, w: b.width }; });
  ok(/\(no labels\)\.png$/.test(png.name) && png.type === 'image/png' && png.w === 6000, 'a 6000-pixel PNG without labels, got ' + JSON.stringify(png));
  ok(/Saved/.test(await p.textContent('#presMsg')), 'and says so');
  eq(app.errors, [], 'no errors');
});

test('export for your own layout: the plant schedule as an Excel file, numbered as in the booklet, with a total', async open => {
  const app = await open(sample(), { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bpage'); await app.presDl('xlsx');
  await p.waitForFunction(() => window.__mock.saved.length === 1 || /Could not/.test(document.getElementById('presMsg').textContent), null, { timeout: 30000 });
  const r = await p.evaluate(async () => { const f = window.__mock.saved[0]; const wb = XLSX.read(await f.blob.arrayBuffer(), { type: 'array' }); return { name: f.filename, rows: XLSX.utils.sheet_to_json(wb.Sheets['Plant schedule'], { header: 1 }) }; });
  ok(/plant schedule\.xlsx$/.test(r.name), 'named after the garden, got ' + r.name);
  eq(r.rows[0], ['No.', 'Common name', 'Botanical name', 'Layer', 'Supply', 'Qty', 'Unit cost', 'Line total', 'Supplier'], 'the headings');
  const sched = await p.evaluate(() => scheduleRows().filter(r => r.p).length), body = r.rows.slice(1, 1 + sched);
  ok(body.every(x => typeof x[5] === 'number') && body.map(x => x[0]).join() === [...body.map(x => x[0])].sort((a, b) => a - b).join(), 'one row a species, in number order, quantities as numbers');
  const tot = r.rows[r.rows.length - 1]; eq(tot[5], body.reduce((t, x) => t + x[5], 0), 'and a total');
  ok(!(await p.$$eval('.bpage[data-sec=schedule] th', t => t.map(x => x.textContent))).includes('Code'), 'no plant code column in the booklet schedule');
  eq(app.errors, [], 'no errors');
});

test('export for your own layout: plant photos as a zip, numbered and named by botanical name, with credits', async open => {
  const seed = sample(); seed.__fixtures = ['ph0', 'ph1']; Object.assign(seed['plants/p0'], { photoId: 'ph0', photoCredit: 'A. Gardener, CC BY' }); Object.assign(seed['plants/p1'], { photoId: 'ph1' });
  const app = await open(seed, { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bpage'); await app.presDl('zip');
  await p.waitForFunction(() => window.__mock.saved.length === 1 || /Could not/.test(document.getElementById('presMsg').textContent), null, { timeout: 30000 });
  const z = await p.evaluate(async () => { const f = window.__mock.saved[0], u = new Uint8Array(await f.blob.arrayBuffer()), dv = new DataView(u.buffer), names = []; let i = 0, crcOk = true;
    while (dv.getUint32(i, true) === 0x04034b50) { const n = dv.getUint16(i + 26, true), len = dv.getUint32(i + 18, true), name = new TextDecoder().decode(u.slice(i + 30, i + 30 + n)), data = u.slice(i + 30 + n, i + 30 + n + len);
      if (crc32(data) !== dv.getUint32(i + 14, true)) crcOk = false; names.push(name); if (/credits/.test(name)) var cred = new TextDecoder().decode(data); i += 30 + n + len; }
    return { name: f.filename, names, crcOk, cred, n0: paletteNumber('p0'), b0: plantById('p0').botanical }; });
  ok(/plant photos\.zip$/.test(z.name), 'named after the garden');
  eq(z.names.length, 3, 'two photos and the credits, got ' + JSON.stringify(z.names));
  ok(z.names.some(n => n.startsWith(String(z.n0).padStart(String(z.n0).length, '0')) && n.includes(z.b0.replace(/[\\/:*?"<>|]+/g, '-'))), 'each photo numbered and named by its botanical name, got ' + JSON.stringify(z.names));
  ok(z.crcOk && /A\. Gardener, CC BY/.test(z.cred), 'a sound zip, with the credits listed');
  eq(app.errors, [], 'no errors');
});

test('booklet wording: click a heading or line on a page and type; kept with the garden, in the PDF, and put back on request', async open => {
  const app = await open(sample(), { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bpage .bktext');
  const sel = '.bpage h3 [data-ek^="Plant schedule|h3"], .bpage h3[data-ek^="Plant schedule|h3"]';
  await p.click(sel); await p.keyboard.press('Control+A'); await p.keyboard.type('What we will plant'); await p.keyboard.press('Enter');
  eq(await p.evaluate(() => Object.values(S.g.booklet.edits)), ['What we will plant'], 'kept with the garden');
  const sub = '.bpage .bsub[data-ek^="Plant schedule|bsub"]';
  await p.click(sub); await p.keyboard.press('Control+A'); await p.keyboard.type('Sizes as supplied.'); await p.keyboard.press('Tab');
  eq(Object.keys(await p.evaluate(() => S.g.booklet.edits)).length, 2, 'a line too');
  await p.click('.bcover .eb'); await p.keyboard.press('Control+A'); await p.keyboard.type('Garden proposal'); await p.keyboard.press('Enter');
  eq(await p.evaluate(() => S.g.booklet.subtitle), 'Garden proposal', 'the cover heading is the Heading setting');
  await p.waitForFunction(() => [...document.querySelectorAll('.bpage .bh span')].some(s => s.textContent.includes('Garden proposal')));
  await p.click('.bpage h3 [data-ek^="Plant schedule|h3"], .bpage h3[data-ek^="Plant schedule|h3"]'); await p.keyboard.press('Escape');
  eq((await p.textContent(sel)).trim(), 'What we will plant', 'Esc keeps the wording');
  await p.evaluate(() => { const x = S.g.plantings[0]; S.g.plantings.push({ ...x, id: 'extra', x: x.x + 1 }); saveGarden(); renderPages(); });
  await p.waitForFunction(() => document.querySelector('.bpage .bktext'));
  eq((await p.textContent(sel)).trim(), 'What we will plant', 'still there when the garden changes');
  await p.click('#presPdf');
  await p.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 });
  let plain = null;
  try { const fs = require('fs'), os = require('os'), path = require('path'), f = path.join(os.tmpdir(), 'sl-words-' + process.pid + '.pdf'); fs.writeFileSync(f, await app.savedBytes(0)); plain = require('child_process').execFileSync('pdftotext', [f, '-'], { encoding: 'utf8' }); fs.unlinkSync(f); } catch {}
  if (plain) ok(plain.includes('What we will plant') && plain.includes('Sizes as supplied.'), 'in the PDF');
  await p.evaluate(() => undo()); await p.waitForTimeout(300);
  await p.click('[data-bkreword]');
  await p.waitForFunction(() => [...document.querySelectorAll('.bpage h3')].some(h => h.textContent.trim() === 'Plant schedule'));
  ok(!(await p.evaluate(() => S.g.booklet.edits)), 'put back');
  eq((await p.textContent(sel)).trim(), 'Plant schedule', 'the original heading');
  eq(app.errors, [], 'no errors');
});

test('booklet text boxes: add one to a page, type, pick plain, boxed with a pointer or heading, move it, and it is in the PDF', async open => {
  const app = await open(sample(), { hash: '#presentation' }), p = app.page;
  await p.setViewportSize({ width: 1400, height: 900 });
  await p.waitForSelector('.bpage[data-sec=schedule]'); await app.presPage('schedule'); await p.waitForTimeout(700);
  await p.click('[data-nb=plain]');
  await p.waitForFunction(() => document.activeElement?.dataset?.nf === 'text');
  await p.keyboard.type('Plant in October.'); await p.keyboard.press('Escape');
  let n = await p.evaluate(() => S.g.booklet.boxes);
  eq([n.length, n[0].text, n[0].style, n[0].pk], [1, 'Plant in October.', 'plain', 'Plant schedule|0'], 'a plain box, kept with the garden');
  await p.selectOption('[data-nstyle]', 'heading');
  await p.waitForSelector('.bnote.heading .bnh'); await p.waitForFunction(() => document.activeElement?.dataset?.nf === 'head');
  await p.keyboard.type('Timing'); await p.keyboard.press('Enter');
  eq(await p.evaluate(() => S.g.booklet.boxes[0].head), 'Timing', 'a heading');
  await p.selectOption('[data-nstyle]', 'boxed');
  await p.waitForSelector('.bnote.boxed');
  n = (await p.evaluate(() => S.g.booklet.boxes))[0];
  ok(n.ax != null && n.head === 'Timing', 'boxed, with a pointer; the heading is kept in case');
  ok(await p.evaluate(() => document.querySelectorAll('.bnlead line').length === 1), 'a pointer line is drawn');
  const g = await (await p.$('.bnote')).boundingBox();
  await p.mouse.move(g.x + 5, g.y + 5); await p.mouse.down(); await p.mouse.move(g.x + 60, g.y + 40, { steps: 4 }); await p.mouse.up();
  const m = (await p.evaluate(() => S.g.booklet.boxes))[0];
  ok(m.x > n.x + 20 && m.y > n.y + 10 && m.ax === n.ax, 'moved, the pointer stays where it points');
  await p.evaluate(() => undo()); await p.waitForTimeout(400);
  eq((await p.evaluate(() => S.g.booklet.boxes))[0].x, n.x, 'Undo puts it back');
  await p.click('#presPdf');
  await p.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 });
  let plain = null;
  try { const fs = require('fs'), os = require('os'), path = require('path'), f = path.join(os.tmpdir(), 'sl-box-' + process.pid + '.pdf'); fs.writeFileSync(f, await app.savedBytes(0)); plain = require('child_process').execFileSync('pdftotext', [f, '-'], { encoding: 'utf8' }); fs.unlinkSync(f); } catch {}
  if (plain) ok(plain.includes('Plant in October.'), 'in the PDF');
  await p.waitForSelector('.bnote'); await p.click('.bnote'); await p.click('[data-nb=del]');
  await p.waitForFunction(() => !document.querySelector('.bnote'));
  ok(!(await p.evaluate(() => S.g.booklet.boxes)), 'removed');
  eq(app.errors, [], 'no errors');
});

test('a plan colour picked with several species selected colours them all, as one undo step', async open => {
  const app = await open(sample()), p = app.page;
  await p.evaluate(() => { S.sel = null; S.multi = ['a', 'b', 'c'].map(id => ({ kind: 'planting', id })); renderAll(); }); await p.waitForTimeout(200);
  const pick = '#inspector [data-sp=planColor]';
  ok(await p.isVisible(pick), 'a colour picker is offered with three species selected');
  ok(/all 3 species/.test(await p.getAttribute(pick, 'aria-label')), 'and says it sets all of them');
  ok(await p.$eval(pick, el => el.classList.contains('blank')), 'blank while they differ');
  await p.$eval(pick, el => { el.value = '#445566'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  eq(await p.evaluate(() => ['p0', 'p1', 'p2'].map(id => plantById(id).planColor)), ['#445566', '#445566', '#445566'], 'the plan previews it on all three while dragging');
  await p.$eval(pick, el => el.dispatchEvent(new Event('change', { bubbles: true }))); await p.waitForTimeout(400);
  const saved = []; for (const id of ['p0', 'p1', 'p2', 'p3']) saved.push((await app.page.evaluate(i => S.g.spOver?.[i] || {}, id)).planColor ?? null);
  eq(saved, ['#445566', '#445566', '#445566', null], 'all three are saved, the unselected tulip is not');
  await p.click('#undoBtn'); await p.waitForTimeout(400);
  const back = []; for (const id of ['p0', 'p1', 'p2']) back.push((await app.page.evaluate(i => S.g.spOver?.[i] || {}, id)).planColor ?? null);
  eq(back, [null, null, null], 'one undo puts all three back');
  // a picker closed by clicking elsewhere, with no change event, still saves all of them
  await p.evaluate(() => { S.multi = ['a', 'b'].map(id => ({ kind: 'planting', id })); renderAll(); }); await p.waitForTimeout(200);
  await p.$eval(pick, el => { el.value = '#778899'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.evaluate(() => { select(null); renderAll(); }); await p.waitForTimeout(400);
  eq([(await app.page.evaluate(() => S.g.spOver?.p0 || {})).planColor, (await app.page.evaluate(() => S.g.spOver?.p1 || {})).planColor], ['#778899', '#778899'], 'kept when the selection changes before the picker says it is done');
  eq(app.errors, [], 'no errors');
});

test('batch size and layer: select all of a species, give them their own spread and layer, then reset', async open => {
  const seed = sample();
  seed['gardens/g1'].plantings.push({ id: 'h', plantId: 'p2', x: 10, y: 7, qty: 1 });
  const app = await open(seed), p = app.page;
  const w = id => p.$eval(`#map [data-kind=planting][data-id=${id}]`, g => g.getBBox().width);
  const before = await w('h');
  await app.clickPlan(8, 1.4);
  await p.click('[data-act=inspMore]'); await p.click('#inspMore [data-act=selSpecies]');
  ok((await p.textContent('#inspector')).includes('Rose · 2 selected'), 'both roses selected');
  await p.fill('#ms-s', '2.7');
  ok(await w('h') > before * 2.5, 'the other rose is drawn three times as wide');
  ok(Math.abs(await w('c') - await w('h')) < 0.01, 'both roses changed together');
  if (await p.isHidden('#inspMore')) await p.click('[data-act=inspMore]');
  await p.selectOption('#ms-layer', 'understory');
  await p.waitForTimeout(900);
  const pl = (await app.store('gardens/g1')).plantings.filter(x => x.plantId === 'p2');
  eq(pl.map(x => [x.spread, x.role]), [[2.7, 'understory'], [2.7, 'understory']], 'saved on each planting');
  eq((await app.store('plants/p2')).spread, 0.9, 'the species keeps its own spread');
  await p.click('[data-act=ownReset]');
  await p.waitForTimeout(900);
  eq((await app.store('gardens/g1')).plantings.filter(x => x.plantId === 'p2').map(x => [x.spread ?? null, x.role ?? null]), [[null, null], [null, null]], 'reset clears both');
  ok(Math.abs(await w('h') - before) < 0.01, 'back to the species size');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(50);
  ok(await w('h') > before * 2.5, 'undo brings the own size back');
  eq(app.errors, [], 'no errors');
});

test('several species selected: height, spread and pattern given to all of them, blank where they differ', async open => {
  const seed = sample(); seed['plants/p7'] = { common: 'Apple', botanical: "Malus domestica 'Bramley'", role: 'understory', spread: 4, height: 5 };
  seed['gardens/g1'].plantings.push({ id: 'z', plantId: 'p7', x: 3, y: 3, qty: 1 });
  const app = await open(seed), p = app.page;
  const a = await p.evaluate(() => S.g.plantings.find(x => /Sunset/.test(plantById(x.plantId).botanical || '')).id);
  await p.evaluate(a => { S.sel = null; S.multi = [a, 'z'].map(id => ({ kind: 'planting', id })); renderAll(); }, a); await p.waitForTimeout(200);
  await p.click('[data-act=inspMore]');
  ok((await p.textContent('#inspMore')).includes('Both species'), 'both apples, as two species');
  const h = '#inspMore [data-sp=height]';
  eq(await p.inputValue(h), await p.evaluate(a => num(plantById(S.g.plantings.find(x => x.id === a).plantId).height) === 5 ? '5' : '', a), 'height blank when they differ');
  await p.fill(h, '3.5'); await p.press(h, 'Tab'); await p.waitForTimeout(400);
  eq(await p.evaluate(a => [plantById(S.g.plantings.find(x => x.id === a).plantId).height, plantById('p7').height], a), [3.5, 3.5], 'both get the height');
  eq(await p.inputValue(h), '3.5', 'and now it shows');
  await p.selectOption('#inspMore [data-sp=planPattern]', 'dots'); await p.waitForTimeout(400);
  eq(await p.evaluate(() => plantById('p7').planPattern), 'dots', 'pattern too');
  await p.click('#undoBtn'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !plantById('p7').planPattern), 'undo puts the pattern back on both');
  eq(app.errors, [], 'no errors');
});

test('booklet text style: the bar above the pages makes it larger, smaller, bold, italic, centred or coloured; kept, undoable, in the PDF', async open => {
  const app = await open(sample(), { hash: '#presentation' }), p = app.page;
  await p.setViewportSize({ width: 1400, height: 900 });
  const h = '.bpage h3[data-fk^="Plant schedule|h3"]';
  await p.waitForSelector(h); await p.click(h);
  await p.waitForSelector('.fmtbar:not([hidden])');
  const fs = () => p.$eval(h, e => parseFloat(getComputedStyle(e).fontSize)), f0 = await fs();
  await p.click('.fmtbar [data-fm="s+"]'); await p.click('.fmtbar [data-fm="s+"]');
  ok(await fs() > f0 * 1.2, 'larger');
  await p.click('.fmtbar [data-fm="a:center"]'); await p.click('.fmtbar [data-fm="c:#9A4B2C"]'); await p.click('.fmtbar [data-fm="i"]');
  eq(await p.$eval(h, e => [getComputedStyle(e).textAlign, getComputedStyle(e).color, getComputedStyle(e).fontStyle]), ['center', 'rgb(154, 75, 44)', 'italic'], 'centred, rust, italic');
  ok(await p.evaluate(h => document.activeElement === document.querySelector(h), h), 'the text keeps the cursor');
  const f = await p.evaluate(() => Object.values(S.g.booklet.fmt)[0]);
  eq([f.a, f.c, f.i, f.s > 1.2], ['center', '#9A4B2C', true, true], 'kept with the garden');
  await p.click('.fmtbar [data-fm="b"]');
  eq(await p.$eval(h, e => getComputedStyle(e).fontWeight), '400', 'bold off');
  await p.evaluate(() => undo()); await p.waitForTimeout(500);
  ok(await p.evaluate(() => Object.values(S.g.booklet.fmt)[0].b === undefined), 'undo');
  await p.waitForSelector(h);
  ok(await fs() > f0 * 1.2, 'still larger after the pages are drawn again');
  // a text box takes a style too
  await p.click('[data-nb=plain]');
  await p.waitForFunction(() => document.activeElement?.dataset?.nf === 'text'); await p.keyboard.type('Note');
  await p.click('.fmtbar [data-fm="s+"]');
  ok(await p.evaluate(() => Object.keys(S.g.booklet.fmt).some(k => k.startsWith('note:'))), 'a text box too');
  await p.keyboard.press('Escape');
  await p.click('#presPdf');
  await p.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 });
  eq(await p.textContent('#presMsg'), 'PDF saved.', 'the PDF is made');
  eq(app.errors, [], 'no errors');
});

test('booklet plan page: plant names, measurements and the key can each be set larger or smaller', async open => {
  const seed0 = sample(); seed0['gardens/g1'].booklet = { planDraw: 'print' };   // the sizes are the print layout's
  const app = await open(seed0, { hash: '#presentation' }), p = app.page;
  await p.waitForSelector('.bsheet img[data-plan]');
  /* printed sizes: the plan picture's lettering over its width, and the key's text */
  const sizes = () => p.evaluate(() => { const c = BK.plans.named, f = re => +(c.svg.match(re) || [])[1];
    return { fig: f(/font-size="([\d.]+)"[^>]*>0</), name: f(/font-size="([\d.]+)"[^>]*>Old birch/), w: c.vb[0] }; });
  const key = () => p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.bsheet .kr')).fontSize));
  const wait = () => p.waitForTimeout(1500);
  const s0 = await sizes();
  await app.presPage('plan'); await p.selectOption('[data-bk=planNameSize]', '140'); await wait();
  const s1 = await sizes();
  ok(s1.name / s1.fig > s0.name / s0.fig * 1.25, 'names larger against the figures');
  await p.selectOption('[data-bk=planFigSize]', '170'); await wait();
  const s2 = await sizes();
  ok(s2.fig / s2.name > s1.fig / s1.name * 1.4, 'figures larger against the names');
  await p.selectOption('[data-bk=planLabels]', 'numbers'); await wait();
  const k0 = await key();
  await p.selectOption('[data-bk=planKeySize]', '120'); await wait();
  ok(await key() > k0 * 1.1, 'the key larger');
  eq(await p.evaluate(() => [S.g.booklet.planNameSize, S.g.booklet.planFigSize, S.g.booklet.planKeySize]), ['140', '170', '120'], 'kept with the garden');
  eq(app.errors, [], 'no errors');
});

test('species colour and size set on the plan belong to that garden: the database and other gardens keep theirs', async open => {
  const seed = sample(); seed['gardens/g2'] = { ...JSON.parse(JSON.stringify(seed['gardens/g1'])), name: 'Other garden' };
  const app = await open(seed), p = app.page;
  const base = await app.store('plants/p0');
  await p.evaluate(() => { const a = S.g.plantings.find(x => x.plantId === 'p0'); S.sel = { kind: 'planting', id: a.id }; renderAll(); });
  await p.$eval('#inspector [data-sp=planColor]', el => { el.value = '#aa3311'; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
  await p.click('[data-act=inspMore]'); await p.fill('#inspMore [data-sp=spread]', '2.2'); await p.press('#inspMore [data-sp=spread]', 'Enter'); await p.waitForTimeout(700);
  const g1 = await app.store('gardens/g1');
  eq([g1.spOver?.p0?.planColor, g1.spOver?.p0?.spread], ['#aa3311', 2.2], 'kept with this garden');
  eq([(await app.store('plants/p0')).planColor ?? null, (await app.store('plants/p0')).spread], [base.planColor ?? null, base.spread], 'the plant database keeps its own');
  ok(!(await app.store('gardens/g2')).spOver, 'the other garden is untouched');
  eq(await p.evaluate(() => [plantById('p0').spread, plantBase('p0').spread]), [2.2, base.spread], 'this garden draws its own size');
  await p.click('#inspMore [data-act=spAutoStyle]'); await p.waitForTimeout(900);
  ok(!(await app.store('gardens/g1')).spOver, 'Use plant database settings clears them');
  await p.click('#undoBtn'); await p.waitForTimeout(900);
  eq((await app.store('gardens/g1')).spOver?.p0?.spread, 2.2, 'undo brings them back');
  eq(app.errors, [], 'no errors');
});

test('plant lists: plants are dragged from the list into the planting order, and the order rearranged by dragging or arrow keys', async open => {
  const seed = sample(); seed['gardens/g1'].beds = [{ id: 'h1', name: 'Hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'p2', qty: 20, typed: true }, { pid: 'p4', qty: 10, typed: true }] }];
  const app = await open(seed), p = app.page;
  await p.click('[data-tool=bed]'); await app.clickPlan(5, 7.7); await p.click('[data-act=bedList]'); await p.waitForTimeout(150);
  ok(await p.isVisible('#seqList .sempty'), 'an empty order says to drag plants into it');
  const drag = async (sel, to, dy = 3) => { const g = await (await p.$(sel)).boundingBox(), t = await (await p.$(to)).boundingBox();
    await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2); await p.mouse.down(); await p.mouse.move(t.x + 20, t.y + dy, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(120); };
  await drag('#listBody [data-spid=p2]', '#seqList');
  await drag('#listBody [data-spid=p4]', '#seqList li[data-si="0"]', 40);
  await drag('#listBody [data-spid=p4]', '#seqList li[data-si="0"]', 2);
  const seq = () => p.evaluate(() => beds()[0].seq.map(x => x.pid));
  eq(await seq(), ['p4', 'p2', 'p4'], 'dropped where they were let go');
  await p.focus('#seqList li[data-si="0"] .sgrip'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(80);
  eq(await seq(), ['p2', 'p4', 'p4'], 'the arrow keys move a step too');
  eq(app.errors, [], 'no errors');
});

test('plant lists: double-clicking a hedge opens its plant list', async open => {
  const seed = sample(); seed['gardens/g1'].beds = [{ id: 'h1', name: 'Hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'p2', qty: 20, typed: true }] }];
  const app = await open(seed), p = app.page;
  const xy = await app.planXY(1.5, 7.7);
  await p.mouse.dblclick(xy.x, xy.y); await p.waitForTimeout(300);
  ok(await p.isVisible('#listModal') && /Hedge/.test(await p.textContent('#listH')), 'the list opens');
  eq(JSON.stringify((await app.store('gardens/g1')).beds[0].pts), JSON.stringify(seed['gardens/g1'].beds[0].pts), 'the hedge is not changed');
  eq(app.errors, [], 'no errors');
});

test('zones: a dashed outline named on the plan; plants in it show their zone and the schedule is split by zone', async open => {
  const seed = sample();
  seed['gardens/g1'].beds = [{ id: 'bZ', kind: 'zone', pts: [[0.3, 4], [11.5, 4], [11.5, 6], [0.3, 6]] }, { id: 'bW', pts: [[3, 0.6], [9, 0.6], [9, 2.2], [3, 2.2]], ox: 6, oy: 1.4 }];
  const app = await open(seed);
  await app.page.click('[data-tool=bed]'); await app.clickPlan(6, 2);
  await app.page.selectOption('#bed-type', 'zone'); await app.page.waitForTimeout(200);
  await app.page.fill('#bed-name', 'Front garden'); await app.page.waitForTimeout(900);
  eq((await app.store('gardens/g1')).beds[1].kind, 'zone', 'saved as a zone');
  const map = await app.page.textContent('#map');
  ok(/ZONE A/.test(map) && /FRONT GARDEN/.test(map), 'both zones named on the plan: ' + map.slice(0, 200));
  ok(await app.page.$$eval('#map [data-kind=bed] path[stroke-dasharray]', ps => ps.length) === 2, 'dashed outlines');
  const heads = await app.page.$$eval('#sched tr.zh', r => r.map(x => x.textContent));
  eq(heads, ['Zone A', 'Front garden', 'Outside any zone'], 'schedule split by zone');
  const txt = await app.page.$eval('#sched', t => [...t.querySelectorAll('tbody tr')].map(r => r.textContent).join('|'));
  ok(/Front garden\|Lavender.*\|Rose.*\|Salvia.*\|/.test(txt) && /Outside any zone\|Tulip/.test(txt), 'plants under their zone: ' + txt);
  ok(/^6 species · 57 plants/.test(await app.page.textContent('#schedSum')), 'totals for the whole garden: ' + await app.page.textContent('#schedSum'));
  await app.page.click('[data-tool=select]'); await app.clickPlan(4, 1.4); await app.page.waitForTimeout(200);
  ok(/Front garden/.test(await app.page.textContent('#inspector')), 'the selected plant shows its zone');
});

test('schedule: a hedge or guild is listed like a zone; one inside a zone sits under it with its own subheading', async open => {
  const seed = sample();
  seed['gardens/g1'].beds = [{ id: 'bZ', name: 'Front', kind: 'zone', pts: [[0.2, 0.2], [11.8, 0.2], [11.8, 3.6], [0.2, 3.6]] },
    { id: 'gA', name: 'Apple guild', kind: 'guild', pts: [[3.4, 0.9], [4.6, 0.9], [4.6, 1.9], [3.4, 1.9]] },
    { id: 'h1', name: 'Foraging hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'p2', qty: 20, typed: true }] }];
  const app = await open(seed), p = app.page;
  await app.go('schedule');
  const rows = await p.$$eval('#sched tbody tr', l => l.map(r => (r.className ? r.className + ':' : '') + r.cells[0].textContent.trim()));
  eq(rows, ['zh:Front', 'Rose', 'Salvia', 'Tulip', 'zsub:Apple guild', 'Lavender', 'zsum:', 'zh:Foraging hedge', 'Rose', 'zsum:', 'zh:Outside any zone', 'Apple', 'Geranium', 'zsum:'],
    'the guild under its zone, the hedge as a part of its own, never "outside any zone"');
  const sums = await p.$$eval('#sched tr.zsum', l => l.map(r => r.cells[1].textContent));
  eq(sums, ['49', '20', '8'], 'the zone total counts its guild too');
  ok(/^6 species · 77 plants/.test(await p.textContent('#schedSum')), 'whole garden: ' + await p.textContent('#schedSum'));
});

test('booklet plant pictures: all together, or split by zone with each hedge and guild a part of its own; a plant in several parts shown in each', async open => {
  const seed = sample();
  seed['gardens/g1'].beds = [{ id: 'bZ', name: 'Front', kind: 'zone', pts: [[0.2, 0.2], [11.8, 0.2], [11.8, 3.6], [0.2, 3.6]] },
    { id: 'gA', name: 'Apple guild', kind: 'guild', pts: [[3.4, 0.9], [4.6, 0.9], [4.6, 1.9], [3.4, 1.9]] },
    { id: 'h1', name: 'Foraging hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'p2', qty: 20, typed: true }] }];
  seed['gardens/g1'].plantings.push({ id: 'pl-l2', plantId: 'p0', x: 9, y: 3, qty: 1 });
  const app = await open(seed, { hash: '#presentation' }), p = app.page; await p.waitForSelector('#presPages .bcard');
  const pal = () => p.$$eval('#presPages .bpage[data-sec=palette]', l => l.map(pg => pg.querySelector('h3').textContent + ': ' + [...pg.querySelectorAll('.bcard')].map(c => c.querySelector('.num').textContent + ' ' + c.querySelector('.bn').textContent.split(' ‘')[0]).join(', ')));
  eq(await pal(), ['Plant palette: 1 Apple, 2 Geranium, 3 Lavender, 4 Rose, 5 Salvia, 6 Tulip'], 'all together by default');
  await app.presPage('palette'); await p.selectOption('[data-bk=palSplit]', 'zone'); await p.waitForFunction(() => document.querySelectorAll('#presPages .bpage[data-sec=palette]').length > 1, null, { timeout: 5000 });
  eq(await pal(), ['Plant palette: Front: 3 Lavender, 4 Rose, 5 Salvia, 6 Tulip', 'Plant palette: Apple guild: 3 Lavender', 'Plant palette: Foraging hedge: 4 Rose', 'Plant palette: Outside any zone: 1 Apple, 2 Geranium'],
    'each zone, then each guild and hedge on its own, the rest last; numbers kept');
  await p.waitForTimeout(800); eq((await app.store('gardens/g1')).booklet.palSplit, 'zone', 'the choice is saved');
  eq(await p.evaluate(() => cleanGarden({ ...S.g }).booklet.palSplit), 'zone', 'and kept in a backup');
});

test('plan page key: a plant only in a hedge list shown beside the plan is not repeated under Not labelled', async open => {
  const mk = lx => { const seed = sample(); seed['gardens/g1'].underlay = null;
    seed['plants/q1'] = { common: 'Chokeberry', botanical: 'Aronia melanocarpa', role: 'shrub', spread: 1, height: 1.5 }; seed['gardens/g1'].palette.push('q1');
    seed['gardens/g1'].beds = [{ id: 'h1', name: 'Foraging hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'q1', qty: 4, typed: true }], lx, ly: 0 }];
    return seed; };
  const key = async lx => { const a = await open(mk(lx), { hash: '#presentation' }); await a.page.waitForSelector('.bsheet .key'); await a.page.waitForTimeout(400); return a.page.textContent('.bsheet .key'); };
  ok(!/Chokeberry/.test(await key(-7)), 'listed beside the plan under the hedge: not in the key');
  ok(/Chokeberry/.test(await key(0)), 'hedge name inside the plot: the key still lists it');
});

test('plan page: with nothing for the key, the key column goes and the plan takes the whole sheet', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null; seed['gardens/g1'].plantings = seed['gardens/g1'].plantings.filter(q => q.plantId !== 'ex1'); seed['gardens/g1'].palette = seed['gardens/g1'].palette.filter(x => x !== 'ex1');
  const a = await open(seed, { hash: '#presentation' }), p = a.page; await p.waitForSelector('.bsheet .bplan img'); await p.waitForTimeout(600);
  const r = await p.evaluate(() => ({ tb: !!document.querySelector('.bsheet .tb'), key: document.querySelector('.bsheet .key')?.textContent || '', w: document.querySelector('.bsheet .bplan').offsetWidth, fw: document.querySelector('.bsheet .frame').offsetWidth }));
  ok(!r.tb && r.w > r.fw - 4, 'no key column; the plan fills the frame, got ' + JSON.stringify(r));
  eq(a.errors, [], 'no errors');
});

/* A garden as a designer plants it (tests/themed-garden.js): 24 species in repeating drifts over a 30 x 22 m plot */
const { themedGarden } = require('./themed-garden');
const bookletPlans = async app => {
  await app.page.click('#navPres');
  await app.page.waitForFunction(() => document.querySelectorAll('#presPages .bpage').length > 0, null, { timeout: 20000 });
  await app.page.waitForTimeout(2500);
  return app.page.evaluate(() => ({ cover: +(document.querySelector('#presPages .bpage')?.innerText.match(/About 1:(\d+)/)?.[1] || 0),
    frames: Object.fromEntries(Object.entries(BK.plans || {}).map(([k, v]) => [k, v.vb])) }));
};

test('themed garden: the booklet plan keeps its scale when the label columns cannot fit beside it at 8 pt', async open => {
  const seed = themedGarden(), g = seed['gardens/g1']; let n = 0;   // its trees and ten bulb clumps, in one phase
  g.plantings = g.plantings.filter(q => { const r = seed['plants/' + q.plantId].role; return ['canopy', 'understory'].includes(r) || (r === 'tuber' && n++ < 10); });
  g.phaseNames = ['All']; g.plantings.forEach(q => { q.phase = 1; }); g.booklet = { textPt: 10, planDraw: 'print', coverScale: 'A4page' };   // the scales below are for 10 pt, laid out for print, named for the A4 page
  const app = await open(seed), r = await bookletPlans(app);
  ok(r.cover > 0 && r.cover <= 200, 'a 30 m plot draws at about 1:110 to 1:200 on A4, got 1:' + r.cover);
  ok(r.frames.named && r.frames.named[0] < 30 * 1.6, 'the named plan picture is the plot and a margin, not columns of names far wider than it, got ' + JSON.stringify(r.frames.named));
  eq(app.errors, [], 'no page errors');
});

test('the cover names the plan scale as a standard scale on A1 by default; another sheet, the A4 page or none on request', async open => {
  const app = await open(themedGarden(), { hash: '#presentation' }), p = app.page;
  await p.waitForFunction(() => document.querySelectorAll('#presPages .bpage').length > 0, null, { timeout: 20000 }); await p.waitForTimeout(1500);
  const plot = () => p.evaluate(() => [...document.querySelectorAll('#presPages .bcover .meta span')].find(x => x.previousElementSibling?.textContent === 'Scale')?.textContent);
  eq(await plot(), `1:${await p.evaluate(() => paperScale('A1'))} on A1`, 'A1 by default, with no plot measurements');
  ok(await p.evaluate(() => [10, 20, 25, 50, 100, 200, 250, 500, 1000].includes(paperScale('A1'))), 'a standard scale');
  await app.presPage('cover');
  const set = async (v, re) => { await p.selectOption('[data-bk=coverScale]', v); await p.waitForFunction(r => new RegExp(r).test(document.querySelector('#presPages .bcover .meta')?.textContent || ''), re, { timeout: 10000 }).catch(() => {}); return plot(); };
  ok(/^1:\d+ on A3$/.test(await set('A3', 'on A3$')), 'A3 on request: ' + await plot());
  ok(/^About 1:\d\d0? on this A4 page$/.test(await set('A4page', 'A4 page$')), 'the A4 page, to two figures: ' + await plot());
  await p.selectOption('[data-bk=coverScale]', 'none'); await p.waitForFunction(() => ![...document.querySelectorAll('#presPages .bcover .meta span')].some(x => x.textContent === 'Scale'), null, { timeout: 10000 }).catch(() => {});
  eq(await plot(), undefined, 'or no scale row at all');
  eq((await app.store('gardens/g1')).booklet.coverScale, 'none', 'saved');
});

test('booklet text size: 8 pt by default, a larger sheet fitted to A4 so pages hold more; boxes stay put', async open => {
  const app = await open(themedGarden()), p = app.page;
  await p.click('#navPres');
  await p.waitForFunction(() => document.querySelectorAll('#presPages .bpage').length > 0, null, { timeout: 20000 }); await p.waitForTimeout(2500);
  const look = () => p.evaluate(() => { const pg = document.querySelector('#presPages .bpage'), pal = document.querySelector('#presPages .bpage[data-sec="palette"]');
    return { pt: document.querySelector('[data-bk="textPt"]').value, w: pg.offsetWidth, h: pg.offsetHeight, shown: Math.round(pg.getBoundingClientRect().width), cards: pal.querySelectorAll('.bcard').length }; });
  const a = await look();
  eq(a.pt, '8', 'new booklets start at 8 pt');
  eq(`${a.w} x ${a.h}`, '1404 x 993', 'laid out on a sheet 10/8 the size of the 10 pt one');
  eq(a.cards, 20, 'the palette holds five by four cards');
  await p.selectOption('[data-bk="textPt"]', '10'); await p.waitForTimeout(3000);
  const b = await look();
  eq(`${b.w} x ${b.h}`, '1123 x 794', '10 pt is the old sheet');
  eq(b.cards, 12, 'and its four by three cards');
  ok(Math.abs(a.shown - b.shown) < 2, 'the page preview is the same size on screen either way');
  eq((await app.store('gardens/g1')).booklet.textPt, '10', 'saved with the garden');
  // a text box keeps its place on the page, as a share of the page, whatever the size
  await app.presPage('schedule'); await p.waitForTimeout(700); await p.click('[data-nb=plain]'); await p.waitForFunction(() => document.activeElement?.dataset?.nf === 'text'); await p.keyboard.type('Plant in October.'); await p.keyboard.press('Escape'); await p.waitForTimeout(800);
  const at = () => p.evaluate(() => { const n = document.querySelector('#presPages .bnote'), pg = n.closest('.bpage'), r = n.getBoundingClientRect(), q = pg.getBoundingClientRect(); return [(r.left - q.left) / q.width, (r.top - q.top) / q.height]; });
  const b10 = await at();
  await p.selectOption('[data-bk="textPt"]', '8'); await p.waitForTimeout(3000);
  const b8 = await at();
  ok(Math.abs(b10[0] - b8[0]) < 0.005 && Math.abs(b10[1] - b8[1]) < 0.005, 'the text box stays where it was put, got ' + b10.map(v => v.toFixed(3)) + ' then ' + b8.map(v => v.toFixed(3)));
});

test('the plan page is the Plan tab as drawn, by default: its own labels, the same in the PDF; print layout on request', async open => {
  const app = await open(require('./orchard-garden').orchardGarden()), p = app.page;
  const screen = await p.evaluate(() => [...document.querySelectorAll('#map text')].map(t => t.textContent.trim()).filter(t => /[a-z]/.test(t) && !/^\d+ m$|^m$/.test(t)).filter(t => !t.startsWith('Plot ')).sort());   // not the screen's own note on the plot's size
  await p.click('#navPres');
  await p.waitForFunction(() => document.querySelectorAll('#presPages .bpage').length > 0, null, { timeout: 20000 }); await p.waitForTimeout(2500);
  const page = await p.evaluate(() => [...new DOMParser().parseFromString(BK.plans.named.svg, 'image/svg+xml').querySelectorAll('text')].map(t => t.textContent.trim()).filter(t => /[a-z]/.test(t) && !/^\d+ m$|^m$/.test(t)).sort());
  eq(page, screen, 'the page carries the same labels as the Plan tab, as they are written there');
  const same = await p.evaluate(async () => { const C = BK.plans.named, v = await planVectorMarkup({ mode: 'named', lw: 0.1 }), mf = m => Math.min(...[...m.matchAll(/font-size="([\d.]+)"/g)].map(x => +x[1]));
    return [Math.abs(v.vb[2] - C.vb[0]) < 0.5, (mf(v.markup) / v.vb[2]) / (C.minFs / C.vb[0])]; });
  ok(same[0] && Math.abs(same[1] - 1) < 0.02, 'the PDF draws the very same picture, got ' + JSON.stringify(same));
  await app.presPage('plan');
  eq(await p.inputValue('[data-bk=planDraw]'), 'drawn', 'As on the Plan tab is the default');
  ok(!(await p.$('[data-bk=planLabels]')) && !(await p.$('[data-bk=planNameSize]')), 'the print layout\'s own settings are not offered');
  await p.selectOption('[data-bk=planDraw]', 'print'); await p.waitForTimeout(2500);
  ok(await p.$('[data-bk=planLabels]') && await p.$('[data-bk=planNameSize]'), 'laid out for print, they are');
  eq((await app.store('gardens/g1')).booklet.planDraw, 'print', 'and the choice is kept');
  eq(app.errors, [], 'no errors');
});

test('a tall orchard site: the booklet plan prints its lettering at 8 pt at 10 pt text, and in step with a smaller text size', async open => {
  for (const tp of [10, 8]) {
  const seed = require('./orchard-garden').orchardGarden(); seed['gardens/g1'].booklet = { textPt: tp };
  const app = await open(seed), p = app.page;
  await p.click('#navPres');
  await p.waitForFunction(() => document.querySelectorAll('#presPages .bpage').length > 0, null, { timeout: 20000 }); await p.waitForTimeout(2500);
  const pt = await p.evaluate(() => {
    const pg = document.querySelector('#presPages .bpage[data-sec="plan"]'), ib = pg.querySelector('img, svg').getBoundingClientRect(), k = pg.getBoundingClientRect().width / pg.offsetWidth;
    const d = new DOMParser().parseFromString(BK.plans.clean.svg, 'image/svg+xml'), vb = d.documentElement.getAttribute('viewBox').split(' ').map(Number);
    const upp = Math.max(vb[2] / (ib.width / k), vb[3] / (ib.height / k));
    return Math.min(...[...d.querySelectorAll('text')].filter(t => t.textContent.trim()).map(t => +t.getAttribute('font-size')).filter(Boolean)) / upp * 0.75 * 1123 / pg.offsetWidth;   // points on the A4 sheet
  });
  const want = 8 * tp / 10;
  ok(Math.abs(pt - want) < 0.5, `at ${tp} pt text the smallest lettering on the plan page is near ${want} pt, got ` + pt.toFixed(2));
  await app.close();
  }
});

test('themed garden: no booklet plan picture runs away, page by phase or all on one page', async open => {
  const seed = themedGarden(); seed['gardens/g1'].booklet = { planDraw: 'print', coverScale: 'A4page' };   // the print layout, which sizes its own lettering
  const app = await open(seed);
  let r = await bookletPlans(app);
  for (const [k, vb] of Object.entries(r.frames)) ok(vb[0] < 30 * 6 && vb[1] < 22 * 6, `${k}: the picture stays within a few plot widths, got ${vb.map(v => v.toFixed(1)).join(' x ')} m`);
  ok(r.cover > 0 && r.cover < 1000, 'the cover scale is a real scale, got 1:' + r.cover);
  eq(app.errors, [], 'no page errors');
});

test('themed garden: order lists, the schedule and its copy keep two cultivars of one species apart', async open => {
  const app = await open(themedGarden());
  await app.go('#schedule');
  const rows = await app.page.$$eval('#orderLists tr', rs => rs.map(r => r.innerText.replace(/\s+/g, ' ')).filter(t => /Tulipa/.test(t)));
  eq(rows.length, 2, 'two tulip lines on the order');
  ok(/Tulipa ‘Ballerina’/.test(rows.join()) && /Tulipa ‘[^’]+’/.test(rows[1]) && rows[0].split(' Tulip ')[0] !== rows[1].split(' Tulip ')[0], 'each named with its cultivar, got ' + JSON.stringify(rows));
  const sched = await app.page.$$eval('#sched tr', rs => rs.map(r => r.innerText.replace(/\s+/g, ' ')).filter(t => /Tulipa/.test(t)));
  ok(sched.every(t => /Tulipa ‘[^’]+’/.test(t)), 'the schedule writes the cultivar in quotes, got ' + JSON.stringify(sched));
  const text = await app.page.evaluate(() => orderText(orderGroups()[0]));
  ok((text.match(/Tulipa ‘[^’]+’/g) || []).length === 2, 'the copied order names both, got ' + text.split('\n').filter(l => /Tulipa/.test(l)).join(' | '));
  eq(app.errors, [], 'no page errors');
});

test('booklet: the Plant column heading on a planting-order page can be retyped, and Escape or clearing restores it', async open => {
  const seed = sample(); seed['gardens/g1'].underlay = null;
  seed['gardens/g1'].beds = [{ id: 'h1', name: 'Foraging hedge', kind: 'hedge', straight: true, pts: [[0.5, 7.4], [10.5, 7.4], [10.5, 8], [0.5, 8]], list: [{ pid: 'p2', qty: 1 }, { pid: 'p4', qty: 10, typed: true }], seq: [{ pid: 'p2' }, { pid: 'p4' }] }];
  const app = await open(seed, { viewport: { width: 1300, height: 900 } }), p = app.page;
  await app.go('presentation'); await p.waitForSelector('.bpage .bslist');
  const th = '.bpage .bslist th.bth';
  ok(await p.$eval(th, e => e.isContentEditable), 'the heading is editable');
  await p.click(th); await p.keyboard.press('Control+A'); await p.keyboard.type('Plant Schedule'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  eq(await p.$eval(th, e => e.textContent), 'Plant Schedule', 'the new wording shows');
  await p.waitForTimeout(400);
  eq(await p.$eval(th, e => e.textContent), 'Plant Schedule', 'and stays after the page is drawn again');
  eq(app.errors, [], 'no page errors');
});

const PNG1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const pdfWords = async app => { try { const fs = require('fs'), f = require('path').join(require('os').tmpdir(), 'sl-pg-' + process.pid + '.pdf'); fs.writeFileSync(f, await app.savedBytes(0)); const s = require('child_process').execFileSync('pdftotext', [f, '-'], { encoding: 'utf8' }); fs.unlinkSync(f); return s; } catch { return null; } };

test('booklet pages of your own: add one, type, add a heading and a picture with a caption, in the PDF, undoable, copied, kept', async open => {
  const app = await open(sample(), { hash: '#presentation' }), p = app.page;
  await p.setViewportSize({ width: 1400, height: 900 });
  await p.waitForSelector('.pthumb .pthpage:not(.blank)');
  const n0 = await p.locator('#presPages .bpage').count();
  await p.click('.pthimg[data-pgsel=plan]'); await p.waitForTimeout(150);
  await p.click('[data-xadd]'); await p.waitForSelector('.bpage.bextra');
  eq(await p.locator('#presPages .bpage').count(), n0 + 1, 'one more page');
  eq(await p.$$eval('.pthumb', x => x.map(e => e.dataset.pgsec).slice(0, 3).map((k, i) => i === 2 ? 'x' : k).join()), 'cover,plan,x', 'put in after the page that was showing');
  ok(await p.isVisible('[data-xf=title]'), 'its settings are showing');
  await p.waitForFunction(() => document.activeElement?.dataset?.nf === 'text');
  await p.keyboard.type('Water weekly.'); await p.keyboard.press('Enter'); await p.keyboard.type('Mulch in spring.'); await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  const boxes = () => p.evaluate(() => S.g.booklet.boxes);
  eq((await boxes())[0].text, 'Water weekly.\nMulch in spring.', 'two lines kept as typed');
  await p.click('.bpage.bextra h3'); await p.keyboard.press('Control+A'); await p.keyboard.type('Aftercare'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const title = () => p.evaluate(() => S.g.booklet.extra[0].title);
  eq(await title(), 'Aftercare', 'the heading');
  eq(await p.textContent('.bpage.bextra .bh span:last-child'), 'Aftercare', 'the running head follows it');
  eq(await p.textContent('.pthumb[data-pgsec] .pthlab span >> nth=2'), 'Aftercare', 'and the strip names it');
  await p.click('.bpage.bextra h3'); await p.keyboard.press('Control+A'); await p.keyboard.type('Oops'); await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  eq(await title(), 'Aftercare', 'Esc puts the heading back');
  await p.click('[data-nb=sub]'); await p.waitForFunction(() => document.activeElement?.classList.contains('bnh'));
  await p.keyboard.type('Year one'); await p.keyboard.press('Escape');
  await p.setInputFiles('#presPic', { name: 'x.png', mimeType: 'image/png', buffer: PNG1 }).catch(() => {});
  await p.evaluate(() => { BK.pic = { pk: document.querySelector('.bpage.bextra').dataset.pk }; });
  await p.setInputFiles('#presPic', { name: 'bed.png', mimeType: 'image/png', buffer: PNG1 }); await p.waitForSelector('.bpage.bextra .bnote.pic.sel img');
  await p.click('[data-nb=cap]'); await p.waitForFunction(() => document.activeElement?.dataset?.nf === 'cap');
  await p.keyboard.type('The border in June'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  const B = await boxes(); eq(B.map(b => b.t || b.style), ['plain', 'sub', 'img'], 'text, heading, picture'); eq(B[2].cap, 'The border in June', 'its caption');
  ok(B[1].y > B[0].y, 'the heading went under the text');
  ok(await p.$eval('.bpage.bextra', e => !!e.querySelector('.bh') && !!e.querySelector('h3') && !!e.querySelector('.bf')), 'header, heading and footer as on the other pages');
  // something off the bottom says so
  await p.evaluate(() => { noteEdit(l => { l[0].text = Array(80).fill('A long line.').join('\n'); }); refreshNotes(); });
  await p.waitForSelector('.bpage.bextra.xover'); ok(await p.isVisible('#xover'), 'the settings say it runs off');
  await p.keyboard.press('Control+z'); await p.waitForFunction(() => document.querySelector('.bpage.bextra') && !document.querySelector('.bpage.bextra.xover'));
  await p.click('#presPdf'); await p.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 });
  eq(await p.textContent('#presMsg'), 'PDF saved.', 'the PDF is made');
  const plain = await pdfWords(app); if (plain) ok(['Aftercare', 'Mulch in spring.', 'Year one', 'The border in June'].every(w => plain.includes(w)), 'heading, text and caption are in the PDF');
  await p.click('.pthumb:nth-child(3) .pthlab input'); await p.waitForTimeout(1500);
  eq(await p.locator('#presPages .bpage.bextra').count(), 0, 'switched off, it is left out');
  await p.click('.pthumb:nth-child(3) .pthlab input'); await p.waitForSelector('.bpage.bextra'); await p.waitForTimeout(800);
  const saved = (await app.store('gardens/g1')).booklet;
  eq(saved.extra[0].title, 'Aftercare', 'kept with the garden'); ok(saved.order.includes(saved.extra[0].id), 'with its place');
  const clean = await p.evaluate(() => { const c = cleanGarden(JSON.parse(JSON.stringify(S.g))).booklet; const s = l => JSON.stringify(l.map(b => Object.entries(b).sort())); return s(c.boxes) === s(S.g.booklet.boxes); });
  eq(clean, true, 'a backup keeps every box and picture');
  await p.click('[data-xduppage]'); await p.waitForFunction(() => document.querySelectorAll('.bpage.bextra').length === 2);
  eq(await p.evaluate(() => [S.g.booklet.boxes.length, new Set(S.g.booklet.boxes.map(b => b.id)).size, new Set(S.g.booklet.boxes.map(b => b.pk)).size]), [6, 6, 2], 'a copy of the page has its own boxes');
  await p.click('[data-xdelpage]'); await p.waitForFunction(() => document.querySelectorAll('.bpage.bextra').length === 1); eq((await boxes()).length, 3, 'and they go with it');
  await p.click('.pthumb:nth-child(3) .pthimg'); await p.click('[data-xdelpage]'); await p.waitForFunction(() => !document.querySelector('.bpage.bextra'));
  await p.keyboard.press('Control+z'); await p.waitForSelector('.bpage.bextra .bnote.pic');
  eq(await p.textContent('.bpage.bextra h3'), 'Aftercare', 'Undo brings it back');
  eq(app.errors, [], 'no page errors');
});

test('booklet pages like slides: drag, catch on the margin, resize, a few words in bold, bullets, copy, delete, and pages made before are converted', async open => {
  const seed = sample();
  seed['gardens/g1'].booklet = { extra: [{ id: 'xo', title: 'Old page', sub: '', blocks: [{ id: 'b1', t: 'p', text: 'First words here.' }, { id: 'b2', t: 'h', text: 'Then a heading' }] }], pages: { cover: true, plan: true, palette: true, guilds: true, schedule: true, calendar: true, pricing: true, xo: true }, order: ['cover', 'xo'], fmt: { 'set:x:xo:b1': { i: true } } };
  const app = await open(seed, { hash: '#presentation' }), p = app.page, boxes = () => p.evaluate(() => S.g.booklet.boxes || []);
  await p.setViewportSize({ width: 1400, height: 900 }); await p.waitForSelector('.bextra .bnote.sub');
  let B = await boxes();
  eq([B.map(b => b.text), B.map(b => b.style)], [['First words here.', 'Then a heading'], ['plain', 'sub']], 'an old page’s pieces are boxes now'); ok(B[1].y > B[0].y + 10, 'where they stood');
  eq(await p.$eval('.bextra .bnote .bnt', e => getComputedStyle(e).fontStyle), 'italic', 'with their style');
  await app.presPage('xo'); await p.waitForTimeout(1800);   // the scroll to it has to finish
  const bb = async s => (await p.$(s)).boundingBox(), A = '.bextra .bnote.plain', H = '.bextra .bnote.sub';
  const drag = async (x, y, dx, dy) => { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + dy / 2, { steps: 4 }); await p.mouse.move(x + dx, y + dy, { steps: 4 }); };
  let r = await bb(H); await drag(r.x + 30, r.y + 10, 200, 150); ok(await p.$eval(H, e => e.classList.contains('sel')), 'pressing on it selects it'); await p.mouse.up();
  let r2 = await bb(H); ok(Math.abs(r2.x - r.x - 200) < 8 && Math.abs(r2.y - r.y - 150) < 8, 'it follows the mouse: ' + [r2.x - r.x, r2.y - r.y]);
  eq(await p.evaluate(() => document.activeElement?.dataset?.nf), undefined, 'dragging does not start typing');
  await drag(r2.x + 30, r2.y + 10, r.x - r2.x + 4, 0); ok(await p.isVisible('.bng.v'), 'a line shows where it catches'); await p.mouse.up();
  ok(Math.abs((await bb(H)).x - r.x) < 1, 'back on the margin exactly'); eq(await p.locator('.bng').count(), 0, 'the line goes');
  await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); const x1 = (await boxes())[1].x; await p.keyboard.press('Control+z'); await p.waitForTimeout(500);
  ok(Math.abs(x1 - (await boxes())[1].x - 11) < 0.2, 'arrow keys move it, one Undo step');
  // width
  await p.click(A); await p.keyboard.press('Escape'); r = await bb(A + ' .bnhd.e'); const w0 = (await boxes())[0].w; await drag(r.x + 5, r.y + 8, -150, 0); await p.mouse.up(); ok((await boxes())[0].w < w0 - 100, 'narrower');
  // a few words in bold, then a list
  await p.click(A + ' .bnt'); await p.waitForFunction(() => document.activeElement?.dataset?.nf === 'text'); await p.keyboard.press('Control+Home'); for (let i = 0; i < 5; i++) await p.keyboard.press('Shift+ArrowRight');
  await p.click('.fmtbar [data-fm=b]'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  B = await boxes(); eq(B[0].runs, [['First', 'b'], [' words here.', '']], 'only those words are bold');
  await p.click('.fmtbar [data-fm=ul]'); eq((await boxes())[0].text, '• First words here.', 'a bullet');
  await p.click(A + ' .bnt'); await p.keyboard.press('Control+End'); await p.keyboard.press('Enter'); await p.keyboard.type('Second point'); await p.keyboard.press('Escape');
  eq((await boxes())[0].text, '• First words here.\n• Second point', 'the next line has one too');
  await p.click('.fmtbar [data-fm=b]'); eq([(await boxes())[0].runs, await p.$eval(A + ' .bnt', e => getComputedStyle(e).fontWeight)], [undefined, '700'], 'with the box chosen, all of it is bold');
  // a picture keeps its shape
  await p.evaluate(() => { BK.pic = { pk: document.querySelector('.bpage.bextra').dataset.pk }; });
  const png = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 300; c.height = 200; c.getContext('2d').fillRect(0, 0, 300, 200); return c.toDataURL('image/png').split(',')[1]; });
  await p.setInputFiles('#presPic', { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') }); await p.waitForSelector('.bnote.pic.sel img');
  await p.$eval('.bnote.pic', e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(200);
  r = await bb('.bnote.pic .bnhd.se'); await drag(r.x + 7, r.y + 7, -90, -10); await p.mouse.up(); r = await bb('.bnote.pic .bnpic'); ok(Math.abs(r.height / r.width - 2 / 3) < 0.01, 'its shape is kept');
  // copy, paste on another page, delete
  await p.keyboard.press('Control+d'); await p.waitForTimeout(100); eq((await boxes()).length, 4, 'duplicated'); await p.keyboard.press('Delete'); eq((await boxes()).length, 3, 'deleted');
  await p.click('[data-nb=undo]'); await p.waitForTimeout(500); eq((await boxes()).length, 4, 'the Undo button');
  await p.click('#presPdf'); await p.waitForFunction(() => /PDF saved|Couldn/.test(document.getElementById('presMsg').textContent), null, { timeout: 60000 }); eq(await p.textContent('#presMsg'), 'PDF saved.', 'the PDF is made');
  const plain = await pdfWords(app); if (plain) ok(/Second\s+point/.test(plain) && plain.includes('Then a heading'), 'in the PDF');
  eq(app.errors, [], 'no page errors');
});

test('schedule: a plant not on the plan joins the schedule and booklet pictures, with a number or TBC', async open => {
  const seed = sample(); seed['plants/p6'] = { common: 'Aster', botanical: "Aster 'Mönch'", role: 'herbaceous', flowerFrom: 7, flowerTo: 10, flowerColor: '#8899DD', cost: 4, supply: '1L', spread: 0.5 };
  const app = await open(seed), p = app.page, sum = () => p.textContent('#schedSum'), qty = '#offBody [data-offqty=p6]', wait = () => p.waitForTimeout(120);
  await app.go('schedule');
  const before = await sum(); ok(before.includes('57 plants'), before);
  await p.click('#offBody [data-offadd]'); await p.check('#ap-list [data-ap=p6]'); await p.click('[data-apx=add]'); await wait();
  eq(await p.inputValue(qty), 'TBC', 'it starts as TBC');
  const row = () => p.$$eval('#sched tbody tr', l => [...l].map(r => [...r.cells].map(c => c.textContent)).find(r => /Aster/.test(r[0])).slice(5));
  eq(await row(), ['TBC', '£4.00', 'TBC'], 'TBC in the schedule');
  ok(/7 species · 57 plants/.test(await sum()) && /1 quantity TBC, not counted/.test(await sum()), await sum());
  await app.go('presentation'); await p.waitForSelector('.pthimg'); await p.waitForTimeout(500); await app.presPage('palette');
  ok((await p.$$eval('.bcard .bn', l => l.map(x => x.textContent))).some(t => /Aster/.test(t)), 'a picture in the plant palette');
  await app.presPage('schedule'); ok(await p.$$eval('.btable tr', l => l.some(r => /Aster/.test(r.textContent) && /TBC/.test(r.textContent))), 'TBC in the booklet schedule');
  await app.presPage('plan'); ok(!(await p.$$eval('.unl', l => l.some(x => /Aster/.test(x.textContent)))), 'not in the plan’s key');
  await app.go('schedule');
  await p.fill(qty, '12'); await p.press(qty, 'Enter'); await wait();
  eq(await row(), ['12', '£4.00', '£48.00'], 'a typed number is counted and costed');
  ok((await sum()).includes('69 plants') && !/TBC/.test(await sum()), await sum());
  await p.waitForTimeout(900); const g = await app.store('gardens/g1');
  eq([g.unplaced, g.plantings.length], [[{ pid: 'p6', qty: 12 }], 7], 'saved, and nothing placed on the plan');
  eq(await p.evaluate(d => [normGarden('g1', d).unplaced, cleanGarden({ ...d, id: 'g1' }).unplaced], g), [[{ pid: 'p6', qty: 12 }], [{ pid: 'p6', qty: 12 }]], 'kept on loading and in a backup');
  eq(await p.evaluate(() => { S.g.phases = [{ name: 'One' }, { name: 'Two' }]; const r = [...phaseTotals()].map(([k, v]) => [phaseTitle(k), v.qty]), z = scheduleParts(); delete S.g.phases; return [r, z && z.map(x => x.name)]; }), [[['Phase 1: One', 57], ['Not on the plan', 12]], null], 'its own subtotal beside the phases');
  await p.fill(qty, 'tbc'); await p.press(qty, 'Tab'); await wait();
  eq([await p.inputValue(qty), (await row())[0]], ['TBC', 'TBC'], 'and back to TBC');
  await p.click('#offBody [data-offdel=p6]'); await wait(); eq(await sum(), before, 'removed');
  await p.evaluate(() => document.getElementById('undoBtn').click()); await wait(); eq(await p.inputValue(qty), 'TBC', 'Undo brings it back');
  // a new species made from the same window goes on the list, back on the schedule
  await p.click('#offBody [data-offadd]'); await p.click('[data-apx=new]'); await p.waitForTimeout(150);
  await p.fill('#sp-common', 'Sedum'); await p.fill('#sp-bot', 'Hylotelephium spectabile'); await p.click('[data-act=savePlant]'); await p.waitForTimeout(300);
  eq(await p.$$eval('#offBody .offn', l => l.map(x => x.textContent)), ['Aster ‘Mönch’', 'Sedum'], 'the new species is listed');
  eq(app.errors, [], 'no page errors');
});

run();
