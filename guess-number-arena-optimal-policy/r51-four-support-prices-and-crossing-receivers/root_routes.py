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
            if bal<fee:break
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
        else: stat[3]+=len(inds)
    return stat,branch

A=load('inputs/r49-policy.json'); C=load('inputs/mixed-tree.json')
X=load('cert/native0.json');Y=load('cert/native2.json')
r=[native(route(t,8)) for t in [A,X,C,Y]]
assert [v[0] for v in r]==[[21980,7302,6,21],[21987,7299,6,24],[21486,7241,24,64],[21579,7257,18,54]],r
delta={k:r[1][1][k]-r[0][1][k] for k in r[0][1] if r[1][1][k]!=r[0][1][k]}
assert delta=={(0,0):7},delta
print("native",*[x[0] for x in r],delta)
layout,labels=[list(map(int,l.split())) for l in Path('cert/labels14.txt').read_text().splitlines()]
ri={s:i for i,s in enumerate(N)}
R=route(A,6);B=[R[ri[s.translate(swap)]] for s in N]
RR=route(C,6);DD=[RR[ri[s.translate(swap)]] for s in N]
paths=[(R,B)[layout[c]][i] for i,c in enumerate(labels)]
cnt=Counter((c,h[:j]) for c,(h,_) in zip(labels,paths) for j in range(len(h)+1))
m=Counter()
for i,(c,(h,b)) in enumerate(zip(labels,paths)):
    earned=next((b[j] for j in range(len(h)+1) if cnt[c,h[:j]]==1),0)
    m[earned]+=W[i]
assert sum(b*w for b,w in m.items())==22155
print("14 labels",dict(m),sum(b*w for b,w in m.items()))
plans=load('cert/free13.json'); ls=list(map(int,Path('cert/free13-labels.txt').read_text().splitlines()[1].split()))
z=[]
for j in range(13):
    I=[i for i,l in enumerate(ls) if j==l]
    z.append(native(route(plans[j],6,I),I)[0])
total=[sum(v[k] for v in z) for k in range(4)]
assert total==[22027,7329,0,0]
print("free13",total)
def price(fn,trees):
    P=load(fn); den=P['den']; idx={};pr=[P['prices'][idx.setdefault(min(i,ri[s.translate(swap)]),len(idx))] for i,s in enumerate(N)]
    def excess(paths,I,j):
        b=paths[I[0]][1][j]
        assert all(paths[i][1][j]==b for i in I)
        stop=max(0,max(den*b*W[i]-pr[i] for i in I))
        ch=defaultdict(list)
        for i in I:
            h,_=paths[i]
            if len(h)>j:ch[h[j]].append(i)
        assert not ch or sum(map(len,ch.values()))==len(I)
        return max(stop,sum(excess(paths,v,j+1) for v in ch.values()))
    C=[excess(t,list(range(len(N))),0) for t in trees]
    ub=(sum(pr)+13*max(C))//den
    print(fn, sum(pr),C,ub)
    return ub
assert price("cert/prices13.json",[R,B])==21872
assert price("cert/fourprice13.json",[R,B,RR,DD])==21977
