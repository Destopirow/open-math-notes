from pathlib import Path
from collections import Counter,defaultdict
import json
P=Path(__file__).resolve().parents[1]; B=(P/'root-audit/row77.txt').read_text().splitlines()
def obs(k,q,t):
 if k==137:return sum(c in t for c in q)
 if k==138:
  a=[0]*(len(t)+1)
  for c in q:
   p=a[:]
   for i,d in enumerate(t,1):a[i]=max(a[i-1],p[i],p[i-1]+(c==d))
  return a[-1]
 if k==139:return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(2,len(q)+1))
 c=k-128;return tuple(sum(q[i]==t[i] for i in v) for v in (range(c),range(c,len(q))))
def proj(k,q):
 g=defaultdict(int)
 for i,t in enumerate(B):g[obs(k,q,t)]|=1<<i
 return {(m,46^(1<<len(q))) for m in g.values()}
hist=defaultdict(Counter); cand={}
for s in (P/'inputs/r62.row0.wlook').read_text().splitlines():
 row=s.split()
 if row[0]=='D':
  _,w,v,n=row;hist[int(w)][int(v)]+=int(n)
 elif row[0]=='C':
  _,w,raw,ref,k,q=row;cap=min(int(raw),int(ref))
  if cap>=164:cand[int(k),q]=cap
assert len(cand)==sum(n for h in hist.values() for u,n in h.items() if u>=164)==258
keys=set();scans=set();pending=[];seen=set();records=[]
for l in (P/'cert/frontier.txt').read_text().splitlines():
 a=l.split()
 if a[0]=='C':
  _,fm,x,y,n,g,r,f,lcs,u,joins,reads=map(str,a)
  k=(int(x)+(int(y)<<64),int(fm));assert k not in scans and k[0].bit_count()==int(n)
  assert int(u)==max(map(int,(g,r,f,lcs))) or int(u)>=max(map(int,(g,r,f,lcs))) # actual best may be paid or stop
  scans.add(k);pending.append(k);records.append((int(x),int(y),int(fm),int(n),int(u)))
 elif a[0]=='T':
  _,k,q,base,init,steps,lo,hi=a;k=int(k);base,init,steps,lo,hi=map(int,(base,init,steps,lo,hi))
  assert cand[k,q]==base and (k,q) not in seen
  pr=proj(k,q);keys|=pr
  assert len(pending)==steps and set(pending)<=pr and lo<=hi<=min(base,init,163)
  pending=[];seen.add((k,q))
  h=hist[len(q)];h[base]-=1;h[hi]+=1;assert h[base]>=0
assert len(keys)==1021 and len(scans)==56 and seen==set(cand)
assert {w:max(u for u,n in h.items() if n)for w,h in hist.items()}=={1:155,2:162,3:163,5:163}
print('independent all 258 C/D replacements, 1021 exact named/stock projections, 56 unique correctly bound to physical roots; PASS')
# Write every unique focus projection plus its expected upper for independent V2/paid caps.
cache={};foc={}
for line in (P/'cert/focus.txt').read_text().splitlines():
 a=line.split()
 if a[0]=='C':
  _,k,q,t,n,lo,f,diam,lcs,g,r,u,joins,reads=a
  k=int(k);o=obs(k,q,t);mask=sum(1<<i for i,s in enumerate(B) if obs(k,q,s)==o)
  assert mask.bit_count()==int(n);stock=46^(1<<len(q))
  cache[mask,stock]=tuple(map(int,(n,lo,f,diam,lcs,g,r,u,joins,reads)))
 elif a[0]=='T':
  _,k,q,lo,hi,p=line.split(' ',5);k=int(k);pr=proj(k,q)
  assert all(j in cache for j in pr)
  assert sum(cache[j][7] for j in pr)==int(hi)==int(lo)
  foc[k,q]=int(hi)
print('focus 5 roots',foc,'named stock cells',len(cache))
with (P/'root-audit/focus-cells.txt').open('w') as f:
 for (m,stock),a in cache.items():print(m&((1<<64)-1),m>>64,stock,*a,file=f)

with (P/'root-audit/paid-cells.txt').open('w') as f:
 for (m,stock),a in cache.items():print(m&((1<<64)-1),m>>64,stock,a[0],a[7],file=f)
 for a in records:print(*a,file=f)
with (P/'root-audit/all-cells.txt').open('w') as f:
 for m,stock in sorted(keys):
  u=next((x[4] for x in records if x[0]+(x[1]<<64)==m and x[2]==stock),-1)
  print(m&((1<<64)-1),m>>64,stock,m.bit_count(),u,file=f)
with (P/'root-audit/all-roots.txt').open('w') as f:
 for k,q in cand:
  rows=sorted(proj(k,q));print(k,q,cand[k,q],len(rows),*(f'{m&((1<<64)-1)} {m>>64} {stock}' for m,stock in rows),file=f)
