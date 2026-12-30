from pathlib import Path
import itertools, math, collections, json, fractions, hashlib
P=Path('.')
def score(q,t,kind,cut=0):
 if kind=='G':
  a=[int(i<len(t) and x==t[i]) for i,x in enumerate(q)]
  return (sum(a[:cut]),sum(a[cut:])) if cut else (sum(a),)
 if kind=='Y':return (sum(x in set(t) for x in q),)
 if kind=='R':return tuple(sum(q[j:j+k] in t for j in range(len(q)-k+1)) for k in range(len(q),1,-1))
 if kind=='L':
  a=[[0]*(len(t)+1) for _ in range(len(q)+1)]
  for i,x in enumerate(q,1):
   for j,y in enumerate(t,1):
    a[i][j]=max(a[i-1][j],a[i][j-1],a[i-1][j-1]+(x==y))
  return (a[-1][-1],)
 raise ValueError(kind)
def weight(t):return math.factorial(9-len(t))
def stats(v):return [sum(weight(t)*s for t,s in v.items()),sum(s>0 for s in v.values()),sum(s<0 for s in v.values()),sum(s==0 for s in v.values())]
A=[]; N=0; W=0
for k in range(10):
 for tup in itertools.permutations('0123456789'.replace(str(k),''),k):
  t=''.join(tup);N+=1;W+=weight(t)
  if score('000344568',t,'Y')==(9,) and score('80655437',t,'G',4)==(1,2):A.append(t)
assert N==986410 and W==3628800 and len(A)==7329
B=[t for t in A if score('8016513',t,'G',5)==(1,1) and score('815164',t,'G',3)==(0,0)]
C=[t for t in B if score('4860',t,'G',2)==(0,1)]
assert len(B)==375 and len(C)==129 and sum(map(weight,C))==138
assert sorted(C)==[x.split()[0] for x in (Path('work/parent4')).read_text().splitlines()[1:]]
print('universe',N,W,'A/B/C',len(A),len(B),len(C),'mass',sum(map(weight,C)))
def literal_play(p,t,b,U):
 trace=[]
 while len(p)==2:
  cmd,edges=p;op,q,*cut=cmd.split();cut=int(cut[0]) if cut else 0
  assert q.isdigit() and 1<=len(q)<=9 and ((op=='G' and ((len(q)==1 and cut==0) or 1<=cut<len(q))) or (op in 'YRL' and cut==0))
  r=score(q,t,op,cut);fee=1+(len(q) in U);b=max(0,b-fee);U=U|{len(q)}
  trace.append([cmd,list(r),fee,b]);m=[sub for v,sub in edges if tuple(v)==r];assert len(m)==1;p=m[0]
 cmd,=p;op,q=cmd.split();assert op=='S'
 return (b if q==(t or '-') else -1),trace+[cmd]
def rawplay(p,T,b,U):
 if p is None:
  winner=min(T,key=lambda t:(-weight(t),t))
  return ({t:(b if t==winner else -1) for t in T} if (b+1)*weight(winner)>sum(map(weight,T)) else {t:0 for t in T})
 if p[0]=='guess':return {t:(b if t==p[1] else -1) for t in T}
 if p[0]=='pass':return dict.fromkeys(T,0)
 k,q,children=p
 op='G' if k<137 else {137:'Y',138:'L',139:'R'}[k]
 cut=k-128 if op=='G' else 0
 assert (op!='G' or (cut==0 and len(q)==1) or 0<cut<len(q)) and 1<=len(q)<=9 and q.isdigit()
 g=collections.defaultdict(list)
 for t in T:g[score(q,t,op,cut)].append(t)
 m={}
 for t,s in children:
  assert t in T
  r=score(q,t,op,cut);assert r not in m;m[r]=s
 out={}
 for r,sub in g.items():out.update(rawplay(m.get(r),sub,max(0,b-1-(len(q) in U)),U|{len(q)}))
 return out
def load(n):return json.loads((P/n).read_text())
base={m:rawplay(load('inputs/A.'+m+'.json'),A,8,{8,9}) for m in ('native','positive','rescue','onewrong')}
for m,val in base.items():print(m,'A',stats(val))
assert [stats(base[x])[0] for x in ('native','positive','rescue','onewrong')]==[22089,22076,22088,22077]
for m,prev,desired in [('zero2','positive',[181,127,0,2]),('signed1','onewrong',[181,128,1,0])]:
 phy=load('cert/129.'+m+'.physical.json');r={t:literal_play(phy,t,5,{4,6,7,8,9}) for t in C}
 assert stats({t:s for t,(s,h) in r.items()})==desired
 assert {t:(s,h) for t,s,h in load('cert/129.'+m+'.traces.json')}==r
 raw=rawplay(load('cert/129.'+m+'.json'),C,5,{4,6,7,8,9}); assert raw=={t:s for t,(s,h) in r.items()}
 whole=rawplay(load('cert/A.'+m+'.json'),A,8,{8,9});assert whole==base[prev]|raw
 ancestor=rawplay(load('cert/375.'+m+'.json'),B,6,{6,7,8,9}); assert ancestor=={t:whole[t] for t in B}
 print(m,stats(raw),stats(ancestor),stats(whole),'129 literal traces match; outside 129 exact',len(A)-len(C))
for m,expected in [('all-one',fractions.Fraction(66242,3)),('all',fractions.Fraction(66248,3))]:
 ex={t:fractions.Fraction() for t in C};pr=fractions.Fraction()
 for r in load('cert/lottery-'+m+'.json'):
  prob=fractions.Fraction(*r['p']);pr+=prob
  v=rawplay(r['tree'],C,5,{4,6,7,8,9})
  if m=='all-one':assert sum(x<=0 for x in v.values())<=1
  for t in C:ex[t]+=prob*v[t]
 assert pr==1 and min(ex.values())>=1
 v=base['positive']|ex
 assert sum(weight(t)*s for t,s in v.items())==expected
 print('lottery',m,'129',sum(weight(t)*s for t,s in ex.items()),'A',expected,'min',min(v.values()))
rows=[x.split() for x in (P/'cert/final-root.tsv').read_text().splitlines()[1:]]
dist=collections.Counter()
for kind,q,m,a,b in rows:
 assert a==b
 if int(a)>=0:dist[int(a)]+=int(m)
assert dist=={162:800,166:200,168:200,173:400,175:400,179:200,180:200,181:200}
roots=[(str(k),f'24{a}8{b}8301') for k in [4,5] for a in range(10) for b in range(10)]
def partition(q,cut):return frozenset(frozenset(t for t in C if score(q,t,'G',cut)==r) for r in set(score(q,t,'G',cut) for t in C))
part=partition('246858301',4)
assert len(roots)==200 and all(partition(q,int(k))==part for k,q in roots)
F=[t for t in C if score('246858301',t,'G',4)==(2,3)]
assert len(F)==18 and sum(map(weight,F))==20
print('physical optimal roots',len(roots),'partition equal; paid class histogram',dict(sorted(dist.items())),'hardcell',len(F),sum(map(weight,F)))
print('PASS independently literal protocol + arithmetic; classification completeness depends on separately replayed source/cert')

