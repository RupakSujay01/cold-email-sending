#!/usr/bin/env node
// Helper for Claude (headless): read a page like a browser. node runner/fetchpage.js <url> [--links] [--images]
// Prints title, visible text, and optionally links / image URLs. Handles Google consent + Maps listings.
const { chromium } = require('playwright');
const url = process.argv[2], links = process.argv.includes('--links'), images = process.argv.includes('--images');
if (!url) { console.log('usage: node runner/fetchpage.js <url> [--links] [--images]'); process.exit(1); }
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 1000 }, locale: 'en-US' });
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(5000);
    const c = p.locator('button:has-text("Accept all"), button:has-text("Reject all")'); if (await c.count()) { await c.first().click().catch(() => {}); await p.waitForTimeout(3000); }
    console.log('URL:', p.url()); console.log('TITLE:', await p.title());
    console.log('--- TEXT ---\n' + (await p.evaluate(() => document.body.innerText)).replace(/\n{3,}/g, '\n\n').slice(0, 12000));
    if (links) console.log('--- LINKS ---\n' + (await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map(a => a.href))])).join('\n'));
    if (images) console.log('--- IMAGES ---\n' + (await p.evaluate(() => [...new Set([...document.images].map(i => i.currentSrc || i.src).filter(Boolean))])).join('\n'));
  } catch (e) { console.log('FETCH ERROR:', e.message); process.exitCode = 1; }
  await b.close();
})();
