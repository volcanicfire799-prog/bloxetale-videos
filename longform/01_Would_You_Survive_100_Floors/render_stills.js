// node render_stills.js [name-filter]  ->  stills/*.png
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'web/index.html')); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  for (const n of await p.evaluate(() => Object.keys(ST))) { if (process.argv[2] && !n.includes(process.argv[2])) continue; const d = await p.evaluate(n => still(n), n); fs.writeFileSync(path.join(__dirname, 'stills', n + '.png'), Buffer.from(d.split(',')[1], 'base64')); console.log(n); } await b.close(); })();
