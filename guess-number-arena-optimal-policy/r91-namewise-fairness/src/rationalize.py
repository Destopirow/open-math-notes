import json
from pathlib import Path as P
from fractions import Fraction as F
import sympy as sp
u=json.loads(P('work/dual.json').read_text());C=F(12682,17563)
rows=u['primal'];hs=[int(q[1])for w,q in rows];N=len(hs);active=[i for i in range(45)if abs(sum(w for w,q in rows if int(q[1])>>i&1)-float(C))<1e-7]
A=sp.Matrix([[1]*N]+[[(m>>i)&1 for m in hs]for i in active]);B=sp.Matrix([1]+[sp.Rational(C.numerator,C.denominator)]*len(active));xp=next(iter(sp.linsolve((A,B))));assert not set().union(*(x.free_symbols for x in xp));x=list(map(F,xp));assert min(x)>0 and sum(x)==1 and min(sum(q for q,h in zip(x,hs)if h>>i&1)for i in range(45))==C
ww=[round(w*17563)for w in u['w']];assert sum(ww)==17563
P('inputs/dual585.txt').write_text(' '.join(map(str,ww))+'\n')
P('inputs/primal585.json').write_text(json.dumps([[str(z),q[0],int(q[1]),q[4:]]for z,(_,q)in zip(x,rows)],separators=(',',':'))+'\n')
print(len(x),'tickets, active',len(active),'summed',sum(x),'minimum',C,'max denominator',max(y.denominator for y in x))
