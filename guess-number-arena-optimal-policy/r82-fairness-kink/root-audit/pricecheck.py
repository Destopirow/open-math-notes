import os,sys,json
from pathlib import Path
from fractions import Fraction as Q
from collections import defaultdict
from math import lcm
base=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(base/'src'),str(base/'inputs/base/src')]
import tempfile,shutil
tmp=Path(tempfile.mkdtemp(prefix='r82-pricecheck-'))
shutil.copytree(base/'inputs/base/inputs',tmp/'inputs')
shutil.copytree(base/'inputs/base/cert',tmp/'cert')
for f in ['local-14.json','global-upper-1.json','global-upper-2.json']:shutil.copyfile(base/'cert'/f,tmp/'cert'/f)
os.chdir(tmp)
from outer82 import Model
from pricing import Front
from credit import Credit
from board import C,w
for m,target in [(1,Q(1636151,9112)),(2,Q(1978,11))]:
 cert=json.load(open(f'cert/global-upper-{m}.json'))
 d=[Q(cert['price'].get(t,0))for t in C];assert min(d)>=0
 den=lcm(*(v.denominator for v in d));u=[int((v+x)*den)for v,x in zip(d,w)]
 f=Front(m);c=Credit(f);vals={}
 for q,g in f.d.items():
  chosen=[max(sum(u[i]*x for i,x in zip(k,s))for s,t in rows)for k,rows in g.items()]
  vals[q]=Q(sum(chosen),den)-sum(d)
 for act,data in cert['cheap'].items():
  a=Model(m,only=act,price=u,prior=(f,c));col=defaultdict(Q);rhs=Q(0)
  for k,tag in enumerate(['y','lam']):
   for j,z in data[tag].items():
    j=int(j);z=Q(z);assert 0<=j<len(a.row[k]) and (k==1 or z>=0)
    row,b=a.row[k][j];rhs+=z*b
    for i,x in row.items():col[i]+=z*x
  res=sum(max(Q(0),a.obj[i]-col[i])for i in range(len(a.names)))
  vals[act]=(rhs+3*res)/den-sum(d)
 assert len(vals)==46 and max(vals.values())==target
 print('rootwise independent dual dot-products',m,'roots',len(vals),'max',target,'binding',[q for q,v in vals.items()if v==target])
