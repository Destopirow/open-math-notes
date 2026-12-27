from pathlib import Path
import json,collections,sys
p=Path(__file__).resolve().parent
a={r[0]:r for f in p.glob('dp-lane*.jsonl') for r in map(json.loads,f.read_text().splitlines())}
sites=set();x=y=0;counts=collections.Counter()
for f in sorted((p/'root-runs').glob('root-corrected*.out')):
 for line in f.read_text().splitlines():
  j,fv,uv,perfect,*z=map(int,line.split()); ar=a.pop(j);assert fv==uv==ar[2]==ar[3] and perfect==ar[1]
  assert len(z)==3*len(ar[-1])
  for idx,l,h in zip(z[::3],z[1::3],z[2::3]):
   assert idx not in sites and [idx,l,h] in ar[-1] and l==h
   sites.add(idx);x+=fv;y+=l;counts[fv-l]+=1
assert not a and len(sites)==7870 and x==713877 and y==713623
print('Root literal partitions and interval recurrence: 2517 classes,',len(sites),'sites, free/held',x,y,'regrets',sorted(counts.items()))
