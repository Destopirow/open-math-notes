from solve import *
import subprocess as sp
base,bb,_,_=follow(R,A,8,U,route[:-1])
S=set(bb);prev=set();counts=[]
for ix in range(3):
 target=sorted(c for c in alts if set(c)<=S and c not in prev and len(c)>1)
 if ix>0:target=sorted(x for x in nxt if len(x)>1 and x not in prev)
 prev.update(target);nxt=set()
 data=''.join(str(len(c))+'\n'+'\n'.join(c)+'\n'for c in target)
 raw=sp.run(['work/expand',str(ix)],input=data,text=True,capture_output=True,check=True).stdout.splitlines();assert len(raw)==len(target),(ix,len(raw),len(target))
 actions=0
 for j,(l,c)in enumerate(zip(raw,target)):
  rr=l.split();assert int(rr[0])==j
  for k,q in map(ad,rr[1:]):
   sub=sorted(tuple(sorted(t))for t in split(c,k,q).values());assert len(sub)>1
   alts[c].append((k,q,sub));nxt.update(sub);actions+=1
 counts.append((len(target),actions,len(nxt)))
 print('finite menu',ix,counts[-1],flush=True)
solve_all(alts)

