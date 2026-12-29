from pathlib import Path
import json,numpy as np,math,itertools,collections
from fractions import Fraction
from functools import lru_cache
J=lambda p:json.loads(Path(p).read_text())
wdir=next(Path('work').glob('cold-*'))/'work'
rows=[s.split() for s in (wdir/'forms4.txt').read_text().splitlines()]
ix=dict(J(wdir/'keep.json'))['1237']
names=J('inputs/names.json')
R=[0,2,4,6,9,12,16,20,25,30]
@lru_cache(None)
def rank(d,used):
 return max([1]+[R[w]*rank(d-1-int(w in used),used|frozenset([w])) for w in range(1,10) if 1+int(w in used)<=d])
M=frozenset([8,9])
@lru_cache(None)
def plane(b,used,n,h,r):
 z=[[(Fraction(0),0)]+[(Fraction(1,rank(d,used)),k*(b-d)) for d in range(b)] for k in [1,2]]
 vals={Fraction(0)}
 for p in z:
  for (x,y),(u,v) in itertools.combinations(p,2):
   if x!=u and Fraction(y-v,x-u)>=0:vals.add(Fraction(y-v,x-u))
 return math.floor(min(r*l+n*max(v-l*t for t,v in z[0])+h*max(v-l*t for t,v in z[1]) for l in vals))
def initial(n,h):
 return min(plane(6,M,n,h,1),sum(min(n+2*h,k+min(k,h)) for k in [rank(d,M) for d in range(6)]),(19*n+43*h+29978)//10,(25*n+54*h+13583)//10)
def lcs(q,t):
 v=0
 for c in q:
  x=v|sum(1<<i for i,s in enumerate(t) if s==c);v=x&~(x-((v<<1)|1))
 return v.bit_count()
@lru_cache(None)
def words(k):
 return np.array(list(itertools.product(range(10),repeat=k)),np.int8)
def counts(T,off,k):
 # Exact, direct physical spelling comparisons: no marginal/inclusion-exclusion or float BLAS.
 ws=words(k);ans=np.zeros((len(ws),2*(k+1)),dtype=np.int64)
 for h in [1,2]:
  dat=np.array([[int(c) for c in t[off:off+k]] for t in T if math.factorial(9-len(t))==h],np.int8).reshape(-1,k)
  if not len(dat):continue
  for i in range(0,len(ws),128):
   match=(ws[i:i+128,None,:]==dat[None,:,:]).sum(axis=2)
   for m in range(k+1):ans[i:i+128,(h-1)*(k+1)+m]=(match==m).sum(axis=1)
 return ans
def bound(T,y,bank):
 n=sum(len(t)==9 for t in T);h=len(T)-n
 base=initial(n,h)
 if y==0 or not T:return base
 block,red=bank
 # Only exact integer evaluation with independent counts. All block histograms cached across banks.
 hist=cache.setdefault(y,{})
 mx=12
 freqs={}
 for l in range(2,6):
  for wt in [1,2]:
   freqs[l,wt]=max(collections.Counter(t[i:i+l] for t in T if math.factorial(9-len(t))==wt for i in range(len(t)-l+1)).values(),default=0)
 for w in range(1,10):
  used=M|frozenset([w]); b=6-1-int(w>=8)
  a=plane(b,used,n,h,R[w])
  if w>=8:mx=max(mx,a);continue
  p=red[f'{y}-{w}'];sig=set()
  for m in itertools.product((0,1),repeat=w-1):
   sig.add(tuple(sum(all(m[i:i+l-1]) for i in range(w-l+1)) for l in range(2,w+1)))
  reserve=0
  for s in sig:
   f=(1,*((s+(0,0,0,0))[:4]));reserve+=max(0,max(rank(d,used)*(100000*z*(b-d)-sum(p[(z-1)*5+i]*v for i,v in enumerate(f))) for d in range(b) for z in (1,2)))
  agg=sum(p[(z-1)*5]*ct+sum(p[(z-1)*5+l-1]*freqs[l,z]*max(0,w-l+1) for l in range(2,6)) for z,ct in [(1,n),(2,h)])
  m=max(plane(b,used,n,h,w+1),(agg+reserve)//100000)
  for c in range(1,w) if w>1 else [0]:
   L=[min(c-i,4) for i in range(0,c,4)];K=L+[min(w-i,4) for i in range(c,w,4)]
   pp=block['prices'][f'{y}-{w}-{c}'];off=0;agg=0
   for k,p in zip(K,pp):
    if (off,k) not in hist:hist[off,k]=counts(T,off,k)
    agg+=int(np.max(hist[off,k]@np.array(p,np.int64)));off+=k
   rv=collections.defaultdict(int)
   for vs in itertools.product(*[range(k+1) for k in K]):
    rec=(sum(vs[:len(L)]),sum(vs[len(L):]))
    rv[rec]=max(rv[rec],max(rank(d,used)*(100000*z*(b-d)-sum(p[(z-1)*(k+1)+v] for p,k,v in zip(pp,K,vs))) for d in range(b) for z in (1,2)))
   m=max(m,(agg+sum(rv.values()))//100000)
  mx=max(mx,min(a,m))
 return min(base,mx)
banks=[(J('cert/blocks'+s+'.json'),J('cert/red'+s+'.json')) for s in ('','33732712','11112137','37217321')]
# first-stage hardest literal representative, and deterministically selected remaining row
for idx in [next(i for i in ix if rows[i][3]=='00010232'),ix[231]]:
 q=rows[idx][3].translate(str.maketrans('0123','1237'));G=collections.defaultdict(list)
 for t in names:G[lcs(q,t)].append(t)
 results=[];cache={}
 for bank,s in zip(banks,('','33732712','11112137','37217321')):
  v=[bound(G[y],y,bank) for y in range(5)]
  target=np.load(wdir/('ub-1237'+s+'.npy'))[:,ix.index(idx)].tolist()
  assert v==target,(idx,q,s,v,target)
  results.append(v)
 final=sum(min(v) for v in zip(*results));assert final<21980
 print('1237 direct integer comparison',idx,q,results,'final',final,flush=True)
