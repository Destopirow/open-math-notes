from pathlib import Path
from collections import defaultdict
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations
import math,json
P=Path(__file__).resolve().parent
N=[x.split()[0] for x in (P/'inputs/base/inputs/parent4').read_text().splitlines()[1:]]
assert len(N)==129 and len(set(N))==129 and all(len(set(n))==len(n) for n in N)
W=[math.factorial(9-len(n)) for n in N]
assert sum(W)==138
@lru_cache(None)
def reply(a,n):
    k,q,*rest=a.split()
    if k=='G':
        hit=[j for j,x in enumerate(q) if j<len(n) and n[j]==x]
        if rest:
            cut=int(rest[0]); return sum(j<cut for j in hit),sum(j>=cut for j in hit)
        return (len(hit),)
    if k=='Y': return (sum(q.count(x) for x in n),)
    if k=='R': return tuple(sum(n.find(q[i:i+length])>=0 for i in range(len(q)-length+1)) for length in range(len(q),1,-1))
    assert k=='L'
    for l in range(min(len(q),len(n)),0,-1):
        for inds in combinations(range(len(n)),l):
            j=0
            for i in inds:
                j=q.find(n[i],j)+1
                if j==0:break
            else:return (l,)
    return (0,)
def trace(t,n):
    c=5; seen={4,6,7,8,9}; steps=0
    while len(t)==2:
        a,branches=t; k,q,*r=a.split()
        assert 1<=len(q)<=9 and q.isdigit() and k in 'GRYL'
        if k=='G':assert (len(q)==1 and not r) or (len(r)==1 and 1<=int(r[0])<len(q))
        else: assert not r
        assert len(dict((tuple(v),u) for v,u in branches))==len(branches)
        t=dict((tuple(v),u) for v,u in branches)[reply(a,n)]
        c=max(0,c-(2 if len(q) in seen else 1));seen.add(len(q));steps+=1;assert steps<100
    assert len(t)==1 and t[0].startswith('S ') and t[0][2:] in N
    return c if t[0][2:]==n else -1
def vec(t):return [trace(t,n) for n in N]
def score(v):return sum(a*b for a,b in zip(v,W))
def legal(v,m):return (min(v)>=0 and v.count(0)<=2) if m==1 else sum(a<=0 for a in v)<=1
def read(p):return json.loads((P/p).read_text())
def cells(a,ids=range(129)):
    d=defaultdict(list)
    for i in ids:d[reply(a,N[i])].append(i)
    return dict(d)
r=cells('R 25046');r2=cells('R 50462');a=r[(0,0,0,0)];b=r[(0,0,0,1)]
assert r2[(0,0,0,0)]==a and r2[(0,0,0,1)]==b
assert sorted(map(len,r.values()))==[8,15,19,42,45]
assert sorted(map(len,r2.values()))!=sorted(map(len,r.values()))
g=cells('G 02 1',a);g2=cells('G 020 1',a)
assert sorted(g.values())==sorted(g2.values())
g=cells('G 14 1',b);g2=cells('G 140 1',b)
assert sorted(g.values())==sorted(g2.values())
edges={(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)}
z=(P/'cert/refined-25046-0.tsv').read_text().split()
assert z[0]=='4095' and z[1]=='1' and z[4]=='7'
observed=set()
for k,q in zip(z[5::2],z[6::2]):
    assert k=='139'
    d=cells('R '+q,a[:12]);p=[v for v in d.values() if len(v)>1]
    assert len(p)==1 and len(p[0])==2
    observed.add(tuple(a.index(i) for i in p[0]))
assert observed==edges
assert a[:12]==list(range(12)) and len(set.intersection(*(set(N[i]) for i in a[:12])))==7
assert min(map(len,r.values()))>1 and min(map(len,r2.values()))>1
V=set(sum((list(e) for e in edges),[]));assert len(V)==9
cover=min((set(c) for l in range(10) for c in combinations(sorted(V),l) if all(set(e)&set(c) for e in edges)),key=len)
matching=max((es for l in range(8) for es in combinations(sorted(edges),l) if len({i for e in es for i in e})==2*l),key=len)
assert len(cover)==len(matching)==4
fixed=read('cert/fixed-tickets.json');count=0
for m in [1,2]:
    for t in fixed[str(m)]:
        v=vec(t['tree']);assert legal(v,m) and t['score']==score(v)
        for i in a:
            want=1-int(a.index(i) in t['pair']) if m==1 else 1-2*int(a.index(i)==t['loss'])
            assert v[i]==want
        assert all(v[i]==1 for i in b); count+=1
    assert max(t['score'] for t in fixed[str(m)])==166
ct=read('cert/coupon-tickets.json')
for prof,t in ct:
    v=vec(t);assert legal(v,1)
    cell=r[(0,0,1,2)]
    assert (v[N.index('176250348')],v[N.index('176250384')],sum(W[i]*v[i] for i in cell),v[N.index('176450328')])==tuple(prof)
    count+=1
for m,number,target,redshare in [(1,4,Q(353,2),Q(1,4)),(2,14,Q(14055,79),Q(4,79))]:
    x=read(f'cert/joint-{m}-score.json');tks=x['tickets'];assert len(tks)==number
    d={n:Q(v) for n,v in x['d'].items()};u=[W[i]+d.get(n,0) for i,n in enumerate(N)]
    mix=[Q(0)]*129;s=p=rshare=0
    for t in tks:
        v=vec(t['tree']);p0=Q(t['p']);assert p0>0 and legal(v,m) and score(v)==t['s']
        assert v[N.index('126857304')]<=1
        s+=p0*score(v);p+=p0;rshare+=p0*(t['q']=='R');mix=[a+p0*b for a,b in zip(mix,v)]
        assert sum(a*b for a,b in zip(u,v))-sum(d.values())==target
        count+=1
    assert min(mix)==1 and p==1 and s==target and rshare==redshare
    # Independent factored paid support directly from pinned TSV, not Front.oracle.
    by=defaultdict(lambda:defaultdict(list))
    for line in (P/'inputs/base/cert/menus.tsv').read_text().splitlines():
        q,mm,k,rest=line.split(maxsplit=3);mm=int(mm);k=int(k)
        if mm not in (0,m):continue
        x=rest.split(maxsplit=2*k);g=tuple(map(int,x[:k]));v=tuple(map(int,x[k:2*k]))
        by[q][g].append(v)
    assert len(by)==10
    caps={}
    for q,gr in by.items():
        assert sorted(i for g in gr for i in g)==list(range(129))
        caps[q]=sum(max(sum(u[i]*v for i,v in zip(g,row)) for row in rows) for g,rows in gr.items())-sum(d.values())
        assert all(row[g.index(N.index('126857304'))]<=1 for g,rows in gr.items() if N.index('126857304') in g for row in rows)
    assert max(caps.values())==target
    print('mode',m,'paid 10 exact supports',sorted((q,str(s)) for q,s in caps.items()))
    old=read(f'inputs/base/cert/primal-{m}.json');p=s=0;mix=[Q(0)]*129
    for t in old:
        v=vec(t['tree']);p0=Q(t['p']);assert legal(v,m) and p0>0 and score(v)==t['s']
        s+=p0*score(v);p+=p0;mix=[a+p0*b for a,b in zip(mix,v)];count+=1
    assert p==1 and min(mix)>=1 and s==(Q(10375,58) if m==1 else Q(19191,107))
print('literal physical whole tickets',count,'name traces',129*count,'seven edges, 4-cover, 4-matching, 87 common names PASS')
