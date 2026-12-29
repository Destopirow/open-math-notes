from pathlib import Path
import sys,hashlib
d=Path(sys.argv[1]);mode=sys.argv[2]
def read(s):return (d/s).read_text().splitlines()
def write(s,a):(d/s).write_text('\n'.join(a)+'\n')
if mode=='init':
 L=read('B.nodes')
 for j in range(3):
  r=next(x for x in L if x.startswith('r.4.1.'+str(j)+' '));write(f'G{j}.in',[r])
  if j<=1:
   p=r.split();p[3]=['103','99'][j];write(['C0.in','F1.in'][j],[' '.join(p)])
elif mode=='end':
 write('end.in',[x for x,y in zip(read('eliteR1.out'),read('refR1.out'),strict=True) if int(y.split()[-1])>=99])
 t=read('G1.in')[0].split()[7:];a=[x for j,x in enumerate(t) if (3941130720642544>>j)&1];write('residual.in',['res55 3 976 15 0 x 17 '+' '.join(a)])
elif mode=='hash':
 f=['end.in','end.out','real3.out','real3.out.detail','residual.in','residualG.out','residualR.out']
 for j in range(3):
  f+=[f'{p}{j}.out' for p in ['G','R','2G','2R','K','fresh','freshelite','bell']]
 for m in 'GR':f+=['cut'+m+'0.out','cutref'+m+'0.out','elite'+m+'1.out','ref'+m+'1.out']
 for s in sorted(f):print(hashlib.sha256((d/s).read_bytes()).hexdigest(),s)
