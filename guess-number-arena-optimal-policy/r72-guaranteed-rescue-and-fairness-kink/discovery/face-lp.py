from prep import *
import numpy as np
from scipy.optimize import linprog
from fractions import Fraction as F
profile=[]
for l in Path('work/profiles').read_text().splitlines():
 a,b,t=l.split(' ',2);a=int(a);b=int(b);profile.append(([2*((a>>i)&1)+((b>>i)&1)for i in range(19)],t))
c=sorted(split(follow(N,A,8,U,route)[1],132,'246850381')[(2,2)]);Q=np.array([u for u,t in profile]);m=len(Q)
res=linprog(np.r_[np.zeros(m),-1],A_ub=np.column_stack([-Q.T,np.ones(19)]),b_ub=np.zeros(19),A_eq=[np.r_[np.ones(m),0]],b_eq=[1],bounds=(0,None),method='highs')
assert res.success
frac=lambda x:F(str(x)).limit_denominator(10**7)
p=frac(res.x[-1]);co={i:frac(w)for i,w in enumerate(res.x[:-1])if w>1e-9};du=[frac(-x)for x in res.ineqlin.marginals];assert sum(co.values())==sum(du)==1
z=[sum(w*profile[i][0][j]for i,w in co.items())for j in range(19)];assert min(z)==p
assert max(sum(d*v for d,v in zip(du,g)) for g,t in profile)==p
out={'p':str(p),'dual':{t:str(d)for t,d in zip(c,du)if d},'primal':[]}
print('exact',p,'profiles',m,'support',len(co),'dual',out['dual'])
for i,w in co.items():
 g,t=profile[i];t=json.loads(t);r=deploy(t,c,3,{4,6,7,8,9});assert [r[t]for t in c]==g;assert meas(r)[0]+r['046258317']==19 and min(r.values())>=0
 out['primal'].append({'weight':str(w),'pure-index':i,'tree':t,'payoffs':g})
print('expected',[(t,str(s))for t,s in zip(c,z)]);S=sum(wt(t)*v for t,v in zip(c,z));assert S==19-p
print('local S',S,'whole A',22043+S);Path('cert/face.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
