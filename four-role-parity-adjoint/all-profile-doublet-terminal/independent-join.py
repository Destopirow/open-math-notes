import json, itertools as it, collections as C, subprocess
A=json.load(open('atlas.json'));G=[v for n,v in A['geometries'] if n[0]==0];D=json.load(open('directions.json'));R=json.load(open('results.json'));Pairs=json.load(open('pairs.json'))
hist=[{} for _ in range(7)]
for line in open('sector-hist.txt'):
 q,ep,em,w,n=map(int,line.split());hist[q][(ep,em,w)]=n
assert sum(sum(d.values()) for d in hist)==13299186
roles=[]
for b,c,d in it.product(range(14),repeat=3):
 if b<=c and b%3==c%3==0 and d%3==2:roles.append(('pure',(b+c+d+2,b,c,d)))
 if b<=c<=d and b%3==c%3==d%3==1:roles.append(('mixed',(b+c+d+1,b,c,d)))
roles.sort(key=lambda x:(x[0]!='pure',x[1]))
J={};F=set()
for kind,row in roles:
 q=[min(x,13-x) for x in row[1:]];pure=kind=='pure';target=64 if pure else 66;base=1 if pure else 2
 # independently key by actual common cardinality, then exclusive cardinality + direction weight.
 lists=[]
 for i in range(3):
  b=C.defaultdict(list)
  for ep,em,w in hist[q[i]]:
   b[ep+(i==2) if pure else em].append((em if pure else ep,w,ep,em))
  lists.append(b)
 out=[]
 for cm,X in lists[0].items():
  for Y in lists[1].get(cm,[]):
   for L in X:
    for Z in lists[2].get(cm,[]):
     if L[0]+Y[0]+Z[0]==target and base+L[1]+Y[1]+Z[1] in (2,5,8,11):
      rr=tuple((q[i],d[2],d[3],d[1]) for i,d in enumerate((L,Y,Z)));out.append(rr);F.update(rr)
 J[kind,row]=out
with open('filter.txt','w') as f:
 for d in sorted(F):print(*d,file=f)
subprocess.run(['./independent-sectors','filtered'],stdout=open('independent-directions.txt','w'),check=True)
ours=[list(map(int,l.split())) for l in open('independent-directions.txt')]
assert ours==D,(len(ours),len(D))
print('retained',len(ours),'scalar triple',sum(len(x) for (k,_),x in J.items() if k=='pure'),sum(len(x) for (k,_),x in J.items() if k=='mixed'))
def parity(a,b):return (a&b).bit_count()%2
def coords(a):
 sp=[0];t=None
 for k in range(127,0,-1):
  if parity(a,k):
   if t is None:t=k
  elif k not in sp:sp += [x^k for x in sp]
 assert len(sp)==64;return sp,t
Coor={a:coords(a) for a in range(1,128)}
def sectors(d):
 i,q,m,a,ep,em,w=d;v=G[i];s=[1 if m>>j&1 else -1 for j in range(13)];sp,t=Coor[a]
 def support(k):return sum(sg*(-1)**parity(k,x) for sg,x in zip(s,v))%3!=0
 a0=sum(int(support(k))<<j for j,k in enumerate(sp));a1=sum(int(support(k^t))<<j for j,k in enumerate(sp))
 assert (a0.bit_count(),a1.bit_count())==(ep,em)
 return a0,a1
def inv(a):
 pts=[j for j in range(64) if a>>j&1];return tuple(sorted(abs(sum((-1)**parity(k,x) for x in pts)) for k in range(64)))
index=C.defaultdict(list)
with open('independent-sectors.txt','w') as f:
 for i,d in enumerate(D):
  a,b=sectors(d);print(i,a,b,file=f)
  q,ep,em,w=d[1],d[4],d[5],d[6]
  for kind,p in [('pure',a|1),('mixed',b)]:index[(kind,(q,ep,em,w),inv(p))].append(i)
tri=C.Counter();jobs=set();rolecount={}; profilejobs=C.defaultdict(set); profilecounts=C.defaultdict(lambda:[0,0,0,0])
for (kind,row),rs in J.items():
 total=0; nb=0
 for X,Y,Z in rs:
  for (k,x,sig),a in index.items():
   if k!=kind or X!=x:continue
   b=index.get((kind,Y,sig),[]);c=index.get((kind,Z,sig),[])
   if b and c:
    total+=len(a)*len(b)*len(c);nb+=1
    for u,v in it.product(a,b):
     jobs.add((kind,v,u)); profilejobs[(kind,min(row[0],41-row[0]))].add((kind,v,u))
 tri[kind]+=total
 rolecount[(kind,row)]=(len(rs),nb,total)
 pc=profilecounts[(kind,min(row[0],41-row[0]))];pc[0]+=1;pc[1]+=bool(total);pc[2]+=total;pc[3]+=len(rs)
for r in R['role']:
 assert rolecount[(r['kind'],tuple(r['row']))]==(r['scalarTriples'],r['histBuckets'],r['triple']),(r,rolecount[(r['kind'],tuple(r['row']))])
expected=set()
for k,_ in Pairs:
 a,b,c=k.split('/');expected.add((a,int(b),int(c)))
assert jobs==expected,(len(jobs),len(expected))
print('concrete triples',dict(tri),'pairs',len(jobs),'pure',sum(k=='pure' for k,_,_ in jobs),'mixed',sum(k=='mixed' for k,_,_ in jobs))
with open('independent-pairs.txt','w') as f:
 for k,i,j in sorted(jobs):print(int(k=='mixed'),i,j,file=f)

with open("profile-jobs.json","w") as f:json.dump({f"{k}/{p}":{"counts":profilecounts[k,p],"jobs":sorted(x)} for (k,p),x in profilejobs.items()},f)
