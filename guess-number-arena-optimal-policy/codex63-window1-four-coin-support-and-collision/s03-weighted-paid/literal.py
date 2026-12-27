from ceilings import *
for z,row in zip(A,open('green.txt'),strict=True):
 j,lo,nf,r,pairs,cells,val,q,c=row.split()
 assert int(j)==z['j'] and int(lo)==(37 if int(j)==1896 else z['old'])
 action=('G',q,int(c))
 assert debit(4,z['M'],action)==(2,z['M'])
 def two(B):
  if len(B)==1:return price(B,2)
  return max(price(B,2),max(sum(price(s,1) for s in group(B,a).values()) for a in menu()))
 v=sum(two(B) for B in group(z['C'],action).values())
 assert v==int(val)
 print(j,v,int(lo)-v,flush=True)
