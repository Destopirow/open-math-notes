"""Independent exact price, LCS shape census and refinements.
Uses bit-vector LCS, direct axis transfer and rational prefix envelopes.
Full green maxima independently cold-reproduced by supplied exhaustive engine.
"""
import numpy as np, json, itertools as it, math
from pathlib import Path
from functools import lru_cache
from fractions import Fraction as F
from collections import Counter, defaultdict
names=json.loads(Path('inputs/names.json').read_text())
cert=json.loads(Path('cert/exclusions.json').read_text())
D=np.array([[int(c) for c in s[:7]] for s in names],np.int8)
heavy=np.array([len(s)==7 for s in names])
R=(0,2,4,6,9,12,16,20,25,30)
@lru_cache(None)
def capacity(b,spent):
    if b<1:return 1
    return max([1]+[R[w]*capacity(b-(1+(w in spent)),spent|{w}) for w in range(1,10) if b>=1+(w in spent)])
@lru_cache(None)
def lines(b,spent):
    caps=[capacity(i,spent) for i in range(b)]
    # Include all intersections of reward curves, independently construct exact breakpoints.
    def curve(t):return [(F(t*(b-d)),F(-1,c)) for d,c in enumerate(caps)]+[(F(0),F(0))]
    cs=[curve(t) for t in (1,2)]
    pts={F(0)}
    for c in cs:
        for (x,y),(z,v) in it.combinations(c,2):
            if y!=v and (z-x)/(y-v)>=0:pts.add((z-x)/(y-v))
    result=[]
    for a in pts:
        x,y=[max(v+a*m for v,m in c) for c in cs];d=math.lcm(a.denominator,x.denominator,y.denominator)
        result.append((int(a*d),int(x*d),int(y*d),d))
    return result
base=frozenset({8,9});fs={w:lines(6-(1+(w in base)),base|{w}) for w in range(1,10)}
@lru_cache(None)
def one(n,h):
    p=min((a+x*n+y*h)//d for a,x,y,d in lines(6,base))
    q=sum(min(n+2*h,c+min(c,h)) for c in [capacity(i,base) for i in range(6)])
    return min(p,q,*[(p*n+q*h+C)//10 for p,q,C in [(19,43,29978),(25,54,13583)]])
# Independent actual target substring supplies and run-type arities for red.
freq={}
for k in range(1,8):
    c=[Counter(),Counter()]
    for t,h in zip(names,heavy):
        c[int(h)].update(t[i:i+k] for i in range(len(t)-k+1))
    freq[k]=tuple(max(x.values()) for x in c)
def red_runs(w):
    out=set()
    for bits in it.product((0,1),repeat=w-1):
        runs=[];n=0
        for bit in (*bits,0):
            if bit:n+=1
            elif n:runs.append(n);n=0
        out.add(tuple(sorted(runs)))
    return [max(r,default=0)+1 for r in out]
assert [len(red_runs(w)) for w in range(1,10)]==[1,2,3,5,7,11,15,22,30]
def plane(w,n,h,r,p,q):
    return min((r*10*a+n*max(0,10*x-p*d)+h*max(0,10*y-q*d))//d for a,x,y,d in fs[w])
for p,q,den,C in cert['two_prices']:
    mx=0
    for w in range(1,10):
        Y=plane(w,7026,303,min(4,w+1),p,q)
        L=plane(w,7026,303,w+1,p,q)
        runs=red_runs(w)
        if w>=8:red=plane(w,7026,303,len(runs),p,q)
        else:
            vals=[]
            for mask in range(1<<max(0,w-1)):
                stops=[1]+[k for k in range(2,w+1) if mask>>(k-2)&1]+[w+1]
                v=0
                for a,z in zip(stops,stops[1:]):
                    r=sum(a<=s<z for s in runs)
                    if not r:continue
                    n,h=(7026,303) if a==1 else (min(7026,(w-a+1)*freq[a][0]),min(303,(w-a+1)*freq[a][1]))
                    v+=plane(w,n,h,r,p,q)
                vals.append(v)
            red=min(vals)
        green=140 if w<=7 else plane(w,7026,303,R[w],p,q)
        assert [Y,L,red,green]==cert['by_mode'][str(p)][str(w)],(p,w,Y,L,red,green)
        mx=max(mx,Y,L,red,green)
    assert C==max(mx,max(int(s.split()[-1]) for s in Path(f'cert/green-{p}.txt').read_text().splitlines()))
print('independent capacities, red runs, all non-green prices; binary',min((7026*p+303*q+2*C)//den for p,q,den,C in cert['two_prices']))
# Independent bitset LCS on each projection.
def lcs(q,t):
    mask={x:sum(1<<i for i,y in enumerate(t) if y==x) for x in set(t)}
    s=0
    for x in q:
        v=s|mask.get(x,0);s=v & ~(v-((s<<1)|1))
    return s.bit_count()
def census(k):
    alphabet=tuple(range(k));projs=[p for j in range(k+1) for p in it.permutations(alphabet,j)]
    shapes={}
    for w in (8,9):
        for q in it.product(alphabet,repeat=w):
            if len(set(q))!=k:continue
            key=tuple(lcs(q,t) for t in projs)
            if key not in shapes:shapes[key]=[0,0,q]
            shapes[key][w-8]+=1
    return projs,shapes
# Exact match count histogram by transfer along each axis (no inclusion-exclusion).
cache={}
def hist(ix,start,k):
    key=(ix.tobytes(),start,k)
    if key in cache:return cache[key]
    dig=D[ix,start:start+k].astype(np.int32)
    z=dig@(10**np.arange(k-1,-1,-1,dtype=np.int32))
    out=[]
    for typ in (False,True):
        f=np.bincount(z[heavy[ix]==typ],minlength=10**k).reshape((10,)*k).astype(np.int32)
        acc=[f]
        for axis in range(k):
            nxt=[np.zeros_like(f) for _ in range(len(acc)+1)]
            for j,a in enumerate(acc):
                nxt[j]+=a.sum(axis=axis,keepdims=True,dtype=np.int32)-a
                nxt[j+1]+=a
            acc=nxt
        out.append(np.stack(acc))
    cache[key]=out
    return out
def margin(ix):
    s=np.count_nonzero(~heavy[ix]);h=len(ix)-s
    V=[]
    other=[0,2,3,4,5,7,11,15,22,30]
    for w in range(1,10):
        f=fs[w];cap=lambda r:min((r*a+s*x+h*y)//d for a,x,y,d in f)
        v=cap(other[w])
        for c in range(1,w):
            u=cap((c+1)*(w-c+1))
            if w<=7:
                for start,k,rest in ((0,c,w-c),(c,w-c,c)):
                    if k>4:continue
                    N,H=hist(ix,start,k)
                    Z=np.minimum.reduce([((rest+1)*a+N*x+H*y)//d for a,x,y,d in f])
                    u=min(u,int(Z.sum(axis=0).max()))
            v=max(v,u)
        V.append(v)
    return max(V),V
def rc(ix,w):
    s=np.count_nonzero(~heavy[ix]);h=len(ix)-s;forms=fs[w]
    un=lambda r:min((r*a+s*x+h*y)//d for a,x,y,d in forms)
    if w>=8:return max(un(w+1),un(R[w]))
    runs=red_runs(w);red=un(len(runs))
    for k in range(3,w+1):
        z=[Counter(),Counter()]
        for i in ix:
            t=names[i];z[int(heavy[i])].update(t[j:j+k] for j in range(len(t)-k+1))
        n,H=[min(a,(w-k+1)*max(v.values(),default=0)) for a,v in zip((s,h),z)]
        r=sum(a>=k for a in runs)
        if not r:continue
        for a,x,y,d in forms:
            for aa,xx,yy,dd in forms:
                v=F((len(runs)-r)*a+s*x+h*y,d)+F(r*aa,dd)+n*max(F(0),F(xx,dd)-F(x,d))+H*max(F(0),F(yy,dd)-F(y,d))
                red=min(red,v.numerator//v.denominator)
    return max(red,un(w+1))
initial=[];bounds={};maxima=[];total=0
for k in (1,2,3):
    projs,shapes=census(k);assert len(shapes)==[0,1,3,40][k]
    cnt=[sum(z[j] for z in shapes.values())*math.comb(10,k) for j in (0,1)]
    assert cnt==[cert['support'][str(k)][f'width{w}'] for w in (8,9)]
    total+=sum(cnt);best=0
    for ab in it.combinations('0123456789',k):
        mp={a:i for i,a in enumerate(ab)};pidx={p:i for i,p in enumerate(projs)}
        p=np.array([pidx[tuple(mp[c] for c in t if c in mp)] for t in names]);mass=np.array([np.bincount(p[~heavy],minlength=len(projs)),np.bincount(p[heavy],minlength=len(projs))])
        for sig,(c8,c9,q) in shapes.items():
            counts=np.array([[sum(mass[t,i] for i,l in enumerate(sig) if l==j) for t in (0,1)] for j in range(k+1)])
            u=sum(one(int(n),int(h)) for n,h in counts if n+h)
            s=''.join(ab);word=''.join('abc'[z] for z in q)
            if u>=21980:
                initial.append([s,word,c8,c9,u]);v=[]
                expected=[r for r in cert['refinement'] if r[0]==s and r[1]==word]
                assert len(expected)==1,(s,word)
                exp=expected[0]
                for j,(n,h) in enumerate(counts):
                    if n+h==0:continue
                    ix=np.flatnonzero(np.array(sig)[p]==j)
                    m,V=margin(ix);detail=exp[6][len(v)]
                    assert list(map(int,V))==detail['marginal'],(s,word,j,V,detail)
                    val=min(m,one(int(n),int(h)))
                    if s=='058':
                        lab=j if word=='aaaaaabc' else 4-j
                        assert set(ix)=={i for i,t in enumerate(names) if lcs('058',t)==lab}
                        g=max(int(x.split()[-1]) for x in Path(f'cert/058-{lab}.txt').read_text().splitlines())
                        ng=[rc(ix,w) for w in range(1,10)]
                        assert ng==detail['other'] and g==detail['green']
                        val=min(val,max([g]+ng))
                    v.append(val)
                assert v==exp[5],(s,word,v,exp[5])
                u=min(u,sum(v))
            assert u<21980,(s,word,u)
            best=max(best,u)
    assert best==cert['support'][str(k)]['upper'];maxima.append(best)
    print('support',k,'shapes',len(shapes),'spells',cnt,'upper',best,flush=True)
assert sorted(initial)==sorted(cert['initial_exceptions']) and total==2907920
print('independent full LCS shape enumeration, 13 refined exceptions and exact type supply bounds',total,maxima)
# Independent direct evaluation of every reported joint maximum, plus every
# width-1/2/3 green spelling in all five conditioned price tables.
labels=np.array([lcs('058',t) for t in names])
assert Counter(labels)=={1:len(np.flatnonzero(labels==1)),2:len(np.flatnonzero(labels==2)),3:len(np.flatnonzero(labels==3))}
num=grid=0
for w in range(1,8):
    Ns=np.arange(7027,dtype=np.int64)[:,None];Hs=np.arange(304,dtype=np.int64)[None,:]
    K=np.minimum.reduce([(a+Ns*x+Hs*y)//d for a,x,y,d in fs[w]])
    for tag,p,q,lab in [('green-19',19,43,0),('green-25',25,54,0),('058-1',0,0,1),('058-2',0,0,2),('058-3',0,0,3)]:
        ix=np.flatnonzero(labels==lab) if lab else np.arange(len(names))
        R0=D[ix,:w];H0=heavy[ix]
        cost=K if lab else np.maximum.accumulate(np.maximum.accumulate(10*K-p*Ns-q*Hs,axis=0),axis=1)
        def val(c,spell):
            query=np.array(list(map(int,str(spell).zfill(w))),np.int8)
            eq=R0==query;Y=eq[:,:c].sum(axis=1)*(w-c+1)+eq[:,c:].sum(axis=1);sz=(c+1)*(w-c+1)
            a=np.bincount(Y[~H0],minlength=sz);b=np.bincount(Y[H0],minlength=sz)
            return int(cost[a,b].sum())
        for row in Path('cert',tag+'.txt').read_text().splitlines():
            ww,c,i,v=map(int,row.split())
            if ww!=w:continue
            assert val(c,i)==v,(tag,w,c,i,v);num+=1
            if w<=3:
                assert max(val(c,i) for i in range(10**w))==v,(tag,w,c);grid+=1
print('independent all joint maximizing witnesses',num,'complete small grids through width 3',grid)
