from itertools import product
from collections import Counter,defaultdict
from fractions import Fraction
from math import factorial
import json,pathlib
p=pathlib.Path(__file__).resolve().parent
C=[r.split()[0] for r in (p/'inputs/base/inputs/parent4').read_text().splitlines()[1:]]
assert len(C)==len(set(C))==129 and sum(factorial(9-len(t)) for t in C)==138
W={t:factorial(9-len(t)) for t in C}
def feedback(a,t):
 op,q,*cut=a.split();assert 1<=len(q)<=9 and q.isascii() and q.isdigit()
 if op=='G':
  if len(q)==1:assert not cut
  else:assert len(cut)==1 and 1<=int(cut[0])<len(q)
  flags=[int(x==y) for x,y in zip(q,t)]
  return (sum(flags),) if not cut else (sum(flags[:int(cut[0])]),sum(flags[int(cut[0]):]))
 assert not cut
 if op=='Y': return (sum(q.count(x) for x in t),)
 if op=='L':
  indices=[t.index(x) for x in q if x in t]
  z=[]
  for j,v in enumerate(indices):z.append(1+max([z[i] for i in range(j) if indices[i]<v] or [0]))
  return (max(z or [0]),)
 assert op=='R'
 # Count substrings explicitly from target's substring sets.
 return tuple(sum(1 for i in range(len(q)-k+1) if q[i:i+k] in {t[j:j+k] for j in range(len(t)-k+1)}) for k in range(len(q),1,-1))
def split(a,S):
 out=defaultdict(list)
 for t in S:out[feedback(a,t)].append(t)
 return out
def replay(tree,S,b=5,u=frozenset([4,6,7,8,9])):
 assert S
 if len(tree)==1:
  assert tree[0].startswith('S ') and tree[0][2:] in C
  return {n:b if n==tree[0][2:] else -1 for n in S}
 a,ls=tree;w=len(a.split()[1]);D=split(a,S)
 assert len(ls)==len(D) and {tuple(r) for r,t in ls}==set(D)
 out={}
 for r,x in ls:out.update(replay(x,D[tuple(r)],max(0,b-1-(w in u)),u|{w}))
 return out
G=split('G 02080 2',C); assert sorted((r,len(v),sum(W[t] for t in v))for r,v in G.items())==[((0,0),38,38),((0,1),25,28),((1,0),37,40),((1,1),17,19),((2,0),9,10),((2,1),3,3)]
qpart=lambda a,S:sorted(tuple(v) for v in split(a,S).values())
whole=qpart('G 02080 2',C);g0=tuple(G[(0,0)]);g10=tuple(G[(1,0)])
for a,b,c in product('0123456789','0123456789',range(1,5)):
 d=qpart(f'G 02{a}8{b} {c}',C);assert g0 in d and (g10 in d)==(c in (2,3)) and (d==whole)==(c in (2,3))
rows=json.loads((p/'cert/27-tickets.json').read_text());assert len(rows)==27
hist=Counter();zero_sets=[];positive=False
for r in rows:
 v=replay(r['tree'],C);e=sum(x<0 for x in v.values());z=sum(x==0 for x in v.values());m=sum(W[t]*v[t] for t in C)
 assert (e,z,m)==(r['wrong'],r['zeros'],r['native'])==(sum(x>0 for x in r['orientations']),6-2*e,136)
 assert {x[1][0] for x in r['tree'][1]}=={'G 140 1','L 152','L 721'}
 hist[e,z]+=1;zero_sets.append(sorted(t for t,x in v.items() if x==0))
assert hist=={(0,6):1,(1,4):6,(2,2):12,(3,0):8}
mixresult={}
for m in [1,2]:
 ev={t:Fraction(0)for t in C};mass=0;score=0;mix=json.loads((p/f'inputs/base/cert/primal-{m}.json').read_text())
 for r in mix:
  v=replay(r['tree'],C);a=Fraction(r['p']);assert a>0
  assert (min(v.values())>=0 and sum(x==0 for x in v.values())<=2) if m==1 else sum(x<=0 for x in v.values())<=1
  assert sum(W[t]*v[t] for t in C)==r['s']
  for t,x in v.items():ev[t]+=a*x
  mass+=a;score+=a*r['s']
 assert mass==1 and min(ev.values())>=1 and score=={1:Fraction(10375,58),2:Fraction(19191,107)}[m]
 mixresult[m]={'tickets':len(mix),'score':str(score),'floor':str(min(ev.values()))}
print(json.dumps({'names':129,'literal_rows':27*129,'old_mixtures':mixresult,'alias_construction':400,'same_partition':200,'orientations':{str(k):v for k,v in hist.items()},'zero_names':zero_sets[0]},indent=2))
