#!/usr/bin/env python3
"""R39 self-contained numerical and literal certificate; no network or arena entries."""
from pathlib import Path
import json,hashlib,sys,os,subprocess as sp,base64,gzip,concurrent.futures
D=Path(__file__).resolve().parent;os.chdir(D);W=D/'work';W.mkdir(exist_ok=True);arg=sys.argv[1] if len(sys.argv)>1 else 'verify'
H=lambda b:hashlib.sha256(b).hexdigest()
if (D/'MANIFEST.json').exists():
 for p,h in json.loads((D/'MANIFEST.json').read_text())['files'].items():assert H((D/p).read_bytes())==h,p
for p,h in json.loads((D/'UPSTREAM.json').read_text())['pins'].items():assert H((D/p).read_bytes())==h['sha256'],p
idx=json.loads((D/'records/evidence-index.json').read_text());raw=b''.join(base64.b64decode((D/'records'/f).read_bytes()) for f in idx['chunks']);assert H(raw)==idx['compressed'];data=json.loads(gzip.decompress(raw));assert len(data)==len(idx['hashes'])
for f,s in data.items():
 assert H(s.encode())==idx['hashes'][f]
 if arg=='verify' or not (W/f).exists():(W/f).write_text(s)
sp.run(['node','src/states.cjs'],check=True)
def check(f):assert (W/f).read_text()==data[f],f
def cmd(source,ins,args,out,log=None,cut=None):
 env={**os.environ};env.pop('R39_CUTS',None)
 if cut:env['R39_CUTS']=str(W/cut)
 with (W/ins).open() as i,(W/out).open('w') as o,open(W/(log or (out+'.stderr')),'w') as e:
  sp.run([str(W/('run-'+source)),*map(str,args)],stdin=i,stdout=o,stderr=e,check=True,env=env)
 check(out)
 if log:check(log)
def compile(name):sp.run(['g++','-O3','-std=c++17',*([] if os.environ.get('PORTABLE') else ['-march=native']),'src/'+name+'.cpp','-o',W/('run-'+name)],check=True)
def pool(f,xs):
 with concurrent.futures.ThreadPoolExecutor(max_workers=int(os.environ.get('JOBS','3'))) as ex:list(ex.map(f,xs))
def sources(*names):pool(compile,names)
def ins(n):return 'S817-1_'+('11' if n==48 else '21')+'.in'
sets=[545357767622527,505775349006334]
def factor():
 sources('factor','red9','paidrank')
 for m in sets:
  rows=(W/ins(49)).read_text().splitlines(True);(W/f'C{m}.in').write_text(''.join(t for j,t in enumerate(rows) if m>>j&1));cmd('factor',f'C{m}.in',[20,78],f'factor{m}.out')
 cmd('factor','S817-2_12.in',[27,94],'factor28.out');cmd('red9',ins(49),[],'red49.out');cmd('paidrank',ins(48),[],'pr48')
def short():
 sources('gate')
 (W/'cuts49').write_text(''.join(f'{m} 5 78\n' for m in sets));check('cuts49')
 pool(lambda n:cmd('gate',ins(n),[171 if n==48 else 177],f'short{n}.tsv',f'short{n}.log','cuts49' if n==49 else None),[48,49])
def siblings():
 sources('siblings');(W/'cuts28').write_text('268435455 6 94\n');check('cuts28')
 ss=[v for v in json.loads((W/'states.json').read_text()) if v[0]==817 and v[4]==928 and v[3]*5>v[5] and v[2]<48]
 def one(s):
  tag='817-'+'_'.join(map(str,s[1]));n=s[2];cmd('siblings','S'+tag+'.in',[],('b6c28' if n==28 else 'b6-'+tag)+'.out',None,'cuts28' if n==28 else None)
 pool(one,ss)
def seven():
 sources('seven','seven-price')
 def one(v):
  y,f=v;z='7-'+str(y);i='B7-'+str(y)+'.in';cmd('seven',i,[f],z+'.tsv',z+'.log');cmd('seven-price',i,[f,W/(z+'.tsv')],z+'.prices',z+'.p.log')
 pool(one,[(3,196),(21,192),(10,218)])
def menus():
 sources('menu')
 def one(n):
  f=f'menu{n}';cmd('menu',ins(n),[10163 if n==48 else 10825,W/(f+'.words')],f+'.out',f+'.log');check(f+'.words')
 pool(one,[48,49])
lanes=dict(factor=factor,short=short,siblings=siblings,seven=seven,menus=menus)
if arg=='all':
 for lane in lanes.values():lane()
elif arg!='verify':lanes[arg]()
sp.run(['node','src/literal.cjs'],check=True);assert (W/'installed-817.json').read_bytes()==(D/'plans/installed-817.json').read_bytes();assert (W/'ledger.json').read_bytes()==(D/'records/ledger.json').read_bytes();print('PASS',arg)
