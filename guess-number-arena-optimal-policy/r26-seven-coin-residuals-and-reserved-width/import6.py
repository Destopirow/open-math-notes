def fromlines(C,M,f):
 txt=f.read_text()
 if not txt.endswith('END\n'):return None
 ns={}
 for line in txt.splitlines():
  z=line.split()
  if z[0]!='NODE':continue
  d,mask,b,a,lo,hi=map(int,z[1:7]);assert (d,mask)not in ns;ns[d,mask]=(b,a,lo,hi,z[7],z[8],int(z[9]))
 used=set()
 def walk(d,mask,b,a):
  bb,aa,l,h,o,q,c=ns[d,mask];used.add((d,mask));assert (bb,aa)==(b,a) and l<=h
  inds=[i for i in range(len(C)) if mask>>i&1];S=[C[i] for i in inds]
  if o=='Z':z=None
  else:
   groups=defaultdict(int)
   for i in inds:groups[obs(o,q,c,C[i])]|=1<<i
   z=[{'L':138,'Y':137,'R':139}.get(o,128+c),q,[[C[(s&-s).bit_length()-1],walk(d+1,s,b-1-((1022^a)>>len(q)&1),a&~(1<<len(q)))]for s in groups.values()]]
  assert rec(S,b,1022^a,z)[0]==l;return z
 z=walk(0,(1<<len(C))-1,6,1022^M);assert len(used)==len(ns);return z
