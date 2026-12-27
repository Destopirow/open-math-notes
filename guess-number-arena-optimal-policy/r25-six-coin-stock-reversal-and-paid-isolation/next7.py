from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0])
import os
B=Path(os.environ.get('R24','./r24'));sel=json.loads((B/'records/next-six.json').read_bytes())['choice']
rows={};short=lambda x:json.dumps(x,separators=(',',':'))
for e in sel:
 k=short(e['history'][:3]);z=rows.setdefault(k,dict(history=e['history'][:3],M=sum(1<<len(a[1]) for a in e['history'][:3]),root=e['history'][3][:3],children={},cells={}))
 assert z['root']==e['history'][3][:3];z['children'][short(e['history'][3][3])]=dict(n=e['n'],M=e['M'],prior=sum(map(len,e['cells'].values())))
seen=mass=0
class T:
 def __init__(self):self.q=None;self.ch={};self.end=None
t=T()
for key,z in rows.items():
 h=t
 for op,q,c,r in z['history']:
  if not h.q:h.q=(op,q,c)
  assert h.q==(op,q,c);h=h.ch.setdefault(tuple(r),T())
 h.end=key
for ell in range(10):
 for d in permutations(D.replace(str(ell),''),ell):
  s=''.join(d);seen+=1;mass+=weight(s);h=t
  while h and h.q:h=h.ch.get(obs(*h.q,s))
  if h and h.end:
   z=rows[h.end];y=short(obs(*z['root'],s));z['cells'].setdefault(y,[]).append(s)
assert (seen,mass)==(986410,3628800)
for z in rows.values():
 z['names']=sum(map(len,z['cells'].values()));z['priorMass']=sum(weight(s) for v in z['cells'].values() for s in v)
 for y,ch in z['children'].items():
  e=next(e for e in sel if e['n']==ch['n']);assert set(z['cells'][y])==set(sum(e['cells'].values(),[]))
  ch.pop('prior')
out=sorted(rows.values(),key=lambda z:z['names']);(R/'next-seven.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('AUTHENTIC-SEVEN',[(z['names'],z['priorMass'],z['M'],z['root'],[(q,v['n']) for q,v in z['children'].items()]) for z in out])
