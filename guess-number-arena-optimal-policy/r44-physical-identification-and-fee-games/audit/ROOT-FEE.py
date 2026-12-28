from pathlib import Path
from fractions import Fraction as Q
import json
import os
os.chdir(Path(__file__).resolve().parent)
prefix=Path('packet')
C=[l.split()[0] for l in (prefix/'work/prior18.in').read_text().splitlines()]
F=json.loads((prefix/'records/fee-game.json').read_text())
pair=F['pairs'];assert len(C)==18 and sorted(sum(pair,[]))==list(range(18))
for a,b in pair:assert C[a].translate(str.maketrans('12','21'))==C[b]
def responses(t,w,m,q):
 s=str(q).zfill(w)
 if m==0:return sum(i in t for i in s)
 if m==1:
  dp={(0,j):0 for j in range(len(t)+1)}
  for i,c in enumerate(s,1):
   dp[i,0]=0
   for j,d in enumerate(t,1):dp[i,j]=max(dp[i-1,j],dp[i,j-1],dp[i-1,j-1]+(c==d))
  return dp[len(s),len(t)]
 if m==2:return tuple(sum(s[i:i+l] in t for i in range(w-l+1))for l in range(2,w+1))
 cut=1 if w==1 else m-2
 return (sum(x==y for x,y in zip(s[:cut],t[:cut])),sum(x==y for x,y in zip(s[cut:],t[cut:])))
A=(1<<18)-1
families=[Path('root-family-5.bin').read_bytes(),Path('root-family-0.bin').read_bytes()]
maxs=[]
for b in families:
 # No positive price can benefit from a non-maximal mask.
 maxs.append([m for m in range(A+1) if b[m] and not any(b[m|(1<<i)]for i in range(18) if not m>>i&1)])
for row in F['checks']:
 p,v=Q(row['p']),Q(row['value'])
 prior=list(map(Q,row['dual']));assert sum(prior)==1 and min(prior)>=0
 weights=[Q(0)]*18
 for (a,b),r in zip(pair,prior):weights[a]=weights[b]=r/2
 d=[max(sum(weights[i]for i in range(18) if m>>i&1)for m in masks)for masks in maxs]
 assert d==list(map(Q,row['upper'])) and (1-p)*d[0]+p*d[1]==v
 p0=Q(0);p1=Q(0);cov=[Q(0)]*18
 for r,f,mask,w,m,q in row['menu']:
  r=Q(r);assert r>0 and f==(w>4)
  sel=[i for i in range(18) if mask>>i&1]
  assert len(set(responses(C[i],w,m,q)for i in sel))==len(sel)
  p0+=r;p1+=r*f
  for i in sel:cov[i]+=r
 # Averaging each menu with its exact digit-swap gives a constant worst-case cover.
 cover=[(cov[a]+cov[b])/2 for a,b in pair]
 assert p0==1 and p1==p and min(cover)==v
 assert v==min((3+5*p)/12,(9+13*p)/34)
 print('p',p,'primal=dual',v,'paid/free dual',d)
print('Independent physical menus and rational dual endpoints: PASS; interpolation on [0,3/7] and [3/7,1].')
