"""Independent literal DAG evaluator."""
from pathlib import Path as P
from fractions import Fraction as F
import json,hashlib
from collections import Counter
exec(compile(P('p88/src/audit_literal.py').read_text().split('trees=json.loads')[0],'independent-physical-names','exec'))
J=lambda f:json.loads(P(f).read_text());d=J('work/full-dag.json');p=J('inputs/two.json');hh=sorted(y for y in h if obs('R 25046',y)==obs('R 25046',h[0]));assert len(hh)==45 and hh==J('p86/cert/frontier.json')['hard']
W=list(map(int,P('inputs/test-weights.txt').read_text().split()));dist=Counter();badmass=Counter();cost=0;support=Counter()
for j,(weight,C,hit,raw)in enumerate(p['tickets']):
 key='T%02d'%j;pr,i=d['roots'][key];assert pr==C;by={};w=F(weight)
 def go(i,cell,bal=6,used=frozenset(range(6,10)),stop=None):
  assert cell and bal>0
  if stop is None and len({signal[y]for y in cell})==1 and not any(set(e)<=cell for e in edge):stop=6-bal
  n=d['nodes'][i];a=n[0]
  if len(n)==1:
   assert a[:2]=='S ' and a[2:]in cell and stop is not None
   for y in cell:assert y not in by;by[y]=(stop,bal if y==a[2:]else -1)
   return
  width=len(a.split()[1]);parts=defaultdict(set)
  for y in cell:parts[obs(a,y)].add(y)
  for r,k in n[1]:assert k<i;go(k,parts.pop(tuple(r)),bal-1-int(width in used),used|{width},stop)
  assert not parts
 go(i,set(g));assert sorted(by)==g and len(by)==375 and sum(wt[y]*v[0]for y,v in by.items())==C
 miss={y for y,v in by.items()if v[1]<=0};assert miss=={y for i,y in enumerate(hh)if not(int(hit)>>i&1)}
 for y in miss:badmass[y]+=w
 loss=sum(W[hh.index(y)]for y in miss);assert 83*C+loss==51181
 cost+=w*C;dist[C]+=w;support[C]+=1
 dig=hashlib.sha256(json.dumps(sorted((y,*v)for y,v in by.items()),separators=(',',':')).encode()).hexdigest()
 print(key,'p',w,'C',C,'positive',375-len(miss),'weighted_loss',loss,'trajectory SHA256',dig)
assert len(d['roots'])==len(p['tickets'])==42 and sum(dist.values())==1 and cost==F(148408,249) and max(badmass.values())==F(1,6)
assert all(not W[i] or badmass[y]==F(1,6)for i,y in enumerate(hh))
print('literal paths',42*375,'support',sorted(support.items()),'mass',sorted(dist.items()),'mean price',cost,'mean coins',cost/400,'minimum success',1-max(badmass.values()),'tight names',sum(badmass[y]==F(1,6)for y in g))
