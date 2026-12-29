"""Count root measurement classes exactly on the 512 real support masks, then
prove/verify conjugate eight-credit prefixes without running any contestant code."""
import sys,math,collections,itertools,json
from pathlib import Path
import numpy as np
work=Path(sys.argv[1]).resolve()
def m(t):return sum(1<<int(d) for d in t)
def tau(t,p):return ''.join(str(p[int(c)]) for c in t)
def canon(seq):
 ids={}
 return bytes(ids.setdefault(int(k),len(ids)) for k in seq)
def source_maps():
 S=[0,3,4,5,6,8];others=[1,2];fix=[7,9]
 for a in itertools.permutations(S):
  for b in itertools.permutations(others):
   p=list(range(10))
   for x,y in zip(S+others,a+b):p[x]=y
   yield p
def cycletype(cs,w):
 hist={0:1}
 for C in cs:
  h=collections.Counter(sum(i==j for i,j in zip(C,z)) for z in itertools.permutations(C))
  t=collections.Counter()
  for a,v in hist.items():
   for b,u in h.items():t[a+b]+=v*u
  hist=t
 return sum(v*k**w for k,v in hist.items())//sum(hist.values())
def main():
 ds='0123456789'; support=[u for u in range(1024) if not u>>u.bit_count()&1 and u.bit_count()<=9]
 B=np.array([[(u>>i)&1 for i in range(10)] for u in support],dtype='u1')
 multis=[q for q in itertools.product(range(1,5),repeat=6) if sum(q)==9]
 readouts=set();category=collections.defaultdict(lambda:{'support_count':0,'spellings':0,'root_partitions':0,'top_names':0})
 actionpairs=0;S0=set('034568');q0='80655437';Ws=(work/'parent.txt').read_text().splitlines();C=(work/'G12.txt').read_text().splitlines()
 assert set.intersection(*map(set,C))==S0 and set.union(*map(set,C))==set(ds)
 for S in itertools.combinations(range(10),6):
  c=sum(1<<(i-6) for i in S if i>=6); cr=category[c]; cr['support_count']+=1; count=0; sets=set()
  for mult in multis:
   u=np.zeros(10,dtype='u1');u[list(S)]=mult
   f=canon(B@u);assert f not in readouts;readouts.add(f);sets.add(f)
   count+=math.factorial(9)//math.prod(math.factorial(x) for x in mult)
  cr['spellings']+=count;cr['root_partitions']+=len(sets)
  cr['top_names']=sum(math.factorial(l)*math.comb(3,l-6) for l in range(6,10) if l not in S)
 # Test distinctness of all 720 transformed G partitions, even after output recoding,
 # on a fixed subset of 2048 real targets (a mismatch on the subset is conclusive).
 J=Ws[::max(1,len(Ws)//2048)]
 words=sorted({tau(q0,p) for p in source_maps()})
 def g(q,t):
  s=[a==b for a,b in zip(q,t)];return 10*sum(s[:4])+sum(s[4:])
 patterns={canon(g(q,t) for t in J) for q in words}
 assert len(words)==len(patterns)==720
 # The source anchor's stabilizer is 1<->2; all ten letters occur in G12, and
 # the common-letter intersection is precisely S0, separating different support sets.
 base={*C};stabilizes=[p for p in source_maps() if all(tau(t,p) in base for t in C[::35]) and all(tau(t,p) in base for t in C)]
 assert len(stabilizes)==2
 # Concrete nonconjugacy of the R52 head against another nearby literal head.
 h='8016513'; alt='8016523'; ids=list(range(10)); tw=ids[:];tw[1],tw[2]=2,1
 def err(a,b):
  c=collections.defaultdict(collections.Counter)
  for t in C:
   def gg(q):
    s=[a==b for a,b in zip(q,t)];return 10*sum(s[:5])+sum(s[5:]) 
   c[gg(a)][gg(b)]+=math.factorial(9-len(t))
  return sum(sum(row.values())-max(row.values()) for row in c.values())
 errtable=[dict(transport=tau(h,p),alternative=alt,forward=err(tau(h,p),alt),back=err(alt,tau(h,p))) for p in [ids,tw]]
 assert all(z['forward']>0 and z['back']>0 for z in errtable)
 rec={'real_root_support_masks':len(support),'all_root_partitions':len(readouts),'classes':dict(sorted(category.items())),'source_class':5,'source_type_G_words':len(words),'G_sample_size':len(J),'distinct_G_partitions_on_sample':len(patterns),'G12_stabilizer':len(stabilizes),'different_source_type_W8':15*720,'different_root_partition_then_G_prefixes':15*56*720,'err_for_G_alt':errtable,'word_orbits':{str(w):{'root':10**w,'Y9':cycletype([[0,3,4,5,6,8],[1,2],[7],[9]],w),'G12':(10**w+8**w)//2} for w in [7,8,9]}}
 print(json.dumps(rec,sort_keys=True,indent=2))
if __name__=='__main__':main()
