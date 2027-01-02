// node make_thumb.js -> thumbnail.jpg (1280x720)
const { chromium } = require('playwright'), { execSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(e.message)); await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  const u = await p.evaluate(() => { const c = document.getElementById('c').getContext('2d');
    // one tired runner left on an endless dusty road
    MT = s_('12.1') + 1; const hz = 560, vx = 1330; c.fillStyle = grad(c, 0, hz, '#4a4f80', '#c77a72', '#ffc887'); c.fillRect(0, 0, W, H); glow(c, vx, hz - 30, 900, 'rgba(255,222,150,.95)'); circle(c, vx, hz - 90, 150); c.fillStyle = '#fff0c8'; c.fill();
    const hill = (y, a, col, k) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + sin(x / 230 + k) * a + sin(x / 97 + k * 2) * a * .3); c.lineTo(W, H); c.fillStyle = col; c.fill(); };
    hill(hz - 26, 24, '#a8706e', 1); hill(hz + 14, 14, '#7c5a58', 3.4); c.fillStyle = grad(c, hz, H, '#8a6a4c', '#4f4032'); c.fillRect(0, hz + 20, W, H);
    path(c, [[vx - 14, hz + 14], [vx + 14, hz + 14], [vx + 760, H], [vx - 760, H]]); c.fillStyle = grad(c, hz, H, '#f0c48c', '#b98552'); c.fill();
    for (const s of [-1, 1]) { path(c, [[vx + s * 5, hz + 16], [vx + s * 7, hz + 16], [vx + s * 330, H], [vx + s * 250, H]]); c.fillStyle = 'rgba(110,70,45,.35)'; c.fill(); }
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const u = (i + 1) / 9, z = u * u, x = vx + s * (34 + z * 900), y = hz + 20 + z * 460, h = 10 + z * 190; c.fillStyle = '#4a3530'; c.fillRect(x - h * .05, y - h, h * .1, h); }
    glow(c, vx, hz + 60, 560, 'rgba(255,205,140,.6)');
    // long shadow, then the runner
    c.save(); c.translate(vx, 1010); c.beginPath(); c.ellipse(0, 20, 150, 26, 0, 0, TAU); c.fillStyle = 'rgba(50,25,35,.4)'; c.fill(); c.restore();
    act(c, YR, vx, 1020, 640, 2.02, C(walkP(2.02, 5), { lean: .07, headTilt: .1, shadow: false, arms: { L: [.13, 0], R: [.16, 0] }, face: { eyes: 'half', mouth: 'flat', look: [.2, .4], browUp: 1.1 }, over: bib('33') }));
    dust(c, vx + 420, 1060, 3.3, 14, 90, .3, 700);
    vig(c, .42);
    const say = (l, x, y, s, gap = 1.08) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = `700 ${s}px Poppins`; c.letterSpacing = '-3px'; c.shadowColor = 'rgba(25,8,25,.6)'; c.shadowBlur = 34; l.forEach(([t, col], i) => { c.fillStyle = col; c.fillText(t, x, y + i * s * gap); }); c.restore(); };
    say([['32 started.', '#fff'], ['14 finished.', '#ffcf6b']], 96, 250, 148);
    return c.canvas.toDataURL('image/jpeg', .95); });
  fs.writeFileSync('thumbnail.jpg', Buffer.from(u.split(',')[1], 'base64')); execSync('ffmpeg -v error -y -i thumbnail.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -update 1 t.jpg && mv t.jpg thumbnail.jpg'); await b.close(); })();
