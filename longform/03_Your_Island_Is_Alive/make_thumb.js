// node make_thumb.js -> thumbnail.jpg (1280x720)
const { chromium } = require('playwright'), { execSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(e.message)); await p.goto('file://' + path.join(__dirname, 'web/film.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  const u = await p.evaluate(() => { const c = document.getElementById('c').getContext('2d');
    // a tiny island at dusk, and what it is standing on
    MT = s_('9.5'); const sea = 330; c.fillStyle = grad(c, 0, sea, '#2b2f66', '#b0688e', '#ffc07a'); c.fillRect(0, 0, W, H); glow(c, 1500, sea, 620, 'rgba(255,214,140,.9)'); circle(c, 1500, sea - 20, 62); c.fillStyle = '#ffe9b8'; c.fill();
    c.fillStyle = grad(c, sea, 1080, '#2c6f92', '#133a63', '#071a38'); c.fillRect(0, sea, W, H);
    const T_ = () => turtle(c, 1130, 745, .74, 1, { bob: 0, swim: -.5, hs: 1.9, neck: -30, head: { look: [-.2, -.7], lid: .28 } });
    T_(); c.save(); c.globalAlpha = 1; c.beginPath(); c.rect(0, sea, W, H); c.clip(); c.fillStyle = grad(c, sea, 1080, 'rgba(30,92,134,.5)', 'rgba(14,52,96,.62)', 'rgba(6,24,54,.82)'); c.fillRect(0, sea, W, H); c.restore();
    c.save(); c.beginPath(); c.rect(0, 0, W, sea); c.clip(); c.fillStyle = 'rgba(60,20,80,.2)'; c.fillRect(0, 0, W, sea); c.restore();
    line(c, 0, sea, W, sea, 6, 'rgba(255,236,205,.9)');
    vig(c, .4);
    const say = (l, x, y, s, gap = 1.02) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = `700 ${s}px Poppins`; c.letterSpacing = '-3px'; c.shadowColor = 'rgba(5,8,25,.55)'; c.shadowBlur = 34; l.forEach(([t, col], i) => { c.fillStyle = col; c.fillText(t, x, y + i * s * gap); }); c.restore(); };
    say([['It woke', '#fff'], ['up.', '#ffcf6b']], 90, 165, 165, .92);
    return c.canvas.toDataURL('image/jpeg', .95); });
  fs.writeFileSync('thumbnail.jpg', Buffer.from(u.split(',')[1], 'base64')); execSync('ffmpeg -v error -y -i thumbnail.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -update 1 t.jpg && mv t.jpg thumbnail.jpg'); await b.close(); })();
