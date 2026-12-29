from rules import *
p=Path(sys.argv[1]);out=Path(sys.argv[2])
rr=json.loads((p/'B.r.4.0.train').read_text());chosen=max(rr,key=lambda z:z[3]);assert chosen[3]==761 and chosen[4][:2]==[130,'4860']
d={}
for row in (p/'B.tailplans').read_text().splitlines():
 a,n,old,v,t=row.split(' ',4);d[a[1:]]=[int(v),json.loads(t)]
out.write_text(json.dumps({'B375':[chosen[3],chosen[4]],'B_recut_tails':d},sort_keys=True,separators=(',',':'))+'\n')
