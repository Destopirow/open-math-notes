"""Discovery of complete physical policies. Floating LP discovers; the artifact is the rational ticket list."""
import os,sys
from pathlib import Path as P
cur=P.cwd();base=P(sys.argv[2]).resolve();os.chdir(base)
from board import *
from board import vec as merge_vector
from copy import deepcopy
from pathlib import Path as P
import sys,os
m=int(sys.argv[1]);wdir=cur/'work'
os.chdir(base);paid=menus(m,False);real=collections.defaultdict(lambda:collections.defaultdict(lambda:[{},{}]));world=tuple(range(129))
def acceptable(v):return (min(v)>=0 and v.count(0)<=2) if m==1 else sum(x<=0 for x in v)<=1
free={}
def info(q):
 if q not in free:free[q]=[(a,b,tuple(g))for (a,b),g in split('G '+q+' 1',world).items()]
 return free[q]
def add(q,g,t):
 # A single group alone is allowed to use the exception; do not relax other groups.
 b=4;u=U|{len(q)};v=tuple(trace(t,i,b,u)for i in g)
 if not acceptable(v):return
 real[q][tuple(g)][int(min(v)<1)].setdefault(v,t)
def tree(t):
 act=t[0];a=act.split()
 if len(a)!=3 or a[0]!='G' or a[2]!='1' or len(a[1])in U:return
 q=a[1];h={tuple(l):n for l,n in t[1]}
 for i,j,g in info(q):add(q,g,h[i,j])
for md in (1,2):
 for t in get(f'cert/lottery-{md}.json'):tree(t['tree'])
for f in P('inputs').glob('*.physical.json'):tree(get(f))
tree(compile(get(P(__file__).resolve().parents[1]/'inputs/r75-140.json'),world,5,U))
G={10*a+b:g for a,b,g in info('04')};b=4;u=U|{2}
for row in P('cert/paid45-menu.tsv').read_text().splitlines():
 md,v,raw=row.split(maxsplit=2)
 if int(md) in [0,m]:add('04',G[0],compile(json.loads(raw),G[0],b,u))
def replay_rows(q,filename):
 if not P(filename).exists():return
 G={10*a+b:g for a,b,g in info(q)};u=U|{len(q)}
 for l in P(filename).read_text().splitlines():
  s=l.split(' ',6)
  if len(s)!=7 or not s[0].isdigit()or s[5]!='0'or s[-1]=='-':continue
  j=int(s[1]);raw=json.loads(s[-1]);add(q,G[j],compile(raw,G[j],4,u))
replay_rows('04','cert/support.tsv')
g41=next(g for a,b,g in info('04020')if len(g)==41)
def bet(x,s):
 if isinstance(x,list):return ['guess',s]if x==['pass']and s else [bet(v,s)for v in x]
 return x
for l in P('cert/graph.tsv').read_text().splitlines():
 a,b,f,s=l.split(maxsplit=3)
 if f=='1':
  for n in [None,a,b]:add('04020',g41,compile(bet(json.loads(s),n),g41,4,U|{5}))
for f in sorted(wdir.glob('ref-*.tsv')):replay_rows(f.name.split('-')[1].split('.')[0],f)
for f in sorted(wdir.glob('extra_*.tsv')):replay_rows(f.name.split('_')[1],f)
opts={}
for q,gs in paid.items():opts['paid/'+q]={g:{tuple(v):t for v,t in l}for g,l in gs.items()}
for q in list(real):
 for defect in [None,*[g for i,j,g in info(q)]]:
  h={g:{**real[q][g][0],**(real[q][g][1]if g==defect else {})}for i,j,g in info(q)}
  if all(h.values())and (defect is None or real[q][defect][1]):opts['cheap/'+q+'/'+('strict'if defect is None else str(defect[0]))]=h
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
eq=1;row=[];col=[];vv=[];wR=[];cc=[];A=[];Gid={};R=list(opts);Rix={r:j for j,r in enumerate(R)}
for r in R:
 j=Rix[r];row.append(0);col.append(j);vv.append(1);wR.append(0);A.append({})
xs={};N=len(R)
for r,gs in opts.items():
 for g,ls in gs.items():
  row.append(eq);col.append(Rix[r]);vv.append(-1)
  for vec,tr in ls.items():
   xs[N]=(r,g,vec,tr);row.append(eq);col.append(N);vv.append(1);wR.append(sum(w[i]*v for i,v in zip(g,vec)));A.append(dict(zip(g,vec)));N+=1
  eq+=1
ae=coo_matrix((vv,(row,col)),shape=(eq,N));r0=[];c0=[];v0=[]
for j,a in enumerate(A):
 for i,v in a.items():r0.append(i);c0.append(j);v0.append(-v)
ag=coo_matrix((v0,(r0,c0)),shape=(129,N));lp=linprog(-np.array(wR),A_eq=ae,b_eq=np.r_[1,np.zeros(eq-1)],A_ub=ag,b_ub=-np.ones(129),bounds=(0,None));assert lp.success
rat=lambda x:F(float(x)).limit_denominator(10**6)
d={C[i]:str(rat(-p))for i,p in enumerate(lp.ineqlin.marginals)if p<-1e-9}
b=rat(-lp.fun);chosen={};tickets=[]
for r,j in Rix.items():
 if lp.x[j]<1e-9:continue
 p=rat(lp.x[j]);chosen[r]=str(p);ds={}
 for k,(key,g,v,t)in xs.items():
  if key==r and lp.x[k]>1e-9:ds.setdefault(g,[]).append([k,rat(lp.x[k])])
 assert len(ds)==len(opts[r])and all(sum(v for k,v in ls)==p for ls in ds.values())
 while p:
  dm=min(v[0][1]for v in ds.values());p-=dm;rows={g:xs[vs[0][0]][2:]for g,vs in ds.items()};q=r.split('/')[1]
  if r.startswith('cheap/'):
   tr=['G '+q+' 1',[[[a,z],rows[g][1]]for a,z,g in info(q)]]
  else:tr=full(q,rows)
  v=[trace(tr,i)for i in world];assert v==merge_vector(q,rows)and acceptable(v)
  tickets.append({'q':r,'p':str(dm),'s':sum(wi*x for wi,x in zip(w,v)),'tree':tr})
  for ls in ds.values():
   ls[0][1]-=dm
   if ls[0][1]==0:ls.pop(0)
tv=[sum(F(t['p'])*trace(t['tree'],i)for t in tickets)for i in world]
assert min(tv)>=1 and sum(F(t['p'])for t in tickets)==1 and b==sum(wi*v for wi,v in zip(w,tv))
save(cur/f'cert/primal-{m}.json',tickets);save(cur/f'cert/lowerprice-{m}.json',d);print(m,'LB',b,'tickets',len(tickets),'roots',chosen,'dual',d,flush=True)
