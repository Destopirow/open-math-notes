from pathlib import Path
from collections import Counter
import json,sys,hashlib
from refine import W,process
def wr(name,x):(W/name).write_text(json.dumps(x,ensure_ascii=False,separators=(',',':'))+'\n')
def build():
 fam=[]
 for n in [48,49]:
  a,z=process(n,False);L=max(r[0] for r in a);assert max(r[1] for r in a)==L
  keys=[];tops={r[2]:r for r in a if r[1]==L};sp=[list(map(int,l.split())) for l in (W/f'allspell{n}.tsv').read_text().splitlines()];ns=[l.split()[0] for l in (W/f'red{n}.in').read_text().splitlines()]
  for c in sorted(tops):
   l,h,_,gs=tops[c];assert l==h;w=str(c//10).zfill(6);m=c%10;k=[137,138,139,129,130,131,132,133][m];p=[k,w,[]];cells=[]
   for g in gs:
    v,u,s=z[g];assert v==u;ids=[i for i in range(n) if g>>i&1];cells.append([str(g),len(ids),v])
    if s:p[2].append([ns[ids[0]],s])
   keys.append(dict(code=c,k=k,q=w,p=p,cells=cells,spell=[d for d,r,_ in sp if r==c]))
  fam.append(dict(n=n,score=L,threshold=173 if n==48 else 178,classes=len(a),physicalSurvivors=len(sp),winners=keys,finalUpperHistogram=dict(sorted(Counter(h for l,h,c,gs in a).items())),extraExact=len(list((W/f'ref{n}').glob('*.out')))))
 wr('family.json',fam)
if __name__=='__main__':build()
