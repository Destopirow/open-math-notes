#!/usr/bin/env python3
"""Cold, offline author certificate replay. C++17 compiler, Python 3, NodeJS. No nonstandard Python modules."""
from pathlib import Path
import subprocess,sys,json,hashlib
from collections import Counter
D=Path(__file__).resolve().parent
import os
os.chdir(D);W=Path('work');W.mkdir(exist_ok=True)
def run(a,stdin=None,out=None):
 print('+',' '.join(map(str,a)),flush=True)
 with open(stdin,'rb') if stdin else open(os.devnull,'rb') as i:
  if out:
   with open(out,'wb') as f:subprocess.run(a,stdin=i,stdout=f,check=True)
  else:subprocess.run(a,stdin=i,check=True)
def eq(f,g=None):
 g=g or f;a=(W/f).read_bytes();b=(Path('cert')/g).read_bytes();assert a==b,(f,g)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
mode=sys.argv[1] if len(sys.argv)>1 else 'all';assert mode in ('verify','all')
if Path('MANIFEST.json').exists():
 manifest=json.load(open('MANIFEST.json'));assert all(sha(Path(p))==s for p,s in manifest['sha256'].items())
for p in json.load(open('UPSTREAM.json'))['files']:
 u=Path(p['local']).read_bytes();assert hashlib.sha1(b'blob '+str(len(u)).encode()+b'\0'+u).hexdigest()==p['blob'] and hashlib.sha256(u).hexdigest()==p['sha256']
run(['node','src/prepare.cjs']);run(['node','src/ledger.cjs']);eq('ledger.json')
run(['python3','src/literal.py']);run(['python3','src/other.py']);eq('other.json');run(['python3','src/short.py']);eq('short.json')
if mode=='all':
 for f in ['green','shell','repair']:run(['g++','-O3','-std=c++17','src/'+f+'.cpp','-o','work/'+f])
 for name,limit,width in [('green860',860,7),('rigid210',210,9)]:
  run(['work/green',str(limit),str(width)],'work/world.txt','work/'+name+'.txt');eq(name+'.txt')
 run(['work/shell'],'work/world.txt','work/shell.txt');eq('shell.txt')
 run(['python3','src/native_bound.py']);eq('native-bound.json')
 run(['python3','src/hints.py']);eq('hints.json')
 run(['python3','src/repair_input.py'],out='work/rep.in');run(['work/repair'],'work/rep.in','work/repair.txt')
 lines=(W/'repair.txt').read_text().splitlines();assert sum(x.startswith('first ') for x in lines)==8191
 (W/'repair-summary.txt').write_text(''.join(x+'\n' for x in lines if not x.startswith('first ')));eq('repair-summary.txt')
 run(['python3','src/random_repair.py']);eq('random.json')
print('R49',mode,'passed')
