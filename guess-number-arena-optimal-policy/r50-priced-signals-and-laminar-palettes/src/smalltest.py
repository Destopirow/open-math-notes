# Separate check with literal exhaustive colour assignments on small random trees.
from itertools import product
from pathlib import Path
import tempfile,subprocess,random
rng=random.Random(20261229);exe=Path('work/palette').resolve();runs=0;tries=0
with tempfile.TemporaryDirectory() as td:
 tmp=Path(td);(tmp/'work').mkdir()
 for m in range(40):
  n=rng.randrange(3,9);wt=[rng.choice([1,1,2]) for _ in range(n)];tree=[]
  def grow(T,b):
   ix=len(tree);u=[b,sum(wt[t]==1 for t in T),sum(wt[t]==2 for t in T),[],[]];tree.append(u)
   if b==0 or len(T)<=1 or rng.randrange(5)==0:u[4]=T[:]
   else:
    k=rng.randrange(1,min(4,len(T))+1);U=[[] for _ in range(k)];cost=rng.randint(1,min(2,b))
    for t in T:U[rng.randrange(k)].append(t)
    for A in U:
     if A:u[3].append(grow(A,b-cost))
   return ix
  grow(list(range(n)),6)
  (tmp/'work/world.txt').write_text(''.join(f'{t} {wt[t]} 0\n' for t in range(n)))
  (tmp/'work/tree.txt').write_text(''.join(' '.join(map(str,[b,a,d,len(cs),*cs,len(T),*T]))+'\n' for b,a,d,cs,T in tree))
  vals=subprocess.check_output([str(exe),'3'],cwd=tmp,text=True).splitlines()
  leaves={}
  def ids(i):
   b,a,d,cs,T=tree[i];leaves[i]=T[:] if not cs else sum((ids(j) for j in cs),[]);return leaves[i]
  ids(0)
  for k in [1,2,3]:
   v=-1
   for color in product(range(k),repeat=n):
    tries+=1;sc=0
    for i,(b,a,d,cs,T) in enumerate(tree):
     delta=b-(tree[cs[0]][0] if cs else 0);counts={}
     for t in leaves[i]:counts.setdefault(color[t],[]).append(t)
     sc+=delta*sum(wt[z[0]] for z in counts.values() if len(z)==1)
    v=max(v,sc)
   assert int(vals[k-1].split()[1])==v
  runs+=1
print('palette independent small cases',runs,'all labeled assignments',tries)
