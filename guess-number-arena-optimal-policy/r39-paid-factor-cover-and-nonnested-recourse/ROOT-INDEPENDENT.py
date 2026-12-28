from pathlib import Path
import json,itertools,collections,math,gzip,base64,hashlib
# Independent literal rules, no native kernel import.
def read(p):return json.loads(Path(p).read_text())
def w(t):return math.factorial(9-len(t))
def obs(m,q,c,t):
 if m=='Y':return (sum(d in t for d in q),)
 if m=='G':
  x=[int(i<len(t) and t[i]==d) for i,d in enumerate(q)]
  return (sum(x),) if len(q)==1 else (sum(x[:c]),sum(x[c:]))
 if m=='R':return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
 assert m=='L';v=[0]*(len(t)+1)
 for d in q:
  u=[0]
  for j,e in enumerate(t):u.append(max(u[-1],v[j+1],v[j]+(d==e)))
  v=u
 return (v[-1],)
def dec(k):return {137:('Y',0),138:('L',0),139:('R',0)}.get(k,('G',k-128))
def enc(k,q,t):return int(''.join(map(str,obs(dec(k)[0],q,dec(k)[1],t))) or '0')
def split(C,b,M,P):
 k,q,cs=P;m,c=dec(k);assert q.isdigit() and 1<=len(q)<=9 and (m!='G' or (c==0 if len(q)==1 else 1<=c<len(q)))
 b1=b-1-(M>>len(q)&1);assert b1>=0;M1=M|1<<len(q);g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 p={}
 for rep,ch in cs:
  assert rep in C;v=enc(k,q,rep);assert v not in p;p[v]=ch
 return b1,M1,g,p
def calc(C,b,M,P):
 if P is None:
  v=(b+1)*max(map(w,C))-sum(map(w,C));return (v,1,len(C)-1,0) if v>0 else (0,0,0,len(C))
 b1,M1,g,p=split(C,b,M,P);return tuple(map(sum,zip(*(calc(T,b1,M1,p.get(y)) for y,T in g.items()))))
parents=read('up/basis/physical.json');B=read('up/basis/B2.json');Z=[];tr={}
for x in parents:Z.append((x['prefix'],read(f"up/basis/names-{x['n']}.json"),8))
for x in B:Z.append((x['transcript'],x['C'],4))
for i,(pr,C,b0) in enumerate(Z):
 d=tr;b=10;M=0
 for mode,q,c,y in pr:
  act=mode,q,c;assert d.setdefault('action',act)==act;d=d.setdefault(tuple(y),{});b-=1+(M>>len(q)&1);M|=1<<len(q)
 assert not d and b==b0;d['end']=i
seen=collections.defaultdict(set);N=mass=0
for L in range(10):
 for p in itertools.permutations('0123456789'.replace(str(L),''),L):
  t=''.join(p);N+=1;mass+=w(t);d=tr
  while d:
   if 'end'in d:seen[d['end']].add(t);break
   d=d.get(obs(*d['action'],t))
assert (N,mass)==(986410,3628800)
for i,(_,C,_) in enumerate(Z):assert seen[i]==set(C) and len(C)==len(seen[i])
print('world',N,mass,[len(C)for _,C,_ in Z],flush=True)

D={}
def walk(path,C,b,M,p):
 if len(C)>=2 and b>=6: D[path]=C,b,M,p
 if p is not None and b>6:
  b1,M1,g,cs=split(C,b,M,p)
  for y,T in g.items():walk(path+(y,),T,b1,M1,cs.get(y))
C=Z[1][1];base=read('up/installed-817.json');walk((),C,8,768,base)
L=read('records/ledger.json');prev=read('up/r38-ledger.json')
old=[calc(Z[i][1],8,768,read('up/'+('r37-7329' if n==7329 else f'installed-{n}')+'.json')) for i,n in enumerate([1507,817,865,7329])]
assert old==list(map(tuple,L['old']))
final=calc(C,8,768,read('plans/installed-817.json'));assert final==(3713,817,0,0)
S={k:v for k,v in D.items() if v[1:3]==(6,928)}
assert len(S)==39 and sum(len(v[0]) for v in S.values())==431 and sum(sum(map(w,v[0])) for v in S.values())==448
P=Path('records');I=read(P/'evidence-index.json')
z=b''.join(base64.b64decode((P/x).read_bytes()) for x in I['chunks']);assert hashlib.sha256(z).hexdigest()==I['compressed'];E=json.loads(gzip.decompress(z));assert len(E)==45 and {k:hashlib.sha256(v.encode()).hexdigest() for k,v in E.items()}==I['hashes']
def code(x,n):
 m=x%10
 return (137+m if m<3 else 128 if n==1 else 126+m),str(x//10).zfill(n)
def masks(C,k,q):
 g={}
 for i,t in enumerate(C):
  y=enc(k,q,t);g[y]=g.get(y,0)|(1<<i)
 return list(g.values())
def names(C,m):return [t for i,t in enumerate(C) if m>>i&1]
improvements=[]
for path,n,mass,before,after,hi,method in L['sixCredit']:
 T,b,M,p=S[tuple(path)]
 assert (len(T),sum(map(w,T)),calc(T,b,M,p)[0])==(n,mass,before)
 assert after==hi>=before
 if method=='budget-cap':assert before==max(0,(b+1)*max(map(w,T))-mass,(b-1)*mass)
 elif method=='full-family':
  assert n in (48,49);assert max(r['score'] for r in read('up/r38-family.json') if r['n']==n)==after
  rows=[]
  for row in E[f'short{n}.tsv'].splitlines():
   if not row.startswith('price '):continue
   _,width,c,lo,u,q=row.split(' ',5);p2=json.loads(q)
   assert tuple(p2[:2])==code(int(c),int(width));assert calc(T,b,M,p2)[0]==int(lo)<=int(u);rows.append((int(lo),int(u)))
  assert max(x[0]for x in rows)==max(x[1]for x in rows)==(171 if n==48 else 177)
 else:
  f='b6c28.out' if n==28 else 'b6-817-'+'_'.join(map(str,path))+'.out'
  a,mm,lo,u,q=E[f].strip().split(' ',4);assert list(map(int,[a,mm,lo,u]))==[n,mass,after,hi];assert calc(T,b,M,json.loads(q))[0]==after
 if after>before:improvements.append([path,n,before,after])
assert improvements==L['grafts'] and sum(x[-1]-x[-2]for x in improvements)==5
print('39 six-credit states; weighted mass 448; all replayed gains',improvements,flush=True)
for y,n,bef,lo,hi,z,mult in L['seven']:
 T,b,M,p=D[(y,)];assert (len(T),b,M,calc(T,b,M,p)[0])==(n,7,800,bef);assert hi==lo
 rows=0;phys=0
 for line in E[f'7-{y}.tsv'].splitlines():
  a,u,c,*gs=map(int,line.split());k,q=code(a,7);assert masks(T,k,q)==gs;assert c>=1;phys+=c;rows+=1
 assert (rows,phys)=={3:(379,16776),21:(319,1730),10:(91,7733)}[y]
 for line in E[f'7-{y}.prices'].splitlines():
  if line.startswith('witness '):
   _,a,q=line.split(' ',2);p2=json.loads(q);assert tuple(p2[:2])==code(int(a),7)
   if int(a)==z:assert calc(T,b,M,p2)[0]==lo
 print('seven',y,rows,phys,bef,lo,flush=True)
assert 15465661+5+sum(x[3]-x[2]for x in L['seven'])==L['global'][0]==15465668
assert L['global'][1]==prev['global'][1] and L['fixed4']==prev['fixed4']
# Literal branches, all physical menu witnesses, and independently enumerated set partitions.
for n,path,k,q in [(48,(1,11),129,'1016'),(49,(1,21),131,'1082')]:
 T,b,M,p=D[path];bs=[names(T,g) for g in masks(T,k,q)];m=len(bs);full=(1<<m)-1;vv={};h={0:0}
 lines=E[f'menu{n}.out'].splitlines()
 for line in lines:
  if line.startswith('witness '):
   _,a,ps=line.split(' ',2);ps=json.loads(ps);a=int(a);assert len(ps)==m
   for p2 in ps:
    if p2:assert tuple(p2[:2])==code(a,6)
   vv[a]=[calc(B,5,944,p2)[0]for B,p2 in zip(bs,ps)]
 def score(a,S):return sum(v for j,v in enumerate(vv[a]) if S>>j&1)
 for line in lines:
  if line.startswith('subset '):
   _,S,l,u,a,_=map(int,line.replace('subset','0').split());assert l==u==score(a,S);h[S]=l
 assert len(h)==1<<m
 def partitions(S):
  if not S:yield [];return
  a=S&-S;r=S^a;x=r
  while True:
   for tail in partitions(r^x):yield [a|x]+tail
   if not x:break
   x=(x-1)&r
 opt=[max(sum(h[x]for x in P) for P in partitions(full) if len(P)<=j) for j in range(1,m+1)]
 common=next(line.split()for line in lines if line.startswith('common '));a=int(common[1]);assert int(common[2])==1
 forced=[]
 for j in range(2,m+1):
  forced.append(max(score(a,S)+sum(h[x]for x in P) for S in range(full+1) for P in partitions(full^S) if len(P)<j))
 rec=next(x for x in L['menus'] if x['n']==n);assert opt==rec['values'] and forced==rec['forced']
 print('menu',n,'witnesses',len(vv),'all subset prices',len(h)-1,opt,forced,flush=True)
print('PASS root independent literal, disjoint installed ledger and physical menu reoptimization')
