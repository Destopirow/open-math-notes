"""As an independent aggregation, keep a common integer budget for ALL siblings. Feasible-price upper profiles are inherited from the R87 DP, not physical witnesses."""
from pathlib import Path as P
from fractions import Fraction as F
from scalar import read,sub
W=list(map(int,P('inputs/test-weights.txt').read_text().split()));w0=sum(W);B=51181
cells,roots=read();four={r[0]:int(r[3])for s in open('work/confirm.tsv')if (r:=s.split())[0]!='ready'};ext={int(r[0]):int(r[5])for s in open('work/extra.tsv')if(r:=s.split())}
cost_hi=[(-1,None)]*32
for q,ii in roots.items():
 if q in four: table=[four[q]]*32
 else:
  dp={0:0}
  for i in ii:
   m,w,rows=cells[i];nxt={};v=sorted([W[j]for j in sub(m)],reverse=True)
   for ce,score in dp.items():
    for e,rank in rows:
     if ce+e>31:continue
     x=sum(v[:rank]);assert x>=0
     if q in ('138:071','138:057') and m in ext:x=min(x,ext[m])
     nxt[ce+e]=max(nxt.get(ce+e,-1),score+x)
   dp=nxt
  table=[max([v for k,v in dp.items()if k<=e],default=-1)for e in range(32)]
 for e,h in enumerate(table):
  if h>cost_hi[e][0]:cost_hi[e]=(h,q)
ss={}
for e,(v,q)in enumerate(cost_hi):
 c=585+e;assert 0<=v<=w0;ss[c]=83*c+w0-v-B;print('C',c,'success test upper',v,'slack',ss[c],'representative',q)
assert {c for c,s in ss.items()if s==0}=={585,611}
mn=min([617*83-B]+[s for c,s in ss.items()if c not in (585,611)]);assert mn>0
print('off-anchor slack at least',mn,'(relaxed, not necessarily attained); at >=617 the price-alone slack is',617*83-B)
print('therefore if mean C exceeds the optimum by epsilon while preserving 5/6, non-anchor mixing mass is <=',F(83,mn),'* epsilon')
