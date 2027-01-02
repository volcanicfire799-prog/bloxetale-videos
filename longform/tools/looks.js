// Optional looks, laid over a finished film. Nothing in an episode changes: without setLook() the film is the original look.
// Loaded after the film's own scripts. setLook('paper' | 'sketch' | 'cinema') must be called before the first frame.
window.setLook = name => {
  if (!name || name === 'original') return;
  const mk2 = (w, h, id) => { const c = document.createElement('canvas'); c.width = w; c.height = h; if (id) c.id = id; return c.getContext('2d'); };
  const fs0 = fillStroke, ds0 = drawStick, ra0 = renderAt; let inChar = 0;
  const dark = (f, k) => { if (typeof f !== 'string') return 'rgba(60,35,45,.55)'; if (/^#[0-9a-f]{6}$/i.test(f)) return shadeCol(f, -k); return 'rgba(60,35,45,.5)'; };
  // speckled paper / film grain tile
  const tile = (n, lo, hi, fib) => { const c = mk2(n, n), d = c.createImageData(n, n), R = rng(77); for (let i = 0; i < n * n; i++) { const v = lo + R() * (hi - lo); d.data.set([v, v, v, 255], i * 4); } c.putImageData(d, 0, 0); if (fib) for (let i = 0; i < 900; i++) { c.strokeStyle = R() < .5 ? 'rgba(255,255,255,.35)' : 'rgba(90,70,60,.10)'; c.lineWidth = .8; const x = R() * n, y = R() * n, a = R() * TAU, l = 6 + R() * 22; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + cos(a) * l * .5 + 4, y + sin(a) * l * .5, x + cos(a) * l, y + sin(a) * l); c.stroke(); } return c.canvas; };
  const over = (ctx, pat, mode, a, ox = 0, oy = 0) => { ctx.save(); flat(ctx); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; ctx.translate(ox, oy); ctx.fillStyle = pat; ctx.fillRect(-ox, -oy, W, H); ctx.restore(); };
  const charWrap = f => { window.drawStick = (ctx, o) => { inChar++; try { return f(ctx, o); } finally { inChar--; } }; };

  if (name === 'paper') { // cut-out card: no ink on the world, every piece casts a shadow, figures are cut out with a white edge, 12 poses a second
    window.fillStroke = (ctx, fill, lw, stroke = INK) => { if (inChar || !fill || stroke !== INK) return fs0(ctx, fill, lw, stroke);
      const m = ctx.getTransform(), k = Math.hypot(m.a, m.b), w = (lw == null ? 6 : lw) * k; ctx.save(); ctx.shadowColor = 'rgba(45,20,35,.42)'; ctx.shadowBlur = Math.min(16, 3 + w * 1.5); ctx.shadowOffsetY = Math.min(9, 1.5 + w * .7); ctx.shadowOffsetX = -Math.min(6, 1 + w * .45); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); ctx.save(); ctx.clip(); ctx.lineWidth = 3.2 / k; ctx.strokeStyle = 'rgba(255,255,255,.38)'; ctx.stroke(); ctx.restore(); };
    const A = mk2(W, H, 'c'), B = mk2(W, H);
    charWrap((ctx, o) => { const m = ctx.getTransform(), k = Math.hypot(m.a, m.b), S = (o.s || 300) * k; if (ctx.canvas.id !== 'c' || o.sil || S < 110) return ds0(ctx, o);
      const ox = m.a * o.x + m.c * o.y + m.e, oy = m.b * o.x + m.d * o.y + m.f, r = S * 1.5, x0 = Math.max(0, ox - r | 0), y0 = Math.max(0, oy - r | 0), w = Math.min(W, ox + r | 0) - x0, h = Math.min(H, oy + S * 1.25 | 0) - y0; if (w <= 0 || h <= 0) return;
      for (const c of [A, B]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(x0, y0, w, h); }
      A.save(); A.setTransform(m); ds0(A, C(o, { shadow: false })); A.restore();
      const d = Math.max(2.5, Math.min(9, S * .0135)); for (let i = 0; i < 16; i++) B.drawImage(A.canvas, x0, y0, w, h, x0 + cos(i / 16 * TAU) * d, y0 + sin(i / 16 * TAU) * d, w, h);
      B.globalCompositeOperation = 'source-in'; B.fillStyle = '#fffaf0'; B.fillRect(x0, y0, w, h);
      B.globalCompositeOperation = 'source-over'; B.drawImage(A.canvas, x0, y0, w, h, x0, y0, w, h);
      ctx.save(); flat(ctx); ctx.shadowColor = 'rgba(40,15,35,.5)'; ctx.shadowBlur = 8 + S * .02; ctx.shadowOffsetX = -S * .022; ctx.shadowOffsetY = S * .02; ctx.drawImage(B.canvas, x0, y0, w, h, x0, y0, w, h); ctx.restore(); });
    let pat; window.renderAt = (ctx, t) => { pat = pat || ctx.createPattern(tile(512, 205, 255, 1), 'repeat'); const q = Math.floor(t * 12 + 1e-6) / 12; ra0(ctx, q); over(ctx, pat, 'multiply', .62); };
  }

  if (name === 'cinema') { // depth of field, coloured outlines on the world, strong rim light, warm grade, fine grain
    window.fillStroke = (ctx, fill, lw, stroke = INK) => inChar || !fill || stroke !== INK ? fs0(ctx, fill, lw, stroke) : fs0(ctx, fill, (lw == null ? 6 : lw) * .5, dark(fill, .42));
    const S1 = mk2(W / 4, H / 4);
    for (const k in BG) { const f = BG[k]; if (typeof f === 'function') BG[k] = (ctx, ...a) => { const r = f(ctx, ...a); if (ctx.canvas.id === 'c' && !ctx.noDof) { S1.filter = 'blur(1.7px)'; S1.globalCompositeOperation = 'copy'; S1.imageSmoothingQuality = 'medium'; S1.drawImage(ctx.canvas, 0, 0, W / 4, H / 4); ctx.save(); flat(ctx); ctx.globalAlpha = 1; ctx.drawImage(S1.canvas, 0, 0, W, H);
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(24,40,92,.34)'); g.addColorStop(.55, 'rgba(255,190,110,.10)'); g.addColorStop(1, 'rgba(50,20,50,.34)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } return r; }; }
    const A = mk2(W, H, 'c'), B = mk2(W, H);
    charWrap((ctx, o) => { const m = ctx.getTransform(), k = Math.hypot(m.a, m.b), S = (o.s || 300) * k; if (ctx.canvas.id !== 'c' || o.sil || S < 150) return ds0(ctx, o);
      const ox = m.a * o.x + m.c * o.y + m.e, oy = m.b * o.x + m.d * o.y + m.f, r = S * 1.5, x0 = Math.max(0, ox - r | 0), y0 = Math.max(0, oy - r | 0), w = Math.min(W, ox + r | 0) - x0, h = Math.min(H, oy + S * 1.25 | 0) - y0; if (w <= 0 || h <= 0) return;
      if (o.shadow !== false) { ctx.save(); ctx.translate(o.x, o.y); ctx.transform(1, 0, .9, 1, 0, 0); ctx.scale(1, .17); const L = o.s * .62, g = ctx.createRadialGradient(-L * .35, 0, 0, -L * .35, 0, L); g.addColorStop(0, 'rgba(30,12,45,.6)'); g.addColorStop(1, 'rgba(30,12,45,0)'); ctx.fillStyle = g; ctx.fillRect(-L * 2, -L, L * 3, L * 2); ctx.restore(); }
      for (const c of [A, B]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(x0, y0, w, h); }
      A.save(); A.setTransform(m); ds0(A, C(o, { shadow: false })); A.restore();
      const im = (c, s, dx, dy) => c.drawImage(s.canvas, x0, y0, w, h, x0 + dx, y0 + dy, w, h), kx = (LNOW || [1])[0], d = S * .0085;
      im(B, A, 0, 0); B.globalCompositeOperation = 'destination-out'; im(B, A, -kx * d, d * .6); B.globalCompositeOperation = 'source-in'; B.fillStyle = '#ffdc96'; B.fillRect(x0, y0, w, h);
      A.globalCompositeOperation = 'source-atop'; const g = A.createLinearGradient(ox + kx * S * .22, oy - S, ox - kx * S * .26, oy - S * .35); g.addColorStop(0, 'rgba(255,214,140,.22)'); g.addColorStop(.45, 'rgba(70,30,90,.0)'); g.addColorStop(1, 'rgba(44,22,92,.5)'); A.fillStyle = g; A.fillRect(x0, y0, w, h); A.globalAlpha = .95; im(A, B, 0, 0); A.globalAlpha = 1; A.globalCompositeOperation = 'source-over';
      ctx.save(); flat(ctx); im(ctx, A, 0, 0); ctx.restore(); });
    let pat; window.renderAt = (ctx, t) => { pat = pat || ctx.createPattern(tile(512, 96, 160), 'repeat'); ra0(ctx, t); const f = Math.floor(t * 24); ctx.save(); flat(ctx); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createRadialGradient(1350, 260, 60, 900, 560, 1250); g.addColorStop(0, 'rgba(255,206,120,.55)'); g.addColorStop(.5, 'rgba(255,170,90,.12)'); g.addColorStop(1, 'rgba(14,10,60,.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); over(ctx, pat, 'overlay', .16, -(f * 137 % 512), -(f * 211 % 512)); };
  }

  if (name === 'sketch') { // sketchbook: wobbling pencil line, watercolour that pools and fades, hatching in the shade, white page round the edge, redrawn 8 times a second
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('webgl', { preserveDrawingBuffer: true }), sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; }, p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=a*vec2(.5,-.5)+.5;gl_Position=vec4(a,0,1);}'));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, `precision highp float;varying vec2 u;uniform sampler2D s;uniform float f;
      float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
      float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      float m(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
      float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
      vec3 T(vec2 p){return texture2D(s,p/vec2(1920.,1080.)).rgb;}
      void main(){vec2 P=u*vec2(1920.,1080.);vec2 w=vec2(n(P/46.+f*7.3),n(P/46.+91.+f*5.1))-.5;vec2 Q=P+w*6.+(vec2(n(P/9.+f*3.),n(P/9.+40.+f*3.))-.5)*1.6;
        vec3 c=T(Q);float l=L(c);
        vec3 b=(T(Q+vec2(9,4))+T(Q+vec2(-9,5))+T(Q+vec2(3,-10))+T(Q+vec2(-4,10)))*.25;float lb=L(b);
        float e=abs(L(T(Q+vec2(2.2,0)))-L(T(Q-vec2(2.2,0))))+abs(L(T(Q+vec2(0,2.2)))-L(T(Q-vec2(0,2.2))));
        float ink=smoothstep(.30,.13,l);
        vec3 paper=vec3(.985,.965,.915)-(n(P/2.3)*.035+n(P/5.1)*.03);
        vec3 col=mix(c,b,.6*(1.-ink));float lc=L(col);col=mix(vec3(lc),col,1.28);col=clamp(col*1.05+.07,0.,1.);
        float pool=m(P/170.);float wash=.60+.42*pool;
        vec3 wc=mix(paper,paper*col,clamp(wash,0.,1.));wc*=1.-.16*smoothstep(.05,.2,e)*(1.-ink);
        float g1=smoothstep(.50,.30,lb)*(1.-ink);float ha=abs(fract((P.x+P.y+w.x*16.)/11.)-.5)*2.;wc*=1.-.24*g1*smoothstep(.62,.9,ha)*(.6+.5*n(P/7.));
        float pen=ink*(.80+.28*n(P/2.1+f));vec3 o=mix(wc,vec3(.17,.14,.18),clamp(pen,0.,.97));
        float d=min(min(P.x,1920.-P.x),min(P.y,1080.-P.y));float ed=smoothstep(8.,40.,d+(m(P/60.)-.5)*56.+(n(P/vec2(8.,8.))-.5)*12.);
        gl_FragColor=vec4(mix(paper,o,ed),1.);}`)); g.linkProgram(p); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); const a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const [q, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, q, v);
    const hud0 = drawHud; window.drawHud = () => {}; window.finish = (ctx) => { LNOW = null; }; // the page has no light beams or dark corners
    window.renderAt = (ctx, t) => { ra0(ctx, Math.floor(t * 15 + 1e-6) / 15); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, ctx.canvas); g.uniform1f(g.getUniformLocation(p, 'f'), Math.floor(t * 8) % 16); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); ctx.save(); flat(ctx); ctx.globalAlpha = 1; ctx.drawImage(cv, 0, 0); ctx.restore(); ctx.save(); if (!CHT.some(c => Math.abs(t - c) < .34)) hud0(ctx, t); ctx.restore(); };
  }
};
