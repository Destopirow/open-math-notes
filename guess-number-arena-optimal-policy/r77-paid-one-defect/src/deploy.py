from replay import *
from fractions import Fraction as Q
def main():
 A,_=entry();print('mode | old129 | new129 | old375 / new375 | oldA / newA | changed only inside 129 | newA digest')
 rules=[('native','native',None),('all-positive','positive',None),('old-rescue','rescue',None),('old-onewrong','onewrong',None),('zero2','positive','zero2'),('signed1','onewrong','signed1')]
 for tag,base,m in rules:
  P=read('inputs/A.'+base+'.json');p,c,b,U=follow(P,A,8,{8,9},route);p375,c375,b375,u375=follow(P,A,8,{8,9},route[:2])
  x=read('cert/129.'+m+'.json')if m else p
  nP=bind(P,A,route,x)if m else P
  np375=follow(nP,A,8,{8,9},route[:2])[0];o=run(P,A,8,{8,9});n=run(nP,A,8,{8,9});assert all(n[t]==o[t]for t in A if t not in set(c))
  print(tag,meas(run(p,c,b,U)),meas(run(x,c,b,U)),meas(run(p375,c375,b375,u375)),meas(run(np375,c375,b375,u375)),meas(o),meas(n),digest(n)); 
  if m:wr('cert/A.'+m+'.json',nP);wr('cert/375.'+m+'.json',np375)
 base=read('inputs/A.positive.json');p,c,b,U=follow(base,A,8,{8,9},route)
 for name in ('all-one','all'):
  lut=read('cert/lottery-'+name+'.json');ev=dict.fromkeys(A,Q(0));tickets=[];pt=Q(0)
  for ticket in lut:
   prob=Q(*ticket['p']);assert prob>0;pt+=prob;tree=bind(base,A,route,ticket['tree']);z=run(tree,A,8,{8,9})
   for t in A:ev[t]+=prob*z[t]
   if name=='all-one':assert sum(v<=0 for v in z.values())<=1
   tickets.append([str(prob),*meas(z),digest(z)])
  assert pt==1 and min(ev.values())>=1
  expected=sum(wt(t)*v for t,v in ev.items());sub=sum(wt(t)*ev[t]for t in c);print('lottery',name,'expected129',sub,'expectedA',expected,'minimumA',min(ev.values()),'tickets',tickets)
if __name__=='__main__':main()
