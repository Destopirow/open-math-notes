import json, itertools, math, collections, hashlib
from pathlib import Path
def load(s): return json.loads(Path(s).read_text())
def wt(t): return math.factorial(9-len(t))
def obs(k,q,c,t):
    if k=='Y': return (sum(d in t for d in q),)
    if k=='G':
        a=[int(i<len(t) and t[i]==d) for i,d in enumerate(q)]
        return (sum(a),) if len(q)==1 else (sum(a[:c]),sum(a[c:]))
    if k=='R': return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
    assert k=='L'
    D=[0]*(len(t)+1)
    for d in q:
        E=[0]
        for j,e in enumerate(t): E.append(max(E[-1],D[j+1],D[j]+(d==e)))
        D=E
    return (D[-1],)
def score(C,z,b,mask):
    if isinstance(z,str):
        if z=='Z':
            # At zero balance, yellow individually and pairwise LCS determine every distinct-digit string.
            # For any prior used mask, repeated 9-width eventually exhausts the balance.
            for t in C:
                letters=[d for d in '0123456789' if obs('Y',d,0,t)==(1,)]
                rank={d:0 for d in letters}
                for a,c in itertools.combinations(letters,2):
                    rank[c if obs('L',a+c,0,t)==(2,) else a]+=1
                assert ''.join(sorted(letters,key=rank.get))==t
            return 0,collections.Counter({0:len(C)})
        assert z.startswith('S') and z[1:] in C
        vals={t:b if t==z[1:] else -1 for t in C}
        return sum(wt(t)*v for t,v in vals.items()),collections.Counter(vals.values())
    a,pairs=z;k,q,c=a;assert 1<=len(q)<=9 and q.isascii() and q.isdigit()
    assert (1<=c<len(q)) if k=='G' and len(q)>1 else c==0
    fee=1+(len(q) in mask); nb=max(b-fee,0); cells=collections.defaultdict(list)
    for t in C:cells[obs(*a,t)].append(t)
    keys=[tuple(key) for key,_ in pairs];assert len(set(keys))==len(keys) and set(keys)==set(cells)
    signed=0;h=collections.Counter()
    for key,node in pairs:
        v,x=score(cells[tuple(key)],node,nb,mask|{len(q)});signed+=v;h.update(x)
    return signed,h
A={x['j']:x for x in load('physical-25.json')}
assert len(A)==25
trie={}
for j,v in A.items():
    cur=trie; used=set();b=10
    for k,q,c,r in v['transcript']:
        assert cur.setdefault('act',(k,q,c))==(k,q,c)
        cur=cur.setdefault(tuple(r),{}); b-=1+(len(q) in used);used.add(len(q))
    assert not cur and b==4 and used==set(range(4,10));cur['leaf']=j
paths=collections.defaultdict(set);mass=total=0
for k in range(10):
    for n in itertools.permutations('0123456789'.replace(str(k),''),k):
        t=''.join(n);total+=1;mass+=wt(t);node=trie
        while node:
            if 'leaf' in node: paths[node['leaf']].add(t);break
            node=node.get(obs(*node['act'],t))
assert (total,mass)==(986410,3628800)
for j,v in A.items():assert paths[j]==set(v['C'])
assert sum(map(len,paths.values()))==910
print('Physical 25 histories:',total,mass,910,sum(wt(t) for C in paths.values() for t in C),flush=True)
P=load('policies.json');changed=set();delta=0;counts=collections.Counter();m=0
base={r[0]:r[3] for r in load('baseline.json')['rows']}
assert all(v['old']==base[int(k)] for k,v in P.items())
for k,v in P.items():
    j=int(k);C=set(v['weights']);assert C==paths[j] and v['transcript']==A[j]['transcript']
    assert all(w==wt(t) for t,w in v['weights'].items())
    s,h=score(C,v['policy'],4,set(range(4,10)));assert s==v['value']
    print('Policy',j,len(C),v['old'],s,dict(h),flush=True)
    if s>v['old']:
        assert not changed&C;changed|=C;delta+=s-v['old'];counts.update(h)
assert len(changed)==146 and delta==9 and sum(map(wt,changed))==177
# Four entire ancestor prefixes, not only current R29 replacement cells:
roots={tuple((k,q,c,tuple(r)) for k,q,c,r in v) for v in load('ancestor-prefixes.json')}
assert len(roots)==4
for t in changed:
    assert all(not all(obs(k,q,c,t)==r for k,q,c,r in a) for a in roots)
print('Delta',delta,'changed',len(changed),'mass',sum(map(wt,changed)),dict(counts),'ancestor disjoint',len(roots),flush=True)
def paid_slots(z,b=4,mask=frozenset(range(4,10))):
    if isinstance(z,str):return set()
    a,ch=z;w=len(a[1]);fee=1+(w in mask)
    out={tuple(a)} if fee==2 and b>=3 else set()
    for _,v in ch:out|=paid_slots(v,max(0,b-fee),mask|{w})
    return out
for r in load('portfolio.json'):
    used=set().union(*(paid_slots(z) for z in r['policies'].values()))
    assert len(used)==r['limit']==len({a[1] for a in used}) and used=={tuple(a) for a in r['queries']}
    x=sum(score(set(P[j]['weights']),z,4,set(range(4,10)))[0] for j,z in r['policies'].items())
    assert x==r['score'];print('portfolio lower',r['limit'],x)
for r in load('risk-proof.json')['policies']:
    x,h=score(set(P['5721']['weights']),r['tree'],4,set(range(4,10)))
    assert x==r['gross']-r['errors'];print('risk lower',r['gross'],r['errors'],x)
