from pathlib import Path as P
from fractions import Fraction as F
import json
import sys; b=P(sys.argv[1]); a=P(sys.argv[2])
read=lambda p:[x.split() for x in p.read_text().splitlines()]
cells={}; roots={}
for t in read(a/'work/joint.tsv'):
 if t[0]=='root': roots[t[1]]=tuple(map(int,t[2:]))
 else: cells[int(t[1])]=(int(t[2]),int(t[3]),tuple(tuple(map(int,x.split(':'))) for x in t[4:]))
assert len(roots)==396 and len(cells)==853
for q,ids in roots.items():
 assert [sum((cells[i][0]>>j)&1 for i in ids) for j in range(45)]==[1]*45
special={}
for x in read(a/'p91/cert/capsupport.tsv'):
 if x[0]=='allowed':special.setdefault(int(x[1]),[]).append(int(x[2]))
for m,f in [(5592009670688,'071'),(8375186288643,'357')]:special[m]=[int(z[0])for z in read(a/('p91/cert/cap'+f+'.tsv'))]
tails={4095:0,5592009670688:9,8375186288643:9,29592358285895:12,26808992858528:12}
assert set(special)==set(tails)
from functools import lru_cache
def base(w,label):
 @lru_cache(None)
 def top(m,n): return sum(sorted([x for j,x in enumerate(w)if (m>>j)&1],reverse=True)[:n])
 @lru_cache(None)
 def bound(q,m,n,wd):
  v=top(m,n)
  if q in ('138:071','138:357','129:02') and m in special and (m!=4095 or q=='129:02'):
   v=min(v,max([top(m,min(n,tails[m]))]+[top(z,n)for z in special[m]]))
  if wd==3 and m in big:v=min(v,big[m])
  return v
 big={int(t[0]):int(t[4])for t in read(a/'cert'/f'{label}-big.tsv')}
 clean={t[0]:int(t[3])for t in read(a/'cert'/f'{label}-clean.tsv')if t[0]!='ready'}
 values={}
 for q,ids in roots.items():
  old=[0]*26
  for i in ids:
   m,wd,opts=cells[i];sc=[(cost,bound(q,m,n,wd))for cost,n in opts]
   old=[max((old[x-cost]+v for cost,v in sc if x>=cost and old[x-cost]>=0),default=-1)for x in range(26)]
  if q in clean: old=[min(v,clean[q])for v in old]
  if old[-1]>=0:values[q]=old
 assert len(values)==97
 return values
def tab(p):return {(int(t[0]),t[1]):list(map(int,t[2:])) for t in read(p)}
ends=[592,595,596,597,600,602,606,608,610];starts=[585]+[x+1 for x in ends[:-1]]
floors=list(map(F,['12682/17563','2593/3579','40659/55417','8196/11155','1027/1353','3304/4327','18129/23729','1009/1249','115/139']))
I=tab(b/'cert/r95-independent.tsv'); assert len(I)==90
P0={}
for start,end,floor in zip(starts,ends,floors):
 w=list(map(int,(b/'inputs'/f'dual-{end}.txt').read_text().split()));assert len(w)==45 and min(w)>=0
 v=base(w,f'd{end}')
 frozen={t[1]:list(map(int,t[5:]))for t in read(b/'cert'/f'd{end}-base.tsv')if t[0]=='root'};assert v==frozen
 v={q:[min(x,y) for x,y in zip(z,I.get((end,q),z))]for q,z in v.items()}
 for c in range(start,end+1):assert F(max(z[c-585]for z in v.values()),sum(w))==floor
 P0[end]=v
 print(start,end,'exact upper',floor,flush=True)
# Independent arithmetic for all bridge constraints and full exposed-face invariant.
for old,end,cap,p in zip(ends,ends[1:],starts[1:],floors[1:]):
 w0=list(map(int,(b/'inputs'/f'dual-{old}.txt').read_text().split()));w1=list(map(int,(b/'inputs'/f'dual-{end}.txt').read_text().split()))
 U=max(v[old-585]for v in P0[old].values());target=p*sum(w1)
 active={q for q,v in P0[end].items()if v[cap-585]==target}
 good={q:P0[old][q][cap-585]for q in active if P0[old][q][cap-585]>U}
 lb=(p*sum(w0)-U)/(max(good.values())-U);assert lb>0
 print('bridge',cap,str(lb),sorted(good),flush=True)
aux=json.loads((b/'inputs/face603.json').read_text());D=tab(b/'cert/face-independent.tsv');assert len(D)==12
w0=list(map(int,(b/'inputs/dual-606.txt').read_text().split()));U=18129;p=F(U,sum(w0))
for i,u in enumerate(aux):
 w=[x+u['base_multiple']*y for x,y in zip(u['w'],w0)]
 v=base(w,f'face{i}')
 assert v=={t[1]:list(map(int,t[5:]))for t in read(b/'cert'/f'face{i}-base.tsv')if t[0]=='root'}
 for cap in range(603,607):
  active={q for q,vv in P0[606].items()if vv[cap-585]==U}
  assert all(min(v[q][cap-585],D[i,q][cap-585])-u['base_multiple']*U<=u['gamma']+u['penalty']*(q=='138:781')for q in active)
  assert (p*sum(u['w'])-u['gamma'])/u['penalty']==F(2056,23729)
 print('face',i, 'every cap 603-606',F(2056,23729),flush=True)
print('ROOT_UPPER_PASS')
