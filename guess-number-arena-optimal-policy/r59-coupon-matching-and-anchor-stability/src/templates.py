from setup import *
def walk(side):
 C,P,b,M=state(side,[])
 nodes={}
 def go(T,z,b,M,ad):
  if not z:return
  k,q,ch=z;h=grp(T,k,q);lookup={obs(k,q,t):x for t,x in ch};paths=[]
  for j,(y,c) in enumerate(h.items()):
   paths.append((y,c));go(c,lookup.get(y),b-1-(len(q) in M),M|{len(q)},ad+'.'+str(j))
  nodes[ad]=[T,z,b,M,paths]
 go(C,P,b,M,'r');return nodes
if __name__=='__main__':
 o=d/'work'
 for side in 'AB':
  nd=walk(side);print(side,len(nd),sum(len(z[0])>12 for z in nd.values()))
  with open(o/(side+'.templates'),'w') as f:
   for ad,(T,p,b,M,paths) in sorted(nd.items()):print(ad,b,sum(1<<i for i in M),p[0],p[1],len(T),*T,file=f)
