"""Full deterministic author replay, from pinned game policies and fresh work/ products."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess as sp,sys,json,collections
p=Path(__file__).resolve().parents[1];s=p/'src';w=p/'work';c=p/'cert';w.mkdir(exist_ok=True)
def cmd(*args,out=None):
 l=[str(x) for x in args]
 with open(out or '/dev/null','w') as f:sp.run(l,stdout=f,stderr=sp.DEVNULL,check=True)
def py(n,*a,out=None):cmd(sys.executable,s/(n+'.py'),*a,out=out)
def t(n,*a,out=None):cmd(w/n,*a,out=out)
def par(fn,rows):
 with ThreadPoolExecutor(max_workers=4)as ex:list(ex.map(fn,rows))
def check(a,b):assert Path(a).read_bytes()==Path(b).read_bytes(),(a,b)
def source(n):
 for f in [s/(n+'.cpp'),s/'caps'/(n+'.cpp')]:
  if f.exists():return f
 raise ValueError(n)
names='census allgreen pricer channel heredity fresh_elite bell spectrum elite refine tight solve4 literal profile wide widefresh widepaid projected'.split()
par(lambda n:cmd('g++','-std=c++17','-O3','-march=native',source(n),'-o',w/n),names);print('build complete',flush=True)
py('jobs');py('sides');T=(w/'parent.txt').read_text().split();(w/'parent.in').write_text('r.4.0 6 960 761 130 4860 375 '+' '.join(T)+'\n')
with open(w/'census.tsv','w') as o,open(w/'census.count','w')as e:sp.run([w/'census',w/'parent.txt'],stdout=o,stderr=e,check=True)
t('allgreen',w/'parent.in',w/'allgreen.stats',out=w/'allgreen.tsv');py('paidclasses');t('pricer',w/'paidfibers.in',w/'paidfibers.price');py('paidclasses','--sum');py('mergedcross',w/'parent.in',w/'mergedcross.json')
for a in 'census.tsv census.count allgreen.tsv allgreen.stats paidfibers.price paidclasses.json mergedcross.json'.split():check(w/a,c/a)
def job(n):return next(w.glob(f'n{n}-*.job'))
def e(f,ext):return Path(str(f)+'.'+ext)
def cut(f,v,out):
 a=f.read_text().split();a[3]=str(v);out.write_text(' '.join(a)+'\n')
def mx(file,cutoff=0):return max([cutoff]+[int(l.split()[3]) for l in open(file)])
def H(n):return e(job(n),'hh')
par(lambda m:t('channel',job(33),m,out=w/f'channel{m}.tsv'),[0,137,138,139])
for m in [0,137,138,139]:check(w/f'channel{m}.tsv',c/f'channel{m}.tsv')
seed={20:47,24:56,29:61,33:73,42:90,48:95,59:110}
def fresh(n):
 f=job(n);cut(f,seed[n],e(f,'in'));t('heredity',e(f,'in'),e(f,'hh'));t('fresh_elite',e(f,'in'),H(n),e(f,'elite'));t('bell',e(f,'in'),H(n),e(f,'elite'),e(f,'fupper'),1)
par(fresh,seed);print('all fresh frontiers',flush=True)
paid={20:48,24:56,29:66,33:73,42:91,48:95,59:119}
def pay(n):
 f=job(n);cut(f,paid[n],e(f,'cut'))
 for m in 'GR':
  t('elite',e(f,'cut'),e(f,'e'+m),m,H(n));t('refine',e(f,'cut'),H(n),e(f,'e'+m),e(f,'u'+m));assert len(e(f,'e'+m).read_text().splitlines())==len(e(f,'u'+m).read_text().splitlines())
par(pay,seed)
def pr(pair):
 n,m=pair;f=job(n);t('profile',f,m,out=e(f,'prof'+m))
par(pr,[(n,m)for n in [42,59,77] for m in 'GR']);py('mkprofiles',42,59,77)
def initial(n):
 f=job(n);t('projected',e(f,'in'),H(n),e(f,'elite'),e(f,'project'),1,e(f,'proj'))
par(initial,[42,59]);py('cores')
par(lambda z:t('profile',w/f'cores{z[0]}.jobs',z[1],out=w/f'cores{z[0]}.{z[1]}'),[(n,m) for n in [42,59] for m in 'GR']);py('corejoin')
for n,v in [(42,92),(59,123)]:
 f=job(n);e(f,'csel').write_text(''.join(l for l,u in zip(open(e(f,'elite')),open(e(f,'project')),strict=True) if int(u.split()[3])>v));t('projected',e(f,'in'),H(n),e(f,'csel'),e(f,'coreup'),1,e(f,'coreproj'))
f=job(77);t('wide',f,128,out=e(f,'wide'));t('widefresh',f,e(f,'proj'),150,out=e(f,'wfresh'))
for m in 'GR':t('widepaid',f,m,154,e(f,'wide'),out=e(f,'wpay'+m))
# Sparse explicit singleton prices on actual high-ceiling mixed-cell and oracle-cell masks.
f=job(33)
for a,b in [('elite','elite73'),('fupper','up73')]:e(f,b).write_bytes(e(f,a).read_bytes())
py('smallprep')
def sub(prefix,n):
 for m in 'GR':t('spectrum',w/(prefix+'.jobs'),w/(prefix+'.'+m),m)
 from rules import obs
 D=collections.defaultdict(int)
 for m in 'GR':
  for l in open(w/(prefix+'.'+m)):
   z,_,_,size,*_=l.split();D[int(z)]=max(D[int(z)],int(size))
 for line in open(w/(prefix+'.jobs')):
  z,_,_,_,_,_,a,*T=line.split();z=int(z);a=int(a);R=1+max(len(v)-obs(138,v,u) for v in T for u in T);D[z]=max(D[z],a if a<=R else R-1)
 (w/(prefix+'.tsv')).write_text(''.join(f'{z} {v}\n' for z,v in sorted(D.items())));j=job(n);t('tight',e(j,'in'),H(n),e(j,'sel'),e(j,'tight'),1,w/(prefix+'.tsv'))
f=job(29);a=f.read_text().split()[7:];rows=[l for l,u in zip(open(e(f,'elite')),open(e(f,'fupper')),strict=True) if int(u.split()[3])>66];e(f,'sel').write_text(''.join(rows));masks=sorted({int(x)for l in rows for x in l.split()[3:]if int(x).bit_count()>=7})
with open(w/'masks29.jobs','w') as o:
 for z in masks:
  ts=[v for i,v in enumerate(a)if z>>i&1];print(z,5,992,0,129,'00',len(ts),*ts,file=o)
par(lambda z:sub(*z),[('mixmasks',33),('masks29',29)])
for q,n,v in [('062',14,23),('4860',29,26),('4860',4,10)]:
 a=e(w/('force'+q+'-'+str(n)),'in');raw=next(l for l in open(w/f'force{q}.jobs')if int(l.split()[6])==n).split();raw[3]=str(v);a.write_text(' '.join(raw)+'\n');u=Path(str(a)[:-3]);t('heredity',a,e(u,'hh'))
 for m in 'GR':t('elite',a,e(u,'e'+m),m,e(u,'hh'))
 t('solve4',a,e(u,'eG'),e(u,'eR'),out=e(u,'caps'))
a=w/'force4860-29.in';t('literal',a,31,out=w/'literal1.tsv')
jobs={}
for l in open(w/'literal1.tsv'):
 if not l.startswith('need '):continue
 _,wi,z,n,*T=l.split();jobs[int(z)]=' '.join([z,'5','992','0','129','00',n]+T)+'\n'
(w/'literal.jobs').write_text(''.join(jobs[k]for k in sorted(jobs)))
for m in 'GR':t('spectrum',w/'literal.jobs',w/('literal.'+m),m)
py('literalcap');t('literal',a,31,w/'literalcap.tsv',out=w/'literal2.tsv')
py('summary',out=w/'summary.log');check(w/'proof.json',c/'proof.json');py('trace');check(w/'named-traces.json',c/'named-traces.json');print('complete: all raw counts, three new roots, relative ranking, exact mixed gate and literal penalties match',flush=True)
