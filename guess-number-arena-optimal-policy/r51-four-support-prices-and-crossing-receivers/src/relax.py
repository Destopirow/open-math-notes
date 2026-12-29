from dual import read
import json, numpy as np, sys
from scipy.sparse import coo_matrix
from scipy.optimize import linprog
from pathlib import Path
W,N,T,B,O=read(); nt=len(W); nn=len(N);D={s:i for i,(s,w) in enumerate(W)};sw=str.maketrans('12','21');P=[D[t.translate(sw)] for t,w in W]
def model(k0,k1):
 # name -> positive node, fallback -> any tree's unreserved deepest accessible slot. Compact y = free colors after local stops.
 # collapse zero-credit subtrees to previous node: no more positive reward
 pos=[v for v,b in enumerate(B) if b]; idx={v:i for i,v in enumerate(pos)}; nv=len(pos); par=[-1]*nn; leaf=[0]*nt
 for v in pos:
  for ch in N[v]:par[ch]=v
  for t in T[v]:leaf[t]=v
 c=[];er=[];ec=[];ed=[];rhs=[1]*nt;ur=[];uc=[];ud=[];rb=[];mapping=[];wts=[w for t,w in W]
 def var(cost,el,ul=[],mp=None):
  j=len(c);c.append(cost);mapping.append(mp)
  for i,x in el:er.append(i);ec.append(j);ed.append(x)
  for i,x in ul:ur.append(i);uc.append(j);ud.append(x)
  return j
 def row(x):rhs.append(x);return len(rhs)-1
 def urow(x):rb.append(x);return len(rb)-1
 for g,cap in enumerate((k0,k1)):
  def perm(t):return P[t] if g else t
  eq=[row(cap if v==0 else 0) for v in pos]
  urids=[urow(0) for _ in W]
  for v in pos:
   ins=[(eq[idx[v]],1)]+[(eq[idx[ch]],-1) for ch in N[v] if ch in idx]
   outs=[(urids[t],-1) for t in T[v] if leaf[t]==v]
   var(0,ins,outs,('y',g,v))
   for t in T[v]:
    var(-wts[t]*B[v],[(perm(t),1),(eq[idx[v]],1)],mp=('x',g,perm(t),v))
  for t in range(nt):var(0,[(perm(t),1)],[(urids[t],1)],('j',g,perm(t)))
 A=coo_matrix((ed,(er,ec)),shape=(len(rhs),len(c))).tocsr()
 U=coo_matrix((ud,(ur,uc)),shape=(len(rb),len(c))).tocsr()
 print('LP',k0,k1,'dim',A.shape,U.shape,'nnz',A.nnz+U.nnz,flush=True)
 res=linprog(c,A_ub=U,b_ub=rb,A_eq=A,b_eq=rhs,bounds=(0,None),method='highs',options={'time_limit':180})
 print(res.message,res.fun,flush=True);assert res.x is not None
 pr=np.zeros(nt); ys=[{},{}]; xx=[{},{}]
 for val,mp in zip(res.x,mapping):
  if mp[0]=='y':ys[mp[1]][mp[2]]=float(val)
  else:
   if mp[1]==1:pr[mp[2]]+=val
   if mp[0]=='x' and val>.000001:xx[mp[1]][str(mp[2])+','+str(mp[3])]=float(val)
 print('split',sum((1e-5<pr)&(pr<1-1e-5)),len(pr),'y fractional',sum(1 for m in ys for y in m.values() if abs(y-round(y))>1e-5),flush=True)
 out={'k':[k0,k1],'value':-res.fun,'prob':list(pr),'remaining':ys,'x':xx}
 Path(f'work/relax{k0}-{k1}.json').write_text(json.dumps(out,separators=(',',':')))
if __name__=='__main__':model(*map(int,sys.argv[1:]))
