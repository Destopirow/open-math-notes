from rules import *
p=Path(sys.argv[1]);side=sys.argv[2];nodes={x[0]:x[7:] for z in (p/(side+'.parents')).read_text().splitlines() if (x:=z.split())}
jobs={};cases=[]
def append(ad,k,q,typ):
 C=nodes[ad];h=collections.defaultdict(list)
 for t in C:h[obs(k,q,t)].append(t)
 gs=[];prices={}
 for ts in h.values():
  key=tuple(ts)
  if key not in jobs:jobs[key]='f'+str(len(jobs))
  gs.append(jobs[key])
 cases.append([ad,k,q,typ,sorted(gs)])
for z in (p/(side+'.greenoffers')).read_text().splitlines():
 ad,k,q,typ,ar=z.split()
 if len(q)>5:append(ad,int(k),q,typ)
# Two actual non-equivalent width-five options with minimum rollback mass; their five-coin child profiles handled separately.
(p/(side+'.fiber-index.json')).write_text(json.dumps(cases,separators=(',',':'))+'\n')
with (p/(side+'.fibers')).open('w') as f:
 for g,id in jobs.items():print(id,len(g),*g,file=f)
print(side,'distinct paid parents',len({(x[0],tuple(x[4])) for x in cases}), 'unique children',len(jobs),sum(map(len,jobs)),max(map(len,jobs)))
