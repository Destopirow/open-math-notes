#!/usr/bin/env python3
"""No network. Run 'verify' for literal witnesses or 'all' for a cold complete run in a clean extracted checkout."""
import concurrent.futures as CF, pathlib,hashlib,base64,zlib,json,sys,os,subprocess as S,shutil
from pathlib import Path
root=Path(__file__).resolve().parent;os.chdir(root);W=Path('work');O=Path('output');C=Path('cert');W.mkdir(exist_ok=True);O.mkdir(exist_ok=True)
def cmd(argv,inp=None,out=None):
 argv=list(map(str,argv))
 with open(inp or os.devnull,'rb')as f:
  if not out:S.run(argv,stdin=f,check=True);return
  with open(out,'wb')as o,open(str(out)+'.log','wb')as e:S.run(argv,stdin=f,stdout=o,stderr=e,check=True)
def stage(name,*args):cmd([sys.executable,'-u','src45/'+name+'.py',*args])
def q(name,*args,inp=None,out=None):cmd([W/name,*args],inp,out)
def prep():cmd(['node','src45/prep.cjs'])
def build():
 def one(n):
  d='src45'if n in ('menu','unionupper','spell')else'src';cmd(['g++','-O3','-std=c++17','-Isrc']+([]if os.getenv('PORTABLE')else['-march=native'])+[d+'/'+n+'.cpp','-o',W/n],out=W/(n+'.build'))
 with CF.ThreadPoolExecutor(int(os.getenv('JOBS',2)))as ex:list(ex.map(one,'local local0 localbank menu probe join highgreen indexed fastshort unionupper spell'.split()))
 cmd([sys.executable,'src/slice.py'],out=W/'slice.build')
def high():
 for w in [5,6,7,8,9]:
  for n,k in [('join','b'),('highgreen','z')]:q(n,w,W/'rank20.txt',12,W/f'{k}20-{w}.bin',inp=W/'s20.in',out=W/f'{k}20-{w}.out')
def native():
 stage('witness','7-7345134-2','7-6345125-2');stage('ledger');cmd(['node','src45/graft.cjs']);q('spell',6345125,inp=W/'s20.in',out=O/'spell.txt')
def rate():
 stage('union')
 for q0 in [6345125,7345134]:stage('distortion',q0,3);stage('frontier',q0)
def gates():
 d=zlib.decompress(base64.b64decode(Path('inputs/r44-gate20.deflate').read_bytes()));pin=json.loads(Path('records/receipts.json').read_text())['output/gate20.txt'];assert len(d)==pin['bytes'] and hashlib.sha256(d).hexdigest()==pin['sha256']
 rows=[x+'\n'for x in d.decode().splitlines()if x.startswith('survivor ')]
 for big,prog,tag in [(True,'indexed','seven'),(False,'fastshort','short')]:
  p=W/('r45-'+tag+'.in');p.write_text(''.join(x for x in rows if (x.split()[1]=='7')==big));q(prog,W/'rank20.txt',20,309,p,inp=W/'s20.in',out=O/('r45-'+tag+'.txt'))
 rows=[s.split()for s in (O/'r45-short.txt').read_text().splitlines()if s.startswith('short ')and int(s.split()[5])>=311]
 p=O/'r45-deep.in';p.write_text(''.join(' '.join(a[1:4]+a[5:6])+'\n'for a in rows));q('slice',W/'rank20.txt',20,5,p,inp=W/'s20.in',out=O/'r45-deep.txt');stage('passwide');stage('gate-summary')
def verify(full):
 prep();stage('verify',*(['full']if full else[]))
if __name__=='__main__':
 s=sys.argv[1] if len(sys.argv)>1 else'verify'
 if s=='all':
  prep();build();high();native()
  with CF.ThreadPoolExecutor(2)as ex:
   tasks=[ex.submit(f)for f in [gates,rate]]
   for t in tasks:t.result()
  verify(True)
 elif s in ('verify','checkfull'):verify(s=='checkfull')
 elif s=='setup':prep();build();high()
 elif s in ('native','rate','gates'):globals()[s]()
 else:raise SystemExit('Expected verify, all, setup, native, rate, gates, or checkfull')
 print('OK',s,flush=True)
