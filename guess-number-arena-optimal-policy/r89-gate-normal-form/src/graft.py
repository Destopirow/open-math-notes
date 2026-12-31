"""Construct witnesses by allowed whole-branch substitutions; verify every literal reply."""
import sys,json,copy,hashlib,math
from pathlib import Path as P
from collections import defaultdict,Counter
sys.path.insert(0,'prior88/src')
from play import *
low=next(p['tree'] for p in json.loads(P('prior88/cert/tickets.json').read_text())if p['mode']=='lexC'and p['Hopen']=='04')
hn=next(v for r,v in low[1]if r==[0,1]);assert hn[0]=='G 04 1'
hs=z.split(hn[0],H);bySize={len(xs):(r,xs) for r,xs in hs.items()};assert sorted(bySize)==[18,27,39,45]
rows={};tickets=[]
for l in P('work/soft.jsonl').read_text().splitlines():
 k,q,j,n,W,sc,rec=l.split(' ',6)
 if q=='04':rows[int(n)]=(int(sc),json.loads(rec))
for size in [45,39,27]:
 r,xs=bySize[size];D,rec=rows[size];alt=decode(xs,rec);tree=copy.deepcopy(low);hNode=next(v for a,v in tree[1]if a==[0,1]);sub=next(v for a,v in hNode[1]if tuple(a)==r);sub[:]=alt
 by=walk(G,tree,6,{6,7,8,9});C,N,S=metrics(by);Hscore=sum(z.w(t)*by[t][1] for t in H);assert (C,N)==({45:796,39:799,27:803}[size],374)
 bad=[t for t,(c,v) in by.items()if v<=0];assert len(bad)==1 and by[bad[0]][1]==-1
 dig=hashlib.sha256(json.dumps(sorted((t,c,v)for t,(c,v)in by.items()),separators=(',',':')).encode()).hexdigest()
 p=dict(branch=size,price=C,positives=N,score=S,Hscore=Hscore,miss=bad[0],outcome_sha256=dig,tree=tree);tickets.append(p);print(size,D,C,N,S,Hscore,bad[0],dig)
P('generated').mkdir(exist_ok=True);P('generated/soft-tickets.json').write_text(json.dumps(tickets,separators=(',',':'))+'\n')
