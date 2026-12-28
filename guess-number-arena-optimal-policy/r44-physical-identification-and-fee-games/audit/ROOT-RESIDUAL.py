from pathlib import Path
from runpy import run_path
here=Path(__file__).resolve().parent
# Independent feedback function only; execute prior fee validation too.
globals().update(run_path(str(here/'ROOT-FEE.py')))
for y,threshold in [(11,359),(20,311)]:
 C=[(l.split()[0],int(l.split()[1]))for l in (prefix/f'work/s{y}.in').read_text().splitlines()]
 D=json.loads((prefix/f'records/scoped{y}.json').read_text())
 assert len(D)==(20 if y==11 else 5)
 for a in D:
  g={}
  for t,w in C:g.setdefault(responses(t,a['w'],a['m'],a['q']),[]).append((t,w))
  assert len(g)==len(a['kids'])
  seen=set();total=0
  for rep,n,m,raw,lower,cap in a['kids']:
   k=responses(rep,a['w'],a['m'],a['q']);assert k not in seen;seen.add(k);s=g[k]
   assert rep in dict(s) and n==len(s)and m==sum(w for t,w in s) and 0<=cap<=raw
   total+=cap
  assert a['upper']==min([a['orig'],total]+([] if a['anchor'] is None else [a['anchor']]))<=threshold
 print(y,len(D),'residual wide heads: physical reply cells/mass and upper additive coverage PASS')
for a in json.loads((prefix/'records/red11.json').read_text()):
 assert a['upper']==min(a['original'],sum(x[4]for x in a['children']))<=359
 assert a['localized']==sum(x[3]for x in a['children'])
 for _,n,m,v,h,tests in a['children']:
  assert h==min([v]+[x[2]for x in tests])
  assert all(x[2]>=x[1] for x in tests)
print('Seven large-reply red cutoff sums PASS (underlying caps from full kernel replay).')
