from board import *
class Front:
 def __init__(self,mode):
  self.m=mode;self.d=menus(mode,False);self.cheap={}
  masks=collections.defaultdict(list)
  for row in P('cert/singleton-masks.tsv').read_text().splitlines():
   k,q,m,i,*h=row.split()
   if int(m)==mode:masks[(k,q,int(i))].append(tuple(map(int,h)))
  for row in P('inputs/cheap-upper.tsv').read_text().splitlines()[1:]:
   k,q,_,z,s=row.split();up=int([z,s][mode-1]);a=command(int(k),q)
   if up<0:continue
   gs=split(a,range(129));opt={g[0]:masks[k,q,g[0]]for g in gs.values()if len(g)>2};assert all(opt.values())
   b=[2 if len(gs[lab(a,t)])>2 else 4 for t in C];self.cheap[a]=(up,b,opt)
 def oracle(self,prices,base=True,onlypaid=False):
  u=[x+int(base)*y for x,y in zip(prices,w)];ret=[]
  for q,gg in self.d.items():
   rows={g:max(z,key=lambda p:sum(u[i]*x for i,x in zip(g,p[0])))for g,z in gg.items()};v=vec(q,rows);s=sum(a*b for a,b in zip(w,v));ret.append((q,v,s))
  if not onlypaid:
   for q,(s,b,opts)in self.cheap.items():
    v=b.copy()
    for hs in opts.values():
     for i in max(hs,key=lambda h:sum(prices[j]for j in h)):v[i]+=1
    ret.append((q,v,s))
  return ret
def solve(mode):
 from scipy.optimize import linprog
 import numpy as np
 O=Front(mode);cols={};inds=collections.Counter()
 for t in get(f'cert/tickets-{mode}-lower.json'):
  v=[trace(t['tree'],i)for i in range(129)];cols[tuple(v),t['s']]=1
 for j in range(500):
  c=list(cols);A=np.array([k[0]for k in c]).T;ss=np.array([k[1]for k in c]);lp=linprog(-ss,A_ub=-A,b_ub=-np.ones(129),A_eq=[np.ones(len(c))],b_eq=[1],bounds=(0,None));assert lp.success
  prices=list(-lp.ineqlin.marginals);val=-lp.fun;new=0
  for q,v,s in O.oracle(prices):
   if s+sum(y*(x-1)for x,y in zip(v,prices))>val+1e-7:
    assert (tuple(v),s)not in cols;cols[tuple(v),s]=1;inds[q]+=1;new+=1
  if not new:break
 else:assert False
 d=[F(float(x)).limit_denominator(10**7)for x in prices];p=F(val).limit_denominator(10**7);all0=O.oracle(d);assert p==max(s+sum(y*(x-1)for x,y in zip(v,d))for q,v,s in all0)
 print(mode,'fully priced bound',p,'master rounds',j+1,'columns',len(cols),'dual',[(C[i],str(v))for i,v in enumerate(d) if v],'binding',[q for q,v,s in all0 if p==s+sum(y*(x-1)for x,y in zip(v,d))]);save(f'cert/prices-{mode}.json',{C[i]:str(x)for i,x in enumerate(d)if x})
if __name__=='__main__':
 for m in (1,2):solve(m)

