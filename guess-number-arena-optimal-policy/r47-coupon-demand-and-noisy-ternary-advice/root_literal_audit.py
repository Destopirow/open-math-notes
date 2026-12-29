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
assert out_a==(21919,7301,7,21) and out_b==(21924,7301,7,21)
stock=S-{7}; A=chmap(U,a); B=chmap(U,b); C=part(U,*a[:2])
rows=load('cert/ledger.json')['rows']; stocks=load('cert/stock-rows.json')
delta=[]
for r,T in C.items():
    if r not in [(2,2),(1,2)]:assert A.get(r)==B.get(r);continue
    assert all('9' not in t and t[5]=='2' for t in T)
    old,new=A[r],B[r];assert old[:2]==new[:2]
    oldc=chmap(T,old);newc=chmap(T,new);g=part(T,*old[:2])
    for rr,V in g.items():
        ii=10*r[0]+r[1]; jj=10*rr[0]+(rr[1] if len(rr)>1 else 0) if len(rr)>1 else rr[0]
        row=next(t for t in rows if (t['y'],t['r'])==(ii,jj))
        st=next(t for t in stocks if (t['y'],t['r'])==(ii,jj))
        x=score(V,6,stock-{5},oldc.get(rr))[0];y=score(V,6,stock-{5},newc.get(rr))[0]
        z=score(V,6,stock-{6},st['tree'])[0]
        assert (len(V),sum(map(w,V)),x,y,z)==(row['n'],row['m'],row['old'],row['lo'],st['keep5'])
        if y!=x:delta.append((r,rr,x,y))
    assert sum(st['keep6']-st['keep5'] for st in stocks if st['y']==10*r[0]+r[1]) in [14,20]
print('literal universe',total,mass,'parent',len(U),sum(map(w,U)), 'old/new',out_a,out_b,'gains',delta)
assert len(delta)==5 and all(y-x==1 for _,_,x,y in delta)
