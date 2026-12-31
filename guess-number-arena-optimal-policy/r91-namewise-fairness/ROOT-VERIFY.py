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
hard=J('p86/cert/frontier.json')['hard']
assert len(hard)==45
d=J('cert/trees-dag.json')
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
records={}
for name,(price,i) in d['roots'].items():
    x,b,t=simulate(i);assert x==price;records[name]=(x,b,t)
print('independent DP primitive and tree replay',len(records)*375)
weights=J('inputs/primal585.json')
floors=Counter(); total=0
for name,(price,bad,_) in records.items():
    if not name.startswith('A'):continue
    wt=F(weights[int(name[1:])][0]);total+=wt; assert price==585
    for t in bad:floors[t]+=wt
assert total==1 and 1-max(floors.values())==F(12682,17563)
print('585 primal',1-max(floors.values()),'tight',sum(v==max(floors.values()) for v in floors.values()))
K=J('inputs/mix.json')['names'];n=0
for b in J('inputs/mix.json')['benchmarks']:
    ww=dict(zip(K,map(F,b['w'])));a=F(b['a']);dual=F(b['b']); assert a>=0 and min(ww.values())>=0
    bd=min(a*x+sum(sum(ww.get(t,0) for t in group)-max(ww.get(t,0) for t in group) for group in terms) for x,_,terms in records.values())
    assert bd==dual
    m=Counter();total=0;cost=0
    for w,root,mask in b['y']:
        w=F(w);wanted={t for j,t in enumerate(K) if int(mask)>>j&1};x,actual,_=simulate(d['roots'][root][1],wanted);assert actual==wanted
        for t in wanted:m[t]+=w
        total+=w;cost+=w*x;n+=1
    assert total==1 and cost==F(b['cost']) and 1-max(m.values())==F(b['floor'])
    if b['mode']=='floor':assert cost==dual-F(b['B'])*sum(ww.values())
    else:assert max(m.values())==dual-a*cost
    print(b['mode'],cost,1-max(m.values()),'palette exact dual',dual)
assert n==129
print('independent retarget paths',n*375)
pairs2=[(0,1),(2,4),(3,5),(6,7),(8,11),(9,10)]
for i,j in pairs2:
    cost,bad,_=records['M'+str((1<<i)|(1<<j))]
    assert cost==611 and bad=={hard[i],hard[j]}
assert sorted(sum([list(x) for x in pairs2],[]))==list(range(12))
print('611 six-ticket guarantee verified')
