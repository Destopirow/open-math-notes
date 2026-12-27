"""Build a new author handoff staging directory; does not edit a release index."""
from pathlib import Path
import os,sys,json,hashlib,base64,gzip,shutil
P=Path(__file__).resolve().parent;D=P/os.environ.get('OUT','freeze-stage');D.mkdir(exist_ok=True)
sha=lambda s:hashlib.sha256(s).hexdigest()
gh=lambda s:hashlib.sha1(b'blob '+str(len(s)).encode()+b'\x00'+s).hexdigest()
def wr(f,buf):
 t=D/f;t.parent.mkdir(exist_ok=True,parents=True);t.write_bytes(buf)
def js(f,x):wr(f,(json.dumps(x,ensure_ascii=False,separators=(',',':'))+'\n').encode())
files=['inputs.py','stock6.cpp','gate6.cpp','held.cpp','look6.cpp','fast6.cpp','cut-upper.cpp','cut-paid.cpp','isolation-upper.cpp','window-upper.cpp','threat-upper.cpp','paid-filter.cpp','winner31.py','ledger6.cjs','native-six.py','independent-native-base.py','union25.py','tariff-native.py','check-ranks.py','entrances.cjs','run.cjs','paid-bounded.cjs','portfolio-firsts.cjs','literal36.cjs','rank-cut.cjs','rank-only.cjs','isolated-paid.cjs','cover36.cjs','menu24.cjs','sites4.cjs','rebuild-limited.sh','tasks.tsv','hosts.json','sources/native4.cjs','unpack.py','stage.py','check-package.py','author-receipts.py','summarize.py','next7.py','next37.cjs','write-notes.py','SIX-COIN.md','PORTFOLIO.md','README.md','ZH.md','NEXT.md','REPRODUCE.md','PRIOR.md','INDEPENDENT-HANDOFF.md','SIZE-36.md']
for n in files:
 f=P/n
 if f.is_file():wr(n,f.read_bytes())
for n in ['summary','author-receipts','rank-summary','union','tariff-native','winner31']:
 f=P/'records'/(n+'.json')
 if f.is_file():wr(n+'.json',f.read_bytes())
extra=list(P.glob('six-*.txt'))+[P/'paid39-eligible.txt'];known={'six-18.out','gate-18.txt','look-27.txt','fast-31.txt','fast6-31.txt','held-27.txt','held-31.txt','held-39.txt','cut-16.txt','cut-18.txt','cut-27.txt','cut-31.txt','cut-31-130.txt','cut-39.txt','paid-filter-39.txt'}
raw=[*extra,*[f for f in (P/'records').glob('*') if f.name in known or f.suffix=='.json' and not f.name.startswith(('partial-','union-early'))]]
if os.environ.get('PARTIAL')=='1':raw+=list((P/'records').glob('partial-*.json'))+list((P/'records').glob('union-early.json'))
allbytes=bytearray();items=[]
for f in sorted(set(raw),key=lambda f:f.as_posix()):
 if f.is_file():
  b=f.read_bytes()
  if not b:continue
  items.append([str(f.relative_to(P)),len(b),gh(b),sha(b)]);allbytes.extend(b)
gz=gzip.compress(bytes(allbytes),compresslevel=9,mtime=0);encoded=base64.b64encode(gz);chunks=[]
for i in range(0,len(encoded),18000):
 q='payload/data-%03d.b64'%(i//18000);b=encoded[i:i+18000]+b'\n';wr(q,b);chunks.append([q,sha(b)])
js('data-index.json',dict(format='base64 ASCII / single deterministic gzip of concatenated original files',items=items,chunks=chunks,gzip_sha256=sha(gz),raw_sha256=sha(bytes(allbytes))))
for f in (D/'payload').glob('*.b64'):
 if str(f.relative_to(D)) not in {x[0] for x in chunks}:raise RuntimeError('use a new staging destination rather than mutate old archive')
ls=sorted(f for f in D.rglob('*') if f.is_file() and f.name!='MANIFEST.json')
js('MANIFEST.json',{'schema':'relative path, Git blob SHA1, SHA256, bytes','files':[[str(f.relative_to(D)),gh(f.read_bytes()),sha(f.read_bytes()),f.stat().st_size] for f in ls]})
print('STAGED',D,len(ls)+1,len(items),len(allbytes),len(gz))
