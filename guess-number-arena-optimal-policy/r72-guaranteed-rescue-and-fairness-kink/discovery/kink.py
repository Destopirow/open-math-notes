from prep import *
import numpy as np
from scipy.optimize import linprog
from fractions import Fraction as F
c=sorted(split(follow(N,A,8,U,route)[1],132,'246850381')[(2,2)]);priced={c.index(t)for t in ('026857314','046758312','126857340','046258317')};L=[]
for line in Path('work/prof-1_1').read_text().splitlines():
 a,b,tr=line.split(' ',2);a,b=int(a),int(b);L.append(([2*(a>>i&1)+(b>>i&1)for i in range(19)],tr))
Q=np.array([v for v,t in L]);n=len(Q);Aub=np.column_stack([-Q.T,np.ones(19)]);Aeq=np.vstack([np.r_[np.ones(n),0],Aub[sorted(priced)]]);bb=np.r_[1,np.zeros(len(priced))]
r=linprog(np.r_[np.zeros(n),-1],A_ub=Aub,b_ub=np.zeros(19),A_eq=Aeq,b_eq=bb,bounds=(0,None),method='highs');assert r.success
def frac(x):return F(str(x)).limit_denominator(10**7)
p=frac(r.x[-1]);weights={i:frac(w)for i,w in enumerate(r.x[:-1])if w>1e-9};a=[frac(-x)for x in r.ineqlin.marginals];e=[frac(-x)for x in r.eqlin.marginals]
y=a[:]
for i,t in zip(sorted(priced),e[1:]):y[i]+=t
assert sum(y)==1 and all(y[i]>=0 or i in priced for i in range(19)) and max(sum(t*v for t,v in zip(y,h)) for h,tr in L)==p
E=[sum(w*L[i][0][j]for i,w in weights.items())for j in range(19)];assert sum(weights.values())==1 and min(E)==p and all(E[i]==p for i in priced)
o={'p':str(p),'dual':{t:str(w)for t,w in zip(c,y)if w},'primal':[]}
for i,w in weights.items():
 h,t=L[i];t=json.loads(t);z=deploy(t,c,3,{4,6,7,8,9});assert [z[t]for t in c]==h
 o['primal'].append(dict(weight=str(w),index=i,tree=t,payoffs=h))
S=sum(wt(t)*x for t,x in zip(c,E));assert S==21-4*p
print('second-face range',F(2,3),p,'local-highfloor-score',S,'full-fixed-exterior',22043+S,'profiles',len(L),'primal-support',len(weights),'dual',o['dual'])
Path('cert/kink.json').write_text(json.dumps(o,separators=(',',':'))+'\n')
