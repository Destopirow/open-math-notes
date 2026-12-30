from fractions import Fraction as F
from pathlib import Path
import subprocess as sp,numpy as np,sys,math,json
from scipy.optimize import linprog
T=[s.split()[0]for s in Path('work/node6').read_text().splitlines()[1:]];W=np.array([2 if len(t)==7 else 1 for t in T]);n=19;one=np.ones(n)
P=sp.Popen(['work/oracle'],stdin=sp.PIPE,stdout=sp.PIPE,text=True);cache={}
def rat(x):return F(float(x)).limit_denominator(10000000)
def price(w):
 w=list(map(rat,w));den=math.lcm(*(x.denominator for x in w));P.stdin.write(' '.join(str(int(x*den))for x in w)+'\n');P.stdin.flush();s,t,o,tr=P.stdout.readline().split(' ',3);t,o=int(t),int(o);g=tuple(2*(t>>j&1)+(o>>j&1)for j in range(n));cache[g]=json.loads(tr);return g
def go(p):
 for i in range(400):
  A=np.array(list(cache));h=len(A)
  if p is None:
   L=linprog(np.r_[np.zeros(h),-1.],A_ub=np.c_[-A.T,one],b_ub=one*0,A_eq=[list(np.ones(h))+[0]],b_eq=[1],bounds=(0,None));assert L.success
   d=-L.ineqlin.marginals;ww=d;v=L.x[-1];z=L.x[:-1]
  else:
   L=linprog(-A@W,A_ub=-A.T,b_ub=-one*float(p),A_eq=[np.ones(h)],b_eq=[1],bounds=(0,None));assert L.success
   d=-L.ineqlin.marginals;ww=W+d;v=-L.fun;z=L.x
  alpha=-L.eqlin.marginals[0];g=price(ww)
  if np.dot(g,ww)>alpha+1e-7:continue
  return {'p':None if p is None else str(p),'v':str(rat(v)),'alpha':str(rat(alpha)),'d':[str(rat(x))for x in d],'primal':[[str(rat(x)),list(map(int,row)),cache[tuple(row)]]for x,row in zip(z,A)if x>1e-8]}
 raise ValueError
price(W)
for j in range(n):price(one+65*np.eye(n)[j])
maxmin=go(None);end=F(maxmin['v']);assert end==F(100,121)
grid=list(map(F,'3/4 50/63 27/34 51/64 143/179 35/43 65/79 108/131 146/177 100/121'.split()))
points=[];lines=[]
for i,p in enumerate(grid):
 R=go(p);points.append({k:R[k] for k in ('p','v','primal')})
 if i+1<len(grid):
  R=go((p+grid[i+1])/2);lines.append({k:R[k]for k in ('d','alpha')})
Path('inputs/frontier.json').write_text(json.dumps({'names':T,'maxmin':maxmin,'points':points,'lines':lines},separators=(',',':'))+'\n')
