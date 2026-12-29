from base import *
for w in range(1,10):
 b,fs=forms(w)
 # keep only nondominated terms componentwise
 fs=[(a,x,y,d) for a,x,y,d in fs if not any( (aa,xx,yy,dd)!=(a,x,y,d) and aa*d<=a*dd and xx*d<=x*dd and yy*d<=y*dd for aa,xx,yy,dd in fs)]
 with open(f'work/form{w}','w') as f:
  for row in sorted(fs):print(*row,file=f)
