"""Second check, no imported ancestor code: individual histories, explicit LCS recurrence and direct substring scans."""
from pathlib import Path as P
from functools import cache
from collections import defaultdict
from hashlib import sha256
import gzip,json,sys,math
out=P(sys.argv[1]);J=lambda p:json.loads(p.read_text())
g=sorted(x for l in P('p86/cert/site.txt').read_text().splitlines()for x in l.split()[1:]);assert len(set(g))==len(g)==375
@cache
def emit(cmd,t):
 k,q,*extra=cmd.split();n=len(q);assert set(q)<=set('0123456789') and 1<=n<=9
 if k=='G':
  if n==1:assert not extra;return (int(q==t[0]),)
  c=int(extra[0]);assert len(extra)==1 and 0<c<n;ans=[0,0]
  for i in range(min(n,len(t))):ans[int(i>=c)]+=int(q[i]==t[i])
  return tuple(ans)
 assert not extra
 if k=='Y':return (sum(x in t for x in q),)
 if k=='R':return tuple(sum(any(q[j:j+s]==t[i:i+s]for i in range(len(t)-s+1))for j in range(n-s+1))for s in range(n,1,-1))
 assert k=='L';prev=[0]*(len(t)+1)
 for a in q:
  now=[0]
  for i,b in enumerate(t):now.append(max(prev[i+1],now[-1],prev[i]+int(a==b)))
  prev=now
 return (prev[-1],)
H=[x for x in g if emit('G 4860 2',x)==(0,1)];assert len(H)==129
pairs=[(H[i],H[j])for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
signal={t:(emit('G 4860 2',t),None if t not in H else emit('R 25046',t))for t in g}
w={t:math.factorial(9-len(t))for t in g};assert sum(w.values())==400
D=J(out/'dag.json');chs=J(out/'checks.json');expect={k:(cost,size,mask,sig)for k,cost,size,mask,sig in chs['policies']}
rows=[]
for name,(C,root)in sorted(D['roots'].items()):
 groups=defaultdict(list);history={};awards={};raw={}
 for t in g:
  j=root;bal=6;stock={6,7,8,9};hist=();seq=[];full=[]
  while 1:
   groups[hist].append(t);seq.append((hist,6-bal));a,*b=D['nodes'][j]
   assert bal>0
   if not b:
    assert a.startswith('S ');awards[t]=bal if t==a[2:]else -1;full.append([a,bal]);break
   z=emit(a,t);q=a.split()[1];edges={tuple(key):dst for key,dst in b[0]};j=edges[z];full.append([a,list(z),bal]);bal-=1+int(len(q) in stock);stock.add(len(q));hist=hist+((a,z),)
  history[t]=seq;raw[t]=full
 clean={h:len({signal[t]for t in cell})==1 and all(a not in cell or b not in cell for a,b in pairs)for h,cell in groups.items()}
 trip=[(t,next(cost for h,cost in history[t]if clean[h]),awards[t])for t in g]
 digest=sha256(json.dumps(trip,separators=(',',':')).encode()).hexdigest();loss=[t for t,j,v in trip if v<=0]
 mask=sum(1<<chs['hard_names'].index(t)for t in loss);assert expect[name]==(C,len(loss),hex(mask),digest) and sum(w[t]*j for t,j,v in trip)==C
 for t,j,v in trip:rows.append(json.dumps([name,t,j,v,raw[t]],separators=(',',':')))
with open(out/'paths.jsonl.gz','wb')as f:
 with gzip.GzipFile(filename='',mtime=0,fileobj=f,mode='wb')as z:z.write(('\n'.join(rows)+'\n').encode())
print('independent paths',len(rows))
