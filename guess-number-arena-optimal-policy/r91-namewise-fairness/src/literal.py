"""No quantitative optimizer/search imports; read only literal physical question-answer DAG."""
import json,hashlib,sys
from pathlib import Path as P
from fractions import Fraction as F
from collections import Counter
code=P('p88/src/audit_literal.py').read_text().split('trees=json.loads')[0]
exec(compile(code,'independent-p88-primitive','exec'))
J=lambda f:json.loads(P(f).read_text());d=J('cert/trees-dag.json'); hard=J('p86/cert/frontier.json')['hard']; w585=J('inputs/primal585.json')
seen=[];results={};wrows=[]
def check(root):
 by={};amb=[]
 def walk(i,x,bal=6,u=frozenset(range(6,10)),cost=None):
  assert x and bal>0;i=int(i);t=d['nodes'][i];o=t[0]
  if cost is None and len({signal[y]for y in x})==1 and not any(set(z)<=x for z in edge):cost=6-bal
  if len(t)==1:
   assert o.startswith('S ') and o[2:]in x and cost is not None
   if len(x)>1:amb.append(sorted(x))
   for y in x:assert y not in by;by[y]=(cost,bal if o[2:]==y else -1)
   return
  w=len(o.split()[1]);z=defaultdict(set)
  for y in x:z[obs(o,y)].add(y)
  for r,j in t[1]:assert j<i;walk(j,z.pop(tuple(r)),bal-1-int(w in u),u|{w},cost)
  assert not z
 walk(root,set(g));assert sorted(by)==g
 C=sum(wt[y]*c for y,(c,v)in by.items());bad=sorted(y for y,(c,v)in by.items()if v<=0);dig=hashlib.sha256(json.dumps(sorted((y,*z)for y,z in by.items()),separators=(',',':')).encode()).hexdigest()
 return C,bad,amb,dig
for name,(price,i)in d['roots'].items():
 c,b,amb,di=check(i);assert c==price;res=results[name]={'C':c,'bad':b,'amb':amb};seen.append([name,c,375-len(b),di])
 if name.startswith('A'):
  j=int(name[1:]);weight,_,h,_=w585[j];assert set(b)=={t for i,t in enumerate(hard)if not h>>i&1};wrows.append((F(weight),b))
 if name.startswith('M'):assert len(b)==2 and sum(1<<hard.index(t)for t in b)==int(name[1:])
floors=[sum(w for w,b in wrows if t not in b)for t in g]
assert len(wrows)==39 and sum(w for w,b in wrows)==1 and min(floors)==F(12682,17563)
assert len(d['roots'])==104 and len(d['nodes'])>375
for n,c,counts,dig in seen:print(n,c,counts,dig)
print('roots',len(seen),'literal paths',375*len(seen),'DAG nodes',len(d['nodes']),'min-price minimum',min(floors),'tight names',floors.count(min(floors)))
P('work/templates.json').write_text(json.dumps(results,separators=(',',':'))+'\n')
