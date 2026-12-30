from pathlib import Path
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
import json, math, sys
p=Path(sys.argv[1]).resolve()
load=lambda x: json.loads((p/(x+'.json')).read_text())
root=load('root10'); region=load('region')
T=root['T']; C={d['i']:d for d in root['cells']}
assert len(T)==len(set(T))==86
M={t:math.factorial(9-len(t)) for t in T};assert sum(M.values())==108
faces={int(k):v for k,v in load('faces').items()}
near={int(k):v for k,v in load('near').items()}
for tab,loss in [(faces,0),(near,1)]:
 for k,rs in tab.items():
  names=C[k]['T']; assert len(names)==len(set(names)) and set(names)<=set(T)
  for r in rs:
   v=r['x']; assert len(v)==len(names) and all(type(x)==int and -1<=x<=3 for x in v)
   assert sum(M[t]*x for t,x in zip(names,v))==C[k]['price']-loss
   assert sum(M[t] for t,x in zip(names,v) if x<0)==r['e']
panels=[]
for r in root['records']:
 if r['target']<105: continue
 # Independently reconstruct actual GREEN receipt partition.
 q=r['q'];kind,word=q.split('.'); assert kind.startswith('G')
 k=int(kind[1:]); groups={}
 for t in T:
  receipt=tuple(sum(j<len(t) and t[j]==word[j] for j in ran) for ran in (range(k),range(k,len(word))))
  groups.setdefault(receipt,set()).add(t)
 assert {frozenset(v) for v in groups.values()}=={frozenset(C[i]['T']) for i in r['ids']}
 assert Counter(t for i in r['ids'] for t in C[i]['T'])==Counter(T)
 assert sum(C[i]['price'] for i in r['ids'])==r['target']
 for variant in [0]+([i for i in r['ids'] if i in near] if r['target']==106 else []):
  panels.append((q,variant,106-r['target']+bool(variant),[(C[i]['T'],near[i] if variant==i else faces[i]) for i in r['ids']]))
assert len(panels)==9
report=[]
for f in region['facets']:
 a,b,c=map(F,f['line']);w={t:F(x) for t,x in f['weights'].items()}
 assert set(w)<=set(T) and sum(w.values())==1 and min(w.values())>=0 and b>=0 and c>=0
 rows=[]
 for q,k,d,groups in panels:
  best=sum(max(sum(w.get(t,0)*v for t,v in zip(names,r['x']))-c*r['e'] for r in choices) for names,choices in groups)
  assert best<=a+b*d
  rows.append([q,k,d,str(best),str(a+b*d)])
 assert [(q,k) for q,k,d,best,cap in rows if best==cap]==[tuple(x) for x in f['tight']]
 report.append({'line':f['line'],'supports':rows})
# Determine the vertices of the actual lower envelope by intersecting two active
# constraints with each plane; domain boundaries and every pair of equalities
# between planes. No reliance on the author's named polygons.
L=[(F(0),F(1),F(0))]+[tuple(map(F,f['line'])) for f in region['facets']]
def u(l,x,y): return l[0]+l[1]*x+l[2]*y
cert={(F(z['loss']),F(z['error']),F(z['floor'])) for z in region['points']}
found=set(); byplane={}
for i,li in enumerate(L):
 for lj in [li]: # build all feasibility halfplanes for the chosen affine plane
  constraints=[(F(-1),F(0),F(-1,2)),(F(1),F(0),F(1)),(F(0),F(-1),F(0)),(F(0),F(1),F(108))]
  constraints += [(li[1]-lo[1],li[2]-lo[2],lo[0]-li[0]) for j,lo in enumerate(L) if j!=i]
  pts=set()
  for (a,b,c),(d,e,f) in combinations(constraints,2):
   den=a*e-b*d
   if not den: continue
   x=(c*e-b*f)/den;y=(a*f-c*d)/den
   if all(A*x+B*y<=C for A,B,C in constraints):
    pts.add((x,y,u(li,x,y)))
  found|=pts;byplane[i]=sorted(pts)
assert found==cert,(found-cert,cert-found)
print('36 exact support checks; independent lower-envelope vertices:',len(found))
print('Vertices of each plane', {i:len(z) for i,z in byplane.items()})
(Path('root-dual-result.json')).write_text(json.dumps({'support':report,'vertices':[[str(x) for x in z]for z in sorted(found)],'planes':{str(i):[[str(t) for t in z] for z in v] for i,v in byplane.items()}},indent=2)+'\n')
