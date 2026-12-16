import sys,base64,hashlib,gzip,io,subprocess,json
def read_url(u):
 return subprocess.check_output(['curl','-fsSL','--max-time','30',u])
def check(x,l,h):
 assert len(x)==l and hashlib.sha256(x).hexdigest()==h
 return x
parts=[base64.b64decode(sys.stdin.buffer.readline().strip(),validate=True) for _ in range(19)]
assert [len(x) for x in parts] ==[15000]*17+[11283,4034]
a=check(b''.join(parts[:18]),266283,'57d00a93342658b9eefab7fdced158b89048cc295aa9f778f70264817a5d6acc')
b=check(parts[18],4034,'68f0c0cb41f30c40943541845b1a8bd6f67221d368e04372a44459fbb0a70cfa')
frozen=check(gzip.GzipFile(fileobj=io.BytesIO(a)).read(999747),999746,'7945ebc1f4c070656ba7173d5014a86d844482d3eea9fbd85136e56ee3b8d828')
protected=json.loads(check(gzip.GzipFile(fileobj=io.BytesIO(b)).read(9766),9765,'650d8b741bb6aa42b2e6be5072d389128a0681fc41fe773a2cbba30bc61ecf17'))
src='https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/%E9%80%89%E6%89%8B%E7%A8%8B%E5%BA%8F%E5%8F%8A%E6%8A%A5%E5%91%8A/solution-6.3A.py'
old1='https://raw.githubusercontent.com/Destopirow/open-math-notes/230008104aa94f2b1b27c5f9c364bdfe24da08d5/guess-number-arena-optimal-policy/known-support-sorter-portfolio/PLAN.json'
old2='https://raw.githubusercontent.com/Destopirow/open-math-notes/7b53721f37a131e203cb0f556bd33701feb72dc6/guess-number-arena-optimal-policy/r-endgame-patches.json'
print('Verified payload byte hashes',flush=True)
import sys,json,hashlib,re,base64,lzma,bisect,itertools,math
from collections import defaultdict
from functools import lru_cache
raw=read_url(src)
assert len(raw)==5519686 and hashlib.sha256(raw).hexdigest()=="fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c"
m=re.search(rb'\n_TREE = decompress\(b64decode\(b"""\n([A-Za-z0-9+/=\r\n]+)\n"""\)\)\s*\Z',raw)
assert m
xz=lzma.LZMADecompressor(format=lzma.FORMAT_XZ,memlimit=64<<20)
buf=xz.decompress(base64.b64decode(b''.join(m[1].split()),validate=True),64<<20)
assert xz.eof and not xz.unused_data
D='0123456789'
worlds=[''.join(x) for k in range(10) for x in itertools.permutations(D.replace(str(k),''),k)]
wr=[math.factorial(9-i) for i in range(10)]
assert sum(wr[len(x)] for x in worlds)==math.factorial(10)
def crc(x):return hashlib.sha256(json.dumps(x,sort_keys=True,separators=(',',':')).encode()).hexdigest()
def uint(s):return int.from_bytes(s,'big')
@lru_cache(maxsize=180000)
def node(lo,hi):
 assert 0<=lo<hi<=len(buf)
 t=buf[lo]
 if t<128:return worlds[uint(buf[lo:hi])]
 assert 128<=t<=139 and lo+5<hi
 q=str(uint(buf[lo+1:lo+5]))[1:];valid(t,q)
 j=lo+5; ch={}
 while j<hi:
  r,n=buf[j:j+2];j+=2
  if n==0:n=uint(buf[j:j+4]);j+=4
  assert r not in ch and 0<n and j+n<=hi
  ch[r]=(j,j+n);j+=n
 return (t,q,ch)
def valid(t,q):
 assert 1<=len(q)<=9 and all(x in D for x in q) and 128<=t<=139
 if t<137:assert (t==128 and len(q)==1) or 0<t-128<len(q)
@lru_cache(maxsize=150000)
def fb(t,q,x):
 if t<137:
  h=[a==b for a,b in zip(q,x)]
  return (int(bool(h) and h[0]) if t==128 else 10*sum(h[:t-128])+sum(h[t-128:]))
 if t==137:return sum(q.count(c) for c in x)
 if t==138:
  a=[0]*(len(x)+1)
  for c in q:
   b=a;a=[0]
   for i,d in enumerate(x):a.append(max(b[i+1],a[i],b[i]+int(c==d)))
  return a[-1]
 adj={x[i:i+2] for i in range(len(x)-1)}
 runs=[];r=0
 for i in range(len(q)-1):
  if q[i:i+2] in adj:r+=1
  else:
   if r:runs.append(r)
   r=0
 if r:runs.append(r)
 ans=0
 for r in sorted(runs,reverse=True):ans=(ans<<(r+1))+((1<<r)-1)
 return ans
def charges(q,b,M):
 k=len(q);return max(0,b-1-int(bool(M&(1<<k)))),M|1<<k
def original(p,x,b,M):
 while True:
  a=node(*p)
  if isinstance(a,str):return b if a==x else -1
  t,q,ch=a;p=ch[fb(t,q,x)];b,M=charges(q,b,M)
def locate(keys):
 out={}
 def walk(p,K,H,b,M):
  lo,hi=p; i=bisect.bisect_left(K,lo); j=bisect.bisect_left(K,hi)
  if i==j:return
  if K[i]==lo:out[lo]=(p,H,b,M)
  a=node(*p)
  if isinstance(a,str):return
  t,q,ch=a;nb,N=charges(q,b,M)
  for r,child in ch.items():walk(child,K[i:j],H+((t,q,r),),nb,N)
 walk((0,len(buf)),sorted(set(keys)),(),10,0)
 assert len(out)==len(set(keys))
 return out
def negmap(lab):
 assert len(set(lab))==len(lab) and all(c in D for c in lab)
 return lab+''.join(c for c in D if c not in lab)
if False:
 P=locate([7124022,7170277])
 for p,H,b,M in P.values():
  C=[x for x in worlds if all(fb(t,q,x)==r for t,q,r in H)]
  print(json.dumps([p,H,b,M,sorted(C),sum(wr[len(x)]*original(p,x,b,M) for x in C),node(*p)[:2]]))
 sys.exit()
payload=frozen
assert len(payload)==999746 and hashlib.sha256(payload).hexdigest()=="7945ebc1f4c070656ba7173d5014a86d844482d3eea9fbd85136e56ee3b8d828"
X=json.loads(payload); plan=X['plan']; dag={r[0]:r for r in X['dag']}
assert len(plan)==522 and len(dag)==len(X['dag'])==8456
mega=json.loads(read_url(old1));olds=json.loads(read_url(old2))
assert crc(mega)=="714e0c316c1affa513b8b70a7678b8bf10a5be975a3bc6630039d7233c9b28ab"
assert crc(olds)=="bc04ad35811d8f350e4181fdd545a31df0d8913a6a0f40f5aa5c6932957d4a22"
old_given=[tuple(p[1]) for p in mega['patch']]+[(417735,417930),(417932,418057)]
ostarts=[r[0] for r in olds['replacements']]
A=locate([x[0][0] for x in plan]+[p[0] for p in old_given]+ostarts)
for p in old_given:assert A[p[0]][0]==p
old=set(old_given)|{A[l][0] for l in ostarts};assert protected['base']==15439386 and len(protected['intervals'])==542 and old=={tuple(v) for v in protected['intervals']},len(old)
dest=sorted(tuple(p[0]) for p in plan)
assert all(a[1]<=b[0] for a,b in zip(dest,dest[1:]))
assert all(r<=p or q<=l for l,r in dest for p,q in old)
print('Verified independently reconstructed old intervals',len(old),flush=True)
Cs=defaultdict(list)
# Replay every root world on archived relevant prefixes, without reading any entrant executable code.
starts=[l for l,r in dest]
for x in worlds:
 p=(0,len(buf))
 while True:
  lo,hi=p
  j=bisect.bisect_left(starts,lo)
  if j==len(starts) or starts[j]>=hi:break
  if starts[j]==lo:Cs[lo].append(x);break
  a=node(*p)
  if isinstance(a,str):break
  t,q,ch=a;p=ch[fb(t,q,x)]
sem={};frozen_refs=set()
def new(j,C,b,M,lab):
 r=dag[j];assert [b,M]==r[2:4]
 back=negmap(lab)
 # Exact normalized worlds for every occurrence of canonical state ID.
 key=tuple(sorted(x.translate(str.maketrans(back,D)) for x in C))
 assert key==sem.setdefault(r[1],key)
 frozen_refs.add(j)
 act,edges=r[5:7];W=sum(wr[len(x)] for x in C)
 if act is None:
  v=max(0,(b+1)*max(wr[len(x)] for x in C)-W)
  assert edges is None
 else:
  t,q=act;q=q.translate(str.maketrans(D,back));valid(t,q)
  bb,MM=charges(q,b,M);assert 0<bb<b
  cells=defaultdict(list)
  for x in C:cells[fb(t,q,x)].append(x)
  assert len(cells)>=2 and sorted(cells)==sorted(e[0] for e in edges)
  v=sum(new(nxt,cells[f],bb,MM,bridge.translate(str.maketrans(D,back))) for f,nxt,bridge in edges)
 assert v==r[4]
 return v
gain=sample=0
for p,n,b,M,d,i,l,oo,vv,inc,who,j in plan:
 p=tuple(p);P,H,B,Q=A[p[0]];assert p==P and (b,M,d)==(B,Q,len(H))
 C=Cs[p[0]];assert len(C)==n and dag[j][1]==i and dag[j][5]==who
 orig=sum(wr[len(x)]*original(p,x,b,M) for x in C)
 got=new(j,C,b,M,l)
 assert orig==oo and got==vv and got-orig==inc>0
 gain+=got-orig;sample+=len(C)
assert gain==X['gain']==2657 and sample==38813 and len(frozen_refs)==8456
print((gain,len(plan),sample,len(old),15439386+gain))
