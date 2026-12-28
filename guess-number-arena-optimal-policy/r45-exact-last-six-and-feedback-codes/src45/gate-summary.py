from pathlib import Path
from collections import Counter
import json,hashlib
O=Path('output')
def read(p):return json.loads(Path(p).read_text())
final={}
for name,wide in [('seven',True),('short',False)]:
 lines=(O/('r45-'+name+'.txt')).read_text().splitlines();z={};spec=(0 if wide else 1)
 assert lines[-1].startswith('final 309 rows 16472 ' if wide else 'named7 82111 rows 456')
 for l in lines[:-1]:
  tag,w,q,m,u,v=l.split();w,q,m,u,v=map(int,(w,q,m,u,v));k=(w,q,m);assert k not in z and (w==7)==wide and u>=309 and v<=u;z[k]=(u,v)
 final.update(z)
long=read(O/'ties-wide.json'); hard={k:v for k,(u,v)in final.items()if v>=311};deep={};cells={}
for l in (O/'r45-deep.txt').read_text().splitlines():
 a=l.split();_,w,q,m=a[:4];k=tuple(map(int,(w,q,m)))
 if a[0]=='child':
  n,h,v=map(int,a[4:7]);cells.setdefault(k,[]).append((n,h,v))
 else:
  assert a[0]=='head' and k not in deep and hard[k]==int(a[4]);ls=cells[k];assert sum(r[0]for r in ls)==105 and sum(r[1]for r in ls)==9 and sum(r[2]for r in ls)==int(a[5]);deep[k]=int(a[5])
for r in long:
 k=7,r['q'],2;assert k not in deep and r['orig']==hard[k];deep[k]=r['upper']
 if 'cells'in r:assert sum(a[1]for a in r['cells'])==105 and sum(a[2]for a in r['cells'])==114 and min(r['orig'],sum(a[4]for a in r['cells']))==r['upper']
assert set(deep)==set(hard)
tops=sorted(k for k,v in deep.items()if v>=311);ex=Counter(x[0]for x in hard)
best={str(w):max([308]+[min(v,deep.get(k,v))for k,(u,v) in final.items()if k[0]==w])for w in (1,2,3,4,7)}
best={str(w):min(best[str(w)],read('records/ranges.json')['20-'+str(w)][3]) for w in (1,2,3,4,7)}
# The floor 308 for excluded classes is a bound, never an achieved score.
result=dict(byWidthUpper=best,hardPerWidth=dict(sorted(ex.items())),top=[list(k)for k in tops],shortTail=[[w,q,m,hard[w,q,m],v]for (w,q,m),v in deep.items()if w<7],hard=len(hard),counts={str(w):[sum(k[0]==w for k in final),sum(k[0]==w and v>=309 for k,(u,v) in final.items())]for w in (1,2,3,4,7)},gateReceipts={f:dict(bytes=(O/f).stat().st_size,sha256=hashlib.sha256((O/f).read_bytes()).hexdigest())for f in ('r45-deep.txt','r45-seven.txt','r45-short.txt')})
(O/'gate45.json').write_text(json.dumps(result,sort_keys=True,indent=2)+'\n');print(result,flush=True)
