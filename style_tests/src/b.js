// STYLE 2: fat black marker, tiny faces, tube limbs, soft line-free sets
const K='#000';let t=0;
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
// person: origin = centre of head, outer radius 100
function guy(o={}){const {lk=[0,0],mo='flat',op=0,skin='#fff',shirt='#d9534a',hat,hatB,aL,aR,ht=0,bl=0,glint=1,legs=[0,0],det,halo=0,lid=0}=o;
 const body=()=>{for(const[i,x]of[[0,-31],[1,31]])SW(`M${x},185 L${x+legs[i]*.5},250 L${x+legs[i]},345`,28);c.fillStyle=K;c.beginPath();c.roundRect(-64,86,128,120,12);c.fill();const a=(q)=>SW(`M${q[0][0]},${q[0][1]} Q${q[1][0]},${q[1][1]} ${q[2][0]},${q[2][1]}`,28);if(aL&&!aL.front)a(aL.p);if(aR&&!aR.front)a(aR.p)};
 if(halo){c.save();c.shadowColor='#fff';c.shadowBlur=0;c.strokeStyle='#fff';const q=2.4;c.restore()}
 body();FL('M-42,104 L42,104 L42,186 L-42,186 Z',shirt);if(det)det();
 c.save();c.rotate(ht);if(hatB)hatB();E(0,0,100,100,K);E(0,0,80,80,skin);
 const fx=lk[0]*36,fy=lk[1]*26-2;c.save();c.beginPath();c.arc(0,0,82,0,7);c.clip();
 if(bl){SW(`M${fx-24},${fy-6} L${fx-8},${fy-6} M${fx+9},${fy-6} L${fx+25},${fy-6}`,7)}else{for(const s of[-16,17]){E(fx+s,fy-7,12.5,14.5,K);if(lid){c.fillStyle=skin;c.fillRect(fx+s-14,fy-23,28,12);SW(`M${fx+s-13},${fy-11} L${fx+s+13},${fy-11}`,6)}if(glint){c.fillStyle=skin;c.beginPath();c.ellipse(fx+s+lk[0]*2,fy+7,10,6.5,0,0,7);c.fill();SW(`M${fx+s-4},${fy+9} q4,-3 7,1`,3)}}}
 mth(fx+2,fy+32,mo,op);c.restore();if(hat)hat();c.restore();
 for(const A of[aL,aR])if(A&&A.front)SW(`M${A.p[0][0]},${A.p[0][1]} Q${A.p[1][0]},${A.p[1][1]} ${A.p[2][0]},${A.p[2][1]}`,28)}
const A=(x,y,ex,ey,hx,hy,front)=>({p:[[x,y],[ex,ey],[hx,hy]],front});
// hats / hair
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
const RED='#f24a55';
function lab(s,x,y,z,al='left',n=99){c.font=`400 ${z}px Rmo`;c.textAlign=al;c.textBaseline='middle';c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=10;c.fillStyle=RED;c.fillText(s.slice(0,n),x,y);c.restore()}
// sticker outline for the presenter and props on burst
const off=document.createElement('canvas');off.width=W;off.height=H;
function sticker(fn,w=5){const m=c,o=off.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,W,H);o.setTransform(m.getTransform());c=o;fn();c=m;c.save();c.setTransform(1,0,0,1,0,0);c.filter=`drop-shadow(0 0 1px #fff) drop-shadow(0 0 ${w/3}px #fff)`;c.drawImage(off,0,0);c.restore()}
const host=(o)=>guy({hat:beanie,shirt:'#ffc62e',...o});
const cam=(x,y,z,r,fn)=>{c.save();c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-x,-y);fn();c.restore()};
function boll(s,x,y){at(x,y,s,0,()=>{SF('M0,40 C-50,90 -116,50 -120,2 C-84,14 -40,8 0,40 Z','#a9793f',15);SF('M0,40 C50,90 116,50 120,2 C84,14 40,8 0,40 Z','#a9793f',15);wool(-44,-18,44,42,7,.2,'#fff',15);wool(44,-18,44,42,7,.5,'#fff',15);wool(0,-56,48,44,7,.1,'#fff',15);E(0,-14,46,36,'#fff');E(0,20,16,20,'#fff');SW('M-14,-34 q12,10 26,0 M-46,-8 q10,8 20,0 M30,-10 q10,8 20,0',6,'#c9c9d2');SF('M0,70 C-22,60 -30,40 -22,28 C-8,40 8,40 22,28 C30,40 22,60 0,70 Z','#8a5f2c',13)})}
const CUT=[0,3.68,5.38,8.0,10];
function frame(f){const t0=f/30;t=t0;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';const tk=abs(sin(t*12))*abs(cos(t*3.1));
 if(t<CUT[1]){const pop=2.55,u=t-pop,z=1+t*.02+(u>0?.06*sm(u/.15):0);cam(960,560,z,u>0&&u<.3?sin(u*60)*.006*(1-u/.3):0,()=>{meadow(t);
   const j=u>0?-70*sin(PI*P(u,0,.36)):0,sc=u>0;const walk=P(t,0,.7),wx=lp(-420,0,1-(1-walk)**2),wk=walk<1?sin(t*22)*34:0;
   shade(440+wx,1002,110);shade(1480,1002,110);shade(960,980,150,20);
   const sq=t<pop?.55+.5*sm(P(t,.5,2.3))+.05*sin(t*18)*P(t,1.6,2.5):0;const[sx,sy]=stalk(960,980,270,sin(t*3)*8);
   if(t<pop)pod(sx,sy+6,sq*1.35,sin(t*26)*.07*P(t,1.5,2.5));
   else{const k=back(P(u,0,.28));at(sx,sy-30,.98*k,sin(t*3)*.04,()=>{lamb({hx:-118,hy:-62,lk:[0,0],mo:u<.75?'baa':'chew',chew:u<.75?abs(sin(u*16)):sin(t*14),hr:.06*sin(t*7)})});for(let i=0;i<9;i++){const a=i/9*2*PI,r=90+330*cl(u/.5);c.globalAlpha=1-cl(u/.55);at(sx+r*1.15*cos(a),sy-40+r*sin(a)+160*u*u,.45,a+u*5,()=>SF('M0,40 C-40,10 -30,-50 0,-70 C30,-50 40,10 0,40 Z','#86c95a',20));c.globalAlpha=1}}
   at(440+wx,655+j+(walk<1?-abs(sin(t*22))*12:0),1.0,0,()=>guy({hat:travHat,shirt:'#4a7fc4',lk:[sc?.9:.85,sc?-.15:.05],mo:sc?'O':'talk',op:sc?.9:tk,ht:sc?-.1:sin(t*5)*.03,legs:[wk,-wk],det:jerkin,aL:A(-62,106,-112,160,sc?-128:-92,sc?54:212),aR:sc?A(62,106,120,140,138,40):A(62,106,110,150,lp(140,172,sm(P(t,.8,1.1))),lp(170,110,sm(P(t,.8,1.1))))}));
   at(1480,655+j*.8,1.0,0,()=>guy({hat:hood,shirt:'#b5603a',skin:'#c98d63',lk:[-.85,sc?-.15:.1],mo:sc?'O':(t>1.1&&t<1.8?'flat':'flat'),op:1,bl:t>1.3&&t<1.42,ht:sc?.1:.05*sin(t*2.5),det:jerkin,aL:sc?A(-62,106,-120,140,-138,36):A(-62,106,-104,160,-78,206),aR:sc?A(62,106,120,140,132,40):A(62,106,132,140,66,184,0)}));
  });vig(.18)}
 else if(t<CUT[2]){const u=t-CUT[1];cam(960,540,1+u*.03,0,()=>{cam(960,420,1.75,0,()=>blurred(5,()=>meadow(t,-120)));
   const dip=sm(P(u,.75,1.0))-sm(P(u,1.35,1.55));const[sx,sy]=stalk(1180,1180,390,sin(t*3)*12);
   at(sx,sy-120,2.1,sin(t*3)*.03-dip*.05,()=>{c.save();lamb({hx:-122-dip*14,hy:-58+dip*44,hr:-dip*.35+.05*sin(t*6),lk:[-.1,dip>.5?.6:-.1],chew:sin(t*17),bl:u>.5&&u<.6});c.restore()});
   const n=Math.floor(P(u,.22,.95)*14);lab('VEGETABLE',130,230,80,'left',n);lab('LAMB',130,330,80,'left',max(0,n-9));
   const a=P(u,.75,1);if(a>0){SW(`M500,338 L${500+210*a},${338+80*a}`,15,RED);if(a>.95)SW('M682,366 L710,418 L650,434',15,RED)}
   sticker(()=>at(230,800+lp(420,0,back(P(u,.1,.4))),.98,0,()=>host({lk:[.85,-.3],mo:'talk',op:tk,ht:-.05+sin(t*5)*.03,aL:A(-62,106,-132,130,-70,186),aR:A(62,106,130,120,176,40+sin(t*8)*6)})))});vig(.16)}
 else if(t<CUT[3]){const u=t-CUT[2];burst(t);cam(960,540,1+u*.014,0,()=>{const pop=(a,x,y,s,r,fn)=>{const k=P(u,a,a+.26);if(k>0)sticker(()=>at(x,y+sin(t*3+x)*7,s*back(k),r+sin(t*2.4+x)*.02,fn),3)};
   pop(.05,370,310,1.2,0,()=>lamb({lk:[0,0],chew:sin(t*14)}));pop(.3,830,300,1.2,0,()=>{SW('M0,150 C-10,80 10,40 0,-20',46);SW('M0,150 C-10,80 10,40 0,-20',22,'#5aa53e');leaf(0,90,-.3,.9);at(0,70,1,0,()=>{c.scale(-1,1);leaf(0,0,-.35,.9)});leaf(0,10,-1.1,.9)});
   const pl=P(u,.22,.4);if(pl>0)at(645,310,back(pl),0,()=>SW('M-38,0 H38 M0,-38 V38',24,RED));
   const eq=P(u,1.25,1.42);if(eq>0)at(1085,310,back(eq),0,()=>SW('M-36,-18 H36 M-36,20 H36',24,RED));
   // tease: "the boring answer?"
   if(u<1.55){const k=back(P(u,.55,.8))*(1-P(u,1.42,1.55));if(k>0)at(1440,310,k,sin(t*5)*.06,()=>lab('?',0,0,300,'center'))}
   pop(1.55,1440,330,1.7,0,()=>boll(1,0,0));const n=Math.floor(P(u,1.65,2.0)*6);lab('COTTON',1440,590,92,'center',n);
   sticker(()=>at(960,800+(u<.25?lp(420,0,back(u/.25)):0),1.05,0,()=>host({lk:u<1.5?[0,-.1]:[.8,-.5],lid:u>.6&&u<1.5?1:0,mo:u<2.3?'talk':'flat',op:tk,ht:u<1.5?.05*sin(t*5):.08,aL:u<1.5?A(-62,106,-150,150,lp(-96,-158,sm(P(u,.5,.7))),lp(200,70,sm(P(u,.5,.7)))):A(-62,106,-132,130,-70,186),aR:u<1.5?A(62,106,150,150,lp(96,158,sm(P(u,.5,.7))),lp(200,70,sm(P(u,.5,.7)))):A(62,106,140,110,172,10+sin(t*9)*6)})))});vig(.2)}
 else{const u=t-CUT[3];cam(960,540,1.0+u*.03,0,()=>{cam(960,500,1.3,0,()=>meadow(t,-60));
   // lamb slowly rises behind him
   const r=sm(P(u,.45,1.0)),b=u>1.15&&u<1.75;const[sx,sy]=stalk(1290,1300,lp(150,640,r),sin(t*3)*10);at(sx,sy-60,1.75,sin(t*3)*.03,()=>lamb({hx:-122,hy:-60-(b?10:0),hr:b?-.16:.03*sin(t*7),lk:[-.9,.1],mo:b?'baa':'chew',chew:b?abs(sin(u*22)):sin(t*15)}));
   const tn=sm(P(u,1.3,1.48));at(640,500+(u>1.3?-26*sin(PI*P(u,1.3,1.55)):0),2.25,0,()=>{guy({hat:travHat,shirt:'#4a7fc4',lk:[lp(lp(.1,-.05,sm(P(u,.3,.5))),.95,tn),lp(lp(.9,0,sm(P(u,.3,.5))),-.25,tn)],mo:tn>.5?'O':'flat',op:.5,bl:u>.75&&u<.86||u>1.02&&u<1.1,det:jerkin,ht:lp(0,-.05,tn),aL:A(-62,106,-128,170,-66,206),aR:0});
     boll(.52,4,188);SW('M-62,112 Q-116,200 -42,206',28);SW('M62,112 Q116,200 48,206',28)});
  });vig(.2)}
}
