import subprocess as sp, json
from pathlib import Path as P
import sys
sys.path.insert(0,'p92/src')
from scalar import read,sub
cells,roots=read();W=list(map(int,P('p92/inputs/test-weights.txt').read_text().split()))
for n,b in [('minmiss',64),('maxmiss',-440)]:
 v=json.loads(P('work/'+n+'.json').read_text())['v'];cache={}
 def stage(d):
  if d in cache:return cache[d]
  z=[d*w+t for w,t in zip(W,v)];assert min(z)>=0;txt=' '.join(map(str,z))+'\n';mu=83*d;h=51181*d+b
  cs=sp.check_output(['work/confirm'],input=txt,text=True).splitlines()[1:];cl={t[0]:int(t[3])for l in cs if(t:=l.split())}
  es=sp.check_output(['work/paid'],input=txt,text=True).splitlines();ex={int(t[0]):int(t[5])for l in es if(t:=l.split())}
  bad=[];best={}
  for q,ids in roots.items():
   if q in cl:val=585*mu+sum(z)-cl[q]
   else:
    val=585*mu
    for j in ids:
     m,w,rows=cells[j]
     if not rows:break
     ww=sorted([z[k]for k in sub(m)],reverse=True)
     val+=min(mu*e+sum(ww)-min(sum(ww[:nr]),ex.get(m,10**25)if q in ['138:071','138:057']else 10**25)for e,nr in rows)
    else:best[q]=val-h;continue
    continue
   best[q]=val-h
  bad=sorted((v,k) for k,v in best.items()if v<0);print(n,d,'tail621',621*mu-h,'offenders',bad[:10], 'tight', [k for k,v in best.items()if not v],flush=True);cache[d]=not bad and 621*mu>=h;return cache[d]
 hi=1
 while not stage(hi):hi*=2
 lo=0
 while hi-lo>1:
  mid=(hi+lo)//2
  if stage(mid):hi=mid
  else:lo=mid
 print('BEST',n,hi,flush=True)
