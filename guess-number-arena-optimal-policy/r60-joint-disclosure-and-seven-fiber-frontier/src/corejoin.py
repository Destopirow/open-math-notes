from rules import *
p=Path(__file__).resolve().parents[1]/'work'
for n in [42,59]:
 f=next(p.glob(f'n{n}-*.job'));a=Path(str(f)+'.proj').read_text().splitlines()[:1];D=[{int(l.split()[0]):list(map(int,l.split()[7:])) for l in open(p/f'cores{n}.{m}') if l.split()[2]=='9'} for m in 'GR']
 for l in open(p/f'cores{n}.jobs'):
  z,_,_,_,_,_,m,*t=l.split();z=int(z);m=int(m);ar=1+max(len(u)-obs(138,u,v) for u in t for v in t);ar=max(ar,len(set(map(frozenset,t))))
  x,y=(d[z] for d in D);assert len(x)==len(y)==m
  a.append(' '.join(map(str,[z]+[max(x[j-1],y[j-1],j if j<=ar else ar-1) for j in range(1,m+1)])))
 Path(str(f)+'.coreproj').write_text('\n'.join(a)+'\n')
