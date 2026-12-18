// Local stand-in for the Apps Script web app (same API) for testing without Google.
const http = require('http');
const rows = JSON.parse(process.argv[2] || '[]'); const TOKEN = 'testtoken';
http.createServer((q, s) => { let b = ''; q.on('data', d => b += d); q.on('end', () => {
  const p = b ? JSON.parse(b) : {}; const send = o => { s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(o)); };
  if (p.token !== TOKEN) return send({ ok: false, error: 'bad token' });
  if (p.action === 'next') { const r = rows.find(x => x.status === 'new'); if (!r) return send({ ok: true, row: null }); r.status = 'processing'; return send({ ok: true, row: r }); }
  if (p.action === 'update') { Object.assign(rows[p.row - 2], p.fields); console.log('SHEET UPDATE row ' + p.row, JSON.stringify(p.fields)); return send({ ok: true }); }
  send({ ok: false, error: 'unknown action' }); }); }).listen(8799, () => console.log('mock sheet on 8799'));
