from pathlib import Path
from rules import obs
import sys
d=Path(sys.argv[1]);op=sys.argv[2]
# Refine only heads whose first price may exceed the specified threshold. All other heads keep original upper.
K={'jc422987d1daf':117,'jeebf00dab641':77,'j2cea4b962ccb':69,'j5640fa6323b6':67}
for k,T in K.items():
 if len(sys.argv)>3 and k != sys.argv[3]:continue
 p=lambda suf:d/(k+'.'+suf)
 ns=p('in').read_text().split()[7:]
 if op=='init':
  caps={(int(a),q):int(v) for line in p('upper').read_text().splitlines() for a,q,_,v in [line.split()]}
  rows=[r.split() for r in p('fresh').read_text().splitlines() if caps[int(r.split()[0]),r.split()[1]]>T]
  p('sel').write_text(''.join(' '.join(x)+'\n' for x in rows))
  masks={int(m) for r in rows for m in r[3:] if int(m).bit_count()>=7}
  with open(p('sub'),'w') as f:
   for m in sorted(masks):
    X=[t for i,t in enumerate(ns) if m>>i&1];print('m'+str(m),4,0,0,128,'0',len(X),*X,file=f)
  print(k,len(rows),len(masks))
 elif op=='harvest':
  caps={}; expected={line.split()[0] for line in p('sub').read_text().splitlines()}
  for m in 'GR':
   got=set()
   for row in p('sub'+m).read_text().splitlines():
    id,_,w,v,*_=row.split();assert (id,int(w)) not in got;got.add((id,int(w)));caps[id]=max(caps.get(id,0),int(v))
   assert got=={(id,w) for id in expected for w in range(1,10)}
  with open(p('cap'),'w') as f:
   for row in p('sub').read_text().splitlines():
    id,_,_,_,_,_,n,*C=row.split();h=sum(len(t)==7 for t in C); ar=1+max(len(t)-obs(138,t,s) for t in C for s in C);L=min(len(C),ar) if len(C)<=ar else ar-1;Y=max(len(set(c)) for c in C) # use number of distinct sets, independent of question
    ycount=len({frozenset(t) for t in C});Y=len(C) if len(C)<=ycount else ycount-1
    S=max(caps[id],L+min(h,L),Y+min(h,Y))
    print(id[1:],S,file=f)
