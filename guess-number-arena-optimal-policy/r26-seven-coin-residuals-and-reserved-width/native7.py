from pathlib import Path
import json,os
P=Path(__file__).resolve().parent; R=P/'records';B=Path(os.environ.get('R25','guess-audit-relay5/r25'))
exec((P/'independent-native-base.py').read_text().split('class Node:')[0])
read=lambda p:json.loads(p.read_bytes());seven=read(R/'next-seven.json'); ledger=read(R/'seven-ledger-base.json')['inc'];six=read(B/'records/six-witnesses.json');T25=read(B/'records/partial-actual-four.json');T24=read(Path(os.environ.get('R24','guess-audit-relay4/r24'))/'records/actual-four.json');best={}
for x in six:
 if x['signed'][0]>x['prior'] and (x['n'] not in best or x['signed'][0]>best[x['n']]['signed'][0]):best[x['n']]=x
out=[];book=[]
for z,l in zip(seven,ledger):
 C=sorted(s for cell in z['cells'].values() for s in cell);S=set(C);n=len(C);assert l['n']==n and not l['needs']
 prior=l['afterR24ifAllClosed']; additions=[]
 for x in best.values():
  if S&set(x['C']):
   assert set(x['C'])<=S
   prior+=x['signed'][0]-x['prior'];additions.append([x['n'],x['prior'],x['signed'][0]])
 # Any earlier four-coin graft inside this parent must already be exact at its original lower.
 for x in T24+T25:
  if S&set(x['C']): assert set(x['C'])<=S and x['v']==x['old']
 book.append(dict(n=n,R10=l['R10'],after24=l['afterR24ifAllClosed'],covered6=additions,prior=prior))
 for f in sorted(R.glob(f'*-{n}.json')):
  if not f.stat().st_size:continue
  data=read(f)
  if not isinstance(data,dict) or 'plan' not in data or 'held' not in data:continue
  sc=rec(C,7,z['M'],data['plan']);assert sc[0]==data['value']
  out.append(dict(n=n,C=C,transcript=z['history'],M=z['M'],prior=prior,held=data['held'],file=f.name,signed=sc,plan=data['plan']))
(R/'seven-native.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
(R/'seven-ledger.json').write_text(json.dumps(book,separators=(',',':'))+'\n')
print('SEVEN-BASE',[(x['n'],x['prior']) for x in book]);print('AUTHENTIC-SEVEN',[(x['file'],x['plan'][:2],x['signed'],x['prior']) for x in out])
