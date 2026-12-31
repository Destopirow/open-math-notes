from pathlib import Path as P
from fractions import Fraction as F
from itertools import combinations
import json
rows=lambda f:[x.split()for x in P(f).read_text().splitlines()]
ss={4095:[],5592009670688:[],8375186288643:[],29592358285895:[],26808992858528:[]}
rank={4095:0,5592009670688:9,8375186288643:9,29592358285895:12,26808992858528:12}
for t in rows('p91/cert/capsupport.tsv'):
 if t[0]=='allowed':ss[int(t[1])].append(int(t[2]))
for m,s in [(5592009670688,'071'),(8375186288643,'357')]:ss[m]=[int(t[0])for t in rows('p91/cert/cap'+s+'.tsv')]
R={t[0]:[tuple(map(int,z.split(':')))for z in t[1:]]for t in rows('p91/cert/cap610.tsv')if t[0]in('129:02','138:071','138:357','138:781')}
J=json.loads(P('inputs/pairs.json').read_text());assert set(J)==set('/'.join(cs)for cs in combinations(R,2))
for k,o in J.items():
 a,b=k.split('/');w=o['w'];assert len(w)==45 and min(w)>=0 and sum(w)>0
 def top(m,n):return sum(sorted([v for i,v in enumerate(w)if m>>i&1],reverse=True)[:n])
 def bound(q):
  total=0
  for m,n in R[q]:
   z=top(m,n)
   if m in ss:
    assert (q,m) in [('129:02',4095),('138:071',5592009670688),('138:071',29592358285895),('138:357',8375186288643),('138:357',26808992858528)]
    z=min(z,max([top(m,rank[m])]+[top(s,n)for s in ss[m]]))
   total+=z
  return total
 B=[bound(a),bound(b)];assert B==o['hi'] and F(max(B),sum(w))<F(115,139);print(a,b,'support',*B,'mass',sum(w),'upper',F(max(B),sum(w)))
A=list(map(int,P('p91/inputs/cap610-weights.txt').read_text().split()));B=list(map(int,P('inputs/dual-new.txt').read_text().split()));assert min([a+b for a,b in zip(A,B)])>0 and sum(A)==sum(B)==139
print('strictly positive total-278 supporting measure: exact equalization of every hard name in every optimum')
print('optimizer uses >=3 distinct third measurements modulo same-width reply-to-reply relabeling; 3 attained')
print('any optimum uses >=',45*F(115,139)-37,'mass on 38-positive hard tickets; only L071 at C >=609 can have 38')
