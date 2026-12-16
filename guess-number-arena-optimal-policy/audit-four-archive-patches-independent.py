# Replay only the tree payload, never import or execute a contestant file.
# Usage: curl -fsSL 'https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/%E9%80%89%E6%89%8B%E7%A8%8B%E5%BA%8F%E5%8F%8A%E6%8A%A5%E5%91%8A/solution-6.3A.py' | python3 -I -B audit-four-archive-patches-independent.py
import sys, hashlib, base64, lzma, re, json
from itertools import permutations
from collections import defaultdict
from math import factorial
src=sys.stdin.buffer.read(6_000_001)
assert len(src)==5519686 and hashlib.sha256(src).hexdigest()=="fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c"
p=re.fullmatch(rb'.*?\n_TREE = decompress\(b64decode\(b"""\n([A-Za-z0-9+/=\r\n]+)\n"""\)\)\s*',src,re.S)
assert p
packed=base64.b64decode(b''.join(p[1].split()),validate=True)
lz=lzma.LZMADecompressor(format=lzma.FORMAT_XZ,memlimit=64<<20)
tree=lz.decompress(packed,max_length=64<<20)
assert lz.eof and lz.unused_data==b''
D='0123456789'
S=[''.join(p) for k in range(10) for p in permutations(D.replace(str(k),''),k)]
assert len(S)==986410
stats=[[0,0,0,0] for _ in range(10)]
u32=lambda i:int.from_bytes(tree[i:i+4],'big')
calls=stored=0
patch={5042693:"041",5043706:"06",5040884:"052",675091:"152"}
found={}; patch_old={}; patch_new={}
def reply(tag,q,s):
 if tag<=136:
  c=tag-128; z=[int(a==b) for a,b in zip(q,s)]
  return (sum(z[:c]),sum(z[c:])) if c else (sum(z),)
 if tag==137: return (sum(a in s for a in q),)
 if tag==139:
  return tuple(sum(q[i:i+d] in s for i in range(len(q)-d+1)) for d in range(len(q),1,-1))
 old=[0]*(len(s)+1)
 for a in q:
  now=[0]
  for j,b in enumerate(s): now.append(old[j]+1 if a==b else max(old[j+1],now[j]))
  old=now
 return (old[-1],)
def fallback(s,spent_b,M):
 # Simulate truthful zero-score continuation solely via legal replies.
 members=[]
 for digit in D:
  if reply(137,digit,s)==(1,): members.append(digit)
  spent_b=max(0,spent_b-1-int(bool(M & 2))); M|=2
 rank={d:0 for d in members}
 for i,d in enumerate(members):
  for e in members[i+1:]:
   if reply(138,d+e,s)==(2,): rank[e]+=1
   else: rank[d]+=1
   spent_b=max(0,spent_b-1-int(bool(M & 4))); M|=4
 t=''.join(sorted(members,key=rank.get))
 assert spent_b==0 and t==s
 return 0
def check_patch_node(lo,hi,C,b,M,hist):
 q=patch[lo]; m=len(q)
 assert b==2 and not (M & (1<<m))
 part=defaultdict(list)
 for s in C: part[reply(139,q,s)].append(s)
 out=[]
 for r,pool in part.items():
  gain={s: (1 if len(pool)==1 else fallback(s,1,M|(1<<m))) for s in pool}
  patch_new[lo].update(gain)
  out.append([r,pool])
 found[lo]={"span":[lo,hi],"history":hist,"used":[i for i in range(1,10) if M&(1<<i)],"groups":out}

def visit(lo,hi,C,b,M,depth,hist=(),active=None):
 global calls,stored
 assert depth<100 and lo<hi
 stored+=1
 if C: calls+=1
 if lo in patch:
  assert active is None and C
  active=lo;patch_old[lo]={};patch_new[lo]={}
  check_patch_node(lo,hi,C,b,M,hist)
 tag=tree[lo]
 if tag<128:
  assert hi-lo==3
  i=int.from_bytes(tree[lo:hi],'big')
  assert i<len(S)
  t=S[i]
  for s in C:
   z=stats[len(s)];hit=s==t
   z[0]+=1;z[1]+=b if hit else -1;z[2]+=hit;z[3]+=depth
   if active is not None:patch_old[active][s]=b if hit else -1
  return
 assert 128<=tag<=139 and lo+5<hi
 d=str(u32(lo+1));assert d[:1]=='1';q=d[1:];m=len(q)
 assert 1<=m<=9 and q.isascii() and q.isdigit()
 if tag<=136:
  c=tag-128;assert (m==1 and c==0) or 1<=c<m
  if c==0:
   h=lambda s:int(bool(s) and s[0]==q[0])
  else:
   def h(s):
    v=[s[i]==q[i] for i in range(min(m,len(s)))]
    return 10*sum(v[:c])+sum(v[c:])
 elif tag==137:
  h=lambda s:sum(x in s for x in q)
 elif tag==138:
  def h(s):
   v=[0]*(len(s)+1)
   for x in q:
    old=v;v=[0]
    for j,y in enumerate(s):
     v.append(old[j]+1 if x==y else max(v[-1],old[j+1]))
   return v[-1]
 else:
  windows=[tuple(q[i:i+j] for i in range(m-j+1)) for j in range(m,1,-1)]
  def h(s):
   r=[sum(w in s for w in ws) for ws in windows]
   code=0
   for i,x in enumerate(r):
    n=len(r)-i
    nr=x-(2*r[i-1] if i>=1 else 0)+(r[i-2] if i>=2 else 0)
    assert nr>=0
    for _ in range(nr):code=(code<<(n+1))|((1<<n)-1)
   return code
 buckets=defaultdict(list)
 for s in C:buckets[h(s)].append(s)
 j=lo+5;seen=set()
 while j<hi:
  assert j+2<=hi
  key=tree[j];assert key not in seen;seen.add(key)
  size=tree[j+1];j+=2
  if not size:assert j+4<=hi;size=u32(j);j+=4
  assert size>0 and j+size<=hi
  B=buckets.pop(key,())
  step=(("G" if tag<=136 else "YLR"[tag-137]),q,tag-128 if tag<=136 else 0,reply(tag,q,B[0]) if B else ())
  visit(j,j+size,B,max(0,b-1-((M>>m)&1)),M|(1<<m),depth+1,hist+(step,),active)
  j+=size
 assert j==hi and not buckets
visit(0,len(tree),S,10,0,0)
print(json.dumps(dict(stats=stats,stored=stored,calls=calls,treebytes=len(tree),weighted=[sum(factorial(9-k)*r[j] for k,r in enumerate(stats)) for j in range(4)])))

assert set(found)==set(patch)
assert len({s for p in patch_old.values() for s in p})==sum(map(len,patch_old.values()))
for lo in patch:
 assert set(patch_old[lo])==set(patch_new[lo])
 W=lambda p: sum(factorial(9-len(s))*v for s,v in p.items())
 assert W(patch_old[lo])==0 and W(patch_new[lo])==1
 found[lo]['old']=patch_old[lo];found[lo]['new']=patch_new[lo]
print(json.dumps(found))
