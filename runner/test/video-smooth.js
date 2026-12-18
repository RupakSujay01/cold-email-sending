#!/usr/bin/env node
// Checks a recorded mp4 is smooth: 60 fps constant, 13-16 s, and during the scroll almost every frame differs from the previous one.
// node runner/test/video-smooth.js <video.mp4>
const { spawnSync } = require('child_process'); const f = process.argv[2]; if (!f) { console.log('usage: node runner/test/video-smooth.js <video.mp4>'); process.exit(1); }
const pr = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=r_frame_rate,nb_frames,duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).stdout.trim().split(',');
const [fps, dur, nb] = [pr[0], parseFloat(pr[1]), parseInt(pr[2])];
// frames kept by mpdecimate while moving (window 2.8s-4.3s contains a scroll leg)
const r = spawnSync('ffmpeg', ['-loglevel', 'info', '-ss', '2.8', '-t', '1.5', '-i', f, '-vf', 'mpdecimate=hi=200:lo=100:frac=1', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const kept = +(((r.match(/frame=\s*(\d+)/g) || []).pop() || '').replace(/\D/g, '')) || 0, of = 90, ratio = kept / of;
const ok = fps === '60/1' && dur >= 12.9 && dur <= 16.1 && ratio >= 0.9;
console.log(`${ok ? 'OK' : 'NOT SMOOTH'}: ${fps} fps, ${dur}s, ${nb} frames, ${kept}/${of} distinct frames in a scroll window (${(ratio * 100).toFixed(0)}%; old laggy recorder: ~60%)`);
process.exit(ok ? 0 : 1);
