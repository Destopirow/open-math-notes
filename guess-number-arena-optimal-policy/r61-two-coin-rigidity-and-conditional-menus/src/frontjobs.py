from setup import *
import hashlib
from functools import lru_cache
o=[]; idx={};raw={}
def visit(side,key,C,tree,b,M,i):
 if len(C)<=60:
  a=evalp(C,b,M,tree)[0];w=sum(map(wt,C))
  if b<2 or len(C)<=2 or a>=(b-1)*w:return
  addr=side+''.join('-'+str(x)for x in i);k,q=tree[:2] if tree else [129,'00']
  idx[addr]=[b,sorted(M),a,C];raw[addr]=tree
  o.append(f'{addr} {b} {sum(1<<x for x in M)} {a} {k} {q} {len(C)} '+' '.join(C));return
 if tree:
  k,q,ch=tree;g=grp(C,k,q); sub={obs(k,q,t):p for t,p in ch}
  for j,(y,T)in enumerate(g.items()):visit(side,key,T,sub.get(y),b-1-(len(q)in M),M|{len(q)},i+[j])
for side in 'BA':
 C,P,b,M=state(side,[]);k,q,ch=P;g=grp(C,k,q);sub={obs(k,q,t):p for t,p in ch}
 for i in (4,6,7):
  y,T=list(g.items())[i];visit(side,i,T,sub[y],7,{7,8,9},[i])
(d/'inputs/jobs.txt').write_text('\n'.join(o)+'\n');(d/'inputs/job-roles.json').write_text(json.dumps(idx,separators=(',',':'))+'\n');print(len(o),collections.Counter((a.split('-')[0],a.split('-')[1])for a in idx))
