from rules import *
p=Path(__file__).resolve().parents[1]/'work';T=(p/'parent.txt').read_text().split();G={};classes={};counts=collections.Counter()
for line in open(p/'allgreen.tsv'):
 w,k,q,m,ar=line.split();w,k,m,ar=map(int,(w,k,m,ar));h=collections.defaultdict(list)
 for t in T:h[obs(k,q,t)].append(t)
 assert len(h)==ar
 if w<6:continue
 ids=[]
 for v in h.values():ids.append(G.setdefault(tuple(v),len(G)))
 id=tuple(sorted(ids));row=classes.setdefault(id,{'idx':len(classes),'representative':[k,q],'widths':{}});dd=row['widths'];dd[w]=dd.get(w,0)+m;counts[w]+=m
with open(p/'paidfibers.in','w')as f:
 for a,i in G.items():print('x'+str(i),len(a),*a,file=f)
if '--sum'in sys.argv:
 prices={int(l.split()[0][1:]):int(l.split()[3])for l in open(p/'paidfibers.price')}
 out=[dict(r,cellids=list(ids),upper=sum(prices[i] for i in ids)) for ids,r in classes.items()]
 (p/'paidclasses.json').write_text(json.dumps(out,sort_keys=True)+'\n');print(counts,[(r['representative'],r['upper'])for r in out],max(r['upper'] for r in out))
