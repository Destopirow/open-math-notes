from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);A=json.loads((R/'native-atlas.json').read_bytes())
class Node:
 def __init__(self):self.q=None;self.k={};self.end=None
root=Node();got=[];nc=1
for i,r in enumerate(A):
 at=root;m=0;b=10
 for o,q,c,y in r['transcript']:
  assert at.end is None
  if at.q is None:at.q=(o,q,c)
  assert at.q==(o,q,c);k=tuple(y)
  if k not in at.k:at.k[k]=Node();nc+=1
  at=at.k[k];b-=1+((m>>len(q))&1);m|=1<<len(q)
 assert at.end is None and not at.q and(m,b)==(r['M'],4);at.end=i;got.append(set())
tot=mass=0
for ell in range(10):
 for s in permutations(D.replace(str(ell),''),ell):
  t=''.join(s);tot+=1;mass+=weight(t);at=root
  while at is not None and at.q:at=at.k.get(obs(*at.q,t))
  if at is not None and at.end is not None:got[at.end].add(t)
assert (tot,mass)==(986410,3628800) and all(S==set(r['C'])for r,S in zip(A,got));out=dict(worlds=tot,mass=mass,nodes=nc,covered=sum(map(len,got)),entries=len(A));(R/'atlas-joint.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print(out)
