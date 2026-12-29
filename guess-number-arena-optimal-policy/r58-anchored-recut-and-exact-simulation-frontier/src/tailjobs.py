from rules import *
p=Path(sys.argv[1]);ts=next(x[7:] for row in (p/'B.parents').read_text().splitlines() if (x:=row.split())[0]=='r.4.1')
jobs={}
for c,tag,vs in [(2,'o',[76,25,43,40,12]),(3,'n',[35,84,42,25,12])]:
 g=collections.defaultdict(list)
 for t in ts:g[obs(128+c,'6082',t)].append(t)
 for i,(y,T) in enumerate(sorted(g.items())[3:]):
  id=tag+str(i);q='0';rd=' '.join(map(str,[id,5,976,vs[i],128,q,len(T),*T]));(p/(id+'.in')).write_text(rd+'\n');jobs[id]=[len(T),vs[i],list(y)]
(p/'jobs.json').write_text(json.dumps(jobs)+'\n')
