"""Rebuild only the author programs in a new working directory. No network and no contestant code."""
import os,hashlib,sys,tempfile,shutil,subprocess
from pathlib import Path
base=Path(__file__).resolve().parent
def manifests():
 for l in (base/'MANIFEST.sha256').read_text().splitlines():
  d,p=l.split('  ',1)
  assert Path(p).name==p and hashlib.sha256((base/p).read_bytes()).hexdigest()==d,p
def run():
 if (base/'MANIFEST.sha256').exists():manifests()
 os.environ.update(DOTNET_PROCESSOR_COUNT='1',DOTNET_TieredCompilation='0',PYTHONDONTWRITEBYTECODE='1',PYTHONUTF8='1')
 if not __debug__:raise RuntimeError("Enable Python assertions")
 full='full' in sys.argv
 root=Path(tempfile.mkdtemp(prefix='recheck-',dir=Path.cwd()))
 print('scratch',root,flush=True)
 for f in base.iterdir():
  if f.is_file()and f.suffix in ('.cs','.ps1','.py','.txt','.out','.json','.jsonl') and not f.name.endswith('.runtimeconfig.json'):
   shutil.copyfile(f,root/f.name)
 def equal(fn):
  a=(root/fn).read_text(encoding='utf8').splitlines()
  b=(base/fn).read_text(encoding='utf8').splitlines()
  if a!=b:raise RuntimeError((fn,len(a),len(b),next(((i,x,y) for i,(x,y)in enumerate(zip(a,b))if x!=y),None)))
 def cmd(*args,out=None):
  print('>',*args,flush=True)
  if out:
   with (root/out).open('wb')as stream:subprocess.run(args,cwd=root,stdout=stream,check=True)
  else:subprocess.run(args,cwd=root,check=True)
  if out and (base/out).is_file():equal(out)
 def compile(name):cmd('pwsh','-NoProfile','-File','./build.ps1',name)
 def py(*a,**kw):cmd(sys.executable,*a,**kw)
 def dot(k,*x,out):cmd('dotnet',k+'.dll',*x,out=out)
 for name in ['Deck','Column','Hall','Paid','Long']:compile(name)
 def solve(prefix,limit='125000',floor='8'):
  a=prefix+'needs.txt';b=prefix+'column.txt';c=prefix+'hall.txt'
  dot('Column',a,out=b);dot('Hall',a,b,limit,floor,out=c)
 if full:
  dot('Deck','roots.txt','priority.txt',out='deck.txt')
  py('jobs.py');equal('needs.txt');solve('')
  py('selection.py')
  for s in ('leaders','more','small'):equal(s+'.txt')
  py('extend.py','roots');equal('deep-roots.txt');equal('deep-priority.txt')
  dot('Deck','deep-roots.txt','deep-priority.txt',out='deep-deck.txt')
  py('extend.py');equal('deep-needs.txt');solve('deep-')
 else:
  # J lines, subposteriors and paid witnesses are recomputed for the first three.
  dot('Deck','leaders.txt','priority.txt',out='preview.txt')
  assert (root/'deck.txt').read_text().startswith((root/'preview.txt').read_text()+'J 9218 ')
  F=[l for l in (root/'needs.txt').read_text().splitlines() if int(l.split()[1]) in [9398,9176,9215]]
  (root/'top-needs.txt').write_text('\n'.join(F)+'\n');solve('top-')
  for n in ['column.txt','hall.txt']:
   assert (root/n).read_text().startswith((root/('top-'+n)).read_text())
 A=[]
 for l in (root/'leaders.txt').read_text().splitlines():
  v=l.split();v[1]=str(int(v[1])-1);A.append(' '.join(v))
 (root/'attain.txt').write_text('\n'.join(A)+'\n');equal('attain.txt')
 dot('Paid','attain.txt',out='attain.out')
 if full:
  for f in ['leaders','more','small']:dot('Paid',f+'.txt',out=f+'.out')
  py('green.py');equal('gset.txt');dot('Paid','gset.txt','green',out='gset.out')
  py('tail.py');equal('tail-needs.txt');solve('tail-',floor='0')
  dot('Hall','tail-needs.txt','tail-column.txt','35000000','0','2',out='extra9972.txt')
  py('finish.py','make');equal('cells.txt')
  for t in ['red','green']:dot('Paid','cells.txt',t,'single',out=t[0]+'cell.out')
  py('finish.py');equal('fresh.jsonl');py('witness.py','gset.out');equal('policies.jsonl')
  py('diameter.py');equal('diameter.txt')
 dot('Long',out='long.txt')
 py('witness.py','cells');equal('examples.json')
 py('core.py',out='core.txt');py('ledger.py');equal('ledger.jsonl');equal('summary.json')
 py('audit.py','boards','columns')
 print('PASS',('all solver tables' if full else 'three leaders and named checks'),root)
if __name__=='__main__':run()
