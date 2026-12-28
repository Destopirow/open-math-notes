from itertools import permutations,product
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from math import factorial
from pathlib import Path
import json,bisect
J=lambda path:json.loads(Path(path).read_text()); c=Path('cert');i=Path('inputs')
# Reconstruct worlds by actual permutations and stop digit (reverse weighting check).
weights=Counter()
for p in permutations('0123456789'):
 k=int(p[0]);weights[''.join(p[1:k+1])]+=1
assert len(weights)==986410 and sum(weights.values())==3628800 and all(v==factorial(9-len(t))for t,v in weights.items())
@lru_cache(maxsize=200000)
def obs(t,k,q):
 if k==137:return sum(t.count(d)for d in q)
 if k==138:
  tail=[];pos={d:i for i,d in enumerate(t)}
  for d in q:
   if d not in pos:continue
   j=bisect.bisect_left(tail,pos[d]);tail[j:j+1]=[pos[d]]
  return len(tail)
 if k==139:
  # Equivalent red vector, count runs of adjacency matches independently.
  edges=set(zip(t,t[1:])); runs=[];r=0
  for a,b in zip(q,q[1:]):
   if (a,b) in edges:r+=1
   elif r:runs.append(r);r=0
  if r:runs.append(r)
  return tuple(sorted(runs))
 n=k-128
 return sum(a==b for a,b in zip(t[:n],q[:n])),sum(a==b for a,b in zip(t[n:],q[n:]))
def partition(S,k,q,cue=None):
 g={}
 for t in S:
  v=(t in cue) if k==0 else obs(t,k,q)
  g.setdefault(v,[]).append(t)
 return g
def eval_tree(S,b,Fmask,p,cue=None):
 if p is None:
  h=max(weights[t]for t in S);v=max(0,(b+1)*h-sum(weights[t]for t in S))
  return (v,1,len(S)-1,0)if v else(0,0,0,len(S))
 k,q,children=p
 if k==0:
  assert q=='label' and cue is not None;fee=1;new=Fmask
 else:
  w=len(q);assert 1<=w<=9 and q.isdigit() and(k in(137,138,139)or 128<k<128+w or (w==1 and k==128));fee=1+(not Fmask>>w&1); new=Fmask&~(1<<w)
 assert b>=fee
 g=partition(S,k,q,cue);ch={}
 for t,z in children:
  assert t in S; key=t in cue if k==0 else obs(t,k,q);assert key not in ch;ch[key]=z
 return tuple(map(sum,zip(*(eval_tree(s,b-fee,new,ch.get(v),None if k==0 else cue)for v,s in g.items()))))
S=J(i/'names.json');actual=[t for t in weights if obs(t,137,'000344568')==9 and obs(t,132,'80655437')==(1,2)];assert set(S)==set(actual) and len(S)==7329 and sum(weights[t]for t in S)==7632
old=J(i/'installed.json');new=J(c/'installed-new.json');assert old[:2]==new[:2]==[133,'8026523'];g=partition(S,*old[:2]);a,b=({obs(t,*old[:2]):z for t,z in p[2]}for p in (old,new));assert a.keys()==b.keys();assert {k for k in g if a.get(k)!=b.get(k)}=={(4,1),(3,2),(4,0)}
assert eval_tree(S,8,254,old)==(21908,7301,7,21) and eval_tree(S,8,254,new)==(21919,7301,7,21)
checks=[('41',(4,1),129,131),('32',(3,2),150,152),('40',(4,0),221,228)]
for nm,k,lo,hi in checks:
 assert eval_tree(g[k],7,126,a[k])[0]==lo and eval_tree(g[k],7,126,b[k])==(hi,len(g[k]),0,0)
for nm,T in [('41',g[4,1]),('32',g[3,2]),('40',g[4,0]),('j',g[4,1]+g[3,2])]:
 lines=(c/f'{nm}.gate').read_text().splitlines()
 for l in lines[:-1]:
  _,lo,hi,p=l.split(' ',3);assert eval_tree(T,7,126,json.loads(p))[0]==int(lo)<=int(hi)
 assert lines[-1].split()[1:3]==[str({'41':131,'32':152,'40':228,'j':266}[nm])]*2
A,B=g[4,1],g[3,2];tab=[]
for y,T in [('41',A),('32',B)]:
 d={}
 for w,k,l,h,p in J(c/f'front{y}.json'):
  assert eval_tree(T,7,126,p)[0]==l<=h;d[w,k]=(l,h,p)
 tab.append(d)
points={tuple(row[1][:3]):tuple(row[0])for row in J(c/'front.json')['front']}
for l in (c/'spells.txt').read_text().splitlines():
 w,i,j,m,q=map(int,l.split());k=137+m if m<=2 else 128 if w==1 else 126+m;q=str(q).zfill(w);vals=[]
 for T,d,pid in [(A,tab[0],i),(B,tab[1],j)]:
  lo,hi,p=d[w,pid];assert lo==hi;vals.append(eval_tree(T,7,126,[k,q,p[2]])[0]);assert vals[-1]==lo
 assert tuple(vals)==points[w,i,j]
G=J(c/'groups.json');mass=[];known=[];hidden=[];bought=[];opts={}
for r in range(1,6):
 a=[t for t in A if obs(t,138,'87041')==r];b=[t for t in B if obs(t,138,'87041')==r];assert G[str(r)]=={'41':a,'32':b};T=a+b;mass.append(sum(weights[t]for t in T));d={}
 for line in (c/f'u{r}.price').read_text().splitlines():
  bal,mask,lo,hi,p=line.split(' ',4);bal,mask,lo,hi=map(int,(bal,mask,lo,hi));C=[t for z,t in enumerate(T)if mask>>z&1];assert eval_tree(C,bal,94,json.loads(p))[0]==lo==hi;d[bal,mask]=lo
 am=(1<<len(a))-1;bm=((1<<len(b))-1)<<len(a);known.append(d[6,am]+d[6,bm]);hidden.append(d[6,am|bm]);bought.append(d[5,am]+d[5,bm]);
for nm,T,cue,bal,stock in [('j',A+B,set(A),7,126)]+[(f'u{r}',G[str(r)]['41']+G[str(r)]['32'],set(G[str(r)]['41']),6,94) for r in range(1,6)]:
 ls=(c/f'{nm}.option').read_text().splitlines()
 for l in ls[:-1]:
  _,lo,hi,p=l.split(' ',3);assert eval_tree(T,bal,stock,json.loads(p),cue)[0]==int(lo)<=int(hi)
 _,lo,hi,_=ls[-1].split();assert lo==hi;opts[nm]=int(lo)
assert opts=={'j':266,**{f'u{r}':v for r,v in enumerate(hidden,1)}}
assert (mass,known,hidden,bought)==([4,20,18,14,2],[24,93,83,67,12],[20,86,76,61,10],[20,73,65,53,10])
D=J(c/'delayed.json');gain=[x-y for x,y in zip(known,hidden)];rows=[(sum(m for j,m in enumerate(mass)if mask>>j&1),253+sum(v for j,v in enumerate(gain)if mask>>j&1),mask)for mask in range(32)]
for k,s,masks in D['budget']:
 best=max(v for cst,v,mask in rows if cst<=k);assert s==best and masks==[mask for cst,v,mask in rows if cst<=k and v==best]
P=list(points.values());assert P==[(131,135),(130,138),(129,147),(128,148),(127,152)]
for r,v,tv in D['LRchecks']:
 r=F(r);v=F(v);tv=F(tv);calc=(max(r*x+y for x,y in P)+max(x+r*y for x,y in P))/(r+1);assert v==calc and tv==279+4*(r-1)/(r+1)
assert max(x+y for x,y in P)==279;assert sum(known)==279 and sum(hidden)==253 and sum(bought)==221
# Write only reusable audit input, independent world reconstruction.
for nm,T in [('41',A),('32',B),('40',g[4,0]),('j',A+B)]:Path(f'audit/{nm}.in').write_text(''.join(f'{t} {weights[t]}\n'for t in T))
print('ROOT literal full universe, unchanged siblings, +11, all gate/front/7 spellings/30 recourse/6 option witnesses, all 59 deterministic release budgets and LR checks PASS',opts,len(tab[0]),len(tab[1]))
