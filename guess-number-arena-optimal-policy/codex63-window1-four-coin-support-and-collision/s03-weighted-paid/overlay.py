"""Usage: python3 ledger.py PATH_TO_guess-number-arena-optimal-policy. Reads inert JSON only."""
from pathlib import Path
import sys,json,gzip,base64,hashlib
from ceilings import A
ROOT=Path(sys.argv[1])
dirs=["r24-upstream-five-coin-regret-and-global-paid-portfolio/","r25-six-coin-stock-reversal-and-paid-isolation/","r26-seven-coin-residuals-and-reserved-width/","r27-eight-ancestors-and-delayed-discount/","r28-physical-paid-blocks-and-observable-recoding/"]
hashes=["378cd8515a0f2005a68f11782157d72bc58ba4964b06bea53d3ce1d429c42f63","d6083cfdcda9f1f60a193240284f1e4d431e2388c2afee3e1dbfdab5e8f359f6","b5a5a6c160e2e349ed736c0ca955355195b76d37d4d4b719d39a1744d3f02da0","b8817e60676f3adcc23a62917f4621b0d6a37e31f18dae68a06fd5c3fd71da5e","06e74de7fbfcaf93de9ddc50f52cefdff2239711bf563b3efe1688e4f7feeaaf"]
def sha(b):return hashlib.sha256(b).hexdigest()
def pack(d,key):
 idx=json.loads((d/'data-index.json').read_bytes())
 def get(p,k):
  b=(d/p).read_bytes();assert sha(b)==k;return b
 gzipdata=base64.b64decode(b''.join(get(p,k).strip() for p,k in idx['chunks']),validate=True)
 assert sha(gzipdata)==idx['gzip_sha256']
 data=gzip.decompress(gzipdata)
 assert sha(data)==idx['raw_sha256']==key
 items=list(idx['items'])
 for p,k in idx.get('item_chunks',[]):items.extend(json.loads(get(p,k)))
 files={};ptr=0
 for p,n,h,k in items:
  b=data[ptr:ptr+n];ptr+=n
  assert sha(b)==k
  files[p]=b
 assert ptr==len(data)
 return lambda f: json.loads(files['records/'+f+'.json'])
sets={z["j"]:z["C"] for z in A}
assert len(sets)==21
def verify(i,read):
 if i==26:
  assert [r for r in read("native-atlas") if r["j"] in sets]==A
  assert [(z["j"],z["v"]) for z in read("active-four") if z["j"] in sets]==[(1896,37)]
 for f in {24:['actual-four','true-prefix-program-final'],25:['partial-actual-four','six-witnesses'],26:['seven-native','sibling-native','active-four'],27:['new-seven'],28:['new-seven']}[i]:
  rows=read(f);T=set(t for z in rows for t in z['C'])
  overlaps=[(j,len(T.intersection(C))) for j,C in sets.items() if T.intersection(C)]
  assert overlaps==([(1896,37)] if f=='active-four' else [])
  print(i,f,len(rows),len(T),overlaps)
for i,(d,key) in enumerate(zip(dirs,hashes),24):verify(i,pack(ROOT/d,key))
for z in A:print(z['j'],z['n'],37 if z['j']==1896 else z['old'],*z['C'],file=sys.stderr)
