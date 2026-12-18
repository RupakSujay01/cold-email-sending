#!/usr/bin/env node
// node tools/build.js clinics/<name>/data.json   -> clinics/<name>/out/index.html (+ img/)
// Replaces ONLY the clinic-data block. Refuses if template was modified.
const L = require('./lib'), validate = require('./validate');
const { fs, path } = L;
const [dataPath, outArg] = process.argv.slice(2);
if (!dataPath) { console.log('usage: node tools/build.js clinics/<name>/data.json [out/index.html]'); process.exit(1); }
const tpl = L.read(L.TPL);
if (L.shellHash(tpl) !== L.lockHash()) { console.error('TEMPLATE LOCK BROKEN: template/index.html was modified. STOP.'); process.exit(2); }
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const { errors, warnings } = validate(d);
warnings.forEach(w => console.log('WARN ', w));
if (errors.length) { errors.forEach(e => console.log('ERROR', e)); process.exit(1); }
const out = outArg || path.join(path.dirname(dataPath), 'out', 'index.html');
const m = L.BLOCK.exec(tpl);
const json = JSON.stringify(d, null, 2).replace(/<\//g, '<\\/');
const html = tpl.slice(0, m.index + m[1].length) + '\n' + json + '\n' + tpl.slice(m.index + m[1].length + m[2].length);
if (L.shellHash(html) !== L.lockHash()) { console.error('internal error: shell changed'); process.exit(2); }
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html, 'utf8');
const dst = path.join(path.dirname(out), 'img');
if (!fs.existsSync(dst)) fs.cpSync(path.join(L.ROOT, 'template', 'img'), dst, { recursive: true });
// clinic's own photos: put them in clinics/<name>/img/ and they are copied over the demo ones
const own = path.join(path.dirname(dataPath), 'img');
if (path.resolve(own) !== path.resolve(dst) && fs.existsSync(own)) fs.cpSync(own, dst, { recursive: true });
console.log('OK built', out, '| shell hash matches lock');
