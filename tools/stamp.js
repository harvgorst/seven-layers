// Cache-busting for index.html. Every local script and stylesheet is loaded as "file?v=<hash>", where the hash is of
// that file's own contents, so a browser re-downloads exactly the files that changed and never serves a stale copy.
//   node tools/stamp.js          rewrite the ?v= stamps in index.html
//   node tools/stamp.js --check  exit 1 if any stamp is out of date (npm test runs this first)
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), INDEX = path.join(ROOT, 'index.html');
const before = fs.readFileSync(INDEX, 'utf8');
const after = before.replace(/((?:src|href)="(?!https?:|\/\/)([^"?]+))\?v=[^"]*"/g, (m, head, file) => {
  const f = path.join(ROOT, file);
  if (!fs.existsSync(f)) return m;
  return `${head}?v=${crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8)}"`;
});
if (process.argv.includes('--check')) {
  if (after !== before) { console.error('index.html has out-of-date ?v= stamps: run  npm run stamp'); process.exit(1); }
} else if (after !== before) { fs.writeFileSync(INDEX, after); console.log('index.html stamps updated'); }
