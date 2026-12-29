from pathlib import Path
import collections
d=Path(__file__).resolve().parents[1];w=d/'work';c=d/'cert'
for t in ['B4','B6','B7','B375']:
 pre=w/(t+'.surv');(c/(t+'.front')).write_bytes((w/(t+'.front')).read_bytes());(c/(t+'.surv')).write_bytes(pre.read_bytes());cap=(w/(t+'.surv.cap')).read_bytes()
 if t!='B375':
  tally=collections.defaultdict(lambda:[0]*10);surv=b''
  for i in range(10):
   for line in (w/f'{t}.6.{i}.front').read_text().splitlines():
    u,k,*v=map(int,line.split());assert len(v)==10;row=tally[u,k]
    for j,a in enumerate(v):row[j]+=a
   surv+=(w/f'{t}.6.{i}.surv').read_bytes();cap+=(w/f'{t}.6.{i}.surv.cap').read_bytes()
  (c/(t+'.6front')).write_text(''.join(' '.join(map(str,[*key,*v]))+'\n'for key,v in sorted(tally.items())))
  (c/(t+'.6surv')).write_bytes(surv)
 (c/(t+'.cap')).write_bytes(cap)
