import itertools as I, json, math, collections as C, pathlib, bisect, random
P=pathlib.Path(__file__).resolve().parent
if (P/'frozen').is_dir():P=P/'frozen'
D='0123456789'
def green(q,t,c):
 return (sum(q[i]==t[i] for i in range(min(c,len(t)))),sum(q[i]==t[i] for i in range(c,min(len(q),len(t)))))
def read(k,q,t):
 assert 0<=len(q)<=9 and all(x in D for x in q)
 if not q:return 0
 if k==137:return sum(t.count(x) for x in q)
 if k==138:
  tails=[]
  for x in q:
   j=t.find(x)
   if j<0:continue
   h=bisect.bisect_left(tails,j)
   if h==len(tails):tails.append(j)
   else:tails[h]=j
  return len(tails)
 if k==139:return tuple(sum(t.find(q[i:i+l])>=0 for i in range(len(q)-l+1)) for l in range(2,len(q)+1))
 c=k-128;assert (len(q)==1 and c==0) or 1<=c<len(q)
 return green(q,t,c)
# Ordering must match original comparator (RED lengths reversed)
def order(k,v):return v[::-1] if k==139 else v
def weight(t):return 1 if len(t)==9 else 2
def partition(k,q,ts):
 o=C.defaultdict(list)
 for t in ts:o[read(k,q,t)].append(t)
 return o
def eval_(ts,b,used,tree,ret=None):
 assert b>=0 and ts
 if tree is None:
  g=min(ts,key=lambda t:(-weight(t),t));w=weight(g)
  val=b*w-sum(weight(t) for t in ts if t!=g)
  if ret is not None:
   for t in ts:
    assert t not in ret
    ret[t]=(b*weight(t) if t==g else -weight(t)) if val>0 else 0
  return max(0,val)
 k,q,cs=tree;fee=1+(len(q) in used);assert b>=fee
 gs=partition(k,q,ts);m={}
 for t,x in cs:
  label=read(k,q,t);assert t in gs[label] and label not in m;m[label]=x
 return sum(eval_(group,b-fee,used|{len(q)},m.get(label),ret) for label,group in gs.items())

def load(p):return json.loads((P/p).read_text())
B=(P/'work/parent.txt').read_text().split()
Z=partition(131,'48205',B)[(1,0)]
target=sorted(tuple(sorted(x)) for x in partition(129,'062',Z).values())
aliases=[]
for q in map(''.join,I.product(D,repeat=3)):
 for k in [129,130,137,138,139]:
  if sorted(tuple(sorted(x))for x in partition(k,q,Z).values())==target:aliases.append((k,q))
assert aliases==[(129,'062')]
# independent LCS clique and RED edge set cover: shortest walks BFS on (last vertex, covered-pair mask)
c=load('cert/mergedcross.json')[0];old=lambda t:read(130,'4860',t) if read(130,'4860',t) not in [(0,0),(1,0)] else (-1,-1)
W=[t for t,y in c['lcs_witness']];assert len(set(map(old,W)))==5
assert max(max(len(x),len(y))-read(138,x,y)for x,y in I.combinations(W,2))==3
pairs=c['pairs'];e=[{x[i:i+2]for i in range(len(x)-1)}^{y[i:i+2]for i in range(len(y)-1)}for x,y in pairs];assert all(old(x)!=old(y) for x,y in pairs)
E={(a,b):sum(1<<i for i,g in enumerate(e)if a+b in g)for a in D for b in D};S={(x,0)for x in D}
for _ in range(8):S={(b,v|E[a,b])for a,v in S for b in D}
res={v for _,v in S};goal=(1<<len(pairs))-1;assert goal not in res and all(goal^(1<<i) in res for i in range(len(pairs)))
# RED length run vector vs distinct additive code. Only runs length>=2 affect it.
code=[0,0,1,5,12,20,26,28,9,16]
def pars(n,m=2):
 yield ()
 for k in range(m,n+1):
  for z in pars(n-k,k):yield (k,*z)
pairs2=[(sum(code[k]for k in z),tuple(sum(max(k-j+1,0)for k in z)for j in range(2,10)))for z in pars(9)]
assert len({a for a,b in pairs2})==len({b for a,b in pairs2})==len(pairs2)==30
# Calculate both legacy-label prediction errors and mixed mass of all 253 witness rows with direct observation.
n=0
for mode in [0,137,138,139]:
 for l in (P/f'cert/channel{mode}.tsv').read_text().splitlines():
  w,k,err,raw,quot,arity,sing,sw,mix,mw=l.split();k=int(k);err=int(err);minor={t for t in Z if old(t)==(-1,-1) and read(130,'4860',t)==(1,0)}
  def stats(q):
   g=partition(k,q,Z);s=sum(len(x)==1 for x in g.values());m=sum(len(x) for x in g.values()if any(t in minor for t in x) and any(t not in minor for t in x));e=sum(min(sum(t in minor for t in x),sum(t not in minor for t in x))for x in g.values());return e,s,m
  se,ss,sm=stats(sw);me,ms,mm=stats(mw);assert (se,ss,me,mm)==(err,int(sing),err,int(mix));n+=1
assert n==253
print('independent unique physical alias, merged LCS/RED obstruction, 30 RED codes and 253 channel witness rows PASS')
