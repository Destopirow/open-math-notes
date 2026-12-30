from entry import *
from copy import deepcopy
route=[(133,'8016513',(1,1)),(131,'815164',(0,0)),(130,'4860',(0,1))]
def follow(P,C,b,U,path):
 for k,q,v in path:
  assert P[:2]==[k,q];P=next((c for t,c in P[2] if reply(k,q,t)==v),None);C=split(C,k,q)[v];b-=1+(len(q) in U);U=U|{len(q)}
 return P,sorted(C),b,U
def bind(P,C,path,new):
 if not path:return deepcopy(new)
 k,q,v=path[0];assert P[:2]==[k,q];d=split(C,k,q);p=deepcopy(P)
 for h in p[2]:
  if reply(k,q,h[0])==v:h[1]=bind(h[1],d[v],path[1:],new);return p
 p[2].append([min(d[v]),bind(None,d[v],path[1:],new)]);return p
def wr(s,dat):
 Path(s).write_text(json.dumps(dat,separators=(',',':'))+'\n')
def data():
 A,T=entry();trees=[read(f'inputs/A.{x}.json')for x in ('native','rescue','guaranteed')]
 return A,trees
if __name__=='__main__':
 A,tr=data();out=open('work/intrees','w')
 for i,p in enumerate(tr):
  ar,c,b,u=follow(p,A,8,{8,9},route[:2])
  print(i,len(c),meas(deploy(ar,c,b,u)),ar[:2])
  wr(f'work/base{i}.json',ar)
  def visit(p,g):
   if p==None:return 0
   k,q,ch=p;dt=split(g,k,q);bch={reply(k,q,t):s for t,s in ch};z=[]
   for u,h in dt.items():
    kid=visit(bch.get(u),h)
    if kid:z.append((c.index(h[0]),kid))
   j=out.tell()+1;print(j,k,q,len(z),*sum(([y,x]for y,x in z),[]),file=out);return j
  ix=visit(ar,c);print(0,i,ix,file=out)
