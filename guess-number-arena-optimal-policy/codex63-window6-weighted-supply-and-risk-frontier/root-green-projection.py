from itertools import product
from random import Random
from collections import defaultdict
R=Random(18413)
def value(T,weights,word,cut):
 d=defaultdict(list)
 for t,w in zip(T,weights):
  hits=[j<len(t) and t[j]==x for j,x in enumerate(word)]
  d[sum(hits[:cut]),sum(hits[cut:])].append(w)
 return sum(max(0,2*max(v)-sum(v)) for v in d.values())
def part(T,word,cut):
 return tuple(tuple(i for i,x in enumerate(T) if k==tuple(sum(j<len(x) and x[j]==word[j] for j in rg) for rg in [range(cut),range(cut,len(word))])) for k in []) # unused
checks=0
A='0123'
for case in range(90):
 m=R.randint(3,6)
 # introduce absent columns/constant positions and common unused representative where variable.
 T=[''.join(R.sample(A[:3],R.randint(1,3))) for _ in range(R.randint(3,8))]
 weights=[R.choice([1,2,6]) for t in T]
 # cache unique literal partitions, direct values
 exact=-1
 for q in product(A,repeat=m):
  for cut in range(1,m):
   exact=max(exact,value(T,weights,q,cut));checks+=1
 act=[];letters=[]
 for j in range(m):
  ds={t[j] if j<len(t) else '-' for t in T}
  if len(ds)==1:continue
  spare=next(x for x in A if x not in ds)
  act.append(j);letters.append(sorted((ds&set(A))|{spare}))
 compressed=-1
 cuts=act[1:] if len(act)>1 else [1]
 for vals in product(*letters):
  word=['0']*m
  for j,x in zip(act,vals):word[j]=x
  for cut in cuts:compressed=max(compressed,value(T,weights,word,cut))
 assert compressed==exact,(T,m,weights,exact,compressed)
print('PASS G constant positions, inactive letter equivalence, nondegenerate cut dominance',checks)