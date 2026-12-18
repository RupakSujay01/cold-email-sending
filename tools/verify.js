#!/usr/bin/env node
// node tools/verify.js page.html  -> exit 0 only if page == frozen template + data block
const L = require('./lib');
const t = L.read(process.argv[2]);
const ok = L.shellHash(t) === L.lockHash();
console.log(ok ? 'PASS: template untouched' : 'FAIL: TEMPLATE WAS MODIFIED - discard this page');
process.exit(ok ? 0 : 1);
