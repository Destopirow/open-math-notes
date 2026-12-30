"""Independent signed literal path interpreter. No C++ labels, rank profiles or search values used."""
import math, itertools, json, hashlib,sys
from pathlib import Path
from collections import defaultdict,Counter
D=Path(__file__).resolve().parents[1]
def read(p):return json.loads((D/p).read_text())
def reply(k,q,t):
 assert 1<=len(q)<=9 and q.isdigit()
 if k<=136:
  cut=k-128
  assert (cut==0 and len(q)==1) or 0<cut<len(q)
  return tuple(sum(q[i]==t[i] for i in inds if i<len(t)) for inds in (range(cut),range(cut,len(q))))
 if k==137:return sum(1 for a in q if a in t)
 if k==138:
  d=[0]*(len(q)+1)
  for c in t:
   prev=d.copy()
   for i,y in enumerate(q,1):
    d[i]=max(d[i-1],prev[i],prev[i-1]+(c==y))
  return d[-1]
 assert k==139
 return tuple(sum(q[i:i+w] in t for i in range(len(q)-w+1)) for w in range(len(q),1,-1))
def split(C,k,q):
 s=defaultdict(list)
 for t in C:s[reply(k,q,t)].append(t)
 return s
def wt(t):return math.factorial(9-len(t))
def deploy(P,C,b,used):
 if P is None:
  winner=min(C,key=lambda t:(-wt(t),t))
  return {t:(b if t==winner else -1) if (b+1)*wt(winner)>sum(map(wt,C)) else 0 for t in C}
 k,q,cs=P;g=split(C,k,q);n=b-1-(len(q) in used);assert n>=0
 table={}
 for t,c in cs:
  assert t in C
  v=reply(k,q,t);assert v not in table;table[v]=c
 return {t:z for v,T in g.items() for t,z in deploy(table.get(v),T,n,used|{len(q)}).items()}
def meas(z):return [sum(wt(t)*i for t,i in z.items()),sum(i>0 for i in z.values()),sum(i<0 for i in z.values()),sum(i==0 for i in z.values())]
def digest(z):return hashlib.sha256(''.join(f'{t} {wt(t)} {s}\n' for t,s in sorted(z.items())).encode()).hexdigest()
def entry():
 w=n=Y=0;C=[]
 for l in range(10):
  for p in itertools.permutations('0123456789'.replace(str(l),''),l):
   t=''.join(p);n+=1;w+=wt(t)
   if not set('034568').issubset(t):continue
   assert reply(137,'000344568',t)==9;Y+=1
   if reply(132,'80655437',t)==(1,2):C.append(t)
 assert (n,w,Y,len(C))==(986410,3628800,378000,7329)
 T=split(C,133,'8016513')[3,1]
 assert sorted(T)==(D/'inputs/names.txt').read_text().split()
 return sorted(C),sorted(T)
