"""Optimistic (loss-capped) facility problem; exact min-plus on subsets, no solver dependency."""
from pathlib import Path
import sys,json
D=Path(__file__).resolve().parents[1]
def cover(file):
 reserved=[]; profiles=[]
 for l in file.read_text().splitlines():
  f=l.split()
  if f[0]=='reserved':_,s,k,q=f;reserved.append((list(map(int,s)),int(k),q))
  if f[0]=='profile':_,s,n,k,q=f;profiles.append((list(map(int,s)),int(k),q))
  if f[0]=='relaxed':profiles.append((list(map(int,f[1])),0,'relaxed'))
 n=11;N=1<<n;full=N-1
 def sums(dd):
  a=[0]*N
  for i,x in enumerate(dd):
   h=1<<i
   for j in range(h):a[j+h]=a[j]+x
  return a
 assert len(reserved)==2
 base=sums([min(z[i]for z,k,q in reserved)for i in range(n)])
 best=[(999,None)for m in range(N)]
 for d,k,q in profiles:
  for m,v in enumerate(sums(d)):
   if v<best[m][0]:best[m]=(v,(k,q))
 # Releasing the two inherited heads: a non-included literal loses at least one
 # on its R66 board. No further unproved loss is assigned to that board.
 rays={}
 for mask in range(4):
  subset=[a for j,a in enumerate(reserved)if mask>>j&1];r=len(subset)
  t=sums([min([5]+[d[i]for d,k,q in subset])for i in range(n)])
  for budget in range(r,14):
   rays[budget]=min(rays.get(budget,999),t[full]+2-r)
   if budget==13:break
   nextrow=[]
   for m,old in enumerate(t):
    z=m
    while z:
     old=min(old,best[z][0]+t[m^z]);z=(z-1)&m
    nextrow.append(old)
   t=nextrow
 (D/'work/freecaps.json').write_text(json.dumps({k:1073-v for k,v in sorted(rays.items())}))
 prev=base;DPS=[];out={}
 for k in range(0,12):
  if k:
   now=[];choices=[]
   for m,v in enumerate(prev):
    t=m;c=0
    while t:
     cost=best[t][0]+prev[m^t]
     if cost<v:v=cost;c=t
     t=(t-1)&m
    now.append(v);choices.append(c)
   prev=now;DPS.append(choices)
  left=full;act=[None]*n
  for tr in reversed(DPS):
   b=tr[left];left^=b
   for j in range(n):
    if b>>j&1:act[j]=best[b][1]
  for i in range(n):
   if act[i] is None:act[i]=min(reserved,key=lambda a:a[0][i])[1:]
  out[k+2]=[prev[full],act];print(k+2,prev[full],*['%d:%s'%tuple(x)for x in act])
 return out
if __name__=='__main__':
 data=cover(D/'work/profiles.out');(D/'work/cover.json').write_text(json.dumps(data))
