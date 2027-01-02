import numpy as np,soundfile as sf,json
from kokoro_onnx import Kokoro
M='/tmp/claude-0/s/646357385590/scratchpad/models/'
k=Kokoro(M+'kokoro-v1.0.onnx',M+'voices-v1.0.bin')
L={'a':['You wake up on a Viking ship.','The captain says: you are the navigator now.','You have no map, no signal...','and one very confused raven.'],
'b':['In the Middle Ages, people told stories of a plant that grew sheep.','They called it, the Vegetable Lamb.','The boring answer? It was probably just cotton.']}
V={'a':('am_michael',1.0),'b':('am_puck',1.02)}
for c,ls in L.items():
    t=.15;out=[np.zeros(int(.15*24000))];T=[]
    for s in ls:
        x,_=k.create(s,voice=V[c][0],speed=V[c][1],lang='en-us');q=np.where(abs(x)>.01)[0];x=x[max(0,q[0]-300):q[-1]+1200]
        T.append([round(t,2),round(t+len(x)/24000,2),s]);out+=[x,np.zeros(int(.16*24000))];t+=len(x)/24000+.16
    sf.write(f'vo_{c}.wav',np.concatenate(out),24000);print(c,T)
