"""Literal independently authored feedback, tree replay, rational duals and transport. No author imports."""
from pathlib import Path
from itertools import product,combinations
from collections import defaultdict
from fractions import Fraction as F
from functools import lru_cache
from bisect import bisect_left
import json,math
P=Path(__file__).resolve().parent
# Works at public archive root or outside a cold extraction
if (P/'cold').is_dir():P=P/'cold'
def J(p):return json.loads((P/p).read_text())
lines=(P/'inputs/base/inputs/parent4').read_text().splitlines()
C=[x.split()[0]for x in lines[1:]];w=[math.factorial(9-len(t))for t in C]
assert len(C)==len(set(C))==129 and sum(w)==138 and all(len(set(t))==len(t) for t in C)
# Physical LCS reduces to strict LIS of target position sequence since target digits unique.
@lru_cache(None)
def feedback(a,t):
 k,q,*z=a.split();assert 1<=len(q)<=9 and q.isdigit()
 if k=='G':
  hit=lambda i: i<len(t) and q[i]==t[i]
  if len(q)==1:
   assert not z;return (int(hit(0)),)
  assert len(z)==1 and 1<=int(z[0])<len(q);c=int(z[0])
  return (sum(hit(i)for i in range(c)),sum(hit(i)for i in range(c,len(q))))
 assert not z
 if k=='Y':return (sum(1 for x in q if any(x==y for y in t)),)
 if k=='L':
  tails=[]
  for x in q:
   if x in t:
    p=t.index(x);j=bisect_left(tails,p)
    if j==len(tails):tails.append(p)
    else:tails[j]=p
  return (len(tails),)
 assert k=='R'
 return tuple(sum(any(q[i:i+n]==t[j:j+n] for j in range(len(t)-n+1)) for i in range(len(q)-n+1)) for n in range(len(q),1,-1))
def bins(a,ids):
 z=defaultdict(list)
 for i in ids:z[feedback(a,C[i])].append(i)
 return z
def replay(t,ids=tuple(range(129)),credit=5,used=frozenset((4,6,7,8,9))):
 if len(t)==1:
  assert t[0].startswith('S ') and t[0][2:] in C
  assert t[0][2:] in (C[i] for i in ids)
  return {i:credit if t[0][2:]==C[i] else -1 for i in ids}
 assert len(t)==2
 a,children=t;size=len(a.split()[1]);groups=bins(a,ids)
 edges={tuple(k):v for k,v in children};assert len(edges)==len(children) and set(edges)==set(groups)
 out={}
 for k,x in groups.items():
  out.update(replay(edges[k],tuple(x),max(0,credit-1-(size in used)),used|{size}))
 assert len(out)==len(ids)
 return out
E=[12,18,23,24,30,33,85,86]
edges={'162':[(30,33)],'758':[(12,23),(12,85),(18,23),(18,24),(18,86),(23,85),(24,85),(85,86)]}
premium={'162':{18,50},'758':{2,42,45,104,118}}
cases={'Z':([0,F(1,3),F(11,23),1],[F(2,3),F(5,6),F(20,23),0]),'S':([0,F(8,15),1],[F(2,3),F(14,15),0])}
menu=J('cert/physical-menu.json');cert=J('cert/frontier.json');ntrace=0
for m in cases:
 rows=[]
 for item in menu[m]:
  root=item['root'];assert item['tree'][0]=='L '+root
  v=replay(item['tree']);ntrace+=len(v)
  assert [v[i]for i in E]==item['v'] and min(v[i]for i in range(129)if i not in E)>=1
  assert (min(v.values())>=0 and list(v.values()).count(0)<=2)if m=='Z'else sum(k<=0 for k in v.values())<=1
  hard=bins('L '+root,range(129))[(2,)]
  bad=tuple(sorted(i for i in hard if v[i]<=0))
  assert (bad in edges[root] if m=='Z' else len(bad)==1 and any(bad[0] in e for e in edges[root]))
  assert all(v[i]==1+int(i in premium[root])-(1 if m=='Z'else 2)*int(i in bad) for i in hard)
  rows.append((root,[v[i]for i in range(129)]))
 projected=[(r,tuple(v[i]for i in E))for r,v in rows];assert sorted(projected)==projected and len(set(projected))==len(rows)==(17 if m=='Z'else 14)
 # Derive all projected vectors independently from pair and premium sets.
 exp=set()
 for r in edges:
  for pair in edges[r]:
   for lost in ([(pair[0],),(pair[1],)]if m=='S'else[pair]):
    for p in ([(2,1),(1,3)]if r=='758'else[(1,1)]):
     v={i:1+int(i in premium[r])-(2 if m=='S'else 1)*int(i in lost)for i in E}
     k=(30,33)if r=='758'else(85,86);v[k[0]],v[k[1]]=p
     exp.add((r,tuple(v[i]for i in E)))
 assert exp==set(projected)
 xs,ys=cases[m]
 for a,y,weights in zip(xs,ys,cert[m]['vertices']):
  p={int(k):F(x)for k,x in weights.items()}
  assert min(p.values())>0 and sum(p.values())==1 and sum(x for i,x in p.items()if rows[i][0]=='162')==a
  full=[sum(p[j]*rows[j][1][i]for j in p)for i in range(129)]
  assert min(full)==y
 slo=[]
 for j,d in enumerate(cert[m]['faces']):
  d=list(map(F,d));assert sum(d)==1 and all(x>=0 for x in d)
  mx={r:max(sum(c*x for c,x in zip(d,v))for s,v in projected if s==r)for r in edges}
  assert all((1-a)*mx['758']+a*mx['162']==y for a,y in zip(xs[j:j+2],ys[j:j+2]))
  slo.append(mx['162']-mx['758'])
 assert all(x>y for x,y in zip(slo,slo[1:]))
 print(m,'literal whole trees',len(rows),'vertices',list(zip(map(str,xs),map(str,ys))),'dual slopes',list(map(str,slo)))
# Previous attainable all-root lower tickets (not new global upper proof)
oldcount=0
for m,y in [('Z',F(10375,58)),('S',F(19191,107))]:
 pol=J('inputs/base/cert/primal-'+('1'if m=='Z'else'2')+'.json')
 probs=[];vectors=[];score=0
 for r in pol:
  p=F(r['p']);v=replay(r['tree']);oldcount+=1;ntrace+=129
  assert p>0 and sum(v[k]*w[k]for k in v)==r['s']
  assert (min(v.values())>=0 and list(v.values()).count(0)<=2)if m=='Z'else sum(x<=0 for x in v.values())<=1
  probs.append(p);vectors.append(v);score+=p*r['s']
 assert sum(probs)==1 and min(sum(p*v[k]for p,v in zip(probs,vectors))for k in range(129))>=1 and score==y
 print('old global lottery',m,len(pol),str(score))
# Directional width1/2 exact signal transport by partition-refinement criterion, enumerate all 440 actions.
questions={}
for width in [1,2]:
 a=[]
 for q in map(''.join,product('0123456789',repeat=width)):
  a.extend([f'G {q}'+(' 1'if width==2 else''),f'L {q}',f'R {q}',f'Y {q}'])
 questions[width]=[[feedback(x,t)for t in C]for x in a]
assert sum(map(len,questions.values()))==440
G={r:bins('L '+r,range(129))for r in edges}
assert [[len(set(G['162'][(j,)])&set(G['758'][(k,)]))for k in (1,2,3)]for j in (1,2,3)]==[[14,19,14],[13,23,18],[4,8,16]]
result=[]
for r,b in [('162','758'),('758','162')]:
 signal=[feedback('L '+b,t)for t in C]
 for label,ids in sorted(G[r].items()):
  @lru_cache(None)
  def viable(cell,width):
   # every pair differing in destination label must differ on second feedback
   bad=[(i,j)for i,j in combinations(cell,2)if signal[i]!=signal[j]]
   return any(all(a[i]!=a[j]for i,j in bad)for a in questions[width])
  valid=0;stops=set()
  for width,aa in questions.items():
   for a in aa:
    blocks=defaultdict(list)
    for i in ids:blocks[a[i]].append(i)
    early=frozenset(i for g in blocks.values()if len({signal[j]for j in g})==1 for i in g)
    if all(viable(tuple(g),3-width)for g in blocks.values()):
     valid+=1;stops.add(early)
  maxsets=sorted((x for x in stops if not any(x<z for z in stops)),key=lambda x:(len(x),sorted(x)))
  result.append([r,label[0],valid,[sorted(x)for x in maxsets]])
assert [(r,j,k,[len(x)for x in p])for r,j,k,p in result]==[('162',1,0,[]),('162',2,0,[]),('162',3,0,[]),('758',1,4,[0]),('758',2,2,[0]),('758',3,6,[8,26])]
a,b=map(set,result[-1][-1]);assert not a&b and all(w[i]==1 for i in a|b)
assert 2-F(26,129)==F(232,129) and 2-F(26,138)==F(125,69)
prices=J('cert/global84-2.json')['price'];total=sum(map(F,prices.values()))
assert 154+2*total<F(7365,41) and 149+2*total<F(7365,41)
assert F(9523,53)-F(7365,41)==F(98,2173)
print('transport',result)
print('old/new whole trees',oldcount,len(menu['Z'])+len(menu['S']),'literal traces',ntrace)
print('omitted root price caps',str(154+2*total),str(149+2*total),'strict below',str(F(7365,41)))
out={'transport':result,'traces':ntrace,'old_whole_trees':oldcount,'new_whole_trees':31,'caps':[str(154+2*total),str(149+2*total)],'dual_vertices':{m:[list(map(str,x))for x in cases[m]]for m in cases}}
(P/'ROOT-LITERAL.json').write_text(json.dumps(out,sort_keys=True,indent=2)+'\n')
