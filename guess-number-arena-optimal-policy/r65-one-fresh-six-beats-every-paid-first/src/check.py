from pathlib import Path
import collections,json
D=Path(__file__).resolve().parents[1];w=D/'work';c=D/'cert'
def same(a,b):assert a.read_bytes()==b.read_bytes(),(a,b)
for f in ['profiles','arity.out','membership','upper5','upper6']:same(w/f,c/f)
for width in [5,6]:
 rows=[l.split()for l in (w/('upper'+str(width))).read_text().splitlines()if l.startswith('H ')]
 assert sum(int(l[4])for l in rows)==(700000 if width==5 else 8000000)
 assert sum(int(l[4])for l in rows if int(l[3])<1078)==(208804 if width==5 else 2906423)
for f in (c/'paid').iterdir():same(w/'71'/f.name,f)
for f in (c/'projection').glob('u*.bound'):same(w/'71'/f.name,f)
rr=json.loads((w/'71/refined.json').read_text());assert len(rr)==798 and max(x[3]for x in rr)==1070 and not json.loads((w/'71/rem.json').read_text())
assert [(a:=l.split())[-1]for l in (w/'membership').read_text().splitlines()]==list(map(str,[772,1068,1068,1068,1058,1053,1020]))
print('All frozen fresh profiles, raw mode histograms, paid exception lists, staged exact physical projections, survivor arithmetic, oracle ledger: PASS')
