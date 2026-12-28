#!/usr/bin/env python3
"""Full offline range proof, independent literal sign check, or quick receipt validation."""
import os,sys,json,gzip,base64,hashlib,subprocess as S,pathlib as P,concurrent.futures as cf
D=P.Path(__file__).resolve().parent;os.chdir(D);w=P.Path('work');w.mkdir(exist_ok=True);sha=lambda b:hashlib.sha256(b).hexdigest();get=lambda p:json.loads(P.Path(p).read_text())
def call(argv,ip=None,out=None):
 with open(w/ip if ip else os.devnull,'rb') as si:
  p=S.run(argv,stdin=si,stdout=S.PIPE,stderr=S.PIPE)
 if p.returncode:raise RuntimeError((argv,p.returncode,p.stderr.decode()[-2200:]))
 if out:(w/out).write_bytes(p.stdout)
def pool(func,args):
 with cf.ThreadPoolExecutor(max_workers=int(os.getenv('JOBS','2'))) as e:list(e.map(func,args))
def check():
 for m,d in get('MANIFEST.json')['files'].items():assert sha(P.Path(m).read_bytes())==d,m
 ps=get('UPSTREAM.json')['pins']
 for m,z in ps.items():
  b=P.Path(m).read_bytes();assert sha(b)==z['sha256'] and hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==z['blob']
 a=get('records/evidence.json');z=b''.join(base64.b64decode(P.Path(c).read_bytes())for c in a['chunks']);assert sha(z)==a['gzip'];r=gzip.decompress(z);assert sha(r)==a['raw'];files=json.loads(r);assert {m:sha(s.encode()) for m,s in files.items()}==a['files']
 print(len(ps),'fixed predecessor pins;',len(files),'lossless expected receipts',flush=True);return files
def verify_numbers():
 g=[(w/f'g21-{j}.out').read_text().splitlines()for j in (1,2,3,4,7)]
 initial=[[sum(int(x.split()[-1])>=c for x in lane if x.startswith('candidate '))for lane in g]for c in (220,221,222)]
 assert initial==[[0,0,64,191,6749],[0,0,59,169,4492],[0,0,47,148,2799]]
 for n,lane in enumerate(g):
  counts=[int(s.split()[3])for s in lane if s.startswith('lane ')];wid=[1,2,3,4,7][n]
  assert counts==[10**wid]*3+[max(1,wid-1)*10**wid]
 price=[tuple(map(int,x.split()[1:]))for x in (w/'ref220.out').read_text().splitlines() if x.startswith('look ')]
 want={(int(l.split()[1]),int(l.split()[2]),int(l.split()[3]),int(l.split()[4]))for lane in g for l in lane if l.startswith('candidate ')}
 assert len(price)==len(want)and set(x[:4]for x in price)==want
 assert {(x[0],x[1],x[2],x[4])for x in price if x[4]>=220}=={(3,167,1,220),(3,162,1,220),(3,157,2,220),(7,156743,2,221),(7,8075643,2,221)}
 assert len(price)==7004
 hi=0
 for j in (6,7,8,9):
  for f,expect in [('half',10**j),('green',(j-1)*10**j)]:
   s=(w/f'{f}{j}.out').read_text().splitlines();assert sum(int(l.split()[2])for l in s if l.startswith('rank '))==expect;hi+=int(s[0].split()[-1])
 assert hi==68766
 ranks=[(int(x.split()[1]),int(x.split()[2]))for x in (w/'half9.out').read_text().splitlines()[1:]];assert ranks[-1]==(18,16)
 h={q: [x.split()[2]for x in (w/('spell-'+q+'.out')).read_text().splitlines() if x.startswith('match ')]for q in ['0156743','0256743','8075643']};assert h=={k:[k] for k in h}
 sc=[x for x in (w/'sched.out').read_text().splitlines()if x.startswith('schedule ')];assert [x.split()[3:] for x in sc]==[['208','170','208'],['208','169','208'],['212','166','212'],['215','205','220'],['219','199','221']]
 assert get(w/'symmetry.json')['perfectSecondPartitions']==[0,0,1,0]
 assert (w/'ledger.json').read_bytes()==P.Path('records/price-ledger.json').read_bytes()
 print('physical openers 221: R8075643; 220: R0156743/R0256743. Fee precommit: 219. Signed delta 0.',flush=True)
def main():
 a=sys.argv[1]if len(sys.argv)>1 else 'verify';assert a in ('all','verify');ev=check();call(['node','src/prep.cjs'],out='prep.json')
 if a=='verify':
  for m,s in ev.items():
   if m!='prep.json':(w/m).write_text(s)
 else:
  def build(n):call(['g++','-std=c++17','-O3']+([]if os.getenv('PORTABLE')=='1'else['-march=native'])+[('up/' if n=='widths'else'src/')+n+'.cpp','-o','work/'+n])
  pool(build,['widths','halves','green','refine','detail','schedule','spell','runner','checkbank']);print('nine executables built',flush=True)
  pool(lambda j:call(['work/widths',str(j),'180','work/rank21.txt','220'],'s21.in',f'g21-{j}.out'),[1,2,3,4,7])
  def banks(a):
   n,j=a;call(['work/'+n,str(j),'12','work/'+('b' if n=='halves' else'green')+str(j)+'.bin'],'s21.in',('half' if n=='halves' else'green')+str(j)+'.out')
  pool(banks,[(n,j)for j in (6,7,8,9)for n in ('halves','green')]);print('all shared-pivot red and green banks complete',flush=True)
  call(['work/checkbank'],'s21.in','checkbank.out')
  call(['work/refine','work/rank21.txt','21','8','12'],'s21.in','ref220.out')
  call(['work/detail','0156743','8075643','8015743'],'s21.in','detail.out')
  call(['work/schedule','6','167','1','162','1','157','2','0156743','2','8075643','2'],'s21.in','sched.out')
  pool(lambda q:call(['work/spell',q],'s21.in','spell-'+q+'.out'),['0156743','0256743','8075643'])
  pool(lambda p:call(['work/runner'],p.name,p.with_suffix('.row').name),[p for q in ['0156743','8075643']for p in sorted(w.glob(q+'-*.in'))])
  call([sys.executable,'src/symmetry.py'],out='symmetry.json')
 call([sys.executable,'src/literal.py'],out='literal.json');call(['node','src/ledger.cjs'],out='ledger.json')
 for p,s in ev.items():assert (w/p).read_text()==s,p
 verify_numbers()
if __name__=='__main__':main()
