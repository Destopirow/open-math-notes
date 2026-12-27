from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);exec((P/'import6.py').read_text());read=lambda f:json.loads(f.read_bytes())
z=read(R/'expanded-133.json');tag,q,kids=z['plan'];ctx=read(R/'next-seven.json')[1];C=sorted(t for v in ctx['cells'].values()for t in v);y=lambda t:obs('G',q,tag-128,t);S={y(t):pl for t,pl in kids};ns=[];book=[]
for r in read(R/'reserve-input.json'):
 j=r['j'];lo=r['lo'];Z=r['C'];m=r['M'];k=tuple(r['y']);pl=S.get(k);v=rec(Z,6,m,pl)[0];assert v==lo
 f=R/f'reserve-{j}.txt'
 for f in [f,*sorted(R.glob(f'reslive-{j}-*.txt'))]:
  if not f.is_file():continue
  pp=fromlines(Z,m,f)
  if pp is not None and rec(Z,6,m,pp)[0]>v:pl=pp;v=rec(Z,6,m,pp)[0]
 ns.append([Z[0],pl]);book.append([j,len(Z),r['lo'],v,pl[:2]if pl else None])
p=[tag,q,ns];v=rec(C,7,ctx['M'],p);out=dict(n=133,M=ctx['M'],held=False,source='expanded-133.json',plan=p,value=v[0],branches=book);(R/'reserveF-133.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('RESERVATION',v,book)
