from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0])
import os
B=Path(os.environ.get('R24','./r24'));S=json.loads((R/'six-witnesses.json').read_bytes());old5=json.loads((B/'records/true-prefix-program-final.json').read_bytes());old4=json.loads((B/'records/actual-four.json').read_bytes());isPartial=not (R/'actual-four.json').exists();new4=(read('partial-actual-four.json') if (R/'partial-actual-four.json').exists() else []) if isPartial else read('actual-four.json')
selected={}
for e in S:
 if e['signed'][0]<=e['prior']:continue
 n=e['n']
 if n not in selected or selected[n]['signed'][0]<e['signed'][0]:selected[n]=e
R6=list(selected.values());sixnames=set(x for e in R6 for x in e['C'])
old5keep=[];over5=[]
for e in old5:
 if any(x in sixnames for x in e['C']):
  assert all(x in sixnames for x in e['C']);over5.append(e['i'])
 else:old5keep.append(e)
old4keep=[];over4=[]
for e in old4:
 if any(x in sixnames for x in e['C']):
  assert all(x in sixnames for x in e['C']) and e['old']==e['v'];over4.append(e['id'])
 else:old4keep.append(e)
for e in new4:assert not(set(e['C'])&sixnames)
class Node:
 def __init__(self):self.act=None;self.child={};self.end=None
T=[(e,6,'six') for e in R6]+[(e,5,'old5') for e in old5keep]+[(e,4,'old4') for e in old4keep]+[(e,4,'new4') for e in new4];root=Node();roots=[];nc=1
for i,(e,b,kind) in enumerate(T):
 h=root;budget=10;mask=0
 for md,q,c,y in e['transcript']:
  assert h.end is None
  if not h.act:h.act=(md,q,c)
  assert h.act==(md,q,c)
  k=tuple(y)
  if k not in h.child:h.child[k]=Node();nc+=1
  h=h.child[k];budget-=1+((mask>>len(q))&1);mask|=1<<len(q)
 assert (budget,mask)==(b,e['M']) and not h.act and h.end is None;h.end=i;roots.append(set())
worlds=mass=0
for ell in range(10):
 for d in permutations(D.replace(str(ell),''),ell):
  t=''.join(d);worlds+=1;mass+=weight(t);node=root
  while node is not None and node.act:node=node.child.get(obs(*node.act,t))
  if node is not None and node.end is not None:roots[node.end].add(t)
sums=defaultdict(lambda:[0]*4);counts=defaultdict(int);d4=up4=d6=0;strict4=[0,0,0,0];values=[]
for i,(e,b,kind) in enumerate(T):
 assert roots[i]==set(e['C']) and len(roots[i])==len(e['C'])
 v=rec(sorted(roots[i]),b,e['M'],e['plan']);assert v==e['signed'];counts[kind]+=1
 sums[kind]=[x+y for x,y in zip(sums[kind],v)]
 if kind=='six':
  gain=v[0]-e['prior'];d6+=gain;values.append([e['n'],e['prior'],v[0],gain,e['file']])
 if kind=='new4':
  assert e['v']==v[0];gain=e['v']-e['old'];d4+=gain;up4+=e['upper']-e['v'];assert min(gain,e['upper']-e['v'])>=0
  if gain:strict4=[x+y for x,y in zip(strict4,v)]
assert worlds==986410 and mass==3628800
f=[1200766+d4,1262055-up4];total=[15464660+d4+d6,21318993];out=dict(partial=isPartial,worlds=worlds,mass=mass,nodes=nc,counts=counts,signed=sums,R6=values,covered=sum(map(len,roots)),subsumed5=over5,subsumed4=over4,gain6=d6,gain4=d4,upperDrop4=up4,strict4=strict4,fixed=f,globalBracket=total);(R/('union-early.json' if isPartial else 'union.json')).write_text(json.dumps(out,separators=(',',':'))+'\n');print(out)
