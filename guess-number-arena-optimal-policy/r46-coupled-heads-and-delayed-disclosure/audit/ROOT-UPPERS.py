import collections,struct,json,array,itertools
from pathlib import Path
J=lambda p:json.loads(Path(p).read_text());D=Path('work');C=Path('cert');A=Path('audit')
R=J(C/'ranges.json');caps={};ranks={}
for name in ['41','32','40','j']:
 rows=[(t,int(w)) for t,w in map(str.split,(A/f'{name}.in').read_text().splitlines())];n=len(rows);W=sum(w for t,w in rows);H=sum((w==2)<<i for i,(t,w) in enumerate(rows));allm=(1<<n)-1; b=(D/f'{name}.bank').read_bytes();pos=0;records=collections.defaultdict(list)
 while pos<len(b):
  w,m,q,k=struct.unpack_from('<4i',b,pos); pos+=16;g=struct.unpack_from('<'+'Q'*k,b,pos);pos+=8*k
  assert sum(g)==allm and all(x>0 for x in g) and sum(p.bit_count()for p in g)==n;records[w].append((q,m,g))
 rk={w:max(len(g)for q,m,g in bank)for w,bank in records.items()};ranks[name]=rk
 def mass(s):return s.bit_count()+(s&H).bit_count()
 def cap(s,r):
  n=s.bit_count();m=mass(s);h=1+bool(s&H)
  if n==1:return 6*m
  singles=m if n<=r else r-1+min(r-1,(s&H).bit_count())
  return max(0,7*h-m,4*m+singles,4*m)
 z={};floor={'41':131,'32':152,'40':228,'j':266}[name];gate=0
 for w,bank in records.items():
  r=max(rk[v]for v in rk if v!=w);z[w,-1]=cap(allm,r)
  for k,(q,m,g) in enumerate(bank):
   u=sum(cap(s,r)for s in g);z[w,k]=u;gate+=u>=floor
 caps[name]=z
 if name in ['41','32']:
  provided={(w,k):u for w,k,u,m,q in (map(int,l.split())for l in (D/f'{name}.caps').read_text().splitlines())};assert z==provided
 # Independent long seed run max and nonred rank bound.
 for l,p in zip((A/f'{name}.paid').read_text().splitlines(),R[name]['paid']):
  w,nf,un,sw,sr,ss=map(int,l.split());assert (w,nf,un,sw,sr,ss)==tuple(p[k]for k in ['w','patterns','unseedRanks','seedWords','seedRank','seedSingletonMass']);v=[len({t[i:i+1]for t,_ in rows})>1 for i in range(w)];green=max((1+sum(v[:j]))*(1+sum(v[j:]))for j in range(1,w));yellow=len({frozenset(t)for t,_ in rows});lcs=w+1;assert (green,yellow,lcs)==(p['Grank'],p['Yrank'],p['Lrank']);h=W-n;single=lambda r:W if n<=r else r-1+min(r-1,h);assert p['paidUpper']==4*W+max(ss,*(single(r)for r in [un,green,yellow,lcs]))
 print(name,'fresh nonconstant',sum(map(len,records.values())),'cap2 gate',gate,'ranks',rk,'paid',R[name]['paidUpper'])
P=J(C/'front.json');pts=[tuple(x[0])for x in P['front']];tables=[]
for name in ['41','32']:
 tables.append({(w,i):(l,h)for w,i,l,h,p in J(C/f'front{name}.json')})
# Scan all physical spelling/mode entries and independently construct the joint keys and first representatives.
idx=[]
for name in ['41','32']:
 v=array.array('i');v.frombytes((D/f'{name}.bank.idx').read_bytes());idx.append(v)
assert len(idx[0])==len(idx[1])==8765440;seen={};ties=[];keys=[];pos=0
for w in range(1,7):
 for q in range(10**w):
  for m in range(max(4,w+2)):
   i,j=idx[0][pos],idx[1][pos];pos+=1;k=w,i,j
   if k not in seen:seen[k]=(q,m)
   if k in {tuple(x[1][:3])for x in P['front']}:ties.append((w,i,j,m,q))
assert len(seen)==121898
assert [(w,i,j,q,m)for (w,i,j),(q,m)in seen.items()]==[tuple(map(int,l.split()))for l in (D/'joint.txt').read_text().splitlines()]
assert ties==[tuple(map(int,l.split()))for l in (C/'spells.txt').read_text().splitlines()]
for w,i,j in seen:
 a,b=(w,i),(w,j);la,ha=tables[0].get(a,(0,caps['41'][a]));lb,hb=tables[1].get(b,(0,caps['32'][b]));ha=min(ha,131);hb=min(hb,152)
 assert any(x>=ha and y>=hb for x,y in pts)
 for p in pts:
  if ha>=p[0] and hb>=p[1]:assert (la,lb)==p and (ha,hb)==p and (w,i,j) in {tuple(tuple(x[1][:3])) for x in P['front']}
print('All independent cap2 rows, long paid caps, 121898 joint upper boxes and seven literal ties PASS')
