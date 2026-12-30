"""Sign counterfactual continuation boards; *not* policies adding credits to the native game."""
from walk import *
S=sorted(S);D1={};queries={}; rows={}
for line in (D/'cert/matrix.trace').read_text().splitlines():
 v=line.split()
 if v[0]=='CASE': case=(int(v[1]),v[2],int(v[3]));D1[case]=[];queries[case]={};rows[case]={}
 elif v[0]=='ROW':
  _,k,q,r,n,w,u,z=v; assert (int(k),q)==case[:2]; rows[case][int(r)]=(int(n),int(w),int(u),int(z))
 elif v[0]=='QUERY':
  _,lv,b,F,n,k,q,z=v; z=int(z); assert z not in queries[case];queries[case][z]=(int(b),int(F),int(k),q)
 else: raise ValueError(line)
def msk(C):return sum(1<<S.index(t) for t in C)
for case in D1:
 k,q,F=case;g=split(S,k,q); used={w for w in range(1,10) if not F&(1<<(w-1))}; solved=set();V=0;positive=0
 def rec(C,b,F):
  z=msk(C)
  if z not in queries[case]:return None
  oldb,oldF,j,s=queries[case][z]; assert (oldb,oldF)==(b,F);solved.add(z)
  cost=1 if F & (1<<(len(s)-1)) else 2; assert b>=cost
  out=[j,s,[]];groups=split(C,j,s)
  for L in groups.values():
   ch=rec(L,b-cost,F & ~(1<<(len(s)-1)))
   if ch is not None:out[2].append([min(L),ch])
  out[2].sort();return out
 for (a,c),C in sorted(g.items()):
  n,w,val,ms=rows[case][10*a+c];assert (n,w,ms)==(len(C),sum(map(wt,C)),msk(C))
  pol=rec(C,5,F);v=literal(pol,C,5,used,1,2); assert sum(wt(t)*p for t,p in v.items())==val
  V+=val;positive+=sum(y>0 for y in v.values());D1[case].append([a,c,val,min(C),pol]);assert all(x>0 for x in v.values())
 assert set(queries[case])==solved
 print('observation',q,'left',sorted(set(range(1,10))-used),'exact',V,'positive',positive)
out={f'{q}/{F}':rows for (_,q,F),rows in D1.items()}
(D/'cert/matrix.policies.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
