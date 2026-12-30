"""Literal, independent decoding of the surviving root gates; no compact C++ answer encodings."""
from entry import *
import gzip
names=[s.split()[0] for s in Path('work/parent4').read_text().splitlines()[1:]]
assert len(names)==129
rows=0;count=defaultdict(lambda:[0,0]);distinct=set();phis={}
# Cache literal classes by complete physical color/word (many cheap-to-check clones).
def ans(k,q,t):
 if k!=139:return reply(k,q,t)
 return tuple(sum(q[i:i+w]in t for i in range(len(q)-w+1))for w in range(len(q),1,-1))
with gzip.open('cert/hard-cells.tsv.gz','rt') as f:
 assert next(f).startswith('opcode')
 for row in f:
  k,q,mu,mx,n,*m=row.split();k=int(k);n=int(n);mu=int(mu);mx=int(mx)
  mask=sum(int(s,16)<<(64*j) for j,s in enumerate(m));assert mask.bit_count()==n and mask>>129==0
  # Check every full literal partition with independent answers. For GREEN use two digit-match counters (not the C++ shifted-to-zero quotient).
  g=defaultdict(int)
  if k!=139:
   a=k-128
   for j,t in enumerate(names):
    aa,bb=0,0
    for i,(u,v)in enumerate(zip(q,t)):
     if u==v:
      if i<a:aa+=1
      else:bb+=1
    g[aa,bb]|=1<<j
  else:
   for j,t in enumerate(names):g[ans(k,q,t)]|=1<<j
  assert mask in g.values() and mx==max(b.bit_count()for b in g.values()) and 16<=n<=mx<=24
  assert (k,q)not in distinct;distinct.add((k,q));rows+=1;a=count[k==139,len(q)];a[0]+=1;a[1]+=mu
assert rows==13203 and count=={(False,8):[693,91300],(False,9):[11512,1962400],(True,8):[10,10],(True,9):[988,1036]}
print('literal independently classified hard cells',rows,sorted(count.items()))
# Verify 24 distinct promised names with an entirely literal physical tree, and max20 with the paid RED example.
p=(129,'04');co=split(names,*p);wits=[(130,'12685'),(139,'85031'),(139,'57314'),(139,'57312')]
total=0
for g,(k,q)in zip(sorted(co.values(),key=lambda g:-len(g)),wits):
 h=split(g,k,q);assert len(h)==6;total+=len(h)
assert total==24 and len(split(names,139,'731268573'))==20
print('literal lower witnesses for three-coin shadow: distinct cheap widths',total,'single paid RED',20)
