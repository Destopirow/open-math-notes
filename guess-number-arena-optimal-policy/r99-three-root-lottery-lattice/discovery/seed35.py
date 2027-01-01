import numpy as np,scipy.optimize as so,scipy.sparse as sp,json,random,time,sys
from pathlib import Path as P
r=random.Random(351129);ts=sorted(set(tuple(map(int,l.split()))for l in P('new.tsv').read_text().splitlines())); full=json.loads(P('hull.json').read_text());pool=set((m,j)for g in full['runs'].values() for m,j,w in g['x']); N=0
for it in range(12):
 TT=sorted(pool|set(r.sample(ts,240)))
 Z=len(TT);A=sp.csc_matrix(np.array([[int(m>>i&1) for m,j in TT]for i in range(12,45)],dtype=float)); y=np.ones(33)*9
 m=so.milp(np.array([r.random()+.8*(N>0 and (a,j)not in seed) for a,j in TT]),integrality=np.ones(Z),bounds=so.Bounds(np.zeros(Z),np.full(Z,9)),constraints=so.LinearConstraint(A,y,y),options={'time_limit':6,'threads':1,'mip_rel_gap':2})
 print(it,Z,m.message,m.fun,flush=True)
 if m.x is not None:
  sel=[[*TT[j],int(round(x))]for j,x in enumerate(m.x)if x>0.5];assert sum(w for a,j,w in sel)==35 and all(sum(w for a,j,w in sel if a>>i&1)==9 for i in range(12,45))
  if not N or len(sel)<N:
   N=len(sel);seed=set((a,j)for a,j,w in sel);P('seed35.json').write_text(json.dumps(sel));print('new',N,flush=True)
  pool=seed|set(r.sample(sorted(pool),min(len(pool),90)))
