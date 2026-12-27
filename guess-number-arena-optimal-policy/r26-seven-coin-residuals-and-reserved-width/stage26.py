from pathlib import Path
import json,gzip,hashlib,base64,os
P=Path(__file__).resolve().parent;D=P/os.environ.get('OUT','freeze-final');D.mkdir(exist_ok=True);R=P/'records'
assert not(D/'MANIFEST.json').exists(),'do not mutate an existing freeze'
gh=lambda b:hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest();h=lambda b:hashlib.sha256(b).hexdigest()
def put(n,b):
 f=D/n;f.parent.mkdir(parents=True,exist_ok=True);f.write_bytes(b)
def js(n,d):put(n,(json.dumps(d,ensure_ascii=False,separators=(',',':'))+'\n').encode())
# No participant code or executables. All raw paths are explicitly manifested and hash-checked.
extras=['sources/native4.cjs','seven.cpp','expanded7.cpp','reserve.cpp','reserve-lite.cpp','held-ceiling.cpp','green-projection.cpp','firm-front.cpp','hosts.json','hosts37.json','tasks.tsv']
src=sorted({f.name for f in P.iterdir() if f.is_file() and f.suffix in {'.sh','.py','.cjs','.md','.inc'} and f.name not in {'run-shell.sh','weighted-run.inc','reserve.inc'}}|set(extras)|{'reserve.inc'})
for name in src:put(name,(P/name).read_bytes())
for name in ['summary','union26','paired-openers','taxed-upper','green-inventory','digit-orbits','panels37']:put(name+'.json',(R/(name+'.json')).read_bytes())
raw=sorted(set(R.glob('*.json'))|set(R.glob('*.txt'))|set(P.glob('seven-*.txt'))|set(P.glob('six-*.txt'))|set(P.glob('front-*.in')))
arr=bytearray();items=[]
for f in raw:
 if f.is_file() and f.stat().st_size:
  b=f.read_bytes()
  if f.suffix=='.json':json.loads(b)
  items.append([f.relative_to(P).as_posix(),len(b),gh(b),h(b)]);arr.extend(b)
gz=gzip.compress(bytes(arr),9,mtime=0);b64=base64.b64encode(gz);ch=[]
for i in range(0,len(b64),18000):
 n='payload/data-%03d.b64'%(i//18000);b=b64[i:i+18000]+b'\n';put(n,b);ch.append([n,h(b)])
ix=[]
for i in range(0,len(items),72):
 n='payload/items-%03d.json'%(i//72);js(n,items[i:i+72]);ix.append([n,h((D/n).read_bytes())])
js('data-index.json',dict(format='ordered item-index chunks, concatenated raw, one deterministic gzip, chunked base64',items=[],item_chunks=ix,chunks=ch,gzip_sha256=h(gz),raw_sha256=h(bytes(arr))))
fs=sorted(x for x in D.rglob('*')if x.is_file());js('MANIFEST.json',{'schema':'relative path, Git blob SHA1, SHA256, bytes','files':[[f.relative_to(D).as_posix(),gh(f.read_bytes()),h(f.read_bytes()),f.stat().st_size]for f in fs]});print('STAGE',len(fs)+1,len(items),len(arr),len(ch),gh((D/'MANIFEST.json').read_bytes()))
