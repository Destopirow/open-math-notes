exec(open(__import__('pathlib').Path(__file__).resolve().parent/'root-check.py').read().split('from itertools import permutations')[0])
from fractions import Fraction
from collections import Counter
S=sorted(S)
C=split(S,130,'840651')[1,1]
assert len(C)==19 and sum(1<<S.index(t)for t in C)==17581489995301511168
assert set(C)==set(split(S,130,'04005')[0,0])
print('critical 19-name shared mask exact',sum(1<<S.index(t)for t in C))
lines=set();all_positive=set()
for row in json.loads((P/'cert/fan.json').read_text()):
 a,h,l,u,js=row.split(maxsplit=4);a,h,l,u=map(int,(a,h,l,u));z=run(json.loads(js),S,6,{4,7,8,9},{7:h,9:a});x=sum(v for t,v in z.items()if len(t)==9);y=sum(v for t,v in z.items()if len(t)==7)
 assert a*x+h*y==l==u
 lines.add((int(x),int(y)))
 if min(z.values())>0:all_positive.add((int(x),int(y)))
expect={(203,11),(202,15),(196,19),(189,20),(128,21)}
assert expect<=lines and {(202,15),(196,19),(189,20)}<=all_positive
for a,h,l,u,*_ in (x.split()for x in (P/'cert/noerror.tsv').read_text().splitlines()):
 a,h,l,u=map(int,(a,h,l,u));assert l==u
 if (a,h) in {(1,0),(4,1),(0,1),(1,61)}:assert u=={(1,0):202,(4,1):823,(0,1):20,(1,61):1409}[a,h]
print('independent fixed-head signed prior lines',sorted(lines),'positive',sorted(all_positive))
print('PASS root prior mask, all 15 literal weighted policies, no-error endpoint receipts')
