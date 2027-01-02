"""Lays the voice lines on one timeline with room for timers and visual beats -> web/timeline.js + audio/voice.wav"""
import json,re,subprocess,numpy as np
from pathlib import Path
SR=44100
GAP={'1.1':0.4,'1.2':0.5,'1.3':0.45,'1.4':0.9,'1.5':1.6,'1.6':1.6,'2.1':0.5,'2.2':0.5,'2.3':2.5,'2.4':0.6,'2.5':0.9,'2.6':0.8,'2.7':0.7,'2.8':1.1,'3.1':0.4,'3.2':0.8,'3.3':0.5,'3.4':0.6,'3.5':0.5,'3.6':3.2,'3.7':0.6,'3.8':0.4,'3.9':0.7,'3.10':0.9,'4.1':0.5,'4.2':0.7,'4.3':1.1,'4.4':0.5,'4.5':0.5,'4.6':1.1,'4.7':0.7,'4.8':0.5,'4.9':0.7,'4.10':0.7,'4.11':1.5,'5.1':0.5,'5.2':0.9,'5.3':0.6,'5.4':0.7,'5.5':1.4,'5.6':0.8,'5.7':3.1,'5.8':0.5,'5.9':0.7,'5.10':0.6,'5.11':2.6,'5.12':1.0,'6.1':0.5,'6.2':0.7,'6.3':0.6,'6.4':0.4,'6.5':0.9,'6.6':0.6,'6.7':0.7,'6.8':0.7,'6.9':0.5,'6.10':0.5,'6.11':0.9,'6.12':1.1,'7.1':0.6,'7.2':0.5,'7.3':0.5,'7.4':0.6,'7.5':1.0,'7.6':0.9,'7.7':3.6,'7.8':0.5,'7.9':0.5,'7.10':0.9,'7.11':1.6,'8.1':0.5,'8.2':0.7,'8.3':0.6,'8.4':0.5,'8.5':0.5,'8.6':0.5,'8.7':0.8,'8.8':0.5,'8.9':0.6,'8.10':0.8,'8.11':0.7,'8.12':1.3,'8.13':0.8,'8.14':0.9,'8.15':1.5,'9.1':0.5,'9.2':0.6,'9.3':0.7,'9.4':1.4,'9.5':0.6,'9.6':0.6,'9.7':3.0,'9.8':0.7,'9.9':2.7,'9.10':1.1,'9.11':0.9,'9.12':2.2,'10.1':0.9,'10.2':0.5,'10.3':0.5,'10.4':0.7,'10.5':0.5,'10.6':0.5,'10.7':1.2,'11.1':0.6,'11.2':0.9,'11.3':1.3,'11.4':0.5,'11.5':2.7,'11.6':0.6,'11.7':1.5,'11.8':1.0,'11.9':1.1,'12.1':0.7,'12.2':2.2,'12.3':0.6,'12.4':0.8,'12.5':0.9,'12.6':1.5,'12.7':0.5,'12.8':0.7,'12.9':0.6,'12.10':0.7,'12.11':1.1,'12.12':1.5,'12.13':1.2,'12.14':4}
PRE={'1.1':1.2,'12.1':.4}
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
