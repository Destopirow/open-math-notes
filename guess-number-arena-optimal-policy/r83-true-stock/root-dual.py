import pathlib,json,collections,math,sys
from fractions import Fraction as Q
from outer83 import Model
from pricing import Front
from credit import Credit
from board import C,w
from pathlib import Path
out={}
for m,target in [(1,Q(207559,1156)),(2,Q(9523,53))]:
 db=json.loads(Path(f'cert/global-upper-{m}.json').read_text());d=[Q(db['price'].get(t,0)) for t in C];assert all(x>=0 for x in d)
 u=[x+y for x,y in zip(w,d)];scale=math.lcm(*(x.denominator for x in u))
 fr=Front(m);cr=Credit(fr);scores={}
 for root,gs in fr.d.items():
  scores[root]=sum(max(sum(u[i]*v for i,v in zip(g,vec)) for vec,tr in opts) for g,opts in gs.items())-sum(d)
 assert len(scores)==10
 for root,dual in db['cheap'].items():
  model=Model(m,only=root,price=[int(scale*x)for x in u],prior=(fr,cr))
  # Sparse, exact dual: independent column-wise dot product and bound from residual.
  coeff=collections.defaultdict(list);rhs=0
  for k,name in enumerate(['y','lam']):
   for ix,vs in dual[name].items():
    j=int(ix);v=Q(vs);assert k or v>=0
    row,b=model.row[k][j];rhs+=b*v
    for col,a in row.items():coeff[col].append(a*v)
  residual=[max(Q(0),model.obj[i]-sum(coeff[i])) for i in range(len(model.names))]
  v=(rhs+3*sum(residual))/scale-sum(d);scores[root]=v
  if m==1 and root=='G 04 1': assert len(dual['y'])+len(dual['lam'])==29 and max(residual)==0
 assert len(scores)==45 and max(scores.values())==target
 out[m]={'roots':len(scores),'cap':str(target),'binding':[r for r,v in scores.items() if v==target],'literal_dual_check':True}
print(json.dumps(out,indent=2))
