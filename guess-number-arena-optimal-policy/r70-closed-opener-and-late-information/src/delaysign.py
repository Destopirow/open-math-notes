from entry import *
from collections import defaultdict
from fractions import Fraction
from itertools import combinations
T=Path('inputs/names.txt').read_text().split();B=split(T,130,'4046');L=set(B[0,2]);R=set(B[1,2]);S=sorted(L|R)
def mask(y):return sum(1<<S.index(t) for t in y)
swap=str.maketrans('08','80')
def f(t):return (t[1]+t[0]+t[2:]).translate(swap)
assert (len(L),len(R),sum(map(wt,L)),sum(map(wt,R)))==(17,17,20,20)
assert {f(t)for t in L}==R and all(f(f(t))==t for t in S)
def parts(U,k,q):return {frozenset(y) for y in split(U,k,q).values()}
assert {frozenset(map(f,y))for y in parts(L,139,'503124')}==parts(R,139,'583120')
a=read('inputs/A.r69.json');par=next(p for t,p in a[2]if t in T)
for U in [L,R]:
 v=deploy(next(p for t,p in par[2]if t in U),U,6,{4,7,8,9});assert meas(v)==[85,17,0,0]
# Strict 1-wide counterexample, exhaustive all four modes. Source A cannot refine an actual B left digit badge.
key={t:reply(128,'1',f(t))for t in L};assert len(set(key.values()))==2
cases=0
for k in (128,137,138,139):
 for d in '0123456789':
  assert any(len({key[t]for t in row})>1 for row in split(L,k,d).values());cases+=1
print('17/20 by 17/20 involution; uniquely optimal RED partitions correspond. Width-one badge cannot be simulated by any of',cases,'physical A actions.')
upper={};by=defaultdict(dict)
for l in Path('cert/delay.txt').read_text().splitlines():
 a=l.split(maxsplit=8)
 if a[0]=='B': _,x,v,k,q=a;upper[int(x)]=(int(v),int(k),q);continue
 if a[0]!='ROW':continue
 _,k,q,z,side,y,w,v,tree=a;k=int(k);z,side,y,w,v=map(int,(z,side,y,w,v))
 u=[t for t in S if y>>S.index(t)&1];ss=[t for t in S if z>>S.index(t)&1]
 assert ss and mask(ss)==z and y==mask(set(ss)&([set(S),L,R][side])) and sum(map(wt,u))==w
 Z={mask(g) for g in split(S,k,q).values()};assert z in Z
 scores=deploy(json.loads(tree),u,5,{4,7,8,9,len(q)})
 assert meas(scores)==[v,len(u),0,0];by[k,q][z,side]=scores
expected=[149]*6+[151]*3+[153]*5+[157]*10+[160]*17;assert len(expected)==41 and set(upper)==set(range(41))
last=0
for c,(v,k,q) in sorted(upper.items()):
 assert v==expected[c];D=by[k,q];grp=sorted({mask(g)for g in split(S,k,q).values()});options=[]
 for n in range(len(grp)+1):
  for use in combinations(grp,n):
   Z={};w=0
   for z in grp:
    if z in use:
     if (z,1) not in D or (z,2) not in D:break
     Z.update(D[z,1]);Z.update(D[z,2]);w+=sum(map(wt,D[z,1]))+sum(map(wt,D[z,2]))
    else:Z.update(D[z,0])
   else:
    if w<=c and len(Z)==34:options.append((meas(Z)[0],-w,use))
 a,w,use=max(options);assert a==v
 if a!=last:print('access cap',c,'score',a,'action',k,q,'reads on actual mass',-w,'named row masks',use);last=a
print('All 41 quotas independently replayed with positive payoffs for every target. Before=170; delayed=160; never=149.')
