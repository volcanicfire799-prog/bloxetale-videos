// node make_thumb.js -> thumbnail.jpg (1280x720)
const { chromium } = require('playwright'), { execSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(e.message)); await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  const u = await p.evaluate(() => { const c = document.getElementById('c').getContext('2d'); FRZ = true;
    c.save(); cam(c, 790, 790, 1.5); BG.street(c); ctxBlue(c); bus(c, 800, 1040, 0, {}); milo(c, 560, 1030, 380, { arms: { L: [1.5, .5], R: [1.3, .5] }, face: scared }); c.restore();
    glow(c, 330, 700, 620, 'rgba(255,214,110,.75)');
    act(c, YOU_, 330, 1400, 1120, 1, { arms: { L: [.5, -.2], R: { ik: [.33, -.5] } }, face: { eyes: 'wide', look: [.9, 0], mouth: 'teeth', browUp: 1.2, blink: 0 } });
    watch(c, 690, 850, .95); big(c, 1010, 150, 'TIME STOPPED', 200, '#ffd83a', 1, -.03);
    return c.canvas.toDataURL('image/jpeg', .95);
    function ctxBlue(c) { c.fillStyle = 'rgba(70,120,220,.28)'; c.fillRect(-500, -500, 3000, 2200); } });
  fs.writeFileSync('thumbnail.jpg', Buffer.from(u.split(',')[1], 'base64')); execSync('ffmpeg -v error -y -i thumbnail.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -update 1 t.jpg && mv t.jpg thumbnail.jpg'); await b.close(); })();
