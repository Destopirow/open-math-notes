from pathlib import Path as P
from fractions import Fraction as F
import json
J=lambda f:json.loads(P(f).read_text())
def read():
 cells={};roots={}
 for l in open('work/joint.tsv'):
  t=l.split()
  if t[0]=='root':roots[t[1]]=list(map(int,t[2:]))
  else:cells[int(t[1])]=(int(t[2]),int(t[3]),[tuple(map(int,x.split(':')))for x in t[4:]])
 return cells,roots
def sub(m):return [i for i in range(45)if m>>i&1]
def naive(w,a=1):
 cells,roots=read();out={}
 for q,inr in roots.items():
  by=[]
  for j in inr:
   m,width,opts=cells[j];v=sorted(sub(m),key=lambda i:-w[i]);lst=[(a*e+sum(w[i]for i in v[n:]),e,v[n:],n,m)for e,n in opts]
   if not lst:break
   by.append(min(lst))
  else:out[q]=(585*a+sum(z[0]for z in by),[(z[1:])for z in by])
 return out
if __name__=='__main__':
 b=J('inputs/two.json');W=[x*83 for x in map(F,b['w'])];B=F(b['intercept'])*83
 t=naive(W,83)
 for q,(x,z)in sorted(t.items(),key=lambda x:x[1][0]):
  if x>B:break
  print(q,'defect',B-x,'price',585+sum(e for e,l,n,m in z),'children',[(e,f'{n}/{m.bit_count()}')for e,l,n,m in z])
