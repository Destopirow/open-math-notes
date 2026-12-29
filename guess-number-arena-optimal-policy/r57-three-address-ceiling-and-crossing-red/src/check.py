from rules import *
import random,hashlib
p=Path(sys.argv[1]);d=Path(__file__).resolve().parents[1];out={}
def lines(f):return (p/f).read_text().splitlines()
def partition(T,k,q):
 h=collections.defaultdict(int)
 for i,t in enumerate(T):h[obs(k,q,t)]|=1<<i
 return sorted(h.values())
codes=[0,0,1,5,12,20,26,28,9,16]; sets=set()
def parts(s,w=2):
 yield ()
 for k in range(w,s+1):
  for a in parts(s-k,k):yield (k,)+a
pp=list(parts(9));assert len(pp)==len({sum(codes[r] for r in t) for t in pp})==30
assert max(sum(codes[r] for r in t) for t in pp)==32
rng=random.Random(57037)
for j in range(3):
 ad,b,M,I,k,w,n,*T=lines(f'G{j}.in')[0].split();n=int(n);short=[i for i,t in enumerate(T) if len(t)==7];heavy=sum(1<<i for i in short)
 assert n==len(T) and b=='5' and M=='976'
 diameter=max(max(len(t),len(y))-obs(138,t,y) for t,y in itertools.combinations(T,2));member=len({''.join(sorted(t)) for t in T})
 assert diameter==[6,5,6][j] and member==2
 for _ in range(9000):
  t=rng.choice(T);q=''.join(rng.choices(D,k=rng.randint(1,9)));runs=[];r=0;prev=-3
  for c in q:
   a=t.find(c)
   if a>=0 and a==prev+1:r+=1
   else:runs.append(r);r=int(a>=0)
   prev=a
  runs.append(r);h=tuple(sum(max(0,r-z+1) for r in runs) for z in range(len(q),1,-1));assert h==obs(139,q,t)
 profile={};card={}
 for row in lines(f'K{j}.out'):
  a,f,w,*z=row.split()
  if f=='profile':profile[int(w)]=[0]+list(map(int,z))
  if f=='cardinal':card[int(w)]=int(z[0])
 H=[max(x[i] for x in profile.values()) for i in range(n+1)]
 def cap(z):
  N=z.bit_count();h=(z&heavy).bit_count();W=N+h
  return 3*W if N==1 else max(0,4*(1+bool(h))-W,W+H[N]+min(H[N],h))
 def solo(g):return sum((1+bool(z&heavy)) for z in g if z.bit_count()==1)
 for mode in 'GR':
  for prefix in ('','2'):
   for a,typ,w,v,k,q,jn in map(str.split,lines(f'{prefix}{mode}{j}.out')):
    gs=partition(T,int(k),q);assert int(v)==(sum(map(cap,gs)) if prefix else solo(gs)),(a,mode,q)
 for m in (['cutG0','cutR0'] if j==0 else ['eliteG1','eliteR1'] if j==1 else []):
  signatures=set()
  for row in lines(m+'.out'):
   k,q,v,*z=row.split();gs=partition(T,int(k),q);assert gs==list(map(int,z)) and tuple(gs) not in signatures;signatures.add(tuple(gs));assert int(v)==sum(map(cap,gs))
 # Independent brute hereditary check on 60 arbitrary small concrete subsets and literal questions.
 for _ in range(60):
  sz=min(9,n);S=rng.sample(T,sz);w=rng.choice([1,2,3,5]);k=rng.choice([137,138,139,128 if w==1 else 129]);q=''.join(rng.choices(D,k=w));g=partition(S,k,q);c=sorted([x.bit_count() for x in g],reverse=True)
  for m in range(1,sz+1):
   opt=max(sum((a&z).bit_count()==1 for z in g) for ii in itertools.combinations(range(sz),m) for a in [sum(1<<i for i in ii)]);calc=max(s for s in range(min(len(c),m)+1) if m<=s+sum(c[:len(c)-s]));assert opt==calc and opt<=profile[w][m]
 U=max(int(x.split()[-1]) for x in lines(f'bell{j}.out'));F=len(lines(f'freshelite{j}.out'))
 out[ad]={'n':n,'mass':n+len(short),'LCS_directed_diameter':diameter,'membership_classes':member,'paid_Y_cap':card[member],'paid_LCS_cap':card[diameter+1],'all_fresh_upper':U,'fresh_upper_survivors':F,'paid_upper':[103,99,119][j]}
 if j==1:
  for a,nn,old,v,t in (r.split(' ',4) for r in lines('real3.out')):assert evalp(T,5,{4,6,7,8,9},json.loads(t))[0]==int(v)
  refmax=lambda f:max(int(r.split()[-1]) for r in lines(f));assert refmax('refG1.out')<98
  picks=[r for r,s in zip(lines('eliteR1.out'),lines('refR1.out'),strict=True) if int(s.split()[-1])>=99];assert picks==lines('end.in') and len(picks)==4
  gaps=[r.split() for r in lines('real3.out.detail') if r.split()[2]!=r.split()[3]];assert gaps==[['862503416','3941130720642544','15','18']]
  res=lines('residual.in')[0].split()[7:];assert res==[t for i,t in enumerate(T) if 3941130720642544>>i&1]
  for mode in 'GR':
   for zz in lines('residual'+mode+'.out'):
    ad0,_,width,v,k,q,jn=zz.split();gs=partition(res,int(k),q);mass=sum(sum(wt(t) for i,t in enumerate(res) if g>>i&1) for g in gs if g.bit_count()==1);assert mass==int(v)
  assert max(map(int,[r.split()[3] for r in lines('residualG.out')+lines('residualR.out')]))==11
 if j==0:assert max(int(z.split()[-1]) for f in ['cutrefG0.out','cutrefR0.out'] for z in lines(f))<=103
 if j==2:assert max(int(z.split()[3]) for f in ['2G2.out','2R2.out'] for z in lines(f))==119
print(json.dumps(out,sort_keys=True))
