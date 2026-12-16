# Replay only the tree payload, never import or execute a contestant file.
# Usage: curl -fsSL 'https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/%E9%80%89%E6%89%8B%E7%A8%8B%E5%BA%8F%E5%8F%8A%E6%8A%A5%E5%91%8A/solution-6.3A.py' | python3 -I -B audit-r-endgame-patches.py r-endgame-patches.json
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

patch_input=json.load(open(sys.argv[1],encoding='utf-8'))
assert patch_input['archive_commit']=='c017a0d7f6a4fbc340f41c781b0493842b762b58'
assert patch_input['archive_sha256']==hashlib.sha256(src).hexdigest()
claims={}
for offset,credit,used,word in patch_input['replacements']:
 assert offset not in claims and 1<=len(word)<=9 and word.isascii() and word.isdigit()
 claims[offset]=(credit,used,word)
results={}
wgt=lambda s:factorial(9-len(s))
def partition_by_R(word, words):
 blocks={}
 for s in words:
  counts=[0]*(len(word)-1)
  starts={c:i for i,c in enumerate(s)}
  for i,c in enumerate(word[:-1]):
   if c not in starts:continue
   j=starts[c]; width=1
   while i+width<len(word) and j+width<len(s) and word[i+width]==s[j+width]:
    counts[width-1]+=1; width+=1
  blocks.setdefault(tuple(counts),[]).append(s)
 return list(blocks.values())
def pair_floor(A, balance, used):
 p,q=A
 W1,W2=sorted([wgt(p),wgt(q)],reverse=True)
 priced=[]
 if set(p)!=set(q) or p[:1]!=q[:1]:priced.append(1+((used>>1)&1))
 # For m>=2 use a membership probe padded by repetition if symbol sets differ;
 # else a noncommon 2-letter subsequence padded with repetitions of its last digit.
 for m in range(2,10):priced.append(1+((used>>m)&1))
 return max(balance*W1-W2,max(0,balance-min(priced))*(W1+W2))
def measure_patch(lo,hi,C,b,M,old_value):
 if lo not in claims:return
 assert lo not in results and len(C)>0
 B,mask,q=claims[lo]; assert (B,mask)==(b,M); m=len(q)
 charge=1+((M>>m)&1); left=max(0,b-charge); used=M|(1<<m)
 groups=partition_by_R(q,C)
 if len(C)==3:
  assert len(groups)>=2
  value=sum(left*wgt(A[0]) if len(A)==1 else pair_floor(A,left,used) for A in groups)
 else:
  assert lo in (675091,5040884,5042693,5043706) and left==1 and charge==1
  g=[A for A in groups if len(A)==1 and wgt(A[0])==1]
  assert g
  value=1
 assert value>old_value
 results[lo]=(hi,value-old_value,len(C),charge)

def visit(lo,hi,C,b,M,depth):
 global calls,stored
 assert depth<100 and lo<hi
 stored+=1
 if C: calls+=1
 tag=tree[lo]
 if tag<128:
  assert hi-lo==3
  i=int.from_bytes(tree[lo:hi],'big')
  assert i<len(S)
  t=S[i]
  for s in C:
   z=stats[len(s)];hit=s==t
   z[0]+=1;z[1]+=b if hit else -1;z[2]+=hit;z[3]+=depth
  v=sum(wgt(s)*(b if s==t else -1) for s in C)
  measure_patch(lo,hi,C,b,M,v)
  return v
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
 j=lo+5;seen=set(); value=0
 while j<hi:
  assert j+2<=hi
  key=tree[j];assert key not in seen;seen.add(key)
  size=tree[j+1];j+=2
  if not size:assert j+4<=hi;size=u32(j);j+=4
  assert size>0 and j+size<=hi
  value+=visit(j,j+size,buckets.pop(key,()),max(0,b-1-((M>>m)&1)),M|(1<<m),depth+1)
  j+=size
 assert j==hi and not buckets
 measure_patch(lo,hi,C,b,M,value)
 return value
base=visit(0,len(tree),S,10,0,0)
assert set(results)==set(claims) and len(results)==406
by=sorted(results)
assert all(results[a][0]<=b for a,b in zip(by,by[1:]))
gain=sum(g for _,g,_,_ in results.values())
weighted=sum(factorial(9-k)*rr[1] for k,rr in enumerate(stats))
assert weighted==base==15423055 and base+gain==patch_input['weighted_points']==15424439
print(json.dumps(dict(baseline=base,gain=gain,modified=base+gain,n=len(results),triples=sum(v[2]==3 for v in results.values()),costs={i:sum(v[3]==i for v in results.values()) for i in [1,2]})))
print(json.dumps(dict(stats=stats,stored=stored,calls=calls,treebytes=len(tree),weighted=[sum(factorial(9-k)*r[j] for k,r in enumerate(stats)) for j in range(4)])))
