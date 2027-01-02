"""lines.json -> audio/vo/<id>.wav + <id>.json (word timings), in Kokoro's free premade voices.
Usage: KOKORO_DIR=<folder with kokoro-v1.0.onnx, voices-v1.0.bin and the parakeet model> python3 make_voice.py [worker workers]"""
import json,os,re,sys,difflib,numpy as np,soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
import sherpa_onnx
D=Path(os.environ['KOKORO_DIR']); k=Kokoro(str(D/'kokoro-v1.0.onnx'),str(D/'voices-v1.0.bin'))
P=next(D.glob('sherpa-onnx-nemo-parakeet*'))
asr=sherpa_onnx.OfflineRecognizer.from_transducer(str(P/'encoder.int8.onnx'),str(P/'decoder.int8.onnx'),str(P/'joiner.int8.onnx'),str(P/'tokens.txt'),num_threads=1,model_type='nemo_transducer')
#      voice        speed  pitch   (narrator, Nan, Wren, Captain Bram, Grandad)
CAST=[('am_michael',1.02,1.0),('bf_emma',.9,.95),('af_heart',1.0,1.26),('bm_lewis',1.0,.95),('bm_george',.98,.95)]
SPEED={'1.4':.9,'1.5':.86,'2.5':.94,'2.8':.92,'4.10':.9,'4.11':.9,'5.5':.9,'5.11':.84,'6.5':.84,'7.5':.84,'7.6':.94,'8.12':.9,'8.15':.9,'9.4':.84,'9.11':.9,'9.12':.84,'10.1':.9,'11.3':.9,'11.6':.92,'11.7':.84,'11.8':.92,'12.2':.9,'12.5':.94,'12.6':.84,'12.11':.84,'12.13':.95,'12.14':.84}
GAP={'1.2':.3,'1.3':.34,'3.9':.34,'4.3':.5,'4.5':.5,'5.9':.4,'7.2':.34,'8.13':.55,'9.5':.5,'9.10':.3,'10.2':.34,'11.6':.5,'11.9':.4,'12.10':.45,'12.13':.45}      # air between sentences
SAY=[(r'^Fine for who\?$','Fine, for who?'),(r'\bWren\b','Ren'),(r'\bBram\b','Bram')]; SR=24000
NUM={'1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','11':'eleven','19':'nineteen','30':'thirty','40':'forty','60':'sixty','16':'sixty','20':'twenty','80':'eighty'}
toks=lambda s:re.findall(r"[A-Za-z0-9]+(?:['’][A-Za-z]+)?",s)
def words(x,sent):
    st=asr.create_stream(); st.accept_waveform(SR,x); asr.decode_stream(st); r=st.result; W=[]
    for t,s in zip(r.tokens,r.timestamps):
        if t[0] in ' ▁' or not W: W.append([t.strip(' ▁'),s])
        else: W[-1][0]+=t
    H=[(NUM.get(w,w),s) for a,s in W for w in toks(a)]; T=toks(sent); L=len(x)/SR
    sm=difflib.SequenceMatcher(None,[t.lower() for t in T],[h[0].lower() for h in H],autojunk=False); S=[None]*len(T)
    for a,b,n in sm.get_matching_blocks():
        for q in range(n): S[a+q]=max(0,H[b+q][1]-.04)
    hit=sum(s is not None for s in S); S[0]=0.; pos=np.cumsum([0]+[len(t)+1.5 for t in T]); kn=[i for i,s in enumerate(S) if s is not None]
    S=list(np.maximum.accumulate(np.interp(pos,[pos[i] for i in kn]+[pos[-1]],[S[i] for i in kn]+[L])))
    return [dict(text=t,start=round(S[i],3),end=round(S[i+1],3)) for i,t in enumerate(T)],hit,r.text
def go(i,v,text):
    voice,sp,pitch=CAST[v]; sp=SPEED.get(i,1)*sp; out=[];al=[];t=0;heard=[];hit=n=0
    sents=re.split(r'(?<=[.!?…])\s+(?=[A-Z])',re.sub(r'\bT\. rex','T_rex',text))
    for s in sents:
        s=s.replace('T_rex','T. rex'); say=s
        for a,b in SAY: say=re.sub(a,b,say)
        x,_=k.create(say,voice=voice,speed=sp/pitch,lang='en-gb' if voice[0]=='b' else 'en-us')
        if pitch!=1: x=resample_poly(x,100,round(pitch*100)).astype(np.float32)
        q=np.where(np.abs(x)>.01)[0]; x=x[max(0,q[0]-500):q[-1]+1500]
        w,h,r=words(x,s); heard.append(r); hit+=h; n+=len(w)
        al+=[dict(text=z['text'],start=round(z['start']+t,3),end=round(z['end']+t,3)) for z in w]
        g=GAP.get(i,.26); out+=[x,np.zeros(int(g*SR),np.float32)]; t+=len(x)/SR+int(g*SR)/SR
    sf.write(f'audio/vo/{i}.wav',np.concatenate(out[:-1]),SR); Path(f'audio/vo/{i}.json').write_text(json.dumps(dict(text=text,heard=' '.join(heard),hit=hit,n=n,alignment=al)))
if __name__=='__main__':
    a,b=map(int,sys.argv[1:3]) if len(sys.argv)>2 else (0,1); os.makedirs('audio/vo',exist_ok=True)
    for j,l in enumerate(json.loads(Path('lines.json').read_text())):
        if j%b==a and not Path(f'audio/vo/{l[0]}.json').exists(): go(*l)
