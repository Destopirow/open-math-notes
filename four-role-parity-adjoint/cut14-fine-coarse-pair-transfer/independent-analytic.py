from itertools import product
import json
from collections import defaultdict
data=json.load(open('results.json'))
ref=defaultdict(lambda:[0]*8)
for q in data['q'].values():
 for p,x in q['mode'].items():
  for i,k in enumerate(['charts','phases','support','color','pair','cutFacet','mass','registered']):ref[int(p)][i]+=x[k]
for line in open('phases-log.txt'):
 if line.startswith('physical'):continue
 p,*x=map(int,line.split());assert x==ref[p],(p,x,ref[p])
print('all nine per-orientation phase tally matches',tuple(sum(x[i] for x in ref.values()) for i in range(8)))
# actual fine trits from same/opp counts: weight minima in all three cost channels.
fine=credit=interact=0
for s,o in product(range(28),repeat=2):
 t=(s-o)%3
 assert s+2*o >= [0,1,2][t] and 2*s+o >= [0,2,1][t] and s+o >= (t!=0);fine+=1
for P,N in product(range(28),repeat=2):
 b=(P-N)%3;p0=b==1;n0=b==2
 g,h=2*P+N-2*p0-n0,P+2*N-p0-2*n0
 assert g%3==h%3==0 and g>=0 and h>=0;credit+=1
 for U,V in product(range(28),repeat=2):
  if (U-V)%3==0:continue
  u0=(U-V)%3==1;v0=(U-V)%3==2
  a=P*U+N*V;b=P*V+N*U
  c=p0*u0+n0*v0;d=p0*v0+n0*u0
  assert a+2*b>=c+2*d and 2*a+b>=2*c+d and a+b>=c+d;interact+=1
# F2^2 characters from raw bit parity, not predetermined sign rows.
units=dc=0
for v in product((-1,0,1),repeat=4):
 w=[sum(v[x]*(-1)**((x*k if False else (x&k)).bit_count()%2) for x in range(4))%3 for k in range(4)]
 a,b,c,d=v
 want=(all(x==0 for x in v[1:]) or a*b*c*d==-1) if a else sum(x!=0 for x in v[1:])==1
 assert (0 not in w)==want
 nz=[x for x in v if x]
 assert (w[0]==0 and w.count(0)==1)==(len(nz)==3 and len(set(nz))==1)
 units+=0 not in w;dc+=w[0]==0 and w.count(0)==1
# All actual unsigned cloud spectral values after a hypothesized deletion rank failure.
cloud=0
for a in (0,2):
 for b,c,d in product(range(-13,14,2),repeat=3):
  if max(abs(b),abs(c),abs(d))<11:continue
  w=[sum(v*(-1)**((x&k).bit_count()%2) for x,v in enumerate((a,b,c,d))) for k in range(4)]
  assert max(map(abs,w))>=13
  cloud+=1
# p from actual mixed/same across cut, both signs.
pop=[]
for p in range(1,14):
 c,d=19-p,8+p
 w=p*c+(14-p)*d+2*(p*d+(14-p)*c)
 if w>=512 and (w-512)%3==0:pop.append([p,(w-512)//3])
assert pop==data['diagnostics']['cut14']
pure=[];mixed=[]
for t in (19,22):
 for b,c,d in product(range(14),repeat=3):
  if b<=c and b%3==c%3==0 and d%3==2 and b+c+d+2==t:pure.append([t,b,c,d])
  if b<=c<=d and b%3==c%3==d%3==1 and b+c+d+1==t:mixed.append([t,b,c,d])
assert pure==data['diagnostics']['doublet']['pure'] and mixed==data['diagnostics']['doublet']['mixed']
print(dict(fine=fine,credit=credit,interaction=interact,units=units,dc=dc,unsigned=cloud,populations=pop,pure=len(pure),mixed=len(mixed)))
