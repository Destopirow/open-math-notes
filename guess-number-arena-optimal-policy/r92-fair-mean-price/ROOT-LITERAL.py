import json, itertools, math
from fractions import Fraction as F
from functools import lru_cache
from pathlib import Path as P
from collections import defaultdict, Counter
J=lambda p:json.loads(P(p).read_text())
@lru_cache(None)
def reply(q,t):
    mode,w,*rest=q.split()
    if mode=='G':
        eq=[int(a==b) for a,b in zip(w,t)]
        k=int(rest[0]) if rest else len(w)
        return (sum(eq[:k]),sum(eq[k:])) if rest else (sum(eq),)
    if mode=='Y':return (sum(c in t for c in w),)
    if mode=='R':return tuple(sum(w[i:i+k] in t for i in range(len(w)-k+1)) for k in range(len(w),1,-1))
    assert mode=='L'
    dp=[0]*(len(t)+1)
    for a in w:
        n=[0]
        for j,b in enumerate(t):n.append(dp[j]+1 if a==b else max(n[-1],dp[j+1]))
        dp=n
    return (dp[-1],)
names=[]
for n in range(6,10):
    for p in itertools.permutations('0123456789'.replace(str(n),''),n):
        if not set('034568')<=set(p):continue
        t=''.join(p)
        if all(reply(q,t)==r for q,r in [('G 80655437 4',(1,2)),('G 8016513 5',(1,1)),('G 815164 3',(0,0))]):names.append(t)
names.sort(); mass={t:math.factorial(9-len(t)) for t in names}; H=[t for t in names if reply('G 4860 2',t)==(0,1)]
assert len(names)==375 and len(H)==129 and sum(mass.values())==400
signal={t:(reply('G 4860 2',t),reply('R 25046',t) if t in H else ()) for t in names}
pairs=[{H[i],H[j]} for i,j in [(0,8),(1,5),(1,11),(1,8),(2,4),(6,7),(7,11)]]
hard=sorted(t for t in H if reply('R 25046',t)==reply('R 25046',H[0]))
assert len(hard)==45
d=J('cert/full-dag.json')
def simulate(idx,miss=None):
    results={}; terminals=[]
    stack=[(idx,names,6,{6,7,8,9},None)]
    while stack:
        i,cell,balance,used,price=stack.pop()
        if price is None and len({signal[t] for t in cell})==1 and all(not p.issubset(cell) for p in pairs):price=6-balance
        act,*branches=d['nodes'][i]
        if not branches:
            assert act.startswith('S ') and balance>0 and price is not None
            chosen=act[2:]
            if miss is not None:
                candidates=set(cell)-miss
                assert len(candidates)==1
                chosen=candidates.pop()
            assert chosen in cell
            terminals.append(tuple(cell))
            for t in cell:
                assert t not in results
                results[t]=(price,t==chosen)
            continue
        groups=defaultdict(list)
        for t in cell:groups[reply(act,t)].append(t)
        width=len(act.split()[1]);fee=1+(width in used)
        assert balance-fee>=1
        ex={tuple(key):k for key,k in branches[0]}
        assert set(ex)==set(groups) and len(ex)==len(branches[0])
        for r,k in ex.items():assert k<i;stack.append((k,groups[r],balance-fee,used|{width},price))
    assert set(results)==set(names)
    return sum(mass[t]*v[0] for t,v in results.items()),{t for t,v in results.items() if not v[1]},terminals

data=J('inputs/two.json');W=list(map(int,P('inputs/test-weights.txt').read_text().split()));wm=dict(zip(hard,W))
miss=Counter();dist=Counter();sumcost=F(0);total=F(0);n=0
assert len(W)==45 and sum(W)==10270 and min(W)>=0
for j,(w,C,mask,raw) in enumerate(data['tickets']):
    w=F(w);assert w>0;pr,idx=d['roots'][f'T{j:02d}']
    x,b,t=simulate(idx);assert x==C==pr
    assert b=={a for i,a in enumerate(hard) if not (int(mask)>>i&1)}
    assert 83*C+sum(wm.get(a,0) for a in b)==51181
    for a in b:miss[a]+=w
    dist[C]+=w;sumcost+=w*C;total+=w;n+=1
assert n==42 and total==1 and sumcost==F(148408,249)
assert max(miss.values())==F(1,6) and all(miss[a]<=F(1,6) for a in names)
assert all(miss[a]==F(1,6) for a in hard if wm[a]>0)
assert dist=={585:F(287,498),611:F(211,498)}
print('independent full physical literal',375*n,'floor',1-max(miss.values()),'mean',sumcost,'tight',sum(miss[a]==F(1,6) for a in names),'weights',dict(dist))
# Independently enumerate all fresh question partitions, group only within width.
def bits(mask):return [i for i in range(45) if mask>>i&1]
def qfrom(s):
    k,word=s.split(':');k=int(k)
    if k==137:return 'Y '+word
    if k==138:return 'L '+word
    if k==139:return 'R '+word
    return 'G '+word+(f' {k-128}' if k>128 else '')
def part(q):
    m=defaultdict(int)
    for i,t in enumerate(hard):m[reply(q,t)]|=1<<i
    return tuple(sorted(m.values()))
edges=[sum(1<<hard.index(a) for a in e) for e in pairs]
def dirty(m):return any(m&e==e for e in edges)
def toll(m):return sum(mass[hard[i]] for i in bits(m))
banks={}
for width in (1,2,3):
    s=set()
    for word in map(''.join,itertools.product('0123456789',repeat=width)):
        qs=['Y '+word,'L '+word,'R '+word]+(['G '+word] if width==1 else ['G '+word+f' {i}' for i in range(1,width)])
        for q in qs:s.add(part(q))
    banks[width]=s
cells={};roots={}
for line in P('cert/joint.tsv').read_text().splitlines():
    tokens=line.split()
    if tokens[0]=='cell':
        cells[int(tokens[1])]=(int(tokens[2]),int(tokens[3]),[(int(t.split(':')[0]),int(t.split(':')[1])) for t in tokens[4:]])
    else:roots[tokens[1]]=list(map(int,tokens[2:]))
for width in (1,2,3):
    pp={tuple(sorted(cells[i][0] for i in ids)) for q,ids in roots.items() if len(q.split(':')[1])==width}
    filtered={p for p in banks[width] if sum(toll(m) for m in p if dirty(m))<=35}
    assert pp==filtered
    print('fresh independent width',width,'bank',len(banks[width]),'valid',len(filtered))
for q,ids in roots.items():
    assert part(qfrom(q))==tuple(sorted(cells[i][0] for i in ids))
assert len(cells)==853 and len(roots)==396
# Independently use min-plus price separability on frozen upper profiles.
special={'138:187':7644,'138:314':7644,'138:413':6916,'139:514':7644}
extra={29592358285895:3042,5592009670688:3432,8375387488672:3744,26808984535040:2574}
slacks={}; eq={}
for q,ids in roots.items():
    if q in special:
        slacks[q]=83*585+sum(W)-special[q]-51181; eq[q]={585} if slacks[q]==0 else set();continue
    v=83*585;prices={585}
    for cid in ids:
        m,width,options=cells[cid]
        if not options:break
        ww=sorted([W[i] for i in bits(m)],reverse=True);vals=[]
        for e,k in options:
            hi=sum(ww[:k])
            if q in ('138:071','138:057') and m in extra:hi=min(hi,extra[m])
            vals.append((83*e+sum(ww)-hi,e))
        low=min(t[0] for t in vals);v+=low;prices={p+e for p in prices for l,e in vals if l==low}
    else:slacks[q]=v-51181;eq[q]=prices if v==51181 else set()
assert min(slacks.values())==0
assert {q:v for q,v in eq.items() if v}=={'129:02':{611},'129:020':{611},'138:187':{585},'138:314':{585},'139:514':{585}}
assert (F(51181)-F(sum(W),6))/83==sumcost
print('independent 396 third partitions, 853 stock cells, 263 finite support sums, exact dual',sumcost)
