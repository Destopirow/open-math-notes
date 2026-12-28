from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess,json
D=Path(__file__).resolve().parents[1]; W=D/'work'
def load(n):
 ss={}
 for f in [W/f'short{n}.tsv',W/f'add{n}.tsv']:
  if f.exists():
   for l in f.read_text().splitlines():
    g,v,h,p=l.split(' ',3);ss[int(g)]=[int(v),int(h),json.loads(p)]
 for f in (W/f'ref{n}').glob('*.out'):
  v,h,st,pc,le,p=f.read_text().strip().split(' ',5);assert v==h;ss[int(f.stem)]=[int(v),int(h),json.loads(p)]
 return ss
def process(n,do=True):
 ss=load(n); roots=[list(map(int,l.split())) for l in (W/f'all{n}.tsv').read_text().splitlines()]; assert all(g in ss for _,_,*gs in roots for g in gs)
 scored=[(sum(ss[g][0] for g in gs),sum(ss[g][1] for g in gs),code,gs) for code,_,*gs in roots];L=max(z[0] for z in scored);H=max(z[1] for z in scored);ties=[r for r in scored if r[1]>=L];bad=sorted(set(g for l,h,c,gs in ties for g in gs if ss[g][0]!=ss[g][1]));print('FAM',n,L,H,len(ties),len(bad),flush=True)
 if do and bad:
  p=W/f'ref{n}';p.mkdir(exist_ok=True);names=[l.split() for l in (W/f'red{n}.in').read_text().splitlines()]
  def run(g):
   inp=''.join(f'{t} {w} 0\n' for i,(t,w) in enumerate(names) if g>>i&1);assert g.bit_count()<=47
   r=subprocess.run([W/'child','30','0','5'],input=inp,text=True,capture_output=True,check=True);a=r.stdout.split(' ',5);assert a[0]==a[1] and ss[g][0]<=int(a[0])<=ss[g][1];(p/f'{g}.out').write_text(r.stdout)
  with ThreadPoolExecutor(3) as pool:list(pool.map(run,bad))
  return process(n,False)
 return scored,ss
if __name__=='__main__':
 for n in [48,49]:process(n)
