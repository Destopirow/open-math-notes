from pathlib import Path
import sys,json
p=Path(__file__).resolve().parents[1]/'work'
f=next(p.glob('n33-*.job'));T=f.read_text().split()[7:];mask=sum(1<<i for i,t in enumerate(T) if t[0]=='4' or t[1]=='8');assert mask.bit_count()==4
def err(z):return sum(min((u&mask).bit_count(),(u&~mask).bit_count()) for u in z)
fr=[l.split() for l in Path(str(f)+'.elite73').read_text().splitlines()]
up=[l.split() for l in Path(str(f)+'.up73').read_text().splitlines()]
sel=[];sets=set(); j=0
for r,z in zip(fr,up,strict=True):
 assert r[:2]==z[:2];m=list(map(int,r[3:]));e=err(m);v=int(z[3]);
 if v<= (73 if not e else 74):continue
 sel.append(' '.join(r));sets.update(x for x in m if x.bit_count()>=7);j+=1
print(j,len(sets),[(x.bit_count()) for x in sorted(sets)])
Path(str(f)+'.sel').write_text('\n'.join(sel)+'\n')
with open(p/'mixmasks.jobs','w') as o:
 for x in sorted(sets):
  ts=[t for i,t in enumerate(T) if x>>i&1];print(x,5,992,0,129,'00',len(ts),*ts,file=o)
