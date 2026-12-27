from ceilings import *

def count_paths(C):
 edge={t[j:j+2] for t in C for j in range(len(t)-1)}
 v=[1]*10
 poly=[1]+[0]*9
 for l in range(2,10):
  v=[sum(v[int(i)] for i in D if i+j in edge) for j in D]
  N=sum(v)
  poly=[sum(poly[d-l*a]*math.comb(N+a-1,a) for a in range(d//l+1)) for d in range(10)]
 return sum(poly)

def check():
 inputs=iter(open('input.txt'));bounds=iter(open('bounds.txt'))
 for j,q in [(7797,'001'),(1600,'72'),(1600,'672')]:
  z=next(a for a in A if a['j']==j)
  a=('Y' if j==7797 else 'L',q,0)
  b,M=debit(4,z['M'],a);assert b==3
  tot=0
  for (y,),C in sorted(group(z['C'],a).items()):
   id,n,w,*T=next(inputs).split();assert T==C and (int(id),int(n),int(w))==(10*j+y,len(C),len(q))
   i,l,d,s,f,g,u,c,p,r=next(bounds).split()
   assert (i,l,d)==(id,n,w) and int(s)==mass(C)
   assert sum(price(B,1) for B in group(C,('G',u,int(c))).values())==int(g)
   if len(C)>5:
    assert count_paths(C)==int(p)
    assert len(set(''.join(sorted(t)) for t in C))<=4
    cap=sum(sorted(map(weight,C),reverse=True)[:10])
    v=max(int(f),int(g),int(r),cap)
   else:v=max(int(f),mass(C))
   tot+=v
  assert tot==(77 if j==7797 else 30)
  print(j,a,M,tot)
check()
