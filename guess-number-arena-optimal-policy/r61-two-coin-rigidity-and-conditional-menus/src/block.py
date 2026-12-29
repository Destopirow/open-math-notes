from pathlib import Path
import json,collections
from rules import obs
d=Path(__file__).resolve().parents[1];a=[]
for name in ['B4','B6','B7']:
 p=(d/'inputs'/f'{name}.panel').read_text().splitlines();n,m,l,b,M=map(int,p[0].split());T={t:int(g) for t,h,g in map(str.split,p[1+m:])}
 for row in (d/'cert'/f'{name}.second').read_text().splitlines():
  w,k,q,res,*r=row.split()
  if res=='YES':continue
  y,N=map(int,r);k=int(k);w=int(w);w2=max(i for i in range(1,10)if i!=w and M>>i&1==0);c=k-128
  Z={t:g for t,g in T.items()if 10*sum(x==z for x,z in zip(t[:c],q[:c]))+sum(x==z for x,z in zip(t[c:],q[c:]))==y};assert len(Z)==N
  keep={};pair=None
  for t,g in Z.items():
   old=keep.setdefault(t[:w2],t)
   if Z[old]!=g:pair=(t,old);break
  labs={g:t for t,g in Z.items()}; rr=set()
  for z in range(1<<(w2-1)):
   s=''.join(str(z>>j&1)for j in range(w2-1));rr.add(tuple(sorted(len(x)for x in s.split('0') if x)))
  extra={}
  assert pair and len(labs)>w2+1
  if len(labs)<=len(rr):
   assert len(labs)==len(rr)
   bank=sorted({t[j:j+w2]for t in Z for j in range(len(t)-w2+1)})
   assert all(len({obs(139,q,t)for t in Z if Z[t]==v})>=1 for v in labs)
   cnt=0;hist=collections.Counter()
   for q2 in bank:
    h=collections.defaultdict(set)
    for t,v in Z.items():h[obs(139,q2,t)].add(v)
    cnt+=all(len(g)==1 for g in h.values());hist[len(h)]+=1
   assert cnt==0;extra={'maxrun_substrings':len(bank),'arity_hist':hist}
  a.append({'red_last':extra,'panel':name,'first':[k,q],'reply':y,'cell_names':len(Z),'allowed_max':w2,'labels':len(labs),'red_arity':len(rr),'green_pair':pair,'color_reps':dict(sorted(labs.items()))})
  print(name,k,q,y,w2,len(labs),len(rr),pair)
(d/'cert/obstructions.json').write_text(json.dumps(a,sort_keys=True,separators=(',',':'))+'\n')
