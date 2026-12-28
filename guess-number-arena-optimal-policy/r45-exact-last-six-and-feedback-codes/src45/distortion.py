"""Certify the near-lossless quotient envelope. A full query costs 1 or 2 for every target,
even when a singleton would have stopped in the separated optimum."""
from pathlib import Path
import json,sys,collections,subprocess as S,concurrent.futures as CF,os
sys.path.insert(0,'src');from facts import obs
Q=int(sys.argv[1]);D=int(sys.argv[2]);W=Path('work/'+os.getenv('RATETAG','rate')+str(Q));W.mkdir(exist_ok=True);O=Path('output')
C=[(s,int(h))for s,h in (z.split()for z in open('work/s20.in'))];G=collections.defaultdict(list)
for t,h in C:G[obs(t,7,2,Q)].append((t,h))
bins=list(G.values());raw=json.loads((O/f'7-{Q}-2.menu').read_text());N=len(bins);M=[sum(h for _,h in g)for g in bins]
V=[max(l for l,u,P in x['choices'].values())for x in raw]
u_file=O/f'unions{Q}.txt'; ung={int(a):int(u)for a,n,h,u in (l.split()for l in u_file.read_text().splitlines())} if u_file.exists() else {}
def ids(s):return [i for i in range(N)if s>>i&1]
def write(p,r):p.write_text(json.dumps(r,separators=(',',':'))+'\n');return r
def go(job):
 s,lbound=job;sub=ids(s);f=W/(str(s)+'.json')
 if f.exists():
  r=json.loads(f.read_text())
  if r['lo']==r['hi'] or r['hi']<r['sum']-D:return r
 top=sum(V[i]for i in sub);need=top-D;G=sorted(e for i in sub for e in bins[i]);n=len(G);mass=sum(h for _,h in G);hold=max(0,6*max(h for _,h in G)-mass)
 if len(sub)==1:return write(f,dict(mask=s,sum=top,lo=top,hi=top,reason='singleton-label',plan=None))
 def maxclass(j):
  return max(hold,sum(min(raw[i]['choices'][str(j)][1],(5-(2 if j==5 else 1))*M[i])for i in sub))
 caps={1:max(maxclass(j)for j in range(1,5)),2:maxclass(5)}
 upper=min(max(caps.values()),top-lbound,ung.get(s,top));best=hold;plan=None;why='revelation / named union bound'
 def done():return best==upper or upper<need
 if not done():
  p=W/str(s);b=''.join(f'{t} {h}\n'for t,h in G).encode();bank=p.with_suffix('.bank')
  if len(G)>60 or mass-n>=10:return write(f,dict(mask=s,sum=top,lo=best,hi=upper,reason='over mask',plan=None))
  p.with_suffix('.in').write_bytes(b);p.with_suffix('.words').write_text('');bank.write_bytes(b'')
  def runbin(n,argv):
   with open(str(p)+'.log','ab')as e:a=S.run(['work/'+n,*map(str,argv)],input=b,stdout=S.PIPE,stderr=e,check=True)
   return a.stdout.decode()
  for mode in [0,1]:
   if mode==1:
    if n<9:break
    runbin('localbank',[9,bank])
    for depth in (5,4):
     z=runbin('probe',[bank,max(need-1,best),depth]).split()
     assert z[0]=='upper'
     upper=min(upper,int(z[1]));why='localized paid-rank probe'
     assert best<=upper
     if done():break
    if done():break
   text=runbin('local0'if mode else'local',[p,9 if mode else n+1])
   for row in text.splitlines():
    _,fee,l,u,P=row.split(' ',4);fee,l,u=map(int,[fee,l,u]);caps[fee]=min(caps[fee],u)
    if l>best:best=l;plan=json.loads(P)
   upper=min(upper,max(caps.values()));assert best<=upper,(s,best,upper,caps)
   why='local'+str(mode)
   if done():break
 return write(f,dict(mask=s,sum=top,lo=best,hi=upper,reason=why,plan=plan))
if __name__=='__main__':
 # Each integer is a lower bound to the score loss caused by removing the label;
 # gluing disjoint optimal blocks cannot reduce the sum of their previous losses.
 lb=[0]*(1<<N);recs={};gaps=[]
 for k in range(1,N+1):
  jobs=[]
  for s in range(1,1<<N):
   if s.bit_count()!=k:continue
   p=(s-1)&s; lower=0
   while p:
    lower=max(lower,lb[p]+lb[s^p]);p=(p-1)&s
   lb[s]=lower
   if lower<=D:jobs.append((s,lower))
  with CF.ThreadPoolExecutor(int(os.getenv('RATEJOBS',2)))as pool:
   for r in pool.map(go,jobs):
    s=r['mask'];lb[s]=r['sum']-r['hi'];recs[s]=r
    if lb[s]<=D and r['hi']!=r['lo']:gaps.append(s)
  print(Q,k,'evaluated',len(jobs),'band',sum(lb[s]<=D for s,_ in jobs),'unresolved',gaps,flush=True)
 out={str(i):r for i,r in recs.items()};(O/f'rate{Q}.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
 print('done',Q,'band',sum(x<=D for x in lb[1:]),'gaps',gaps)
