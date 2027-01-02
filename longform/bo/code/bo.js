// Bo and his style: the character, 15 expressions, hats, sets and labels. Load ink.js first.
const K='#000',RED='#f24a55';let t=0;
const SW=(d,w,col=K)=>{const p=typeof d==='string'?new Path2D(d):d;c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.stroke(p)};
const FL=(d,f)=>{c.fillStyle=f;c.fill(typeof d==='string'?new Path2D(d):d)};
const SF=(d,f,w=14,col=K)=>{const p=new Path2D(d);FL(p,f);SW(p,w,col)};
const E=(x,y,a,b,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill()};
const blurred=(px,fn)=>{c.save();c.filter=`blur(${px}px)`;fn();c.restore()};
function mth(x,y,k,o=0){c.fillStyle=K;
 if(k=='talk'){const h=5+o*13,w=17-o*2;c.beginPath();c.moveTo(x-w,y+2);c.bezierCurveTo(x-w,y-h,x+w,y-h-2,x+w,y+1);c.bezierCurveTo(x+w+3,y+h*.9,x+8,y+h*.45,x,y+h*.5);c.bezierCurveTo(x-8,y+h*.55,x-w-3,y+h,x-w,y+2);c.fill();c.lineWidth=5;c.strokeStyle=K;c.stroke()}
 else if(k=='O')E(x,y+5,11+o*4,13+o*9,K);
 else if(k=='smile'){SW(`M${x-16},${y-4} Q${x},${y+13} ${x+17},${y-5}`,8)}
 else if(k=='flat')SW(`M${x-13},${y+2} L${x+14},${y}`,9);
 else if(k=='frown')SW(`M${x-14},${y+7} Q${x},${y-7} ${x+15},${y+6}`,8)}
// expressions: [inside the face, outside the head]. Use host({ex:'laugh'})
const eyes=(a=12.5,b=14.5,y=-7,d=16)=>{for(const s of[-d,d+1])E(s,y,a,b,K)},dot=(x,y,r=3.5)=>E(x,y,r,r,'#fff');
const heart=(x,y,s,f=RED)=>at(x,y,s,0,()=>SF('M0,14 C-34,-8 -22,-32 -6,-26 C-2,-24 0,-20 0,-17 C0,-20 2,-24 6,-26 C22,-32 34,-8 0,14 Z',f,7));
const star=(x,y,r,f='#ffd23e',w=6)=>{let d='';for(let i=0;i<10;i++){const q=i%2?r*.48:r,a=-PI/2+i*PI/5;d+=(i?'L':'M')+(x+q*cos(a))+','+(y+q*sin(a))+' '}SF(d+'Z',f,w)};
const tear=(x,y,s=1)=>at(x,y,s,0,()=>SF('M0,-16 C6,-6 12,0 10,8 C8,16 -8,16 -10,8 C-12,0 -6,-6 0,-16 Z','#6ec6ff',6));
const grr=(y,w,h)=>{SF(`M${-w},${y-h} L${w},${y-h-2} L${w+2},${y+h} L${-w-2},${y+h} Z`,'#fff',7);for(let i=-1;i<2;i++)SW(`M${i*w*.5},${y-h} V${y+h}`,4);SW(`M${-w},${y} H${w}`,4)};
const EX={
 laugh:[()=>{SW('M-32,-2 Q-20,-20 -8,-4 M10,-4 Q22,-20 34,-2',8);FL('M-27,18 Q2,10 31,16 C30,52 -22,54 -27,18 Z',K);FL('M-18,20 Q2,15 23,19 L21,26 Q2,23 -16,27 Z','#fff');E(3,42,13,6,RED)},()=>{tear(-84,4+8*sin(t*9),1.15);tear(86,6-8*sin(t*9),1.15)}],
 angry:[()=>{eyes(12,13,-4);SW('M-36,-27 L-7,-13 M37,-27 L9,-13',11);grr(30,20,9)},()=>{at(92,-104,1,0,()=>SW('M-16,-5 Q-4,-5 -5,-17 M5,-17 Q4,-5 16,-5 M16,6 Q4,6 5,18 M-5,18 Q-4,6 -16,6',8,RED))}],
 cry:[()=>{for(const x of[-20,22]){FL(`M${x-8},0 C${x-10},40 ${x-16},70 ${x-14},90 L${x+14},90 C${x+14},70 ${x+9},40 ${x+8},0 Z`,'#6ec6ff');SW(`M${x-8},4 C${x-10},40 ${x-15},62 ${x-15},80 M${x+8},4 C${x+10},40 ${x+15},62 ${x+15},80`,4)}SW('M-34,-10 Q-22,4 -8,-6 M10,-6 Q24,4 36,-10',8);SW('M-34,-28 L-14,-34 M36,-28 L16,-34',7);FL('M-16,38 Q1,14 19,38 Q1,31 -16,38 Z',K);SW('M-16,38 Q1,14 19,38 Q1,31 -16,38 Z',5)}],
 sleepy:[()=>{SW('M-32,-6 Q-20,4 -8,-6 M10,-6 Q22,4 34,-6',8);E(4,27,8,9+3*sin(t*3),K);SF('M12,30 q4,16 -1,22 q-9,2 -9,-6 Z','#aee3ff',4)},()=>{for(const[x,y,z]of[[92,-78,34],[124,-116,46],[166,-160,60]]){c.font=`400 ${z}px Rmo`;c.textAlign='center';c.lineWidth=12;c.strokeStyle=K;c.lineJoin='round';c.strokeText('Z',x,y);c.fillStyle='#fff';c.fillText('Z',x,y)}}],
 sneaky:[(k)=>{eyes(14,13,-5);c.fillStyle=k;c.fillRect(-34,-22,70,15);SW('M-34,-8 H-3 M4,-8 H36',7);dot(-10,-1,3);dot(28,-1,3);SW('M-14,24 Q10,34 32,12',8);SW('M4,-30 Q20,-40 36,-28',8)}],
 blown:[()=>{for(const s of[-25,25]){E(s,-8,22,25,K);E(s,-8,16,19,'#fff');E(s,-8,4.5,5,K)}E(0,38,11,14,K)},()=>{/* drawn by hat slot */}],
 love:[()=>{heart(-21,-4,.82);heart(23,-4,.82);FL('M-17,22 Q2,16 21,22 C18,44 -12,44 -17,22 Z',K);E(2,35,9,5,RED)},()=>{heart(104,-104+8*sin(t*4),1.1);heart(-110,-80-8*sin(t*4),.8)}],
 confused:[()=>{E(-18,-8,15,17,K);dot(-13,-14);E(20,-5,9,10,K);SW('M-36,-36 Q-20,-46 -4,-36 M8,-22 L34,-26',8);SW('M-14,28 q7,-9 14,0 q7,9 15,-1',8)},()=>{c.font='400 74px Rmo';c.textAlign='center';c.lineWidth=18;c.strokeStyle=K;c.lineJoin='round';c.strokeText('?',112,-92);c.fillStyle='#ffd23e';c.fillText('?',112,-92)}],
 scared:[()=>{c.translate(sin(t*60)*2,0);for(const s of[-21,22]){E(s,-9,18,21,K);E(s,-9,12,15,'#fff');E(s,-6,4,4.5,K)}SW('M-36,-36 L-14,-43 M38,-36 L16,-43',7);SF('M-26,26 q8,-9 15,0 q8,-9 15,0 q8,-9 16,0 q4,14 -3,17 q-8,-7 -14,0 q-8,-7 -14,0 q-8,-7 -13,0 q-6,-5 -2,-17 Z','#fff',6)},()=>{tear(-96,-22,1.1);tear(98,-34,1.1);tear(108,14,.8)}],
 proud:[()=>{SW('M-33,-8 Q-20,4 -8,-8 M10,-8 Q23,4 35,-8',8);SW('M-36,-28 Q-22,-36 -10,-28 M12,-28 Q25,-36 38,-28',7);SW('M-16,20 Q3,40 22,20',8)},()=>{star(-112,-70,20);star(108,-96,26);star(122,-38,13)}],
 gross:[()=>{SW('M-34,-16 L-12,-6 L-34,3 M36,-16 L14,-6 L36,3',8);SW('M-22,24 Q2,14 26,24',9);SF('M-2,23 L18,23 C20,46 15,54 8,54 C0,54 -4,44 -2,23 Z','#ff8a94',7);SW('M8,28 V42',4)}],
 cool:[()=>{FL('M-46,-22 L48,-22 L46,-6 C42,14 12,14 6,-10 L-4,-10 C-10,14 -40,14 -44,-6 Z',K);SW('M-46,-20 H48',8);SW('M-34,-13 L-24,2 M14,-13 L24,2',5,'#fff');SW('M-10,28 Q12,34 28,20',8)}],
 star:[()=>{star(-23,-6,23);star(24,-6,23);FL('M-20,22 Q2,15 24,22 C22,50 -16,50 -20,22 Z',K);E(2,40,10,5,RED)},()=>{star(114,-90,18);star(-112,-58,15)}],
 shy:[()=>{E(-46,12,19,13,'#ff7f86');E(48,12,19,13,'#ff7f86');for(const x of[-52,-44,42,50])SW(`M${x+3},6 l-5,12`,3.5,RED);eyes(11,12,-9);c.fillStyle='#fff';c.fillRect(-32,-24,66,8);SW('M-10,27 q6,-7 12,0 q5,5 10,-3',7)},()=>tear(92,-26,1)],
 evil:[()=>{eyes(13,13,-3);SW('M-38,-24 L-6,-11 M39,-24 L8,-11',11);dot(-11,-2,3);dot(22,-2,3);SF('M-34,15 Q2,32 38,13 C34,48 -26,50 -34,15 Z','#fff',7);SW('M-16,24 L-14,42 M2,26 V45 M20,23 L17,42 M-28,31 Q2,42 32,30',4)}]};
const exPose=(k)=>({laugh:[[-118,150,-34,168,1],[118,150,38,178,1]],angry:[[-136,140,-104,218],[136,140,104,218]],cry:[[-112,168,-92,212],[112,168,92,212]],sleepy:[[-96,168,-78,214],[96,168,78,214]],sneaky:[[-112,164,-8,150,1],[112,164,16,146,1]],blown:[[-150,120,-118,16],[150,120,118,16]],love:[[-116,158,-14,142,1],[116,158,18,142,1]],confused:[[-112,160,-92,212],[150,150,104,52]],scared:[[-118,130,-40,96,1],[118,130,42,96,1]],proud:[[-138,140,-66,186],[138,140,66,186]],gross:[[-118,140,-150,74],[118,140,150,74]],cool:[[-138,140,-66,186],[132,150,150,80]],star:[[-132,130,-124,50],[132,130,124,50]],shy:[[-104,168,-20,176,1],[150,140,70,40]],evil:[[-116,156,-4,138,1],[116,156,12,138,1]]}[k]);
// person: origin = centre of head, outer radius 100
function guy(o={}){const {lk=[0,0],mo='flat',op=0,skin='#fff',shirt='#d9534a',hat,hatB,aL,aR,ht=0,bl=0,glint=1,legs=[0,0],det,halo=0,lid=0}=o;
 const body=()=>{for(const[i,x]of[[0,-31],[1,31]])SW(`M${x},185 L${x+legs[i]*.5},250 L${x+legs[i]},345`,28);c.fillStyle=K;c.beginPath();c.roundRect(-64,86,128,120,12);c.fill();const a=(q)=>SW(`M${q[0][0]},${q[0][1]} Q${q[1][0]},${q[1][1]} ${q[2][0]},${q[2][1]}`,28);if(aL&&!aL.front)a(aL.p);if(aR&&!aR.front)a(aR.p)};
 if(halo){c.save();c.shadowColor='#fff';c.shadowBlur=0;c.strokeStyle='#fff';const q=2.4;c.restore()}
 body();FL('M-42,104 L42,104 L42,186 L-42,186 Z',shirt);if(det)det();
 c.save();c.rotate(ht);if(hatB)hatB();E(0,0,100,100,K);E(0,0,80,80,skin);if(o.cheeks)for(const s of[-1,1])E(fx0(lk)+s*42,fy0(lk)+18,11,7,'#ffb3ad');
 const fx=lk[0]*36,fy=lk[1]*26-2;c.save();c.beginPath();c.arc(0,0,82,0,7);c.clip();
 if(o.ex)at(fx,fy,1,0,()=>EX[o.ex][0](skin));else{if(bl){SW(`M${fx-24},${fy-6} L${fx-8},${fy-6} M${fx+9},${fy-6} L${fx+25},${fy-6}`,7)}else{for(const s of[-16,17]){E(fx+s,fy-7,12.5,14.5,K);if(lid){c.fillStyle=skin;c.fillRect(fx+s-14,fy-23,28,12);SW(`M${fx+s-13},${fy-11} L${fx+s+13},${fy-11}`,6)}if(glint){c.fillStyle=skin;c.beginPath();c.ellipse(fx+s+lk[0]*2,fy+7,10,6.5,0,0,7);c.fill();SW(`M${fx+s-4},${fy+9} q4,-3 7,1`,3)}}}
 mth(fx+2,fy+32,mo,op);}c.restore();if(hat)hat();if(o.ex&&EX[o.ex][1])EX[o.ex][1]();c.restore();
 for(const A of[aL,aR])if(A&&A.front)SW(`M${A.p[0][0]},${A.p[0][1]} Q${A.p[1][0]},${A.p[1][1]} ${A.p[2][0]},${A.p[2][1]}`,28)}
const A=(x,y,ex,ey,hx,hy,front)=>({p:[[x,y],[ex,ey],[hx,hy]],front});
// hats / hair
const fx0=l=>l[0]*26,fy0=l=>l[1]*22;
const travHat=()=>{SF('M-128,-52 C-96,-74 -84,-130 -40,-146 C10,-162 78,-150 92,-112 C100,-92 110,-70 136,-62 C146,-44 120,-34 88,-40 C20,-54 -40,-50 -100,-34 C-128,-30 -142,-42 -128,-52 Z','#7a4a68',19);SW('M-78,-74 C-20,-94 40,-94 92,-82',11);SF('M64,-112 C86,-176 130,-196 152,-190 C156,-160 126,-116 82,-92 Z','#e9dfc4',13);SW('M84,-108 L134,-172',6)};
const hoodB=()=>{};const hood=()=>{SF('M-97,24 C-116,-40 -90,-116 -20,-124 C20,-130 66,-118 92,-70 C104,-44 104,0 94,30 C84,-20 64,-62 22,-66 C-30,-72 -74,-40 -74,26 C-78,46 -92,44 -97,24 Z','#8b7a4c',17);SW('M-58,-82 C-30,-98 0,-100 26,-94',6)};
const coif=()=>{SF('M-98,6 C-112,-70 -66,-124 4,-122 C70,-120 112,-70 98,4 C86,-34 60,-58 6,-58 C-48,-58 -84,-34 -98,6 Z','#f3ead6',16)};
const beanie=()=>{SF('M-92,-36 C-94,-100 -46,-128 0,-128 C50,-128 94,-98 92,-36 C40,-56 -40,-56 -92,-36 Z','#2fb5a4',16);SF('M-98,-30 C-40,-58 40,-58 98,-30 L94,-54 C40,-80 -40,-80 -94,-54 Z','#f4f4ef',13);SF('M-22,-132 C-28,-162 24,-164 22,-132 C24,-112 -24,-112 -22,-132 Z','#f4f4ef',13)};
const jerkin=()=>{SW('M0,104 L0,186',6);SW('M-42,158 L42,158',12,'#3a2616');SF('M-26,104 L0,128 L26,104 Z','#f3ead6',6)};
// lamb on a stalk. hd = head offset (x,y,rot)
function wool(x,y,a,b,n,seed,f='#fff',w=17){let d='';const p=[];for(let i=0;i<n;i++){const g=i/n*2*PI+seed;p.push([x+a*cos(g),y+b*sin(g)])}p.forEach((q,i)=>{const r=p[(i+1)%n],mx=(q[0]+r[0])/2-x,my=(q[1]+r[1])/2-y,k=1.34;if(!i)d=`M${q[0]},${q[1]} `;d+=`Q${x+mx*k},${y+my*k} ${r[0]},${r[1]} `});SF(d+'Z',f,w)}
function lamb(o={}){const {hx=-130,hy=-60,hr=0,chew=0,lk=[-.4,0],mo='chew',legs=1,bl=0}=o;if(legs)for(const[x,s]of[[-62,0],[-22,1],[44,2],[82,3]])SW(`M${x},50 Q${x+4*sin(t*4+s)},90 ${x+6*sin(t*4+s)},122`,24);
 wool(0,0,118,74,10,.2);SW('M-30,-6 q16,14 32,0 M30,22 q14,12 28,-2 M34,-34 q12,10 24,0',7,'#c9c9d2');wool(128,-22,24,22,6,.4,'#fff',13);
 at(hx,hy,1,hr,()=>{SF('M34,-30 C66,-50 86,-26 76,-8 C64,4 44,0 34,-10 Z','#f0b9a6',13);SF('M-30,-34 C-60,-58 -86,-36 -78,-16 C-68,-2 -46,-2 -34,-12 Z','#f0b9a6',13);SF('M-46,-36 C-46,-66 46,-66 46,-36 C50,10 34,54 0,56 C-34,54 -50,10 -46,-36 Z','#f6d9c4',16);wool(0,-46,42,20,7,.1,'#fff',13);
  const x=lk[0]*14,y=lk[1]*8;if(bl)SW(`M${x-24},-6 h14 M${x+10},-6 h14`,6);else for(const s of[-17,17]){E(x+s,-6+y,10,12,K);E(x+s+3,-10+y,3,3,'#fff')}
  if(mo=='baa')E(x,32,13,14+chew*6,K);else{SW(`M${x-12+chew*5},${30} q12,${10} 24,${-1-chew*3}`,6.5);SW(`M${x+chew*5+8},34 l22,-5 M${x+chew*5+6},37 l20,12`,5,'#3f8f3a')}})}
const leaf=(x,y,r,s,f='#63b145')=>at(x,y,s,r,()=>{SF('M0,0 C26,-50 88,-54 126,-20 C92,14 34,26 0,0 Z',f,13);SW('M14,-4 C48,-16 74,-20 102,-18',6)});
function stalk(x,y,h,sw){const tx=x+sw,ty=y-h;const d=`M${x},${y} C${x-14},${y-h*.4} ${tx+18},${y-h*.6} ${tx},${ty}`;SW(d,50);SW(d,24,'#5aa53e');leaf(x+4,y-h*.3,-.35+sin(t*2)*.04,1);c.save();c.translate(x-4,y-h*.42);c.scale(-1,1);leaf(0,0,-.3+sin(t*2+1)*.04,.9);c.restore();return[tx,ty]}
function pod(x,y,s,wob){at(x,y,s,wob,()=>{SF('M0,40 C-70,36 -84,-40 -40,-86 C-24,-102 -8,-108 0,-122 C8,-108 24,-102 40,-86 C84,-40 70,36 0,40 Z','#86c95a',17);SW('M0,34 C-26,0 -26,-50 0,-108 M0,34 C26,0 26,-50 0,-108',8,'#4b8a33')})}
// ---- soft sets
function meadow(t0,dx=0){const g=c.createLinearGradient(0,0,0,760);g.addColorStop(0,'#5f9df0');g.addColorStop(1,'#b6e2fb');c.fillStyle=g;c.fillRect(-100,-100,W+200,H+200);
 blurred(7,()=>{for(const[x,y,s]of[[260,190,1],[1120,120,.8],[1700,260,1.15]]){const X=x+t0*9;E(X,y,150*s,34*s,'rgba(255,255,255,.75)');E(X-40*s,y-28*s,70*s,42*s,'rgba(255,255,255,.75)');E(X+40*s,y-20*s,64*s,34*s,'rgba(255,255,255,.75)')}});
 // distant castle and hills, no black lines
 c.save();c.translate(dx*.4,0);SF('M1380,620 L1380,430 L1410,430 L1410,452 L1438,452 L1438,430 L1468,430 L1468,500 L1560,500 L1560,380 L1584,340 L1644,300 L1704,340 L1728,380 L1728,620 Z','#98a9c9',9,'#7d8fb5');FL('M1470,620 L1470,570 C1470,530 1540,530 1540,570 L1540,620 Z','#7d8fb5');SF('M1625,450 L1625,420 C1625,400 1665,400 1665,420 L1665,450 Z','#7d8fb5',2,'#7d8fb5');SF('M1644,300 L1644,236 L1712,258 L1644,280','#d9534a',8,'#7d8fb5');
 SF('M-100,640 C200,520 480,560 760,620 C1060,540 1500,530 2100,640 L2100,1200 L-100,1200 Z','#7cc067',11,'#62a452');c.restore();
 blurred(3,()=>{for(const[x,y,s]of[[140,600,1],[300,572,.8],[1210,596,.9],[1820,612,1.1]]){FL(`M${x-10},${y} h20 v70 h-20 Z`,'#7c5a3a');E(x,y-40*s,62*s,70*s,'#4f9a4c');E(x-18*s,y-56*s,34*s,34*s,'#62ad57')}});
 const q=c.createLinearGradient(0,690,0,H);q.addColorStop(0,'#98d468');q.addColorStop(1,'#6fb44e');FL('M-100,720 C400,670 1300,680 2100,730 L2100,1300 L-100,1300 Z',q);SW('M-100,720 C400,670 1300,680 2100,730',11,'#5fa146');
 for(let i=0;i<34;i++){const x=h1(i)*2000-30,y=760+h1(i+50)*300;SW(`M${x},${y} q-3,-16 -9,-24 M${x+8},${y} q2,-18 8,-28`,6,'#5fa146')}for(let i=0;i<13;i++){const x=h1(i+90)*1950,y=770+h1(i+70)*270;for(let k=0;k<5;k++)E(x+10*cos(k*1.257),y+10*sin(k*1.257),6,6,i%2?'#fff':'#ffd9ec');E(x,y,5,5,'#ffcf3a')}
 // fence
 c.save();c.translate(dx*.7,0);for(let i=0;i<5;i++){const x=-20+i*130;SF(`M${x},700 l34,-4 l2,150 l-36,2 Z`,'#a9794a',9,'#7c5430')}SF('M-60,724 L560,712 L560,742 L-60,756 Z','#b98854',9,'#7c5430');SF('M-60,782 L560,770 L560,800 L-60,814 Z','#b98854',9,'#7c5430');c.restore()}
function burst(t0,z=1){const g=c.createRadialGradient(960,520,60,960,540,1150);g.addColorStop(0,'#a9dbe4');g.addColorStop(.45,'#5fb0d2');g.addColorStop(1,'#1459a6');c.fillStyle=g;c.fillRect(0,0,W,H);
 blurred(20,()=>{for(let i=0;i<30;i++){const a=i/30*2*PI+t0*.1+h1(i)*.15,w=.03+h1(i+3)*.075,l=i%2;c.fillStyle=l?`rgba(214,244,248,${.2+.3*h1(i+8)})`:`rgba(8,62,140,${.14+.26*h1(i+8)})`;const r0=90+h1(i+20)*260;c.beginPath();c.moveTo(960+r0*cos(a),540+r0*sin(a));c.lineTo(960+1500*cos(a-w),540+1500*sin(a-w));c.lineTo(960+1500*cos(a+w),540+1500*sin(a+w));c.fill()}})}
function vig(a=.4,cx=W/2){const g=c.createRadialGradient(cx,H*.46,H*.5,W/2,H/2,W*.66);g.addColorStop(0,'rgba(0,0,20,0)');g.addColorStop(1,`rgba(0,0,30,${a})`);c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=g;c.fillRect(0,0,W,H);c.restore()}
function shade(x,y,a,b=18){blurred(9,()=>E(x,y,a,b,'rgba(20,60,10,.34)'))}
function lab(s,x,y,z,al='left',n=99){c.font=`400 ${z}px Rmo`;c.textAlign=al;c.textBaseline='middle';c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=10;c.fillStyle=RED;c.fillText(s.slice(0,n),x,y);c.restore()}
// sticker outline for the presenter and props on burst
const off=document.createElement('canvas');off.width=W;off.height=H;
function sticker(fn,w=5){const m=c,o=off.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,W,H);o.setTransform(m.getTransform());c=o;fn();c=m;c.save();c.setTransform(1,0,0,1,0,0);c.filter=`drop-shadow(0 0 1px #fff) drop-shadow(0 0 ${w/3}px #fff)`;c.drawImage(off,0,0);c.restore()}
// BO: round face, pink cheeks, teal bobble hat, yellow shirt with one pocket
const pocket=()=>{SF('M6,120 h24 v20 q-12,12 -24,0 Z','#ffe07a',6);SW('M-42,104 h84',8)};
const beanieB=()=>{SF('M-92,-44 C-94,-108 -48,-132 0,-132 C52,-132 94,-106 92,-44 C40,-58 -40,-58 -98,-44 Z','#2fb5a4',16);SW('M-44,-112 L-50,-66 M0,-122 L0,-70 M44,-112 L50,-66',6,'#1d8577');SF('M-100,-32 C-40,-58 40,-58 100,-32 L96,-62 C40,-86 -40,-86 -96,-62 Z','#f4f4ef',14);wool(0+4*sin(t*5),-150,30,28,7,.2,'#ff7a45',13)};
const host=(o)=>{const q=o.ex&&exPose(o.ex);return guy({hat:beanieB,shirt:'#ffc62e',cheeks:1,det:pocket,...(q&&{aL:A(-62,106,...q[0]),aR:A(62,106,...q[1])}),...o})};
const cam=(x,y,z,r,fn)=>{c.save();c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-x,-y);fn();c.restore()};
function boll(s,x,y){at(x,y,s,0,()=>{SF('M0,40 C-50,90 -116,50 -120,2 C-84,14 -40,8 0,40 Z','#a9793f',15);SF('M0,40 C50,90 116,50 120,2 C84,14 40,8 0,40 Z','#a9793f',15);wool(-44,-18,44,42,7,.2,'#fff',15);wool(44,-18,44,42,7,.5,'#fff',15);wool(0,-56,48,44,7,.1,'#fff',15);E(0,-14,46,36,'#fff');E(0,20,16,20,'#fff');SW('M-14,-34 q12,10 26,0 M-46,-8 q10,8 20,0 M30,-10 q10,8 20,0',6,'#c9c9d2');SF('M0,70 C-22,60 -30,40 -22,28 C-8,40 8,40 22,28 C30,40 22,60 0,70 Z','#8a5f2c',13)})}
// hat for the mind-blown face: host({ex:'blown',hat:boom})
const boom=()=>{c.save();c.translate(0,-20);c.scale(.8,.72);SF('M-60,-62 C-130,-96 -96,-160 -52,-150 C-46,-206 46,-206 54,-152 C100,-160 128,-96 60,-62 C30,-74 -30,-74 -60,-62 Z','#ff9a3d',15);SF('M-28,-76 C-56,-104 -30,-134 -6,-122 C12,-146 48,-118 30,-76 C10,-82 -10,-82 -28,-76 Z','#ffe07a',9);for(const[x,y,r]of[[-104,-150,.4],[104,-156,-.4],[0,-212,0]])SW(`M${x},${y} l${x*.18},${-26}`,9);c.restore();at(118,-112,.42,.7,beanieB)};
