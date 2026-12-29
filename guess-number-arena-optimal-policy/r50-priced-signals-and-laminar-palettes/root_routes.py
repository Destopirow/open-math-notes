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
def route(T,b):
    paths=[];maps={}
    for t in N:
        stock={8,9};bal=b;node=T;hist=[];costs=[b]
        while node is not None:
            k,q,edges=node;fee=1+(len(q) in stock)
            if bal<fee:break
            if id(node) not in maps:
                d={score(q,k,r):child for r,child in edges};assert len(d)==len(edges);maps[id(node)]=d
            y=score(q,k,t);hist.append(y);bal-=fee;costs.append(bal);stock.add(len(q));node=maps[id(node)].get(y)
        paths.append((tuple(hist),tuple(costs)))
    return paths
def native(paths):
    groups=defaultdict(list)
    for i,(h,b) in enumerate(paths):groups[h,b[-1]].append(i)
    stat=[0,0,0,0];branch=Counter()
    for (h,b),inds in groups.items():
        m=sum(W[i] for i in inds);v=(b+1)*max(W[i] for i in inds)-m
        if v>0: stat[0]+=v;stat[1]+=1;stat[2]+=len(inds)-1;branch[h[0]]+=v
        else: stat[3]+=len(inds)
    return stat,branch
A=load('inputs/r49-policy.json');M=load('inputs/r49-mixed.json');P=load('cert/mixed-tree.json')
z=[native(route(t,8)) for t in [A,M,P]]
assert [v[0] for v in z]==[[21980,7302,6,21],[21416,7235,25,69],[21486,7241,24,64]],z
delta={k:z[2][1][k]-z[1][1][k] for k in z[1][1] if z[2][1][k]!=z[1][1][k]}
assert delta=={(0,1):3,(1,0):43,(1,1):10,(2,1):14},delta
print('independent paths, native',*[x[0] for x in z],delta)
R=route(A,6); ri={s:i for i,s in enumerate(N)};B=[R[ri[s.translate(swap)]] for s in N]
# Tree B uses conjugate answers (invariant for rules), prefixes from swapped name.
layout,labels=[list(map(int,l.split())) for l in Path('cert/adaptive-palette16.txt').read_text().splitlines()]
paths=[(R,B)[layout[c]][i] for i,c in enumerate(labels)]
cnt=Counter((c,h[:j]) for c,(h,_) in zip(labels,paths) for j in range(len(h)+1))
m=Counter()
for i,(c,(h,b)) in enumerate(zip(labels,paths)):
    earned=next((b[j] for j in range(len(h)+1) if cnt[c,h[:j]]==1),0)
    m[earned]+=W[i]
assert dict(m)=={0:2,1:256,2:1580,3:4600,4:1167,5:27}
assert sum(b*w for b,w in m.items())==22019
print('independent 16 contexts',dict(m),sum(b*w for b,w in m.items()))
# Construct independent prefix tree; each node holds all target indices and remaining balance.
nodes=[]
def node(indices,j):
    k=len(nodes);nodes.append(None);bal=R[indices[0]][1][j]
    assert all(R[i][1][j]==bal for i in indices)
    groups=defaultdict(list)
    for i in indices:
        h,_=R[i]
        if len(h)>j:groups[h[j]].append(i)
    assert not groups or sum(map(len,groups.values()))==len(indices)
    ch=[node(sub,j+1) for sub in groups.values()]
    s=sum(W[i]==1 for i in indices);nodes[k]=(bal,s,len(indices)-s,ch);return k
node(list(range(len(N))),0)
Path('root_tree.txt').write_text(''.join(' '.join(map(str,[b,s,h,len(ch),*ch]))+'\n' for b,s,h,ch in nodes))
print('independent nodes',len(nodes))
