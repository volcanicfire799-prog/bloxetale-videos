// node make_thumb.js -> thumbnail.jpg (1280x720)
const { chromium } = require('playwright'), { execSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(e.message)); await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  const u = await p.evaluate(() => { const c = document.getElementById('c').getContext('2d');
    // everything has stopped: a grey-blue street, one kid in colour
    FRZ = true; c.save(); cam(c, 960, 600, 1.02); BG.street(c); bus(c, 1250, 900, 0, {}); [[3, 250, 900, 330]].forEach(([k, x, y, s]) => act(c, person(k), x, y, s, k, walkP(k * 1.3, 8))); [[560, 330, .8], [700, 235, .65]].forEach(([x, y, s]) => pigeon(c, x, y, s, 0, .9)); c.restore();
    c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = .82; c.fillStyle = '#7f8aa8'; c.fillRect(0, 0, W, H); c.restore(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = grad(c, 0, 1080, '#c3d0f2', '#8d9fd6'); c.fillRect(0, 0, W, H); c.restore(); c.fillStyle = 'rgba(150,180,240,.1)'; c.fillRect(0, 0, W, H);
    glow(c, 820, 800, 560, 'rgba(255,206,120,.55)');
    act(c, YOU_, 820, 1050, 640, 1, { face: { eyes: 'normal', look: [.35, -.9], mouth: 'flat', browUp: .5, blink: 0 } });
    vig(c, .38);
    return c.canvas.toDataURL('image/jpeg', .95); });
  fs.writeFileSync('thumbnail.jpg', Buffer.from(u.split(',')[1], 'base64')); execSync('ffmpeg -v error -y -i thumbnail.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -update 1 t.jpg && mv t.jpg thumbnail.jpg'); await b.close(); })();
