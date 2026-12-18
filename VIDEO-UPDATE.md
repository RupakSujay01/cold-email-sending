# Smooth video update

Adds runner\record.js (smooth recorder) and runner\video-settings.json (the knobs). Nothing frozen is touched.

## 1. Copy the two files
Unzip `video-update.zip` into your project folder (the one that contains `runner\`) and choose "Replace files".
Needs FFmpeg: `winget install Gyan.FFmpeg` (then reopen PowerShell).

## 2. Try it on one clinic (about 30 seconds, no runner needed)
    node runner\record.js clinics\<clinic-folder>\out\index.html
It writes `scroll.mp4` next to the page. Open it and look.

## 3. Wire it into the runner (paste into Claude Code, in the project folder)
    Edit runner\runner.js only (nothing frozen, never send emails). Where it currently renders the video with `node tools\render.js ... --video`:
    - keep the screenshot step exactly as is (render WITHOUT --video),
    - then create the video with `node runner\record.js clinics\<slug>\out\index.html` (output scroll.mp4 in the same out folder),
    - if ffmpeg is missing or record.js fails, log it and fall back to the old `--video` render,
    - publishing must prefer scroll.mp4 and log which recorder was used.
    Do not change anything else. Run node tools\selfcheck.js and show the result.

## How the length is decided (automatic, per clinic)
The video is 13 to 16 seconds. The natural pace is scrollPxPerSecond (300 px per second) plus the pauses; the result is then limited to 13 s (short page) or 16 s (long page with every section). Dental Express comes out at about 15 s.
Set "totalSeconds" in the settings only if you ever want ONE fixed length for every clinic.

## Tweaking (edit runner\video-settings.json, no code)
- minTotalSeconds / maxTotalSeconds: shortest and longest video (13 / 16)
- scrollPxPerSecond: natural scroll pace before the limits (300; higher = faster)
- startHoldSeconds: stays at the top after the page loads, hero animates in (1.4)
- pauseSeconds: short stop at each section (0.45; 0 = only a slow-down)
- sectionPauses: a longer stop for one section, e.g. {".sel": 1.9} = the treatment selector. Only used if that section exists.
- endHoldSeconds: rest at the bottom (1.2); minLegSeconds: shortest travel between neighbouring sections (0.6)
- sections: where it stops, in page order: .svc (service tiles) .about .sel (selector) .teamband (experts) .rev (reviews) .loc (visit us / find us). Sections a clinic does not have are skipped automatically.
- fps (60 smooth, 30 smaller), width/height, crf (18 high quality, 23 smaller file), easing (easeInOutSine | easeInOutCubic | linear)
