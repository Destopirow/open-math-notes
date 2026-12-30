from prep import *
from functools import lru_cache
Z=read('inputs/A.all-positive.json')
def build():
 plans=[];tab={};samples=[];empty=()
 def visit(p,c):
  c=tuple(sorted(c))
  if len(c)==1:return (c,None,())
  if p is None:k,q=None,None;parts=[(t,) for t in c];children=[(x,None,())for x in parts]
  else:
   k,q,ch=p;g=split(c,k,q);tbl={reply(k,q,t):s for t,s in ch};parts=sorted(tuple(sorted(x))for x in g.values())
   children=[visit(tbl.get(reply(k,q,x[0])),x)for x in parts]
  key=(c,tuple(parts));sid=tab.get(key)
  if sid is None:
   sid=len(samples);tab[key]=sid;samples.append([c,parts,set()])
  if k is not None:samples[sid][2].add((k,q))
  return (c,sid,tuple(children))
 for tr in (N,R,Z):plans.append(visit(tr,A))
 return plans,samples
def writeblocks(samples):
 with open('work/app','w')as f:
  for c,parts,qs in samples:
   lab={t:j for j,u in enumerate(parts)for t in u};print(len(c),len(qs),len(parts),file=f)
   for t in c:print(t,lab[t],file=f)
   for k,q in sorted(qs):print(k,q,file=f)
if __name__=='__main__':
 plans,s=build();writeblocks(s);print('partitions',len(s),'site appearances',sum(len(c)for c,g,qp in s),'root A',len(A))
