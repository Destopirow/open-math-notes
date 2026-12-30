"""Structured upper relaxation; integer-coefficient specification, rational dual independently checked."""
from board import *
from pricing import Front
from credit import Credit
from hashlib import sha256
from collections import defaultdict
import sys
def plus(e,i,x):
 if not x:return
 e[i]=e.get(i,0)+x
 if not e[i]:del e[i]
class Model:
 def __init__(self,m,focus=True,only=None,price=None,prior=None):
  self.names=[];self.row=[[],[]];self.C=m;self.d=[{}for _ in C];self.x={}; self.tags=[];self.focus=focus
  fr,cr=prior if prior else (None,None)
  if fr is None:fr=Front(m);cr=Credit(fr)
  roots=[]
  for q,gs in sorted(fr.d.items()):
   if only is not None:continue
   p=self.var('p/paid/'+q);roots.append(p)
   for g,ls in sorted(gs.items()):
    eq={p:-1}
    for j,(v,t)in enumerate(ls):
     x=self.var(f'paid/{q}/{g[0]}/{j}');plus(eq,x,1)
     for i,k in zip(g,v):plus(self.d[i],x,k)
    self.add(True,eq,0)
  # Each cheap root consumes one known width; allow only stock-preserving equivalence classes.
  for act,(overall,_,_)in sorted(fr.cheap.items()):
   if act in ('G 040 1','G 140 1','G 14020 1','G 02080 2','L 162','L 758','R 25046','R 50462'):continue
   if only is not None and only!=act:continue
   p=self.var('p/'+act);roots.append(p);q=act.split()[1];gdt=split(act,range(129));total={p:-(overall-sum(w))};excs={p:-1}
   for vi in self.d:plus(vi,p,1)
   for label,gl in sorted(gdt.items()):
    g=tuple(gl);B=cr.bounds[act][g];W=sum(w[i]for i in g);mix={p:-1};j0=g[0];spec=act=='G 04020 1'and len(g)==41
    for md in [0,m]:
     ceiling=B[md];ref=0 if not md else (sum(sorted((w[i]for i in g),reverse=True)[:2])if m==1 else 2*max(w[i]for i in g))
     if ceiling<W-ref:continue
     x=self.var(f'x/{act}/{j0}/{md}');plus(mix,x,1)
     if md:plus(excs,x,1)
     pref={};neg={}
     if spec:
      assert md and ceiling==39
      edges=[(C.index(l.split()[0]),C.index(l.split()[1])) for l in P('cert/graph.tsv').read_text().splitlines()if l.split()[2]=='1']
      losses=edges if md==1 else [(i,)for i in sorted(set(sum((list(e)for e in edges),[])))]
      eq={x:-1}
      for j,ls in enumerate(losses):
       t=self.var(f'graph/{p}/{j}');plus(eq,t,1)
       for i in ls:plus(self.d[i],t,-(1 if md==1 else 2));plus(total,t,-(1 if md==1 else 2)*w[i])
      self.add(True,eq,0);continue
     H=[] if len(g)<=2 else list(cr.mask[act,2 if md==2 else 1,j0])
     if len(g)>2:
      # Give each local policy one legal singleton-premium superset; convexify separately by real reply.
      assert H
      if len(H)>1:
       Y=[self.var(f'mask/{x}/{j}')for j in range(len(H))];self.add(True,{x:-1,**{j:1 for j in Y}},0)
      else:Y=[x]
     if md:
      for i in g:neg[i]=self.var(f'loss/{x}/{i}')
      ne={x:-2,**{j:1 for j in neg.values()}};self.add(False,ne,0)
     cap={x:W-ceiling}
     for i in g:
      a=self.var(f'credit/{x}/{i}');pref[i]=a;bonus=max((i in h for h in H),default=False);K=3 if not H else 1+int(bonus)
      if H:
       cc={a:1,x:-1}
       for h,y in zip(H,Y):
        if i in h:plus(cc,y,-1)
       self.add(False,cc,0)
      else:self.add(False,{a:1,x:-3},0)
      if md:
       b=neg[i];dd=1 if md==1 else 2
       # Inc and the loss cannot be earned on the same draw. Also enforces b<=dd*x.
       self.add(False,{a:dd,b:K,x:-K*dd},0)
      plus(self.d[i],a,1);plus(cap,a,w[i]);plus(total,a,w[i])
      if md:plus(self.d[i],b,-1);plus(cap,b,-w[i]);plus(total,b,-w[i])
     self.add(False,cap,0)
     # Transport only proven local halfspaces. Scalar B alone is not a joint price.
     if self.focus and act in ('G 04 1','G 14 1'):
      path=P('cert')/('local-04.json'if act=='G 04 1'else 'local-14.json')
      if path.exists():
       for row in get(path):
        if list(label)!=row['reply'] or row['m']!=md:continue
        d=[F(row['d'].get(C[i],0))for i in g];U0=[w[i]+a for i,a in zip(g,d)];upper=F(row['h']);scale=math.lcm(upper.denominator,*[a.denominator for a in U0])
        c={x:int((sum(U0)-upper)*scale)}
        for i,v in zip(g,U0):
         plus(c,pref[i],int(v*scale))
         if md:plus(c,neg[i],-int(v*scale))
        self.add(False,c,0)
    self.add(True,mix,0)
   self.add(False,excs,0);self.add(False,total,0)
  self.add(only is None,{i:1 for i in roots},1);self.iroots=roots;self.floors=[]
  if only is None:
   for d in self.d:self.floors.append(len(self.row[0]));self.add(False,{i:-a for i,a in d.items()},-1)
  self.obj=defaultdict(int)
  for wi,d in zip(w if price is None else price,self.d):
   for i,a in d.items():self.obj[i]+=wi*a
 def var(self,n):
  i=len(self.names);self.names.append(n);return i
 def add(self,eq,c,b):self.row[int(bool(eq))].append(({i:v for i,v in c.items()if v},b))
 def solve(self,record=True):
  import numpy as np
  from scipy.sparse import coo_matrix
  from scipy.optimize import linprog
  n=len(self.names)
  def sp(rows):
   ii=[];jj=[];vv=[];bs=[]
   for j,(c,b)in enumerate(rows):
    bs.append(b)
    for i,v in c.items():ii.append(j);jj.append(i);vv.append(v)
   return coo_matrix((vv,(ii,jj)),shape=(len(rows),n)).tocsr(),bs
  A,b=sp(self.row[0]);E,f=sp(self.row[1]);z=np.array([-self.obj[i]for i in range(n)])
  lp=linprog(z,A_ub=A,b_ub=b,A_eq=E,b_eq=f,bounds=(0,None),method='highs');assert lp.success,lp.message
  cert0=[]
  for list0 in [lp.ineqlin.marginals,lp.eqlin.marginals]:
   cert0.append({str(i):str(F(float(-v)).limit_denominator(10**7))for i,v in enumerate(list0)if abs(v)>1e-9})
  d={C[i]:cert0[0][str(j)]for i,j in enumerate(self.floors)if str(j)in cert0[0]};print('mode',self.C,'model',n,'ineq',len(b),'eq',len(f),'bound',F(float(-lp.fun)).limit_denominator(10**7),'active roots',[(self.names[j],round(lp.x[j],5))for j in self.iroots if lp.x[j]>1e-7],'floor prices',d,flush=True)
  od={'y':cert0[0],'lam':cert0[1],'d':d}
  safe=self.verify(od)
  if record:save(f'cert/outer-{self.C}.json',od)
  return od,safe
 def verify(self,data):
  n=len(self.names);L=[F(-self.obj[i])for i in range(n)];rhs=0
  for k,vs in enumerate([data['y'],data['lam']]):
   for key,t in vs.items():
    t=F(t);j=int(key);assert 0<=j<len(self.row[k])and(k or t>=0)
    c,b=self.row[k][j];rhs+=b*t
    for i,a in c.items():L[i]+=t*a
  neg=[(i,v)for i,v in enumerate(L)if v<0]
  if neg:print('numerical residual',len(neg),'sum',sum(-v for i,v in neg),'worst',min(x[1]for x in neg),'first',[(self.names[i],str(v))for i,v in neg[:5]])
  # Every nonnegative primal variable <=3: all masses <=1, up to 3 units of credit and 2 of deficit.
  safe=rhs+3*sum(-v for i,v in neg);print('exact safe upper',safe,'sparse dual nonzeros',len(data['y']),len(data['lam']),flush=True);return safe
if __name__=='__main__':
 m=int(sys.argv[1]);a=Model(m);a.solve()if len(sys.argv)<3 else a.verify(get(f'cert/outer-{m}.json'))
