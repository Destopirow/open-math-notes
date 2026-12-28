"""Rebuild the numerical lanes from the pinned inputs. No network or contestant code."""
from pathlib import Path
import sys,json,subprocess,tempfile,os,hashlib
D=Path(__file__).resolve().parent;UP=D/'up';S=D/'src';raw=json.loads((D/'records/raw.json').read_text());cmds=set(sys.argv[1:] or ['verify'])
def run(a,**kw):return subprocess.run(list(map(str,a)),check=True,**kw)
def verify():
 for f,n,blob,h in json.loads((D/'MANIFEST.json').read_text())['files']:
  p=(D/f).read_bytes();assert len(p)==n and hashlib.sha256(p).hexdigest()==h and hashlib.sha1(b'blob '+str(n).encode()+b'\0'+p).hexdigest()==blob,f
 run(['node',D/'derive.cjs']);run([sys.executable,D/'check.py']);run(['node',D/'transfer-check.cjs']);run([sys.executable,'-B',D/'star-check.py'])
if 'verify' in cmds or 'all' in cmds:verify()
if cmds=={'verify'}:sys.exit()
if 'all' in cmds:cmds.update(['stock','shells','advice','star','screen'])
temp=tempfile.TemporaryDirectory();T=Path(temp.name);work=T/'work';records=T/'records';work.mkdir();records.mkdir()
def cc(n,src=None):
 f=work/n
 if not f.exists():run(['g++','-std=c++17','-O3',*(['-march=native'] if not os.getenv('PORTABLE') else ['-DR37_SCALAR']),'-DR36_MEMORY_BOUND',src or S/(n+'.cpp'),'-o',f],stdout=subprocess.DEVNULL)
 return f
def go(n,args,inp):
 r=run([n,*args],input=inp,text=True,capture_output=True);return r.stdout,r.stderr
def lit(z):
 t=z.strip().split(' ');j=z.find('[');return t[0:2],json.loads(z[j:]) if j>=0 else None
C=[l.split() for l in (UP/'basis/t129.txt').read_text().splitlines()];P329=(UP/'basis/p329.txt').read_text()
def txt(S):return ''.join(f'{t} {w} 0\n' for t,w,*_ in S)
def gr(t,k,q):
 if k==139:
  v=0
  for n in range(len(q),1,-1):v=v*10+sum(q[j:j+n] in t for j in range(len(q)-n+1))
  return v
 cut=k-128;return sum(10 if j<cut else 1 for j,(a,b) in enumerate(zip(q,t)) if a==b)
def groups(C,k,q):
 a={}
 for row in C:a.setdefault(gr(row[0],k,q),[]).append(row)
 return a
if 'stock' in cmds:
 x,_=go(cc('inventory'),[9],P329);assert x==(D/'records/inventory.tsv').read_text();a,_=go(cc('lcsaudit'),[D/'records/inventory.tsv'],P329);assert a==(D/'records/lcs-audit.log').read_text()
 for k,floor in [('G',90),('G',88),('R',90)]:
  a,l=go(cc('p329'),[k,floor],P329);key='p329-'+k+('88' if floor==88 else '')
  if key+'.out' in raw:assert a==raw[key+'.out'] and l==raw[key+'.log']
 for k in ['0','2','3','5']:
  g=[l.split() for l in P329.splitlines() if str(sum(d in l.split()[0] for d in '11122'))==k];a,_=go(cc('child',UP/'kernel/child.cpp'),[30,0,3],txt(g));assert lit(a)==lit(raw['yinv'+k+'.out'])
 for goal in [101,96]:
  key='final329-'+str(goal)+'.out'
  if key in raw:
   fp=work/'p329-R.out';fp.write_text(raw['p329-R.out']);ret,_=go(cc('final329'),[goal,fp],P329);assert lit(ret)==lit(raw[key])
if 'shells' in cmds or 'advice' in cmds or 'screen' in cmds:
 for k,q,pre in [(129,'04080',''),(139,'50468','rs-')]:
  for y,g in groups(C,k,q).items():
   if 'shells' in cmds:
    threshold={0:33,1:35,10:33,11:29,12:19,2:28}[y] if k==129 else {0:41,1:38,12:31,123:19,2:25,13:23}[y]
    for lane,f,args in [('g','green'+('-rank' if pre else ''),[]),('r','red'+('-rank' if pre else ''),[]),('t','fresh-tight',[S/'prior-heads.txt']),('ly','classes4',[threshold])]:
     key=f'{pre}{lane}-{y}';a,log=go(cc(f),args,txt(g));assert a==raw[key+'.out'],key;assert log==raw[key+'.log'],key
   if 'advice' in cmds and k==129:
    for c in sorted(set(t[2] for t in g)):
     a,_=go(cc('child',UP/'kernel/child.cpp'),[14,0,3],txt([t for t in g if t[2]==c]));assert lit(a)==lit(raw[f'bit{y}-{c}.out'])
if 'screen' in cmds:
 # The templates are specified by the archived, achievable continuation policies;
 # --shells additionally regenerates exactly these inputs from scratch.
 for key,v in raw.items():
  if key.endswith('.out'):(work/key).write_text(v)
 run(['node',S/'transfer-setup.cjs',UP,work,work]);ret,log=go(cc('transfer'),[],(work/'templates.txt').read_text());assert ret==(D/'records/transfer.tsv').read_text();assert log==(D/'records/transfer.log').read_text()
if 'star' in cmds:
 run(['node',S/'paid-neighbours.cjs',UP,T]);assert (records/'paid-neighbours.json').read_bytes()==(D/'records/paid-neighbours.json').read_bytes()
 child=cc('child',UP/'kernel/child.cpp');run(['node',S/'reprice.cjs',UP,T,6,child]);assert (records/'paid-exact.json').read_bytes()==(D/'records/paid-exact.json').read_bytes()
 run(['node',S/'star.cjs',UP,T,child]);assert (records/'star.json').read_bytes()==(D/'records/star.json').read_bytes();assert (records/'star-top.json').read_bytes()==(D/'records/star-top.json').read_bytes();assert (work/'star-cache.jsonl').read_bytes()==(D/'records/star-cache.jsonl').read_bytes()
print('Completed:',','.join(sorted(cmds)))
