"""Named-candidate, prefix-score and embargo accounting; no abstraction is priced as a legal policy."""
from pathlib import Path
from fractions import Fraction as Q
import collections,json,itertools,sys
W=Path('work')
read=lambda p:json.loads((W/p).read_text())
def write(p,x):(W/p).write_text(json.dumps(x,separators=(',',':'))+'\n')
def ranges(y):
 C=[(t,int(h))for t,h in (l.split()for l in (W/f'{y}.in').read_text().splitlines())];n=len(C);m=sum(h for _,h in C);h=m-n;assert all(a in [1,2]for _,a in C)
 rows=[]
 for line in (W/f'{y}.seed').read_text().splitlines():
  w,k,patterns,small,seeds,rank,qr,sing,qs=map(int,line.split());v=[int(len({t[i:i+1] for t,_ in C})>1)for i in range(w)]
  G=max((1+sum(v[:j]))*(1+sum(v[j:])) for j in range(1,w));Y=len({''.join(sorted(t))for t,_ in C});L=w+1
  def singles(r):return m if n<=r else r-1+min(r-1,h)
  u=max(singles(small),sing,singles(G),singles(Y),singles(L))
  rows.append(dict(w=w,k=k,patterns=patterns,unseedRanks=small,seedWords=seeds,seedRank=rank,seedSingletonMass=sing,Yrank=Y,Lrank=L,Grank=G,paidUpper=4*m+u))
 z=max(r['paidUpper']for r in rows)
 f=(W/f'{y}.gate').read_text().splitlines()[-1].split();assert f[0]=='final';lo,hi=map(int,f[1:3]);return {'n':n,'m':m,'fresh':[lo,hi],'paid':rows,'upper':max(hi,z),'paidUpper':z}
def main():
 pr={y:ranges(y)for y in ['41','32','40','j']};write('ranges.json',pr)
 fr=read('front.json');pts=[tuple(p[0])for p in fr['front']];assert fr['gaps']==fr['unknownties']==[]and pts==[(131,135),(130,138),(129,147),(128,148),(127,152)]
 assert pr['41']['paidUpper']<127 and pr['32']['paidUpper']<152
 G=read('groups.json');known=[];hidden=[];paid=[];mass=[];noms=[];vals={}
 for r in range(1,6):
  cells=G[str(r)];S=cells['41']+cells['32'];weights=lambda S:sum(2 if len(t)==7 else 1 for t in S);mass.append(weights(S));noms.append(len(S))
  rows=[l.split(' ',4)for l in (W/f'u{r}.price').read_text().splitlines()];v=[int(a[2])for a in rows];assert all(a[2]==a[3]for a in rows);known.append(v[0]+v[1]);hidden.append(v[2]);paid.append(v[3]+v[4]);vals[r]=v
 assert (sum(known),sum(hidden),sum(max(a,b)for a,b in zip(hidden,paid)))==(279,253,253)
 curve=[];full=[]
 for s in range(32):
  wt=sum(mass[i]for i in range(5)if s>>i&1);v=sum(known[i]if s>>i&1 else hidden[i]for i in range(5));full.append([wt,v,s])
 for b in range(59):
  v=max(v for h,v,s in full if h<=b);ties=[s for h,k,s in full if h<=b and k==v];curve.append([b,v,ties])
 def score(a,b):return max(a*x+b*y for x,y in pts)
 breaks=sorted({Q(y-Y,X-x)for x,y in pts for X,Y in pts if X>x and y>Y});checks=[]
 for rho in sorted({Q(1),Q(5,2),Q(6),Q(100),*breaks,*[(a+b)/2 for a,b in zip(breaks,breaks[1:])] }):
  if rho<1:continue
  z=(score(rho,1)+score(1,rho))/(rho+1);formula=279 if rho<=Q(5,2)else (281*rho+274)/(rho+1)if rho<=6 else(283*rho+262)/(rho+1)
  assert z==formula;checks.append([str(rho),str(z),str(279+4*(rho-1)/(rho+1))])
 write('delayed.json',dict(points=pts,known=known,hidden=hidden,buyOne=paid,mass=mass,names=noms,sixFive=vals,budget=curve,subsets=full,LRchecks=checks))
if __name__=='__main__':main()
