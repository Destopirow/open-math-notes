#!/usr/bin/env python3
import sys,subprocess,os,json,hashlib
from pathlib import Path
os.chdir(Path(__file__).resolve().parent);W=Path('work');W.mkdir(exist_ok=True);os.environ.update(OPENBLAS_NUM_THREADS='1',PYTHONDONTWRITEBYTECODE='1')
def run(*a,out=None):
 if out is None:subprocess.run(list(map(str,a)),check=True)
 else:subprocess.run(list(map(str,a)),stdout=out,check=True)
def check(f):
 a=(W/f).read_bytes();b=Path('cert',f).read_bytes();assert a==b, f;print('byte match',f,hashlib.sha256(a).hexdigest(),flush=True)
def manifest():
 m=json.loads(Path('MANIFEST.json').read_text())
 for p,v in m.items():assert hashlib.sha256(Path(p).read_bytes()).hexdigest()==v,p
 for f in json.loads(Path('UPSTREAM.json').read_text())['files']:
  b=Path(f['local']).read_bytes();assert hashlib.sha256(b).hexdigest()==f['sha256'] and hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==f['blob']
 print('manifest files',len(m),'five input pins',flush=True)
def cxx(src,dest):run('g++','-O3','-std=c++17','src/'+src,'-o',W/dest)
def prep():run(sys.executable,'src/prepare.py');run(sys.executable,'src/prices.py')
def joint():
 cxx('cond.cpp','joint')
 for p,q in [(19,43),(25,54)]:
  f=f'green-{p}.txt'
  with (W/f).open('w') as fp:
   for w in range(1,8):run(W/'joint',w,p,q,10,out=fp)
  check(f)
 for l in (1,2,3):
  f=f'058-{l}.txt'
  with (W/f).open('w') as fp:
   for w in range(1,8):run(W/'joint',w,0,0,1,'058',l,out=fp)
  check(f)
 run(sys.executable,'src/classify.py');check('exclusions.json');run(sys.executable,'src/spots.py')
def palette():
 run('node','src/tree.cjs');run('node','src/tree.cjs','B')
 cxx('tree.cpp','palette')
 with (W/'palette.txt').open('w') as fp:run(W/'palette',21,'all',out=fp)
 check('palette.txt');run(sys.executable,'src/smalltest.py');run(sys.executable,'src/literal.py');check('results.json')
def portfolio():
 run('node','--max-old-space-size=3500','src/portfolio-build.cjs',20)
 assert (W/'maj20-8016523.json').read_bytes()==Path('cert/mixed-tree.json').read_bytes()
 print('observable portfolio tree: bytes identical',flush=True)
if __name__=='__main__':
 op=sys.argv[1] if len(sys.argv)>1 else 'all';manifest()
 if op not in ('verify','all','upper','advice','portfolio'):raise SystemExit(2)
 if op!='verify':prep()
 if op in ('all','upper'):joint()
 if op in ('all','advice'):palette()
 if op in ('all','portfolio'):portfolio()
