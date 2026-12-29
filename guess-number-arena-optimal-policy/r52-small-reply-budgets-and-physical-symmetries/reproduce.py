#!/usr/bin/env python3
"""Fresh-scratch, offline R52 verifier. Complete run re-enumerates every targeted green word."""
import argparse,concurrent.futures,hashlib,json,os,subprocess,sys,tempfile
from pathlib import Path
P=argparse.ArgumentParser();P.add_argument('mode',nargs='?',choices=['quick','all'],default='all');P.add_argument('--jobs',type=int,default=4);args=P.parse_args();assert 1<=args.jobs<=12
ROOT=Path(__file__).resolve().parent
def run(a,out=None):subprocess.run(list(map(str,a)),stdout=out,check=True)
def py(name,*a,out=None):run([sys.executable,'src/'+name+'.py',*a],out)
def compare(p,q):
 a=Path(p).read_bytes();b=Path(q).read_bytes();assert a==b,(p,q);print('identical',p,hashlib.sha256(a).hexdigest(),flush=True)
def pool(fn,items):
 with concurrent.futures.ThreadPoolExecutor(args.jobs) as ex:list(ex.map(fn,items))
def compile_one(s):
 run(['g++','-O3','-std=c++17','src/'+s+'.cpp','-o','work/'+s])
def main():
 m=json.loads((ROOT/'MANIFEST.json').read_text());assert all(hashlib.sha256((ROOT/p).read_bytes()).hexdigest()==h for p,h in m.items())
 for row in json.loads((ROOT/'UPSTREAM.json').read_text())['files']:
  b=(ROOT/row['local']).read_bytes();assert row['blob']==hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
 os.environ.update(OPENBLAS_NUM_THREADS='1',MKL_NUM_THREADS='1',OMP_NUM_THREADS='1',PYTHONHASHSEED='0',PYTHONDONTWRITEBYTECODE='1')
 work=ROOT/'work';work.mkdir(exist_ok=True);s=Path(tempfile.mkdtemp(prefix='cold-',dir=work));os.chdir(s);print('scratch',s,flush=True)
 for name in ('src','cert','inputs'):(s/name).symlink_to(ROOT/name,target_is_directory=True)
 Path('work').mkdir();Path('lorout').mkdir();py('prepare')
 pool(compile_one,['lcs4','lorenz','proj','localbook','postgreen','independent'])
 run(['work/lcs4']);py('inventory');N=Path('cells.bin').stat().st_size//917
 run(['node','src/native.cjs']);compare('work/native.json','cert/native.json')
 for t,f in [('symaudit','symmetry'),('timing','timing'),('second','tworead'),('pareto','pareto')]:py(t);compare(f+'.json','cert/'+f+'.json')
 with open('work/independent.txt','w') as f:run(['work/independent'],f)
 compare('work/independent.txt','cert/independent.txt');py('small')
 def green(z):
  w,c=z
  with open(f'lorout/g-{w}-{c}.txt','w') as f:run(['work/lorenz',w,c],f)
 pool(green,[(w,c) for w in range(1,8) for c in (range(1,w) if w>1 else [0])]);py('globalbook');compare('work/open-signal.json','cert/open-signal.json')
 run(['work/proj',7]);py('local');py('prepbook',args.jobs);pool(lambda k:run(['work/localbook',30,N,f'work/batch{k}',f'work/modes{k}',f'work/sur{k}']),range(args.jobs))
 for ff in ('modes','sur'):
  with open('work/'+ff,'wb') as f:
   for k in range(args.jobs):f.write(Path(f'work/{ff}{k}').read_bytes())
 py('indexprice');py('literal_caps')
 calls=[list(map(int,l.split())) for l in Path('cert/green-cases.txt').read_text().splitlines()]
 if args.mode=='quick':
  calls=[calls[0],calls[len(calls)//2],calls[-1]];print('quick checks 3 literal cases; the other stored scan values are trusted in this mode',flush=True)
 def audit(z):
  i,w,c,word,v=z;o=subprocess.check_output(['work/postgreen',str(w),str(i),str(c)]).decode().split()
  assert list(map(int,o))==[w,c,word,v],(z,o)
 pool(audit,calls);print('complete physical cut scans',len(calls),flush=True)
 py('coverage');compare('work/coverage.json','cert/coverage.json');print('COLD OK',args.mode,flush=True)
if __name__=='__main__':main()
