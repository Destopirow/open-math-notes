"""Independent literal response (no C++ or upstream JS imports), native signs and exact affine witnesses."""
import pathlib as P, json,math,itertools
from collections import defaultdict
W=P.Path('work');J=lambda p:json.loads(P.Path(p).read_text());wt=lambda t:math.factorial(9-len(t))
def obs(k,q,t):
 assert q.isascii() and q.isdigit() and 1<=len(q)<=9
 if k==137:return (sum(c in t for c in q),)
 if k==138:
  old=[0]*(len(t)+1)
  for c in q:
   new=[0]
   for j,e in enumerate(t):new.append(max(new[-1],old[j+1],old[j]+(c==e)))
   old=new
  return (old[-1],)
 if k==139:return tuple(sum(q[i:i+d] in t for i in range(len(q)-d+1))for d in range(len(q),1,-1))
 assert (len(q)==1 and k==128) or (128<k<128+len(q))
 v=[int(i<len(t) and d==t[i])for i,d in enumerate(q)];c=k-128
 return (sum(v),) if len(q)==1 else (sum(v[:c]),sum(v[c:]))
def groups(C,k,q):
 g=defaultdict(list)
 for t in C:g[obs(k,q,t)].append(t)
 return g
def vec(C,b,M,p,w):
 if not p:
  top=min(C,key=lambda t:(-w[t],t))
  if (b+1)*w[top]<=sum(w[t]for t in C):return {t:(0,'z')for t in C}
  return {t:((b,'w')if top==t else(-1,'l'))for t in C}
 k,q,ch=p;f=1+((M>>len(q))&1);assert b>=f
 g=groups(C,k,q);s={}
 for t,c in ch:
  y=obs(k,q,t);assert t in C and y not in s;s[y]=c
 return {t:z for y,sub in g.items() for t,z in vec(sub,b-f,M|1<<len(q),s.get(y),w).items()}
def signed(v,w):return [sum(w[t]*z for t,(z,l)in v.items())]+[sum(l==d for z,l in v.values())for d in 'wlz']
def code(y):return sum(10**j*a for j,a in enumerate(reversed(y)))
def outside(p,path=()):
 if path in {(11,11),(11,20)}:return 'changed'
 if not p or len(path)>=2:return p
 k,q,children=p;return [k,q,[[t,outside(z,path+(code(obs(k,q,t)),))] for t,z in children]]

names=J('inputs/names-1507.json');ledger=J(W/'native.json');up=J('inputs/r43-ledger.json');w={t:wt(t)for t in names}
phys=next(x for x in J('inputs/physical.json')if x['n']==1507);assert phys['prefix']==[['Y','000344568',0,[9]],['G','80655437',4,[3,0]]]
terms=[];nw=mass=0
for n in range(10):
 for a in itertools.permutations('0123456789'.replace(str(n),''),n):
  nw+=1;mass+=math.factorial(9-n)
  if not {'0','3','4','5','6','8'}<=set(a):continue
  t=''.join(a)
  if obs(132,'80655437',t)==(3,0):terms.append(t)
assert nw==986410 and mass==math.factorial(10) and set(terms)==set(names) and len(terms)==1507
old=J('inputs/installed-1507.json');new=J('plans/installed-1507.json');assert outside(old)==outside(new)
assert signed(vec(names,8,768,old,w),w)==up['after']==[5715,1507,0,0] and signed(vec(names,8,768,new,w),w)==ledger['post']==[5719,1507,0,0]
for st,f in zip(ledger['stages'],['green134','red105','green105']):
 C=names;p=old;b=8;M=768
 for y in [11,st['y']]:
  k,q,ch=p;g=groups(C,k,q);r,=[a for a in g if code(a)==y];p,=[c for t,c in ch if obs(k,q,t)==r];C=g[r];b-=1+(M>>len(q)&1);M|=1<<len(q)
 assert(b,M)==(6,864) and signed(vec(C,b,M,p,w),w)==st['olds']
 plan=J('plans/'+f+'.json');assert signed(vec(C,b,M,plan,w),w)==st['sig']
 k,q,ch=plan;g=groups(C,k,q)
 for y,rep,n,z,v in st['kids']:
  s=g[obs(k,q,rep)];assert s[0]==rep and len(s)==n and sum(w[t]for t in s)==z
  t=next((c for r,c in ch if obs(k,q,r)==obs(k,q,rep)),None);assert signed(vec(s,b-1,992,t,w),w)[0]==v
print('Independent world and native signed before/after/alternate: PASS')
