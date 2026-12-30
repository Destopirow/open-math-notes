from itertools import product, permutations
from random import Random
from collections import Counter
R=Random(61333)
def literal(t,q):
 return tuple(sum(q[i:i+k] in t for i in range(len(q)-k+1)) for k in range(2,len(q)+1))
def projection(q,T):
 n=len(q);active=set(i for i in range(n-2) if any(q[i:i+3] in t for t in T))
 intervals=[]
 for i in sorted(active):
  if intervals and i<intervals[-1][1]:intervals[-1][1]=i+3
  else:intervals.append([i,i+3])
 g=len(intervals);D=sum(b-a for a,b in intervals)
 inside=set(j for a,b in intervals for j in range(a,b-1))
 free=[i for i in range(n-1) if i not in inside]
 assert len(free)==n-D+g-1 if g else len(free)==n-1
 parts=tuple(sorted(q[a:b] for a,b in intervals))
 supports=tuple(sorted(tuple(k for k,t in enumerate(T) if q[i:i+2] in t) for i in free))
 # A multiset of nonempty supports uniquely preserves all per-name free edge increments.
 supports=tuple(x for x in supports if x)
 return intervals,free,(parts,supports)
checks=groups=0
for case in range(10):
 # Different hidden target lengths/orders, including absent query digits.
 T=[''.join(R.sample('0123456',R.randint(3,7))) for _ in range(7)]
 keys={}
 for word in product('012',repeat=9):
  q=''.join(word);iv,free,key=projection(q,T)
  out=tuple(literal(t,q) for t in T)
  assert keys.setdefault(key,out)==out, (q,key)
  if not iv:
   assert all(x[0]<=4 and x[1]==0 for x in out)
   checks+=len(T);continue
  g=len(iv);D=sum(b-a for a,b in iv);f=len(free)
  for t in T:
   bits=[q[i:i+2] in t for i in range(8)]
   free_hits=sum(bits[i] for i in free)
   z=0
   for a,b in iv:
    first,last=q[a],q[b-1]
    if bits[a] or first not in t[1:]:z+=1
    if bits[b-2] or last not in t[:-1]:z+=1
   limit=min(f,(f+g+1-z)//2)
   assert free_hits<=limit,(q,t,iv,free_hits,limit)
   # free matching edges cannot touch other matching edges, hence isolated.
   assert all(not bits[i] or (i==0 or not bits[i-1]) and (i==7 or not bits[i+1]) for i in free)
   checks+=1
 groups+=len(keys)
 print('case',case,'partition keys',len(keys),'checks',checks,flush=True)
print('PASS literal signatures, compressed supports and endpoint upper bounds',checks,'keys',groups,flush=True)