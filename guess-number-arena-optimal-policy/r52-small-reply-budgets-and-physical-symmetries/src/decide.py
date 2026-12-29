from pathlib import Path
import numpy as np,json,subprocess,concurrent.futures,sys
D=30;R=json.loads(Path('wr.json').read_text());layout=json.loads(Path('layout.json').read_text())
ac=[(w,c-2) if c>=3 and w>=5 and w<=7 else (0,0) for w,z in enumerate(layout,1) for c in range(len(z))]
M=np.loadtxt('work/modes',dtype=np.int32);M=M[M[:,0].argsort()];assert M.shape[1]==len(ac)+2 and list(M[:,0])==list(range(len(M)))
old=M[:,1];other=M[:,[2+j for j,(w,c) in enumerate(ac) if w==0]].max(axis=1)
N,H,Mass=np.fromfile('proj.bin',np.int32)[:len(M)*3].reshape(-1,3).T
stop=np.maximum(0,7*np.where(H>0,2,(N>0).astype(int))-Mass);other=np.maximum(other,stop);goal=21987
zcols={(w,c):M[:,j+2].copy() for j,(w,c) in enumerate(ac) if w};rawcols={k:v.copy() for k,v in zcols.items()};cm=Path('work/exact');cm.mkdir(exist_ok=True);NS=len(M)
def loadexact():
 for f in cm.glob('g-*'):
  txt=f.read_text().strip()
  if txt:
   _,i,w,c=map(str,f.name.split('-'));w,c,i=map(int,(w,c,i));a=list(map(int,txt.split()));assert a[:2]==[w,c] and len(a)==4;zcols[w,c][i]=min(zcols[w,c][i],a[-1])
def score():
 a=np.minimum(old,np.maximum.reduce([other,*zcols.values()]));return a,[(z,int(a[z[3]].sum())-goal) for z in R if a[z[3]].sum()>=goal]
def run(job):
 i,w,c=job;f=cm/f'g-{i}-{w}-{c}'
 if not f.exists():f.write_text(subprocess.check_output(['work/postgreen',str(w),str(i),str(c)]).decode())
def plan(jobmax):
 for rnd in range(5000):
  loadexact();a,live=score();print(rnd,'rows',len(live),'spells',sum(z[-1]+z[-2] for z,g in live),'hi',max([g for _,g in live]+[-1]),'cases',len(list(cm.glob('g-*'))),flush=True)
  if not live:break
  # for each row choose best prospective gain per cost; re-use same cell across rows
  import collections
  desir=collections.defaultdict(float);todo={}
  for z,g in live:
   for i in set(z[3]):
    gap=g+1;u=a[i];acc=[]
    for targ in [u-gap,u-(gap+2)//3,u-1,max(other[i],int(u*.96))]:
     if targ<other[i] or targ>=u:continue
     jobs=[(i,w,c) for (w,c),v in zcols.items() if v[i]>targ]
     if not jobs or any((cm/f'g-{i0}-{w}-{c}').exists() for i0,w,c in jobs):continue
     cost=sum({5:.035,6:.18,7:1.0}[w] for _,w,c in jobs);x=min(1,(u-targ)/gap)/(.20+cost)
     acc.append((x,jobs))
    if acc:
     x,jobs=max(acc,key=lambda z:z[0]);key=tuple(jobs);desir[key]+=x;todo[key]=jobs
  if not desir:break
  jobs=[]
  for k,v in sorted(desir.items(),key=lambda z:-z[1]):
   for job in todo[k]:
    if job not in jobs:jobs.append(job)
   if len(jobs)>=jobmax:break
  with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:list(ex.map(run,jobs))
 loadexact();a,live=score();return a,live
if __name__=='__main__':
 a,live=plan(30);Path('work/open.json').write_text(json.dumps(live));print('left',len(live))
