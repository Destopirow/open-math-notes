from noise import *
from fractions import Fraction as F
clean=[493,499,507];unknown=487
def line(L,p):return L[0]*(1-p)+L[1]*p
checked={};optcache={};pol=[]
def get(p):
 if p in optcache:return optcache[p]
 if p==0:optcache[p]=(507,452);return optcache[p]
 if p==F(1,2):optcache[p]=(487,487);return optcache[p]
 a=p.numerator;d=p.denominator;b=d-a;best=unknown;win=[487,487];log=[]
 for j in (2,1,0):
  ceiling=(1-2*p)*clean[j]+2*p*unknown
  if ceiling<=best:log.append([j,'erasure-upper',str(ceiling)]);continue
  co=[a,a,a];co[j]=b;u=oracle(co);co=[b,b,b];co[j]=a;v=oracle(co)
  good=u['point'][j]+sum(x for k,x in enumerate(v['point'])if k!=j);bad=v['point'][j]+sum(x for k,x in enumerate(u['point'])if k!=j)
  total=line([good,bad],p);assert total==F(gcd3([a,b])*(u['best']+v['best']),d)
  log.append([j,'priced',str(total),u['co'],v['co'],good,bad])
  if total>best:best=total;win=[good,bad]
 optcache[p]=tuple(win);checked[str(p)]=log;print('FLIP',p,best,win,flush=True);return optcache[p]
segments=[]
def rec(l,r):
 L=get(l);R=get(r)
 if line(L,r)==line(R,r):segments.append([l,r,L]);return
 if line(L,l)==line(R,l):segments.append([l,r,R]);return
 x=F(R[0]-L[0],L[1]-L[0]-R[1]+R[0]);assert l<x<r
 M=get(x);v=line(M,x);assert v>=line(L,x)==line(R,x)
 if v==line(L,x):segments.extend([[l,x,L],[x,r,R]]);return
 rec(l,x);rec(x,r)
if __name__=='__main__':
 rec(F(0),F(1,2));print('SEGMENTS',segments,flush=True);writeout={'segments':[[str(a),str(b),list(L)]for a,b,L in segments],'checks':checked,'clean':clean,'nosignal':unknown,'allKnown':511}
 (D/'curve.json').write_text(pack(writeout)+'\n')
 for p in ps:
  p.close();(D/('curve-price'+labels[p.n]+'.json')).write_text(pack(p.query)+'\n')
