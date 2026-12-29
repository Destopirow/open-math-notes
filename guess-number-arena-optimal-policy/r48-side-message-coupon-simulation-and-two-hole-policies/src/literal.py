from collections import defaultdict
from itertools import permutations
from math import factorial
from functools import lru_cache
import json
def load(p):return json.load(open(p))
def w(t):return factorial(9-len(t))
def f(k,q,t):
    assert q and len(q)<=9 and q.isdigit() and (k in [137,138,139] or (len(q)==1 and k==128) or (128<k<128+len(q)))
    if k==137:return (sum(c in t for c in q),)
    if k==138:
        row=[0]*(len(t)+1)
        for c in q:
            new=[0]
            for j,d in enumerate(t):new.append(max(new[-1],row[j+1],row[j]+(c==d)))
            row=new
        return (row[-1],)
    if k==139:return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
    eq=[i<len(t) and c==t[i] for i,c in enumerate(q)]; cut=k-128
    return (sum(eq),) if len(q)==1 else (sum(eq[:cut]),sum(eq[cut:]))
def part(S,k,q):
    out=defaultdict(list)
    for t in S:out[f(k,q,t)].append(t)
    return out
def chmap(S,P):
    k,q,ch=P
    D={}
    for t,p in ch:
        assert t in S
        r=f(k,q,t);assert r not in D;D[r]=p
    return D
def score(S,b,stock,P):
    assert S and b>=0
    if P is None:
        total=(b+1)*max(map(w,S))-sum(map(w,S))
        return (total,1,len(S)-1,0) if total>0 else (0,0,0,len(S))
    k,q,_=P; d=len(q); fee=1+(d not in stock);assert b>=fee
    D=chmap(S,P)
    z=[score(T,b-fee,stock-{d},D.get(r)) for r,T in part(S,k,q).items()]
    return tuple(map(sum,zip(*z)))
U=[]; total=0; mass=0
for k in range(10):
    for z in permutations(''.join(str(d) for d in range(10) if d!=k),k):
        t=''.join(z);total+=1;mass+=w(t)
        if f(137,'000344568',t)==(9,) and f(132,'80655437',t)==(1,2):U.append(t)
assert (total,mass)==(986410,3628800)
assert sorted(U)==sorted(load('inputs/names.json'))
assert len(U)==7329 and sum(map(w,U))==7632
a=load('inputs/old.json');b=load('cert/installed-new.json'); assert a[:2]==b[:2]==[133,'8026523']
S=set(range(1,8)); out_a=score(U,8,S,a);out_b=score(U,8,S,b)
assert out_a==(21924,7301,7,21) and out_b==(21970,7301,7,21)
ledger=load('cert/ledger.json'); assert ledger['delta']==46 and ledger['candidate']==[15465775,21318993] and ledger['fixed4']==[1200826,1260467]
Cs=part(U,*a[:2]); A=chmap(U,a);B=chmap(U,b);gains=[];stock=S-{7}
for r,T in Cs.items():
 y=10*r[0]+r[1];x=score(T,7,stock,A.get(r))[0];z=score(T,7,stock,B.get(r))[0]
 assert [y,x,z] in ledger['branches']
 if x==z:assert A.get(r)==B.get(r);continue
 if y in (12,22):
  W=next(v for v in ledger['changed']if v['y']==y);assert W['type']=='changed-head'
  pa,pb=A[r],B[r];ta=part(T,*pa[:2]);tb=part(T,*pb[:2]);assert {tuple(sorted(v))for v in ta.values()}!={tuple(sorted(v))for v in tb.values()}
  assert (W['old'],W['new'])==(x,z);gains.append((y,None,z-x));continue
 pa,pb=A[r],B[r];assert pa[:2]==pb[:2];ta=part(T,*pa[:2]);ca,cb=chmap(T,pa),chmap(T,pb);stock2=stock-{len(pa[1])}
 for u,V in ta.items():
  i=score(V,6,stock2,ca.get(u))[0];j=score(V,6,stock2,cb.get(u))[0]
  if i==j:assert ca.get(u)==cb.get(u);continue
  rr=10*u[0]+u[1] if len(u)==2 else u[0];row=next(v for v in ledger['changed']if v['y']==y and v.get('r')==rr)
  assert row['old']==i and row['new']==j;gains.append((y,rr,j-i))
assert sum(j for y,r,j in gains)==46 and len(gains)==18
print('literal universe',total,mass,'parent',len(U),sum(map(w,U)), 'old/new',out_a,out_b,'gains',sorted(gains,key=lambda a:(a[0],-1 if a[1] is None else a[1])))
