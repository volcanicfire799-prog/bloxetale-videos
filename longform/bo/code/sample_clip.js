// the 10-second Vegetable Lamb sample: frame(n) draws frame n at 30 fps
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
   sticker(()=>at(960,800+(u<.25?lp(420,0,back(u/.25)):0),1.05,0,()=>host(u>.5&&u<1.5?{ex:'sleepy',lk:[0,0],ht:.1+.04*sin(t*4)}:u>2.02?{ex:'proud',lk:[0,0],ht:.05*sin(t*6)}:{lk:u<1.5?[0,-.1]:[.8,-.5],mo:u<2.3?'talk':'flat',op:tk,ht:u<1.5?.05*sin(t*5):.08,aL:u<1.5?A(-62,106,-150,150,lp(-96,-158,sm(P(u,.5,.7))),lp(200,70,sm(P(u,.5,.7)))):A(-62,106,-132,130,-70,186),aR:u<1.5?A(62,106,150,150,lp(96,158,sm(P(u,.5,.7))),lp(200,70,sm(P(u,.5,.7)))):A(62,106,140,110,172,10+sin(t*9)*6)})))});vig(.2)}
 else{const u=t-CUT[3];cam(960,540,1.0+u*.03,0,()=>{cam(960,500,1.3,0,()=>meadow(t,-60));
   // lamb slowly rises behind him
   const r=sm(P(u,.45,1.0)),b=u>1.15&&u<1.75;const[sx,sy]=stalk(1290,1300,lp(150,640,r),sin(t*3)*10);at(sx,sy-60,1.75,sin(t*3)*.03,()=>lamb({hx:-122,hy:-60-(b?10:0),hr:b?-.16:.03*sin(t*7),lk:[-.9,.1],mo:b?'baa':'chew',chew:b?abs(sin(u*22)):sin(t*15)}));
   const tn=sm(P(u,1.3,1.48));at(640,500+(u>1.3?-26*sin(PI*P(u,1.3,1.55)):0),2.25,0,()=>{guy({hat:travHat,shirt:'#4a7fc4',lk:[lp(lp(.1,-.05,sm(P(u,.3,.5))),.95,tn),lp(lp(.9,0,sm(P(u,.3,.5))),-.25,tn)],mo:tn>.5?'O':'flat',op:.5,bl:u>.75&&u<.86||u>1.02&&u<1.1,det:jerkin,ht:lp(0,-.05,tn),aL:A(-62,106,-128,170,-66,206),aR:0});
     boll(.52,4,188);SW('M-62,112 Q-116,200 -42,206',28);SW('M62,112 Q116,200 48,206',28)});
  });vig(.2)}
}
