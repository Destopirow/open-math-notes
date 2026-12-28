"""Independent membership, child price witness, signed vector and spelling census in the finite local star."""
from pathlib import Path
import json
from collections import Counter
from check import H,D,replay,groups,load
memo={};rr=load('records/star.json')
for l in (D/'records/star-cache.jsonl').read_text().splitlines():
 key,v,p=json.loads(l);ix=tuple(map(int,key.split('.')));S=[H[j] for j in ix];z=replay(S,3,976,p);assert z[0]==v and ix not in memo;memo[ix]=z
ids={t:i for i,t in enumerate(H)}
def sig(k,q):return tuple(sorted(tuple(ids[t] for t in a) for a in groups(H,k,q).values()))
classes={};scores={}
for k,q,init,*v in rr:
 fibre=sig(k,q);assert fibre not in classes;z=tuple(map(sum,zip(*(memo[g] for g in fibre))));assert list(z)==v and init<=v[0];classes[fibre]=v;scores[k,q]=v
assert len(memo)==1360 and len(classes)==244
q0='146850327';words={q0}|{q0[:i]+v+q0[i+1:] for i,c in enumerate(q0) for v in '0123456789' if v!=c};assert len(words)==82
lit=[(k,q,classes[sig(k,q)][0]) for k in range(129,137) for q in sorted(words)];assert len(lit)==656 and set(classes)=={sig(k,q) for k,q,v in lit}
mx=max(v for k,q,v in lit)
print(json.dumps({'physicalSpellings':656,'partitions':len(classes),'childPrices':len(memo),'classScoreRange':[min(r[3] for r in rr),mx],'classOver177':sum(r[3]>177 for r in rr),'classTies177':sum(r[3]==177 for r in rr),'literalOver177':sum(v>177 for k,q,v in lit),'allWinningWords':[(k,q) for k,q,v in lit if v==mx]},separators=(',',':')))
