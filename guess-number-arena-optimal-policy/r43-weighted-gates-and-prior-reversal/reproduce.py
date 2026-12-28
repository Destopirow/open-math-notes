#!/usr/bin/env python3
"""Self-contained native build and range replay (no downloads or remote processes)."""
import os,sys,pathlib as P,subprocess as S,concurrent.futures as CF,json,shutil,hashlib
D=P.Path(__file__).resolve().parent;os.chdir(D);W=P.Path('work');W.mkdir(exist_ok=True);(W/'tilt').mkdir(exist_ok=True)
def run(args,src=None,dst=None):
 with open(W/src if src else os.devnull,'rb') as i,open(W/dst if dst else os.devnull,'wb') as o,open(W/(dst+'.log') if dst else os.devnull,'wb') as e:
  p=S.run([str(v)for v in args],stdin=i,stdout=o,stderr=e)
 if p.returncode:raise RuntimeError((args,p.returncode,W/(dst+'.log') if dst else None))
def pool(fn,items,n=None):
 with CF.ThreadPoolExecutor(max_workers=n or int(os.getenv('JOBS','3')))as x:list(x.map(fn,items))
def gen():
 run(['node','src/prep.cjs'],dst='prep.out');return sorted(W.glob('h*-*.in'))
def allrun():
 hs=gen()
 names=['bridge','local0','localbank','smallall','seam','local','tiltsolve','paygate','gg','join','highgreen','widths','ranks','short6','tightfresh','project','gatedall']
 def build(n):run(['g++','-std=c++17','-O3']+([]if os.getenv('PORTABLE')=='1'else['-march=native'])+[('up/'if n=='widths'else'src/')+n+'.cpp','-o',W/n])
 pool(build,names);print('built',flush=True)
 def q(n,*args,src=None,dst=None):run([W/n,*args],src,dst)
 full={'h11-106527438','h11-206517438','h20-806123457','h20-806142735'};exact={'h11-206518437','h20-806147523'}
 def leaf(h):
  n=h.stem;cut=1 if n in exact else 9;k='-exact'if n in exact else '';root=W/(n+k);z=root.as_posix();q('seam'if k else'localbank',cut,z+'.bank',src=h.name,dst=n+('.seam'if k else'.banklog'))
  if k:shutil.copy(W/(n+'.words'),W/(n+k+'.words'))
  q('smallall'if k else 'local0' if n in full else'local',z,cut,src=h.name,dst=n+('.exact'if k else'.full'if n in full else'.sol'))
  return n
 def prices(y):
  r=W/f'rank{y}.txt';s=f's{y}.in';th=356 if y==11 else 305;t0=380 if y==11 else 330
  for w in (5,6,7,8,9):
   for fam,n,cut in [('b','join',12),('z','highgreen',12)]+([]if w==7 else[('p','paygate',th),('gp','gg',th)]):
    tag=f'{fam}{y}-{w}';q(n,w,r,cut,W/(tag+'.bin'),src=s,dst=tag+'.out')
  q('bridge',y,dst=f'bridge{y}.out')
  q('project',r,y,th,8,src=s,dst=f'project{y}.out')
  q('ranks',r,y,src=s,dst=f'boot{y}.txt')
  for w in (1,2,3,4,7):q('widths',w,180,W/f'boot{y}.txt',t0,src=s,dst=f'g{y}-{w}.out')
  q('tightfresh',r,y,t0,8,src=s,dst=f'fresh{y}.out');q('gatedall',r,y,t0,W/f'fresh{y}.out',src=s,dst=f'res{y}.out');q('short6',r,y,t0,W/f'fresh{y}.out',src=s,dst=f'short{y}.out');print('whole',y,flush=True)
 def leaves():
  order=sorted(hs,key=lambda h:(h.stem not in full,-len(h.read_text()),h.stem));pool(leaf,order,2)
  run(['node','src/ledger.cjs'],dst='ledger.json')
  name='h20-806142735';lines=(W/(name+'.in')).read_text().splitlines();assert len(lines)==18
  def tilt(a):
   out,ix,d=a;f='tilt/'+out+'.in';(W/f).write_text(''.join(v.split()[0]+' '+('2'if i+1 in ix else'1')+'\n' for i,v in enumerate(lines)));q('tiltsolve',W/name,9,d,1,src=f,dst='tilt/'+out+'.sol')
  pool(tilt,[(str(i),[i],1)for i in range(1,19)]+[('half'+str(i),[i],2)for i in range(1,19)]+[('seam',[2,7],2),('both',[2,7],1)],2)
  print('all fixed parents and prior variants complete',flush=True)
 with CF.ThreadPoolExecutor(max_workers=3)as e:
  fs=[e.submit(leaves),e.submit(prices,11),e.submit(prices,20)]
  for f in fs:f.result()
 run([sys.executable,'src/sign.py'],dst='literal.json')
 run([sys.executable,'src/check.py'],dst='checks.json')
 from verification import checkfull
 checkfull()
 print('cold completed',flush=True)
if __name__=='__main__':
 if len(sys.argv)==2 and sys.argv[1]=='all':allrun()
 elif len(sys.argv)==2 and sys.argv[1]=='verify':
  import verification
  verification.verify()
 else:raise SystemExit('use: python3 reproduce.py {all|verify}')
