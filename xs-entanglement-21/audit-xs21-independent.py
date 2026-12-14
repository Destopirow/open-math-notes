from collections import defaultdict, Counter
from itertools import product, combinations

# Finite-field specialization of Z[exp(pi*i/4)], alpha -> 2 over F17.
# Reducing may only lower actual characteristic-zero matrix rank.
p = 17
def coords(f):
    a,b,c=f
    return tuple(x % 4 for x in (a,b,c,a+b,a+c,b+c,a+b+c))
words=[coords(s) for s in product(range(4),repeat=3)]
# Bit strings are tuples of encoded triples, ordered with each word's (first,second,third) bits.
basis=tuple(product((0,1), repeat=3))
code=lambda q:[((q%2,q%2,0),1),((q%2,1-q%2,1),pow(2,2*q-1,p))]
def op(label, s):
    a,b,c=s
    if label=="U":return (1-a,1-b,c),pow(2,2*c,p)
    return (a,1-b,1-c),pow(2,2*(a+b)-1,p)

for label in 'UV':
    for q in range(4):
        actual={}
        for s,z in code(q):
            t,x=op(label,s)
            actual[t]=z*x%p
        expect= dict(code((q+1)%4)) if label=='U' else {s:z*pow(2,2*q,p)%p for s,z in code(q)}
        assert actual==expect

phi=defaultdict(int)
for word in words:
    for terms in product(*(code(q) for q in word)):
        basisword=[];z=1
        for s,x in terms:
            basisword.append(s);z=z*x%p
        key=tuple(basisword)
        phi[key]=(phi[key]+z)%p
phi={s:z for s,z in phi.items() if z}
assert len(phi)==128

uc=[coords(tuple(int(k==l) for k in range(3))) for l in range(3)]
vc=[(-1,-1,0,1,0,0,0),(-1,0,-1,0,1,0,0),(0,-1,-1,0,0,1,0),(-1,-1,-1,0,0,0,1)]
def compose(label,j,s):
    z=1
    for _ in range(j%4):
        s,t=op(label,s);z=z*t%p
    return s,z
G=[]
for label,rows in [('U',uc),('V',vc)]:
    for row in rows:
        L=tuple({s:compose(label,j,s) for s in basis} for j in row)
        def act(s,L=L):
            ans=[];z=1
            for m,u in zip(L,s):
                v,mul=m[u];ans.append(v);z=z*mul%p
            return tuple(ans),z
        G.append(act)

for s,z in phi.items():
    for g in G:
        t,x=g(s);assert phi.get(t)==z*x%p
even=[s for s in basis if sum(s)%2==0]
possible=set()
for s in product(even,repeat=7):
    for g in G:
        t,x=g(s);u,y=g(t)
        assert s==u
        if x*y%p!=1:break
    else:possible.add(s)
assert possible==set(phi)
visited=set()
stack=[next(iter(phi))]
while stack:
    s=stack.pop()
    if s in visited:continue
    visited.add(s)
    stack.extend(g(s)[0] for g in G)
assert visited==possible

def mat_rank(rows):
    echelon={}
    for d in rows:
        while d:
            j=min(d)
            if j not in echelon:
                fac=pow(d[j],-1,p);echelon[j]={k:v*fac%p for k,v in d.items()}
                break
            c=d[j]
            for k,v in echelon[j].items():
                val=(d.get(k,0)-c*v)%p
                if val:d[k]=val
                elif k in d:del d[k]
    return len(echelon)

hist=Counter()
lines=[]
for t in range(8):
    for l in combinations(range(7),t):
        r=tuple(j for j in range(7) if j not in l)
        lid=set(tuple(s[j] for j in l) for s in words)
        rid=set(tuple(s[j] for j in r) for s in words)
        upper=len(lid)*len(rid)//64
        if t==3 and upper<64:lines.append((''.join('ABCWXYZ'[j] for j in l),upper))
        enc_l={};rows={}
        for s,a in phi.items():
            l0=tuple(s[j] for j in l);r0=tuple(s[j] for j in r)
            lin=enc_l.setdefault(l0,len(enc_l))
            rows.setdefault(r0,{})[lin]=a
        rank=mat_rank(rows.values())
        assert rank==upper,(l,rank,upper)
        hist[rank.bit_length()-1]+=1
print('F17 physical rank lower bounds == logical coset upper bounds:',sorted(hist.items()))
print('Exceptional triples:',lines)
print('All 7 generators fix 128 surviving basis monomials; 16384 parity words, unique orbit of 128.')
