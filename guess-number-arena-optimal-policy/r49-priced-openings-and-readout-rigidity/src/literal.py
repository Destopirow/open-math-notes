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
a=load('inputs/installed-r48.json');q=load('cert/winner.json');mix=load('cert/mixed.json')
tr=str.maketrans('12','21')
def conjug(p):
 if p is None:return None
 k,word,cs=p;return [k,word.translate(tr),[[t.translate(tr),conjug(v)] for t,v in cs]]
r=conjug(q);assert a[:2]==r[:2]==[133,'8026523'] and q[:2]==[133,'8016513'] and mix[:2]==[133,'8016523']
stock=set(range(1,8)); ledger=load('cert/ledger.json');allsc=[score(U,8,stock,p) for p in (a,q,r,mix)]
assert [list(z) for z in allsc]==[ledger[k] for k in ('old','new','mirrored_back','mixed')]
ca=chmap(U,a);cr=chmap(U,r);G=part(U,*a[:2]);v=[]
for z,T in G.items():
 x=score(T,7,stock-{7},ca.get(z))[0];y=score(T,7,stock-{7},cr.get(z))[0];v.append([10*z[0]+z[1],len(T),sum(map(w,T)),x,y])
assert sorted(v)==ledger['aligned_branches'];delta=sum(y-x for _,_,_,x,y in v);assert delta==ledger['delta'] and ledger['candidate']==[15465775+delta,21318993]
print('literal universe',total,mass,'parent',len(U),sum(map(w,U)),'old/new/conjugate/mixed',allsc,'delta',delta,'candidate',ledger['candidate'])
