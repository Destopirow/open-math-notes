"""Independent maximum and incompatibility checks on per-shape tables."""
from policies import key,menu,panel
from pathlib import Path
from collections import defaultdict
import json
def words(n):
    if n==0:
        yield ()
    else:
        for q in words(n-1):
            for d in range(max(q,default=-1)+2):yield q+(d,)
def audit():
    P=panel();J=[j for j,t,T in P];weights=[t for j,t,T in P]
    live=[[i for i,b in enumerate(zip(*T)) if len(set(b))>1] for j,t,T in P]
    H=defaultdict(dict)
    for a in map(str.split,open('shapes.tsv')):
        j,k,*v=map(int,a);assert k not in H[j];H[j][k]=v[:8]
    for j,l in zip(J,live):assert set(H[j])=={key(q) for s in range(len(l)+1) for q in words(s)}
    top=[[max(v[c] for v in H[j].values()) for c in range(8)] for j in J]
    free=[max(x) for x in top]
    cuts=[sum(t*x[c] for t,x in zip(weights,top)) for c in range(8)]
    expected=menu();assert expected==json.loads(Path('menu.json').read_text())
    clique=sum(1<<J.index(j) for j in expected['clique'])
    best=[0]*8;wins={};n=0
    for w in range(4,10):
        for q in words(w):
            h=[H[j][key(q[i] for i in l if i<w)] for j,l in zip(J,live)]
            for c in range(w-1):
                n+=1;v=sum(t*x[c] for t,x in zip(weights,h));best[c]=max(best[c],v)
                mask=sum(1<<i for i,x in enumerate(h) if x[c]==free[i])
                assert (mask&clique).bit_count()<=1
                if mask and mask not in wins:wins[mask]=(''.join(map(str,q)),c+1)
    frozen={int(a):(q,int(c)) for a,q,c in map(str.split,open('winners.txt'))}
    assert frozen.keys()==wins.keys()
    for mask,(q,c) in frozen.items():
        hit=sum(1<<i for i,(j,l) in enumerate(zip(J,live)) if H[j][key(q[a] for a in l if a<len(q))][c-1]==free[i])
        assert hit==mask
    assert len(expected['menu'])==clique.bit_count()==10
    assert n==204686 and sum(a*b for a,b in zip(free,weights))==2933
    ends=Path('panel.txt').read_text().splitlines()[-2:]
    assert [list(map(int,t.split()[1:])) for t in ends]==[cuts,best]
    assert max(cuts)==2834 and max(best)==2734
    print('independent shape maxima and common menu lower',n,len(wins),clique.bit_count(),cuts,best)
if __name__=='__main__':audit()
