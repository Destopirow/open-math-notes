from itertools import permutations,product,combinations
from collections import defaultdict,Counter
from functools import lru_cache
import json
def sig(c,q):
 P=[p for k in range(len(c)+1) for p in permutations(c,k)]
 # lcs(q,p) on all projection types, via inclusion of distinct-letter suborders
 def seq(p):
  z=iter(q);return all(x in z for x in p)
 ok={p for p in P if seq(p)}
 return tuple(max(len(u) for k in range(len(p)+1) for u in combinations(p,k) if u in ok) for p in P)
def allsig():
 out={}
 for k in (1,2,3):
  abc='abc'[:k]
  g=defaultdict(lambda:[0,0,''])
  for w in (8,9):
   for t in product(abc,repeat=w):
    if len(set(t))!=k:continue
    s=''.join(t);v=g[sig(abc,s)];v[w-8]+=1
    if not v[2]:v[2]=s
  out[k]=g
 return out
def allparts(S):
 G=allsig();ans=[]
 for k,forms in G.items():
  print(k,len(forms),flush=True)
  for ab in combinations('0123456789',k):
   ab=''.join(ab);P=[''.join(p) for j in range(k+1) for p in permutations(ab,j)]
   mass=[[0,0] for j in P];pos={p:i for i,p in enumerate(P)}
   for t,w,old in S:
    x=mass[pos[''.join(z for z in t if z in ab)]];x[w-1]+=1
   for sig,(c8,c9,q) in forms.items():
    groups=[[0,0] for _ in range(k+1)]
    for (a,b),z in zip(mass,sig): groups[z][0]+=a;groups[z][1]+=b
    ans.append([ab,q,c8,c9,[g for g in groups if sum(g)]])
 return ans
if __name__=='__main__':
 from base import S
 P=allparts(S);json.dump(P,open('work/lcsparts.json','w'),separators=(',',':'))
