from setup import *
p=d/'work';c=d/'cert'
rows=[l.split() for l in (p/'anchors.tsv').read_text().splitlines()]
(p/'anchor5.list').write_text(''.join(' '.join(x[1:4])+'\n' for x in rows if x[0]=='5' and x[-1]=='1'))
if '--after' in sys.argv:
 fam=json.load(open(p/'families.json'));ks=sorted({(n,j) for f,rs in fam.items() if f.startswith('B:') and 'anchor' not in f for y,j,n,w in rs},reverse=True)
 (p/'batch.list').write_text(''.join(j+'\n' for n,j in ks));seeds=json.load(open(c/'seeds.json'));best=json.load(open(c/'best.json'))
 for n,j in ks:
  (p/(j+'.lo')).write_text(seeds[j]+'\n');v,P=best[j];(p/(j+'.paidplan')).write_text(f'{j} {n} 0 {v} '+json.dumps(P,separators=(',',':'))+'\n')
