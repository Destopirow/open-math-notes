from collections import defaultdict
from fractions import Fraction as Q
import json,math,sys
from pathlib import Path
P=Path(__file__).resolve().parent
sys.path.insert(0,str(P/'src'));sys.path.insert(0,str(P/'inputs/base/src'))
# Use the published row specification, but not its verification or oracle routines.
from outer85 import Model
from pricing import Front
from credit import Credit
from board import C,w,split
for mode,expected in [(1,Q(20740681,115600)),(2,Q(33591,187))]:
    z=json.loads((P/f'cert/global85-{mode}.json').read_text()); d=[Q(z['price'].get(n,0)) for n in C]; assert min(d)>=0
    scale=math.lcm(*(p.denominator for p in d));u=[int(scale*(a+b)) for a,b in zip(w,d)]
    fr=Front(mode);cr=Credit(fr)
    costs={};negcnt=0
    for name,dual in z['cheap'].items():
        A=Model(mode,only=name,price=u,prior=(fr,cr))
        reduced=[Q(-A.obj[i]) for i in range(len(A.names))]; rhs=Q(0)
        for k,field in enumerate(('y','lam')):
            for idx,val in dual[field].items():
                idx=int(idx);val=Q(val);assert 0<=idx<len(A.row[k]) and (k or val>=0)
                row,b=A.row[k][idx];rhs+=val*b
                for i,a in row.items():reduced[i]+=val*a
        neg=[a for a in reduced if a<0];negcnt+=len(neg)
        # Each variable of this relaxation is bounded by 3; include any rational residual.
        costs[name]=(rhs-3*sum(neg))/scale-sum(d)
    by=defaultdict(lambda:defaultdict(list))
    for ln in (P/'inputs/base/cert/menus.tsv').read_text().splitlines():
        q,m,n,rest=ln.split(maxsplit=3);m=int(m);n=int(n)
        if m not in (0,mode):continue
        row=rest.split(maxsplit=2*n); g=tuple(map(int,row[:n]));v=tuple(map(int,row[n:2*n]));by[q][g].append(v)
    for q,gr in by.items():
        costs[q]=Q(sum(max(sum(u[i]*a for i,a in zip(g,v)) for v in vs) for g,vs in gr.items()),scale)-sum(d)
    assert len(costs)==41 and max(costs.values())==expected
    excluded=set(fr.cheap)-set(z['cheap'])
    assert excluded=={'G 040 1','G 140 1','G 14020 1','G 02080 2','L 162','L 758','R 25046','R 50462'}
    groups=split('R 25046',range(129));H=set(groups[(0,0,0,0)])|set(groups[(0,0,0,1)])
    outside=sum(v for i,v in enumerate(d) if i not in H)
    caps=[166+2*outside,171+2*outside,154+2*sum(d),149+2*sum(d)]
    assert max(caps)<expected
    print('mode',mode,'cheap duals',len(z['cheap']),'paid supports',len(by),'negative residuals',negcnt,'max',expected,'binding',sorted(n for n,v in costs.items() if v==expected),'removed caps',list(map(str,caps)))
