// STYLE 1: wobbly navy ink, woodcut hatching, paper
const INK='#15132b';let T=0,BO=0,sid=0;
function wob(p,a){const s=++sid;return a?p.map((q,i)=>[q[0]+ns(i*.16,s)*a+ns(i*.3,s+BO*9)*a*.22,q[1]+ns(i*.16,s+31)*a+ns(i*.3,s+31+BO*9)*a*.22]):p}
function line(d,w=5,col=INK,close=0,a=1.2,taper=0){const p=wob(pt(d),a),n=p.length,s=sid;c.strokeStyle=col;c.lineCap='round';const m=close?n:n-1;for(let i=0;i<m;i++){const q=p[i],r=p[(i+1)%n];let k=1+.3*ns(i*.13,s+5);if(taper){const u=i/m;k*=.25+.75*sin(PI*min(1,u*1.15+.02))}c.lineWidth=w*k;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.stroke()}}
// tapered hatch strokes coming in from an edge
function hatch(p,side,len,o={}){const {gap=9,y0=0,y1=1,col=INK,tilt=.06,w=3.9}=o;let a=1e9,b=-1e9;p.forEach(q=>{a=min(a,q[1]);b=max(b,q[1])});const hh=b-a;c.fillStyle=col;let k=0;
 for(let y=a+hh*y0+gap*.6;y<a+hh*y1;y+=gap*(.85+.3*h1(k))){k++;let xs=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length];if((q[1]<=y)!=(r[1]<=y))xs.push(q[0]+(r[0]-q[0])*(y-q[1])/(r[1]-q[1]))}if(xs.length<2)continue;const u=(y-a-hh*y0)/(hh*(y1-y0)),L=len*(.45+.75*h1(k*3.1))*(.45+.55*sin(PI*cl(u))),x=side<0?min(...xs):max(...xs),d=side<0?1:-1;
 c.beginPath();c.moveTo(x-d*4,y-w*.8);c.quadraticCurveTo(x+d*L*.5,y-w*.35+L*tilt*.5,x+d*L,y+L*tilt);c.quadraticCurveTo(x+d*L*.5,y+w*.6+L*tilt*.5,x-d*4,y+w);c.fill()}}
function shp(d,fill,o={}){const {w=6,hL=0,hR=0,a=1.6,hc=INK,h={},inn}=o;const p=wob(pt(d),a);c.save();tr(p);if(fill){c.fillStyle=fill;c.fill()}c.clip();if(inn)inn();if(hL)hatch(p,-1,hL,{col:hc,...h});if(hR)hatch(p,1,hR,{col:hc,...h});c.restore();if(w)line(p,w,o.lc||INK,1,0)}
function txt(s,x,y,z,col=INK,al='left',out=0){c.font=`900 ${z}px Lon`;c.textAlign=al;c.textBaseline='middle';if(out){c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=out;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
const HO='M-6,-22 C6,-24 8,-44 22,-47 C37,-48 38,-31 31,-22 C48,-35 72,-38 77,-28 C81,-19 71,-13 61,-11 C80,-14 92,-5 88,4 C84,12 71,10 60,8 C77,12 84,22 76,29 C67,34 56,25 49,20 C54,31 48,39 37,35 C22,30 8,26 -6,20 Z',
FI='M-6,-22 C8,-30 22,-40 38,-36 C52,-40 62,-30 60,-20 C72,-16 72,-2 62,2 C68,12 60,22 50,22 C44,34 24,32 10,26 C4,24 -2,22 -6,20 Z',
PO='M-6,-22 C8,-30 20,-34 34,-30 C60,-32 86,-34 104,-30 C114,-26 112,-14 102,-13 L60,-10 C70,-6 68,4 60,6 C66,14 58,24 48,22 C40,32 22,30 10,26 C4,24 -2,22 -6,20 Z';
function hand(x,y,r,col,k='o',fl=1,s=1.05){at(x,y,s,r,()=>{c.scale(1,fl);shp(k=='o'?HO:k=='p'?PO:FI,col,{w:5.5,a:.8});if(k!='o'){line('M34,-14 L52,-17',4);line('M36,2 L54,-1',4)}})}
// tube arm: shoulder, elbow, wrist, hand angle
function arm(s,e,w,ha,sl,skin,k='o',fl=1,wd=46){const p=[];const N=26;for(let i=0;i<=N;i++){const u=i/N;let q;const b=.42;if(u<b)q=[lp(s[0],e[0],u/b*.94),lp(s[1],e[1],u/b*.94)];else if(u>1-b)q=[lp(w[0],e[0],(1-u)/b*.94),lp(w[1],e[1],(1-u)/b*.94)];else{const v=(u-b)/(1-2*b),A=[lp(s[0],e[0],.94),lp(s[1],e[1],.94)],B=[lp(w[0],e[0],.94),lp(w[1],e[1],.94)];q=[(1-v)**2*A[0]+2*v*(1-v)*e[0]+v*v*B[0],(1-v)**2*A[1]+2*v*(1-v)*e[1]+v*v*B[1]]}p.push(q)}
 hand(w[0],w[1],ha,skin,k,fl);const L=[],R=[];p.forEach((q,i)=>{const a=p[max(0,i-1)],b=p[min(N,i+1)],g=Math.atan2(b[1]-a[1],b[0]-a[0]),z=wd/2*(1-.13*i/N);L.push([q[0]-sin(g)*z,q[1]+cos(g)*z]);R.unshift([q[0]+sin(g)*z,q[1]-cos(g)*z])});
 const a1=Math.atan2(w[1]-e[1],w[0]-e[0]),pp=wob(p,1.2);c.lineJoin='round';c.lineCap='round';
 const seg=(z,col)=>{c.strokeStyle=col;for(let i=0;i<N;i++){c.lineWidth=z*(1-.13*i/N);c.beginPath();c.moveTo(...pp[i]);c.lineTo(...pp[i+1]);c.stroke()}};seg(wd+11,INK);seg(wd,sl);
 // ticks along the lower edge + cuff
 c.fillStyle=INK;const LE=(L[6][1]>R[N-6][1])?L:[...R].reverse();const LE2=(L[N-4][1]>R[4][1])?L:[...R].reverse();for(let i=3;i<N-4;i++){if(abs(i-N/2)<3)continue;const q=(i<N/2?LE:LE2)[i],m=p[i],l=.28+.3*h1(i*7.7);c.beginPath();c.moveTo(q[0]-1.5,q[1]-1.5);c.lineTo(lp(q[0],m[0],l*1.3)+3,lp(q[1],m[1],l*1.3));c.lineTo(q[0]+2,q[1]+1.5);c.fill()}
 const q=[lp(w[0],e[0],.17),lp(w[1],e[1],.17)];line([[q[0]-sin(a1)*wd*.3,q[1]+cos(a1)*wd*.3],[q[0],q[1]],[q[0]+sin(a1)*wd*.3,q[1]-cos(a1)*wd*.3]],4,INK,0,.3)}
function eye(x,y,a,b,lx,ly,lid,skin){shp(ell(x,y,a,b),'#fffdf2',{w:4.5,a:.5,inn(){c.fillStyle='#14121f';c.beginPath();c.ellipse(x+lx*a*.5,y+ly*b*.5,a*.37,b*.37,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+lx*a*.5+3,y+ly*b*.5-4,2.8,0,7);c.fill();if(lid>0){c.fillStyle=skin;c.fillRect(x-a-3,y-b-4,a*2+6,(b*2+6)*lid);c.fillStyle=INK;c.fillRect(x-a-3,y-b-5+(b*2+6)*lid,a*2+6,4.5)}}})}
function mouth(x,y,k,o=0){if(k=='grin')shp(`M${x-34},${y-9} C${x-10},${y+1} ${x+14},${y+1} ${x+36},${y-12} C${x+34},${y+13} ${x+14},${y+21} ${x-2},${y+20} C${x-20},${y+18} ${x-32},${y+6} ${x-34},${y-9} Z`,'#fffbe8',{w:4.5,a:.4,inn(){line(`M${x-36},${y+4} C${x-8},${y+13} ${x+12},${y+12} ${x+36},${y+1}`,2.6,INK,0,.3);for(let i=-3;i<4;i++)line(`M${x+i*10},${y-14} L${x+i*9.4},${y+24}`,2.6,INK,0,.2)}});
 else if(k=='O')shp(ell(x,y+4,13+o*3,11+15*o),'#5b1524',{w:4.5,a:.4,inn(){c.fillStyle='#d9485f';c.beginPath();c.ellipse(x,y+12+15*o,11,8,0,0,7);c.fill()}});
 else if(k=='talk')shp(`M${x-24},${y-4} C${x-8},${y+1} ${x+10},${y+1} ${x+26},${y-6} C${x+24},${y+8+18*o} ${x+10},${y+12+22*o} ${x},${y+12+22*o} C${x-12},${y+12+20*o} ${x-22},${y+6+10*o} ${x-24},${y-4} Z`,'#5b1524',{w:4.5,a:.4,inn(){c.fillStyle='#fffbe8';c.fillRect(x-30,y-10,64,13);c.fillStyle='#d9485f';c.beginPath();c.ellipse(x,y+15+22*o,15,9,0,0,7);c.fill()}});
 else if(k=='wavy')line(`M${x-26},${y+4} C${x-18},${y-8} ${x-10},${y-6} ${x-4},${y+3} C${x+4},${y+12} ${x+12},${y+6} ${x+18},${y-1} L${x+26},${y-3}`,5,INK,0,.4);
 else line(`M${x-20},${y+2} C${x-6},${y+8} ${x+10},${y+6} ${x+22},${y-4}`,5,INK,0,.4)}
const drop=(x,y,s=1)=>at(x,y,s,0,()=>shp('M0,-18 C5,-8 12,0 11,8 C10,17 -9,18 -11,8 C-12,0 -4,-8 0,-18 Z','#9fe4ff',{w:4,a:.4}));
// OUR HERO: violet skin, blond tufts, knitted jumper, headphones
const SK='#a97bf2',SK2='#7c4fc9',HA='#ffc233',HA2='#b9760f',JU='#f8ecd3',BA='#1f9c96';
function hero(o={}){const {look=[0,0],lid=0,brow=0,mo='grin',op=0,ht=0,hb=0,L,R,sweat=0,legs=1,front}=o;
 if(legs){for(const x of[-66,12])shp(`M${x-2},262 L${x+66},262 L${x+62},560 L${x+6},560 Z`,'#39508f',{w:6,hL:24});line('M8,282 C6,350 8,420 6,560',5)}
 if(L&&L.behind)arm(...L.a);if(R&&R.behind)arm(...R.a);
 shp('M-24,-22 L34,-22 L38,26 L-28,26 Z',SK2,{w:5,hL:30});
 shp('M-58,4 C-76,8 -84,22 -83,48 C-80,130 -86,210 -80,268 C-40,282 50,282 84,268 C88,190 82,110 86,46 C86,20 74,8 58,4 C34,22 -32,22 -58,4 Z',JU,{w:7,inn(){for(let i=0;i<4;i++){const y=52+i*62;c.fillStyle=BA;c.beginPath();for(let x=-100;x<=100;x+=6)c.lineTo(x,y+sin(x*.05)*5+ns(x*.05,i)*2);for(let x=100;x>=-100;x-=6)c.lineTo(x,y+27+sin(x*.05)*5+ns(x*.05,i+9)*2);c.fill();c.fillStyle=JU;for(let x=-84;x<96;x+=15){c.beginPath();c.moveTo(x-5,y+9+sin(x*.05)*5);c.lineTo(x,y+18+sin(x*.05)*5);c.lineTo(x+5,y+9+sin(x*.05)*5);c.lineTo(x,y+13+sin(x*.05)*5);c.fill()}}
  for(let i=0;i<22;i++){const x=-76+h1(i)*150,y=30+h1(i+40)*230;line(`M${x},${y} l0,12`,2,'rgba(21,19,43,.35)',0,0)}},hR:36,hL:12,h:{gap:10}});
 if(front)front();
 if(L&&!L.behind)arm(...L.a);if(R&&!R.behind)arm(...R.a);
 // headphones round the neck
 line('M-56,20 C-40,48 40,48 62,18',13);line('M-56,20 C-40,48 40,48 62,18',7,'#ff7043');at(-40,44,1,.35,()=>shp(ell(0,0,15,23,26),'#ff7043',{w:5,a:.6,hL:9,h:{gap:7}}));at(48,42,1,-.35,()=>shp(ell(0,0,15,23,26),'#ff7043',{w:5,a:.6,hL:9,h:{gap:7}}));
 at(0,2+hb,1,ht,()=>{ // hair back tufts
  const tf=[['M-52,-140 C-86,-150 -112,-176 -104,-196 C-96,-208 -80,-196 -66,-196 C-52,-194 -44,-184 -38,-170 Z',-50,-165],['M-56,-176 C-78,-204 -84,-238 -66,-252 C-52,-258 -50,-240 -38,-230 C-24,-218 -16,-204 -10,-188 Z',-32,-185],['M44,-176 C62,-190 84,-196 100,-216 C110,-222 116,-206 108,-194 C102,-172 88,-152 64,-146 Z',55,-170],['M-26,-194 C-38,-230 -28,-262 -2,-276 C14,-280 14,-264 10,-252 C8,-234 22,-214 26,-194 Z',0,-195],['M6,-196 C10,-226 28,-242 56,-250 C72,-252 72,-238 62,-230 C52,-220 52,-200 52,-182 Z',30,-195]];tf.forEach(([d,x,y],i)=>at(x,y,1,.07*sin(T*3+i*1.7)+hb*.012*(i-2),()=>{c.translate(-x,-y);shp(d,HA,{w:6,a:.8,hL:20,hc:HA2,h:{gap:8}})}));
  shp('M-60,-112 C-78,-118 -84,-98 -76,-86 C-70,-74 -58,-76 -56,-84 Z',SK,{w:5.5,a:.6});line('M-70,-102 C-74,-96 -70,-88 -64,-90',3.5);
  shp('M-63,-150 C-64,-200 -40,-218 5,-219 C52,-219 72,-194 71,-144 C69,-96 66,-62 52,-36 C38,-10 14,3 -4,3 C-30,2 -50,-24 -56,-60 C-61,-92 -62,-120 -63,-150 Z',SK,{w:7,a:1.2,hc:SK2,hL:46,h:{gap:8,y0:.2,w:3.6},inn(){c.fillStyle=SK2;c.globalAlpha=.25;c.beginPath();c.ellipse(-60,-60,34,90,0,0,7);c.fill();c.globalAlpha=1;
    shp('M-70,-150 C-58,-166 -40,-160 -30,-176 C-20,-164 -6,-166 4,-180 C16,-168 30,-168 40,-180 C50,-168 62,-164 78,-160 L80,-235 L-75,-235 Z',HA,{w:5,a:.8})}});
  eye(-16,-122,23,27,look[0],look[1],lid,SK);eye(37,-122,23,27,look[0],look[1],lid,SK);
  const b=-brow;line(`M-42,${-158-b*4} C-32,${-168-b*8} -14,${-168+b*-2} -2,${-160+b*8}`,10,INK,0,.5,1);line(`M22,${-160+b*8} C34,${-170-b*2} 50,${-170-b*8} 60,${-158-b*4}`,10,INK,0,.5,1);
  line('M12,-120 C18,-100 30,-86 28,-76 C26,-68 14,-68 6,-73',5,INK,0,.4);mouth(10,-36,mo,op);line('M-36,-52 C-40,-44 -38,-36 -34,-34',3.5,INK,0,.3);
  line('M-2,-12 C4,-8 10,-8 15,-12',3,INK,0,.3);
  if(sweat){drop(88,-140+18*((T*1.1)%1),1);drop(-84,-136+22*((T*1.1+.5)%1),.85)}})}
// VIKING CAPTAIN (faces left when sx=-1)
const VS='#eba777',RB='#c4481d',RB2='#7a2208';
function captain(o={}){const {look=[0,0],op=0,brow=0,A,B,ht=0}=o;
 for(const x of[-74,14])shp(`M${x},300 L${x+70},300 L${x+66},600 L${x+4},600 Z`,'#6d5638',{w:6,hL:28});
 shp('M-120,30 C-150,150 -150,380 -130,520 L120,520 C132,380 136,150 112,30 Z','#2f5d50',{w:7,hL:60,h:{gap:11}});
 if(B)arm(...B);
 shp('M-84,0 C-106,10 -110,30 -108,70 C-104,160 -112,250 -104,330 C-50,350 60,350 108,330 C114,240 106,150 110,66 C110,28 96,8 78,0 Z','#8a5a33',{w:7,hL:52,h:{gap:10},inn(){c.fillStyle='#e0b04a';c.fillRect(-130,300,270,14)}});
 shp('M-110,214 C-50,226 60,226 110,212 L110,244 C60,256 -50,256 -110,246 Z','#3c2716',{w:5});shp(box(-14,210,42,48),'#f0bf48',{w:5,hL:12});
 shp('M-118,46 C-96,-4 -40,-10 0,2 C44,-10 96,-4 120,44 C96,72 60,62 40,74 C10,60 -10,80 -40,66 C-70,80 -100,68 -118,46 Z','#a58d70',{w:6,hL:30,inn(){for(let i=0;i<40;i++){const x=-110+h1(i)*225,y=2+h1(i+60)*64;line(`M${x},${y} l4,13`,2.6,'#4d3a28',0,0)}}});
 if(A)arm(...A);
 at(0,2,1.06,ht,()=>{shp('M-64,-150 C-64,-200 -40,-216 5,-217 C52,-217 74,-194 73,-144 C72,-90 68,-50 52,-20 L-46,-20 C-60,-60 -63,-110 -64,-150 Z',VS,{w:7,hL:34,h:{gap:9}});
  shp('M-66,-100 C-54,-84 -44,-74 -30,-72 C-10,-86 2,-80 10,-74 C22,-84 38,-82 50,-72 C62,-78 72,-90 76,-104 C86,-50 80,10 58,42 C48,58 40,74 30,90 C22,74 14,68 6,72 C-2,92 -10,104 -18,110 C-24,90 -34,74 -44,56 C-70,20 -78,-50 -66,-100 Z',RB,{w:6.5,hL:36,hc:RB2,h:{gap:8},inn(){for(let i=0;i<15;i++){const x=-58+i*8.6;line(`M${x},${-50+h1(i)*30} C${x+6},${-10} ${x+2},${20} ${x+7},${56+h1(i+3)*20}`,3,RB2,0,1,1)}}});
  if(op>.06)shp(ell(12,-44,20,5+15*op),'#4d1020',{w:4.5,a:.4});else line('M-10,-44 C2,-40 20,-40 32,-46',5,INK,0,.4);
  shp('M-34,-62 C-22,-82 2,-84 11,-70 C22,-84 46,-82 58,-62 C44,-56 24,-56 11,-62 C-2,-56 -20,-54 -34,-62 Z',RB,{w:5,a:.7});
  eye(-16,-118,20,20,look[0],look[1],.24,VS);eye(38,-118,20,20,look[0],look[1],.24,VS);
  shp('M6,-124 C14,-108 40,-92 32,-78 C24,-68 4,-70 -2,-78 Z','#d98a5c',{w:5,a:.5});
  line(`M-44,${-148-brow*6} C-30,${-156} -14,${-150} 0,${-138+brow*4}`,13,RB2,0,.5,1);line(`M22,${-138+brow*4} C36,${-150} 52,${-156} 66,${-148-brow*6}`,13,RB2,0,.5,1);
  shp('M-76,-148 C-78,-210 -40,-262 6,-282 C54,-262 88,-208 84,-148 C50,-162 -40,-162 -76,-148 Z','#9aa6b8',{w:7,hL:40,h:{gap:9}});
  shp('M-82,-164 C-40,-178 50,-178 90,-164 L90,-142 C50,-156 -40,-156 -82,-142 Z','#d9a441',{w:5.5,hL:20});shp('M-2,-160 L22,-160 L18,-104 L4,-104 Z','#d9a441',{w:5,a:.6});for(const x of[-62,-36,42,68])shp(ell(x,-160,4,4,12),'#fff0c0',{w:3,a:.1})})}
function raven(o={}){const {ht=0,flap=0,look=[0,0],op=0}=o;const K='#2b2a45',hh={hL:30,hc:'#0d0c1c',h:{gap:8}};
 line('M-10,96 L-14,128 M-14,128',7);line('M18,96 L20,128',7);for(const x of[-14,20])for(const d of[-16,0,16])line(`M${x},128 l${d},9`,6);
 shp('M60,30 C100,60 130,100 150,120 C120,122 80,112 40,92 Z',K,{w:6,...hh});
 shp('M-58,10 C-76,70 -40,112 10,108 C60,104 86,60 64,10 C50,-30 -40,-34 -58,10 Z',K,{w:7,...hh});
 for(let i=0;i<4;i++)line(`M${-30+i*18},${40+i%2*14} c4,9 10,9 14,0`,3.5,'#6663a0',0,.4);
 at(50,18,1,-flap,()=>shp('M-6,-10 C40,-14 70,20 82,74 C62,66 58,72 50,62 C42,70 34,62 28,54 C18,58 -4,40 -6,-10 Z',K,{w:6,...hh}));
 at(0,-14,1,ht,()=>{for(let i=0;i<4;i++)at(-12+i*12,-82,1,-.5+i*.35,()=>shp('M-6,8 C-6,-10 -2,-20 2,-28 C6,-16 8,-6 8,8 Z',K,{w:5,a:.5}));
  shp('M-58,-34 C-60,-80 -20,-96 8,-94 C46,-92 64,-62 58,-26 C52,8 -46,12 -58,-34 Z',K,{w:7,...hh});
  const d=op*16;shp(`M-34,-26 C-70,${-22+d} -104,${-12+d} -122,${4+d} C-90,${6+d} -60,${4+d} -30,-8 Z`,'#c98a1c',{w:5.5,a:.6});shp('M-30,-46 C-70,-48 -112,-30 -130,-6 C-96,-14 -60,-16 -28,-16 Z','#f0ad2d',{w:5.5,a:.6,hR:16,h:{gap:6}});
  eye(-20,-56,20,23,look[0],look[1],0,K);eye(24,-54,24,27,look[2]??look[0],look[3]??look[1],0,K)})}
// ---- sets
const grad=(a,b,y=H)=>{const g=c.createLinearGradient(0,0,0,y);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const paperC=document.createElement('canvas');paperC.width=W;paperC.height=H;{const k=paperC.getContext('2d'),lo=document.createElement('canvas');for(const[n,al]of[[48,.5],[150,.36],[420,.22]]){lo.width=n;lo.height=n*9/16|0;const q=lo.getContext('2d'),d=q.createImageData(lo.width,lo.height);for(let i=0;i<d.data.length;i+=4){const v=90+Math.floor(h1(i*.37+n)*130);d.data[i]=v;d.data[i+1]=v;d.data[i+2]=v;d.data[i+3]=255}q.putImageData(d,0,0);k.globalAlpha=al;k.imageSmoothingEnabled=true;k.imageSmoothingQuality='high';k.drawImage(lo,0,0,W,H)}
 const d=k.getImageData(0,0,W,H);for(let i=0;i<d.data.length;i+=4){const g=(h1(i*.013+3)-.5)*26;for(let j=0;j<3;j++)d.data[i+j]=cl((d.data[i+j]-150)*1.0+128+g,0,255);d.data[i+3]=255}k.putImageData(d,0,0);k.globalAlpha=1;for(let i=0;i<70;i++){k.strokeStyle=`rgba(${h1(i)>.5?'90,90,90':'175,175,175'},.35)`;k.lineWidth=1+h1(i+5)*1.5;const x=h1(i+1)*W,y=h1(i+2)*H;k.beginPath();k.moveTo(x,y);k.quadraticCurveTo(x+20,y+h1(i+3)*30-15,x+h1(i+4)*90-20,y+h1(i+6)*40-20);k.stroke()}}
function post(v=.5){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='soft-light';c.globalAlpha=.75;c.drawImage(paperC,0,0);c.globalAlpha=1;c.globalCompositeOperation='multiply';const g=c.createRadialGradient(W/2,H*.47,H*.45,W/2,H/2,W*.66);g.addColorStop(0,'rgba(255,250,235,1)');g.addColorStop(1,`rgba(${255-150*v|0},${240-150*v|0},${225-130*v|0},1)`);c.fillStyle=g;c.fillRect(0,0,W,H);c.restore()}
function cloud(x,y,s,col){at(x,y,s,0,()=>shp('M-150,30 C-190,26 -186,-16 -146,-18 C-140,-62 -76,-74 -52,-42 C-30,-88 48,-84 58,-34 C96,-58 146,-34 134,0 C176,4 176,34 140,34 Z',col,{w:5,hR:60,h:{gap:10},hc:'rgba(21,19,43,.75)'}))}
function waves(y,col,t,amp,hc){const p=[];for(let x=-40;x<=W+40;x+=12){const u=((x+t*90)/190);const k=u-Math.floor(u);p.push([x,y-amp*(1-Math.pow(abs(k*2-1),.75))+sin(t*2+x*.004)*8])}const q=[...p,[W+40,H+60],[-40,H+60]];c.save();tr(q);c.fillStyle=col;c.fill();c.clip();for(let i=0;i<16;i++){const x0=Math.floor(t*90/190)*190,wx=(i*190-((t*90)%190))-190;for(let j=0;j<6;j++){const xx=wx+104+j*15;line(`M${xx},${y-amp+22+j*9} q10,30 ${30},${46-j*3}`,4,hc||INK,0,0,1)}}c.restore();line(p,6)}
function deck(t){ // on-deck view
 c.fillStyle=grad('#f3a85c','#f6d79a',760);c.fillRect(-60,-60,W+120,H+120);
 c.save();c.globalAlpha=.25;c.fillStyle='#fff3c8';for(let i=0;i<14;i++){const a=-PI+i*PI/13;c.beginPath();c.moveTo(1500,560);c.lineTo(1500+1900*cos(a-.05),560+1900*sin(a-.05));c.lineTo(1500+1900*cos(a+.05),560+1900*sin(a+.05));c.fill()}c.restore();
 shp(ell(1500,520,105,105),'#ffe28a',{w:6,hR:60,hc:'#d98a2c'});
 cloud(330-t*10,150,1.1,'#fbe6bd');cloud(1180-t*14,250,.8,'#fbe6bd');cloud(1760-t*10,120,1,'#fbe6bd');
 waves(640+sin(t*1.7)*16,'#2f8a95',t,40);waves(716+sin(t*1.7+1)*16,'#226f83',t*1.4+4,46)}
function ship(t){ // mast, sail, gunwale
 shp('M1010,-90 L1054,-90 L1060,900 L1004,900 Z','#8d5730',{w:7,hL:32});
 const b=sin(t*2.2)*16;shp(`M560,-120 L1500,-120 C${1530+b},60 ${1530+b},250 1470,400 C1200,${450+b} 880,${450+b} 600,400 C${540-b},240 ${545-b},60 560,-120 Z`,'#f6e7c6',{w:8,hL:90,h:{gap:12},inn(){c.fillStyle='#c83e35';for(let i=0;i<4;i++){const x=600+i*240;c.beginPath();c.moveTo(x,-130);c.bezierCurveTo(x-24+b,60,x-24+b,250,x+14,470);c.lineTo(x+124,470);c.bezierCurveTo(x+98+b,250,x+98+b,60,x+118,-130);c.fill()}}});
 line(`M560,398 L380,830`,5);line('M1490,398 L1690,830',5);
 shp('M-80,800 C400,836 1500,836 2000,800 L2000,1200 L-80,1200 Z','#a9693a',{w:8,inn(){for(let i=0;i<4;i++)line(`M-80,${900+i*66} C400,${930+i*66} 1500,${930+i*66} 2000,${900+i*66}`,4);for(let i=0;i<24;i++){const x=h1(i)*1900,y=850+h1(i+9)*240;line(`M${x},${y} l${50+h1(i+3)*70},3`,3.5,'#5d3214',0,.5,1)}}});
 const sc=['#c83e35','#2f8a95','#e9b544','#3b5a9a'];for(let i=0;i<9;i++){const x=40+i*235,y=836+30*sin(i/8*PI);shp(ell(x,y,82,82),sc[i%4],{w:7,hL:46,inn(){if(i%2){c.fillStyle='#f6e7c6';c.beginPath();c.moveTo(x,y);c.arc(x,y,90,0,PI/2);c.fill();c.beginPath();c.moveTo(x,y);c.arc(x,y,90,PI,PI*1.5);c.fill()}else{c.strokeStyle='#f6e7c6';c.lineWidth=14;c.beginPath();c.arc(x,y,52,0,7);c.stroke()}}});shp(ell(x,y,21,21,20),'#b9c2cf',{w:5,hL:12})}}
function rays(t,a='#e9cd85',b='#f6e3ac'){c.fillStyle=a;c.fillRect(-60,-60,W+120,H+120);c.fillStyle=b;for(let i=0;i<14;i++){const g=i*2*PI/14+t*.06;c.beginPath();c.moveTo(960,900);c.lineTo(960+2200*cos(g-.1),900+2200*sin(g-.1));c.lineTo(960+2200*cos(g+.1),900+2200*sin(g+.1));c.fill()}
 for(let i=0;i<26;i++){const x=((h1(i)*2300+t*240*(1+h1(i+7)))%2400)-250,y=h1(i+2)*H;line(`M${x},${y} l${180+h1(i+3)*240},${4}`,3.4,'rgba(132,92,34,.6)',0,.8,1)}}
// HUD: hanging wooden sign
function hud(mi,st,red=0){c.save();c.setTransform(1,0,0,1,0,0);at(36,0,1,0,()=>{line('M60,-20 L62,48',6,'#5d3214');line('M410,-20 L408,40',6,'#5d3214');at(0,34,1,-.012,()=>{shp('M0,14 L472,2 L480,124 L462,128 L470,142 L10,148 L18,120 L-4,116 Z','#c98d4e',{w:7,hR:26,h:{gap:9},inn(){for(const y of[36,122])line(`M0,${y} C150,${y-8} 300,${y+6} 480,${y-6}`,3,'rgba(93,50,20,.65)',0,1.5)}});for(const x of[20,452])shp(ell(x,24,5,5,12),'#3c2716',{w:2,a:0});
  // little longship icon
  at(66,80,.62,0,()=>{shp('M-62,10 C-30,24 30,24 62,10 C52,48 -48,50 -62,10 Z','#7c4523',{w:8,a:.5});shp('M-30,-56 L34,-56 C42,-30 40,-14 32,2 L-28,2 C-20,-20 -22,-36 -30,-56 Z','#f6e7c6',{w:8,a:.5,inn(){c.fillStyle='#c83e35';c.fillRect(-12,-70,18,90);c.fillRect(22,-70,18,90)}})});
  txt(mi,118,80,62,red?'#c3241f':INK);line('M318,36 L320,116',3.5,'#5d3214');
  at(350,76,.95,0,()=>{let d='';for(let i=0;i<10;i++){const r=i%2?11:26,a=-PI/2+i*PI/5;d+=(i?'L':'M')+r*cos(a)+','+r*sin(a)+' '}shp(d+'Z','#ffc233',{w:5,a:.3})});txt(st,378,80,52)})});c.restore()}
const circ=(x,y,r,k,fn)=>{if(k<=0)return;at(x,y,back(k),0,()=>{shp(ell(0,0,r,r,30).map((q,i)=>[q[0]*(1+.018*ns(i,x)),q[1]*(1+.018*ns(i,y))]),'#fdf3d3',{w:8,hR:22,hc:'rgba(21,19,43,.5)'});fn()})};
const xx=(k)=>{if(k<=0)return;const a=cl(k*2),b=cl(k*2-1);line(`M-96,-96 L${-96+192*a},${-96+192*a}`,24,INK,0,1);line(`M-96,-96 L${-96+192*a},${-96+192*a}`,15,'#e2332b',0,1);if(b>0){line(`M96,-96 L${96-192*b},${-96+192*b}`,24,INK,0,1);line(`M96,-96 L${96-192*b},${-96+192*b}`,15,'#e2332b',0,1)}};
const cam=(x,y,z,r,fn)=>{c.save();c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-x,-y);fn();c.restore()};
const CUT=window.CUT||[0,1.95,4.85,6.75,8.75,10];
function frame(f){const t0=f/30;T=Math.floor(t0*12+1e-6)/12;const t=T;BO=Math.floor(t0*6)%3;sid=0;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 const talk=abs(sin(t*9.5))*.8;
 if(t0<CUT[1]){const z=1.0+t0*.035,rk=sin(t0*1.7)*.022;cam(960,540,z,0,()=>{cam(960,540,1.08,-rk*.6,()=>deck(t0));cam(960,600,1.06,rk,()=>{ship(t0);const up=back(P(t,.25,.8)),d=(1-up)*460;const lk=t<.95?[-.7,0]:t<1.3?[.8,-.1]:[0,-.1];
   at(900,560+d,1.45,.03*sin(t*3),()=>hero({look:lk,lid:t<.55?.6:t>1.25&&t<1.33?1:0,brow:1,mo:t<.95?'flat':'O',op:P(t,1.2,1.5),ht:t<.95?-.07:t<1.3?.08:0,hb:-12*sin(PI*P(t,1.25,1.55)),L:{a:[[-62,48],[-140,150],[-96-20,236],1.9,JU,SK,'o',-1]},R:{a:[[64,48],[lp(146,160,0),140],[150,lp(60,-10,P(t,1.2,1.45))],-1.2,JU,SK,'o',1]}}))})});
  post(.45);hud('1,240 MI','0/5');const e=sm(P(t0,0,.55))-.25*sin(PI*P(t0,.5,.8));if(e<.99){c.fillStyle='#0d0b1a';const g=e*780;c.beginPath();c.rect(0,0,W,H);c.moveTo(2210,540);c.ellipse(960,540,1250,max(1,g),0,0,7,true);c.fill()}}
 else if(t0<CUT[2]){const u=t0-CUT[1],v=t-CUT[1],rk=sin(t0*1.7)*.02;const pn=back(P(v,.15,.5)),me=back(P(v,1.5,1.85));cam(960,540,1+u*.03,0,()=>{cam(960,540,1.08,-rk*.6,()=>deck(t0));cam(960,600,1.06,rk,()=>{ship(t0);
   at(1400,470+sin(t*5)*5,1.38,0,()=>captain({look:[.75,.1],op:v>.55&&v<2.55?talk:0,brow:.6+.5*pn,ht:.04*sin(t*6),B:[[66,60],[150,160],[126,262],1.7,'#8a5a33',VS,'f',-1,56],A:[[-70,56],[lp(150,-30,0)*0+lp(-150,40,pn),lp(160,150,pn)],[lp(-120,176,pn),lp(270,64,pn)],lp(1.6,-.12,pn),'#8a5a33',VS,'p',1,56]}),-1);
   at(640,590+sin(t*4)*4,1.32,-.03*pn,()=>hero({look:v<1.5?[.9,-.15]:v<2.2?[.1,.1]:[.9,-.1],brow:1.1,mo:v<1.5?'O':'grin',op:.35,sweat:v>1.3,ht:-.05*pn+.03*sin(t*7)*me,L:{a:[[-62,48],[-136,150],[-104,250],1.8,JU,SK,'o',-1]},R:{a:[[64,48],[lp(146,130,me),lp(150,176,me)],[lp(160,44,me),lp(256,116,me)],lp(1.5,-2.75,me),JU,SK,me>.5?'p':'o',-1]}}))})});post(.5);hud('1,240 MI','0/5')}
 else if(t0<CUT[3]){const u=t0-CUT[2],v=t-CUT[2];cam(960,560,1+u*.03,0,()=>{rays(t0);const sh=back(P(v,.1,.45))-.15*abs(sin(t*6));at(960,520-10*sh,1.42,0,()=>hero({look:v<.75?[-.8,-.2]:[.8,-.2],brow:-.9*0+.5,lid:.3,mo:'wavy',ht:v<.75?-.06:.06,L:{a:[[-62,48],[-150,lp(160,140,sh)],[lp(-150,-232,sh),lp(250,58,sh)],lp(2,-2.3,sh),JU,SK,'o',-1]},R:{a:[[64,48],[150,lp(160,140,sh)],[lp(150,232,sh),lp(250,58,sh)],lp(1.2,-.85,sh),JU,SK,'o',1]}}));
   circ(440,420,190,P(v,.15,.45),()=>{at(0,0,1.05,-.08,()=>{shp('M-110,-70 L-38,-88 L36,-66 L110,-84 L112,72 L38,90 L-36,70 L-110,86 Z','#e7c98b',{w:6,hL:20,inn(){shp('M-90,-40 C-60,-70 -20,-60 -24,-20 C-30,20 -70,30 -90,10 Z','#8fae57',{w:4});shp('M20,0 C50,-40 90,-30 100,10 C90,50 40,60 20,0 Z','#8fae57',{w:4});for(let i=0;i<6;i++)line(`M${-50+i*18},${50-i*12} l9,-6`,5,'#c3241f',0,0)}});line('M-38,-88 L-36,70',3.5);line('M36,-66 L38,90',3.5)});xx(P(v,.5,.75))});
   circ(1480,420,190,P(v,.75,1.05),()=>{at(0,0,1,.1,()=>{shp('M-58,-110 C-60,-122 -50,-126 -40,-126 L42,-126 C54,-126 60,-120 60,-108 L60,110 C60,122 52,126 42,126 L-42,126 C-54,126 -58,118 -58,108 Z','#39405e',{w:7,hL:18});shp(box(-44,-100,90,196),'#bfeaf2',{w:5});for(let i=0;i<4;i++)shp(box(-34+i*19,20-i*18,13,28+i*18),i?'#8fb7c0':'#e2332b',{w:4,a:.5})});xx(P(v,1.15,1.4))})});post(.35);hud('1,240 MI','0/5')}
 else if(t0<CUT[4]){const u=t0-CUT[3],v=t-CUT[3],rk=sin(t0*1.7)*.02;const ld=P(v,.05,.3);cam(960,540,1.02+u*.035,0,()=>{cam(960,540,1.08,-rk*.6,()=>deck(t0));cam(960,600,1.06,rk,()=>{ship(t0);const sq=12*sin(PI*P(v,.28,.5));
   const g=v<1?0:v<1.4?1:2;
   at(960,900+sq,1.5,0,()=>{hero({look:[v<.3?.6:-.1,-.85],brow:.9,mo:v<1.35?'O':'wavy',op:.1,ht:0,L:{a:[[-62,48],[-140,150],[-110,250],1.8,JU,SK,'o',-1]},R:{a:[[64,48],[142,150],[116,250],1.4,JU,SK,'o',1]}});
    at(lp(420,4,sm(ld)),lp(-560,-330,sm(ld))+(ld>=1?0:sin(t*40)*20),.92,ld<1?-.3:0,()=>raven({ht:g==0?-.05:g==1?.5:-.45,look:[-.5,0,.6,-.2],op:v>.75&&v<1.05||v>1.5&&v<1.75?1:0,flap:ld<1?abs(sin(t*30))*1.6:g==2?1.1:0}))});
   })});
   const q=back(P(v,.75,1));if(q>0)for(const[i,x,y,r]of[[0,620,210,-.2],[1,1310,190,.18]])if(v>.75+i*.35)at(x,y+sin(t*5+i)*8,back(P(v,.75+i*.35,1+i*.35)),r,()=>txt('?',0,0,210,'#ffc233','center',30));
   post(.5);hud('1,240 MI','0/5')}
 else{const u=t0-CUT[4];cam(960,540,1.06-u*.03,0,()=>{c.fillStyle=grad('#0d1038','#3b2a6b',820);c.fillRect(-60,-60,W+120,H+120);for(let i=0;i<260;i++){c.globalAlpha=.4+.6*h1(i+3)*(.6+.4*sin(t0*4+i));c.fillStyle='#fff';c.beginPath();c.arc(h1(i)*W,h1(i+300)*720,1+h1(i+9)*2.2,0,7);c.fill()}c.globalAlpha=1;
   shp(ell(1480,240,130,130,50),'#f6e7b6',{w:7,hR:110,inn(){for(const[x,y,r]of[[1440,200,24],[1500,290,34],[1420,290,15]])shp(ell(x,y,r,r,20),'#e0cd92',{w:3.5})}});
   waves(700,'#27538c',t0,40);const g=u*1.15,x=940+sin(g*1.9+.3)*210,d=cos(g*1.9+.3)>0?1:-1;
   at(x,655+sin(t0*3)*14,1.25,sin(t0*3+1)*.06,()=>{shp('M-8,-250 L10,-250 L12,20 L-10,20 Z','#8d5730',{w:6});shp('M-120,-240 L120,-240 C146,-170 142,-110 116,-60 L-120,-60 C-90,-110 -92,-180 -120,-240 Z','#f6e7c6',{w:7,hL:34,inn(){c.fillStyle='#c83e35';for(let i=0;i<3;i++)c.fillRect(-88+i*80,-260,38,230)}});
    c.save();c.beginPath();c.rect(-300,-400,700,425);c.clip();at(-58,-40,.3,0,()=>hero({look:[.5,0],brow:1,mo:'grin',legs:0,L:{a:[[-62,48],[-130,-10],[-110,-120],-1.6,JU,SK,'o',1]},R:{a:[[64,48],[130,-10],[110,-120],-1.5,JU,SK,'o',-1]}}));at(70,-30,.3,0,()=>captain({look:[0,.1],ht:.05*sin(t*6),op:0,A:[[-70,56],[-130,150],[20,-60],-.3,'#8a5a33',VS,'f',1,56]}),-1);c.restore();
    shp('M-196,0 C-226,-60 -232,-110 -214,-150 C-232,-170 -262,-166 -276,-150 C-280,-180 -240,-206 -206,-194 C-176,-182 -176,-140 -184,-110 C-184,-60 -170,-30 -140,-10 C-60,10 60,10 150,-10 C180,-30 190,-70 180,-110 C196,-124 216,-100 212,-80 C214,-30 200,20 170,60 C90,110 -90,110 -160,60 Z','#a9693a',{w:8,hL:40,inn(){line('M-170,30 C-60,60 80,60 190,24',4);line('M-150,60 C-60,84 80,84 160,58',4)}});
    for(let i=0;i<5;i++)shp(ell(-112+i*56,12,26,26,24),['#c83e35','#2f8a95','#e9b544'][i%3],{w:5.5,hL:14})},d);
   // going round in circles
   waves(800,'#1d3f74',t0*1.4+5,46);waves(930,'#173262',t0*1.8+9,52);
   c.save();c.globalAlpha=sm(P(u,.1,.35));const dr=P(u,.1,.9);const pp=[];for(let i=0;i<=60*dr;i++){const a=2.9-i/60*5.3;pp.push([940+520*cos(a),790+120*sin(a)])}if(pp.length>3){const e=pp[pp.length-1],b=pp[pp.length-4];const fr=pp.filter(q=>q[1]>700||1);line(fr,10,'#fff8e2',0,1);at(e[0],e[1],1,Math.atan2(e[1]-b[1],e[0]-b[0]),()=>line('M-34,-26 L4,0 L-34,26',10,'#fff8e2',0,.5))}c.restore();
});post(.55);hud(Math.round(1240+P(u,.15,1)*190).toLocaleString('en-US')+' MI','0/5',u>.15)}
}
