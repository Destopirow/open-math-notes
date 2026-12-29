"""Independent per-name route replay; no imports from author implementation."""
from pathlib import Path
import json, math
from collections import Counter, defaultdict
from functools import lru_cache
load=lambda f:json.loads(Path(f).read_text())
N=load('inputs/names.json')
W=[math.factorial(9-len(t)) for t in N]
assert Counter(W)=={1:7026,2:303}
swap=str.maketrans('12','21')
def score(q,k,t):
    if k==137:return sum(q.count(x) for x in t)
    if k==138:
        # independent bit-parallel LCS recurrence
        bits={c:sum(1<<i for i,d in enumerate(t) if d==c) for c in set(t)}
        s=0
        for c in q:
            x=s|bits.get(c,0);s=x & ~(x-((s<<1)|1))
        return s.bit_count()
    if k==139:
        return tuple(sum(t.find(q[i:i+l])>=0 for i in range(len(q)-l+1)) for l in range(2,len(q)+1))
    c=k-128;assert (len(q)==1 and c==0) or 0<c<len(q)
    return tuple(sum(x==y for x,y in zip(t[a:z],q[a:z])) for a,z in [(0,c),(c,len(q))])
def route(T,b,indices=None):
    paths=[];maps={}
    for idx in (range(len(N)) if indices is None else indices):
        t=N[idx]; stock={8,9};bal=b;node=T;hist=[];costs=[b]
        while node is not None:
            k,q,edges=node;fee=1+(len(q) in stock)
            assert bal>=fee
            if id(node) not in maps:
                d={score(q,k,r):child for r,child in edges};assert len(d)==len(edges);maps[id(node)]=d
            y=score(q,k,t);hist.append(y);bal-=fee;costs.append(bal);stock.add(len(q));node=maps[id(node)].get(y)
        paths.append((tuple(hist),tuple(costs)))
    return paths
def native(paths,indices=None):
    groups=defaultdict(list)
    for i,(h,b) in zip(range(len(N)) if indices is None else indices,paths):groups[h,b[-1]].append(i)
    stat=[0,0,0,0];branch=Counter()
    for (h,b),inds in groups.items():
        m=sum(W[i] for i in inds);v=(b+1)*max(W[i] for i in inds)-m
        if v>0: stat[0]+=v;stat[1]+=1;stat[2]+=len(inds)-1;branch[h[0] if h else None]+=v
        else:
            stat[3]+=len(inds)
            for i in inds:
                t=N[i]
                marks=[d for d in '0123456789' if score(d,137,t)==1]
                rank={d:sum(score(c+d,138,t)==2 for c in marks if c!=d) for d in marks}
                assert ''.join(sorted(marks,key=rank.__getitem__))==t
                assert b<=8 and max(0,b-10)==0
    return stat,branch


A=load("inputs/r51-native.json"); B=load("cert/native-policy.json")
a,b=[native(route(x,8)) for x in (A,B)]
delta={k:b[1][k]-a[1][k] for k in set(a[1])|set(b[1]) if a[1][k]!=b[1][k]}
assert a[0]==[21987,7299,6,24] and b[0]==[21989,7301,7,21] and delta=={(0,0):2},(a,b,delta)
print("native route independent",a[0],b[0],delta)
