from pathlib import Path as P
from fractions import Fraction as F
from collections import Counter
W=list(map(int,P('inputs/cap610-weights.txt').read_text().split()));assert len(W)==45 and min(W)>=0 and sum(W)==139
def rows(p):return [l.split()for l in P(p).read_text().splitlines()]
db={t[1]:int(t[39+25])for t in rows('p87/cert/price.tsv')};assert len(db)==396
cells={t[0]:[tuple(map(int,x.split(':')))for x in t[1:]]for t in rows('work/cap610.tsv')}
S={4095:[],5592009670688:[],8375186288643:[],29592358285895:[],26808992858528:[]}
rank={4095:0,5592009670688:9,8375186288643:9,29592358285895:12,26808992858528:12}
for t in rows('work/capsupport.tsv'):
 if t[0]=='allowed':S[int(t[1])].append(int(t[2]))
for m,f in [(5592009670688,'071'),(8375186288643,'357')]:S[m]=[int(t[0])for t in rows('work/cap'+f+'.tsv')]
def maskweights(m):return [W[i]for i in range(45)if m>>i&1]
values={};B={};special={'138:071','138:357','129:02'}
for q,cap in db.items():
 if cap<0:continue
 group=cells[q];assert sum(m for m,n in group)==(1<<45)-1 and sum(m.bit_count()for m,n in group)==45 and min(n for m,n in group)>=0
 raw=[];local=[]
 for m,n in group:
  ww=sorted(maskweights(m),reverse=True)[:n];raw+=ww
  if q in special and m in S:
   assert all((s&m)==s and s.bit_count()<=n for s in S[m]);local.append(max([sum(ww[:rank[m]])]+[sum(maskweights(s)) for s in S[m]]))
  else:local.append(sum(ww))
 val=sum(sorted(raw,reverse=True)[:cap])
 if q in special:
  assert sum(n for m,n in group)==cap;val=min(val,sum(local))
 values[q]=val;B[q]=(cap,local)
for q,v in sorted(values.items(),key=lambda x:(-x[1],x[0])):print('cap610',q, 'hard_cardinality_cap',B[q][0],'weighted_positive_upper',v,'child_weight_uppers',*B[q][1])
assert len(cells)==162 and max(values.values())==115 and F(115,139)<F(5,6)
print('nonnegative root upper rows',len(values),'support sets by cell',[(m,len(s))for m,s in S.items()])
print('cap610 common positive probability <= 115/139 < 5/6; cap611 suffices by six physical matching tickets')
# For an integer-priced policy of cost <=590 the only four possibly positive 3rd reads are already clean there.
for e in range(6):
 possible={r[1]for r in rows('p87/cert/price.tsv')if int(r[39+e])>=0};assert possible=={'138:187','138:314','138:413','139:514'}
print('cap585..590 positive-fair lotteries can use only the minimum-price root family')
