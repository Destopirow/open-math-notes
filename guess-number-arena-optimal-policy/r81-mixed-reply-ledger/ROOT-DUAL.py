"""Separate exact residual computation on the published constraint rows (not independent enumeration of C++ bank). Run after cold.sh."""
import os,sys,json,math
from pathlib import Path
from fractions import Fraction
from collections import defaultdict
root=Path(__file__).resolve().parent
os.chdir(root/'work/runner')
sys.path[:0]=[str(root/'src'),str(root/'work/prior/src')]
from outer import Model
from pricing import Front
from credit import Credit
from board import C,w
for m,targ in [(1,Fraction(13289,74)),(2,Fraction(9173,51))]:
    data=json.loads((root/f'cert/branch-dual-{m}.json').read_text())
    p=[Fraction(data['price'].get(t,0))for t in C];assert min(p)>=0
    k=math.lcm(*(x.denominator for x in p));u=[int(k*(a+b))for a,b in zip(w,p)]
    front=Front(m);credit=Credit(front);bounds={}
    # Evaluate each paid menu independently, using factorized true reply groups.
    for q,groups in front.d.items():
        covered=[i for g in groups for i in g];assert sorted(covered)==list(range(129))
        bounds[q]=sum(max(sum(Fraction(u[i],k)*v for i,v in zip(g,vec))for vec,_ in menu)for g,menu in groups.items())-sum(p)
    for q,saved in data['cheap'].items():
        model=Model(m,only=q,price=u,prior=(front,credit))
        columns=defaultdict(list);rhs=Fraction(0)
        for rows,coeff,sign in zip(model.row,[saved['y'],saved['lam']],[True,False]):
            for i,(c,b) in enumerate(rows):
                y=Fraction(coeff.get(str(i),0));assert not sign or y>=0
                if y:
                    rhs+=y*b
                    for j,v in c.items():columns[j].append(y*v)
            assert all(0<=int(i)<len(rows)for i in coeff)
        deficits=[max(Fraction(0),model.obj[j]-sum(columns[j]))for j in range(len(model.names))]
        bounds[q]=(rhs+3*sum(deficits))/k-sum(p)
    assert len(bounds)==46 and max(bounds.values())==targ
    print('mode',m,'46 root bounds independently aggregated exact',max(bounds.values()),'bindings',sorted(q for q,v in bounds.items()if v==targ))
