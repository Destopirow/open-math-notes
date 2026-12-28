#!/usr/bin/env python3
"""Offline source rebuild. --jobs limits compilation; native is optional (PORTABLE=1)."""
from pathlib import Path
import os,sys,json,hashlib,subprocess as S,concurrent.futures as CF
D=Path(__file__).resolve().parent;os.chdir(D);W=Path('work');O=Path('output');R=Path('records');W.mkdir(exist_ok=True);O.mkdir(exist_ok=True)
def run(argv,inp=None,out=None):
 out=out or W/'silent'
 with open(inp or os.devnull,'rb')as i,open(out,'wb')as o,open(str(out)+'.log','wb')as e:
  p=S.run(list(map(str,argv)),stdin=i,stdout=o,stderr=e);assert not p.returncode,(argv,p.returncode,str(out)+'.log')
def q(n,*args,inp=None,out=None):run([W/n,*args],inp,out)
def data(p):return json.loads(Path(p).read_text())
def prep():
 run(['node','src/prep.cjs'],out=W/'prep.out');assert data(W/'native.json')==data(R/'ledger.json');assert (W/'installed-1507.json').read_bytes()==Path('plans/installed-1507.json').read_bytes()
def build():
 ns='local localbank local0 fullrg lanes identify quotient robust join highgreen ranks widths tightfresh indexed indexed6 fastshort probe'.split()
 def job(n):run(['g++','-O3','-std=c++17']+([] if os.getenv('PORTABLE') else ['-march=native'])+[('up/'if n=='widths'else'src/')+n+'.cpp','-o',W/n],out=W/(n+'.build'))
 with CF.ThreadPoolExecutor(max_workers=int(os.getenv('JOBS','3')))as e:list(e.map(job,ns))
 run([sys.executable,'src/slice.py'],out=W/'slice.build')
def fixed():
 rec={}
 for v in data(W/'native.json')['stages']:
  for _,rep,n,m,score in v['kids']:
   tag=v['id']+'-'+rep;s=W/(tag+'.in');bank=W/(tag+'.bank');path=W/tag;bank.write_bytes(b'');cut=n+1
   def solve(name,c):
    out=O/(tag+'.'+name);q(name,path,c,inp=s,out=out)
    a=[list(map(int,l.split(' ',4)[1:4]))for l in out.read_text().splitlines()];assert [r[0]for r in a]==[1,2]
    return [[r[1],r[2]]for r in a]
   a=solve('local',cut)
   if max(z[1]for z in a)>score:
    assert n>=9;q('localbank',9,bank,inp=s,out=O/(tag+'.banklog'));b=solve('local0',9)
    a=[[max(i[0],j[0]),min(i[1],j[1])]for i,j in zip(a,b)]
   assert all(l<=u for l,u in a) and max(u for l,u in a)==score,(tag,a,score)
   rec[tag]=[n,m,score,*a]
 (O/'fixed.json').write_text(json.dumps(rec,sort_keys=True,indent=2)+'\n');print('fixed heads complete',flush=True)
def probechecks():
 for n,expected in [('a-106527834',36),('c-806142735',45)]:
  b=W/('check-'+n+'.bin');i=W/(n+'.in');o=W/('check-'+n+'.probe')
  q('localbank',9,b,inp=i,out=W/('check-'+n+'.banklog'));q('probe',b,0,4,inp=i,out=o)
  assert o.read_text().split()[:4]==['upper',str(expected),'floor','0']
def families():
 s=W/'prior18.in'
 q('fullrg',1,O/'wide-rg.bin',inp=s,out=O/'wide-rg.txt');q('lanes',O/'lcs.bin',inp=s,out=O/'lcs.txt')
 q('identify',O/'wide-rg.bin',O/'lcs.bin',inp=s,out=O/'complex.txt');run(['python3','src/union.py'],out=O/'union.log')
 q('quotient',out=O/'quotient.txt');q('robust',2,7,inp=s,out=O/'robust.txt');print('18-name complex and Bellman floors complete',flush=True)
def whole(y):
 r=W/f'rank{y}.txt';s=W/f's{y}.in';T=359 if y==11 else 306;h7=360 if y==11 else 312;hs=359 if y==11 else 308
 for w in (5,6,7,8,9):
  for f,n in [('b','join'),('z','highgreen')]:
   pre=f'{f}{y}-{w}';q(n,w,r,12,W/(pre+'.bin'),inp=s,out=W/(pre+'.out'))
 q('ranks',r,y,inp=s,out=W/f'boot{y}.txt')
 for w in (1,2,3,4,7):q('widths',w,0,W/f'boot{y}.txt',T,inp=s,out=W/f'g{y}-{w}.out')
 g=O/f'gate{y}.txt';q('tightfresh',r,y,T,8,inp=s,out=g)
 rows=[l for l in g.read_text().splitlines()if l.startswith('survivor ')]
 for long,th,bin in [(True,h7,'indexed'),(False,359 if y==11 else 312,'indexed6'if y==11 else 'fastshort')]:
  tag=('seven'if long else'combo'if y==11 else'fastshort')+str(y);p=O/(tag+'.in');p.write_text(''.join(l+'\n'for l in rows if (l.split()[1]=='7')==long));q(bin,r,y,th,p,inp=s,out=O/(tag+'.txt'))
 sys.path.insert(0,'src');from finalize import final
 final(y)
 print('whole parent',y,flush=True)
def ranges():
 sys.path.insert(0,'src');from finalize import final
 return {**final(11,False),**final(20,False)}
def verify(full=False):
 prep();run([sys.executable,'src/sign.py'],out=W/'sign.out');sys.path.insert(0,'src');import facts;facts.run(full)
 if full:
  for name in ('complex','quotient','wide-rg','lcs'):assert (O/(name+'.txt')).read_bytes()==(R/(name+'.txt')).read_bytes(),name
  d=ranges();print('ranges',d,flush=True);(O/'ranges.json').write_text(json.dumps(d,sort_keys=True,indent=2)+'\n')
  from receipts import capture
  results=capture()
  if (R/'receipts.json').exists():assert results==data(R/'receipts.json')
  for f in ['ranges.json','fixed.json','scoped11.json','scoped20.json','red11.json']:
   if (R/f).exists():assert data(R/f)==data(O/f),f
 if Path('MANIFEST.json').exists():
  for p,h in data('MANIFEST.json').items():assert hashlib.sha256(Path(p).read_bytes()).hexdigest()==h,p
 if Path('UPSTREAM.json').exists():
  for p,o in data('UPSTREAM.json')['pins'].items():
   b=Path(p).read_bytes();assert hashlib.sha256(b).hexdigest()==o['sha256']and hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==o['blob'],p
if __name__=='__main__':
 cmd=sys.argv[1];assert cmd in ['all','verify','checkfull','cores','whole11','whole20']
 if cmd=='all':
  prep();build()
  with CF.ThreadPoolExecutor(max_workers=int(os.getenv('RUNJOBS','3')))as e:
   fs=[e.submit(f,*a)for f,a in [(fixed,()),(families,()),(whole,(11,)),(whole,(20,))]]
   for f in fs:f.result()
  probechecks();verify(True)
 elif cmd=='cores':prep();build()
 elif cmd.startswith('whole'):whole(int(cmd[-2:]))
 else:verify(cmd=='checkfull')
 print('OK',cmd,flush=True)
