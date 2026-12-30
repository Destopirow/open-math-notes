from pathlib import Path
import itertools,math,collections,json,hashlib,fractions
P=Path('.')
# independent prior root literal response functions, separate from author
def score(q,t,kind,cut=0):
 if kind=='G':
  a=[int(i<len(t) and x==t[i]) for i,x in enumerate(q)]
  return (sum(a[:cut]),sum(a[cut:])) if cut else (sum(a),)
 if kind=='Y':return (sum(x in set(t) for x in q),)
 if kind=='R':return tuple(sum(q[j:j+k] in t for j in range(len(q)-k+1)) for k in range(len(q),1,-1))
 if kind=='L':
  a=[[0]*(len(t)+1) for _ in range(len(q)+1)]
  for i,x in enumerate(q,1):
   for j,y in enumerate(t,1):a[i][j]=max(a[i-1][j],a[i][j-1],a[i-1][j-1]+(x==y))
  return (a[-1][-1],)
 raise ValueError(kind)
def weight(t):return math.factorial(9-len(t))
def parse(cmd):
 op,q,*cut=cmd.split();cut=int(cut[0])if cut else 0
 assert q.isdigit() and 1<=len(q)<=9 and ((op=='G' and ((len(q)==1 and cut==0) or 1<=cut<len(q))) or (op in 'YRL' and cut==0))
 return op,q,cut
def resp(cmd,t):
 op,q,cut=parse(cmd);return score(q,t,op,cut)
def phy(p,t,b,U):
 while len(p)==2:
  cmd,edges=p;op,q,cut=parse(cmd);r=score(q,t,op,cut);b=max(0,b-1-(len(q)in U));U=U|{len(q)}
  m=[v for x,v in edges if tuple(x)==r];assert len(m)==1;p=m[0]
 cmd,=p;op,q=cmd.split();assert op=='S'
 return b if q==(t or '-')else -1
def stats(v):return [sum(weight(t)*s for t,s in v.items()),sum(s>0 for s in v.values()),sum(s<0 for s in v.values()),sum(s==0 for s in v.values())]
def read(n):return json.loads((P/n).read_text())
def partition(cmd,T):
 g=collections.defaultdict(list)
 for t in T:g[resp(cmd,t)].append(t)
 return g
A=[];N=W=0
for k in range(10):
 for tup in itertools.permutations('0123456789'.replace(str(k),''),k):
  t=''.join(tup);N+=1;W+=weight(t)
  if score('000344568',t,'Y')==(9,) and score('80655437',t,'G',4)==(1,2):A.append(t)
B=[t for t in A if score('8016513',t,'G',5)==(1,1) and score('815164',t,'G',3)==(0,0)]
C=sorted(t for t in B if score('4860',t,'G',2)==(0,1))
assert (N,W,len(A),len(B),len(C),sum(map(weight,C)))==(986410,3628800,7329,375,129,138)
assert C==[x.split()[0]for x in (P/'inputs/parent4').read_text().splitlines()[1:]]
U={4,6,7,8,9}
print('literal board',N,W,len(A),len(B),len(C),sum(map(weight,C)),flush=True)
vmap={}
for name,expect in [('04.strict',[174,129,0,0]),('04.signed',[175,128,1,0]),('04020.signed',[174,128,1,0]),('04020.zero',[174,127,0,2])]:
 p=read('cert/'+name+'.physical.json');vmap[name]=v={t:phy(p,t,5,U)for t in C};assert stats(v)==expect;print(name,stats(v),flush=True)
g=partition('G 04020 1',C);H=max(g.values(),key=len);assert len(H)==41 and all(weight(t)==1 for t in H)
rows=[x.split(maxsplit=4)for x in (P/'cert/deletion-d.tsv').read_text().splitlines()if x.startswith('65 ')]
assert len(rows)==41 and set(H)=={x[1]for x in rows};assert all(int(r[2])<=38 for r in rows if r[3]=='0')
def compact(p,full,good,b,U,d,zero):
 if p is None or p[0]=='guess':
  if p is None:
   assert good and len(good)==1
   t=good[0]
  else:t=p[1]
  if zero and d in full and len(full)>1:
   assert len(full)==2 and b==1
   return dict.fromkeys(full,0)
  return {x:b if x==t else -1 for x in full}
 k,q,E=p;cmd=('G '+q+((' '+str(k-128))if len(q)>1 else ''))if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
 G=partition(cmd,full);sub={resp(cmd,t):v for t,v in E};assert len(sub)==len(E) and all(t in good for t,v in E)
 v={}
 for r,T in G.items():
  gg=[t for t in T if t in good]
  if not gg:
   assert T==[d];v[d]=b-1-(len(q)in U) # sole excluded name, own branch; never invoked by these tickets
   raise AssertionError('unexpected singleton exclusion')
  v.update(compact(sub.get(r),T,gg,b-1-(len(q)in U),U|{len(q)},d,zero))
 return v
author={(m,d):(v,a,b,c,tuple(w),hs)for m,d,v,a,b,c,w,hs in read('cert/04020.witness-vectors.json')}
pairs=set();losers=[]
for _,d,s,flag,tree in rows:
 if flag=='0':continue
 assert int(s)==39;losers.append(d)
 for zero,mode in [(False,'signed'),(True,'zero')]:
  v=compact(json.loads(tree),H,[t for t in H if t!=d],4,U|{5},d,zero)
  if not zero:assert v=={t:(-1 if t==d else 1)for t in H}
  V=vmap['04020.'+mode]|v;assert stats(V)==([174,127,0,2]if zero else [174,128,1,0])
  w=tuple(t for t in C if V[t]<=0);h=hashlib.sha256(json.dumps(V,sort_keys=True).encode()).hexdigest();assert author[mode,d]==(*stats(V),w,h)
  if zero:pairs.add(w)
assert len(losers)==9 and len(pairs)==7
print('deletions',len(rows),'nine possible wrong names',losers,'seven witnessed pairs',len(pairs),'uniform 8/9,7/9',flush=True)
def sig(cmd):return frozenset(frozenset(v) for v in partition(cmd,C).values())
def cmd(k,q):return ('G '+q+((' '+str(k-128))if len(q)>1 else ''))if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
upper={(int(k),q):(int(a),int(b))for k,q,_,a,b in (x.split()for x in (P/'cert/cheap-upper.tsv').read_text().splitlines()[1:])}
r=[x.split()for x in (P/'cert/cheap-alias.tsv').read_text().splitlines()]
assert len(upper)==45 and len(r)==1455
for w,k,q,kk,qq,a,b in r:
 assert int(w)==len(q)==len(qq) and (int(a),int(b))==upper[int(kk),qq]
 assert sig(cmd(int(k),q))==sig(cmd(int(kk),qq))
assert sum(x[5]=='174'for x in r)==101 and [x[2]for x in r if x[6]=='175']==['04']
print('all 1455 physical necessary-screen aliases independently partition matched, 45 classes, optimum 101/1',flush=True)
# Independent direct checks of paid optimal and two runner classes, fixed dual distributions
for pat,expected in [('24{}8{}8301',((18,18),(18,18,18,18,18))),('74{}8{}0381',((19,18),(5,19,19,1,18)))]:
 for a,b,c in itertools.product('0123456789','0123456789',(4,5)):
  G=partition('G '+pat.format(a,b)+' '+str(c),C)
  vals=tuple(tuple(len(G[score(pat.format(a,b),t,'G',c)])for t in z)for z in [('046258317','276458310'),('046257381','046258317','046758312','276450381','276458310')])
  assert vals==expected
F=fractions.Fraction
for alpha,coef,cheap,runner,target in [(F(1,2),F(2,3),174,F(2),F(542,3)),(F(3,5),F(5,8),175,F(11,5),F(723,4))]:
 assert all(F(s)+coef*(d-alpha)<=181 for s,d in [(181,alpha),(180,F(2)),(180,runner),(179,F(3)),(cheap,F(4))])
 assert 181-coef*(1-alpha)==target
print('paid leaders/runner 400 literal alias group sizes and rational envelopes verified; 542/3,723/4 upper only',flush=True)
