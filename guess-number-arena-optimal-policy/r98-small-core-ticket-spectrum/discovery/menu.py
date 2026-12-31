"""Regenerate binary B-loss menu; check all 452 literal local recipes from their words and named targets."""
import itertools,json,sys,collections
from pathlib import Path as P
from functools import cache
base=P(__file__).resolve().parent
table=json.loads((base/'menu.json').read_text())
hard=json.loads((base.parent/'cert/checks.json').read_text())['hard_names']
H=(1<<45)-1; high=4095; pairs=[(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]
dbl=(1<<22)|(1<<31)
def group(q,m):
 k,q=q.split(':');k=int(k);out=collections.defaultdict(int);n=len(q);assert q.isdigit() and 1<=n<=9
 for i,t in enumerate(hard):
  if not m>>i&1:continue
  if 128<=k<=136:
   l=k-128;assert 0<l<len(q)
   z=(sum(a==b for a,b in zip(q[:l],t[:l])),sum(a==b for a,b in zip(q[l:],t[l:])))
  elif k==138:
   old=[0]*(len(t)+1)
   for a in q:
    new=[0]
    for j,b in enumerate(t):new.append(max(old[j+1],new[-1],old[j]+int(a==b)))
    old=new
   z=old[-1]
  else:
   assert k==139
   z=tuple(sum(q[j:j+s] in t for j in range(n-s+1))for s in range(n,1,-1))
  out[z]|=1<<i
 return list(out.values())
bad=lambda m:any(m>>i&1 and m>>j&1 for i,j in pairs)
N=0
for sm,sub in table['cells'].items():
 m=int(sm)
 for sl,rec in sub.items():
  s,q,w=rec.split('/');u=int(sl);h=int(w);assert s==sm and m==u^h and not(u&h) and not(u&high);assert len(q.split(':')[1])==9
  G=group(q,m)
  assert all(not bad(g)and (g&h).bit_count()==1 for g in G)
  N+=1
cost=lambda m:sum(2 if len(t)==7 else 1 for i,t in enumerate(hard)if m>>i&1)
M=set();count=0
for j,(q,(c,mm,aa))in enumerate(table['roots'].items()):
 assert sorted(mm)==sorted(group(q,H))and c==585+sum(2*cost(m)for m in mm if bad(m))and c<=611
 assert all(set(a)==set(map(int,table['cells'][str(m)]))for m,a in zip(mm,aa))
 for z in itertools.product(*aa):
  u=sum(z);assert u.bit_count()+(u&dbl).bit_count()==9 and not(u&high)
  print(u,j);M.add(u);count+=1
assert (N,count,len(M))==(452, 13163, 13162)
