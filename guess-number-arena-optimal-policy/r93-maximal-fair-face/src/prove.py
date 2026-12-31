from pathlib import Path as P
from fractions import Fraction as F
import json,subprocess as sp,sys
sys.path.insert(0,'p92/src')
from scalar import read,sub
cells,roots=read();W=list(map(int,P('p92/inputs/test-weights.txt').read_text().split()));assert len(cells)==853 and len(roots)==396 and sum(W)==10270
for n,x in sorted(json.loads(P('inputs/endpoints.json').read_text()).items()):
 d=x['d'];v=x['v'];b=x['b'];T=[d*w+z for w,z in zip(W,v)];assert len(T)==45 and min(T)>=0 and all(isinstance(j,int)for j in T)
 s=F(x['s']);assert sum(v)*s==b and (d,b,sum(v))==({'minmiss':(3,64,390),'maxmiss':(9,-440,-2619)})[n]
 a=83*d;B=d*51181+b;M=sum(T);assert 621*a>B
 def calc(f,bin):
  o=sp.check_output([bin],input=' '.join(map(str,T))+'\n',text=True);P('cert/'+n+'-'+f+'.tsv').write_text(o);return [l.split()for l in o.splitlines()]
 z=calc('clean','work/confirm');assert len(z)==5 and len(z[0])==46;four={t[0]:int(t[3])for t in z[1:]}
 ext={int(t[0]):int(t[5])for t in calc('cells','work/paid')};planes={};profiles={};eq={}
 for q,ix in roots.items():
  masks=[cells[j][0]for j in ix];assert sum(masks)==(1<<45)-1 and sum(m.bit_count()for m in masks)==45
  if q in four:planes[q]=585*a+M-four[q];profiles[q]=[four[q]]*36;continue
  scalar=585*a;dp={0:0}
  for j in ix:
   m,w,opts=cells[j];ww=sorted([T[i]for i in sub(m)],reverse=True)
   if not opts:break
   def cap(k):
    h=sum(ww[:k])
    if q in ('138:071','138:057')and m in ext:
     assert w==3 and len(opts)==1 and opts[0][0]==0;h=min(h,ext[m])
    return h
   scalar+=min(a*e+sum(ww)-cap(k)for e,k in opts)
   nxt={}
   for c,h in dp.items():
    for e,k in opts:
     if c+e<=35:nxt[c+e]=max(nxt.get(c+e,-1),h+cap(k))
   dp=nxt
  else:planes[q]=scalar;profiles[q]=[max((h for c,h in dp.items()if c<=e),default=-1)for e in range(36)]
 assert len(planes)==263 and min(planes.values())==B
 print(n,'a',a,'B',B,'weight sum',M,'tilt',d,'positive weights',sum(z>0 for z in T),'finite root scalar supports',len(planes))
 tab=[]
 for e in range(36):
  h=max(r[e]for r in profiles.values());sl=(585+e)*a+M-h-B;assert sl>=0
  if not sl:eq[585+e]=sorted(q for q,r in profiles.items()if r[e]==h)
  tab.append([585+e,h,sl])
 assert set(eq)=={585,611};print(n,'joint equality possible by price',eq,'tail slack at 621 or higher',621*a-B)
 P('cert/'+n+'-planes.tsv').write_text('\n'.join(q+' '+str(z)for q,z in sorted(planes.items()))+'\n');P('cert/'+n+'-joint.tsv').write_text('\n'.join(' '.join(map(str,r))for r in tab)+'\n')
 assert (F(B)-M*s)/a==(F(51181)-10270*s)/83
 print('lower price difference to R92 at wrong side = (',b,'-',sum(v),'s )/',a)
for p in [F(2179,2619),F(5,6),F(163,195)]:
 c=(40911+10270*p)/83;print('exact face',p,'minimum mean C',c,'forced expensive mass',(c-585)/26)
print('Left of the face, strict additional price at least (291/83)*(2179/2619-p); right at least (130/83)*(p-163/195). Not asserted sharp outside.')
