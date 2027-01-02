// shared helpers
const W=1920,H=1080,cv=document.getElementById('c');cv.width=W;cv.height=H;let c=cv.getContext('2d');
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),lp=(a,b,t)=>a+(b-a)*t,sm=x=>(x=cl(x),x*x*(3-2*x)),P=(t,a,b)=>cl((t-a)/(b-a));
const back=x=>{x=cl(x);const k=1.9;return 1+(k+1)*(x-1)**3+k*(x-1)**2};
const h1=n=>{const s=sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const ns=(x,s=0)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lp(h1(i+s*57.3),h1(i+1+s*57.3),u)*2-1};
const at=(x,y,s,r,fn,sx=1)=>{c.save();c.translate(x,y);c.rotate(r||0);c.scale(s*sx,s);fn();c.restore()};
const _sv=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.appendChild(_sv);_sv.style.cssText='position:absolute;width:0;height:0';const _pc={};
function pt(d,st=7){if(typeof d!=='string')return d;if(_pc[d])return _pc[d];const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);_sv.appendChild(e);const L=e.getTotalLength(),n=max(6,Math.ceil(L/st)),r=[];for(let i=0;i<n;i++){const p=e.getPointAtLength(L*i/n);r.push([p.x,p.y])}if(!/z\s*$/i.test(d)){const p=e.getPointAtLength(L);r.push([p.x,p.y])}e.remove();return _pc[d]=r}
const ell=(x,y,a,b,n=40)=>{const r=[];for(let i=0;i<n;i++)r.push([x+a*cos(i/n*2*PI),y+b*sin(i/n*2*PI)]);return r};
const box=(x,y,w,h)=>`M${x},${y} L${x+w},${y} L${x+w},${y+h} L${x},${y+h} Z`;
function tr(p,close=1){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(close)c.closePath()}
