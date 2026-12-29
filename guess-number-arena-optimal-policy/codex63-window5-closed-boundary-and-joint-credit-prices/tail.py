from extend import *
from green import *
def parent():
 B=load();B.update(layers2());Z=tables()
 X=tables('deep-hall.txt',prefix='deep-')
 assert Z.keys().isdisjoint(X);Z.update(X)
 return B,Z
def tail(B,Z):
 P=redp();A={}
 for j,z in B.items():
  b,d,h=layers(z['T'])
  for i,q,_,_,ks in z['p']:
   total=0
   for k in ks:
    I=z['s'][k];_,ch,pay,*_=z['v'][k,i]
    total+=max(ch,min(pay,b*Z.get((j,I),(len(I),))[0]+d*min(h,len(I))))
   if total<=P.get(j,[0,z['r'][1]])[1]:continue
   for k in ks:
    I=z['s'][k]
    if len(I)>=2 and (j,I) not in Z:
     A[j,I]=[z['T'][t] for t in I]
 return list(A.items())
def combined():
 B,Z=parent();X=tables('tail-hall.txt',prefix='tail-')
 assert Z.keys().isdisjoint(X);Z.update(X);return B,Z
if __name__=='__main__':make('tail-needs.txt',tail(*parent()))
