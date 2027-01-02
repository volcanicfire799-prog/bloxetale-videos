"""Lays the voice lines on one timeline with room for timers and visual beats -> web/timeline.js + audio/voice.wav"""
import json,re,subprocess,numpy as np
from pathlib import Path
SR=44100
GAP={'1.1':.35,'1.2':.4,'1.3':.3,'1.4':.9,'1.5':1.3,'1.6':1.5,'2.3':.7,'2.4':.35,'2.5':.3,'2.6':.35,'2.7':.25,'2.8':1.3,'2.9':.6,'2.10':.5,'2.11':.9,'3.1':.15,'3.2':.45,'3.5':.9,'3.6':.5,'3.7':.7,'3.9':.5,'3.10':.9,'4.1':.3,'4.2':3.1,'4.3':.6,'4.4':.6,'4.5':.4,'4.6':.7,'4.7':.9,'4.8':.8,'4.9':1.1,'5.2':.5,'5.3':.6,'5.4':.9,'5.5':.9,'5.6':1.1,'5.7':.6,'5.8':.8,'5.9':.5,'5.10':1.7,'6.2':.7,'6.4':.5,'6.5':.9,'6.8':.5,'6.9':1.1,'6.10':.5,'6.11':.6,'6.12':1.3,'7.4':.6,'7.5':.5,'7.6':3,'7.7':.7,'7.8':.5,'7.10':.5,'7.11':1.2,'7.12':1.4,'8.4':.6,'8.5':.5,'8.7':.6,'8.8':1.1,'8.9':.6,'8.11':.7,'8.12':1.2,'9.1':.5,'9.4':.5,'9.6':.6,'9.8':.35,'9.9':.4,'9.10':.35,'9.11':.8,'9.13':.6,'9.14':1.1,'10.1':.7,'10.2':.8,'10.3':.9,'10.4':.5,'10.5':.6,'10.6':.5,'10.7':.7,'10.8':5,'10.9':.6,'10.10':.5,'10.11':.8,'10.12':.5,'10.13':2.4,'10.14':2.2,'11.1':.5,'11.2':.7,'11.3':1.6,'11.4':.5,'11.5':.5,'11.6':.4,'11.7':1.1,'11.8':.4,'11.9':.7,'11.10':.9,'11.11':1.6,'12.1':.4,'12.2':.6,'12.3':.9,'12.4':.7,'12.5':.8,'12.6':.9,'12.7':1.4,'12.8':.8,'12.9':.9,'12.10':3.6}
PRE={'1.1':1.2,'12.1':.4,'11.1':.0}                       # extra wait before a line
words=lambda i,x: json.loads(Path(f'audio/vo/{i}.json').read_text())['alignment']
L=json.loads(Path('lines.json').read_text()); t=0; out={}; clips=[]; prev=None
for i,v,x in L:
    c=i.split('.')[0]
    if prev and c!=prev: t+=.45
    prev=c; t+=PRE.get(i,0)
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'audio/vo/{i}.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
    e=np.convolve(np.abs(a),np.ones(441)/441,'same'); k=np.where(e>.006)[0]; s0=max(0,k[0]-900); s1=min(len(a),k[-1]+2600)
    w=[[z['text'],round(t+max(0,z['start']-s0/SR),3),round(t+z['end']-s0/SR,3)] for z in words(i,x)]
    a=a[s0:s1]; f=300; a[:f]*=np.linspace(0,1,f); a[-f:]*=np.linspace(1,0,f); a*=10**(-20/20)/np.sqrt((a[np.abs(a)>.02]**2).mean())
    d=len(a)/SR; clips.append((t,a,i)); out[i]=dict(s=round(t,3),e=round(t+d,3),v=v,w=w); t+=d+GAP.get(i,.36)
T=round(t+.3,2); mix=np.zeros(int(T*SR)+SR,np.float32)
for s,a,i in clips: n=int(s*SR); mix[n:n+len(a)]+=a
import soundfile as sf
sf.write('audio/voice.wav',np.clip(mix,-1,1),SR); Path('web/timeline.js').write_text('const TL = '+json.dumps(dict(total=T,lines=out))+';\n')
print('total',T,'s =',round(T/60,2),'min'); print({c:out[f'{c}.1']['s'] for c in range(1,13)})
