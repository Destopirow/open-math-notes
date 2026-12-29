"""Literal legal-policy, mass, stock, signal, and joint-box checks, separate from the numerical kernel."""
from pathlib import Path
from itertools import permutations
from functools import lru_cache
from math import factorial
from fractions import Fraction as Q
from collections import Counter
import sys,json,hashlib
D=Path(sys.argv[1]);I=Path('inputs');J=lambda p:json.loads(p.read_text())
@lru_cache(maxsize=50000)
def obs(t,k,q):
 if k==137:return sum(x in t for x in q)
 if k==138:
  col=[0]*(len(t)+1)
  for x in q:
   a=0
   for j,y in enumerate(t):
    b=col[j+1];col[j+1]=max(b,col[j],a+(x==y));a=b
  return col[-1]
 if k==139:return tuple(sum(q[i:i+n] in t for i in range(len(q)+1-n))for n in range(2,len(q)+1))
 c=k-128;return sum(x==y for x,y in zip(q[:c],t[:c])),sum(x==y for x,y in zip(q[c:],t[c:]))
@lru_cache(None)
def h(t):return factorial(9-len(t))
def groups(T,k,q):
 z={}
 for t in T:z.setdefault(obs(t,k,q),[]).append(t)
 return z
def child(T,p):return {obs(t,*p[:2]):z for t,z in p[2]}
def ev(T,b,F,p,leaf=None):
 if p is None:
  if leaf is not None:leaf.append((len(T),b))
  return max(0,(b+1)*max(map(h,T))-sum(map(h,T)))
 k,q,pairs=p;w=len(q);assert 1<=w<=9 and q.isdigit() and(k in(137,138,139)or 128<k<128+w or w==1 and k==128)
 fee=1+(not(F>>w&1));assert b>=fee;g=groups(T,k,q);ch={}
 for t,z in pairs:
  assert t in T;r=obs(t,k,q);assert r not in ch;ch[r]=z
 return sum(ev(U,b-fee,F&~(1<<w),ch.get(r),leaf)for r,U in g.items())
def assertin(T,b,F,p,v):assert ev(T,b,F,p)==v
def clean_inputs():
 C=J(I/'names.json');match=set();mass=names=0
 for k in range(10):
  for x in permutations('0123456789'.replace(str(k),''),k):
   t=''.join(x);names+=1;mass+=h(t)
   if sum((d in t)*n for d,n in [('0',3),('3',1),('4',2),('5',1),('6',1),('8',1)])!=9:continue
   if obs(t,132,'80655437')==(1,2):match.add(t)
 assert (names,mass)==(986410,3628800)and len(C)==len(match)==7329 and set(C)==match and sum(map(h,C))==7632
 return C
def pm(q,m):return 137+m if m<3 else 128 if len(q)==1 else 126+m
def fixed(r,ps,Ix,expected):
 w,*_=r;q=str(r[-2]).zfill(w);k=pm(q,r[-1])
 for p,j,v in zip(ps,Ix,expected):
  assert p is not None;assertin(L[j],7,126,[k,q,p[2]],v)
def weighted(rows):
 for z in rows:
  co=z['co'];assert sum(c*v for c,v in zip(co,z['point']))==z['best']
  fixed(z['win'],[p for c,p in zip(co,z['trees'])if c],[j for j,c in enumerate(co)if c],[v for c,v in zip(co,z['point'])if c])
def checks():
 C=clean_inputs();old=J(I/'old.json');new=J(D/'installed-new.json');assert new[:2]==old[:2]==[133,'8026523'];g=groups(C,*old[:2]);po=child(C,old);pn=child(C,new)
 assert {j for j in g if po.get(j)!=pn.get(j)}=={(1,2),(2,2)}
 assert ev(C,8,254,old)==21919 and ev(C,8,254,new)==21924
 assert (J(D/'ledger.json')['candidate'],J(D/'ledger.json')['fixed4'])==([15465729,21318993],[1200826,1260467])
 Srows=J(D/'stock-rows.json');tr=J(D/'transport.json')
 for yy,k in [(22,(2,2)),(12,(1,2))]:
  S=g[k];P=pn[k];G=groups(S,*P[:2]);all6=child(S,P);wb=J(D/'ledger.json')['branches'];ex=next(z for z in tr['parents']if z['y']==yy)
  six=[];five=[]
  for z in Srows:
   if z['y']!=yy:continue
   r=divmod(z['r'],10);T=G[r];assert len(T)==z['n'] and sum(map(h,T))==z['m'];assertin(T,6,94,all6.get(r),z['keep6']);assertin(T,6,62,z['tree'],z['keep5']);assert z['keep6']>=z['keep5'] and z['paid']['u']<=z['keep5']
   six.append(z['keep6']);five.append(z['keep5'])
  assert (sum(six),sum(five))==({22:(580,560),12:(596,582)}[yy])
  raw=(D/f'e{yy}.txt').read_text().splitlines();assert len(raw)==11
  for l in raw:
   w,m,q=l.split();kk=pm(q,int(m));bg=groups(S,kk,q);assert {frozenset(x)for x in bg.values()}=={frozenset(x)for x in G.values()}
  assert all(t[5]=='2'and '9'not in t for t in S)
 assert sum('9'in t for t in C)==101
 T=groups(g[1,2],131,'14505')[0,2];assert len(T)==9 and sum(map(h,T))==10;vu=[]
 for l in (D/'n12_2.cube').read_text().splitlines():
  b,F,lo,hi,p=l.split(' ',4);b,F,lo,hi=map(int,(b,F,lo,hi));p=json.loads(p);lf=[];assert ev(T,b,F,p,lf)==lo==hi
  if b==4:assert all(n==1 for n,a in lf);vu.append(lo+20)
 assert vu==[40,42,44,44,45,46,46,46]
 assert all(vu[i]+vu[j]>=vu[i&j]+vu[i|j] for i in range(8)for j in range(8))
 assert vu[2]+vu[5]==90>max(vu[0]+vu[7],vu[1]+vu[6],vu[4]+vu[3])
 for p,tar in [([1,2,4],5),([1,2,6],2)]:
  ds=[2*v-sum(c for j,c in enumerate(p)if i>>j&1)for i,v in enumerate(vu)];assert [i for i,x in enumerate(ds)if x==max(ds)]==[tar]
 global L;L=[g[z]for z in [(4,1),(3,2),(4,0)]];assert [(len(T),sum(map(h,T)))for T in L]==[(24,26),(30,32),(46,48)]
 special=J(D/'special.json');assertin(L[2],7,126,special['tree'],203);assert [(r,x,y['u'])for r,x,_,y in special['rows']]==[(2,63,56),(3,93,89),(4,47,40)]
 allr=J(D/'advice.json');assert [z['best']for z in allr]==[279,347,362,487]
 for z in allr:assert z['upper']==z['best'] and sum(a for a,b in z['marginal'])==z['best'];fixed(z['win'],z['trees'],z['subset'],[v[0]for v in z['marginal']])
 qr=J(D/'quarter-oracles.json');cr=J(D/'curve-oracles.json');weighted(qr);weighted(cr)
 stars={tuple(z['co']):z['best']for z in qr+cr}
 assert [(stars[k]+stars[p])/4 for k,p in [((3,1,1),(1,3,3)),((1,3,1),(3,1,3)),((1,1,3),(3,3,1))]]==[488,491.25,493.5]
 curve=J(D/'curve.json');ss=[(Q(a),Q(b),tuple(l))for a,b,l in curve['segments']]
 fac=((0,Q(2,9),507,55),(Q(2,9),Q(8,23),505,46),(Q(8,23),Q(3,8),497,23),(Q(3,8),Q(2,5),494,15),(Q(2,5),Q(1,2),492,10))
 assert ss[0][0]==0 and ss[-1][1]==Q(1,2) and all(a[1]==b[0]for a,b in zip(ss,ss[1:]))
 for l,r,(v,w)in ss:
  mid=(l+r)/2;_,_,a,b=next(x for x in fac if x[0]<mid<x[1]);assert (v,v-w)==(a,b)
 for e,rr in curve['checks'].items():
  p=Q(e);vals=[];ceil=[]
  for row in rr:
   j,typ,z=row[:3];z=Q(z)
   if typ=='priced':
    u,v,good,bad=row[3:];assert z==(stars[tuple(u)]+stars[tuple(v)])/Q(p.denominator) and z==(1-p)*good+p*bad;vals.append(z)
   else:assert z==(1-2*p)*curve['clean'][j]+2*p*487;ceil.append(z)
  mx=max([487,*vals]);assert all(v<=mx for v in ceil)
  assert mx==next((1-p)*v+p*w for a,b,(v,w)in ss if a<=p<=b)
 # Clean and maximally noisy endpoint protocol transactions.
 assert 279+228==507 and (119+130)+203==452 and sum([127,147,213])==487
 return allr,qr,cr
def boxcheck(allr,qr,cr):
 if not (D/'triples.txt').exists():
  x=J(D/'boxes.json');assert sum(x['widthCounts'])==180122 and len(x['nondominatedUpperTriplesIncludingPaid'])==49
  for z in qr+cr:assert max(sum(a*b for a,b in zip(v,z['co']))for v in x['nondominatedUpperTriplesIncludingPaid'])==z['best']
  return
 tbl=[];lab=['41','32','40'];opt=[131,152,228];paid=[123,147,211]
 for j,y in enumerate(lab):
  t={(w,i):min(h,opt[j])for w,i,h in(map(int,l.split())for l in (D/f'l{y}.strong').read_text().splitlines())}
  for name in ['price','weighted-price','curve-price']:
   for w,i,th,l,h in J(D/f'{name}{y}.json'):assert 0<=l<=h;t[w,i]=min(t[w,i],h);assert l<=t[w,i]
  if j==2:t[5,14716]=min(t[5,14716],203)
  tbl.append(t)
 boxes=set();cnt=Counter()
 for line in (D/'triples.txt').read_text().splitlines():
  w,i,j,k,q,m=map(int,line.split());cnt[w]+=1;boxes.add((tbl[0][w,i],tbl[1][w,j],tbl[2][w,k]))
 assert list(cnt.values())==[7,107,793,3793,22754,152668];boxes.add(tuple(paid));checks=[]
 for z in allr:checks.append(([int(i in z['subset'])for i in range(3)],z['best']))
 for z in qr+cr:checks.append((z['co'],z['best']))
 for co,v in checks:
  assert max(sum(x*c for x,c in zip(box,co))for box in boxes)==v,(co,v)
 prof=[];best={}
 for box in sorted(boxes,reverse=True):
  x,y,z=box
  if any(u>=y and v>=z for u,v in best.items()):continue
  prof.append(box);best[y]=max(z,best.get(y,0))
 cert={'widthCounts':list(cnt.values()),'distinctUpperTriplesPlusPaid':len(boxes),'nondominatedUpperTriplesIncludingPaid':prof,'pricedObjectives':len(checks)}
 (D/'boxes.json').write_text(json.dumps(cert,separators=(',',':'))+'\n')
 print('all',sum(cnt.values()),'fresh boxes and paid rectangle;',len(checks),'linear upper certificates;',len(prof),'undominated upper triples')
if __name__=='__main__':
 for x in J(Path('UPSTREAM.json'))['files']:
  b=Path(x['path']).read_bytes();assert hashlib.sha256(b).hexdigest()==x['sha256'] and hashlib.sha1(b'blob '+str(len(b)).encode()+bytes([0])+b).hexdigest()==x['gitBlob']
 boxcheck(*checks());print('PASS: native +5, stock swaps, gross-substitutes counterexample, literal witnesses and rational advice envelope')
