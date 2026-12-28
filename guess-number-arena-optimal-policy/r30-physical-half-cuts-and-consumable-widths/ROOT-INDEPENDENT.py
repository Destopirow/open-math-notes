from pathlib import Path
import json,itertools,collections,math
def read(p):return json.loads(Path(p).read_text())
def w(t):return math.factorial(9-len(t))
def obs(mode,q,c,t):
    if mode=='Y':return (sum(d in t for d in q),)
    if mode=='G':
        a=[int(i<len(t) and d==t[i]) for i,d in enumerate(q)]
        return (sum(a),) if len(q)==1 else (sum(a[:c]),sum(a[c:]))
    if mode=='R':return tuple(sum(q[i:i+l] in t for i in range(len(q)+1-l)) for l in range(len(q),1,-1))
    assert mode=='L'
    v=[0]*(len(t)+1)
    for d in q:
        n=[0]
        for j,e in enumerate(t):n.append(max(n[-1],v[j+1],v[j]+(d==e)))
        v=n
    return (v[-1],)
def decode(k):return ({137:'Y',138:'L',139:'R'}.get(k,'G'),k-128 if k<137 else 0)
def ans(k,q,t):
    m,c=decode(k);return obs(m,q,c,t)
def calc(C,b,mask,P):
    if P is None:
        h=max(map(w,C));s=(b+1)*h-sum(map(w,C))
        if s>0:return (s,1,len(C)-1,0)
        # At exhausted balance membership and pairwise order uniquely recover each target.
        # Queries remain legal after expiry; repeated width one consumes remaining balance.
        return (0,0,0,len(C))
    k,q,pairs=P;m,c=decode(k)
    assert 1<=len(q)<=9 and q.isascii() and q.isdigit() and (m!='G' or (1<=c<len(q) if len(q)>1 else c==0))
    fee=1+(len(q) in mask);assert b>=fee;cells=collections.defaultdict(list)
    for t in C:cells[ans(k,q,t)].append(t)
    mapping={}
    for rep,child in pairs:
        assert rep in C
        a=ans(k,q,rep);assert a not in mapping;mapping[a]=child
    vs=[calc(T,b-fee,mask|{len(q)},mapping.get(a)) for a,T in cells.items()]
    return tuple(map(sum,zip(*vs)))
parents=[1507,817,865,7329];A=[z for n in parents for z in read(f'inputs/shell-{n}.json')];R=[z for n in parents for z in read(f'certificates/shell-{n}.json')];B=read('inputs/B2-four.json')
tree={}
for i,z in enumerate(A+B):
    p=tree;b=10;mask=set()
    for m,q,c,r in z['transcript']:
        act=(m,q,c);assert p.setdefault('a',act)==act
        p=p.setdefault(tuple(r),{});b-=1+(len(q) in mask);mask.add(len(q))
    assert not p and b==(7 if i<len(A) else 4)
    if 'M' in z:assert sum(1<<x for x in mask)==z['M']
    p['end']=i
paths=collections.defaultdict(set);n=W=0
for L in range(10):
    for t in itertools.permutations('0123456789'.replace(str(L),''),L):
        t=''.join(t);n+=1;W+=w(t);p=tree
        while p:
            if 'end' in p:paths[p['end']].add(t);break
            p=p.get(obs(*p['a'],t))
assert (n,W)==(986410,3628800)
for i,z in enumerate(A+B):assert paths[i]==set(z['C']) and len(paths[i])==len(z['C'])
assert sum(len(paths[i]) for i in range(len(A)))==10518 and sum(len(paths[i]) for i in range(len(A),len(A)+len(B)))==146
old=read('public-r28/records/joint.json');patch=read('public-r29/five-replacements.json')
F={(p['n'],v['y']):v['v'] for p in old['parents'] for v in p['children']}
for p in patch:F[(p['parent'],p['y'])]+=p['value']-p['prior']
gains=collections.Counter();oldsum=newsum=changed=0;counts=[0,0,0];names=mass=deficit=0
for i,(z,r) in enumerate(zip(A,R)):
    C=sorted(paths[i]);M={j for j in range(1,10) if z['M']>>j&1}
    floor=F[(z['parent'],z['y'])];assert floor==z['floor'];s=calc(C,7,M,z['plan']);assert s[0]==z['seedScore']
    if r['plan'] is None:continue
    v=calc(C,7,M,r['plan']);assert list(v)==r['sv'] and v[0]>floor
    oldsum+=floor;newsum+=v[0];deficit+=floor-s[0];gains[z['parent']]+=v[0]-floor;changed+=1;names+=len(C);mass+=sum(map(w,C));counts=[x+y for x,y in zip(counts,v[1:])]
assert (oldsum,newsum,changed,names,mass,deficit,counts)==(27801,27971,23,9063,9508,58,[9026,6,31])
assert dict(gains)=={1507:30,817:5,865:11,7329:124}
print('Independent physical route',n,W,len(A),len(B),'10518+146 distinct named supports')
print('Independent replay',oldsum,newsum,changed,names,mass,deficit,counts,dict(gains))
C=read('physical-133.json')['C'];P=read('certificates/paid.json');L=read('certificates/paid-lower.json')
for z,v in zip(P,L):
    T=C
    for k,q,y in z['prefix']:
        def encoded(t):
            a=ans(k,q,t)
            if k==139:return int(''.join(map(str,a)) or '0')
            if k in (137,138) or len(q)==1:return a[0]
            return a[0]*10+a[1]
        T=[t for t in T if encoded(t)==y]
    assert len(T)==z['n'] and sum(map(w,T))==z['weight']
    score=calc(T,5,{i for i in range(10) if 992>>i&1},v['plan'])
    assert list(score)==v['signed'];print('Coupon-free witness',len(T),score)
