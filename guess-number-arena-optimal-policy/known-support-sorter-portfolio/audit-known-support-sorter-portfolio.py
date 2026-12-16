import sys, json, hashlib, base64, lzma, re, functools, itertools, math, collections
from urllib.request import urlopen
GIT='https://raw.githubusercontent.com/'
ARCH='Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/%E9%80%89%E6%89%8B%E7%A8%8B%E5%BA%8F%E5%8F%8A%E6%8A%A5%E5%91%8A/solution-6.3A.py'
MAN='Destopirow/open-math-notes/7b53721f37a131e203cb0f556bd33701feb72dc6/guess-number-arena-optimal-policy/r-endgame-patches.json'
def fetch(url,limit,sha):
 with urlopen(GIT+url,timeout=30) as f: b=f.read(limit+1)
 assert len(b)<=limit and hashlib.sha256(b).hexdigest()==sha
 return b
source=fetch(ARCH,6_000_000,'fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c')
payload=source.split(b'\n_TREE = decompress(b64decode(b"""\n')
assert len(payload)==2
packed,last=payload[1].split(b'\n"""))',1);assert not last.strip()
assert re.fullmatch(rb'[A-Za-z0-9+/=\r\n]+',packed)
d=lzma.LZMADecompressor(format=lzma.FORMAT_XZ,memlimit=64<<20)
T=d.decompress(base64.b64decode(b''.join(packed.split()),validate=True),max_length=64<<20)
assert d.eof and not d.unused_data and len(T)==7221932
del source,payload,packed,last,d
prior=json.loads(fetch(MAN,1_000_000,'534796fafa650ceb17812065855b8f530e5a98338a3d422115453c9f6f4ddd7f'))
D='0123456789'
S=[''.join(p) for k in range(10) for p in itertools.permutations(D.replace(str(k),''),k)]
assert len(S)==986410
with open(sys.argv[1], 'rb') as pf:
 P=json.load(pf)
assert len(P['patch'])==134
def rawint(a,b):return int.from_bytes(T[a:b],"big")
@functools.lru_cache(40000)
def parse(lo,hi):
 tag=T[lo]
 if tag<128:
  assert hi-lo==3
  return -1,S[rawint(lo,hi)],{}
 p=str(rawint(lo+1,lo+5)); assert p[0]=='1'
 q=p[1:];assert 1<=len(q)<=9 and 128<=tag<=139
 if tag<=136:assert (tag==128 and len(q)==1) or (1<=tag-128<len(q))
 at=lo+5;c={}
 while at<hi:
  assert at+2<=hi
  key,size=T[at:at+2];at+=2
  if size==0:
   size=rawint(at,at+4);at+=4
  assert size>0 and at+size<=hi and key not in c
  c[key]=(at,at+size);at+=size
 assert at==hi
 return tag,q,c
@functools.lru_cache(120000)
def label(tag,q,s):
 if tag==137:return sum(x in s for x in q)
 if tag<=136:
  if tag==128:return int(s.startswith(q))
  c=tag-128
  return sum(x==y for x,y in zip(q,s[:c]))*10+sum(x==y for x,y in zip(q[c:],s[c:]))
 if tag==138:
  bits=0
  for x in q:
   p=s.find(x);mask=bits|(0 if p<0 else 1<<p); bits=mask & ~(mask-((bits<<1)|1))
  return bits.bit_count()
 # Count maximal consecutive successful adjacency runs directly, then sort run sizes.
 lengths=[];r=0
 for j in range(len(q)-1):
  if q[j:j+2] in s:r+=1
  else:
   if r:lengths.append(r)
   r=0
 if r:lengths.append(r)
 code=0
 for r in sorted(lengths,reverse=True):code=(code<<(r+1))+(1<<r)-1
 return code
def step(b,M,q):
 w=len(q);return max(0,b-1-int(bool(M&(1<<w)))), M|(1<<w)
def maps(S,T,pins):
 a={}; rev={}
 for x,y in pins:
  assert x in S and y in T
  assert a.get(x,y)==y and rev.get(y,x)==x
  a[x]=y;rev[y]=x
 for U,V in [(set(S),set(T)),(set(D)-set(S),set(D)-set(T))]:
  for x,y in zip(sorted(U-a.keys()),sorted(V-rev.keys()),strict=True):a[x]=y;rev[y]=x
 assert len(a)==len(rev)==10
 return str.maketrans(a)
def simulate(p,s,b,M,tr=None,source_support=None):
 while True:
  if tr is not None and b==0:return 0
  tag,q,children=parse(*p)
  if tag<0:
   if tr is not None:
    # Empty submit on nonempty destination receives -1; imitate even if the literal donor guess is out of support.
    assert s
    q=q.translate(tr) if ''.join(sorted(q))==source_support else ''
   return b if s==q else -1
  if tr is not None:q=q.translate(tr)
  p=children[label(tag,q,s)]
  if tr is None or tag!=137:b,M=step(b,M,q)
SUP=[ ''.join(p) for k in range(10) for p in itertools.combinations(D.replace(str(k),''),k)]
hist={};at=collections.defaultdict(list)
for s in SUP:
 p=(0,len(T));b,M=10,0;r=[]
 while True:
  tag,q,C=parse(*p)
  if tag!=137:break
  y=label(tag,q,s);p=C[y];b,M=step(b,M,q);r.append([q,y])
 hist[s]=(p,b,M,r);at[p].append(s)
def audit_new():
 results=[]
 for s,iv,b,M,trace,old,new,gain,ix,aux in P['patch']:
  p=tuple(iv)
  assert hist[s]==(p,b,M,trace) and at[p]==[s] and s
  kind,ds,dp,*details=P['dictionary'][ix]
  dp=tuple(dp);assert hist[ds][0]==dp and len(ds)==len(s)
  tr=maps(ds,s,[])
  old0=new0=0
  branch={}
  if kind=='branch':
   t,q,C=parse(*dp)
   assert 128<=t<=139 and t!=137
   stem=q.translate(tr);bb,MM=step(b,M,stem);assert bb>0
   for y,es,ep,child,val in details[0]:
    assert y not in branch and hist[es][0]==tuple(ep) and len(es)==len(s)
    et,eq,ec=parse(*ep)
    assert (et,len(eq))==(t,len(q))
    assert [x in ds for x in q]==[x in es for x in eq]
    em=maps(es,s,[(x,y0) for x,y0 in zip(eq,stem) if x in es])
    assert all((z in s and z==w) or (z not in s and w not in s) for z,w in zip(eq.translate(em),stem))
    if child is not None:
     child=tuple(child);assert child==ec[y]
    branch[y]=(child,em,es,val)
  else: assert kind=='full' and not details
  subtotal=collections.Counter()
  for ss in itertools.permutations(s):
   w=''.join(ss);old0+=simulate(p,w,b,M)
   if kind=='full':new0+=simulate(dp,w,b,M,tr,ds)
   else:
    y=label(t,stem,w); child,em,es,val=branch[y]
    score=0 if child is None else simulate(child,w,bb,MM,em,es)
    new0+=score;subtotal[y]+=score
  wt=math.factorial(9-len(s))
  if kind=='branch':assert {y:v*wt for y,v in subtotal.items()}=={y:v[3] for y,v in branch.items()}
  assert (old0*wt,new0*wt,(new0-old0)*wt)==(old,new,gain) and gain>0
  results.append((p[0],p[1],gain))
 return sorted(results)
new=audit_new()
assert sum(r[2] for r in new)==15607 and all(a[1]<=b[0] for a,b in zip(new,new[1:]))
print('new',len(new),sum(r[2] for r in new), 'tree',len(T),flush=True)
def weight(s):return math.factorial(9-len(s))
old_manifest={x:(b,M,q) for x,b,M,q in prior['replacements']}
assert len(old_manifest)==406
old_found=[]
def old_check(lo,hi,W,b,M,baseline):
 bb,mm,q=old_manifest[lo];assert (bb,mm)==(b,M)
 bb,mm=step(b,M,q)
 part=collections.defaultdict(list)
 for s in W:part[label(139,q,s)].append(s)
 if len(W)==3:
  score=0
  for qpart in part.values():
   if len(qpart)==1:score+=bb*weight(qpart[0]);continue
   assert len(qpart)==2
   u,v=qpart
   d0=1 if (set(u)!=set(v) or u[:1]!=v[:1]) else 2
   fee=min(1+bool(mm&(1<<i)) for i in range(d0,10))
   score+=max((bb+1)*max(weight(u),weight(v))-weight(u)-weight(v),max(0,bb-fee)*(weight(u)+weight(v)))
 else:
  assert bb==1 and lo in [675091,5040884,5042693,5043706]
  assert any(len(C)==1 and weight(C[0])==1 for C in part.values())
  score=1
 assert score>baseline
 old_found.append((lo,hi,score-baseline))
def total(p,W,b,M):
 lo,hi=p;t,q,c=parse(lo,hi)
 if t<0:
  out=sum(weight(s)*(b if s==q else -1) for s in W)
 else:
  C=collections.defaultdict(list)
  for s in W:C[label(t,q,s)].append(s)
  assert C.keys()<=c.keys()
  bb,MM=step(b,M,q)
  out=sum(total(c[k],v,bb,MM) for k,v in C.items())
 if lo in old_manifest:old_check(lo,hi,W,b,M,out)
 return out
base=total((0,len(T)),S,10,0)
assert base==15423055 and len(old_found)==406 and sum(r[2] for r in old_found)==1384
print('base',base,'old406',len(old_found),sum(r[2] for r in old_found),flush=True)
old=sorted(old_found+[(417735,417930,2),(417932,418057,1)])
for lo,hi in [(417735,417930),(417932,418057)]:parse(lo,hi)
assert all(a[1]<=b[0] for a,b in zip(old,old[1:]))
keep=[x for x in old if all(x[1]<=y[0] or y[1]<=x[0] for y in new)]
print('old408',len(old),'keep',len(keep),'kept gain',sum(r[2] for r in keep),'combined',base+sum(r[2] for r in keep)+sum(r[2] for r in new),flush=True)

def find(target,loc):
 p=(0,len(T));b,M=10,0;path=[]
 while p[0]!=loc:
  t,q,c=parse(*p);assert t>=0
  y=label(t,q,target)
  path.append((t,q,y));p=c[y];b,M=step(b,M,q)
 return p,b,M,path
def policy(W,b,M,mask,actions):
 if mask.bit_count()==1:return b*math.factorial(9-len(W[mask.bit_length()-1]))
 q,t=actions[mask]
 B={};bb,MM=step(b,M,q)
 for i,s in enumerate(W):
  if mask>>i&1:
   k=label(t,q,s);B[k]=B.get(k,0)|(1<<i)
 assert len(B)>1
 return sum(policy(W,bb,MM,j,actions) for j in B.values())
fixtures=[
(417735,417930,'1803654',"1803654 2803654 4803651 4803652 4803659 9803654 180365247 180365427 180365724 180365742 280365147 280365417 280365714 280365741 480365127 480365217 480365712 480365721 780365124 780365142 780365214 780365241 780365412 780365421",101,103,
{(1<<24)-1:('65418',139),129:('2',138),2085916:('712',138),33804:('8147',138),851968:('9124',139),1200128:('8214',138),135168:('2',128),2106176:('4724',139),8704:('1',128),4196352:('2',128),8388642:('21',137)}),
(417932,418057,'5803614',"5803614 5803624 5803694 580361247 580361427 580361724 580361742 580362147 580362417 580362714 580362741 580367124 580367142 580367214 580367241 580367412 580367421",78,79,
{(1<<17)-1:('36142',139),40:('12',139),4160:('14',139),52486:('271',138),51456:('1724',139),74368:('4714',139)})]
for lo,hi,example,W,old,new,actions in fixtures:
 W=W.split();p,b,M,trace=find(example,lo);assert (p,b,M)==((lo,hi),6,960)
 C=list(S)
 for t,q,y in trace:C=[s for s in C if label(t,q,s)==y]
 assert set(C)==set(W)
 ov=sum(simulate(p,s,b,M)*math.factorial(9-len(s)) for s in C);nv=policy(W,b,M,(1<<len(W))-1,actions)
 assert (ov,nv)==(old,new)
 print(p,len(W),ov,nv)
