// node make_thumb.js -> thumbnail.jpg (1280x720)
const { chromium } = require('playwright'), { execSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(e.message)); await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  const u = await p.evaluate(() => { const c = document.getElementById('c').getContext('2d'); FRZ = true;
    MT = s_('10.5'); BG.open(c, MT, 0, 620, 0); turtle(c, 1060, 800, .68, 1, { bob: 0, swim: -.3, hs: 2.1, neck: -20, head: { look: [.9, -.2] } }); water(c, 985, 1, .8, 14);
    glow(c, 1640, 760, 520, 'rgba(255,240,150,.55)');
    act(c, YOU_, 1640, 1560, 1130, 1, { flip: -1, face: { eyes: 'wide', look: [.9, -.1], mouth: 'scream', browUp: 1.5, blink: 0 } });
    big(c, 800, 155, "IT'S ALIVE", 250, '#ffd83a', 1, -.03);
    return c.canvas.toDataURL('image/jpeg', .95); });
  fs.writeFileSync('thumbnail.jpg', Buffer.from(u.split(',')[1], 'base64')); execSync('ffmpeg -v error -y -i thumbnail.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -update 1 t.jpg && mv t.jpg thumbnail.jpg'); await b.close(); })();
