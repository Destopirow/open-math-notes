#!/usr/bin/env python3
"""Cold audit in a fresh directory; no downloaded data, optimizing solver, or contestant program."""
from pathlib import Path
import os,json,hashlib,shutil,sys,tempfile,subprocess,argparse,concurrent.futures
ROOT=Path(__file__).resolve().parent
arg=argparse.ArgumentParser();arg.add_argument('mode',nargs='?',choices=['quick','all','transfer'],default='all');arg.add_argument('--jobs',type=int,default=4);P=arg.parse_args()
def checked_manifest():
 m=json.loads((ROOT/'MANIFEST.json').read_text())
 for f,h in m.items():assert hashlib.sha256((ROOT/f).read_bytes()).hexdigest()==h,(f,h)
 for f in json.loads((ROOT/'UPSTREAM.json').read_text())['files']:
  b=(ROOT/f['local']).read_bytes();assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==f['blob']
 print('checked manifest:',len(m),'entries and exact upstream blob pins',flush=True)
def run(args,out=None):
 subprocess.run([str(t) for t in args],check=True,stdout=out)
def same(a,b=None):
 b=b or a;x=Path('work',a).read_bytes();y=(ROOT/'cert'/b).read_bytes();assert x==y,(a,b,hashlib.sha256(x).hexdigest());print('identical',a,hashlib.sha256(x).hexdigest(),flush=True)
def r50(p,q):
 with Path(f'work/r50-green-{p}.txt').open('w') as f:
  for w in range(1,8):run(['work/shadow',w,p,q,10],f)
def exact():
 run([sys.executable,'src/prepare_forms.py']);run(['g++','-O3','-std=c++17','src/r50cond.cpp','-o','work/shadow'])
 with concurrent.futures.ThreadPoolExecutor(max_workers=min(2,P.jobs)) as ex:list(ex.map(lambda x:r50(*x),[(19,43),(25,54)]))
 run([sys.executable,'src/check_planes.py'])
def support():
 run(['g++','-O3','-std=c++17','src/lcs4.cpp','-o','work/forms']);run(['work/forms']);run([sys.executable,'src/initial4.py']);run([sys.executable,'src/small.py'])
def fleet():
 if P.mode=='quick':return
 Path('work/tr').mkdir(exist_ok=True);pa=[p for p,k in json.load(open('work/keep.json')) if k]
 def one(pp):
  with Path('work/tr/'+pp[0]+'.log').open('w') as f:run([sys.executable,'src/multix.py',*pp],f)
 with concurrent.futures.ThreadPoolExecutor(max_workers=P.jobs) as ex:list(ex.map(one,[pa[i::P.jobs] for i in range(P.jobs) if pa[i::P.jobs]]))
 run([sys.executable,'src/catalog.py']);same('support4.json');same('candidates.json')
def main():
 checked_manifest()
 if not (1<=P.jobs<=16):raise ValueError('jobs 1..16')
 os.environ.update(OPENBLAS_NUM_THREADS='1',OMP_NUM_THREADS='1',MKL_NUM_THREADS='1',PYTHONDONTWRITEBYTECODE='1',PYTHONHASHSEED='0')
 rootwork=ROOT/'work';rootwork.mkdir(exist_ok=True);scratch=Path(tempfile.mkdtemp(prefix='cold-',dir=rootwork));os.chdir(scratch)
 for f in ('src','cert','inputs'):(scratch/f).symlink_to(ROOT/f,target_is_directory=True)
 Path('work').mkdir();print('clean scratch',scratch,flush=True);run([sys.executable,'src/prepare.py'])
 if P.mode!='transfer':
  run(['node','src/verify_native.cjs']);same('native.json');run([sys.executable,'src/check_routes.py']);same('route-results.json')
  run([sys.executable,'-c',"import sys,json;sys.path.insert(0,'src');from conditional import verify;open('work/conditional.json','w').write(json.dumps(verify(),separators=(',',':'))+'\\n')"]);same('conditional.json')
  exact()
 support();fleet();print('COLD OK',P.mode,flush=True)
if __name__=='__main__':main()
