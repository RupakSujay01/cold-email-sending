# Dental Redesign — FINAL template v1.1 (FROZEN 2026-12-11) — Windows setup

## THE ONE RULE
**Nothing in `template/`, `docs/TEMPLATE-SPEC.md`, `CLAUDE.md` or `tools/` is ever edited.** Same template, same sizes, same elements, same fonts, same section order for every clinic. Only `clinics/<name>/data.json` (and that clinic's own `img/`) change.
`FREEZE.sha256` stores the hash of every frozen file; `node tools/selfcheck.js` and `node tools/build.js` refuse to work if one differs.
A new design idea = a new separate version copy (v1.2…), only on the owner's explicit approval. v1.0 is archived in `template-v1.0/`.

## Setup (once)
1. Install Node.js: `winget install OpenJS.NodeJS.LTS` (reopen PowerShell). Optional for .mp4: `winget install Gyan.FFmpeg`.
2. `powershell -ExecutionPolicy Bypass -File .\setup.ps1` — every self-check line must say PASS (internet needed for Google Fonts).

## Make a clinic page
```
mkdir clinics\myclinic ; copy data\demo-brightline.json clinics\myclinic\data.json   # fill with REAL data (docs/TEMPLATE-SPEC.md section 10+)
powershell -ExecutionPolicy Bypass -File .\make.ps1 myclinic -Video
```
Output: `clinics\myclinic\out\` -> `index.html`, `screenshot.png`, `scroll.mp4`/`.webm`. Single-location clinics also need `node tools/mapimg.js <lat> <lon> clinics\myclinic\img\map.jpg 16 700 900`.

## With Claude Code
Open this folder in Claude Code; `CLAUDE.md` loads automatically. Say: "Make a page for <clinic link>".
