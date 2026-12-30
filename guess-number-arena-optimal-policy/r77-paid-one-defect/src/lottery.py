"""Discovery uses linear programming; audit uses fractions only. No random seed, no sampled names."""
from replay import *
import itertools
from fractions import Fraction
def alternatives(p,C,b,u):
 # Each signed witness's exceptional terminal permits both choices of tied one-coin pair; treat other actions literally.
 if not isinstance(p,list) or p[0] not in ('guess','pass') and not isinstance(p[0],int):return []
 if p[0] in ('guess','pass'):
  if len(C)==2:return [['guess',t] for t in sorted(C)]+[['pass']]
  return []
 k,q,ch=p;d=split(C,k,q);out=[]
 for j,(t,x)in enumerate(ch):
  for alt in alternatives(x,d[reply(k,q,t)],b-1-(len(q)in u),u|{len(q)}):
   z=deepcopy(p);z[2][j][1]=alt;out.append(z)
 return out
def gather():
 A,_=entry();trees();C,p,b,u=None,None,None,None
 nat=read('inputs/A.native.json');p,C,b,u=follow(nat,A,8,{8,9},route);menu={};vec={}
 def put(tag,p):
  v=run(p,C,b,u);a=tuple(v[t]for t in C)
  if a not in vec:vec[a]=tag;menu[tag]=(p,v)
 put('186-native',p)
 for m in ('positive','onewrong'):put('r76-'+m,follow(read('inputs/A.'+m+'.json'),A,8,{8,9},route)[0])
 for path in sorted(Path('inputs/lottery').glob('*.json')):put(path.stem,json.loads(path.read_text()))
 for path in sorted(Path('work').glob('F-132-*.json')):
  p=json.loads(path.read_text());put(path.stem,p)
  for j,v in enumerate(alternatives(p,C,b,u)):put(path.stem+'-'+str(j),v)
 for m in (0,1):
  base=read('cert/129.'+('signed1' if m else 'zero2')+'.json')
  for i,l in enumerate(Path('cert/fair18-'+str(m)+'.tsv').read_text().splitlines()):
   tr=json.loads(l.split(maxsplit=18)[-1]);p=bind(base,C,[(132,'246858301',(2,3))],tr)
   put(f'F-132-fair-{m}-{i}',p)
 return C,menu
def trees():pass
def main():
 from scipy.optimize import linprog
 import numpy as np
 C,menu=gather();tags=list(menu);a=np.array([[menu[t][1][z]for t in tags]for z in C]);w=np.array([wt(t)for t in C]);score=w@a
 for mode in ('paid-one','all-one','all'):
  ids=[i for i,t in enumerate(tags) if mode=='all' or (mode!='paid-one' or t.startswith('F-132-'))and sum(a[:,i]<=0)<=1]
  r=linprog(-score[ids],A_ub=-a[:,ids],b_ub=-np.ones(len(C)),A_eq=np.ones((1,len(ids))),b_eq=[1],bounds=(0,None))
  if not r.success:print(mode,'infeasible');continue
  weights=[(i,Fraction(float(x)).limit_denominator(1000000))for i,x in zip(ids,r.x)if x>1e-9]
  assert sum(x for i,x in weights)==1;expected={t:sum(x*menu[tags[i]][1][t]for i,x in weights)for t in C};assert min(expected.values())>=1
  total=sum(wt(t)*x for t,x in expected.items())
  print(mode,'menu size',len(ids), 'weighted expected',total,'floor',min(expected.values()),'support',[(tags[i],str(x),int(score[i]))for i,x in weights])
  wr('cert/lottery-'+mode+'.json',[{'source':tags[i],'p':[x.numerator,x.denominator],'tree':menu[tags[i]][0]}for i,x in weights])
if __name__=='__main__':main()
