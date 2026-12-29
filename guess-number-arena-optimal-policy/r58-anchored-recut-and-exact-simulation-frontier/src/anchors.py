from rules import *
d=Path(sys.argv[1]);side=sys.argv[2];P=[]
for z in json.load(open(d/(side+'.r.4.1.train'))):
 if z[4][0]==131 and z[4][1] in ('6081','6082'):P=z[4]
assert P
T=next(r[7:] for row in (d/(side+'.parents')).read_text().splitlines() if (r:=row.split())[0]=='r.4.1');g=collections.defaultdict(list);k,q,ch=P
for t in T:g[obs(k,q,t)].append(t)
children={obs(k,q,t):s for t,s in ch};out=[]
for j,(y,ts) in enumerate(sorted(g.items())):
 if j<3:continue
 p=children.get(y);assert all(len(t)==9 for t in ts)
 v=evalp(ts,5,{4,6,7,8,9},p)[0];k,w=p[:2] if p else (128,'0');out.append(' '.join(map(str,[side+str(j),5,976,v,k,w,len(ts),*ts])))
(d/(side+'.tails')).write_text('\n'.join(out)+'\n')
