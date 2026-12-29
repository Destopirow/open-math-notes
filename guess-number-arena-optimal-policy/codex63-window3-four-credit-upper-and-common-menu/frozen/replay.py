"""Offline replay, in a new sibling directory. No external inputs or downloads."""
import os,sys,shutil,subprocess,tempfile
from pathlib import Path
from modelcheck import integrity,verify_r,verify_plays
BASE=Path(__file__).resolve().parent
def run():
    if not __debug__:raise SystemExit('Use Python without -O')
    os.chdir(BASE);integrity();verify_r();verify_plays()
    mode=sys.argv[1] if len(sys.argv)>1 else 'check'
    if mode=='quick':return
    if mode not in ('check','full','single'):raise SystemExit('quick | check | full | single J')
    single=int(sys.argv[2]) if mode=='single' else None
    work=Path(tempfile.mkdtemp(prefix='b3-replay-',dir=os.environ.get('B3_REPLAY_DIR',BASE.parent)))
    print('replay path',work,flush=True)
    for x in BASE.iterdir():
        if x.name=='pins':shutil.copytree(x,work/x.name)
        elif x.is_file() and x.name!='MANIFEST.sha256':shutil.copy2(x,work/x.name)
    os.chdir(work);os.environ.update(PYTHONDONTWRITEBYTECODE='1',PYTHONUTF8='1',DOTNET_CLI_TELEMETRY_OPTOUT='1',DOTNET_NOLOGO='1',DOTNET_PROCESSOR_COUNT='1',DOTNET_CLI_HOME=str(work))
    def expect(name,sel=None):
        ref=(BASE/name).read_text(encoding='utf8').splitlines()
        if sel!=None:ref=[x for x in ref if int(x.split()[0])==sel];assert len(ref)==1
        now=Path(name).read_text(encoding='utf8').splitlines()
        if now!=ref:raise ValueError(('mismatch',name,sel))
        print('matches',name,len(ref),flush=True)
    def py(name):subprocess.run([sys.executable,'-B',name+'.py'],check=True)
    def dot(name,inp,out):
        subprocess.run(['pwsh','-NoProfile','-File','./build.ps1',name],check=True)
        with open(out,'wb') as log:subprocess.run(['dotnet',name+'.dll',*inp],stdout=log,check=True)
        expect(out,single)
    if mode!='check':
        if single!=None:
            lines=[s for s in Path('parents.txt').read_text().splitlines() if int(s.split()[0])==single]
            assert len(lines)==1
            Path('parents.txt').write_text(lines[0]+'\n')
        dot('Triple',['parents.txt'],'triple.txt')
        dot('Cover',['parents.txt','triple.txt','deep'],'deep.txt')
        dot('Green',['parents.txt','triple.txt'],'green.txt')
        dot('Fresh',['parents.txt','triple.txt','deep.txt','green.txt'],'fresh.txt')
        if mode=='single':return
        py('panel');expect('panel.in')
        dot('Panel',['panel.in','joint.txt','winners.txt','shapes.tsv'],'panel.txt')
        for f in ('joint.txt','winners.txt','shapes.tsv'):expect(f)
    py('envelope');expect('ledger.jsonl');expect('summary.json')
    py('menu');expect('menu.json')
    py('spectrum')
    if mode=='full':py('policies');expect('plays.jsonl')
    print('PASS',mode)
if __name__=='__main__':run()
