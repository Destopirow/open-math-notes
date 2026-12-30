from pathlib import Path
from collections import defaultdict,Counter
import gzip
P=Path(".")
names=[l.split()[0] for l in Path('work/parent4').read_text().splitlines()[1:]]
assert len(names)==129
# Recompute selected literal response cells; no C++ reply labels or bank.
def g(q,t,cut):return (sum(a==b for a,b in zip(q[:cut],t[:cut])),sum(a==b for a,b in zip(q[cut:],t[cut:])))
def r(q,t):return tuple(sum(q[j:j+k] in t for j in range(len(q)-k+1)) for k in range(len(q),1,-1))
masks={};total=0;stored=0;surv=0;counts=Counter();survlist=[]
with gzip.open(P/'cert/root-screen-ledger.tsv.gz','rt') as f:
 next(f)
 for line in f:
  k,q,m,nmax,defect,*sels=line.split();k,m,nmax,defect=int(k),int(m),int(nmax),int(defect)
  groups=defaultdict(int)
  for i,t in enumerate(names):groups[r(q,t) if k==139 else g(q,t,k-128)]|=1<<i
  assert max(x.bit_count() for x in groups.values())==nmax
  avail=set(groups.values());d=0;seen=set()
  for s in sels:
   n,v,b=s.split(':');n,v=int(n),int(v);words=[int(x,16) for x in b.split(',')];x=sum(w<<(64*i) for i,w in enumerate(words))
   assert x in avail and x not in seen and x.bit_count()==n and n>=17 and v in (1,2);seen.add(x);d+=v;masks[x]=max(masks.get(x,0),v)
  assert min(2,d)==defect
  if defect<2:surv+=m;survlist.append((k,q,m,nmax,defect))
  total+=m;stored+=1;counts[(k==139,len(q))]+=1
assert (stored,total,len(masks),surv)==(22222,3433203,8340,2800)
assert sum(x==1 for x in masks.values())==156
assert sum(m.bit_count() for m,v in masks.items() if v==2)==194833
assert survlist==[(int(k),q,int(m),int(n),int(d)) for k,q,m,n,d in (x.split() for x in (P/'cert/first-survivors.tsv').read_text().splitlines())]
print('Independent literal screen ledger: rows',stored,'physical multiplicity',total,'unique masks',len(masks),'strict-only',sum(x==1 for x in masks.values()),'single deletions',sum(m.bit_count() for m,v in masks.items() if v==2),'survivor multiplicity',surv,'rows',len(survlist),'all masks are disjoint true reply cells')

