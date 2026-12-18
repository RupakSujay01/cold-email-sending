// shared helpers. Line endings are normalised so Windows CRLF can never break the lock.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..');
const TPL = path.join(ROOT, 'template', 'index.html');
const LOCK = path.join(ROOT, 'template', 'TEMPLATE.sha256');
const BLOCK = /(<script id="clinic-data" type="application\/json">)([\s\S]*?)(<\/script>)/;
const norm = t => t.replace(/\r\n/g, '\n');
const read = p => norm(fs.readFileSync(p, 'utf8'));
function shellHash(t) {
  const m = BLOCK.exec(t); if (!m) throw new Error('clinic-data block not found');
  const s = t.slice(0, m.index + m[1].length) + '@@CLINIC_DATA@@' + t.slice(m.index + m[1].length + m[2].length);
  return crypto.createHash('sha256').update(s, 'utf8').digest('hex');
}
function lockHash() {
  const l = read(LOCK).split('\n').find(x => x.startsWith('SHELL_SHA256='));
  return l.trim().split('=')[1];
}
module.exports = { ROOT, TPL, LOCK, BLOCK, read, norm, shellHash, lockHash, fs, path };
