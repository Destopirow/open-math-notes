from replay import *
from fractions import Fraction as F
import sys
def readvec(m):
 names=Path('cert/fair18-names').read_text().splitlines();g=[s.split()[0]for s in names]
 vs=[];pp=[]
 for l in Path('cert/fair18-'+str(m)+'.tsv').read_text().splitlines():
  *v,p=l.split(maxsplit=18);v=list(map(int,v));p=json.loads(p);out=run(p,g,3,{4,6,7,8,9});assert v==[out[t]for t in g] and meas(out)[0]==18
  assert [sum(z<=0 for z in v)==2 and min(v)==0,sum(z<=0 for z in v)==1 and min(v)==-1][m]
  vs.append(v);pp.append(p)
 return g,vs
def discovery():
 import numpy as np
 from scipy.optimize import linprog
 for tag in (0,1):
  g,vs=readvec(tag);a=np.array(vs).T;rows,cc=a.shape
  p=linprog([0]*cc+[-1],A_ub=np.column_stack([-a,np.ones(rows)]),b_ub=np.zeros(rows),A_eq=[[1]*cc+[0]],b_eq=[1],bounds=[(0,None)]*cc+[(None,None)])
  assert p.success;nz=lambda t:{str(i):str(F(float(v)).limit_denominator(100000))for i,v in enumerate(t) if v>1e-9}
  wr('cert/fair18-lp-'+str(tag)+'.json',{'primal':nz(p.x[:-1]),'dual':nz(-p.ineqlin.marginals),'value':str(F(float(p.x[-1])).limit_denominator(100000))})
def check():
 for tag in (0,1):
  g,v=readvec(tag);d=read('cert/fair18-lp-'+str(tag)+'.json');f=F(d['value']);p={int(i):F(s)for i,s in d['primal'].items()};u={int(i):F(s)for i,s in d['dual'].items()};assert sum(p.values())==sum(u.values())==1 and min([*p.values(),*u.values()])>0
  assert min(sum(x*v[i][j]for i,x in p.items())for j in range(len(g)))==f==max(sum(x*z[j]for j,x in u.items())for z in v)
  print(['zero2','signed1'][tag],len(v),'attained worst-name expected score at paid weighted optimum 181 =',f,'primal',p,'dual',[(g[j],str(x))for j,x in u.items()])
if __name__=='__main__':
 if '--discover'in sys.argv:discovery()
 check()
