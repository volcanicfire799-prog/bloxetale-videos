"""Subtitles for YouTube, timed to the words -> subtitles.srt"""
import json,re
from pathlib import Path
L=json.loads(Path('web/timeline.js').read_text()[11:-2])['lines']; T=dict((i,t) for i,_,t in json.loads(Path('lines.json').read_text()))
f=lambda s:'%02d:%02d:%02d,%03d'%(s//3600,s//60%60,s%60,round(s%1*1000)%1000); out=[]
for i,l in sorted(L.items(),key=lambda x:x[1]['s']):
    parts=[]
    for w in T[i].split():
        if parts and len(parts[-1])+len(w)<64 and not (re.search(r'[.?!]$',parts[-1]) and len(parts[-1])>24): parts[-1]+=' '+w
        else: parts.append(w)
    n=sum(map(len,parts)); c=0; d=l['e']-l['s']
    for p in parts: a=l['s']+d*c/n; c+=len(p); out.append((a,l['s']+d*c/n+(.15 if p is parts[-1] else 0),p))
Path('subtitles.srt').write_text('\n'.join(f'{k}\n{f(a)} --> {f(b)}\n{p}\n' for k,(a,b,p) in enumerate(out,1)))
