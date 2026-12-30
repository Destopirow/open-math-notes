from fractions import Fraction as F
from pathlib import Path
import itertools, collections
C=[s.split()[0]for s in Path('inputs/parent4').read_text().splitlines()[1:]]
rows=[l.split()for l in Path('inputs/R77-final-root.tsv').read_text().splitlines()[1:]]
assert sum(int(r[2])for r in rows if int(r[3])>=0)==2600
best=[r for r in rows if r[3:] ==['181','181']];runners=[r for r in rows if r[3:]==['180','180']]
assert len(best)==len(runners)==2 and all(int(m)==100 for k,q,m,*_ in best+runners)
assert [(q,int(k)-128)for k,q,*_ in best]==[('246858301',4),('246858301',5)]
assert [(q,int(k)-128)for k,q,*_ in runners]==[('746850381',4),('746850381',5)]
assert all(int(r[3])==int(r[4])and int(r[3])<=181 for r in rows)
sz={'zero':['046258317','276458310'],'signed':['046257381','046258317','046758312','276450381','276458310']}
def reply(q,t,c):
 z=[i<len(t)and x==t[i]for i,x in enumerate(q)]
 return sum(z[:c]),sum(z[c:])
for fmt in ['24{}8{}8301','74{}8{}0381']:
 patterns=set()
 for a,b,c in itertools.product('0123456789','0123456789',[4,5]):
  q=fmt.format(a,b);h=collections.Counter(reply(q,t,c)for t in C)
  pat=tuple(tuple(h[reply(q,t,c)] for t in z)for z in sz.values());patterns.add(pat)
 expected=((18,18),(18,18,18,18,18))if fmt.startswith('24')else ((19,18),(5,19,19,1,18));assert patterns=={expected}
 print(fmt,'multiplicity 200; vulnerable group sizes',expected)
for mode,u,coef,cp,up180,goal in [('zero',F(1,2),F(2,3),174,F(2),F(542,3)),('signed',F(3,5),F(5,8),175,F(11,5),F(723,4))]:
 # D is expectation under a FIXED dual distribution on the named vulnerable rows. Uppers (score, D).
 classes=[(181,u),(180,F(2)),(180,up180),(179,F(3)),(cp,F(4))]
 assert max(F(s)+coef*(d-u)for s,d in classes)==181
 assert 181-coef*(1-u)==goal
 print(mode,'for every lottery E[S] +',coef,'(E[D] -',u,') <= 181; if every name expected >=1, E[S] <=',goal,'(bound, not attainment)')

