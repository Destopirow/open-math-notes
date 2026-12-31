"""Six literal tickets. Flip only the submission at one observed clean doubleton."""
from pathlib import Path
import copy
from fractions import Fraction as F
code=Path('prior88/src/audit_literal.py').read_text()
exec(compile(code.split('trees=json.loads')[0], 'pinned_literal', 'exec'))
port=[];badnames=set()
for p in json.loads(Path('generated/soft-tickets.json').read_text()):
 for f in [False,True]:
  tr=copy.deepcopy(p['tree']);results={};pairs=[]
  def audit(t,x,coins=6,stock=frozenset((6,7,8,9)),first=None):
   assert x and coins>=1
   if first is None and len({signal[k] for k in x})==1 and all(not set(pair)<=x for pair in edge):first=6-coins
   a=t[0]
   if len(t)==1:
    assert a.startswith('S ') and a[2:] in x and first is not None and 1<=len(x)<=2
    if len(x)==2:
     pairs.append((tuple(sorted(x)),coins))
     if f:a=t[0]='S '+next(k for k in x if k!=a[2:])
    assert set(results).isdisjoint(x)
    results.update({k:(first,coins if k==a[2:] else -1)for k in x});return
   by=defaultdict(set);n=len(a.split()[1]);fee=1+(n in stock);assert fee<coins
   for k in x:by[obs(a,k)].add(k)
   for lab,sub in t[1]:audit(sub,by.pop(tuple(lab)),coins-fee,stock|{n},first)
   assert not by
  audit(tr,set(g)); assert len(pairs)==1 and sorted(results)==g
  rows=[(k,*results[k])for k in g];pos=sum(v>0 for _,c,v in rows);price=sum(c*wt[k]for k,c,v in rows);score=sum(v*wt[k]for k,c,v in rows)
  dig=hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest();bad=[k for k,c,v in rows if v<0]; assert len(bad)==1 and not badnames.intersection(bad)
  badnames.update(bad);assert pos==374 and price==p['price'];print(p['branch'],int(f),price,pos,score,pairs[0][1],bad[0],dig)
  port.append(dict(branch=p['branch'],flipped=f,price=price,positives=pos,score=score,miss=bad[0],digest=dig,tree=tr))
Path('generated/six-tickets.json').write_text(json.dumps(port,separators=(',',':'))+'\n')
for k in [F(0),F(1,2),F(5,8),F(3,4),F(4,5),F(5,6),F(11,12),F(1)]:
 rem=F(1); probs=[]
 for _ in range(6):
  a=min(1-k,rem);probs.append(a);rem-=a
 C=rem*813+sum(a*p['price']for a,p in zip(probs,port))
 assert C==(796 if k<=F(1,2) else 793+6*k if k<=F(3,4) else 781+22*k if k<=F(5,6) else 731+82*k)
 print('portfolio',k,'min-price',C,'literal',*probs,'perfect',rem)
