#!/usr/bin/env python3
"""No network, no package installation; run from this directory or by path."""
import os,pathlib as P,hashlib as H,json,gzip,base64,subprocess as S,concurrent.futures as cf,sys,shutil
D=P.Path(__file__).resolve().parent;os.chdir(D);wk=P.Path('work');wk.mkdir(exist_ok=True);sha=lambda x:H.sha256(x).hexdigest();get=lambda p:json.loads(P.Path(p).read_text());jobs=int(os.getenv('JOBS','3'));ys=[11,20,21];ws=[1,2,3,4,7];gcut={11:423,20:361,21:225};pcut={11:422,20:358,21:219}
sub=os.environ.copy();sub.pop('R39_CUTS',None)
def call(cmd,ip=None,of=None,err=None):
 p=S.run(cmd,stdin=(wk/ip).open('rb') if ip else S.DEVNULL,stdout=S.PIPE,stderr=S.PIPE,env=sub)
 if p.returncode:raise RuntimeError((cmd,p.returncode,p.stderr.decode()[-1400:]))
 if of:(wk/of).write_bytes(p.stdout)
 if err:(wk/err).write_bytes(p.stderr)
def parallel(fs):
 with cf.ThreadPoolExecutor(jobs) as e: list(e.map(lambda f:f(),fs))
def manifest():
 for name,dig in get('MANIFEST.json')['files'].items():assert sha(P.Path(name).read_bytes())==dig,name
 pins=get('UPSTREAM.json')['pins']
 for name,p in pins.items():
  a=P.Path(name).read_bytes();assert sha(a)==p['sha256'] and H.sha1(b'blob '+str(len(a)).encode()+b'\0'+a).hexdigest()==p['blob'],name
 return len(pins)
def stored():
 idx=get('records/evidence.json');gz=b''.join(base64.b64decode(P.Path(p).read_bytes()) for p in idx['chunks']);assert sha(gz)==idx['gzip'];a=gzip.decompress(gz);assert sha(a)==idx['uncompressed'];ms=json.loads(a)
 for p,s in ms.items():assert sha(s.encode())==idx['files'][p]
 return ms
def compare(b):assert (wk/b).read_bytes()==P.Path('records',b).read_bytes(),b
def quick():
 for script,out in [('src/bounds.py','bounds.json'),('src/cylinder.py','cylinder.json'),('src/install.cjs','focus.json'),('src/ledger.cjs','ledger.json')]:
  call([sys.executable if script.endswith('.py') else 'node',script],of=out);compare(out)
 assert (wk/'installed-1507.json').read_bytes()==P.Path('plans/installed-1507.json').read_bytes()
 bd=get('records/bounds.json');led=get('records/ledger.json');focus=get('records/focus.json')
 for v,b in zip(led['summary'],bd):
  y=v['y'];assert y==b['y'] and v['lower']<=b['allUpper'] and v['lower']>v['symmetricQueryCap']>=v['strictValue']
  rates=''.join(x+'\n' for x in (wk/f'p{y}.out').read_text().splitlines() if x.startswith('rate '));assert rates==(wk/f'sh{y}.out').read_text()
 assert [s['allUpper'] for s in bd]==[435,363,231] and focus['exactFixedHead']==221 and led['delta']==11
 print('physical local intervals',[(z['y'],z['lower'],b['allUpper']) for z,b in zip(led['summary'],bd)],'signed four parents',led['after'],'global',led['global'],'fixed b4',led['fixed4'],flush=True)
def compile_one(name):call(['g++','-O3','-std=c++17']+([] if os.getenv('PORTABLE')=='1' else ['-march=native'])+['src/'+name+'.cpp','-o','work/'+name])
def main():
 mode=sys.argv[1] if len(sys.argv)>1 else 'verify';assert mode in ('verify','all')
 n=manifest();ev=stored()
 for p,s in ev.items():(wk/p).write_text(s)
 call(['node','src/prep.cjs'],of='prep.out');call(['node','src/focus.cjs'],of='focus-init.out')
 print(f'{n} predecessor pins, {len(ev)} lossless receipts verified',flush=True)
 if mode=='all':
  parallel([lambda z=z:compile_one(z) for z in ['eq','shape','spot','widths','multi','heads','paid','focus']]);print('built 8 programs',flush=True)
  tasks=[]
  def exe(z,y,args,out,err=None):call(['work/'+z]+list(map(str,args)),f's{y}.in',out,err)
  for y in ys:
   for w in ws:tasks.append(lambda y=y,w=w:exe('widths',y,[w,180,f'work/rank{y}.txt',gcut[y]],f'g{y}-{w}.out'))
  parallel(tasks);print('15 exhaustive fresh-price censuses complete',flush=True)
  tasks=[]
  for y in ys:
   f=f'work/rank{y}.txt'
   for prog,args,to in [('eq',[],f'e{y}.out'),('shape',[f],f'sh{y}.out'),('multi',[f,y,8],f'mu{y}.out'),('heads',[f,y,8],f'hd{y}.out'),('paid',[f,pcut[y]],f'p{y}.out')]:
    tasks.append(lambda y=y,prog=prog,args=args,to=to:exe(prog,y,args,to))
  parallel(tasks);print('deep and paid bounds complete',flush=True)
  call(['work/focus'],'focus.in','focus.out','focus.log');print('16-name exact frontier complete',flush=True)
  call(['node','src/spot.cjs'],of='spot.json');compare('spot.json')
  for p,s in ev.items():assert (wk/p).read_bytes()==s.encode(),p
  print('all outputs match, literal spot checks',get('records/spot.json'),flush=True)
 quick()
if __name__=='__main__':main()
