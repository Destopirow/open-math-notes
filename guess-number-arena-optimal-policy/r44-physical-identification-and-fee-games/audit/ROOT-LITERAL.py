from pathlib import Path
import json,itertools,collections,math,base64,gzip,hashlib
def read(p):return json.loads(Path(p).read_text())
def wt(t):return math.factorial(9-len(t))
def obs(m,q,c,t):
 if m=='Y':return (sum(d in t for d in q),)
 if m=='G':
  x=[int(i<len(t) and t[i]==d) for i,d in enumerate(q)]
  return (sum(x),) if len(q)==1 else (sum(x[:c]),sum(x[c:]))
 if m=='R':return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
 assert m=='L'
 row=[0]*(len(t)+1)
 for d in q:
  nxt=[0]
  for j,e in enumerate(t):nxt.append(max(nxt[-1],row[j+1],row[j]+(d==e)))
  row=nxt
 return (row[-1],)
def dec(k):return {137:('Y',0),138:('L',0),139:('R',0)}.get(k,('G',k-128))
def enc(k,q,t):return int(''.join(map(str,obs(*dec(k)[:1],q,dec(k)[1],t))) or '0')
def groups(C,k,q):
 g=collections.defaultdict(list)
 for t in C:g[enc(k,q,t)].append(t)
 return g
def split(C,b,M,P):
 k,q,cs=P;m,c=dec(k);assert q.isdigit() and 1<=len(q)<=9 and (m!='G' or (c==0 if len(q)==1 else 1<=c<len(q)))
 z=b-1-(M>>len(q)&1);assert z>=0
 g=groups(C,k,q);p={}
 for rep,ch in cs:
  assert rep in C;key=enc(k,q,rep);assert key not in p;p[key]=ch
 return z,M|1<<len(q),g,p
def calc(C,b,M,P):
 if P is None:
  v=(b+1)*max(map(wt,C))-sum(map(wt,C))
  return (v,1,len(C)-1,0) if v>0 else (0,0,0,len(C))
 z,M1,g,p=split(C,b,M,P)
 return tuple(map(sum,zip(*(calc(G,z,M1,p.get(y)) for y,G in g.items()))))

import os
os.chdir(Path(__file__).resolve().parent/'packet')
phys=next(x for x in read('inputs/physical.json') if x['n']==1507)
names=read('inputs/names-1507.json');C=[];N=W=0
for l in range(10):
 for a in itertools.permutations('0123456789'.replace(str(l),''),l):
  t=''.join(a);N+=1;W+=wt(t)
  if all(obs(m,q,c,t)==tuple(y) for m,q,c,y in phys['prefix']):C.append(t)
assert (N,W)==(986410,3628800) and set(C)==set(names)
b=10;M=0
for m,q,c,y in phys['prefix']: b-=1+(M>>len(q)&1); M|=1<<len(q)
assert (b,M)==(8,768)
old=read('inputs/installed-1507.json');new=read('plans/installed-1507.json')
L=read('records/ledger.json')
assert calc(names,b,M,old)==tuple(L['oldsign'])==(5715,1507,0,0)
assert calc(names,b,M,new)==tuple(L['post'])==(5719,1507,0,0)
def changed(P1,P2,path=()):
 if P1==P2:return []
 if path in [(11,11),(11,20)]:return [path]
 assert P1[:2]==P2[:2] and [t for t,_ in P1[2]]==[t for t,_ in P2[2]]
 return [r for (t,u),(_,v) in zip(P1[2],P2[2]) for r in changed(u,v,path+(enc(P1[0],P1[1],t),))]
assert set(changed(old,new))=={(11,11),(11,20)}
for st,f in zip(L['stages'],['green134','red105','green105']):
 C=names;P=old;b=8;M=768
 for y in (11,st['y']):
  b,M,g,p=split(C,b,M,P);C=g[y];P=p[y]
 assert (b,M)==(6,864)
 assert calc(C,b,M,P)==tuple(st['olds'])
 P=read('plans/'+f+'.json')
 assert P[:2]==[st['k'],st['q']] and calc(C,b,M,P)==tuple(st['sig'])
 b,M,g,p=split(C,b,M,P)
 assert set(g)=={j[0] for j in st['kids']}
 for y,rep,n,z,v in st['kids']:
  assert rep in g[y] and len(g[y])==n and sum(map(wt,g[y]))==z and calc(g[y],b,M,p.get(y))[0]==v
 print(f,st['sig'],st['olds'],flush=True)
assert L['candidate']==[15465710,21318993] and L['fixed4']==[1200826,1260467]
assert L['delta']==L['post'][0]-L['oldsign'][0]==L['candidate'][0]-L['oldGlobal'][0]==4
print('literal native route, all signed branches, two disjoint replacements, global candidate: PASS')

R=read('records/fixed.json')
for st,expected in zip(L['stages'],[(351,346,359),(305,288,308),(304,289,307)]):
 rows=[R[st['id']+'-'+r[1]] for r in st['kids']]
 assert all(row[:3]==kid[2:] for row,kid in zip(rows,st['kids']))
 assert all(0<=lo<=hi for row in rows for lo,hi in row[3:])
 fresh,paid=[sum(row[j][1]for row in rows)for j in (3,4)]
 adaptive=sum(max(r[3][1],r[4][1])for r in rows)
 assert (fresh,paid,adaptive)==expected and adaptive==st['sig'][0]
 print('fixed-head upper sum',st['id'],fresh,paid,adaptive)
