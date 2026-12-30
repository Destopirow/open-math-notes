import gzip, pathlib, collections
D=pathlib.Path(__file__).parent
names=(D/'root-129.txt').read_text().splitlines()
def ans(k,q,t):
 if k!=139:
  h=[int(i<len(t) and t[i]==x) for i,x in enumerate(q)];c=k-128;return sum(h[:c]),sum(h[c:])
 return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
def partition(k,q,seq):
 g=collections.Counter(ans(k,q,t) for t in seq);return g
tot=collections.Counter();weights=collections.Counter()
with gzip.open(D/'cert/hard-cells.tsv.gz','rt') as f:
 next(f)
 for row in f:
  k,q,mul,mx,n,*mask=row.split();k=int(k);n=int(n);mx=int(mx)
  chosen={i for j,hexval in enumerate(mask) for i in range(64*j,64*(j+1)) if int(hexval,16)>>(i%64)&1}
  assert len(chosen)==n and max(chosen)<129
  replies=[ans(k,q,t) for t in names]; r=replies[min(chosen)]
  assert chosen=={i for i,v in enumerate(replies) if v==r}
  assert max(collections.Counter(replies).values())==mx and 16<=n<=mx<=24
  tot[k==139,len(q)]+=1;weights[k==139,len(q)]+=int(mul)
assert list(tot.values())==[693,11512,10,988] and list(weights.values())==[91300,1962400,10,1036]
g=collections.defaultdict(list)
for t in names:g[ans(129,'04',t)].append(t)
counts=[len(partition(k,q,c)) for c,(k,q) in zip(sorted(g.values(),key=len,reverse=True),[(130,'12685'),(139,'85031'),(139,'57314'),(139,'57312')])]
assert counts==[6]*4
assert len(partition(139,'731268573',names))==20
print('Independent full literal cell membership',sum(tot.values()),'rows',dict(tot),'multiplicities',dict(weights),'witness',counts,20)
