"""Usage: python3 ledger.py PATH_TO_guess-number-arena-optimal-policy. Reads inert JSON only."""
from pathlib import Path
import sys,json,gzip,base64,hashlib
from replay import A,oldR,newR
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
def verify(i,read):
 T=set(A['C'])
 check={24:['actual-four','true-prefix-program-final'],25:['partial-actual-four','six-witnesses'],26:['seven-native','sibling-native','active-four'],27:['new-seven'],28:['new-seven']}
 for f in check[i]:
  rows=read(f)
  assert all(not T.intersection(r['C']) for r in rows)
  print(i,f,len(rows),sum(len(r['C']) for r in rows),'overlap=0')
 if i==26:
  assert [r for r in read('native-atlas') if r['j']==930]==[A]
  survey=[r for r in read('four-survey') if r[0]==930]
  assert len(survey)==1 and survey[0][1:10]==[1480,"raw",1279521,37,3,31,31,55,False]
  quick=read('quick-930')
  assert quick['F']==31 and quick['orig'][0]['id']==1480
  assert {r[0]:r[1] for r in quick['orig'][0]['out']}==oldR['perName']
  print('verified all 37 old witness scores')
 if i>=25:
  parent=read({25:'union-early',26:'union26',27:'joint',28:'joint'}[i])
  assert parent['globalBracket']==[{25:15464681,26:15464766,27:15464871,28:15464908}[i],21318993]
  print(i,parent['globalBracket'],parent['fixed'])
  if i>=26:assert parent['fixed']==[1200812,1260884]
  if i>=27:assert len(read('new-seven'))==parent['installs']

for i,(d,key) in enumerate(zip(dirs,hashes),24):verify(i,pack(ROOT/d,key))
print('Candidate with fixed R28 predecessor',15464908-oldR['score']+newR['score'])
