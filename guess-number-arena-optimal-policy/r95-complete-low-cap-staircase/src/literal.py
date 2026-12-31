from pathlib import Path as P
from fractions import Fraction as F
import json,hashlib,os
B=P(os.environ["R95_BUNDLE"]);mp=json.loads(P("cert/ticket-map.json").read_text())
from collections import Counter
s=P('p91/src/literal.py').read_text();s=s[s.index('"""'):s.index('for name,(price,i)')].replace("J('cert/trees-dag.json')","J('work/dag.json')").replace("; w585=J('inputs/primal585.json')","")
exec(compile(s,'independent-raw-board-replay','exec'))
for k,(c,j)in sorted(d['roots'].items()):
 price,bad,amb,di=check(j);a,h=map(int,k[1:].split('_')[:2]);assert c==price==a<=610 and set(bad)=={t for i,t in enumerate(hard)if not(h>>i&1)}
 print('policy',k,'C',c,'nPositive',375-len(bad),'hash',di)
for f in sorted((B/'inputs').glob('primal*.json')):
 x=J(f);rs=x['tickets'];M=Counter();pr=Counter();Q=Counter();hs=set()
 assert len(mp[f.stem])==len(rs)
 for k,(y,q,h,c,z) in zip(mp[f.stem],rs):
  assert k in d['roots'] and d['roots'][k][0]==c and k.startswith(f'Q{c}_{h}_')
  y=F(y); assert y>0 and h not in hs;hs.add(h);pr[c]+=y;Q[q]+=y
  for i in range(45):M[i]+=y*(h>>i&1)
 assert sum(pr.values())==1 and min(M.values())==F(x['floor']);print(f.name,'fairness',min(M.values()),'tight',sum(t==min(M.values())for t in M.values()),'tickets',len(rs),'prices', {c:str(p)for c,p in sorted(pr.items())},'roots',{q:str(p)for q,p in sorted(Q.items())})
 print('floors',*[str(M[i])for i in range(45)])
# Lossless complete per-name action/response trajectory, not merely an extremal cost table.
import gzip
trace=[]
for k,(c,i) in sorted(d['roots'].items()):
 for y in g:
  j=i;b=6;u=set(range(6,10));row=[]
  while True:
   n=d['nodes'][j];a=n[0]
   if len(n)==1:row.append([a,b]);break
   ans=tuple(obs(a,y));w=len(a.split()[1]);row.append([a,list(ans),b]);b-=1+int(w in u);u.add(w)
   j=next(v for r,v in n[1]if tuple(r)==ans)
  trace.append(json.dumps([k,y,row],separators=(',',':')))
with open('cert/trajectories.jsonl.gz','wb')as f:
 with gzip.GzipFile(fileobj=f,mode='wb',mtime=0,filename='')as z:z.write(('\n'.join(trace)+'\n').encode())
print('validated',len(trace),'individual physical paths;',len(d['roots']),'distinct physical trees')
