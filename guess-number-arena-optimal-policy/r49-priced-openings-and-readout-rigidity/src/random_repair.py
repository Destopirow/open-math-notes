from fractions import Fraction as F
import json,sys
lines=[z.split() for z in open('work/repair.txt')]
base=[int(z[3]) for z in lines if z[0]=='regime']
rows={int(z[1]):tuple(int(x)-b for x,b in zip(z[2:],base)) for z in lines if z[0]=='first'}
if len(sys.argv)>1 and sys.argv[1]=='discover':
 import scipy.optimize as so,numpy as np
 X=np.array(list(rows.values()));x=so.linprog([0]*len(X)+[1],A_ub=np.column_stack((X.T,[-1]*len(base))),b_ub=[0]*len(base),A_eq=[[1]*len(X)+[0]],b_eq=[1],bounds=(0,None),method='highs')
 print(x.fun,[(k,str(F(float(a)).limit_denominator(10**8))) for k,a in zip(rows,x.x[:-1]) if a>1e-9],[(k,str(F(float(-a)).limit_denominator(10**8))) for k,a in enumerate(x.ineqlin.marginals) if a< -1e-9]);print([rows[k] for k,a in zip(rows,x.x[:-1]) if a>1e-9]);quit()
def solve(A,b):
 a=[list(map(F,r))+[F(y)] for r,y in zip(A,b)];n=len(a)
 for i in range(n):
  j=next(j for j in range(i,n) if a[j][i]);a[i],a[j]=a[j],a[i];u=a[i][i];a[i]=[v/u for v in a[i]]
  for j in range(n):
   if j!=i:
    z=a[j][i];a[j]=[v-z*w for v,w in zip(a[j],a[i])]
 return [r[-1] for r in a]
actions=[4683,7021,8971];rs=[1,3,5];K=[[rows[a][r] for r in rs] for a in actions];pr=solve([[K[i][j] for i in range(3)]+[-1] for j in range(3)]+[[1,1,1,0]],[0,0,0,1]);du=solve([a+[-1] for a in K]+[[1,1,1,0]],[0,0,0,1]);assert pr[-1]==du[-1] and min(pr+du)>0
losses=[sum(pr[i]*rows[a][j] for i,a in enumerate(actions)) for j in range(len(base))];lb=min(sum(du[j]*v[r] for j,r in enumerate(rs)) for v in rows.values());assert max(losses)==lb==pr[-1]
res={'minimax':str(lb),'actions':actions,'mixture':list(map(str,pr[:-1])),'regime_indices':rs,'dual':list(map(str,du[:-1])),'expected_regrets':list(map(str,losses))};print(json.dumps(res));json.dump(res,open('work/random.json','w'),separators=(',',':'))
