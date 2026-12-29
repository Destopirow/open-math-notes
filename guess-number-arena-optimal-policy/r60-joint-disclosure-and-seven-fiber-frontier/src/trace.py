from pathlib import Path
import json
base=Path(__file__).resolve().parents[1];p=base/'work'
def j(n):return next(p.glob(f'n{n}-*.job'))
def e(f,s):return Path(str(f)+'.'+s)
f=j(33);T=f.read_text().split()[7:];mask=sum(1<<i for i,t in enumerate(T)if t[0]=='4' or t[1]=='8')
sel=[]
for raw,u in zip(open(e(f,'sel')),open(e(f,'tight')),strict=True):
 k,q,u1,*ys=raw.split();u2=u.split();assert [k,q]==u2[:2];g=list(map(int,ys));err=sum(min((x&mask).bit_count(),(x&~mask).bit_count())for x in g)
 sel.append([int(k),q,err,int(u2[2]),int(u2[3]),[int(x)for x in ys]])
data={'mixed_33_elites':sel,'mixed_spectra':[l.split()for l in open(p/'mixmasks.tsv')],'mandatory_29_spectra':[l.split()for l in open(p/'literalcap.tsv')]}
for n in [42,59]:
 f=j(n);data[f'core_{n}']={'cores':[l.split()for l in open(e(f,'coreproj'))], 'surviving_receipts':[l.split()for l in open(e(f,'coreup'))]}
(p/'named-traces.json').write_text(json.dumps(data,separators=(',',':'),sort_keys=True)+'\n')
