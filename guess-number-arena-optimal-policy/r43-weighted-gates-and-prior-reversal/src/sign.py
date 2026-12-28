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
def rows(path):return [(int(k),int(l),int(h),json.loads(p))for _,k,l,h,p in [v.split(' ',4)for v in P.Path(path).read_text().splitlines()]]
# Enumerate all physical targets, not arbitrary permutations/sequences of the stated lengths.
names=J('inputs/names-1507.json');r42=J('inputs/r42-price-ledger.json');ledger=J(W/'ledger.json')
phys=next(x for x in J('inputs/physical.json')if x['n']==1507);assert phys['prefix']==[['Y','000344568',0,[9]],['G','80655437',4,[3,0]]]
terms=[];nw=mass=0
for n in range(10):
 ds='0123456789'.replace(str(n),'')
 for a in itertools.permutations(ds,n):
  nw+=1;mass+=math.factorial(9-n)
  if not {'0','3','4','5','6','8'}<=set(a):continue
  t=''.join(a)
  if obs(132,'80655437',t)==(3,0):terms.append(t)
assert nw==986410 and mass==math.factorial(10) and set(terms)==set(names) and len(terms)==1507
w={t:wt(t)for t in names};before=signed(vec(names,8,768,J('inputs/installed-1507.json'),w),w);after=signed(vec(names,8,768,J(W/'installed-1507.json'),w),w)
assert before==r42['priorSigned'][0]==ledger['before'] and after==ledger['after']==[5715,1507,0,0] and ledger['others']==r42['priorSigned'][1:]
def proofname(k):
 if k in {'h11-206518437','h20-806147523'}:return '.exact'
 if k in {'h11-106527438','h11-206517438','h20-806123457','h20-806142735'}:return '.full'
 return '.sol'
def code(y):return sum(10**j*a for j,a in enumerate(reversed(y)))
old=J('inputs/installed-1507.json');new=J(W/'installed-1507.json')
def outside(p,path=()):
 if path in {(11,11),(11,20)}:return 'changed'
 if not p or len(path)>=2:return p
 k,q,children=p;return [k,q,[[t,outside(z,path+(code(obs(k,q,t)),))] for t,z in children]]
assert outside(old)==outside(new)

for y in [11,20]:
 C=names;p=J('inputs/installed-1507.json');b=8;M=768
 for v in [11,y]:
  k,q,ch=p;g=groups(C,k,q);ys,= [a for a in g if code(a)==v];p,=[sub for t,sub in ch if obs(k,q,t)==ys];C=g[ys];b-=1+((M>>len(q))&1);M|=1<<len(q)
 assert (b,M)==(6,864)and C==J(W/f's{y}.json')['C']
 k,q,_=p;g=groups(C,k,q)
 st=ledger['stages'][str(y)]
 for x in st['groups']:
  query=next(a for a in g if code(a)==x['reply']);c=g[query];head='h'+str(y)+'-'+c[0]
  assert J(W/(head+'.json'))['C']==c and sum(w[t] for t in c)==x['mass']
  for j,l,h,p in rows(W/(head+proofname(head))):
   if head=='h11-3065184' and j==2:p=[137,'22222',[]] # literal fee-2 tie witness replacing stop
   assert p and 1+((992>>len(p[1]))&1)==j and h==l==x['fresh' if j==1 else 'paid']==signed(vec(c,5,992,p,w),w)[0]
   if j==1 and l<2*sum(w[t] for t in c):
    # Each width has an informative partition; refinement dominates a dummy of equal cost/stock.
    for d in range(1,5):
     assert any(len(groups(c,k0,q0))>1 for n in range(10**d) for q0 in [str(n).zfill(d)] for k0 in [137,138,139]+([128] if d==1 else list(range(129,128+d))))

# Off-prior policy vector fixes **the terminal action too**; it is not reoptimized on the test prior.
h='h20-806142735';C=J(W/(h+'.json'))['C'];assert len(C)==18 and (C[1],C[6])==('806142753','806241753')
bank=[{},{}];vals={}
def insert(tag,path,ix,d):
 w={t:d+int(i+1 in ix)for i,t in enumerate(C)};o=[]
 for j,l,u,p in rows(path):
  assert p and 1+((992>>len(p[1]))&1)==j and l==u
  v=vec(C,5,992,p,w);assert signed(v,w)[0]==l
  bank[j-1][tag]=[v[t][0] for t in C];o.append(l)
 vals[tag]=o
insert('base',W/(h+'.full'),[],1)
for i in range(1,19):
 for name,d in [(str(i),1),('half'+str(i),2)]:insert(name,W/('tilt/'+name+'.sol'),[i],d)
for tag,d in [('both',1),('seam',2)]:insert(tag,W/('tilt/'+tag+'.sol'),[2,7],d)
assert [vals[x]for x in ['base','2','7','both','seam']]==[[44,45],[48,47],[48,47],[50,50],[94,94]]
want=[[(44,4,2),(44,2,4)],[(45,2,2),(44,3,3)]]
planes=[]
for j in range(2):
 found={}
 for trip in want[j]:
  tag=next((t for t,v in bank[j].items()if (sum(v),v[1],v[6])==trip),None);assert tag is not None,(j,trip)
  found[tag]=list(trip)
 planes.append(found)
rays=[]
for i,t in enumerate(C):
 pair=[[],[]]
 for j in range(2):
  # At each end and at the midpoint we have exact bounds. Find a literal affine
  # witness crossing both endpoints of each half interval; convexity proves the chord upper.
  for a,b in [(0,1),(1,2)]:
   s=[2*vals['base'][j],vals['half'+str(1+i)][j],2*vals[str(i+1)][j]]
   tag=next(n for n,v in bank[j].items()if 2*sum(v)+a*v[i]==s[a] and 2*sum(v)+b*v[i]==s[b]);v=bank[j][tag];pair[j].append([sum(v),v[i],tag])
 rays.append({'name':t,'halves':pair,'double':vals[str(i+1)]})
# Barycentric extension on multi-target priors: exact on any face whose vertices
# and base share one attaining frozen policy in each fee class.
faces=[]
for sf,sp in [('2','1'),('base','base'),('2','base'),('base','1')]:
 vf,vp=bank[0][sf],bank[1][sp];assert sum(vf)==44 and sum(vp)==45
 ids=[i+1 for i in range(18)if [44+vf[i],45+vp[i]]==vals[str(i+1)]]
 faces.append({'support':ids,'witness':[sf,sp],'fresh':[vf[i-1]for i in ids],'paid':[vp[i-1]for i in ids]})
assert [len(f['support'])for f in faces]==[8,8,7,7]
print(json.dumps(dict(worlds=nw,mass=mass,before=before,after=after,feeRows=36,corners={k:vals[k]for k in ['base','2','7','both','seam']},squareWitnesses=planes,rays=rays,bonusSimplexes=faces),separators=(',',':')))
