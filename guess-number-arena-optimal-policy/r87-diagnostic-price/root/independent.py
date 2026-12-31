import json, itertools, math
from collections import defaultdict,Counter
from fractions import Fraction
from pathlib import Path
from functools import lru_cache
@lru_cache(None)
def receipt(cmd,t):
    a,q,*r=cmd.split()
    if a=='G':
        x=int(r[0]) if r else len(q)
        p=[j for j,c in enumerate(q) if j<len(t) and t[j]==c]
        return (sum(j<x for j in p),sum(j>=x for j in p)) if r else (len(p),)
    if a=='Y':return (sum(t.count(c)>0 for c in q),)
    if a=='R':return tuple(sum(t.find(q[i:i+n])>=0 for i in range(len(q)-n+1)) for n in reversed(range(2,len(q)+1)))
    assert a=='L'
    # exhaustive subsequences of query, greedily find in target
    for n in reversed(range(len(q)+1)):
        for sub in itertools.combinations(q,n):
            p=-1
            for c in sub:
                p=t.find(c,p+1)
                if p<0:break
            else:return (n,)
def parts(cmd,board):
    d=defaultdict(list)
    for t in board:d[receipt(cmd,t)].append(t)
    return d
# Independent enumeration: permutations of chosen digit sets.
board=[]
for n in range(6,10):
    digits=set('0123456789')-{str(n)}
    need=set('034568')
    if not need<=digits:continue
    for extra in itertools.combinations(sorted(digits-need),n-6):
        for seq in itertools.permutations(sorted(need|set(extra))):
            t=''.join(seq)
            if all(receipt(q,t)==r for q,r in [('G 80655437 4',(1,2)),('G 8016513 5',(1,1)),('G 815164 3',(0,0))]):board.append(t)
board.sort()
assert len(board)==375 and len(set(board))==375
mass=lambda t:math.factorial(9-len(t))
assert sum(map(mass,board))==400
H=parts('G 4860 2',board)[(0,1)]
hard=parts('R 25046',H)[receipt('R 25046',H[0])]
assert len(H)==129 and len(hard)==45 and sum(map(mass,hard))==47
pairs=[(H[i],H[j]) for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
assert all(x in hard and y in hard for x,y in pairs)
sig={t:(receipt('G 4860 2',t),receipt('R 25046',t) if t in H else None) for t in board}
def settled(cell):return len({sig[t] for t in cell})==1 and all(x not in cell or y not in cell for x,y in pairs)
def walk(tree,cell,stock,bal,charge):
    cmd=tree[0]
    if len(tree)==1:
        a,t=cmd.split();assert a=='S' and t in cell and settled(cell)
        return [(v,bal if v==t else -1,charge) for v in cell]
    a,q,*r=cmd.split()
    assert a in 'GYRL' and 1<=len(q)<=9 and q.isdigit()
    assert not r or a=='G' and len(r)==1 and 0<int(r[0])<len(q)
    fee=1+int(len(q) in stock);assert bal>=fee
    children={tuple(r):u for r,u in tree[1]}
    cells=parts(cmd,cell);assert len(children)==len(tree[1]) and children.keys()==cells.keys()
    return [row for key,val in cells.items() for row in walk(children[key],val,stock|{len(q)},bal-fee,charge+fee*(not settled(cell)))]
for ticket in json.loads(Path('cert/tickets87.json').read_text()):
    rows=sorted(walk(ticket['tree'],board,{6,7,8,9},6,0))
    assert [t for t,_,_ in rows]==board
    cost=sum(mass(t)*c for t,v,c in rows);positive=sum(v>0 for t,v,c in rows)
    assert (cost,positive)==(ticket['cost'],ticket['pos'])
    print(cost,positive,Counter(v for _,v,_ in rows),sum(mass(t)*v for t,v,_ in rows))
for e in range(36):
    step=365 if e<13 else 367 if e<24 else 368 if e<26 else 373
    assert step<=365+Fraction(4*e,13)
assert 365+Fraction(4*36,13)>375
print('Independent literal replay and global supporting-line arithmetic PASS')
