// node render.js cues            -> audio/fx.json
// node render.js chunk <f0> <f1> <out.mp4>   renders frames f0..f1-1
const { chromium } = require('playwright'), { spawn } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const [mode, a, b, out] = process.argv.slice(2); const br = await chromium.launch({ args: ['--no-sandbox'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => { console.error('PAGE', e.message); process.exitCode = 1; });
  await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  if (mode === 'cues') { const f = await p.evaluate(() => FX); fs.writeFileSync('audio/fx.json', JSON.stringify(f)); console.log(f.length, 'cues', await p.evaluate(() => Math.round(TOTAL * 30)), 'frames'); return br.close(); }
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'animation', '-crf', '20', '-threads', '1', '-pix_fmt', 'yuv420p', '-g', '90', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = +a; f < +b; f += 6) { const n = Math.min(6, b - f); const fr = await p.evaluate(([f, n]) => { const r = []; for (let i = 0; i < n; i++) { frame(f + i); r.push(grab(.93).split(',')[1]); } return r; }, [f, n]); for (const x of fr) if (!ff.stdin.write(Buffer.from(x, 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await br.close(); })();
