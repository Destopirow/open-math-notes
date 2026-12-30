import collections, json, itertools, math
from pathlib import Path
def w(t):return math.factorial(9-len(t))
def green(q,c,t):
    return sum(a==b for a,b in zip(q[:c],t[:c])),sum(a==b for a,b in zip(q[c:],t[c:]))
def answer(k,q,t):
    if k<=136:return green(q,k-128,t)
    if k==137:return sum(x in t for x in q)
    if k==138:
        table=[[0]*(len(t)+1) for _ in range(len(q)+1)]
        for i,a in enumerate(q,1):
            for j,b in enumerate(t,1):table[i][j]=max(table[i-1][j],table[i][j-1],table[i-1][j-1]+(a==b))
        return table[-1][-1]
    assert k==139
    return tuple(sum(q[j:j+s] in t for j in range(len(q)-s+1)) for s in range(2,len(q)+1))
def group(T,k,q):
    d=collections.defaultdict(list)
    for t in T:d[answer(k,q,t)].append(t)
    return dict(d)
T=Path("inputs/names.txt").read_text().split()
Z={t:(green("4046",2,t),green("842452",3,t)) for t in T}
assert len(set(Z.values()))==29
rows=collections.defaultdict(dict);rar=collections.defaultdict(lambda:collections.defaultdict(set));masks=collections.defaultdict(dict);results={};first=[]
for line in Path("root-joint.log").read_text().splitlines():
    a=line.split();typ=a[0]
    if typ=="FIRST":first.append(tuple(a[1:]))
    elif typ=="ROW":rows[a[1]][int(a[2])]=int(a[3])
    elif typ=="RARE":rar[a[1]][int(a[2])].add((int(a[3]),a[4]))
    elif typ=="MASK":masks[a[1]][int(a[2])]=int(a[3])
    else:
        assert typ=="RESULT"
        results[a[1]]=tuple(map(int,a[2:]))
assert sorted(first)==sorted(tuple(x.split()) for x in Path("cert/jcand6").read_text().splitlines())
vc=0;mc=0;rc=0
for h,rs in results.items():
    G=group(T,132 if h=="842652" else 131,h)
    labels={10*a+b:vv for (a,b),vv in G.items()}
    pure=sum(sum(w(t) for t in a) for a in labels.values() if len({Z[t] for t in a})==1)
    assert pure==rs[0]
    expectedrows={};expectedmasks={};rr=collections.defaultdict(set)
    for l in Path("cert/jsec"+h).read_text().splitlines():
        x=l.split()
        if x[0]=="row" and int(x[4])>1:
            key,nn,mass,arity,count=map(int,x[1:6])
            assert (nn,mass,arity)==(len(labels[key]),sum(w(t) for t in labels[key]),len({Z[t] for t in labels[key]}))
            expectedrows[key]=count
        if x[0]=="menu":expectedmasks[int(x[1])]=int(x[2])
        if x[0]=="rare":rr[int(x[1])].add((int(x[2]),x[3]))
    assert rows[h]==expectedrows and masks[h]==expectedmasks and {k:v for k,v in rar[h].items() if rows[h][k]<=64}==dict(rr)
    vc+=len(expectedrows);mc+=len(expectedmasks);rc+=sum(map(len,rr.values()))
    assert sum(n==0 for n in expectedrows.values())==rs[1]
    for key,words in rr.items():
        for k,q in words:
            assert all(len({Z[t] for t in L})==1 for L in group(labels[key],k,q).values())
print("all nine heads:",vc,"mixed-row counts,",mc,"support masks,",rc,"literal rare-witness memberships exactly match")
viable=[h for h,r in results.items() if r[1]==0];assert viable==["402452","842452","842652"]
rare={h:{k:v for k,v in rar[h].items() if rows[h][k]<=64} for h in viable}
assert [min(rows[h].values()) for h in viable]==[16,8,8]
cut_bound=sum(min(rows[h].values()) for h in viable)
U=[]
for tags in itertools.product(*(list(k for k,v in rows[h].items() if v<=cut_bound) for h in viable)):
    words=set.union(*(rare[h][k] for h,k in zip(viable,tags)))
    U.append((len(words),tags,words))
assert sorted((n,k) for n,k,_ in U)==[(24,(11,11,21)),(33,(11,11,11)),(35,(11,11,12))]
c=json.loads(Path("cert/cuts.json").read_text())
assert set(map(tuple,c["union"]))==min(U,key=lambda x:x[0])[2]
a,b=rare["842652"][11],rare["842652"][21]
assert len(a)==9 and len(b)==8 and not a&b
for words,req in ((a,31),(b,196)):
    h="842652";G=sorted(group(T,132,h).items())
    for k,q in words:
        m=sum(1<<i for i,(_,L) in enumerate(G) if len({Z[t] for t in L})>1 and all(len({Z[t] for t in C})==1 for C in group(L,k,q).values()))
        assert m==req
assert c["minimum_robust_menus"]==[[f,2*(f+1),math.comb(9,f+1)*math.comb(8,f+1)]for f in range(8)]
assert min(results[h][0] for h in viable)==33 and max(results[h][0] for h in viable)==51
print("joint acquisition 541, one common 559, blocklist cuts 24/16; exact robust dictionary family")
S=group(T,131,"842452")[(0,1)]
assert len(S)==71 and sum(map(w,S))==77
count=0
for r in (0,1):
    for width in range(6,10):
        for line in Path(f"cert/single{r}{width}").read_text().splitlines():
            a=line.split();c0=int(a[6]);k=139 if r else 128+c0;v=int(a[12]);q=a[14]
            hist=dict(map(lambda x:map(int,x.split(":")),a[16:]))
            assert sum(hist.values())==10**width and max(hist)==v
            p=group(S,k,q)
            assert sum(w(L[0]) for L in p.values() if len(L)==1)==v;count+=1
print("independent literal",count,"paid singleton trace maxima witnesses checked")
IX=[(0,1),(1,1),(0,0),(0,2),(0,3),(1,0),(1,2),(1,3),(2,0),(2,1),(2,2),(3,1)]
R=group(T,131,"842452")
n=0
for i in (0,1,2,3,6,9):
    for l in Path(f"cert/exception{i}").read_text().splitlines():
        a=l.split()
        if "arg" in a:
            z=a.index("arg"); q=a[z+2];k=139 if int(a[2]) else 128+int(a[z+1]);p=group(R[IX[i]],k,q)
            assert sum(w(v[0]) for v in p.values() if len(v)==1)==int(a[a.index("maxSingletonOnExceptions")+1]);assert len(p)<=int(a[a.index("exceptionArity")+1]);n+=1
print("independent literal exceptional maxima witnesses",n)
