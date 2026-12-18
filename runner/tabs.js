#!/usr/bin/env node
/**
 * Finds the right sheet tab from a loose name.  "ocala", "Ocala FL", "the ocala sheet", "ocala, florida" -> the tab "Ocala, Florida".
 *   node runner/tabs.js              list the tabs of the spreadsheet
 *   node runner/tabs.js "ocala"      show which tab that would pick (changes nothing)
 * Never guesses: if two tabs fit equally well, or none fits, it stops and lists the tabs.
 */
const NOISE = new Set(['the', 'a', 'an', 'sheet', 'sheets', 'tab', 'tabs', 'page', 'my', 'please', 'pick', 'use', 'on', 'in', 'of', 'for', 'to', 'work']);
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const toks = s => norm(s).split(' ').filter(t => t && !NOISE.has(t));
function resolveTab(names, query) {
  const q = norm(query), qt = toks(query);
  if (!q || !qt.length) return { name: null, reason: 'no tab name given' };
  const list = names.map(n => ({ n, k: norm(n), t: toks(n) }));
  const pick = (arr, why) => arr.length === 1 ? { name: arr[0].n, reason: why } : arr.length > 1 ? { name: null, reason: 'several tabs fit "' + query + '": ' + arr.map(x => x.n).join(' | ') } : null;
  // 1 exact (case/punctuation ignored), 2 same words, 3 one name starts with the other, 4 all query words inside the tab name (or all tab words inside the query), 5 words overlap
  const steps = [
    [x => x.k === q, 'exact name'],
    [x => x.t.join(' ') === qt.join(' '), 'same words'],
    [x => x.k.startsWith(q) || q.startsWith(x.k), 'name starts with it'],
    [x => qt.every(w => x.t.includes(w)) || (x.t.length && x.t.every(w => qt.includes(w))), 'all words match'],
    [x => qt.some(w => w.length > 2 && x.t.includes(w)), 'some words match'],
    [x => qt.some(w => w.length > 3 && x.k.includes(w)), 'part of a word matches'],
  ];
  for (const [f, why] of steps) { const hit = pick(list.filter(f), why); if (hit) return hit; }
  return { name: null, reason: 'no tab fits "' + query + '"' };
}
// asks the sheet script for its tabs, then picks one
async function chooseTab(api, query) {
  const { tabs } = await api('tabs'); const r = resolveTab(tabs, query);
  if (!r.name) throw new Error(r.reason + '. Tabs in this spreadsheet: ' + tabs.join(' | '));
  return { name: r.name, why: r.reason, tabs };
}
module.exports = { resolveTab, chooseTab, norm };

if (require.main === module) {
  const fs = require('fs'), path = require('path'); const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'));
  const api = async (action, extra = {}) => { const r = await fetch(cfg.webAppUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action, token: cfg.token }, extra)), redirect: 'follow' }); const j = JSON.parse(await r.text()); if (!j.ok) throw new Error(j.error + (j.error === 'unknown action' ? ' (redeploy sheet/Code.gs as a NEW version)' : '')); return j; };
  const q = process.argv.slice(2).join(' ');
  (async () => { if (!q) { const { tabs } = await api('tabs'); console.log('Tabs:\n - ' + tabs.join('\n - ')); } else { const c = await chooseTab(api, q); console.log('"' + q + '" -> tab "' + c.name + '" (' + c.why + ')'); } })().catch(e => { console.log('ERROR', e.message); process.exit(1); });
}
