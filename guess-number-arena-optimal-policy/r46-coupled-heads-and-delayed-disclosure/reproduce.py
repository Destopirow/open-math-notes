"""From an empty work/ under this directory: python3 reproduce.py all. No network, no game client."""
from pathlib import Path
import hashlib,os,sys,json,subprocess as S,shutil
D=Path(__file__).resolve().parent;os.chdir(D);W=Path('work');W.mkdir(exist_ok=True)
def H(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rd(p):return json.loads(Path(p).read_text())
def run(args,stdin=None,stdout=None,stderr=None):
 fi=open(stdin,'rb')if stdin else None;fo=open(stdout,'wb')if stdout else None;fe=open(stderr,'wb')if stderr else None
 try:S.run(list(map(str,args)),stdin=fi,stdout=fo,stderr=fe,check=True)
 finally:
  for f in [fi,fo,fe]:
   if f:f.close()
def compile():
 for f,t in [('bank','bank'),('gate','jserver'),('seed','seed'),('couple','couple'),('spells','spells'),('union','union')]:
  run(['g++','-O3','-std=c++17',*(['-march=native']if not os.getenv('PORTABLE')else []),'src/'+f+'.cpp','-o',W/t])
 run([sys.executable,'src/mkoption.py']);run(['g++','-O3','-std=c++17',*(['-march=native']if not os.getenv('PORTABLE')else []),'work/option-src/option.cpp','-o',W/'option'])
def native():
 run(['node','src/trace.cjs'],stdout=W/'trace.json');run(['node','src/groups.cjs'])
 (W/'j.in').write_bytes((W/'41.in').read_bytes()+(W/'32.in').read_bytes())
 for y,g in [('41',131),('32',152),('40',228),('j',266)]:
  p=W/(y+'.bank');s=W/(y+'.in');print('physical',y,flush=True);run([W/'bank',p],s,stderr=W/(y+'.banklog'));run([W/'seed',5],s,W/(y+'.seed'));run([W/'jserver',p,g],s,W/(y+'.gate'),W/(y+'.glog'))
  if y in ('41','32'):run([W/'jserver',p,'caps',W/(y+'.caps')],s)
 run(['node','src/ledger.cjs'],stdout=W/'ledger.log')
def delayed():
 a=W/'41.bank.idx';b=W/'32.bank.idx';run([W/'couple',a,b],stdout=W/'joint.txt',stderr=W/'joint.log')
 run([sys.executable,'src/front.py'],stdout=W/'front.log')
 rows=rd(W/'front.json')['front'];(W/'front-keys.txt').write_text(''.join('%d %d %d\n'%tuple(r[1][:3])for r in rows))
 run([W/'spells',a,b],W/'front-keys.txt',W/'spells.txt')
 G=rd(W/'groups.json')
 for r in range(1,6):
  p=W/f'u{r}.bank';s=W/f'u{r}.in';run([W/'bank',p],s,stderr=W/f'u{r}.banklog');run([W/'union',p,len(G[str(r)]['41'])],s,W/f'u{r}.price')
 run([sys.executable,'src/stats.py'])
def option():
 G=rd(W/'groups.json')
 for nm,na,b,F,f in [('j',24,7,126,266)]+[(f'u{r}',len(G[str(r)]['41']),6,94,v)for r,v in enumerate([20,86,76,61,10],1)]:
  run([W/'option',W/(nm+'.bank'),na,b,F,f],W/(nm+'.in'),W/(nm+'.option'),W/(nm+'.optlog'))
 run([sys.executable,'src/literal.py'])
def check():
 rec=rd('cert/receipts.json')
 for f,d in rec.items():assert H(W/f)==d,f
 for f in Path('cert').iterdir():
  if f.name not in ['receipts.json','AUTHOR.txt']:assert f.read_bytes()==(W/f.name).read_bytes(),f
 print('cold receipts',len(rec),'verified',flush=True)
def manifest():
 m=rd('MANIFEST.json');files=m['files'];assert len({r[0]for r in files})==len(files)
 for f,n,g,h in files:
  b=Path(f).read_bytes();assert len(b)==n and H(f)==h and hashlib.sha1(b'blob '+str(n).encode()+b'\0'+b).hexdigest()==g,f
 for f,ref,rel,sha,h in rd('UPSTREAM.json')['files']:assert H(f)==h
if __name__=='__main__':
 cmd=sys.argv[1]if len(sys.argv)>1 else'all'
 if Path('MANIFEST.json').exists():manifest()
 if cmd=='all':compile();native();delayed();option();check()
 elif cmd=='build':compile()
 elif cmd=='native':native()
 elif cmd=='delayed':delayed()
 elif cmd=='option':option()
 elif cmd=='check':check()
 elif cmd=='verify':
  # Offline witness-only path: no exhaustive claims derive from this shortcut.
  for f in Path('cert').iterdir():
   if f.name not in ['receipts.json','AUTHOR.txt']:shutil.copyfile(f,W/f.name)
  run(['node','src/trace.cjs'],stdout=W/'trace.json');run(['node','src/groups.cjs']);(W/'j.in').write_bytes((W/'41.in').read_bytes()+(W/'32.in').read_bytes());run(['node','src/ledger.cjs']);run([sys.executable,'src/stats.py']);run([sys.executable,'src/literal.py'])
 else:raise SystemExit('all | build | native | delayed | check | verify')
