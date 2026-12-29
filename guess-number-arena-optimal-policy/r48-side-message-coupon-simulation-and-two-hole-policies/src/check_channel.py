"""Independent NumPy physical-mode parity and truncated decision audit for the hardest two-digit request.
Does not use the C++ LCS, red profile, clique, subset DP, or group-pricing implementation.
"""
from pathlib import Path
import json,itertools
import numpy as np
D=Path('work');names=json.load(open('inputs/names.json'));P=-np.ones((len(names),10),dtype=np.int16)
for i,t in enumerate(names):
 for j,d in enumerate(t):P[i,int(d)]=j
W=np.array([2 if len(t)==7 else 1 for t in names]);assert all(len(t) in (7,8,9) for t in names) and W.sum()==7632
digits=np.arange(10);oldword='8026523'; raw=np.array([sum(t[j:j+1]==d for j,d in enumerate(oldword[:5]))*10+sum(t[j:j+1]==oldword[j] for j in range(5,7))for t in names]);ys,labs=np.unique(raw,return_inverse=True);assert len(ys)==14
codes=np.empty((100,len(names)),dtype=np.int8)
for s in range(100):codes[s]=2*(P[:,s//10]==0)+(P[:,s%10]==1).astype(int)
allbits=np.arange(1<<14);bits=(allbits[:,None]>>np.arange(14))&1
fn=(D/'cover.txt').read_text().splitlines();maxmaps={int(s.split()[1]):[tuple(map(int,h.split(':')))for h in s.split()[2:]]for s in fn if s.startswith('map ')};assert len(maxmaps)==5 and all(len(v)==100 for v in maxmaps.values())
cutrows=[list(map(int,s.split()))for s in (D/'bin-cuts.txt').read_text().splitlines()];targets={}
def add(kq,row):targets.setdefault(kq,[]).append(row)
for g,arr in maxmaps.items():
 for s,(k,q)in enumerate(arr):add((k,q),(s,g,0))
for g,s,e,ea,aq,eb,bq in cutrows:
 for m,v,z in [(g,ea,aq),(16383^g,eb,bq)]:add(divmod(z,1000),(s,m,v))
assert max(z[2]for z in cutrows)==10
hard=1;base=11 # exact truncated errors up to 10 for every side mask
best=np.full(16384,base,dtype=np.int16)
sW=np.bincount(labs,weights=W,minlength=14).astype(np.int32);masses=bits@sW
worlderr=9999;ways=0;verified=0
for d,e,f in itertools.product(range(10), repeat=3):
 q=d*100+e*10+f;A,B,C=P[:,d],P[:,e],P[:,f];x=(A==0).astype(int);y=(B==1).astype(int);z=(C==2).astype(int)
 ab=(A>=0)&(B==A+1);bc=(B>=0)&(C==B+1)
 pair=((A>=0)&(B>A))|((A>=0)&(C>A))|((B>=0)&(C>B)); triple=(A>=0)&(B>A)&(C>B)
 seq=(np.maximum(np.maximum(A,B),C)>=0).astype(int)+pair+triple
 for k,r in [(129,10*x+y+z),(130,10*(x+y)+z),(137,(A>=0).astype(int)+(B>=0)+(C>=0)),(138,seq),(139,10*(ab&bc).astype(int)+ab+bc)]:
  # project onto actual response values only; weights integer <=2
  cats,rr=np.unique(r,return_inverse=True);R=len(cats);u=4*R
  def table(src):return np.bincount(u*labs+4*rr+codes[src],weights=W,minlength=14*u).reshape(14,R,4).astype(np.int16)
  mat=table(hard);total=mat.sum(axis=0);err=int(W.sum()-total.max(axis=1).sum())
  if err<worlderr:worlderr=err;ways=1
  elif err==worlderr:ways+=1
  # optimum on a union cannot improve by withholding its labels relative to releasing each separately
  irreducible=sW-mat.max(axis=2).sum(axis=1);ubidx=np.flatnonzero((bits@irreducible<best)&(best>0))
  if len(ubidx):
   mm=(bits[ubidx].astype(np.int16)@mat.reshape(14,u)).reshape(-1,R,4)
   val=masses[ubidx]-mm.max(axis=2).sum(axis=1);best[ubidx]=np.minimum(best[ubidx],val)
  for s,g,expected in targets.get((k,q),[]):
   sm=(mat if s==hard else table(s))[(g>>np.arange(14))&1!=0].sum(axis=0);got=int(sm.sum()-sm.max(axis=1).sum());assert got==expected,(k,q,s,g,expected,got);verified+=1
ch=(D/'channel.txt').read_text().splitlines();reported=np.array([int(s.split()[2])for s in ch[2:]]);assert np.array_equal(best,np.minimum(base,reported)),np.flatnonzero(best!=np.minimum(base,reported))
green=lambda g:any(g&~m==0 for m in maxmaps)
assert {g for g in range(16384)if green(g)}==set(np.flatnonzero(best==0));assert len(np.flatnonzero(best==0))==884
e=best+best[::-1];cuts=[g for g in range(1,16383,2)if e[g]==10];assert np.min(e)==10 and sorted(set(x[0]for x in cutrows))==cuts and (worlderr,ways)==(38,1)
print('independent: 5000 physical width-3 spellings, old G01 blind=38 (unique); capped-at-11 all 16384 unions match, robust binary=10, 16 optimal cuts; all five maximal universal block maps and all 16x100 binary constructive maps verified:',verified)
