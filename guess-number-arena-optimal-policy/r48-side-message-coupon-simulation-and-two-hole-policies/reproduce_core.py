"""Build/verify R48. Use a fresh working copy, never write into a signed frozen tree to validate it."""
import json,pathlib,subprocess as s,sys,os,hashlib,shutil,concurrent.futures as cf,gzip
R=pathlib.Path(__file__).resolve().parent
os.chdir(R);D=pathlib.Path('work');S=pathlib.Path('src');C=pathlib.Path('cert');D.mkdir(exist_ok=True)
mode=sys.argv[1]if len(sys.argv)>1 else 'all';jobs=int(os.getenv('R48_JOBS','6'));assert mode in ['all','verify','native','channel']
def run(cmd,inp=None,out=None):
 with (open(inp,'rb')if inp else open(os.devnull,'rb'))as i,(open(out,'wb')if out else open(os.devnull,'wb'))as o:s.run(list(map(str,cmd)),stdin=i,stdout=o,check=True)
def match(x,y):assert x==y,(len(x),len(y),hashlib.sha256(x).hexdigest(),hashlib.sha256(y).hexdigest())
def compare(k):match((D/k).read_bytes(),(C/k).read_bytes())
spec=json.load(open('spec.json'))
if mode in ('all','native'):
 for k in ['atlasbank','local','largecap','seed']:run(['g++','-std=c++17','-O3',S/(k+'.cpp'),'-o',D/k])
 run(['node',S/'atlas.cjs']);run(['node',S/'siblings.cjs']);sg={x['id']:x for x in json.load(open(D/'siblings.json'))}
 work=list(spec['atlas'].items())+[(i,['local'])for i in spec['siblings']]
 def one(row):
  i,ops=row;p=D/(i+'.in');bank=D/(i+'.bank');fs=sg.get(i,{})
  if 'local'in ops:
   run([D/'atlasbank',bank],p);run([D/'local',bank,6,fs.get('F',94),fs.get('old',0)],p,D/(i+'.local'));bank.unlink()
  if 'seed'in ops:run([D/'seed',5],p,D/(i+'.seed'))
  if 'large'in ops:run([D/'largecap'],p,D/(i+'.cap'))
 with cf.ThreadPoolExecutor(max_workers=jobs)as pool:list(pool.map(one,work))
 run([sys.executable,S/'buildcert.py']);run(['node',S/'makeledger.cjs'])
 for k in ['facets.json','ledger.json','installed-new.json','atlas-prices.json']:compare(k)
 print('all selected native upper rows and both entire literal trees rebuilt')
if mode in ('all','channel'):
 for k in ['cover','channel','cuts']:run(['g++','-std=c++17','-O3',S/(k+'.cpp'),'-o',D/k])
 run(['node',S/'cover_input.cjs'],out=D/'cover.in')
 run([D/'cover'],D/'cover.in',D/'cover.txt');run([D/'channel',1],D/'cover.in',D/'channel.txt')
 run([sys.executable,S/'minimax.py']);run([D/'cuts',D/'candidate-cuts.txt'],D/'cover.in',D/'bin-cuts.txt')
 run([sys.executable,S/'entropy.py'],out=D/'entropy.json')
 for k in ['cover.txt','bin-cuts.txt','entropy.json']:compare(k)
 match((D/'channel.txt').read_bytes(),gzip.decompress((C/'channel.txt.gz').read_bytes()))
if mode=='verify':
 for k in ['cover.txt','bin-cuts.txt','entropy.json']:shutil.copyfile(C/k,D/k)
 (D/'channel.txt').write_bytes(gzip.decompress((C/'channel.txt.gz').read_bytes()))
if mode in ('all','channel','verify'):
 os.environ['OPENBLAS_NUM_THREADS']='1';run([sys.executable,S/'check_channel.py'],out=D/'channel-check.log');compare('channel-check.log')
 print('all 16384 capped unions and 3700 literal receiver witnesses independently verified')
if mode in ('all','native','verify'):
 run([sys.executable,S/'literal.py'],out=D/'literal.log');compare('literal.log')
 print('all 986410 names; full old and new policies independently replayed')
if mode in ('all','verify'):
 for filename,digest in json.load(open(C/'SHA256.json')).items():
  assert hashlib.sha256((C/filename).read_bytes()).hexdigest()==digest,filename
 print('export hash checks passed')
