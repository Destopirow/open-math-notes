from board import *
E=[12,18,23,24,30,33,85,86]
edges={'162':[(30,33)],'758':[(12,23),(12,85),(18,23),(18,24),(18,86),(23,85),(24,85),(85,86)]}
prem={'162':{18,50},'758':{2,42,45,104,118}}
X={'Z':(['0','1/3','11/23','1'],['2/3','5/6','20/23','0']),'S':(['0','8/15','1'],['2/3','14/15','0'])}
def rows(m):
 z=set()
 for q in edges:
  for pair in edges[q]:
   for lost in ([pair]if m=='Z'else [(i,)for i in pair]):
    for xy in ([(1,1)]if q=='162'else [(2,1),(1,3)]):
     v={i:1+int(i in prem[q])-(1 if m=='Z'else 2)*int(i in lost) for i in E}
     a,b=[85,86]if q=='162'else[30,33];v[a],v[b]=xy
     z.add((q,tuple(v[i]for i in E)))
 return sorted(z)
def discover():
 import numpy as np
 from scipy.optimize import linprog
 out={}
 for m in X:
  rs=rows(m);G=[int(q=='162')for q,v in rs];A=np.array([v for q,v in rs]).T;n=len(rs);xs,ys=[list(map(F,h))for h in X[m]];data={'vertices':[],'faces':[]}
  def prob(a):
   z=linprog([0]*n+[-1],A_ub=np.c_[-A,np.ones(8)],b_ub=np.zeros(8),A_eq=[[1]*n+[0],G+[0]],b_eq=[1,float(a)],bounds=[(0,None)]*n+[(None,None)])
   assert z.success;f=lambda y:F(float(y)).limit_denominator(100000);return f(z.x[-1]),[f(y)for y in z.x[:-1]],[f(-y)for y in z.ineqlin.marginals]
  for a,v in zip(xs,ys):
   h,p,d=prob(a);assert h==v;data['vertices'].append({str(i):str(t)for i,t in enumerate(p)if t})
  for a,b in zip(xs,xs[1:]):
   h,p,d=prob((a+b)/2);data['faces'].append(list(map(str,d)))
  out[m]=data
 save('cert/frontier.json',out)
if __name__=='__main__':discover()
