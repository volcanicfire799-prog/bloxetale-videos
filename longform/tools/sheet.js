// node sheet.js t0 t1 step out.jpg  OR  shots t0 t1 out
const {chromium}=require('playwright'),{execSync}=require('child_process'),fs=require('fs');
(async()=>{const [m,t0,t1,out]=process.argv.slice(2);const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1920,height:1080}});const err=new Set();p.on('pageerror',e=>err.add(e.message));
await p.goto('file://'+process.cwd()+'/web/film.html');await p.evaluate(()=>document.fonts.load('700 40px Poppins'));
const ts=await p.evaluate(([m,a,z])=>{SH.sort((x,y)=>x.at-y.at);let r=[];if(m==='shots')SH.forEach((s,i)=>{const e=i<SH.length-1?SH[i+1].at:TOTAL;if(s.at>=a&&s.at<z){const d=e-s.at;r.push(s.at+d*.3);if(d>2.2)r.push(s.at+d*.82)}});else for(let t=a;t<z;t+=+m)r.push(t);return r},[m,+t0,+t1]);
const dir=fs.mkdtempSync('/tmp/longform/sh');let i=0;const ms=[];
for(const t of ts){const r=await p.evaluate(t=>{const x=document.getElementById('c').getContext('2d'),t0=performance.now();let e='';x.save();try{renderAt(x,t)}catch(q){e=q.message+q.stack.split('\n')[1]}x.restore();const s=document.createElement('canvas');s.width=640;s.height=360;const k=s.getContext('2d');k.drawImage(document.getElementById('c'),0,0,640,360);k.fillStyle='#000';k.fillRect(0,0,92,24);k.fillStyle='#ff0';k.font='18px sans-serif';k.fillText(t.toFixed(1),6,18);return [e,s.toDataURL('image/jpeg',.85),performance.now()-t0]},t);if(r[0])console.log(t.toFixed(1),r[0]);ms.push(r[2]);fs.writeFileSync(`${dir}/${String(i++).padStart(3,'0')}.jpg`,Buffer.from(r[1].split(',')[1],'base64'))}
console.log(ts.length,'frames; avg ms',(ms.reduce((a,b)=>a+b,0)/ms.length).toFixed(0),[...err]);
execSync(`ffmpeg -v error -y -i ${dir}/%03d.jpg -vf tile=4x${Math.ceil(Math.min(ts.length,24)/4)} ${out}%d.jpg`);await b.close()})()
