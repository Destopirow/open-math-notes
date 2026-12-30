from entry import *
from copy import deepcopy
A,T=entry()
N=read('inputs/A.native.json');R=read('inputs/A.rescue.json'); U={8,9}
assert meas(deploy(N,A,8,U))==[22063,7325,1,3]
assert meas(deploy(R,A,8,U))==[22062,7326,0,3]
route=[(133,'8016513',(1,1)),(131,'815164',(0,0)),(130,'4860',(0,1))]
def follow(P,C,b,U,path):
 for k,q,v in path:
  assert P[:2]==[k,q];P=next((c for t,c in P[2] if reply(k,q,t)==v),None);C=split(C,k,q)[v];b-=1+(len(q) in U);U=U|{len(q)}
 return P,sorted(C),b,U
def write(i,path):
 p,c,b,u=follow(N,A,8,U,path);v=deploy(p,c,b,u);s=sum(1<<(w-1)for w in range(1,10)if w not in u)
 Path('work/parent'+str(i)).write_text(f'{b} {s}\n'+''.join(f'{t} {v[t]}\n'for t in c))
 print(i,len(c),b,s,meas(v),p[:2])
def vocab(P,qs):
 if P:
  k,q,ch=P;qs.add((k,q))
  for _,s in ch:vocab(s,qs)
def bind(p,route,rep):
 if not route:return deepcopy(rep)
 k,q,v=route[0];assert p[:2]==[k,q]
 for h in p[2]:
  if reply(k,q,h[0])==v:h[1]=bind(h[1],route[1:],rep);return p
 raise ValueError
if __name__=='__main__':
 write(4,route);write(6,route[:-1]);qs=set();vocab(N,qs);vocab(R,qs)
 Path('work/witnesses').write_text(''.join(f'{k} {q}\n'for k,q in sorted(qs)))
