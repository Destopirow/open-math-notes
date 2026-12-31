import itertools,random,json
from pathlib import Path
from collections import Counter
def runs(seq):
    result=[]; length=0
    for bit in tuple(seq)+(False,):
        if bit:length+=1
        elif length:result.append(length);length=0
    return tuple(sorted(result))
def signature(seq):
    return runs(seq),next((i for i,b in enumerate(reversed(seq)) if not b),len(seq))
def fuse(l,r):
    h,a=l;k,b=r
    z=Counter(h)+Counter(k)
    if a and b:
        z[a]-=1;z[b]-=1;z[a+b]+=1
    return tuple(sorted(z.elements()))
def recover(h,n=8):
    return tuple(sum(max(0,x-k+1) for x in h)for k in range(n,0,-1))
def raw(t,q):
    return tuple(sum(q[i:i+length] in t for i in range(len(q)-length+1)) for length in range(len(q),1,-1))
def edges(t,q):
    return tuple(q[i:i+2] in t for i in range(len(q)-1))
vectors=list(itertools.product((False,True),repeat=4))
states={signature(v)for v in vectors}
assert len(states)==12 and Counter(a for h,a in states)=={0:5,1:3,2:2,3:1,4:1}
assert len({runs(v) for v in itertools.product((False,True),repeat=8)})==30
probe=[((0,0,0,0)),((1,0,0,0))]
assert len({tuple(fuse(s,signature(p[::-1])) for p in probe)for s in states})==12
for l,r in itertools.product(vectors,repeat=2):
    hist=fuse(signature(l),signature(r[::-1]))
    assert hist==runs(l+r)
    assert recover(hist)==tuple(sum(all((l+r)[i:i+k]) for i in range(9-k))for k in range(8,0,-1))
# raw boards are six actual inherited cells, with 9 absent and unique target digits.
boards=[]
for row in Path('wide11.ask').read_text().splitlines():
    x=row.split(); boards.append(x[2::2])
assert len(boards)==6
rng=random.Random(1401); tests=0; minimal=0
for T in boards:
    assert all('9' not in t and len(set(t))==len(t) for t in T)
    for t in T:
        for d in '0123456789':
            prev=set();succ=set()
            if d in t:
                j=t.index(d)
                if j:prev.add(t[j-1])
                if j+1<len(t):succ.add(t[j+1])
            # Compare raw probe to half state's coarsening on every synthetic sampled half.
            m={};n={}
            for prefix in ['9999','0000','1234','4321','9876',t[:4],t[-4:]]:
                q=prefix+d; h,a=signature(edges(t,q)); key=(h,a if succ else 0)
                trials=[raw(t,q+'9999')]+[raw(t,q+e+'999')for e in sorted(succ)]
                trials=tuple(trials)
                assert m.setdefault(key,trials)==trials and n.setdefault(trials,key)==key
                minimal+=1
            m={};n={}
            for suffix in ['9999','0000','1234','4321','9876',t[:4],t[-4:]]:
                q=d+suffix; h,b=signature(edges(t,q)[::-1]);key=(h,b if prev else 0)
                trials=[raw(t,'9999'+q)]+[raw(t,'999'+e+q)for e in sorted(prev)]
                trials=tuple(trials)
                assert m.setdefault(key,trials)==trials and n.setdefault(trials,key)==key
                minimal+=1
    questions=['999999999','000000000','012345678','876543210']+[''.join(rng.choices('0123456789',k=9))for _ in range(50)]
    for q in questions:
        for t in T:
            assert recover(fuse(signature(edges(t,q[:5])),signature(edges(t,q[4:])[::-1])))==raw(t,q)
            tests+=1
    # Verify upper bound by counting directed walks on active graph independently.
    G={d:{e for e in '0123456789' if any(d+e in t for t in T)}for d in '0123456789'}
    x={d:1 for d in G}; A=[sum(x.values())]
    for _ in range(8):
        x={d:sum(x[e] for e in G[d])for d in G};A.append(sum(x.values()))
    B=[1,1+A[1],1+2*A[1]+A[2],1+3*A[1]+A[1]**2+2*A[2]+A[3]]
    c=[B[3],B[2],B[1],1,1]
    print('board',len(T),'walk bound',sum(c[k]*c[l]*A[k+l]for k in range(5)for l in range(5)))
print('independent: 256 joins, 12 state distinguishing probes, 30 shapes;',tests,'raw comparisons;',minimal,'actual per-name half probe tests')
