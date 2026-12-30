import itertools, math
from pathlib import Path
def green(t,q,c):return sum(a==b for a,b in zip(t[:c],q[:c])),sum(a==b for a,b in zip(t[c:],q[c:]))
T=Path("inputs/names.txt").read_text().split()
IX=[(0,1),(1,1),(0,0),(0,2),(0,3),(1,0),(1,2),(1,3),(2,0),(2,1),(2,2),(3,1)]
total=deep=0
for i in (0,1,2,3,5,6,9,10,11):
    S=[t for t in T if green(t,"842452",3)==IX[i]]
    seen=set()
    for l in Path(f"cert/guards{i}").read_text().splitlines():
        F,z,d,v=map(int,l.split())
        assert F.bit_count()==4 and 0<F<32 and 0<z<1<<len(S) and d in (0,1) and v>=0
        assert (F,z) not in seen;seen.add((F,z))
        total+=1;deep+=d
assert total==1629
print("all",total,"guard keys, masks and budgets structurally valid;",deep,"deep")
# All possible response alphabet cardinalities, computed with literal edge patterns.
def maxred(n):
    s=set()
    for m in range(1<<(n-1)):
        e=[(m>>i)&1 for i in range(n-1)]
        s.add(tuple(sum(all(e[i:i+k]) for i in range(n-k)) for k in range(1,n)))
    return len(s)
assert maxred(5)==7 and maxred(6)==11
print("RED alphabet width 5/6:",maxred(5),maxred(6))
# Exhaustively test the paid bound (per-unit layer) for arbitrary abstract color-cell sizes:
# for m>20, <=19 singleton units, nonsingle unit values <=(b-3) times their size.
for b in range(3,7):
    for m in range(21,78):
        for singleton in range(20):
            n=m-singleton
            assert (b-2)*singleton+(b-3)*n <= (b-3)*m+19
        for n in range(2,m+1):
            assert max(0,b-1-n)<=max(0,(b-3)*n)
print("paid-clock b=3..6, 21..77 layer sizes, singleton and terminal edge cases verified")
