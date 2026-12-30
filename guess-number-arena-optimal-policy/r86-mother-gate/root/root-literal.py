import itertools,json,math,hashlib
from collections import Counter,defaultdict
from functools import lru_cache
from pathlib import Path
from fractions import Fraction
@lru_cache(maxsize=None)
def read(action,t):
 k,q,*d=action.split()
 if k=='G':
  pos=[i for i,x in enumerate(q) if i<len(t) and t[i]==x]
  return (len(pos),) if not d else (sum(i<int(d[0]) for i in pos),sum(i>=int(d[0]) for i in pos))
 if k=='Y':return (len([x for x in q if x in set(t)]),)
 if k=='R':return tuple(sum(t.find(q[i:i+j])>=0 for i in range(len(q)-j+1)) for j in range(len(q),1,-1))
 assert k=='L'
 # independent patience algorithm: unique positions in target, longest strictly increasing subsequence
 from bisect import bisect_left
 tails=[]
 for x in q:
  j=t.find(x)
  if j<0:continue
  p=bisect_left(tails,j)
  if p==len(tails):tails.append(j)
  else:tails[p]=j
 return (len(tails),)
def groups(a,g):
 z=defaultdict(list)
 for t in g:z[read(a,t)].append(t)
 return z
# derive from all missing-n digit permutations; prune at each fixed positional test.
board=[]
for n in range(6,10):
 for p in itertools.permutations('0123456789'.replace(str(n),''),n):
  if not set('034568').issubset(p):continue
  if any(tuple(sum(i<n and p[i]==q[i] for i in range(l,h)) for l,h in ((0,c),(c,len(q))))!=r for q,c,r in [('80655437',4,(1,2)),('8016513',5,(1,1)),('815164',3,(0,0))]):continue
  board.append(''.join(p))
board.sort()
w=lambda t:math.factorial(9-len(t))
gate=groups('G 4860 2',board); H=gate[(0,1)];red=groups('R 25046',H); hard=red[read('R 25046',H[0])]
assert [sorted(row.split()[1:]) for row in Path("cert/site.txt").read_text().splitlines()]==[sorted(v) for k,v in sorted(gate.items())]
F=json.load(open('cert/frontier.json'));E=F['edges']; assert hard==F['hard'] and (len(board),sum(map(w,board)),len(H),sum(map(w,H)),len(hard),sum(map(w,hard)))==(375,400,129,138,45,47)
def cmdcode(k,q):
 return ("G "+q+(" "+str(k-128) if len(q)>1 else "")) if k<137 else {137:"Y ",138:"L ",139:"R "}[k]+q
cell=groups("G 02 1",hard)[read("G 02 1",H[0])]
assert sorted(cell)==H[:12]
r=Path("pins/refined-25046-0.tsv").read_text().split()
pairs=set()
for k,q in zip(r[5::2],r[6::2]):
 collisions=[v for v in groups(cmdcode(int(k),q),cell).values() if len(v)>1]
 assert len(collisions)==1 and len(collisions[0])==2
 pairs.add(tuple(sorted(collisions[0])))
assert pairs==set(tuple(sorted(e)) for e in E)
print("seven collision pairs independently reconstructed")
def cmds(n):
 for p in itertools.product('0123456789',repeat=n):
  q=''.join(p)
  for i in range(1,n):yield f'G {q} {i}'
  if n==1:yield f'G {q}'
  for k in 'YLR':yield f'{k} {q}'
all7=[];counts=[]
for n in (1,2,3):
 pp=set()
 for a in cmds(n):
  part=tuple(sorted(tuple(v) for v in groups(a,hard).values()))
  pp.add(part)
  if all(read(a,x)!=read(a,y) for x,y in E):all7.append(a)
 counts.append(len(pp))
assert counts==[8,114,729]
print('45 fresh projected counts',counts,'all-seven literal actions',all7)
assert set(all7)=={'L 187','L 314','L 413','R 514'}
# literal tree replay, check consistent source-signal and full terminal capacity
def play(tree,t):
 b=6;u={6,7,8,9};tr=[]
 while len(tree)>1:
  a,rows=tree
  lab=read(a,t)
  assert len(rows)==len(dict((tuple(r),s) for r,s in rows))
  k=len(a.split()[1]);fee=1+(k in u);b-=fee;assert b>=0;u.add(k)
  tree=dict((tuple(r),s) for r,s in rows)[lab];tr.append((a,lab,fee,b))
 assert tree[0][:2]=='S ' and tree[0][2:] in board
 return (b if tree[0][2:]==t else -1),tr
for ticket in json.load(open('cert/whole-tickets.json')):
 z={};obs={};cost=0
 for t in board:
  val,tr=play(ticket['tree'],t);z[t]=val;n=3 if t in hard else 2 if t in H else 1;pref=tr[:n];assert len(pref)==n and pref[0][0]=='G 4860 2'
  if n>=2:assert pref[1][0]=='R 25046'
  if n==3:assert pref[2][0]==ticket['cmd']
  obs[t]=tuple((a,l) for a,l,f,b in pref);cost+=w(t)*sum(f for a,l,f,b in pref)
 assert cost==585 and all(obs[x]!=obs[y] for i,(x,y) in enumerate(E) if ticket['require']>>i&1)
 assert (sum(v>0 for v in z.values()),sum(v<0 for v in z.values()),sum(v==0 for v in z.values()),sum(w(t)*v for t,v in z.items()))==(ticket['positive'],ticket['wrong'],ticket['zero'],ticket['score'])
 assert sum(z[t]>0 for t in hard)==ticket['hardpos']
 print(ticket['cmd'],cost,ticket['positive'],ticket['wrong'],ticket['score'])
# Independently apply original 375 tree outside H and R85 literal tree inside H.
parent=json.load(open("pins/parent375.json"))
suffix=json.load(open("pins/fixed-tickets.json"))["2"][0]["tree"]
def legacy(tree,t,cell,b,u):
 if tree is None:
  choice=min(cell,key=lambda x:(-w(x),x))
  return b if choice==t else -1
 if tree[0]=="guess":return b if tree[1]==t else -1
 if tree[0]=="pass":return 0
 k,q,rs=tree;action=cmdcode(k,q);val=read(action,t)
 d={read(action,x):s for x,s in rs};subcell=groups(action,cell)[val]
 return legacy(d.get(val),t,subcell,b-1-(len(q) in u),u|{len(q)})
def native_suffix(tree,t,b,u):
 while len(tree)>1:
  a,rs=tree;fee=1+(len(a.split()[1]) in u);b-=fee;u.add(len(a.split()[1]))
  tree=dict((tuple(k),s) for k,s in rs)[read(a,t)]
 return b if tree[0]=="S "+t else -1
base={t:legacy(parent,t,board,6,{6,7,8,9}) if t not in H else native_suffix(suffix,t,5,{4,6,7,8,9}) for t in board}
assert sum(v>0 for v in base.values())==374 and sum(v<0 for v in base.values())==1
print("base prefix 374 positive, 1 wrong; score",sum(w(t)*v for t,v in base.items()))
# Recompute 127 maxima from all independent third partitions: verify every author's row genuine mask and exact partition, corrected caps.
sub=lambda m:tuple(t for i,t in enumerate(hard) if m>>i&1)
ref={int(x[0]):int(x[2])for x in map(str.split,Path('cert/refine.tsv').read_text().splitlines())}
lower=[0]*128;upper=[0]*128;seen=set()
for line in Path('cert/cover.tsv').read_text().splitlines():
 v=line.split()
 if v[0]!='row':continue
 _,width,cmd,mask,L,U,*ls=v; k,q=cmd.split(':');k=int(k);a=('G '+q+(' '+str(k-128) if len(q)>1 else '')) if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
 partition=tuple(sorted(tuple(s) for s in groups(a,hard).values()))
 assert (int(width),partition) not in seen;seen.add((int(width),partition))
 actual=sum((read(a,x)!=read(a,y))<<i for i,(x,y) in enumerate(E));assert actual==int(mask)
 expected=sorted(tuple(sub(int(v0.split('/')[0]))) for v0 in ls);assert tuple(expected)==partition
 low=up=0
 for cell in ls:
  m,l,u,_=cell.split('/');m,l,u=map(int,(m,l,u));low+=l;up+=min(u,max(l,ref.get(m,u)))
 assert low==int(L)
 if actual==127:
  print("full-seven third",a,low,up);assert low==up=={"L 187":35,"L 314":30,"L 413":29,"R 514":35}[a]
 for z in range(1,128):
  if z&actual==z:lower[z]=max(lower[z],low);upper[z]=max(upper[z],up)
every=set()
for n in (1,2,3):
 for a in cmds(n):
  if any(read(a,x)!=read(a,y) for x,y in E):
   every.add((n,tuple(sorted(tuple(s) for s in groups(a,hard).values()))))
assert every==seen
assert all(lower[z]==upper[z]==F['opt'][str(z)] for z in range(1,128))
print('all',len(seen),'nonempty-edge physical partition rows; 127 exact compressed maxima',dict(Counter(lower[1:])))
print('root literal independent 9*375 playback PASS')
