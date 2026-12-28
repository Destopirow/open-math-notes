import itertools,collections,json,math
from pathlib import Path
C=json.loads(Path('physical-133.json').read_text())['C']
N=len(C);FULL=(1<<N)-1
def signatures(k):
 d=collections.defaultdict(list); by={}
 for bits in itertools.product([0,1],repeat=k-1):
  r=[];i=0
  while i<len(bits):
   if bits[i]==0:i+=1;continue
   j=i
   while j<len(bits) and bits[j]:j+=1
   r.append((i,j+1-i));i=j
  sig=tuple(sorted((n for i,n in r),reverse=True));d[sig].append(r);by[sum(v<<i for i,v in enumerate(bits))]=sig
 return d,by
pairs={}
for i in range(100):
 q=f'{i:02}';pairs[q]=sum(1<<j for j,t in enumerate(C) if q in t)
for k in [8,9]:
 sig,by=signatures(k);rec=json.loads(Path(f'records/paid-133-w{k}.json').read_text())['R']
 chosen=[tuple(map(int,r[0].split('/'))) if r[0] else () for r in rec['chosen']]
 assert len(set(chosen))==len(sig)-20 and all(s in sig for s in chosen)
 words=set();checks=0
 for s in chosen:
  cost=0
  for runs in sig[s]:
   free=[i for i in range(k) if not any(a<=i<a+n for a,n in runs)]
   for t in C:
    blocks=[[t[i:i+n] for i in range(len(t)-n+1)] for a,n in runs]
    for bs in itertools.product(*blocks):
     b=['']*k
     for (a,n),v in zip(runs,bs):b[a:a+n]=v
     for v in itertools.product('0123456789',repeat=len(free)):
      for i,d in zip(free,v):b[i]=d
      words.add(''.join(b));cost+=1
  assert cost==dict((tuple(map(int,a.split('/'))) if a else (),b) for a,b in rec['chosen'])[s]
  checks+=cost
 assert len(words)==rec['words'] and checks==rec['cost']
 maxrank=0
 for q in words:
  g=[(0,FULL)]
  for i in range(k-1):
   x=pairs[q[i:i+2]];out=[]
   for m,b in g:
    h=b&x
    if h:out.append((m|(1<<i),h))
    if b^h:out.append((m,b^h))
   g=out
  rank=len({by[m] for m,b in g});maxrank=max(maxrank,rank);assert rank<=20
 print('Independent literal red cover',k,len(sig),len(chosen),len(words),checks,maxrank,flush=True)
 cols=[{tuple(int(j<len(t) and d==t[j]) for t in C) for d in '0123456789'} for j in range(k)]
 # Constant indicator columns only translate the count vector.
 for j in range(k):
  if len({t[j] if j<len(t) else '-' for t in C})==1:cols[j]={(0,)*N}
 def ceiling(a,b):return 1+sum(len(x)>1 for x in cols[a:b])
 def half(a,b,need):
  base={(0,)*N}
  for j in range(a,b):
   base={u for v in base for c in cols[j] for u in [tuple(x+y for x,y in zip(v,c))] if max(u)-min(u)+ceiling(j+1,b)>=need}
  out=set()
  for v in base:
   if len(set(v))<need:continue
   m={};out.add(tuple(m.setdefault(x,len(m)) for x in v))
  return out
 for cut in range(1,k):
  am,bm=ceiling(0,cut),ceiling(cut,k)
  if am*bm<=20:continue
  a,b=half(0,cut,20//bm+1),half(cut,k,20//am+1)
  tests=0
  for x in a:
   for y in b:
    if len(set(x))*len(set(y))>20:
     tests+=1;assert len(set(zip(x,y)))<=20
  print('independent green cut',k,cut,len(a),len(b),tests,flush=True)
 print('Independent green physical rank ceiling: width',k,flush=True)
