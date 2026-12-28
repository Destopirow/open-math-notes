"""Low-rank paid B&B cutoffs for the seven red seven-digit openings with large named replies."""
from pathlib import Path
import sys,hashlib,subprocess as S,json,concurrent.futures as CF,os
from collections import defaultdict
sys.path.insert(0,str(Path(__file__).resolve().parent));from facts import obs
W=Path('work');O=Path('output');qs=[6581430,6581230,6587130,3065784,6581243,6581730,3065814]
def one(q):
 C=[x.split()for x in (W/'s11.in').read_text().splitlines()];ix={t:i for i,(t,h)in enumerate(C)};r=[]
 for l in (O/'sw11.txt').read_text().splitlines():
  a=l.split()
  if a[:4]==['child','7',str(q),'2']:r.append(tuple(map(int,a[4:7])))
  if a[:4]==['head','7',str(q),'2']:orig,local=map(int,a[4:6])
 def mk(ls):
  m=sum(1<<ix[t]for t,h in ls);return tuple(m>>(64*j)&((1<<64)-1)for j in range(3))
 g=defaultdict(list)
 for t,h in C:g[obs(t,7,2,q)].append((t,h))
 groups=sorted(g.values(),key=mk);assert len(groups)==len(r);td=W/f'cut-{q}';td.mkdir(exist_ok=True);a=[]
 for ls,(n,h,v)in zip(groups,r):
  mass=sum(int(w)for t,w in ls);assert (len(ls),mass)==(n,n+h);a.append([ls[0][0],n,mass,v,v,[]])
 assert sum(z[3]for z in a)==local;total=lambda:min(orig,sum(z[4]for z in a))
 for j in sorted(range(len(a)),key=lambda j:-a[j][1]):
  if total()<=359:break
  rep,n,mass,v,_,tests=a[j]
  if n<9 or n>60 or mass-n>=10:continue
  inp=''.join(t+' '+w+'\n'for t,w in groups[j]).encode();key=hashlib.sha256(inp).hexdigest()[:22];root=td/key;bank=root.with_suffix('.bank')
  def exe(bin,args):
   with open(root.with_suffix('.log'),'ab')as e:p=S.run([str(W/bin),*map(str,args)],input=inp,stdout=S.PIPE,stderr=e,check=True)
   return p.stdout.decode()
  exe('localbank',[9,bank])
  for depth in [5,4]:
   target=max(0,359-sum(z[4]for i,z in enumerate(a)if i!=j));out=exe('probe',[bank,target,depth]).split();assert out[0]=='upper' and int(out[3])==target;h=int(out[1]);tests.append([depth,target,h,int(out[5]),int(out[7])]);a[j][4]=min(a[j][4],h)
   if total()<=359:break
 z={'q':q,'original':orig,'localized':local,'upper':total(),'children':a};(O/f'red-{q}.json').write_text(json.dumps(z,sort_keys=True,separators=(',',':'))+'\n');print('red',q,total(),flush=True);return z
def allrun():
 with CF.ThreadPoolExecutor(max_workers=int(os.getenv('REDJOBS','2')))as e:all=list(e.map(one,qs))
 (O/'red11.json').write_text(json.dumps(all,sort_keys=True,separators=(',',':'))+'\n');return all
if __name__=='__main__':allrun()
