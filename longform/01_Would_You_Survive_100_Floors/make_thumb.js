// node make_thumb.js -> thumbnail.jpg (1280x720)
const { chromium } = require('playwright'), { execSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(e.message)); await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  const u = await p.evaluate(() => { const c = document.getElementById('c').getContext('2d');
    // the last lift: one small warm light in a dark hall, two people, room for one
    LT_T = 600; flat(c); c.fillStyle = grad(c, 0, 1080, '#0f1226', '#1c2140', '#12142a'); c.fillRect(0, 0, W, H); const vx = 1400, vy = 560;
    for (const s of [-1, 1]) for (let i = 1; i < 6; i++) { const x = 330 * Math.pow(1.42, i); line(c, vx + s * x, vy - 300 * Math.pow(1.3, i), vx + s * x, vy + 215 * Math.pow(1.32, i), 7, 'rgba(120,140,220,.13)'); }
    path(c, [[vx - 300, 790], [vx + 300, 790], [3200, 1200], [-900, 1200]]); c.fillStyle = '#20264a'; c.fill(); line(c, 0, 790, W, 790, 5, 'rgba(120,140,220,.25)');
    glow(c, vx, 560, 900, 'rgba(255,196,92,.55)'); glow(c, vx, 560, 430, 'rgba(255,224,150,.8)');
    path(c, [[vx - 165, 790], [vx + 165, 790], [vx + 560, 1090], [vx - 560, 1090]]); c.fillStyle = grad(c, 790, 1080, 'rgba(255,214,120,.85)', 'rgba(255,190,90,.05)'); c.fill();
    rrect(c, vx - 205, 250, 410, 545, 12); c.fillStyle = '#0c0d1c'; c.fill(); c.fillStyle = grad(c, 290, 790, '#fff6d2', '#ffd270'); c.fillRect(vx - 165, 290, 330, 500); line(c, vx, 290, vx, 790, 3, 'rgba(150,90,20,.25)');
    rrect(c, vx - 70, 158, 140, 68, 10); c.fillStyle = '#0c0d1c'; c.fill(); text(c, '99', vx, 194, 50, '#ffb13c');
    for (const [b, x, y, s] of [[Y2, vx - 190, 985, 430], [PIP2, vx + 120, 965, 320]]) { c.save(); c.globalAlpha = .75; path(c, [[x - 24, y], [x + 24, y], [x + (x - vx) * .55 + 90, 1120], [x + (x - vx) * .55 - 90, 1120]]); c.fillStyle = '#0a0b18'; c.fill(); c.restore(); const o = document.createElement('canvas'); o.width = W; o.height = H; const q = o.getContext('2d'); drawStick(q, { ...b, x, y, s, shadow: false, arms: { L: [.16, .05], R: [.16, .05] } }); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#0a0b18'; q.fillRect(0, 0, W, H); c.drawImage(o, 0, 0); }
    finish(c, .6);
    const say = (l, x, y, s, gap = 1.02) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = `700 ${s}px Poppins`; c.letterSpacing = '-3px'; c.shadowColor = 'rgba(5,8,25,.55)'; c.shadowBlur = 34; l.forEach(([t, col], i) => { c.fillStyle = col; c.fillText(t, x, y + i * s * gap); }); c.restore(); };
    say([['Room', '#fff'], ['for one.', '#ffcf6b']], 110, 480, 210);
    return c.canvas.toDataURL('image/jpeg', .95); });
  fs.writeFileSync('thumbnail.jpg', Buffer.from(u.split(',')[1], 'base64')); execSync('ffmpeg -v error -y -i thumbnail.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -update 1 t.jpg && mv t.jpg thumbnail.jpg'); await b.close(); })();
