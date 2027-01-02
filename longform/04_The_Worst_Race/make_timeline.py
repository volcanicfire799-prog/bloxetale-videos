"""Lays the voice lines on one timeline with room for timers and visual beats -> web/timeline.js + audio/voice.wav"""
import json,re,subprocess,numpy as np
from pathlib import Path
SR=44100
GAP={'1.1': 0.5, '1.2': 0.6, '1.3': 0.9, '1.4': 0.7, '1.5': 0.9, '1.6': 1.6, '2.2': 0.6, '2.4': 0.5, '2.5': 0.9, '2.7': 0.7, '2.8': 1.3, '3.1': 0.6, '3.6': 0.6, '3.7': 0.8, '3.8': 0.6, '3.9': 0.9, '3.10': 2.0, '4.1': 0.7, '4.3': 3.2, '4.5': 0.8, '4.6': 0.5, '4.7': 1.0, '5.3': 0.6, '5.4': 0.9, '5.6': 0.8, '5.7': 1.0, '6.1': 0.6, '6.2': 0.4, '6.3': 0.5, '6.4': 0.5, '6.5': 1.1, '6.8': 1.0, '6.10': 3.2, '6.12': 0.7, '6.13': 0.5, '6.14': 1.2, '7.3': 0.5, '7.4': 1.3, '7.5': 0.9, '7.7': 3.2, '7.8': 0.9, '7.9': 1.4, '7.10': 1.8, '7.11': 1.0, '8.1': 0.6, '8.2': 1.5, '8.3': 0.5, '8.4': 0.8, '8.5': 0.9, '8.6': 0.9, '8.7': 0.9, '8.8': 1.3, '9.1': 0.6, '9.2': 0.9, '9.3': 0.6, '9.5': 3.2, '9.6': 0.7, '9.7': 1.3, '9.9': 0.5, '9.10': 2.6, '9.11': 0.8, '9.12': 0.5, '9.13': 1.1, '10.2': 0.6, '10.4': 0.7, '10.5': 0.8, '10.6': 0.8, '10.7': 0.7, '10.8': 1.4, '11.1': 0.5, '11.2': 0.6, '11.3': 0.5, '11.4': 0.9, '11.5': 0.9, '11.6': 1.1, '11.7': 1.2, '11.8': 0.8, '11.9': 1.1, '12.1': 0.8, '12.2': 1.1, '12.3': 1.2, '12.4': 1.1, '12.5': 2.2, '12.6': 0.7, '12.7': 0.9, '12.8': 1.1, '12.9': 0.7, '12.10': 2.0, '12.11': 0.9, '12.13': 1.5, '12.14': 1.1, '12.15': 2.6}
PRE={'1.1':.9,'12.1':.4}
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
