from input import *
from collections import Counter
def at(P,C,b,U,out):
 if P is None:
  out.append((b,tuple(sorted(C))));return
 k,q,ch=P;g=split(C,k,q);a={reply(k,q,t):s for t,s in ch};fee=1+(len(q) in U);assert b>=fee
 for r,c in g.items():at(a.get(r),c,b-fee,U|{len(q)},out)
if __name__=='__main__':
 A,_=entry();P,C,b,U=follow(read('inputs/A.native.json'),A,8,{8,9},route)
 o=[];at(P,C,b,U,o);print('root',P[:2],'leaves',len(o),'hist',sorted(Counter((b,len(c))for b,c in o).items()))
 for b,c in o:
  if len(c)>1 or b<1: print(b,c)
