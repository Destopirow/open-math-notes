"""One integer support plane; no optimizer or floating arithmetic."""
from pathlib import Path as P
from fractions import Fraction as F
from scalar import read,sub
W=list(map(int,P('inputs/test-weights.txt').read_text().split()));a=83;b=51181
assert len(W)==45 and min(W)>=0 and sum(W)==10270 and b<617*a
cost=(b-F(sum(W),6))/a; assert cost==F(148408,249)
cells,roots=read();assert set(roots)=={l.split()[1] for l in open('p87/cert/price.tsv')} and len(roots)==396 and len(cells)==853
four={t[0]:int(t[3])for l in open('work/confirm.tsv')if (t:=l.split())[0]!='ready'}
assert four=={'138:187':7644,'138:314':7644,'138:413':6916,'139:514':7644}
extras={int(t[0]):int(t[5])for l in open('work/extra.tsv')if(t:=l.split())}
assert extras=={29592358285895:3042,5592009670688:3432,8375387488672:3744,26808984535040:2574}
hit={};sl={};prices={}
for q,ids in roots.items():
 masks=[cells[j][0]for j in ids]; assert sum(masks)==(1<<45)-1 and sum(m.bit_count()for m in masks)==45
 if q in four:
  assert all(len(cells[j][2])==1 and cells[j][2][0][0]==0 for j in ids)
  hit[q]=585*a+sum(W)-four[q];prices[q]={585};print(q,hit[q],585);continue
 val=585*a;rp={585};raw=val
 for j in ids:
  m,w,opts=cells[j];assert w in [1,2,3] and opts==sorted(opts)
  if not opts:break
  ww=sorted([W[i]for i in sub(m)],reverse=True);ds={};rs=[]
  for e,n in opts:
   assert 0<=e<=35 and 0<=n<=m.bit_count(); mx=sum(ww[:n]);rs.append(a*e+sum(ww)-mx)
   if q in ['138:071','138:057'] and m in extras:
    assert w==3 and e==0 and len(opts)==1;mx=min(mx,extras[m])
   ds[e]=a*e+sum(ww)-mx
  low=min(ds.values());raw+=min(rs);val+=low;rp={x+e for x in rp for e,y in ds.items()if y==low}
 else:
  hit[q]=val;prices[q]=rp;print(q,val,*sorted(rp))
  if q in ('138:071','138:057'):sl[q]=(raw-b,val-b)
assert min(hit.values())==b and sl=={'138:071':(-218,68),'138:057':(-52,546)}
eq={q:prices[q]for q,h in hit.items()if h==b}
assert eq=={'138:187':{585},'138:314':{585},'139:514':{585},'129:02':{611},'129:020':{611}}
print('roots',len(roots),'cells',len(cells),'finite',len(hit),'two false competitors (before,after) slack',sorted(sl.items()))
print('83 C + weighted misses >= 51181; total weight',sum(W),'mean lower',cost,'possible equality roots',sorted((q,sorted(s))for q,s in eq.items()))
print('forced probability at 611',(cost-585)/26,'at 585',(611-cost)/26)
