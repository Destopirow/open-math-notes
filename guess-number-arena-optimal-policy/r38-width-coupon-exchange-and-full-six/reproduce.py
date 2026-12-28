#!/usr/bin/env python3
"""Reproduce R38 using only the package. No network, contestant programs, or GPU."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import os,sys,tempfile,shutil,subprocess,json,gzip,base64,hashlib
D=Path(__file__).resolve().parent; M=set(sys.argv[1:] or ['verify']); B=D/'records'
if 'all' in M:M.update(['verify','sites','family','aliases','topology'])
def sha(x):return hashlib.sha256(x).hexdigest()
def blob(x):return hashlib.sha1(b'blob '+str(len(x)).encode()+b'\0'+x).hexdigest()
idx=json.loads((B/'evidence-index.json').read_text());zb=b''.join(base64.b64decode((B/s).read_bytes()) for s in idx['parts']);assert sha(zb)==idx['compressed_sha256'];db=gzip.decompress(zb);assert sha(db)==idx['payload_sha256'];EV=json.loads(db);assert len(EV)==494 and {k:sha(v.encode()) for k,v in EV.items()}==idx['files']
for f,src,n,h,s in json.loads((D/'UPSTREAM.json').read_text())['files']:
 p=(D/f).read_bytes();assert (len(p),blob(p),sha(p))==(n,h,s)
if (D/'MANIFEST.json').exists():
 for f,n,h,s in json.loads((D/'MANIFEST.json').read_text())['files']:
  p=(D/f).read_bytes();assert (len(p),blob(p),sha(p))==(n,h,s),f
T=tempfile.TemporaryDirectory();P=Path(T.name);S=P/'src';U=P/'up';W=P/'work';W.mkdir();(W/'sites').mkdir();(W/'pruned').mkdir();(W/'big').mkdir();shutil.copytree(D/'src',S);shutil.copytree(D/'up',U)
def run(*a,inp=None,out=None,err=None,env=None):
 cmd=list(map(str,a));subprocess.run(cmd,cwd=P,input=None if inp is None else inp.read_bytes(),stdout=subprocess.DEVNULL if out is None else out.open('wb'),stderr=None if err is None else err.open('wb'),check=True,env={**os.environ,'UP':str(U),'PYTHONDONTWRITEBYTECODE':'1',**(env or {})})
def js(name,*args,**kw):run('node',S/(name+'.cjs'),*args,**kw)
def py(name,*args):run(sys.executable,S/(name+'.py'),*args)
def cc(name,file,inc=None):run('g++','-std=c++17','-O3','-DR36_MEMORY_BOUND',*(['-march=native'] if not os.getenv('PORTABLE') else []),*(['-I'+str(inc)] if inc else []),file,'-o',W/name)
def get(k):return EV[k].encode()
def restore(k):
 f=W/k;f.parent.mkdir(parents=True,exist_ok=True);f.write_bytes(get(k))
def same(k,where=None):assert (where or W/k).read_bytes()==get(k),k
def record(k,where=None):assert (where or W/k).read_bytes()==(B/k).read_bytes(),k
def par(fn,seq,n=3):
 with ThreadPoolExecutor(n) as ex:list(ex.map(fn,seq))
js('inputs'); print('manifest, predecessor and packed evidence pass',len(EV),flush=True)
if 'sites' in M:
 cc('site',S/'site.cpp',U/'kernel');js('small');same('prices-pre.json');run(sys.executable,S/'prune.py',U/'kernel/exact.hpp',W/'pruned/exact.hpp');shutil.copy(U/'kernel/game.hpp',W/'pruned/game.hpp')
 pre=(S/'site.cpp').read_text().replace('<<a.p<<endl;','<<a.p<<endl;cerr<<freshDistinct<<" "<<freshDominated<<" "<<paidDominated<<endl;');(W/'pruned/site.cpp').write_text(pre);cc('site-pruned',W/'pruned/site.cpp');par(lambda j:js('run-pruned',j,3),range(3))
 for k in EV:
  if k.startswith(('pruned/','sites/')):same(k)
 cc('wide',S/'wide.cpp');run(W/'wide',inp=W/'wide.in',out=W/'wide.out');same('wide.out');print('429 b5 cases, original/pruned 151 matching exact gates, separate width-six case pass',flush=True)
else:
 for k in ['prices-pre.json','wide.out']:restore(k)
if 'family' in M:
 cc('red',S/'redfamily.cpp');cc('all6',S/'all6.cpp');cc('child',U/'kernel/child.cpp',U/'kernel')
 # Only the fixed, read-only predecessor's 48-element allocation is enlarged.
 (W/'big/game.hpp').write_text((U/'kernel/game.hpp').read_text().replace('[48]','[52]').replace('array<int,48>,48','array<int,52>,52'));cc('shortcut',S/'shortcut.cpp',W/'big')
 def family(n):
  inp=W/f'red{n}.in';l=169 if n==48 else 178;t=173 if n==48 else 178
  for bin,floor,tag in [('red',l,'red'),('all6',t,'all')]:
   sp=('spell' if tag=='red' else 'allspell')+str(n)+'.tsv';run(W/bin,floor,W/sp,inp=inp,out=W/f'{tag}{n}.tsv',err=W/f'{tag}{n}.log');same(sp);same(f'{tag}{n}.tsv');same(f'{tag}{n}.log')
  run(W/'shortcut',W/f'red{n}.tsv',inp=inp,out=W/f'short{n}.tsv',err=W/f'short{n}.log');same(f'short{n}.tsv')
  had={l.split()[0] for l in (W/f'short{n}.tsv').read_text().splitlines()};need={x for l in (W/f'all{n}.tsv').read_text().splitlines() for x in l.split()[2:]}-had
  (W/f'miss{n}.tsv').write_text(''.join(f'0 0 {x}\n' for x in sorted(need,key=int)))
  run(W/'shortcut',W/f'miss{n}.tsv',inp=inp,out=W/f'add{n}.tsv',err=W/f'add{n}.log');same(f'add{n}.tsv')
 par(family,[48,49],2);py('refine')
 for k in EV:
  if k.startswith(('ref48/','ref49/')):same(k)
 print('16 million six-wide physical queries, caps, witnesses and 12 residual exact returns pass',flush=True)
else:
 for k in EV:
  if k.startswith(('short','add','ref48/','ref49/','all48.tsv','all49.tsv','allspell')):restore(k)
py('results');record('family.json')
if 'aliases' in M:
 cc('aliases',S/'aliases.cpp',U/'kernel');run(W/'aliases',54,5,4,5,inp=W/'alias.in',out=W/'alias-focus.txt',err=W/'alias-focus.log');same('alias-focus.txt')
 cc('cover',S/'cover.cpp');run(W/'cover',inp=W/'cover.in',out=W/'cover.out');same('cover.out');print('799 common two-stock comparisons and complete 817-label recourse pass',flush=True)
else:
 for k in ['alias-focus.txt','cover.out']:restore(k)
js('topology');js('ledger');record('ledger.json')
for n in [1507,817,865]:assert (W/f'installed-{n}.json').read_bytes()==(D/f'plans/installed-{n}.json').read_bytes()
if 'topology' in M:cc('topscan',S/'topscan.cpp')
for stage in ['original','patched','final']:
 js('topology',env={'ORIGINAL':'1'} if stage=='original' else {'FINAL':'1'} if stage=='final' else {})
 if 'topology' in M:
  run(W/'topscan',0,9999,5,inp=W/'nodes.in',out=W/'scan0.out');same(stage+'-scan.tsv',W/'scan0.out')
 else:(W/'scan0.out').write_bytes(get(stage+'-scan.tsv'))
 js('retime',out=W/'retime.log');same(stage+'-retime.log',W/'retime.log');same(stage+'-retiming.json',W/'retiming.json')
js('check');record('check.json');print('full-world ledger, 5,355 literal child witnesses, all 3 topology envelopes and comparison checks pass; R38 +25',flush=True)
