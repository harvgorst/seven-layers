// Pictures of the plan, on screen and on the booklet's plan page, for comparing before and after a change.
// Run with:  node tools/pictures.js before      (writes pictures/before/*.png)
//            node tools/pictures.js after
const fs = require('fs'), path = require('path');
const { open, sample, ROOT } = require('../tests/harness');
const { complexGarden } = require('../tests/complex-garden');

const botanical = make => () => ({ ...make(), 'settings/prefs': { labelMode: 'botanical', themeV: 1 } });
const GARDENS = { sample, 'sample-botanical': botanical(sample), complex: complexGarden, 'complex-botanical': botanical(complexGarden) };
(async () => {
  const dir = path.join(ROOT, 'pictures', process.argv[2] || 'now');
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, make] of Object.entries(GARDENS)) {
    const app = await open(make(), { viewport: { width: 1600, height: 1000 } }), p = app.page;
    await p.waitForTimeout(600);
    await p.locator('#map').screenshot({ path: path.join(dir, `${name}-screen.png`) });
    await app.go('presentation');
    await p.waitForSelector('.bpage.bsheet', { timeout: 20000 }); await p.waitForTimeout(2500);
    await p.locator('.bpage.bsheet').first().screenshot({ path: path.join(dir, `${name}-booklet.png`) });
    if (app.errors.length) console.log(name, 'page errors:', app.errors.join(' | '));
    await app.close();
    console.log('saved', name);
  }
})();
