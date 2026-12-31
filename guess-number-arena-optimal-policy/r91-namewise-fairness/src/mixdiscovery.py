"""Floating search ONLY. All delivered primal and dual inequalities are rechecked using exact rational arithmetic."""
from fractions import Fraction as F
from pathlib import Path as P
import json,sys,numpy as np,sympy as sp
from scipy.optimize import linprog
T=json.loads(P('work/templates.json').read_text()); K=sorted(set(t for z in T.values()for g in z['amb']for t in g));n=len(K);J=K.index
T={k:(v['C'],[[J(t)for t in z]for z in v['amb']])for k,v in T.items()};rng=np.random.default_rng(91584);cols=[];known=set()
def insert(k,m):
 a=(k,m)
 if a not in known:cols.append(a);known.add(a)
def price(w,cc):
 res=[]
 for k,(c,groups)in T.items():
  m=0
  for group in groups:
   b=max(group,key=lambda i:w[i])
   for i in group:
    if i!=b:m|=1<<i
  v=cc*c+sum(w[j]for j in range(n)if m>>j&1)
  res.append((v,k,m))
 return sorted(res)
def solve_exact(A,B,vals):
 # Dense exact small active basis. Use only row-independent equations.
 A=sp.Matrix(A);B=sp.Matrix([sp.Rational(str(b)) for b in B]);sel=A.T.rref()[1];sol=next(iter(sp.linsolve((A[list(sel),:],B[list(sel),:]))));free=set().union(*(w.free_symbols for w in sol))
 if free:
  vv={sol[j]:sp.Rational(str(F(vals[j]).limit_denominator(100000)))for j in range(len(sol))if sol[j] in free};sol=[v.subs(vv)for v in sol]
 assert not set().union(*(w.free_symbols for w in sol));assert A*sp.Matrix(sol)==B
 return list(map(F,sol))
for i in range(5):
 for v,k,m in price(rng.random(n),0):insert(k,m)
def test(mode,B):
 for it in range(500):
  exp=mode=='budget';M=np.array([[(m>>j)&1 for k,m in cols]for j in range(n)]);cost=np.array([T[k][0]for k,m in cols]);N=len(cols)
  if exp:
   rep=linprog([0]*N+[1],A_ub=np.vstack((np.c_[M,-np.ones(n)],np.r_[cost,0])),b_ub=[0]*n+[float(B)],A_eq=[np.r_[np.ones(N),0]],b_eq=[1],bounds=(0,None),method='highs-ds')
  else:rep=linprog(cost,A_ub=M,b_ub=[float(B)]*n,A_eq=[np.ones(N)],b_eq=[1],bounds=(0,None),method='highs-ds')
  assert rep.success,rep.message
  w=-rep.ineqlin.marginals[:n];a=(-rep.ineqlin.marginals[-1] if exp else 1.);b=rep.eqlin.marginals[0];z=price(w,a);g=z[0][0]-b
  if g>=-1e-7:break
  old=len(cols)
  for v,k,m in z:
   if v>=b-1e-7:break
   insert(k,m)
  assert len(cols)>old,(g,old)
 else:raise Exception('cutoff')
 # reconstruct exact primal from its binding target inequalities and the active price constraint.
 ids=[j for j,u in enumerate(rep.x[:N])if u>1e-9];t=[cols[j]for j in ids];x=rep.x[ids];cs=list(map(int,cost[ids]));close=[j for j in range(n)if rep.ineqlin.residual[j]<1e-7]
 l=len(t);A=[[1]*l+([0]if exp else[])];rhs=[1]
 for j in close:A.append([(m>>j)&1 for k,m in t]+([-1]if exp else[]));rhs.append(0 if exp else B)
 if exp and rep.ineqlin.residual[-1]<1e-6:A.append(cs+[0]);rhs.append(B)
 sol=solve_exact(A,rhs,list(x)+([rep.fun]if exp else[]));X=sol[:l]
 assert min(X)>0 and sum(X)==1;costx=sum(u*c for u,c in zip(X,cs));delta=max(sum(u for u,(k,m)in zip(X,t)if m>>j&1)for j in range(n))
 assert delta==(sol[-1] if exp else B)
 # Recover an exact supporting hyperplane for all terminal retargetings in this palette.
 js=[j for j in range(n)if w[j]>1e-9]; cc=exp and a>1e-9
 AA=[];bb=[];v0=[w[j]for j in js]+([a]if cc else[])+[b]
 if exp:AA.append([1]*len(js)+([0]if cc else[])+[0]);bb.append(1)
 for ix,(k,m) in enumerate(cols):
  if abs(sum(w[j]for j in js if m>>j&1)+a*T[k][0]-b)>1e-7:continue
  AA.append([(m>>j)&1 for j in js]+([T[k][0]]if cc else[])+[-1]);bb.append(0 if exp else -T[k][0])
 dd=solve_exact(AA,bb,v0);W=[F(0)]*n
 for j,v in zip(js,dd):W[j]=v
 A0=dd[-2] if cc else F(0 if exp else 1);B0=dd[-1];assert min(W)>=0 and A0>=0
 for c,gs in T.values():assert A0*c+sum(sum(W[i]for i in g)-max(W[i]for i in g)for g in gs)>=B0
 assert (B0-A0*B==delta and costx<=B and sum(W)==1)if exp else (B0-B*sum(W)==costx)
 print(mode,B,'price',costx,'floor',1-delta,'support',l,'maxden',max(q.denominator for q in X),'facets',len(js),flush=True)
 return dict(mode=mode,B=str(B),cost=str(costx),floor=str(1-delta),y=[[str(u),k,str(m)]for u,(k,m)in zip(X,t)],w=[str(z)for z in W],a=str(A0),b=str(B0))
results=[]
for mode,b in [('floor',F(1,6)),('budget',F(598)),('budget',F(611)),('budget',F(796))]:
 results.append(test(mode,b));P('inputs/mix.json').write_text(json.dumps({'names':K,'benchmarks':results},separators=(',',':'))+'\n')
