import os,subprocess,pathlib,json,sys,hashlib
p=pathlib.Path.cwd(); ref=p.parent/'frozen'
env=os.environ.copy(); env.update(DOTNET_TieredCompilation='0',DOTNET_PROCESSOR_COUNT='1',DOTNET_GCHeapHardLimit='0x18000000',PYTHONUTF8='1',PYTHONDONTWRITEBYTECODE='1')
flags=0x4000|0x08000000
def run(args,out=None):
 print('START',args,flush=True)
 with (p/(out+'.stderr' if out else 'build.stderr')).open('ab') as err:
  if out:
   with (p/out).open('wb') as f:subprocess.run(args,stdout=f,stderr=err,env=env,check=True,creationflags=flags)
  else:subprocess.run(args,stderr=err,env=env,check=True,creationflags=flags)
def cmp(name,produced=None):
 a=(ref/name).read_text(encoding='utf-8-sig').splitlines()
 b=(p/(produced or name)).read_text(encoding='utf-8-sig').splitlines()
 if a!=b:raise ValueError((name,len(a),len(b),next(((x,y)for x,y in zip(a,b)if x!=y),None)))
 print('PASS',name,len(a),flush=True)
def test(prog,args,out,features=()):
 run(['dotnet',prog+'.dll']+args,out+'.cold')
 cmp(out,out+'.cold')
 for f in features: cmp(f)
def build(name):
 run(['powershell','-NoProfile','-ExecutionPolicy','Bypass','-File','build.ps1',name])
# Recompute risk from exact frozen inputs, before expensive searches.
for script,fn in [('slopes.py','curves.json'),('exposure.py','exposure.json')]:
 run([sys.executable,script],script+'.cold')
 x=json.loads((ref/fn).read_bytes());y=json.loads((p/fn).read_bytes());assert x==y,fn
 print('PASS',fn,flush=True)
build('Joint')
for a in [
 (['j5714.txt','green','full','leaderG.q'],'leaderG.out',['leaderG.q']),
 (['red1.txt','red','full','red1.q'],'red1.out',['red1.q']),
 (['red1.sub','green','single'],'red1.g',[]),
 (['red1x.sub','red','single'],'red1x.out',[]),
 (['critical.sub','red','safe'],'safeR.out',[]),
 (['critical.sub','green','safe'],'safeG.out',[]),
 (['heavy.txt','red','full','heavy.q'],'heavy.r',['heavy.q']),
 (['heavy.txt','green','full'],'heavy.g',[]),
 (['gband.txt','green','full'],'gband.out',[]),
 (['rush.txt','red','full'],'rush.out',[]),
 (['urgent.txt','green','full'],'urgent.out',[]),
 (['finalG.txt','green','full'],'finalG.out',[]),
 ]:test('Joint',*a)
build('Deck')
for a in [(['red1.txt','deepids.txt'],'red1.deck'),(['band.txt','band.ids'],'band.deck'),(['wide.txt','wide.ids'],'wide.deck')]:test('Deck',*a)
build('PayGreen')
for a in [(['core.sub'],'core.g'),(['alpha.new'],'alpha.newg'),(['beta.new'],'beta.newg'),(['gamma.new'],'gamma.newg'),(['delta.new'],'delta.newg')]:test('PayGreen',*a)
build('Pivot')
for a in [(['pivot.txt','pivot.q','1600000','0'],'pivot.r'),(['lateR.txt','lateR.q','9000000','0'],'lateR.r')]:test('Pivot',*a)
build('Wide')
for a in [(['wide.txt','green','full','wide.q'],'wide.g',['wide.q']),(['wideExact.txt','red','full'],'wideExact.out',[])]:test('Wide',*a)
build('WidePivot');test('WidePivot',['wide.txt','wide.q','2400000','0'],'wide.r')
build('Fold');test('Fold',['cohort.txt','cohort.q','60000','0'],'cohort.r')
build('Count');test('Count',['count.txt'],'count.out')
print('PASS ALL',flush=True)
