"""Scalar separating line for the *global* mean-price problem using a named subset."""
from pathlib import Path as P
from fractions import Fraction as F
from collections import Counter
def rows(f):return [l.split()for l in P(f).read_text().splitlines()]
db={t[1]:list(map(int,t[39:]))for t in rows('p87/cert/price.tsv')}
base={t[2]:[(int(a.split('/')[0]),int(a.split('/')[2]))for a in t[6:]]for t in rows('p86/cert/cover.tsv')if t[0]=='row'}
cap={t[0]:[tuple(map(int,x.split(':')))for x in t[1:]]for t in rows('work/cap610.tsv')}
S={4095:[],5592009670688:[],8375186288643:[],29592358285895:[],26808992858528:[]};rank={4095:0,5592009670688:9,8375186288643:9,29592358285895:12,26808992858528:12}
for x in rows('work/capsupport.tsv'):
 if x[0]=='allowed':S[int(x[1])].append(int(x[2]))
for m,f in [(5592009670688,'071'),(8375186288643,'357')]:S[m]=[int(t[0])for t in rows('work/cap'+f+'.tsv')]
special={'129:02','138:071','138:357'}
def assess(ids,w585):
 Z=sum(1<<i for i in ids);V=((1<<45)-1)^Z;N=V.bit_count()
 small={};large={}
 for q in db:
  regs=base.get(q,[((1<<45)-1,45)])
  large[q]=sum(min(n,(V&m).bit_count())for m,n in regs)
  # With history widths 4,5,2 or 4,5,3, the common 12 can yield at most 8 successes by two fresh,
  # or at most 10 from a paid read because every unresolved paid response must spend its last coin.
  if q in ['129:02','129:020']:
   assert (4095,sum(m==4095 for m,n in cap[q]))==(4095,1)
   large[q]=min(large[q],(V&~4095).bit_count()+min(10,(V&4095).bit_count()))
  if q in w585:large[q]=min(large[q],w585[q])
  if q not in cap:continue
  regs=cap[q];s=0
  for m,n in regs:
   v=min(n,(V&m).bit_count())
   if q in special and m in S:s+=min(v,max([min(rank[m],(V&m).bit_count())]+[(a&V).bit_count()for a in S[m]]))
   else:s+=v
  small[q]=min(large[q],s)
 pts=[]
 for e in range(36):
  sub=[(min(row[e],(small if e<=25 else large)[q]),q)for q,row in db.items()if row[e]>=0]
  v,q=max(sub);pts.append((585+e,v))
 pts.append((621,N))
 # Construct a rational affine cost minorant. Above the last endpoint use the trivial population bound.
 denom={F(0)}|{F(y-x,v-u)for i,(x,u)in enumerate(pts)for y,v in pts[i+1:] if v>u}
 best=max((min(x+a*(N-u)for x,u in pts)-a*F(N,6),a)for a in denom)
 return best,pts
if __name__=='__main__':
 ids=list(map(int,P('inputs/price-subset.txt').read_text().split()));q={r[0]:int(r[3])for r in rows('work/subset-weighted.tsv')[1:]}
 assert set(q)=={'138:187','138:314','138:413','139:514'} and ids==sorted(set(ids)) and all(12<=v<45 for v in ids)
 (bound,a),pts=assess(ids,q);n=45-len(ids);intercept=min(c+a*(n-v)for c,v in pts)
 print('hard subset of',n,'names, excluded indices',ids,'min-price root upper',q)
 for c,v in pts:print('cap',c,'upper hard subset successes',v)
 print('price +',a,'times lost subset count >=',intercept,'; 5/6 mean price lower',bound)
 assert ids==[18,20,44] and q=={'138:187':32,'138:314':28,'138:413':26,'139:514':32}
 assert (bound,a,intercept)==(F(2379,4),F(13,4),F(1235,2))
