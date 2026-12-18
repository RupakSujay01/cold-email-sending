#!/usr/bin/env node
// node runner/download.js <image-url> <dest-without-extension>   -> saves with the right extension, prints the path
const fs = require('fs'); const [url, dest] = process.argv.slice(2);
if (!url || !dest) { console.log('usage: node runner/download.js <url> <dest-without-ext>'); process.exit(1); }
(async () => {
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }); if (!r.ok) { console.log('HTTP ' + r.status); process.exit(1); }
  const ct = (r.headers.get('content-type') || '').split(';')[0];
  const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/svg+xml': 'svg', 'image/gif': 'gif' }[ct] || 'jpg';
  fs.mkdirSync(require('path').dirname(dest), { recursive: true });
  fs.writeFileSync(dest + '.' + ext, Buffer.from(await r.arrayBuffer())); console.log(dest + '.' + ext);
})();
