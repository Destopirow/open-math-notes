import itertools as I,json,collections as C
D=json.load(open('results.json'));H=[(1,1,1,1),(1,1,-1,-1),(1,-1,1,-1),(1,-1,-1,1)]
nz=[a for a in I.product(range(3),repeat=4) if all(sum(x*y for x,y in zip(h,a))%3 for h in H)]
dc=[a for a in I.product(range(3),repeat=4) if sum(a)%3==0 and all(sum(x*y for x,y in zip(h,a))%3 for h in H[1:])]
assert len(nz)==16 and len(dc)==8
for a,b,c,d in nz:
 if a: assert (b==c==d==0) or (b*c*d!=0 and a*b*c*d%3==2)
 else: assert sum(x!=0 for x in (b,c,d))==1
for a in dc:
 assert a.count(0)==1 and len(set(x for x in a if x))==1
# Directly enumerate the physical sign counts and zero at origin, no old role conditions.
pure=set();mixed=set()
for b,c,d in I.product(range(14),repeat=3):
 cloud=tuple((2*x-13)%3 for x in (b,c,d))
 if (2,*cloud) in dc and cloud==(2,2,0) and b<=c:pure.add((2+b+c+d,b,c,d))
 if (0,*cloud) in dc and cloud==(1,1,1) and b<=c<=d:mixed.add((1+b+c+d,b,c,d))
assert len(pure)==60 and len(mixed)==35
assert {(x['kind'],tuple(x['row'])) for x in D['role']}=={('pure',x)for x in pure}|{('mixed',x)for x in mixed}
# Independently verify unsigned lifts at actual mincut15 cannot have individual 13-cloud >=11.
cut=0
for a in (-2,0,2):
 for b,c,d in I.product(range(-13,14,2),repeat=3):
  if max(abs(b),abs(c),abs(d))<11:continue
  assert max(abs(sum(x*y for x,y in zip(h,(a,b,c,d)))) for h in H)>=13
  cut+=1
assert all((m+3*(15-m)>=42) for m in (0,1))
# 41-term pair total: sum W = C(41,2)+P(41-P)=512*2-2+3L.
profiles=[]
for P in range(21):
 if ((2*P-41)%3==0 and P*(41-P)>=202):profiles.append(P)
assert profiles==[7,10,13,16,19]
for P in (13,16):
 L=(P*(41-P)-202)//3;out={}
 for m in range(1,15):
  out[str(m)]=[]
  for p in range(m+1):
   if p>P or m-p>41-P or m*(41-m)<256 or (2*p-m)%3==0:continue
   arr=[p,m-p,P-p,41-P-m+p]
   # literal pair weight over each colored cross pair
   pos=[1]*arr[0]+[-1]*arr[1];neg=[1]*arr[2]+[-1]*arr[3]
   W=sum(1+(x!=y) for x in pos for y in neg)
   E=(W-512)//3
   if (W-512)%3==0 and 0<=E<=L:out[str(m)].append([p,E])
 assert D['small'+str(P)]==dict(L=L,rows=out)
 print(P,'scalar rows',sum(map(len,out.values())),out['10'])
print('direct Walsh',len(nz),len(dc),'roles',len(pure),len(mixed),'unsigned lift tests',cut,'profiles',profiles)
