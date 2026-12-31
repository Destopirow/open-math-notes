"""Independently read every literal from the stipulated game, including three terminal choices at 611."""
import copy,itertools
from fractions import Fraction as F
from pathlib import Path
code=Path('prior88/src/audit_literal.py').read_text()
exec(compile(code.split('trees=json.loads')[0],'independent-literal','exec'))
def scan(tree,fill=None):
 v={}; ambiguous=[]
 def walk(t,X,b=6,u=frozenset(range(6,10)),d=None):
  assert b>0 and X
  if d is None and len({signal[x]for x in X})==1 and not any(set(z)<=X for z in edge):d=6-b
  if len(t)==1:
   if len(X)>1:ambiguous.append(sorted(X))
   if fill is not None and len(X)>1:assert fill in X;t[0]='S '+fill
   assert d is not None and t[0].startswith('S ') and t[0][2:] in X
   for x in X:assert x not in v;v[x]=(d,b if t[0][2:]==x else -1)
   return
  a=t[0];width=len(a.split()[1]);cells=defaultdict(set)
  for x in X:cells[obs(a,x)].add(x)
  for r,c in t[1]:walk(c,cells.pop(tuple(r)),b-1-int(width in u),u|{width},d)
  assert not cells
 walk(tree,set(g));assert sorted(v)==g
 cost=sum(wt[x]*v[x][0]for x in g);bad=frozenset(x for x,(d,s)in v.items()if s<=0)
 return cost,bad,ambiguous
p87=json.loads(Path('prior87/cert/tickets87.json').read_text())
for p in p87:
 c,b,_=scan(p['tree']);assert(c,375-len(b))==(p['cost'],p['pos'])
base=next(p['tree']for p in p87 if p['cost']==611)
c,b,pairs=scan(base);assert len(pairs)==1 and len(pairs[0])==3
masks=[];costs=[];names=[]
for y in pairs[0]:
 t=copy.deepcopy(base);c,b,_=scan(t,y);assert c==611 and b==set(pairs[0])-{y};masks.append(b);costs.append(c);names.append('611:'+y)
for p in json.loads(Path('prior89/cert/six-tickets.json').read_text()):
 c,b,_=scan(p['tree']);assert c==p['price'] and len(b)==1;masks.append(b);costs.append(c);names.append(str(c)+':'+next(iter(b)))
pf=next(p['tree']for p in json.loads(Path('prior88/cert/tickets.json').read_text())if p['mode']=='lexC' and p['Hopen']=='04')
c,b,_=scan(pf);assert c==813 and not b;masks.append(b);costs.append(c);names.append('perfect')
assert sorted(costs)==[611]*3+[796,796,799,799,803,803,813] and len(set.union(*(set(y)for y in masks)))==9
print('ten physical tickets: '+', '.join(names))
def mixture(p):
 s=1-p;prob=[F(0)]*10;t=F(1)
 for cost,cap in [(611,3*s/2),(796,2*s),(799,2*s),(803,2*s),(813,1)]:
  rows=[i for i,c in enumerate(costs)if c==cost];a=min(t,cap)
  for i in rows:prob[i]=a/len(rows)
  t-=a
 assert sum(prob)==1 and all(a>=0 for a in prob)
 fail=max(sum(q for q,m in zip(prob,masks)if x in m)for x in g);assert 1-fail>=p
 C=sum(q*c for q,c in zip(prob,costs));Y=sum(q*(375-len(m))for q,m in zip(prob,masks))
 return C,1-fail,Y,prob
for p in [F(0),F(1,3),F(5,7),F(9,11),F(5,6),F(13,15),F(368,385),F(1)]:
 C,mn,Y,pr=mixture(p);print('p',p,'C',C,'minimum',mn,'Epositive',Y,'payouts','/'.join('('+str(v)+')'for v in pr))
assert mixture(F(5,6))[:2]==(F(2254,3),F(5,6));assert mixture(F(368,385))[:2]==(796,F(368,385))
