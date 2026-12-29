from check_routes import *
from pathlib import Path
import random,itertools
rng=random.Random(510);P=Path('work/per4.txt').read_text().splitlines(); ix={t:i for i,t in enumerate(P)}
rows=[s.split() for s in Path('work/forms4.txt').read_text().splitlines()]
for i in range(1800):
 f,n,h,p=rng.choice(rows);a=sorted(rng.sample('0123456789',4));m=dict(zip(a,'0123'));q=''.join(a[int(c)] for c in p);t=rng.choice(S);proj=''.join(m[z] for z in t if z in m)
 assert obs(138,q,t)==int(f[ix[proj]])
# Independent small colored forests: compare exhaustive assignments incl stop/continue with the target-price antichain bound.
for it in range(80):
 n=rng.randint(3,6);w=[rng.randint(1,2) for j in range(n)];D=7;pr=[rng.randrange(30) for j in range(n)];ts=[]
 for z in range(2):
  v=list(range(n));rng.shuffle(v);ts.append([v[:n//2],v[n//2:]])
 def f(g,j):
  return max(0,max((D*b*w[i]-pr[i] for i in g),default=0)) if j is None else max(0,max(D*3*w[i]-pr[i] for i in g),sum(f(x,None) for x in ts[j]))
 b=2
 for j in range(2):
  for k in range(2):
   upper=(sum(pr)+f(list(range(n)),j)+f(list(range(n)),k))//D
   for colors in itertools.product(range(2),repeat=n):
    score=0
    for color,rule in enumerate([j,k]):
     g=[i for i in range(n) if colors[i]==color]
     stop=lambda h,bal:max(0,(bal+1)*max((w[i] for i in h),default=0)-sum(w[i] for i in h))
     score+=max(stop(g,3),sum(stop(set(x)&set(g),2) for x in ts[rule]))
    assert score<=upper
print('independent literal projection and 80 small exhaustive signed-price forest checks')
