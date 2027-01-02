// ---------- look-test stills ----------
const ST = {};
ST['01_cast'] = ctx => {
  ctx.fillStyle = grad(ctx, 0, 1080, '#3fb4e8', '#bfeaf7'); ctx.fillRect(0, 0, W, H); rays(ctx, 960, 620, 18, 1500, 'rgba(255,255,255,.13)');
  ctx.beginPath(); ctx.ellipse(960, 1060, 1300, 240, 0, 0, TAU); fillStroke(ctx, '#f2b53a', 9); ctx.beginPath(); ctx.ellipse(960, 1085, 1300, 240, 0, 0, TAU); ctx.fillStyle = '#e29a28'; ctx.fill();
  drawStick(ctx, C(YOU, { x: 520, y: 880, s: 700, arms: { L: [.9, -2.1], R: [2.3, .5] }, legs: { L: [.16, -.04], R: [.16, -.04] }, face: { mouth: 'grin', look: [.2, 0] } }));
  drawStick(ctx, C(PIP, { x: 960, y: 890, s: 470, arms: { L: [.35, -.15], R: [2.6, .2] }, face: { eyes: 'wide', mouth: 'smile', look: [0, -.3] }, blush: 1 }));
  drawStick(ctx, C(GRAN, { x: 1400, y: 880, s: 640, arms: { L: [.5, -1.5], R: [.5, -1.5] }, face: { mouth: 'smile', look: [-.3, 0], eyeR: .036 } }));
  for (const [x, n, s] of [[520, 'YOU', 210], [960, 'PIP', 200], [1400, 'THE VOICE', 340]]) { rrect(ctx, x - s / 2, 938, s, 82, 41); fillStroke(ctx, '#2c2438', 7); text(ctx, n, x, 982, 46, '#fff'); }
  finish(ctx, .2);
};
ST['02_floor_1_lobby'] = ctx => {
  ctx.fillStyle = grad(ctx, 0, 620, '#7a4bc4', '#f08a6a'); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 11; i++) { const x = i * 192 - 10; ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(40,0,60,.08)'; ctx.fillRect(x, 0, 192, 560); }
  for (const x of [130, 480, 1440, 1790]) { rrect(ctx, x - 42, 60, 84, 510, 8); fillStroke(ctx, '#f6e3bd', 8); ctx.fillStyle = 'rgba(90,40,40,.16)'; ctx.fillRect(x + 8, 64, 30, 500); rrect(ctx, x - 62, 44, 124, 36, 8); fillStroke(ctx, '#f2b53a', 7); }
  ctx.fillStyle = grad(ctx, 540, 1080, '#f7c98a', '#d98c55'); ctx.fillRect(0, 540, W, 540); line(ctx, 0, 542, W, 542, 9); for (let i = -14; i <= 14; i++) line(ctx, 960 + i * 90, 545, 960 + i * 330, 1080, 3, 'rgba(120,60,40,.22)');
  glow(ctx, 960, 330, 560, 'rgba(255,230,140,.85)');
  rrect(ctx, 750, 120, 420, 424, [40, 40, 0, 0]); fillStroke(ctx, '#f2b53a', 10); rrect(ctx, 790, 196, 340, 348, 6); fillStroke(ctx, '#fff4cf', 8); rrect(ctx, 790, 196, 120, 348, 4); fillStroke(ctx, '#e0a02c', 7); rrect(ctx, 1010, 196, 120, 348, 4); fillStroke(ctx, '#e0a02c', 7);
  handprint(ctx, 850, 375, 1, '#a86a1c'); handprint(ctx, 1070, 375, 1, '#a86a1c', -1); rrect(ctx, 850, 132, 220, 54, 14); fillStroke(ctx, '#2c2438', 6); text(ctx, '1 TO 100', 960, 161, 34, '#ffcf4a'); speaker(ctx, 1305, 170, 1);
  let n = 0; const rows = [[640, 150, 30], [715, 185, 26], [805, 235, 23], [915, 300, 19]]; // 98 extras + you + pip = 100
  for (const [y, s, c] of rows) for (let i = 0; i < c; i++) { const r = rng(n * 31 + 7); r(); r(); const x = (i + .5) / c * 2020 - 50 + (r() - .5) * 26; n++; if (s === 300 && Math.abs(x - 960) < 10) continue; drawStick(ctx, extra(n, { x, y: y + (r() - .5) * 22, s, flip: 1, face: { look: [(960 - x) / 1100, -.6], mouth: ['o', 'smile', 'flat', 'grin'][Math.floor(r() * 4)], eyes: r() < .35 ? 'wide' : 'normal' }, arms: r() < .2 ? POSE.handsUp.arms : POSE.idle.arms })); }
  drawStick(ctx, C(YOU, { x: 850, y: 1130, s: 600, face: { look: [.1, -.7], mouth: 'flat', browUp: 1 } })); drawStick(ctx, C(PIP, { x: 1105, y: 1120, s: 400, arms: { L: { ik: [-.3, -.62], bend: -1 }, R: [.35, -.15] }, face: { look: [-.8, -.5], eyes: 'wide', mouth: 'smile' } }));
  hud(ctx, 1, 100); finish(ctx);
};
ST['03_floor_7_quicksand'] = ctx => {
  ctx.fillStyle = grad(ctx, 0, 560, '#1f7a5a', '#7fd18a'); ctx.fillRect(0, 0, W, H); rays(ctx, 1000, -80, 16, 1300, 'rgba(255,255,190,.12)');
  for (let i = 0; i < 9; i++) { const x = i * 240 + 20; rrect(ctx, x - 26, -20, 52, 560, 10); fillStroke(ctx, '#7a5230', 7); ctx.fillStyle = 'rgba(40,20,10,.25)'; ctx.fillRect(x + 4, 0, 19, 530); }
  for (let i = 0; i < 26; i++) { const r = rng(i + 3); r(); leaf(ctx, r() * 1960 - 20, r() * 60 - 20, 190 + r() * 90, 1.1 + r() * 1, i % 2 ? '#2f9a55' : '#48b866'); }
  exitDoor(ctx, 1010, 545, .74); ctx.fillStyle = grad(ctx, 530, 1080, '#f0cd84', '#cf9a4a'); ctx.fillRect(0, 530, W, 550); line(ctx, 0, 532, W, 532, 9);
  for (let i = 0; i < 46; i++) { const r = rng(i + 90); r(); const y = 556 + r() * 500, k = (y - 480) / 400; ctx.beginPath(); ctx.ellipse(r() * W, y, 60 * k, 9 * k, 0, .2, 2.7); ctx.lineWidth = 3 + 3 * k; ctx.strokeStyle = 'rgba(165,110,45,.4)'; ctx.stroke(); }
  for (const x of [90, 330, 1590, 1840]) fern(ctx, x, 560, 130);
  [[420, 610, 190, 4], [660, 590, 165, 17], [1330, 600, 175, 23], [1540, 640, 210, 31], [250, 690, 250, 12], [1740, 720, 265, 27]].forEach(([x, y, s, k]) => sunk(ctx, extra(k), x, y, s, { lean: (k % 3 - 1) * .1, arms: k % 2 ? POSE.handsUp.arms : { L: [2.1, .9], R: [2.7, -.4] }, face: { eyes: 'wide', mouth: k % 2 ? 'o' : 'teeth' } }));
  sunk(ctx, YOU, 830, 815, 560, { arms: { L: [1.3, .5], R: [1.3, .5] }, face: { eyes: 'wide', look: [0, .8], mouth: 'teeth', browAng: -.3 } }); sunk(ctx, PIP, 1180, 790, 390, { arms: { L: [1.9, .5], R: [1.9, .5] }, face: { eyes: 'wide', look: [-.8, 0], mouth: 'o' } }); sweat(ctx, 975, 430, 26); sweat(ctx, 1275, 540, 20);
  choice(ctx, 'Lean back', 'Kick hard'); hud(ctx, 7, 91); finish(ctx);
};
function bull(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#6b3a2a', d = '#4e281e', lw = 10;
  ellipse(ctx, 120, 6, 330, 26); ctx.fillStyle = 'rgba(70,30,20,.28)'; ctx.fill();
  const leg = (x0, y0, x1, y1, x2, y2, k) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineJoin = ctx.lineCap = 'round'; ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 38; ctx.strokeStyle = k; ctx.stroke(); ellipse(ctx, x2 - 8, y2 + 8, 32, 20, -.2); fillStroke(ctx, '#2b2224', 7); };
  leg(-30, -140, -110, -90, -190, -62, d); leg(330, -140, 400, -80, 470, -50, d);
  ctx.beginPath(); ctx.moveTo(400, -270); ctx.bezierCurveTo(480, -330, 470, -400, 540, -420); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ellipse(ctx, 552, -424, 26, 16, -.5); fillStroke(ctx, d, 7);
  const body = () => { ctx.beginPath(); ctx.moveTo(-120, -240); ctx.bezierCurveTo(-90, -430, 90, -440, 190, -350); ctx.bezierCurveTo(300, -350, 430, -350, 430, -210); ctx.bezierCurveTo(430, -90, 300, -100, 210, -120); ctx.bezierCurveTo(80, -60, -110, -70, -120, -240); ctx.closePath(); }; body(); ctx.fillStyle = c; ctx.fill(); ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(25,5,15,.25)'; ctx.fillRect(-200, -175, 700, 200); ctx.restore(); body(); fillStroke(ctx, null, lw);
  leg(40, -130, -40, -50, -120, -14, c); leg(280, -130, 300, -50, 370, -12, c);
  ctx.save(); ctx.translate(-160, -210); ctx.rotate(.22);
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 62, -78); ctx.quadraticCurveTo(k * 168, -92, k * 150, -196); ctx.quadraticCurveTo(k * 116, -130, k * 34, -112); ctx.closePath(); fillStroke(ctx, '#f6ecd2', 8); ellipse(ctx, k * 108, -44, 40, 18, k * .35); fillStroke(ctx, d, 7); }
  rrect(ctx, -84, -118, 168, 200, [70, 70, 60, 60]); fillStroke(ctx, c, lw); ellipse(ctx, 0, 62, 78, 46); fillStroke(ctx, '#d99a80', 8); ellipse(ctx, -30, 56, 12, 9); ctx.fillStyle = INK; ctx.fill(); ellipse(ctx, 30, 56, 12, 9); ctx.fill(); ctx.beginPath(); ctx.arc(0, 76, 20, .1, Math.PI - .1); ctx.lineWidth = 8; ctx.strokeStyle = '#f2c230'; ctx.stroke();
  for (const k of [-1, 1]) { ellipse(ctx, k * 38, -36, 23, 23); fillStroke(ctx, '#fff', 6); circle(ctx, k * 38 - 7, -30, 8); ctx.fillStyle = INK; ctx.fill(); line(ctx, k * 12, -48, k * 68, -72, 13); }
  ctx.restore(); ctx.restore(); }
function key(ctx, x, y, s, r = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); glow(ctx, 0, 30, 110, 'rgba(255,240,140,.9)'); ctx.lineCap = 'butt'; circle(ctx, 0, 0, 20); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); line(ctx, 0, 20, 0, 84, 22); line(ctx, 0, 62, 24, 62, 20); line(ctx, 0, 82, 24, 82, 20); circle(ctx, 0, 0, 20); ctx.lineWidth = 11; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); line(ctx, 0, 20, 0, 84, 11, '#ffd23a'); line(ctx, 0, 62, 24, 62, 10, '#ffd23a'); line(ctx, 0, 82, 24, 82, 10, '#ffd23a'); ctx.restore(); }
ST['04_floor_28_bull'] = ctx => {
  ctx.fillStyle = grad(ctx, 0, 420, '#39a6ee', '#c8effc'); ctx.fillRect(0, 0, W, H); drawCloud(ctx, 420, 120, 95, 1); drawCloud(ctx, 1260, 90, 80, 2);
  for (let r = 0; r < 3; r++) { ctx.fillStyle = ['#e9b06a', '#dd9a55', '#cf8545'][r]; ctx.beginPath(); ctx.ellipse(960, 400 + r * 75, 1500, 190, 0, Math.PI, 0); ctx.rect(-540, 400 + r * 75, 3000, 200); ctx.fill(); ctx.beginPath(); ctx.ellipse(960, 400 + r * 75, 1500, 190, 0, Math.PI, 0); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  exitDoor(ctx, 1530, 575, .62);
  rrect(ctx, -20, 480, 1360, 110, 0); fillStroke(ctx, '#c4473d', 9); rrect(ctx, 1680, 480, 300, 110, 0); fillStroke(ctx, '#c4473d', 9); ctx.fillStyle = '#f6e3bd'; ctx.fillRect(-20, 500, 1356, 16); ctx.fillRect(1684, 500, 300, 16); for (let i = 0; i < 7; i++) line(ctx, i * 200 + 90, 520, i * 200 + 90, 586, 5, 'rgba(60,10,20,.5)');
  ctx.fillStyle = grad(ctx, 580, 1080, '#f7d596', '#dba25c'); ctx.fillRect(0, 588, W, 500); line(ctx, 0, 588, W, 588, 8);
  [[90, 655, 200, 41], [250, 640, 185, 46], [1800, 660, 205, 52]].forEach(([x, y, s, k]) => drawStick(ctx, extra(k, { x, y, s, face: { eyes: 'wide', mouth: 'o', look: [x < 900 ? .8 : -.8, .3] }, arms: POSE.handsUp.arms })));
  for (let i = 0; i < 7; i++) line(ctx, 1560 + (i % 3) * 50, 640 + i * 42, 1800 + (i % 2) * 90, 640 + i * 42, 8, 'rgba(255,255,255,.75)');
  puff(ctx, 1560, 930, 85, 0, '#f3dfba', 3); puff(ctx, 1690, 880, 62, 0, '#f3dfba', 6, .9); bull(ctx, 1110, 935, 1.02);
  // you, holding the jacket out to the side
  const yx = 500, yy = 985, s = 640; 
  ctx.save(); ctx.beginPath(); ctx.moveTo(712, 560); ctx.quadraticCurveTo(810, 540, 868, 590); ctx.quadraticCurveTo(830, 700, 880, 800); ctx.quadraticCurveTo(810, 850, 750, 800); ctx.quadraticCurveTo(700, 850, 668, 790); ctx.quadraticCurveTo(720, 690, 712, 560); ctx.closePath(); fillStroke(ctx, '#2f7fe0', 10); ctx.clip(); ctx.fillStyle = 'rgba(20,10,60,.22)'; ctx.fillRect(800, 540, 120, 320); ctx.restore(); ctx.beginPath(); ctx.moveTo(775, 575); ctx.quadraticCurveTo(760, 700, 785, 810); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(20,20,80,.6)'; ctx.stroke(); rrect(ctx, 800, 690, 44, 46, 8); fillStroke(ctx, null, 6);
  drawStick(ctx, C(YOU2, { x: yx, y: yy, s, lean: -.1, armLen: 1.15, arms: { L: [1.2, .7], R: { ik: [.36, -.62] } }, legs: { L: [.5, -.25], R: [.12, .1] }, face: { eyes: 'squint', mouth: 'teeth' }, headTilt: -.1 }));
  // pip leaps for the key
  key(ctx, 1046, 512, .95, .25); drawStick(ctx, C(PIP, { x: 1235, y: 530, s: 400, lean: -.35, shadow: false, arms: { L: { ik: [-.36, -.42] }, R: [2.2, .5] }, armLen: 1.25, legs: { L: [.9, -1.3], R: [.7, -1.1] }, face: { eyes: 'wide', look: [-.7, .5], mouth: 'grin' } }));
  ctx.beginPath(); ctx.arc(1330, 690, 240, -1.9, -.5); ctx.setLineDash([22, 22]); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,0)'; ctx.stroke(); ctx.setLineDash([]);
  hud(ctx, 28, 47); finish(ctx);
};
function rex(ctx) { const c = '#5b9a4a', d = '#3c7438', L = 11;
  // neck + body off the right edge
  ctx.beginPath(); ctx.moveTo(1500, 190); ctx.bezierCurveTo(1700, 130, 1850, 240, 2000, 320); ctx.bezierCurveTo(2400, 400, 2750, 620, 3400, 430); ctx.bezierCurveTo(3000, 760, 2750, 860, 2500, 900); ctx.lineTo(2520, 1100); ctx.lineTo(2240, 1100); ctx.lineTo(2210, 960); ctx.lineTo(2040, 980); ctx.lineTo(2020, 1100); ctx.lineTo(1560, 1100); ctx.bezierCurveTo(1640, 900, 1600, 760, 1480, 690); ctx.closePath(); fillStroke(ctx, c, L); ctx.beginPath(); ctx.moveTo(1560, 1100); ctx.bezierCurveTo(1640, 900, 1600, 760, 1480, 690); ctx.lineTo(1620, 700); ctx.bezierCurveTo(1740, 800, 1740, 980, 1700, 1100); ctx.closePath(); ctx.fillStyle = '#d9cf8a'; ctx.fill(); ctx.beginPath(); ctx.moveTo(1560, 1100); ctx.bezierCurveTo(1640, 900, 1600, 760, 1480, 690); ctx.lineWidth = L; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(1620 + i * 78, 190 + i * i * 9); ctx.rotate(.55 + i * .08); ctx.beginPath(); ctx.ellipse(0, 0, 18, 52, 0, 0, TAU); ctx.fillStyle = d; ctx.fill(); ctx.restore(); }
  // mouth inside
  path(ctx, [[930, 470], [1500, 430], [1500, 700], [980, 690]]); ctx.fillStyle = '#7a2630'; ctx.fill(); ctx.beginPath(); ctx.ellipse(1230, 655, 200, 42, .03, 0, TAU); fillStroke(ctx, '#e8707a', 7);
  // lower jaw
  const teeth = (x0, x1, y0, y1, n, h) => { for (let i = 0; i < n; i++) { const a = i / n, b = (i + .9) / n; const X = lerp(x0, x1, a), X2 = lerp(x0, x1, b), Y = lerp(y0, y1, a); const hh = h * (i % 2 ? .75 : 1); path(ctx, [[X, Y], [X2, Y], [(X + X2) / 2, Y + hh]]); fillStroke(ctx, '#fffbe9', 6); } };
  teeth(960, 1420, 712, 690, 9, -66); ctx.beginPath(); ctx.moveTo(925, 700); ctx.quadraticCurveTo(1200, 720, 1500, 660); ctx.quadraticCurveTo(1590, 730, 1490, 790); ctx.quadraticCurveTo(1230, 850, 990, 800); ctx.quadraticCurveTo(905, 770, 925, 700); ctx.closePath(); fillStroke(ctx, c, L);
  // upper head
  teeth(900, 1440, 470, 470, 10, 84); const up = () => { ctx.beginPath(); ctx.moveTo(880, 480); ctx.bezierCurveTo(840, 400, 860, 320, 960, 300); ctx.bezierCurveTo(1060, 290, 1120, 270, 1190, 215); ctx.bezierCurveTo(1290, 130, 1480, 130, 1590, 230); ctx.bezierCurveTo(1690, 350, 1640, 560, 1520, 660); ctx.bezierCurveTo(1500, 560, 1440, 490, 1330, 492); ctx.quadraticCurveTo(1090, 520, 880, 480); ctx.closePath(); }; up(); ctx.fillStyle = c; ctx.fill(); ctx.save(); up(); ctx.clip(); ctx.fillStyle = 'rgba(20,20,50,.17)'; ctx.fillRect(800, 430, 900, 300); ctx.fillStyle = d; for (const [x, y, r] of [[1480, 210, 30], [1555, 300, 24], [1560, 400, 19], [1400, 180, 20], [1080, 330, 15], [1130, 375, 11]]) { ellipse(ctx, x, y, r, r * .7, .4); ctx.fill(); } ctx.restore(); up(); fillStroke(ctx, null, L);
  ellipse(ctx, 925, 372, 20, 12, -.5); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 1290, 290, 52); fillStroke(ctx, '#ffd83d', 9); ellipse(ctx, 1274, 300, 13, 33); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 1268, 282, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.moveTo(1205, 268); ctx.quadraticCurveTo(1290, 200, 1385, 238); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  for (const k of [0, 1]) { ctx.beginPath(); ctx.moveTo(870 - k * 20, 380 + k * 24); ctx.quadraticCurveTo(800, 395 + k * 30, 770 - k * 10, 360 + k * 62); ctx.lineWidth = 11; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(); } }
ST['05_floor_88_t_rex'] = ctx => {
  ctx.fillStyle = grad(ctx, 0, 900, '#f0a35a', '#f7d98c', '#9ccf9a'); ctx.fillRect(0, 0, W, H); glow(ctx, 760, 260, 620, 'rgba(255,244,190,.9)');
  for (const [x, h, k] of [[620, 420, .5], [780, 360, .4], [1000, 470, .55], [1880, 480, .5]]) { ctx.fillStyle = `rgba(70,120,100,${k})`; rrect(ctx, x - 16, 800 - h, 32, h, 8); ctx.fill(); for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(x, 800 - h); ctx.rotate(-Math.PI + i * Math.PI / 6); ctx.beginPath(); ctx.ellipse(70, 0, 78, 15, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
  ctx.fillStyle = grad(ctx, 800, 1080, '#5a8f4e', '#33603c'); ctx.fillRect(0, 800, W, 300); line(ctx, 0, 800, W, 800, 8);
  rex(ctx); for (const [x, y, s] of [[1130, 1075, 190], [1400, 1100, 230], [1790, 1090, 250]]) fern(ctx, x, y, s);
  // rocks with a narrow crack
  ctx.fillStyle = '#1d1a26'; path(ctx, [[300, 1090], [330, 130], [690, 150], [720, 1090]]); ctx.fill();
  drawStick(ctx, C(PIP2, { x: 592, y: 1040, s: 400, shadow: false, arms: { L: { ik: [-.25, -.6], bend: -1 }, R: { ik: [.1, -.64] } }, face: { eyes: 'wide', look: [1, -.6], mouth: 'teeth', browAng: -.3 } }));
  drawStick(ctx, C(YOU2, { x: 455, y: 1030, s: 660, shadow: false, arms: { L: { ik: [-.1, -.42] }, R: { ik: [.1, -.42] } }, face: { eyes: 'wide', look: [1, -.3], mouth: 'flat', browAng: -.25 } }));
  ctx.save(); ctx.translate(455, 738); ctx.rotate(-.06); rrect(ctx, -112, -22, 224, 44, 6); fillStroke(ctx, '#f2e3c4', 8); text(ctx, 'PIZZA', 0, 2, 30, '#d8402f'); ctx.restore(); // the pizza!
  const rock = (p, c, sh) => { path(ctx, p); fillStroke(ctx, c, 11); ctx.save(); path(ctx, p); ctx.clip(); path(ctx, sh); ctx.fillStyle = 'rgba(25,15,45,.2)'; ctx.fill(); ctx.restore(); };
  rock([[-20, 1100], [-20, 60], [120, 20], [300, 90], [350, 330], [310, 560], [345, 820], [300, 1100]], '#8f8799', [[200, 0], [400, 0], [400, 1100], [160, 1100], [230, 600]]); rock([[655, 1100], [640, 850], [690, 640], [655, 420], [700, 170], [800, 230], [850, 480], [835, 760], [900, 1100]], '#8f8799', [[780, 100], [900, 100], [960, 1100], [770, 1100], [800, 600]]);
  line(ctx, 90, 250, 170, 330, 7, 'rgba(40,30,50,.6)'); line(ctx, 170, 330, 140, 430, 7, 'rgba(40,30,50,.6)'); line(ctx, 740, 560, 780, 640, 7, 'rgba(40,30,50,.6)'); fern(ctx, 120, 1090, 190); fern(ctx, 830, 1100, 170); sweat(ctx, 600, 330, 24);
  const g = grad(ctx, 760, 1080, 'rgba(240,250,230,0)', 'rgba(240,250,230,.3)'); ctx.fillStyle = g; ctx.fillRect(0, 760, W, 320); hud(ctx, 88, 2); finish(ctx, .42);
};
ST['06_floor_99_room_for_one'] = ctx => {
  ctx.fillStyle = grad(ctx, 0, 700, '#4b5266', '#747c92'); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { rrect(ctx, i * 240 - 110, -20, 236, 360, 4); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(30,30,50,.25)'; ctx.stroke(); rrect(ctx, i * 240 - 110, 340, 236, 360, 4); ctx.stroke(); }
  ctx.fillStyle = grad(ctx, 700, 1080, '#8b92a6', '#5f667b'); ctx.fillRect(0, 700, W, 400); line(ctx, 0, 702, W, 702, 9);
  glow(ctx, 1240, 480, 700, 'rgba(255,232,160,.6)'); rrect(ctx, 1085, 210, 310, 494, 14); fillStroke(ctx, '#3a4054', 10); // shaft with a ladder beside the car
  ctx.fillStyle = '#1b1c28'; ctx.fillRect(1092, 217, 296, 482); for (let y = 240; y < 690; y += 44) line(ctx, 1106, y, 1150, y, 7, '#9a8a5a'); line(ctx, 1106, 219, 1106, 696, 8, '#c9b26a'); line(ctx, 1150, 219, 1150, 696, 8, '#c9b26a');
  rrect(ctx, 1172, 268, 200, 432, 8); fillStroke(ctx, '#fff1c2', 9); line(ctx, 1272, 130, 1272, 266, 6, '#1b1c28'); ctx.fillStyle = 'rgba(200,150,60,.25)'; ctx.fillRect(1320, 275, 48, 420); circle(ctx, 1272, 312, 18); fillStroke(ctx, '#fffbe6', 6);
  path(ctx, [[1172, 706], [1372, 706], [1500, 1080], [1010, 1080]]); ctx.fillStyle = 'rgba(255,236,170,.34)'; ctx.fill();
  rrect(ctx, 1052, 76, 376, 116, 16); fillStroke(ctx, '#ffd23a', 9); text(ctx, 'MAXIMUM', 1240, 111, 36, INK); text(ctx, '1 PERSON', 1240, 156, 46, '#c8281f'); speaker(ctx, 350, 190, .9);
  drawStick(ctx, C(YOU2, { x: 620, y: 965, s: 560, arms: { L: [.28, -.1], R: [.3, -.1] }, face: { look: [.9, -.2], mouth: 'frown', browAng: -.35 }, headTilt: .05 })); drawStick(ctx, C(PIP2, { x: 850, y: 975, s: 380, arms: { L: [.25, -.1], R: [.25, -.1] }, face: { look: [-.9, -.7], eyes: 'wide', mouth: 'frown', browAng: -.35 }, headTilt: -.08 }));
  for (const [x, y, r] of [[575, 540, 11], [662, 600, 8], [612, 735, 13], [655, 770, 9], [815, 690, 8], [884, 655, 6], [842, 800, 8]]) { ellipse(ctx, x, y, r * 1.5, r, .5); ctx.fillStyle = 'rgba(95,65,45,.4)'; ctx.fill(); }
  hud(ctx, 99, 2); finish(ctx, .5);
};
ST['07_floor_100_the_voice'] = ctx => {
  ctx.fillStyle = grad(ctx, 0, 760, '#171430', '#2c2450'); ctx.fillRect(0, 0, W, H); const sc = ['#57c7ff', '#7fe08a', '#ffcf4a', '#ff8a5c', '#c08aff', '#ff7fae', '#6fe0d0'];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 20; c++) { // one screen per floor: 20 x 5 = 100
    const n = r * 20 + c + 1, x = 330 + c * 64, y = 78 + r * 84, k = sc[(n * 3 + r) % 7]; rrect(ctx, x - 28, y - 32, 56, 62, 9); fillStroke(ctx, '#12101f', 5); rrect(ctx, x - 22, y - 26, 44, 50, 6); ctx.fillStyle = k; ctx.globalAlpha = .82; ctx.fill(); ctx.globalAlpha = 1; text(ctx, String(n), x, y + 1, 22, '#1b1730'); }
  glow(ctx, 960, 300, 900, 'rgba(120,190,255,.3)'); ctx.fillStyle = grad(ctx, 700, 1080, '#3a3068', '#1c1836'); ctx.fillRect(0, 700, W, 400); line(ctx, 0, 702, W, 702, 9); ctx.beginPath(); ctx.ellipse(1010, 900, 520, 110, 0, 0, TAU); fillStroke(ctx, '#57488f', 8);
  exitDoor(ctx, 1725, 760, 1.15, { col: '#6d7390', frame: '#454a63', hand: '#ffe27a' }); glow(ctx, 1725, 600, 260, 'rgba(255,226,122,.35)');
  // chair, the voice, microphone
  rrect(ctx, 905, 330, 290, 440, [90, 90, 30, 30]); fillStroke(ctx, '#a83246', 11); rrect(ctx, 938, 366, 224, 330, [70, 70, 20, 20]); ctx.fillStyle = '#c9485a'; ctx.fill(); line(ctx, 1050, 770, 1050, 890, 30); line(ctx, 940, 905, 1160, 905, 24);
  drawStick(ctx, C(GRAN, { x: 1050, y: 905, s: 560, shadow: false, arms: { L: [.75, -.9], R: [.75, -.9] }, legs: { L: [.5, -.45], R: [.5, -.45] }, face: { eyes: 'wide', look: [-.9, .1], mouth: 'o', eyeR: .034, browUp: 1 } })); rrect(ctx, 868, 690, 74, 44, 20); fillStroke(ctx, '#a83246', 9); rrect(ctx, 1158, 690, 74, 44, 20); fillStroke(ctx, '#a83246', 9);
  line(ctx, 1330, 900, 1330, 640, 13); line(ctx, 1330, 640, 1262, 560, 13); ctx.save(); ctx.translate(1245, 540); ctx.rotate(-.7); rrect(ctx, -25, -44, 50, 80, 25); fillStroke(ctx, '#c9cede', 8); ctx.restore(); ellipse(ctx, 1330, 904, 62, 17); fillStroke(ctx, '#3a4054', 8);
  drawStick(ctx, C(YOU2, { x: 420, y: 1010, s: 590, arms: { L: [.3, -.1], R: [.55, -.2] }, face: { eyes: 'wide', look: [1, -.2], mouth: 'o', browUp: 1 } })); drawStick(ctx, C(PIP2, { x: 655, y: 1020, s: 400, arms: { L: { ik: [-.26, -.5] }, R: [.3, -.1] }, face: { eyes: 'wide', look: [1, -.6], mouth: 'o' } }));
  bubble(ctx, 760, 545 - 10, 'There are... two of you.', 42, 950, 560); hud(ctx, 100, 2); finish(ctx, .5);
};
