from rules import *
import os
d=Path(__file__).resolve().parents[1];u=names();g='80655437';h='80655431';a=[t for t in u if obs(132,g,t)==(1,2)];b=[t for t in u if obs(132,h,t)==(1,2)];A=json.load(open(d/'inputs/ideal.plan.json'));B=json.load(open(d/'inputs/B.json'))
def individually(C,b,M,p,o):
 if p is None:
  W=sum(map(wt,C));t=min(C,key=lambda t:(-wt(t),t));v=(b+1)*wt(t)-W
  for x in C:o[x]=(b if x==t else -1)*wt(x) if v>0 else 0
  return
 k,q,ch=p;g=collections.defaultdict(list);P={obs(k,q,t):c for t,c in ch}
 for t in C:g[obs(k,q,t)].append(t)
 for y,c in g.items():individually(c,b-1-(len(q) in M),M|{len(q)},P.get(y),o)
ad={};bd={};individually(a,8,{8,9},A,ad);individually(b,8,{8,9},B,bd);r={};counts={};align=[];bset=set(b);allstats={}
yA={t:str(obs(*A[:2],t)) for t in a};yB={t:str(obs(*B[:2],t)) for t in b};gB=collections.defaultdict(list)
for t,y in yB.items():gB[y].append(t)
for long12 in ('27','72'):
 for short129 in itertools.permutations('129'):
  key=long12+'1/'+''.join(short129);ll=str.maketrans('127',long12+'1');ss=str.maketrans('129',''.join(short129));F={t:t.translate(ll if len(t)==9 else ss) for t in a};assert set(F.values())==bset;h=collections.defaultdict(lambda:[0,0,0,0]);agr=0
  for t,v in F.items():
   y=yB[v];agr+=y==yA[t];x=h[y];x[0]+=ad[t];x[1]+=bd[v];x[2]+=max(0,ad[t]-bd[v]);x[3]+=max(0,bd[v]-ad[t])
  if agr==len(a):align.append(key)
  allstats[key]={'label_matches':agr,'rows':dict(h)}
for y,c in sorted(gB.items()):
 vals=[allstats[k]['rows'][y][0] for k in allstats];realA=sum(ad[t] for t in a if yA[t]==y);realB=sum(bd[t] for t in c)
 # Unrestricted prior-atom preserving bijections: choose any A subset of the given short/long cardinality.
 anyinterval=[0,0]
 for size in [7,9]:
  N=sum(len(t)==size for t in c);vs=sorted(ad[t] for t in a if len(t)==size)
  if N:anyinterval[0]+=sum(vs[:N]);anyinterval[1]+=sum(vs[-N:])
 # Over arbitrary weight-preserving bijections that ALIGN actual second receipts, both conditional sums are fixed;
 # however the positive part of paired differences has rearrangement-sharp endpoints.
 pos=[0,0]
 for size in (7,9):
  av=sorted(ad[t] for t in a if len(t)==size and yA[t]==y);bv=sorted(bd[t] for t in c if len(t)==size)
  assert len(av)==len(bv)
  pos[0]+=sum(max(0,i-j) for i,j in zip(av,bv));pos[1]+=sum(max(0,i-j) for i,j in zip(av,reversed(bv)))
 r[y]={'aligned_positive_part_range':pos,'n':len(c),'short':sum(len(t)==7 for t in c),'A':realA,'B':realB,'range12':[min(vals),max(vals)],'range_all_weight_bijections':anyinterval}
assert sorted(align)==['271/219','271/291'];assert sum(ad.values())==21989 and sum(bd.values())==21926
out={'orientation':'A to B. Long string gives images of 127; short string gives images of 129.','aligned':align,'score':r,'all12':allstats}
Path(sys.argv[1]).write_text(json.dumps(out,sort_keys=True)+'\n');print(align,r['(1, 1)'])
