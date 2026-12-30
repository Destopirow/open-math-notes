import json
from pathlib import Path
p=Path('cert/profiles'); rows=[]; heads=[]
for l in p.read_text().splitlines():
 a=l.split()
 if a[0] in ('profile','relaxed'):rows.append(tuple(map(int,a[1])))
 elif a[0]=='reserved':heads.append(tuple(map(int,a[1])))
F=(1<<11)-1; masks=range(F+1); INF=10000
def costs(row):
 z=[0]*(F+1)
 for m in range(1,F+1):
  bit=m&-m;z[m]=z[m^bit]+row[bit.bit_length()-1]
 return z
block=[min(values) for values in zip(*(costs(r) for r in rows))]
# Alternate recurrence: partition every allocated subset into exact nonempty blocks,
# each split contains the first set bit, then choose remaining arms for reserved words.
dp=[[0]+[INF]*F]
for j in range(1,12):
 prev=dp[-1];now=[INF]*(F+1)
 for m in range(1,F+1):
  if m.bit_count()<j:continue
  bit=m&-m;rest=m^bit;s=rest
  while True:
   t=bit|s;now[m]=min(now[m],block[t]+prev[m^t])
   if not s:break
   s=(s-1)&rest
 dp.append(now)
def losses(h):
 cols=costs([min([5]+[r[i] for r in h]) for i in range(11)])
 return [min(dp[j][m]+cols[F^m] for m in masks) for j in range(12)]
reserved=losses(heads)
assert [1073-min(reserved[:b-1]) for b in range(6,14)]==[1054,1059,1063,1065,1067,1069,1071,1073]
rays={}
for mask in range(4):
 h=[row for i,row in enumerate(heads) if mask>>i&1]
 l=losses(h)
 for b in range(len(h),14):
  worst=min(l[:b-len(h)+1])+2-len(h)
  rays[b]=min(rays.get(b,INF),worst)
assert {str(k):1073-v for k,v in rays.items()}==json.loads(Path('cert/freecaps.json').read_text())
print('ROOT alternate exact anchored subset partitions plus reserve complement: conditional and all four released-head cases match; 12 slots free upper=',1073-rays[12])

