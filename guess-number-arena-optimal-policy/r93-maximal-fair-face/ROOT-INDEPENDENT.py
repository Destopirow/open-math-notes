import json, math, itertools, hashlib
from pathlib import Path
from collections import Counter, defaultdict
from fractions import Fraction as Q
from functools import lru_cache
import sys
base=Path(sys.argv[1]); ancestor=Path(sys.argv[2])
@lru_cache(None)
def feedback(q,t):
    a,s,*k=q.split()
    if a=='G':
        cut=int(k[0]) if k else len(s)
        x=tuple(int(i<len(t) and c==t[i]) for i,c in enumerate(s))
        return (sum(x[:cut]),sum(x[cut:])) if k else (sum(x),)
    if a=='Y':return (len([c for c in s if c in set(t)]),)
    if a=='R':
        substr={t[i:j] for i in range(len(t)) for j in range(i+1,len(t)+1)}
        return tuple(sum(s[i:i+l] in substr for i in range(len(s)-l+1)) for l in reversed(range(2,len(s)+1)))
    assert a=='L'
    # bitset LCS, not the prior row recurrence
    masks={c:sum(1<<i for i,x in enumerate(t) if x==c) for c in set(s)}
    row=0
    for c in s:
        x=row|masks[c]; y=(row<<1)|1; row=x & ~(x-y)
    return (row.bit_count(),)
names=[]
for k in range(6,10):
    for p in itertools.permutations('0123456789'.replace(str(k),''),k):
        t=''.join(p)
        if not set('034568')<=set(t):continue
        if feedback('G 80655437 4',t)==(1,2) and feedback('G 8016513 5',t)==(1,1) and feedback('G 815164 3',t)==(0,0):names.append(t)
names.sort(); assert len(names)==375
mass={t:math.factorial(9-len(t)) for t in names};assert sum(mass.values())==400
H=[t for t in names if feedback('G 4860 2',t)==(0,1)];assert len(H)==129
hard=[t for t in H if feedback('R 25046',t)==feedback('R 25046',H[0])];assert len(hard)==45
pairs=[frozenset((H[i],H[j])) for i,j in [(0,8),(1,5),(1,11),(1,8),(2,4),(6,7),(7,11)]]
sig={t:(feedback('G 4860 2',t),feedback('R 25046',t) if t in H else None) for t in names}
data=json.loads((base/'inputs/endpoints.json').read_text());dag=json.loads((base/'cert/dag.json').read_text())
W=list(map(int,(ancestor/'p92/inputs/test-weights.txt').read_text().split()));assert len(W)==45 and sum(W)==10270
losses={}; edges=set()
# independently execute one target at a time; retain actual candidate set and fee inventory
for tag,(reported,root) in dag['roots'].items():
    c,mask=map(int,tag[1:].split('_'));assert c==reported
    wins=set(); total=0
    for t in names:
        n=root; cell=tuple(names); coins=6; paid={6,7,8,9}; price=None
        while True:
            if price is None and len({sig[x] for x in cell})==1 and not any(a<=set(cell) for a in pairs):price=6-coins
            act,*branches=dag['nodes'][n]
            if not branches:
                assert act.startswith('S ') and act[2:] in cell and coins>0 and price is not None
                if act[2:]==t:wins.add(t)
                total+=mass[t]*price;break
            w=len(act.split()[1]);coins-=1+(w in paid);paid.add(w);assert coins>0
            allowed={feedback(act,x) for x in cell};mapping={tuple(k):i for k,i in branches[0]}
            assert set(mapping)==allowed and len(mapping)==len(branches[0])
            r=feedback(act,t);cell=tuple(x for x in cell if feedback(act,x)==r);old=n;n=mapping[r];assert n<old
    miss=set(names)-wins; expected={t for i,t in enumerate(hard) if not mask>>i&1}
    assert miss==expected and total==c and 83*c+sum(W[hard.index(t)] for t in miss)==51181
    losses[tag]=miss
    if c==611:edges.add(tuple(sorted(hard.index(t) for t in miss)))
assert len(losses)==65
vuln={i for i,v in enumerate(W[:12]) if v==234};assert len(vuln)==8
allpairs=set(itertools.combinations(sorted(vuln),2))
assert len(edges)==25 and allpairs-edges=={(2,10),(7,11),(10,11)}
# Check every catalog's literal reply partition and two missing indices.
def question(k,w):
    return {137:'Y ',138:'L ',139:'R '}.get(k,'G ')+w+(f' {k-128}' if 128<k<137 else '')
catalog_pairs=set()
for row in (ancestor/'work/c611.tsv').read_text().splitlines():
    mask,k,w=row.split();mask=int(mask); parts=defaultdict(list)
    for i,t in enumerate(hard[:12]):parts[feedback(question(int(k),w),t)].append(i)
    chosen={i for i in range(12) if mask>>i&1};assert len(parts)==10 and all(len(chosen.intersection(v))==1 for v in parts.values())
    pair=tuple(sorted(set(range(12))-chosen));catalog_pairs.add(pair)
assert len(catalog_pairs)==54 and catalog_pairs&allpairs==edges
for key,x in data.items():
    p=1-Q(x['s']);total=Q(0);price=Q(0);miss=Counter();c611=Q(0);keys=set()
    for c,m,z,_ in x['tickets']:
        tag=f'Q{c}_{m}';assert tag not in keys;keys.add(tag)
        z=Q(z);assert z>0;total+=z;price+=c*z;c611+=(z if c==611 else 0)
        for t in losses[tag]:miss[t]+=z
    assert total==1 and max(miss.values())==1-p and all(miss[t]==1-p for t,w in zip(hard,W) if w>0)
    assert all(miss[t]<=1-p for t in names) and price==(40911+10270*p)/83 and c611==(price-585)/26
    print(key,p,price,c611,len(keys),sum(miss[t]==1-p for t in names))
    x['keys']=keys
assert len(data['minmiss']['keys']&data['maxmiss']['keys'])==30
print('physical trajectories',375*len(losses),'51 endpoint trees; 54 distinct catalog misses; 25 vulnerable edges')
# Independent complete root price support on inherited, previously independently audited inventory profiles.
cells={};roots={}
for row in (ancestor/'work/joint.tsv').read_text().splitlines():
    a,*v=row.split()
    if a=='cell':
        i,m,w=map(int,v[:3]);cells[i]=(m,w,[tuple(map(int,q.split(':'))) for q in v[3:]])
    else:roots[v[0]]=list(map(int,v[1:]))
assert len(cells)==853 and len(roots)==396
for q,ix in roots.items():
    g=defaultdict(int); k,s=q.split(':')
    for i,t in enumerate(hard):g[feedback(question(int(k),s),t)]|=1<<i
    assert sorted(g.values())==sorted(cells[i][0] for i in ix)
for label,x in data.items():
    T=[x['d']*w+v for w,v in zip(W,x['v'])];a=83*x['d'];B=51181*x['d']+x['b'];M=sum(T)
    assert min(T)>=0 and M==x['d']*10270+sum(x['v'])
    assert Q(x['s'])*sum(x['v'])==x['b']
    special={r.split()[0]:int(r.split()[3]) for r in (base/f'cert/{label}-clean.tsv').read_text().splitlines()[1:]}
    supplemental={int(r.split()[0]):int(r.split()[5]) for r in (base/f'cert/{label}-cells.tsv').read_text().splitlines()}
    minima={}; aggregate=[-1]*36
    for root,ix in roots.items():
        if root in special:
            minima[root]=585*a+M-special[root]
            for i in range(36):aggregate[i]=max(aggregate[i],special[root])
            continue
        if any(not cells[c][2] for c in ix):continue
        options=[]
        for cid in ix:
            m,w,opt=cells[cid];weights=sorted([T[i] for i in range(45) if m>>i&1],reverse=True)
            options.append([(e,min(sum(weights[:k]),supplemental[m]) if root in {'138:071','138:057'} and m in supplemental else sum(weights[:k])) for e,k in opt])
        # Calculate scalar minima directly without budget clipping.
        minima[root]=585*a+M+sum(min(a*e-h for e,h in z) for z in options)
        # Convolve at-most-budget vectors, taking max over every split.
        dp=[0]*36
        for z in options:
            dp=[max((dp[b-e]+h for e,h in z if b>=e and dp[b-e]>=0),default=-1) for b in range(36)]
        aggregate=[max(g,h) for g,h in zip(aggregate,dp)]
    actual={r.split()[0]:int(r.split()[1]) for r in (base/f'cert/{label}-planes.tsv').read_text().splitlines()}
    assert minima==actual and len(minima)==263 and min(minima.values())==B
    table=[(585+i,h,(585+i)*a+M-h-B) for i,h in enumerate(aggregate)]
    assert table==[tuple(map(int,r.split())) for r in (base/f'cert/{label}-joint.tsv').read_text().splitlines()]
    assert min(slack for _,_,slack in table)==0 and a*621-B>0
    print(label,'full integer plane',a,B,M,'263 roots; 36 cap prices','tail',a*621-B)
    assert (Q(B)-M*Q(x['s']))/a==(Q(51181)-10270*Q(x['s']))/83
assert Q(2179,2619)<Q(5,6)<Q(163,195)
assert (Q(40911)+10270*Q(5,6))/83==Q(148408,249)
# two mandatory miss conditional law
s=Q(1,6);h=Q(211,498);assert 1-s/(1-h)==Q(204,287);assert 1-s/(1-h)+h/(4*(1-h))==Q(1027,1148)
print('exact endpoints, separating global tilts and conditional compensation verified')
