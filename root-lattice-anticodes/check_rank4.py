#!/usr/bin/env python3
"""Exact rank-four root-lattice anticode replay (Python 3.10+, NumPy).

No floating point calculations, growing-diameter searches or solvers.
See RANK4.md for the analytic reduction and the Brion interpolation.
"""
from itertools import combinations,permutations,product
from collections import defaultdict,Counter
from fractions import Fraction as Fr
from math import comb
import numpy as np

E=list(combinations(range(5),2))
def labels():
 for l in product(range(3),repeat=9):
  L=l+(0,)
  if any(not (0<=L[i]-L[j]<=1) for i,e in enumerate(E)
         for j,f in enumerate(E) if i<j and len(set(e)&set(f))==1):
   continue
  yield L
def reflect_profile(k,p):
 if k:
  kk=5-k;A=1
 else:
  kk=0;A=0
 W=max(p)
 coord={e:i for i,e in enumerate(E)}
 pp=tuple(W-p[coord[tuple(sorted((4-i,4-j)))]] for i,j in E)
 return kk,pp,A,W
def central():
 for eps,k,p in product((0,1),range(5),labels()):
  kk,pp,A,W=reflect_profile(k,p)
  R=Fr(eps,2)
  def thresh(b,k,p):
   T=max(sum(f for e,f in zip(E,p) if i in e)-2*(i<k) for i in range(5))
   return max(b+W+1,R+1,eps+1-b,2*b-R+Fr(T,2))
  for b in range(-W-1,2+eps):
   for a in range(-8,9):
    if a<thresh(b,k,p) and eps-a-A<thresh(eps-b-W,kk,pp):
     yield eps,k,p,a,b
def cap_formulas(v,k,p):
 d=[int(i<k) for i in range(5)]
 dz=[sum(f for e,f in zip(E,p) if i in e)-2*d[i] for i in range(5)]
 l=max(dz);m=max(p);m_a=max(d)
 for (i,j),f in zip(E,p):
  h=l+d[i]+d[j]-f
  c=2*f+sum(g for e,g in zip(E,p) if i not in e and j not in e)
  z=2-f+m+m_a
  w1=max(g for e,g in zip(E,p) if i in e and j not in e)
  w2=max(g for e,g in zip(E,p) if j in e and i not in e)
  tests=[v+Fr(l,2)-m-1, 2*v+Fr(l,2)-1, 3*v+Fr(l,2)-1,
         2*v+h-1-f, v-Fr(l-1,2)-d[i]+h-1, v-Fr(l-1,2)-d[j]+h-1,
         2*v-w1+h-1,2*v-w2+h-1,v-Fr(l-1,2)+f-d[i]-w2+h-1,
         v-Fr(l-1,2)+f-d[j]-w1+h-1,2*v+f-w1-w2+h-1]
  A=2*v+c+1-h; X=4*v+c+3-f; B=8*v+c+h; K=6*comb(z,2)
  pol=[2*v+2*c+3-2*h-2*f,
       X*(X-1)-K+A*(2*X-1)-2-3*B,
       A*(X*(X-1)-K)-2*B]
  yield ((i,j),pol,tests)
I={e:i for i,e in enumerate(E)}
S=[tuple(i for i in range(4) if 1<<i&s) for s in range(1,16)]
def offsets(e,k,p,u,v):
 def up(T):
  if len(T)==1:return u+int(T[0]<k)
  if len(T)==2:return v+p[I[T]]
  return e-up(tuple(i for i in range(5) if i not in T))
 h=np.array([up(T) for T in S])
 return np.concatenate((h,e-h))

def det3(H):
    a,b,c=H[:,0,0],H[:,0,1],H[:,0,2]
    d,e,f=H[:,1,0],H[:,1,1],H[:,1,2]
    g,h,i=H[:,2,0],H[:,2,1],H[:,2,2]
    return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)


def verify_geometry(cands,R0):
    # Rows of the nonempty chart subset sums, then their negatives.
    U=np.array([[int(bool(s>>i&1)) for i in range(4)] for s in range(1,16)],dtype=np.int64)
    forms=np.concatenate((U,-U))
    basis=np.array(list(combinations(range(30),4)),dtype=np.intp)
    B=forms[basis]
    adj=np.zeros_like(B)
    for i,j in product(range(4),repeat=2):
        minor=B[:,[a for a in range(4) if a!=i],:][:,:,[b for b in range(4) if b!=j]]
        adj[:,j,i]=(-1)**(i+j)*det3(minor)
    determinant=np.sum(B[:,0,:]*adj[:,:,0],axis=1)
    use=determinant!=0
    B,basis,adj,determinant=B[use],basis[use],adj[use],determinant[use]
    assert len(B)==15040
    q=np.abs(determinant)
    adj*=np.sign(determinant)[:,None,None]
    assert np.all(adj@B==q[:,None,None]*np.eye(4,dtype=np.int64))
    # R_j is q times u_j times the inverse active row matrix.
    T=np.einsum('ij,kjl->kil',forms,adj)
    G=q[:,None]-T.sum(axis=-1)
    good=(G>=0).all(axis=1)
    assert good.sum()==1160
    assert np.all(adj[good].sum(axis=2)%q[good,None]==0)
    data=np.stack([offsets(*p) for p in cands],axis=1)
    assert np.max(data)==7 and np.min(data)==-6
    for start in range(0,len(B),32):
        rng=slice(start,start+32)
        t,gr,gh=T[rng],G[rng],good[rng]
        S=q[rng,None,None]*data[None,:,:]-np.einsum('ijk,ikp->ijp',t,data[basis[rng]])
        S+=R0*gr[:,:,None]
        assert np.all(np.where((gh[:,None]&(gr>0))[:,:,None],S>0,True))
        assert np.all(np.where(~gh[:,None],np.any((gr<0)[:,:,None]&(S<0),axis=1),True))
    print('stability and integral leading slopes verified:', len(B),'bases,',len(cands),'profiles',flush=True)


def verify_improvement():
    count=0
    min_third=10**6
    min_poly=10**6
    for k,p in product(range(5),labels()):
        # Use v=2+j/2, j nonnegative integer, a forward-difference
        # certificate for the three coefficients as polynomials in j.
        at=[list(cap_formulas(2+Fr(j,2),k,p)) for j in range(4)]
        for i in range(10):
            edge=at[0][i][0]
            assert min(at[0][i][2])>=0
            for entry in range(3):
                dif=[row[i][1][entry] for row in at]
                if entry==2:
                    min_third=min(min_third,dif[0])
                    assert dif[0]>0
                while dif:
                    assert dif[0]>=0
                    min_poly=min(min_poly,dif[0])
                    dif=[b-a for a,b in zip(dif,dif[1:])]
            count+=1
    print('boundary improvement cases:',count,'minimum positive constant',min_third,flush=True)
def sortgroups(T):
 groups=defaultdict(list)
 for g in range(2*T+1):
  for h in range(2*T+1-g):
   for i in range(2*T+1-g-h):
    base=4*g+3*h+2*i
    for j in range((-base)%5,2*T+1-g-h-i,5):
     x=-(base+j)//5
     y=x+g;z=y+h;w=z+i;v=w+j
     if min(x,0)+min(y,0)+min(z,0)+min(w,0)+min(v,0)<-T:
      continue
     groups[tuple(min(t,2) for t in (g,h,i,j))].append((v,x,w+v,x+y))
 return {g:np.array(v,dtype=np.int32).T for g,v in groups.items()}

def group_templates(groups):
 pats={}
 for t in sorted(groups):
  c=(0,t[0],t[0]+t[1],sum(t[:3]),sum(t))
  P=np.array(sorted(set(permutations(c))),dtype=np.int16)
  Q=np.stack([P[:,i]+P[:,j] for i,j in E],axis=1)
  B0=c[-1]+c[-2]
  K0=c[0]+c[1]
  pats[t]=(P,Q,c[-1],c[0],B0,K0)
 return pats

def calculate(Rmax,H,selected, verbose=False):
 G=sortgroups(Rmax+H)
 Ts=group_templates(G)
 sz=sum(V.shape[1] for V in G.values())
 queries=defaultdict(list)
 for e,k,p,a,b in selected:queries[e,k,p].append((a,b))
 # All query coordinates lie in these closed ranges after either transform.
 mxA=max(abs(a) for e,k,p,a,b in selected)
 mxB=max(abs(b) for e,k,p,a,b in selected)
 rmesh=np.arange(Rmax+1)
 mA,mB=Rmax+mxA,Rmax+mxB
 C,D=2*mA+1,2*mB+1
 sn=(Rmax+1)*C*D
 coefficients={}
 if verbose:print('ordered representatives',sz,flush=True)
 for e,k,p in sorted(queries):
  gr=[np.zeros(sn,dtype=np.int64) for _ in range(4)]
  ak=np.array([int(i<k) for i in range(5)],dtype=np.int16)
  bk=np.asarray(p,dtype=np.int16)
  for tt,(P,Q,A0,L0,B0,K0) in Ts.items():
   PS=P-ak;QS=Q-bk
   offsets=np.stack((PS.max(axis=1)-A0,PS.min(axis=1)-L0,
                     QS.max(axis=1)-B0,QS.min(axis=1)-K0),axis=1)
   profiles=Counter(map(tuple,offsets))
   V=G[tt]
   for vv,mu in profiles.items():
    A,L,B,K=(V+np.asarray(vv,dtype=np.int32)[:,None])
    m=np.maximum(0,(np.maximum(A-L,B-K)-e+1)//2)
    for j,(xx,yy) in enumerate(product((A,L+e+1),(B,K+e+1))):
     ok=(m<=Rmax)&(xx<=mA)&(yy<=mB)
     if not np.any(ok):continue
     xx1=np.maximum(xx[ok]+mA,0);yy1=np.maximum(yy[ok]+mB,0)
     key=(m[ok]*C+xx1)*D+yy1
     # bincount input is nonnegative integer. Add only occupied bins
     # so the small-array templates do not force a dense mesh update.
     ids,counts=np.unique(key,return_counts=True)
     gr[j][ids]+=mu*counts
  CU=[g.reshape((Rmax+1,C,D)).cumsum(0).cumsum(1).cumsum(2) for g in gr]
  for (a,b) in queries[e,k,p]:
   coefficients[e,k,p,a,b]=(CU[0][rmesh,mA+a+rmesh,mB+b+rmesh]
                          -CU[1][rmesh,mA+a+rmesh,mB+b-rmesh]
                          -CU[2][rmesh,mA+a-rmesh,mB+b+rmesh]
                          +CU[3][rmesh,mA+a-rmesh,mB+b-rmesh])
 return coefficients
def C0(a,b):
 return comb(a,b) if a>=b>=0 else 0
def M(D):
 r=D//2;s=(D+1)//2
 return sum(comb(4,i)*C0(r,i)*C0(s+4-i,4-i) for i in range(5))
def is_canonical(e,k,p,a,b):
 return a==b==0 and ((e==0 and k==0 and sum(p)==0) or
    (e==1 and (k,p) in ((1,tuple(int(0 in v) for v in E)),
                           (4,tuple(int(4 not in v) for v in E)))))
def counts_test(cands):
 R0=26;Rmax=R0+4
 Q=calculate(Rmax,7,cands,True)
 target={e:np.asarray([M(2*r+e) for r in range(Rmax+1)],dtype=np.int64) for e in (0,1)}
 good=[];bad=[];mindiff=100000000;minnewt=[10**9]*5
 for q, counts in Q.items():
  e,k,p,a,b=q
  delta=target[e]-counts
  if is_canonical(*q):
   assert all(delta==0),(q,delta)
   good.append(q)
   continue
  for r in range(Rmax+1):
   if delta[r]<=0: bad.append((q,r,int(delta[r])))
  stats=delta[R0:]
  newts=[]
  for i in range(5):
   newts.append(int(stats[0]))
   stats=np.diff(stats)
  if min(newts)<0 or newts[0]==0: bad.append((q,'newton',newts))
  mindiff=min(mindiff,int(min(delta)))
  minnewt=list(map(min,zip(minnewt,newts)))
 print('canonicals',good,'exceptions',len(bad),bad[:15],flush=True)
 print('smallest noncanonical deficit',mindiff,'minimum Newton coefficients',minnewt,flush=True)
 assert not bad

if __name__ == '__main__':
    patterns=set(labels())
    assert len(patterns)==20
    assert max(sum(f for edge,f in zip(E,p) if i in edge)
               for p in patterns for i in range(5))==6
    for k,p in product(range(5),patterns):
        kk,pp,A,W=reflect_profile(k,p)
        assert kk in range(5) and pp in patterns and max(pp)==W
    candidates=list(central())
    assert len(candidates)==5366
    assert len(set(candidates))==len(candidates)
    verify_improvement()
    verify_geometry(candidates,26)
    counts_test(candidates)
