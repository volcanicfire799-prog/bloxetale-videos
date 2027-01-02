// node make_thumb.js -> thumbnail.jpg (1280x720)
const { chromium } = require('playwright'), { execSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(e.message)); await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  const u = await p.evaluate(() => { const c = document.getElementById('c').getContext('2d'); LT_T = 600; flat(c); LNOW = LT.room99; c.fillStyle = grad(c, 0, 800, '#3a3f5c', '#6d7596'); c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) for (const y of [-20, 340]) { rrect(c, i * 240 - 110, y, 236, 360, 4); c.lineWidth = 6; c.strokeStyle = 'rgba(20,20,50,.25)'; c.stroke(); } c.fillStyle = '#59608a'; c.fillRect(0, 760, W, 400); line(c, 0, 760, W, 760, 10, INK);
    // elevator with one glowing space
    glow(c, 1500, 640, 760, 'rgba(255,236,150,.95)'); rrect(c, 1215, 330, 570, 800, 18); fillStroke(c, '#1b1828', 16); c.fillStyle = grad(c, 380, 1080, '#fffbe0', '#ffe27a'); c.fillRect(1270, 385, 460, 700);
    c.fillStyle = 'rgba(255,240,170,.35)'; path(c, [[1230, 1080], [1770, 1080], [1900, 1080], [900, 1080]]); c.fill();
    card(c, 1500, 225, 'MAX 1 PERSON', 92, '#ffcf2e', '#c81e1e', 1, -.03);
    act(c, Y2, 430, 1330, 1020, 1, { face: { eyes: 'wide', look: [.9, -.15], mouth: 'teeth', browAng: -.35, blink: 0 }, arms: { L: [.5, -2.1], R: [1.0, .9] } });
    act(c, PIP2, 960, 1250, 760, 2, { face: { eyes: 'wide', look: [.8, -.35], mouth: 'o', browUp: 1, blink: 0 }, arms: { L: { ik: [-.14, -.62] }, R: { ik: [.14, -.62] } } });
    finish(c, .3); big(c, 560, 150, 'FLOOR 99', 190, '#ffffff', 1, -.04); return c.canvas.toDataURL('image/jpeg', .95); });
  fs.writeFileSync('thumbnail.jpg', Buffer.from(u.split(',')[1], 'base64')); execSync('ffmpeg -v error -y -i thumbnail.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -update 1 t.jpg && mv t.jpg thumbnail.jpg'); await b.close(); })();
