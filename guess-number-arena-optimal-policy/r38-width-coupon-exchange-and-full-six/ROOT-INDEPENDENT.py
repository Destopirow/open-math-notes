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
# Entire old and new signed trees; discover every true visited state rather than using author state list.
D={};padding=collections.defaultdict(list)
def walk(n,path,C,b,M,p):
 if len(C)>=2 and b>=2:
  key=n,path;assert key not in D;D[key]=C,b,M,p
  y=any(all(d in t for t in C)or all(d not in t for t in C)for d in '0123456789')
  g=all(any(all(i>=len(t)or t[i]!=d for t in C)or all(i<len(t)and t[i]==d for t in C)for d in '0123456789')for i in range(1,9))
  padding[b].append(y and g)
 if p is not None:
  b1,M1,g,cs=split(C,b,M,p)
  for y,T in g.items():walk(n,path+(y,),T,b1,M1,cs.get(y))
old=[];new=[]
for n,(_,C,_) in zip([1507,817,865],Z):
 p=read(f'up/basis/{n}.json');q=read(f'plans/installed-{n}.json');walk(n,(),C,8,768,p);old.append(calc(C,8,768,p));new.append(calc(C,8,768,q))
L=read('records/ledger.json');assert old==list(map(tuple,L['original'])) and new==list(map(tuple,L['newParents']));assert calc(Z[3][1],8,768,read('up/r37-7329.json'))==tuple(L['old7329']);assert sum(q[0]-p[0] for p,q in zip(old,new))==25
assert L['global']==[15465661,21318993];print('signed',old,new,L['old7329'],flush=True)
S={k:v for k,v in D.items() if v[1]==5};assert len(S)==429 and sum(len(v[0])for v in S.values())==2431 and sum(sum(map(w,v[0]))for v in S.values())==2590
rows=read('records/sites.json');assert len(rows)==len(S);actual=[];counts=collections.Counter()
for r in rows:
 C,b,M,p=S[r['parent'],tuple(r['rt'])];mass=sum(map(w,C));v=calc(C,b,M,p)[0];assert (M,len(C),mass,v)==(r['M'],r['n'],r['mass'],r['old']);counts[r['method']]+=1
 assert r['lo']==r['hi']
 if r['method']=='cap':assert r['old']==max(0,(b+1)*max(map(w,C))-mass,(b-1)*mass)
 if r['lo']>v:
  assert calc(C,b,M,r['p'])[0]==r['lo'];actual.append([r['id'],len(C),mass,v,r['lo']])
assert actual==L['grafts'] and sum(r[-1]-r[-2]for r in actual)==21
print('429 actual sites',counts,'8 verified improvements',actual,'padding',[(b,len(a),sum(a))for b,a in sorted(padding.items(),reverse=True)],flush=True)
assert [(b,len(a),sum(a))for b,a in sorted(padding.items(),reverse=True)]==list(map(tuple,read('records/check.json')['padding']))
# Independently decode all packed records and literally price the child policies and aliases.
P=Path('records');I=read(P/'evidence-index.json');z=b''.join(base64.b64decode((P/x).read_bytes())for x in I['parts']);assert hashlib.sha256(z).hexdigest()==I['compressed_sha256'];data=gzip.decompress(z);assert hashlib.sha256(data).hexdigest()==I['payload_sha256'];E=json.loads(data);assert len(E)==494 and {k:hashlib.sha256(v.encode()).hexdigest()for k,v in E.items()}==I['files']
def names(C,g):return [t for j,t in enumerate(C)if int(g)>>j&1]
def partition(C,k,q):
 cells=collections.defaultdict(int)
 for i,t in enumerate(C):cells[enc(k,q,t)]|=1<<i
 return sorted(cells.values())
F=read(P/'family.json');total=0
for n,hist in [(48,(1,11)),(49,(1,21))]:
 C,b,M,p=D[817,hist];assert (len(C),b,M)==(n,6,928);V={}
 for pre in ['short','add']:
  for row in E[f'{pre}{n}.tsv'].splitlines():
   g,l,h,q=row.split(' ',3);U=names(C,g);assert calc(U,5,992,json.loads(q))[0]==int(l)<=int(h);assert g not in V;V[g]=int(l),int(h);total+=1
 for file,val in E.items():
  if file.startswith(f'ref{n}/')and file.endswith('.out'):
   g=file.split('/')[-1][:-4];l,h,*tail=val.strip().split(' ');assert l==h and calc(names(C,g),5,992,json.loads(' '.join(tail[3:])))[0]==int(l);V[g]=int(l),int(h)
 f=next(x for x in F if x['n']==n);best=[];cat=[137,138,139,129,130,131,132,133]
 for row in E[f'all{n}.tsv'].splitlines():
  a,cap,*g=row.split();a=int(a);k=cat[a%10];q=f'{a//10:06}';assert partition(C,k,q)==sorted(map(int,g));lo=sum(V[x][0]for x in g);hi=sum(V[x][1]for x in g);assert hi<=f['score']
  if hi==f['score']:assert lo==hi;best.append(a)
 assert sorted(best)==sorted(x['code']for x in f['winners'])
 for x in f['winners']:
  assert calc(C,6,928,x['p'])[0]==f['score'];assert all(partition(C,cat[a%10],f'{a//10:06}')==sorted(int(g[0])for g in x['cells'])for a in x['spell'])
 print('physical competing width6',n,len(E[f'all{n}.tsv'].splitlines()),best,flush=True)
assert total==5355
C,b,M,p=D[1507,(12,12,2)];W={};stats=collections.Counter();gap=0
for row in E['alias-focus.txt'].splitlines():
 if row.startswith('W '):
  _,f,g,v,q=row.split(' ',4);assert calc(names(C,g),4,1022^int(f),json.loads(q))[0]==int(v);W[int(f),g]=int(v)
for row in E['alias-focus.txt'].splitlines():
 if row.startswith('A '):
  _,ki,qi,kj,qj,a,b,c,t,*es=row.split();part=partition(C,int(ki),qi);assert part==partition(C,int(kj),qj)==sorted(int(ent.split(':')[0])for ent in es)
  vals=[]
  for ent in es:
   g,i,j=ent.split(':');assert W[(1022^M)^(1<<4),g]==int(i)>=int(j)==W[(1022^M)^(1<<5),g];vals.append((int(i),int(j)))
  x,y=map(sum,zip(*vals));assert (x,y,x)==(int(a),int(b),int(c));stats['classes']+=1;stats['strict']+=x>y;gap=max(gap,x-y)
assert (stats['classes'],stats['strict'],len(W),gap)==(799,756,2094,8)
print('5355 child witnesses; 799 aliases, 756 strict, gap8, 2094 child masks',flush=True)
# Independent literal validation of all displayed recourse palettes, plus exhaustive one-question example.
C,b,M,p=D[817,()];groups=collections.defaultdict(list)
for t in C:groups[enc(p[0],p[1],t)].append(t)
def fits(U,k,q,j,s):
 d={}
 for t in U:
  a,z=enc(j,s,t),enc(k,q,t)
  if a in d and d[a]!=z:return False
  d[a]=z
 return True
rows=[r.split()for r in E['cover.out'].splitlines()if r.startswith('G ')];assert len(rows)==248
for r in rows:
 palette=[(int(x.split(':')[0]),x.split(':')[1])for x in r[12:]];assert len(palette)==int(r[11]);assert all(any(fits(U,int(r[2]),r[3],j,s)for j,s in palette)for U in groups.values())
coarse={enc(129,'02',t)for t in C};assert len(coarse)==4;labels=[enc(129,'02',t)for t in C];branch=[enc(p[0],p[1],t)for t in C];best=bestw=bestcond=0
for a in itertools.product('0123456789',repeat=3):
 q=''.join(a)
 for k in [137,138,139,129,130]:
  c=collections.defaultdict(collections.Counter);cw=collections.defaultdict(collections.Counter);cx=collections.defaultdict(collections.Counter)
  for t,l,y in zip(C,labels,branch):
   s=enc(k,q,t);c[s][l]+=1;cw[s][l]+=w(t);cx[y,s][l]+=w(t)
  best=max(best,sum(max(x.values())for x in c.values()));bestw=max(bestw,sum(max(x.values())for x in cw.values()));bestcond=max(bestcond,sum(max(x.values())for x in cx.values()))
assert (best,bestw,bestcond)==(815,840,840);print('248 valid recourse palettes; independent exhaustive G02 example',best,bestw,bestcond,flush=True)
