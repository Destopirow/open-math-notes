import json,collections
from pathlib import Path
d=Path(__file__).resolve().parents[1];out={}
for tag in ['B4','B6','B7']:
 a=(d/'inputs'/f'{tag}.panel').read_text().splitlines();n,m,l,b,M=map(int,a[0].split());k,q=a[1].split();c=int(k)-128
 def green(t):return sum(x==y for x,y in zip(t[:c],q[:c]))*10+sum(x==y for x,y in zip(t[c:],q[c:]))
 tags=collections.defaultdict(set);W=collections.Counter()
 for row in a[1+m:]:
  t,h,g=row.split();v=green(t);tags[v].add(g);W[v]+=int(h)
 groups=sorted(v for v in tags if len(tags[v])>1);weights=[W[x]for x in groups];full=(1<<len(groups))-1
 z={};raw=collections.Counter()
 for row in (d/'cert'/f'{tag}.menu').read_text().splitlines():
  w,k,s,count,q=row.split();s=int(s);z.setdefault(s,(int(k),q));raw[s]+=int(count)
 subsets={s:r for s,r in z.items()if s and not any(t!=s and s&t==s for t in z)}
 V={0:[]};env=[]
 while full not in V:
  V.update({x|s:li+[r] for x,li in list(V.items()) for s,r in subsets.items()if x|s not in V})
  best=max(V,key=lambda s:sum(h for j,h in enumerate(weights)if s>>j&1))
  env.append([sum(h for j,h in enumerate(weights)if best>>j&1),best,V[best]])
 out[tag]={'parts':groups,'w':weights,'counts':dict(sorted(raw.items())),'maximal':subsets,'nativeSecondRaw':sum(raw.values()),'menus':env,'size':len(env),'min':V[full]}
print(json.dumps(out,sort_keys=True));(d/'cert/menu.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
