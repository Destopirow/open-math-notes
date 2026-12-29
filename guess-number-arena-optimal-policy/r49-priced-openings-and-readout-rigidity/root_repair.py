import json
from collections import Counter,defaultdict
from itertools import combinations
from math import factorial
from fractions import Fraction as F
import subprocess
S=json.load(open('inputs/names.json'))
def key(t,q,c):return sum(a==b for a,b in zip(t[:c],q[:c]))*10+sum(a==b for a,b in zip(t[c:],q[c:]))
Y=[key(t,'8026523',5)for t in S];L=sorted(set(Y));index={v:i for i,v in enumerate(L)}
wt=[factorial(9-len(t))for t in S];m=[sum(w for y,w in zip(Y,wt)if y==a)for a in L]
rows=[]
for line in open('cert/green860.txt'):
 z=line.split()
 if z[0]=='hit' and int(z[2]): rows.append((int(z[2]),int(z[3]),z[4]))
def graph(q,c):
 d=defaultdict(set)
 for t,y in zip(S,Y):d[key(t,q,c)].add(index[y])
 return {tuple(sorted(p))for v in d.values()for p in combinations(v,2)}
G=set();lib=[];levels=[]
for e in sorted(set(e for e,c,q in rows)):
 for _,c,q in [r for r in rows if r[0]==e]:G|=graph(q,c)
 if not lib or G!=lib[-1]:lib.append(set(G));levels.append(e)
assert levels==[610,616,634,772,826,850]
out=[str(len(L)),' '.join(map(str,m)),str(len(lib))]
for g in lib:
 out.append(str(len(g)));out.extend('%d %d'%x for x in sorted(g))
open('root-graphs.txt','w').write('\n'.join(out)+'\n')
res=subprocess.check_output(['./root-repair'],input=open('root-graphs.txt','rb').read()).decode().splitlines()
head=[list(map(int,l.split()[1:]))for l in res if l.startswith('G ')]
assert head==[[2,64,7632,64],[2,2,7632,2],[3,48,10334,1],[4,2304,12040,1],[4,108,14116,1],[4,48,14116,1]],head
cs={int(x[0]):[int(v)-h[2] for v,h in zip(x[1:],head)] for l in res if l.startswith('C ') for x in [l.split()[1:]]}
assert len(cs)==8191
pure=min(max(x)for x in cs.values());assert pure==3012 and [a for a,x in cs.items()if max(x)==pure]==[4683]
pr=json.load(open('cert/random.json'));p=list(map(F,pr['mixture']));d=list(map(F,pr['dual']));assert sum(p)==sum(d)==1 and min(p+d)>0
upper=max(sum(p[i]*cs[a][j]for i,a in enumerate(pr['actions']))for j in range(6))
lower=min(sum(d[i]*x[j]for i,j in enumerate(pr['regime_indices']))for x in cs.values())
assert upper==lower==F(5011446936,2984069)
print('independent union graph chromatic/count/prefix/cuts',head,'pure',pure,'mixed',upper,flush=True)
