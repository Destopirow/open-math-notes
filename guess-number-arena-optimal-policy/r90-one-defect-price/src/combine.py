from pathlib import Path as P
import json,hashlib
from fractions import Fraction as F
def R(p):return [x.split()for x in P(p).read_text().splitlines() if x.strip()]
N=100000000
fr={(int(x[0]),x[1]):[int(t)for t in x[9:]]for x in R('inputs/front.tsv')};rs=R('inputs/rough.tsv')
keys=[(int(r[1]),*(int(x,16)for x in r[4:7]))for r in rs];assert len(keys)==len(set(keys))==186
def key(x):return (int(x[1]),*(int(v,16)for v in x[4:7]))
blocked={(23^(1<<(int(x[0])-1)),*(int(z,16)for z in x[5:8]))for x in R('inputs/R75-final.tsv')if x[3]=='blocked'}
tags={int(x[0]):int(x[x.index('out')+1])for x in R('inputs/R75-opt-paid.log')if x[0].isdigit()}
for x in R('inputs/R75-oracle.log'):
 if x[0]!='row'or tags[int(x[1])]>=0:continue
 _,q=x[2].split(':');si=[j for (k,w),rows in fr.items() if q==w for j in rows if rs[j][2]==x[4]];assert len(si)==1;blocked.add(keys[si[0]])
old={(int(x[1]),*(int(z,16)for z in x[6:9])):int(x[5])for x in R('prior88/cert/cheap-strict.tsv')if int(x[0])<16}
# The true L261 strict price is at least the better of the exact cheap/high cost and two full charges.
for x in R('prior88/cert/cheap-strict.tsv')[16:]:old[(int(x[1]),*(int(z,16)for z in x[6:9]))]=min(int(x[5]),2*int(x[3]))
low={};cut=R('inputs/cutoffs.tsv');rr=[r for r in R('work/low.log')if r[0].isdigit()];assert len(cut)==len(rr)
for i,x in zip(cut,rr):
 j=int(x[0]);a=keys[j];assert i[:7]==rs[j][:7] and x[:4]==i[:4] and x[5:7]==i[7:] and a not in low
 low[a]=list(map(int,x[8:10]))
sel={};witness={}
for x in R('work/selected.jsonl'):
 k,q=int(x[0]),x[1];a=(23^1<<(len(q)-1),*(int(z,16)for z in x[3:6]));i=int(x[6]);v=int(x[7]);assert a in keys and rs[keys.index(a)][2]==x[2]
 s=sel.setdefault(a,[None,None]);assert s[i] is None or s[i]==v;s[i]=v
 witness.setdefault((k,q),{})[(a,i)]=(v,json.loads(x[8]))
dirty={int(x[0])for x in R('work/cell-dirty.tsv')if x[1]=='1'};feasible={(int(x[0]),x[1])for x in R('inputs/r78.tsv')[1:]if int(x[-1])>=0};assert len(fr)==45 and len(feasible)==39
out=[];near={};assemblies=[]
def ag(rows):return min((sum(v[int(j==i)]for j,v in enumerate(rows)),i)for i in range(len(rows)))
for ka in sorted(feasible):
 ids=fr[ka];vals=[];desc=[]
 if ka in [(139,'25046'),(139,'50462')]:
  r=[j for j in ids if rs[j][2]=='45'];assert len(r)==1 and keys[r[0]]==(7,0x91dfc00003cfff,0x303cc001f1e000,0);out.append((N,ka,['R87-impossible']));continue
 for j in ids:
  a=keys[j]; C=sel[a];M=int(rs[j][3]);L=[min(C[t],max(2*M*int(j in dirty),low.get(a,[0,0])[t]))for t in [0,1]]
  if a in old:L[0]=max(L[0],old[a])
  if a in blocked:L[0]=N
  L[1]=min(L[1],L[0]) # benign monotonic relaxation; never a stronger certificate.
  vals.append(L);desc.append('%d:%d,%d'%(j,*L))
 val=538+ag(vals)[0];out.append((min(val,N),ka,desc))
 if ka in [(129,'04'),(129,'040'),(129,'04020')]:
  arr=witness[ka];sco,which=ag([[arr[keys[j],i][0]for i in [0,1]]for j in ids]);assert 538+sco==val
  assembl=[];bad=[]
  for u,j in enumerate(ids):
   a=keys[j];t=int(u==which);v,tr=arr[a,t];assert v<N
   first=next(i for i in range(129)if a[1+i//64]>>(i%64)&1)
   if tr is not None:assembl.append([first,tr])
   if 538+sum(vv[int(jj==u)]for jj,vv in enumerate(vals))==val:bad.append(rs[j][2])
  assemblies.append([*ka,val,bad,assembl]);near[ka]=bad
assert sorted((x,k)for x,k,_ in out)[:2]==[(796,(129,'04')),(796,(129,'040'))];assert min(x for x,k,_ in out if k not in [(129,'04'),(129,'040')])>=797
assert near[(129,'04')]==near[(129,'040')]==['45'];assert (804,(129,'04020')) in [(a,b)for a,b,_ in out]
for v,(k,q),d in sorted(out):print('cheap',k,q,'lower',v,*d)
al=R('inputs/aliases.tsv');tickets=[(x[1],x[2]) for x in al if (int(x[3]),x[4]) in [(129,'04'),(129,'040')]];assert tickets==[('129','04')]+[('129','04'+str(i))for i in range(10)]
pd=[x for x in R('work/paid.log')if x[0]=='paid'];base=[x for x in R('inputs/r77.tsv')[1:]if int(x[-1])>=0];assert len(base)==len(pd)==20
for x,y in zip(pd,base):assert x[1:4]==y[:3]
assert sum(int(x[3]) for x in pd)==2600
assert sum(int(x[3]) for x in pd if int(x[5])<N)==2000
assert min(int(x[5])for x in pd)==855 and sum(int(x[3])for x in pd if int(x[5])==855)==200
print('paid feasible 2000/2600; min 855 (200), second 868; cheapest gated 374: 796, opening aliases',tickets)
P('work/assemblies.json').write_text(json.dumps(assemblies,separators=(',',':'))+'\n')
endpoints=[(585,365),(598,367),(609,368),(611,373),(796,374),(813,375)]
def envelope(c):return min(F(365)+F(4,13)*(c-585),F(373)+F(c-611,101),F(375))
assert all(y<=envelope(x) for x,y in endpoints)
assert all(envelope(x)==y for x,y in [endpoints[i]for i in [0,3,5]])
print('deterministic staircase:',endpoints,'; mean-cost faces 4/13,1/101,0; at mean 796',envelope(796))
