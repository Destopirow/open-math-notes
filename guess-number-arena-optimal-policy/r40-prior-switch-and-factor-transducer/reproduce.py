#!/usr/bin/env python3
"""Offline finite certificate, no network, no contest entry."""
import os,sys,json,gzip,base64,hashlib,subprocess as sp,concurrent.futures as cf
from pathlib import Path
os.environ.pop('R39_CUTS',None)  # no external cut file participates
D=Path(__file__).resolve().parent;os.chdir(D);W=D/'work';W.mkdir(exist_ok=True);cmd=sys.argv[1]if len(sys.argv)>1 else 'verify'
def sha(b):return hashlib.sha256(b).hexdigest()
if (D/'MANIFEST.json').exists():
 for f,h in json.loads((D/'MANIFEST.json').read_text())['files'].items():assert sha((D/f).read_bytes())==h,f
for f,a in json.loads((D/'UPSTREAM.json').read_text())['pins'].items():assert sha((D/f).read_bytes())==a['sha256'],f
E={}
if (D/'records/evidence.json').exists():
 I=json.loads((D/'records/evidence.json').read_text());z=b''.join(base64.b64decode((D/'records'/s).read_bytes())for s in I['pieces']);assert sha(z)==I['compressed'];E=json.loads(gzip.decompress(z))
 assert {s:sha(t.encode())for s,t in E.items()}==I['hashes']
 for f,s in E.items():
  if not (W/f).exists() or cmd=='verify':(W/f).write_text(s)
sp.run(['node','src/states.cjs'],check=True)
def check(f):
 if E:assert (W/f).read_text()==E[f],f
def cc(src):
 sp.run(['g++','-O3','-std=c++17',*([] if os.getenv('PORTABLE')else ['-march=native']),'src/'+src+'.cpp','-o',W/src],check=True)
def pool(fn,xs,lim=3):
 with cf.ThreadPoolExecutor(max_workers=min(lim,int(os.getenv('JOBS','3'))))as ex:list(ex.map(fn,xs))
def run(src,args,ins,stem):
 with (W/ins).open()as i,(W/(stem+'.out')).open('w')as o,(W/(stem+'.log')).open('w')as err:sp.run([W/src,*map(str,args)],stdin=i,stdout=o,stderr=err,check=True)
 check(stem+'.out');check(stem+'.log')
def seven():
 cc('free')
 def test(t):y,f,z=t;run('free',[f],f'B7-{y}.in',z)
 pool(test,[(3,190,'s3'),(21,185,'s21'),(10,218,'a10')])
def mixed():
 cc('m864');rows=json.loads((W/'states.json').read_text())
 def one(v):
  n,p,_,_,_,v0,_=v;s=str(n)+'-'+'_'.join(map(str,p));run('m864',[v0+1],'S'+s+'.in','m'+s)
 pool(one,[v for v in rows if v[4]==864 and v[2]<61 and v[3]*5>v[5] and v[0]in [1507,817]])
four=['11_12','11_22','11_31','11_32'];floors=[179,186,146,118]
def paid():
 pool(cc,['paycert','testdfa'],2)
 def one(s):run('testdfa',[],'S1507-'+s+'.in','test'+s)
 pool(one,four)
 for s in four:run('paycert',[D/('inputs/t'+s)],'S1507-'+s+'.in','p'+s)
def tight():
 cc('tight')
 def one(op):
  s,k=op;run('tight',[k,W/('p'+s+'.out')],'S1507-'+s+'.in','z'+s)
 pool(one,zip(four,floors))
def drift():
 cc('drift')
 def one(t):
  y,j=t;run('drift',[j],f'S817-1_{y}.in','d'+str(y))
 pool(one,[(11,4),(21,5)])
lanes=dict(seven=seven,mixed=mixed,paid=paid,tight=tight,drift=drift)
if cmd=='all':
 for s,fn in lanes.items():print('rebuild',s,flush=True);fn()
elif cmd!='verify':lanes[cmd]()
sp.run([sys.executable,'src/envelope.py'],check=True);sp.run(['node','src/literal.cjs'],check=True);sp.run([sys.executable,'src/assignment.py'],check=True)
for f in ['ledger','tilt']:
 if (D/f'records/{f}.json').exists():assert (W/f'{f}.json').read_bytes()==(D/f'records/{f}.json').read_bytes(),f
for n in [1507,817]:
 f=f'installed-{n}.json'
 if (D/'plans'/f).exists():assert (D/'plans'/f).read_bytes()==(W/f).read_bytes()
print('PASS',cmd,flush=True)
