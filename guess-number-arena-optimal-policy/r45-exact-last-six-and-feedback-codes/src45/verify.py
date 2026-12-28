from pathlib import Path
import json,math,itertools,subprocess as S,sys,hashlib,base64,zlib
from collections import defaultdict
from functools import lru_cache
D=Path('cert');full='full'in sys.argv;J=lambda p:json.loads(Path(p).read_text());wt=lambda t:math.factorial(9-len(t))
def ob(t,k,q):
 assert q.isdigit()and 1<=len(q)<=9
 if k==137:return sum(d in t for d in q)
 if k==138:
  a=[0]*(len(t)+1)
  for d in q:
   z=[0]
   for i,c in enumerate(t):z.append(max(a[i]+(c==d),z[i],a[i+1]))
   a=z
  return a[-1]
 if k==139:return tuple(sum(q[i:i+j] in t for i in range(len(q)-j+1)) for j in range(2,len(q)+1))
 assert(len(q)==1 and k==128)or 129<=k<128+len(q)
 p=k-128
 return(sum(x==y for x,y in zip(t[:p],q[:p])),sum(x==y for x,y in zip(t[p:],q[p:])))
def parts(c,k,q):
 g=defaultdict(list)
 for t in c:g[ob(t,k,q)].append(t)
 return g
def sig(c,b,M,P):
 if P is None:
  top=min(c,key=lambda t:(-wt(t),t));v=(b+1)*wt(top)-sum(map(wt,c))
  return [v,1,len(c)-1,0] if v>0 else [0,0,0,len(c)]
 k,q,chs=P;w=len(q);fee=1+((M>>w)&1);assert b>=fee
 g=parts(c,k,q);p={ob(t,k,q):r for t,r in chs};assert len(p)==len(chs)and all(t in c for t,z in chs)
 a=[sig(ss,b-fee,M|1<<w,p.get(v))for v,ss in g.items()];return list(map(sum,zip(*a)))
def find(c,p,second=(2,0)):
 b=8;M=768
 for y in ((1,1),second):
  k,q,chs=p;g=parts(c,k,q);p,=[r for t,r in chs if ob(t,k,q)==y];c=g[y];b-=1+(M>>len(q)&1);M|=1<<len(q)
 return c,p,b,M
C=J('inputs/names-1507.json');op=J('plans/installed-1507.json');np=J(D/'installed-r45.json')
names=set();nw=wm=0
for n in range(10):
 for s in itertools.permutations('0123456789'.replace(str(n),''),n):
  t=''.join(s);nw+=1;wm+=wt(t)
  if ob(t,137,'000344568')==9 and ob(t,132,'80655437')==(3,0):names.add(t)
assert nw==986410 and wm==3628800 and names==set(C)and len(C)==1507
pc,old,b,M=find(C,op);cc,new,b2,M2=find(C,np);R=J(D/'native45.json')
assert (b,M)==(b2,M2)==(6,864)and pc==cc and len(pc)==105 and sum(map(wt,pc))==114 and new==J(D/'7-6345125-2.plan')
assert sig(C,8,768,op)==R['oldsign']==[5719,1507,0,0] and sig(C,8,768,np)==R['post']==[5722,1507,0,0]and sig(pc,b,M,old)==[308,105,0,0]
# Donor regression: a truly constrained first width must allow a constant physical question.
# Verify this makes no difference to the R44 *pooled fee* rows by direct named bounds.
reg=J('records/fixed.json');ln=[]
for st in J('records/ledger.json')['stages']:
 orig,_,_,_=find(C,op,(st['y']//10,st['y']%10));gs=parts(orig,st['k'],st['q'])
 for cell in gs.values():
  key=st['id']+'-'+cell[0];n,m,v,fr,pa=reg[key];assert n==len(cell)and m==sum(map(wt,cell))
  if n>1 and len({ ''.join(sorted(t)) for t in cell})==len({t[:1]for t in cell})==1:ln.append(fr[0]-2*m)
assert len(reg)==27 and len(ln)==9 and min(ln)==2
# Supplied feedback tuples are physical; absent branches take a legal native stopping decision.
for q,maxs in [(6345125,311),(7345134,310)]:
 p=J(D/f'7-{q}-2.plan');g=parts(pc,139,str(q));assert sig(pc,6,864,p)==[maxs,105,0,0]
 raw=J(D/f'7-{q}-2.menu');R=J(D/f'frontier{q}.json');masses=R['mass'];V=R['values'];bins=list(g.values());n=len(raw);assert n==len(bins)and len(set(tuple(x)for x in bins))==n
 ll=J(D/'answer-ledger.json')[str(q)]
 for i,(r,c)in enumerate(zip(raw,bins)):
  e=ll[i];assert e['bit']==i and e['mask']==1<<i and e['redLength2to7']==list(ob(c[0],139,str(q))) and e['first']==r['first']and e['widths']=={k:a[:2]for k,a in r['choices'].items()}
  assert [r['first'],r['n'],r['mass']]==[c[0],len(c),sum(map(wt,c))]
  for j,(l,u,P)in r['choices'].items():
   assert l<=u and (P is None or int(j)==min(5,len(P[1]))) and sig(c,5,992,P)[0]==l
 assert sum(V)==maxs and sum(masses)==114
 if q==6345125:
  assert raw[1]['n']==raw[1]['mass']==29 and raw[1]['choices']['1'][:2]==[36,36]
  assert all(len(parts(bins[1],k,str(i)))==1 for k in [128,137,138,139] for i in range(10))
 U=(1<<n)-1;ls=J(D/f'rate{q}.json');lb=[0]*(U+1);L={};size={s:sum(w for i,w in enumerate(masses)if s>>i&1)for s in range(U+1)}
 for k in range(1,n+1):
  for s in range(1,U+1):
   if s.bit_count()!=k:continue
   d=(s-1)&s;lo=0
   while d:lo=max(lo,lb[d]+lb[s^d]);d=(d-1)&s
   if lo>3:lb[s]=lo;continue
   r=ls[str(s)];g0=[t for i,z in enumerate(bins)if s>>i&1 for t in z];target=sum(v for i,v in enumerate(V)if s>>i&1);assert r['mask']==s and r['sum']==target and 0<=r['lo']<=r['hi']<=target
   if k>1:assert sig(g0,5,992,r['plan'])[0]>=r['lo']
   lb[s]=max(lo,target-r['hi'])
   if lb[s]<=3:
    assert target-r['lo']==lb[s];L[s]=lb[s]
 assert sorted(L)==sorted(map(int,R['nearMasks']))and all(R['nearMasks'][str(s)]==[l,l]for s,l in L.items())
 # Independent proof of optimal prefix lengths without Huffman's merge loop:
 # A root bipartition costs one transmitted bit on each name of this subtree.
 @lru_cache(None)
 def binary(s,d):
  best=0 if L.get(s,99)<=d else 10**6;v=(s-1)&s
  while v:
   if v&(s&-s):
    for t in range(d+1):best=min(best,size[s]+binary(s^v,t)+binary(v,d-t))
   v=(v-1)&s
  return best
 @lru_cache(None)
 def letters(s,d):
  if not s:return 0
  return min([1+letters(s^z,d-l)for z,l in L.items()if z&s==z and z&(s&-s)and l<=d]+[1000])
 assert R['optimistic']==R['achieved']and all(a['minBitsPer114']==binary(U,i)and a['minLabels']==letters(U,i)for i,a in enumerate(R['achieved']))
 assert all(R['menus'][''.join(map(str,J0))]==[sum(max(x['choices'][str(j)][k]for j in J0)for x in raw)for k in [0,1]]for i in range(1,6)for J0 in itertools.combinations(range(1,6),i))
 # Independent combinatorial enumeration: pick canonical least-element blocks, count partitions.
 cnt=[0]*4
 def rec(s,d):
  if not s:
   for i in range(d,4):cnt[i]+=1
   return
  for z,v in L.items():
   if d+v<=3 and z&s==z and z&(s&-s):rec(s^z,d+v)
 rec(U,0);assert cnt==[x['partitions']for x in R['achieved']]
fs=[J(D/f'frontier{q}.json')for q in (6345125,7345134)]
for f,vs in zip(fs,[(305,309,311),(309,310,310)]):
 for j,expected in enumerate(vs,1):
  opts=[v for k,v in f['menus'].items()if len(k)==j]
  assert max(x[0]for x in opts)==max(x[1]for x in opts)==expected
pairs={k:(fs[0]['menus'][k],fs[1]['menus'][k])for k in fs[0]['menus']if len(k)==2}
assert pairs['34']==([309,309],[309,309]) and pairs['45']==([307,307],[310,310])
for k,(x,y)in pairs.items():
 assert x[1]<=309 and y[1]<=310 and x[1]+2*y[1]<=927
assert J(D/'native45.json')['candidate']==[15465713,21318993] and J(D/'native45.json')['fixed4']==[1200826,1260467]
if (D/'gate45.json').exists():
 rr=J(D/'gate45.json');print('Uneliminated physical opening partition(s)',rr['top'],flush=True)
if Path('MANIFEST.json').exists():
 for p,h in J('MANIFEST.json').items():assert hashlib.sha256(Path(p).read_bytes()).hexdigest()==h,p
if Path('UPSTREAM.json').exists():
 for p,z in J('UPSTREAM.json')['pins'].items():
  b=Path(p).read_bytes();assert hashlib.sha256(b).hexdigest()==z['sha256'] and hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==z['blob'],p
if full:
 for p in ['answer-ledger.json','native45.json','installed-r45.json','7-6345125-2.plan','7-7345134-2.plan','7-6345125-2.menu','7-7345134-2.menu','frontier6345125.json','frontier7345134.json','gate45.json','ties-wide.json']:
  assert J(D/p)==J(Path('output')/p),p
 assert (D/'spell.txt').read_bytes()==Path('output/spell.txt').read_bytes()
print('Literal world and all width-class policies, actual graft, threshold witnesses, all quotient partitions, independent optimal prefix-tree and message count: PASS',flush=True)
