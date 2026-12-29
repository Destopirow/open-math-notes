from root_check import *
from functools import lru_cache
def walk(T,p,b,M,idx):
 for i in idx:
  g,mp=mapping(T,p);y=sorted(g)[i];b-=1+(len(p[1]) in M);M=M|{len(p[1])};T,p=g[y],mp.get(y)
 return T,p,b,M
def exact(C,M):
 n=len(C);W=[w(t) for t in C];F=(1<<n)-1;heavy=sum(1<<i for i,u in enumerate(W) if u==2)
 def h(z,b):
  if not z:return 0
  return max(0,(b+1)*(1+bool(z&heavy))-z.bit_count()-(z&heavy).bit_count())
 fresh=sorted(set(range(1,10))-M)
 bank={}
 for wid in fresh:
  s=set()
  for q in map(''.join,product(D,repeat=wid)):
   for k in ([128] if wid==1 else list(range(129,128+wid)))+[137,138,139]:
    groups=defaultdict(int)
    for i,t in enumerate(C):groups[obs(k,q,t)]|=1<<i
    s.add(tuple(sorted(groups.values())))
  bank[wid]=s
 @lru_cache(None)
 def e2(z,excluded):
  score=h(z,2)
  ceiling=z.bit_count()+(z&heavy).bit_count()
  if score>=ceiling:return score
  for wid in fresh:
   if wid==excluded:continue
   for a in bank[wid]:
    score=max(score,sum(h(c&z,1) for c in a))
    if score>=ceiling:return score
  return score
 val=h(F,3)
 for wid in fresh:
  for a in bank[wid]:val=max(val,sum(e2(z,wid) for z in a))
 return val,{k:len(v) for k,v in bank.items()}
cases=['A4:1.1.0.1','B4_131_895264:1.1.0.1','B375_129_48615:2.6']
for addr in cases:
 tag,ix=addr.split(':');ix=list(map(int,ix.split('.')))
 if tag=='A4':
  C,p,b,M=walk(parents['A'],J('cert/A.candidate.json'),8,{8,9},[4]+ix)
  fn='A4.iend'
  with open('root_paid.in','w') as f:
   print(len(C),len(M),*sorted(M),file=f)
   print(*C,sep='\n',file=f)
 else:
  C,p0,b,M=state('B',J('cert/'+tag+'.json')['parent']);C,p,b,M=walk(C,J('cert/'+tag+'.trained.json'),b,M,ix)
  fn=tag+'.end'
 assert b==3
 rec=next(x.split() for x in (P/'cert/receipts'/fn).read_text().splitlines() if x.split()[0]==addr)
 best,n=exact(C,M);assert best==int(rec[5]),(addr,best,rec[5])
 print('independent all fresh E3',addr,len(C),best,n,flush=True)
print('PASS three exact fresh-last-three cases',flush=True)
