from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda f:json.loads(f.read_bytes())
exec((P/'import6.py').read_text())
import os
B=Path(os.environ.get('R25','guess-audit-relay5/r25'));prev=read(B/'records/six-witnesses.json');r24=Path(os.environ.get('R24','guess-audit-relay4/r24'))
S=read(R/'actual-branches.json');L=read(R/'sibling-base.json')['inc'];out=[]
for z,l in zip(S,L):
 j=z['j'];p=z['parent'];C=z['C'];cs=set(C);M=z['M'];prior=l['afterR24ifAllClosed'];assert l['n']==len(C) and not l['needs']
 for v in prev:
  if cs==set(v['C']):prior=max(prior,v['signed'][0])
 for x in read(r24/'records/actual-four.json')+read(B/'records/partial-actual-four.json'):
  if cs&set(x['C']):assert set(x['C'])<=cs and x['old']==x['v']
 best=None;lo=prior
 for f in [R/f'sibling-{j}.txt',*sorted(R.glob(f'live-{j}-*.txt'))]:
  if not f.is_file():continue
  pl=fromlines(C,M,f)
  if pl is not None:
   v=rec(C,6,M,pl)
   if v[0]>lo:
    lo=v[0];best=dict(j=j,parent=p,n=len(C),C=C,M=M,transcript=z['transcript'],prior=prior,signed=v,plan=pl,file=f.name)
 if best:out.append(best)
(R/'sibling-native.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('SIBLING-CANDIDATES',[(z['j'],z['prior'],z['signed'][0]) for z in out])
