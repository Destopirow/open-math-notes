from pathlib import Path
from fractions import Fraction as Q
from collections import defaultdict
import hashlib,json,zlib,base64,struct
D=Path(__file__).resolve().parent.parent
def read(p):return json.loads((D/p).read_text())
def obs(t,w,m,q):
 s=str(q).zfill(w);assert len(s)==w and 1<=w<=9
 if m==0:return sum(d in t for d in s)
 if m==1:
  row=[0]*(len(t)+1)
  for d in s:
   nex=[0]
   for j,a in enumerate(t):nex.append(max(row[j+1],nex[-1],row[j]+(d==a)))
   row=nex
  return row[-1]
 if m==2:return tuple(sum(s[j:j+k]in t for j in range(w+1-k))for k in range(2,w+1))
 c=m-2 if w>1 else 1
 return sum(t[j:j+1]==s[j] for j in range(c)),sum(t[j:j+1]==s[j] for j in range(c,w))
def priorplan(P,C,ids,b,F):
 if P is None:return {i:0 for i in ids}
 if isinstance(P,int):
  assert P-1 in ids;return{i:b if i==P-1 else -1 for i in ids}
 w,m,q,kids=P;assert 1<=w<=9 and 0<=m<max(4,w+2)
 fee=1+int(not(F>>w&1));assert b>=fee
 gr=defaultdict(list)
 for i in ids:gr[obs(C[i],w,m,q)].append(i)
 plans={obs(C[i-1],w,m,q):p for i,p in kids};assert len(plans)==len(kids)and plans.keys()==gr.keys() and all(i-1 in ids for i,p in kids)
 return {k:v for y,g in gr.items() for k,v in priorplan(plans[y],C,g,b-fee,F&~(1<<w)).items()}
def run(full=False):
 C=[l.split()[0]for l in (D/'work/prior18.in').read_text().splitlines()];assert len(C)==18
 data=read('records/complexbits.json');bits=[zlib.decompress(base64.b64decode(data[str(f)]))for f in range(6)]
 valid=lambda f,m:bits[f][m>>3]>>(m&7)&1
 if full:
  for f in range(6):
   a=(D/f'output/complex{f}.bin').read_bytes();assert len(a)==12*(1<<18)
   assert all(bool(a[12*m])==valid(f,m)for m in range(1<<18))
 for f in [0,5]:
  marked=[m for m in range(1<<18) if valid(f,m)]
  assert all(valid(f,m^(x&-x))for m in marked for x in prev(m));assert all(valid(0,m)for m in marked)
  if f==0:assert len(marked)==sum([1,18,153,816,3060,8568,18564,31824,43758,48032,28380,5944,482])
  else:assert all(valid(5,m)==any(valid(j,m)for j in range(1,5))for m in range(1<<18))
 # Uniform hard-guess rank test, and tight greedy obstruction by subset witnesses.
 S,G,B=251134,5370,251102;assert G&S==G and B&S==B and valid(0,G) and valid(0,B) and G.bit_count()==8 and B.bit_count()==12
 assert all(not valid(0,G|(x&-x)) for x in prev(S^G))
 for mask,q in [(G,62414532),(B,614523745)]:
  assert len({obs(t,9,2,q)for i,t in enumerate(C)if mask>>i&1})==mask.bit_count()
 obstruction=117726;assert obstruction.bit_count()==12 and not valid(0,obstruction)and all(valid(0,obstruction^(x&-x))for x in prev(obstruction))
 R=read('records/fee-game.json');pairs=R['pairs'];swap=str.maketrans('12','21')
 assert {i for p in pairs for i in p}==set(range(18)) and len(pairs)==9 and all(C[a].translate(swap)==C[b] for a,b in pairs)
 menus={}
 for f in [0,1]:
  fam=0 if f else 5
  maximal=[m for m in range(1<<18) if valid(fam,m) and all(not valid(fam,m|(x&-x))for x in prev(((1<<18)-1)^m))]
  menus[f]=set(tuple(((m>>a)&1)+((m>>b)&1)for a,b in pairs)for m in maximal)
  assert (len(maximal),len(menus[f]))==((10722,2050)if f else(2508,412))
 lines=[]
 for row in R['checks']:
  p,v=map(Q,[row['p'],row['value']]);prior=list(map(Q,row['dual']));assert sum(prior)==1 and min(prior)>=0
  h=[max(sum(a*z/2 for a,z in zip(prior,k))for k in menus[f])for f in [0,1]]
  assert h==list(map(Q,row['upper'])) and h[0]*(1-p)+h[1]*p==v
  cov=[Q(0)]*9;tot=Q(0);pm=Q(0)
  for wt,f,mask,w,mode,q in row['menu']:
   wt=Q(wt);assert wt>0 and valid(0 if f else 5,mask);assert f==(w>=5)
   ys=[obs(t,w,mode,q)for i,t in enumerate(C)if mask>>i&1];assert len(set(ys))==len(ys)
   for j,(a,b)in enumerate(pairs):cov[j]+=wt*(((mask>>a)&1)+((mask>>b)&1))/2
   tot+=wt;pm+=wt*f
  assert tot==1 and pm==p and min(cov)==v
  lines.append([p,v,*h])
 knots=[Q(0),Q(3,7),Q(1)];values=[Q(1,4),Q(3,7),Q(11,17)]
 for x,y in zip(knots,values):assert any(l[:2]==[x,y]for l in lines)
 for i in range(2):
  assert any(all(a*(1-x)+b*x==v for x,v in zip(knots[i:i+2],values[i:i+2]))for _,_,a,b in lines)
 # Distinct named terminal decisions must be fixed; never maximize an independent prior at a leaf.
 tab={};front={1:set(),2:set()}
 for line in (D/'records/robust.txt').read_text().splitlines():
  _,x,y,fc,s,P=line.split(' ',5);x,y,fc,s=map(int,[x,y,fc,s]);tab[fc,x,y]=s;P=json.loads(P)
  if s==40:assert P is None;continue
  assert P and (1+(P[0]>4))==fc;pay=priorplan(P,C,list(range(18)),5,30);a,b=pay[1],pay[6]
  assert sum(pay.values())==s and min(a-x,b-y)>=0;front[fc].add((s,a,b))
 assert len(tab)==72
 expect={1:{(44,2,4),(44,4,2),(42,3,3),(41,4,4)},2:{(45,2,2),(44,3,3)}}
 for f in (1,2):
  for x in range(-1,5):
   for y in range(-1,5):
    assert tab[f,x,y]==max([40]+[s for s,a,b in expect[f] if a>=x and b>=y])
  assert expect[f]<=front[f]
 if full:
  a=[l.split(' ',5)[:5]for l in (D/'output/robust.txt').read_text().splitlines()];b=[l.split(' ',5)[:5]for l in (D/'records/robust.txt').read_text().splitlines()];assert a==b
 print('Checked hereditary bitmaps, actual 18-name fee policies, paired-coverage LP primal/dual, all 72 censored payoff thresholds.',flush=True)
def prev(x):
 while x:yield x;x&=x-1
