import sys,json,re,difflib,soundfile as sf,sherpa_onnx
from pathlib import Path
from scipy.signal import resample_poly
w=int(sys.argv[1]); P=next(Path('/tmp/longform/models').glob('sherpa-onnx-nemo*'))
a=sherpa_onnx.OfflineRecognizer.from_transducer(str(P/'encoder.int8.onnx'),str(P/'decoder.int8.onnx'),str(P/'joiner.int8.onnx'),str(P/'tokens.txt'),num_threads=1,model_type='nemo_transducer')
L=json.loads(Path('web/timeline.js').read_text()[11:-2])['lines']; n=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' ')).split()
for k,(i,_,t) in enumerate(json.loads(Path('lines.json').read_text())):
    if k%3!=w: continue
    s=max(0,L[i]['s']-.25); y,r=sf.read('/tmp/longform/m.wav',start=int(s*16000),stop=int((L[i]['e']+.25)*16000)); st=a.create_stream(); st.accept_waveform(16000,y); a.decode_stream(st); h=st.result.text; q=difflib.SequenceMatcher(None,n(t),n(h)).ratio()
    if q<.85: print(i,round(q,2),'|',t[:110],'|',h[:110])
