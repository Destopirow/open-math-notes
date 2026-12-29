from rules import *
p=Path(__file__).resolve().parents[1]/'work'
a=collections.defaultdict(list)
for m in 'GR':
 for l in open(p/f'literal.{m}'):
  z,mo,w,v,k,q,it=l.split();a[int(z)].append((int(w),int(v),int(k),q))
o=[]
for line in open(p/'literal1.tsv'):
 if not line.startswith('need '):continue
 _,w,z,n,*T=line.split();w,z,n=map(int,(w,z,n));D=1+max(9-obs(138,t,x) for t in T for x in T);u=max(max(v for wi,v,k,q in a[z] if wi==w or wi>=4),n if n<=D else D-1);o.append(f'{w} {z} {u}')
(p/'literalcap.tsv').write_text('\n'.join(o)+'\n')
