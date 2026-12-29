from pathlib import Path
from collections import Counter
from itertools import product
from functools import lru_cache
import numpy as np,json
T=json.loads(Path('inputs/names.json').read_text())
W=np.array([2 if len(t)==7 else 1 for t in T],np.int64)
P=np.array([[int(t[j]) for j in range(3)] for t in T],np.uint8)
D='0123456789'; index={t:i for i,t in enumerate(T)}
masks=np.array([[sum(1<<j for j,c in enumerate(t) if c==d) for t in T] for d in D],np.int32)
@lru_cache(None)
def sub(q):return np.array([q in t for t in T],np.uint8)
def observations(w):
 out=[]
 for digits in product(range(10),repeat=w):
  q=''.join(map(str,digits))
  hits=P[:,:w]==digits
  for cut in (range(1,w) if w>1 else [0]):
   out.append(('G'+str(cut),q,10*hits[:,:cut].sum(axis=1)+hits[:,cut:].sum(axis=1)))
  out.append(('Y',q,(masks[list(digits)]!=0).sum(axis=0)))
  S=np.zeros(len(T),np.int32)
  for d in digits:
   x=S|masks[d];S=x&~(x-((S<<1)|1))
  out.append(('L',q,np.array([int(s).bit_count() for s in S])))
  rr=np.zeros(len(T),np.int64)
  for k in range(2,w+1):
   rr+=10**(k-2)*sum(sub(q[j:j+k]) for j in range(w-k+1))
  out.append(('R',q,rr))
 return out
B={w:observations(w) for w in (1,2,3)}
def risk(o,lab,I=None):
 if I is None:I=slice(None)
 p=np.bincount(o[I],weights=(W*lab)[I]); n=np.bincount(o[I],weights=W[I])
 p=np.pad(p,(0,len(n)-len(p)))
 return np.minimum(p,n-p).astype(int),n.astype(int)
lab=P[:,1]==8
assert min(risk(o,lab)[0].sum() for _,_,o in B[2])==0
after=never=99999;front={}
for m,q,o in B[3]:
 e,n=risk(o,lab);s=risk(o,lab,W==1)[0].sum();d=risk(o,lab,W==2)[0].sum()
 if (m,q)==('G1','889'):
  assert e.sum()==18; print('one-shot-best perfection mass',n[e>0].sum());assert n[e>0].sum()==746
 after=min(after,s+d);never=min(never,e.sum())
 ids=np.flatnonzero(e)
 for z in range(1<<len(ids)):
  I=[x for j,x in enumerate(ids) if (z>>j)&1]
  a=int(n[I].sum());b=int(e.sum()-e[I].sum());front[a]=min(front.get(a,99999),b)
v=99999;pareto=[]
for a,b in sorted(front.items()):
 if b<v:pareto.append((a,b));v=b
assert after==never==18 and pareto==[(0,18),(276,12),(630,2),(642,0)],(after,never,pareto)
assert min(risk(o,lab,W==1)[0].sum() for _,_,o in B[3])==0
assert min(risk(o,lab,W==2)[0].sum() for _,_,o in B[3])==0
lookup={(m,q):o for m,q,o in B[3]}
for a,b,_,(head,receipts,seconds) in json.loads(Path('cert/pareto.json').read_text()):
 o=lookup[tuple(head)];e,n=risk(o,lab)
 assert int(n[receipts].sum())==a and int(e.sum()-e[receipts].sum())==b
 for y,(second,pos) in zip(receipts,seconds):
  I=o==y; g=lookup[tuple(second)]
  assert np.all(np.isin(g[I],pos)==lab[I])
# Check every specified group element and its author-designated obstruction independently.
sym=json.loads(Path('cert/symmetry.json').read_text());good=0
for g,t,f,pos,dm,desc in sym['group']:
 mapped=[]
 for s in T:
  v=['']*len(s)
  for i,c in enumerate(s):v[pos[i]]=dm[int(c)]
  mapped.append(index[''.join(v)])
 assert len(set(mapped))==len(T) and np.array_equal(W[mapped],W)
 mode,q,w,answer=desc
 if mode=='pure-digit':
  assert pos==list(range(9));good+=1;continue
 inv=np.argsort(mapped)
 lab0=(P[:,0]==int(q)) if mode=='G0' else (P[:,1]==int(q)) if mode=='second-bit' else sub(q).astype(bool)
 lab0=lab0[inv]
 best=min(risk(o,lab0)[0].sum() for _,_,o in B[w])
 assert best==answer[0] and best>0,(desc,best)
assert good==2
print('independent timing and Pareto',after,never,pareto,'verified all actual witnesses, physical symmetries',good)
