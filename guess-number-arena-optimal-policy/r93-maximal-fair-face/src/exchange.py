"""Exact combinatorial corollaries on every optimal pre-play lottery on the exposed segment."""
from fractions import Fraction as F
from pathlib import Path as P
from itertools import combinations
from collections import Counter
import json
e=json.loads(P('inputs/endpoints.json').read_text());W=list(map(int,P('p92/inputs/test-weights.txt').read_text().split()));L={i for i,w in enumerate(W[:12])if w==234};O={i for i,w in enumerate(W)if w>0}-L
assert len(L)==8 and len(O)==32
edges={frozenset(i for i in range(12)if not int(l.split()[0])>>i&1) for l in P('work/c611.tsv').read_text().splitlines()}
E={edge for edge in edges if edge<=L};assert len(E)==25 and all(len(s)==2 for s in E)
A=frozenset({0,10});B=frozenset({2,11});a=0
assert A in E and B in E and a in A-B and all(((A-{a})|{b})not in E for b in B-A)
print('basis-exchange fails for the projection of 611-price R92 equality tickets onto their two misses:',sorted(A),sorted(B),'remove',a,'allowed replacements from B: none.')
for n,x in sorted(e.items()):
 s=F(x['s']);C=(51181-10270*s)/83;h=(C-585)/26;cheap=Counter();deg=Counter()
 for c,mask,p0,z in x['tickets']:
  p=F(p0);miss={i for i in range(45)if not mask>>i&1}
  if c==611:
   assert frozenset(miss) in E
   for i in miss:deg[i]+=p/h
  else:
   for i in miss:cheap[i]+=p/(1-h)
 assert sum(deg.values())==2 and all(cheap[i]==s/(1-h) for i in O)
 assert all(cheap[i]==(s-h*deg[i])/(1-h)for i in L)
 assert sum(cheap[i]for i in L)/8==s/(1-h)-h/(4*(1-h))
for s in [F(440,2619),F(1,6),F(32,195)]:
 h=((51181-10270*s)/83-585)/26;k=1-s/(1-h);bonus=h/(4*(1-h));print('p',1-s,'individual cheap-ticket success on all 32 other active names',k,'mean cheap-ticket success on eight vulnerable',k+bonus,'difference',bonus)
