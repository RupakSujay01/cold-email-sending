#!/usr/bin/env node
/** Sends ONE plain test email from the sender account to itself (or to the address given). node runner/smtp-test.js [to@address] */
const fs = require('fs'), path = require('path'), nodemailer = require('nodemailer');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8')); const s = cfg.smtp || {};
if (!s.user || !s.pass || /PASTE/.test(s.pass)) { console.log('Fill "smtp" in runner/config.json first (user + the 16-character app password).'); process.exit(1); }
const t = nodemailer.createTransport({ host: s.host || 'smtp.gmail.com', port: s.port || 465, secure: (s.port || 465) === 465, auth: { user: s.user, pass: s.pass.replace(/\s+/g, '') } });
const to = process.argv[2] || s.user;
t.sendMail({ from: s.fromName ? `"${s.fromName}" <${s.user}>` : s.user, to, subject: 'Runner SMTP test', text: 'If you can read this, the app password works.' })
  .then(i => console.log('SENT to', to, '-', i.response)).catch(e => { console.log('FAILED:', e.message); process.exit(1); });
