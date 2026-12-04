#!/usr/bin/env node
/* Builds the single-file SevenLayers: index.html with its stylesheet and scripts put inline, so it can be
   downloaded as one file and opened offline. Nothing else changes.
     node tools/bundle.js [out-file]     (default: dist/sevenlayers.html)                                  */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), out = process.argv[2] || path.join(ROOT, 'dist', 'sevenlayers.html');
const read = rel => fs.readFileSync(path.join(ROOT, rel.replace(/\?.*$/, '')), 'utf8');
let html = read('index.html'), n = 0;
html = html.replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g, (m, f) => { n++; return `<style>\n${read(f)}</style>`; });
html = html.replace(/<script src="(js\/[^"]+)"><\/script>/g, (m, f) => {
  const code = read(f); if (/<\/script/i.test(code)) throw new Error(f + ' contains a closing script tag');
  n++; return `<script>\n${code}</script>`; });
if (/(href|src)="(css|js)\//.test(html)) throw new Error('a stylesheet or script was left out');
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html);
console.log(`${path.relative(process.cwd(), out)}: ${n} files put inline, ${(html.length / 1024 / 1024).toFixed(2)} MB`);
