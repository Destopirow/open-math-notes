"""Independent whole-tree and scalar checks, no imported feedback oracle."""
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict, Counter
from math import factorial, ceil
from bisect import bisect_left
import json
root=Path(__file__).resolve().parent
def get(p):return json.loads((root/p).read_text())
C=[line.split()[0]for line in (root/'work/prior/inputs/parent4').read_text().splitlines()[1:]]
W={t:factorial(9-len(t))for t in C}
assert len(C)==len(set(C))==129 and sum(W.values())==138 and all(len(set(t))==len(t)for t in C)
def reply(a,t):
    mode,q,*split=a.split()
    assert 1<=len(q)<=9 and q.isascii() and q.isdigit()
    if mode=='G':
        if len(q)==1:assert not split;return (int(t[:1]==q),)
        assert len(split)==1
        k=int(split[0]);assert 0<k<len(q)
        match=[int(i<len(t) and c==t[i])for i,c in enumerate(q)]
        return sum(match[:k]),sum(match[k:])
    assert not split
    if mode=='Y':return (sum(c in set(t)for c in q),)
    if mode=='R':
        # Literal contiguous substring counts, not the adjacency/runs implementation.
        return tuple(sum(q[i:i+j] in t for i in range(len(q)-j+1))for j in range(len(q),1,-1))
    assert mode=='L'
    # Distinct target digits -> LCS is LIS of matching digit positions, with repeats possible in q.
    m={c:i for i,c in enumerate(t)};tails=[]
    for c in q:
        if c not in m:continue
        x=m[c];k=bisect_left(tails,x)
        if k==len(tails):tails.append(x)
        else:tails[k]=x
    return (len(tails),)
def partition(a,g):
    d=defaultdict(list)
    for t in g:d[reply(a,t)].append(t)
    return d
def replay(tree,names=C,b=5,used=frozenset({4,6,7,8,9})):
    if len(tree)==1:
        a=tree[0];assert a.startswith('S ') and a[2:] in W
        return {t:b if a[2:]==t else -1 for t in names}
    a,edges=tree;g=partition(a,names)
    d={tuple(k):v for k,v in edges}
    assert len(d)==len(edges) and set(d)==set(g),(a,len(g),len(d))
    width=len(a.split()[1]);r={}
    for k,h in g.items():
        z=replay(d[k],h,max(0,b-1-(width in used)),used|{width})
        assert not set(r)&set(z);r.update(z)
    return r
def contract(v,m):
    if m==1:assert min(v.values())>=0 and list(v.values()).count(0)<=2
    else:assert sum(x<=0 for x in v.values())<=1
for m,lower in [(1,F(10375,58)),(2,F(19191,107))]:
    rows=get(f'cert/primal-{m}.json');mix={t:F(0)for t in C};total=0
    for row in rows:
        v=replay(row['tree']);contract(v,m);p=F(row['p']);assert p>0
        s=sum(W[t]*x for t,x in v.items());assert s==row['s'];total+=p
        for t,x in v.items():mix[t]+=p*x
    assert total==1 and min(mix.values())>=1 and sum(x*W[t]for t,x in mix.items())==lower
    print('independent full partition replay',m,len(rows),'min',min(mix.values()),'mass',lower)
g=partition('G 140 1',C);assert {k:(len(v),sum(W[t]for t in v))for k,v in g.items()}=={(0,0):(47,49),(0,1):(42,48),(1,0):(25,25),(1,1):(15,16)}
for row in get('cert/fixed-140.json'):
    assert row['tree'][0]=='G 140 1';v=replay(row['tree']);contract(v,row['mode']);d={t:F(x)for t,x in row['d'].items()}
    val=sum((W[t]+d.get(t,0))*x for t,x in v.items())-sum(d.values())
    assert val==F(row['support'])
    print('independent fixed physical support',row['mode'],len(d),val)
g=partition('G 14020 1',C);assert len(g[(0,0)])==43 and len(g[(0,1)])==35
rows=[line.split()for line in (root/'work/prior/inputs/r78/R75-final.tsv').read_text().splitlines()]
r=next(r for r in rows if r[:3]==['5','129','14020']);assert r[3:5]==['blocked','43'];mask=sum(int(r[j+5],16)<<(64*j)for j in range(3))
assert {t for j,t in enumerate(C)if mask>>j&1}==set(g[(0,0)])
sig=lambda d:set(map(frozenset,d.values()))
aliases=[l.split()for l in (root/'work/prior/inputs/cheap-alias.tsv').read_text().splitlines()if l.split()[3:5]==['129','14020']]
assert len(aliases)==len({r[2]for r in aliases})==100
assert all(sig(partition('G '+r[2]+' '+str(int(r[1])-128),C))==sig(g)for r in aliases)
for a,b in [('04','040'),('14','140')]:assert sig(partition('G '+a+' 1',C))==sig(partition('G '+b+' 1',C))
assert all('0'in t for t in C)
# Two low rows are necessary arity >=9, every group <=4. Check actual RED partition, not run signature.
for r in (root/'cert/low-14020-1.tsv').read_text().splitlines():
    k,q=r.split();assert k=='139';ps=partition('R '+q,g[(0,1)])
    h=sorted(map(len,ps.values()));assert len(h)>=9 and max(h)<=4;print('35 RED physical group histogram',q,Counter(h))
# Every zero-LCS witness is a word in at least one absent alphabet. Enumerate unions explicitly and cross-check a literal LIS.
import itertools
zero={''.join(w)for t in g[(0,1)]for w in itertools.product(sorted(set('0123456789')-set(t)),repeat=9)}
assert len(zero)==38854
assert all(min(reply('L '+q,t)[0]for t in g[(0,1)])==0 for q in zero)
print('independent zero-LCS words and 100 physical aliases verified',len(zero))
