"""Independent rational arithmetic over published relaxation rows and pinned paid menus; no solver."""
from fractions import Fraction as F
from pathlib import Path
from collections import defaultdict
from math import lcm
import sys,os,json
p=Path(__file__).resolve().parent
if (p/'cold').is_dir():p=p/'cold'
sys.path[:0]=[str(p/'src'),str(p/'inputs/base/src')]
os.chdir(p/'w/runner')
from outer84 import Model,Front,Credit,C,w
from board import menus
db=json.loads((p/'cert/global84-2.json').read_text())
d=[F(db['price'].get(t,0)) for t in C];assert all(x>=0 for x in d)
u=[a+b for a,b in zip(d,w)];k=lcm(*(x.denominator for x in u));ui=[int(x*k) for x in u]
fr=Front(2);cr=Credit(fr);scores={}
for q,gg in menus(2,False).items():
    assert sorted(i for g in gg for i in g)==list(range(129))
    scores[q]=sum(max(sum(u[i]*x for i,x in zip(g,v)) for v,_ in menu) for g,menu in gg.items())-sum(d)
skip={'G 040 1','G 140 1','G 14020 1','G 02080 2','L 162','L 758'}
assert set(db['cheap'])==set(fr.cheap)-skip
for q,c in db['cheap'].items():
    m=Model(2,only=q,price=ui,prior=(fr,cr));lhs=defaultdict(F);rhs=F(0)
    for rows,prices,positive in [(m.row[0],c['y'],True),(m.row[1],c['lam'],False)]:
        for j,v in prices.items():
            j=int(j);v=F(v);assert 0<=j<len(rows) and (not positive or v>=0)
            row,b=rows[j];rhs+=v*b
            for i,a in row.items():lhs[i]+=v*a
    gaps=[m.obj[i]-lhs[i] for i in range(len(m.names)) if m.obj[i]>lhs[i]]
    scores[q]=(rhs+3*sum(gaps))/k-sum(d)
    print(q,'cols',len(m.names),'residuals',len(gaps),'<=',scores[q])
assert len(scores)==43 and max(scores.values())==F(7365,41)
assert 154+2*sum(d)<F(7365,41) and 149+2*sum(d)<F(7365,41)
print('43 root classes; exact maximum',max(scores.values()),'bindings',sorted(q for q,s in scores.items() if s==max(scores.values())))
print('L162 cap',154+2*sum(d),'L758 cap',149+2*sum(d))
