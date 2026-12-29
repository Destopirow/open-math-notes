"""Exact root partitions and branchwise isomorphism obstruction for every width-nine Y."""
import itertools,math,collections,numpy as np,json,sys
U=np.array([u for u in range(1024) if u.bit_count()<10 and not(u>>u.bit_count())&1],int)
B=np.array([[(u>>i)&1 for i in range(10)] for u in U],dtype='u1'); l=B.sum(1).astype(int)
def census(rows):
 return tuple(map(int,rows[:8]))+(int(rows[8]+9*rows[9]),)
# Rows 0..7 count complete supports per uniquely weighted length, so times the fixed l!
# gives the cardinality of that weight in the reply. At lengths 8,9, both weight 1; scale by 8!.
def codify(a):
 v,ix,inv=np.unique(a,return_index=True,return_inverse=True)
 return np.argsort(np.argsort(ix))[inv].astype('u1').tobytes()
def color(rows):return tuple(sorted(census(t) for t in rows if t.sum()))
def enrich(U):
 # Atoms index (support,first); every physical Y/L/G one-letter read is constant on the atom.
 atoms=[(int(u),k) for u in U for k in ([j for j in range(10) if u>>j&1] or [-1])]
 digits=np.array([k for u,k in atoms]);m=np.array([u for u,k in atoms]);ls=np.array([int(u).bit_count() for u,k in atoms]);scale=np.array([math.factorial(max(0,v-1)) for v in ls],dtype='int64')
 # Vector of actual-name counts indexed by exact name weight (one slot combines 8 and 9).
 def shape(z):return tuple(np.bincount(np.minimum(ls[z],8),weights=scale[z],minlength=9).astype('int64').tolist())
 total=shape(np.ones(len(atoms),dtype=bool));P={};n=len(atoms)
 for k in range(10):
  for z in [digits==k, (m>>k&1).astype(bool)]:
   if np.all(z) or not np.any(z):continue
   lab=np.packbits(z!=z[0]).tobytes()
   if lab not in P:P[lab]=tuple(sorted((shape(z),shape(~z))))
 return (total,tuple(sorted(P.values())))
def go(width):
 D=collections.defaultdict(list);P={};n=0;spellings=0
 def visit(r,i,v):
  if i==9:yield tuple(v+[r]);return
  for k in range(r+1):yield from visit(r-k,i+1,v+[k])
 for m in visit(width,0,[]):
  n+=1;spellings+=math.factorial(width)//math.prod(math.factorial(x) for x in m)
  a=B@np.array(m,'u1'); raw=codify(a)
  if raw in P:continue
  P[raw]=m
  ct=np.bincount(l+10*a,minlength=10*(width+1)).reshape(width+1,10)
  D[color(ct)].append(m)
 pairs=[]
 for grp in D.values():
  if len(grp)==1:continue
  sigs=[]
  for m in grp:
   a=B@np.array(m,'u1');sigs.append(tuple(sorted(enrich(U[a==r]) for r in set(a))))
  for i,j in itertools.combinations(range(len(grp)),2):
   aa,bb=map(np.array,(grp[i],grp[j]));a,b=B@aa,B@bb
   # Compare each nonempty reply to every reply with the same (unique as applicable) census.
   cand=None
   for r in sorted(set(a)):
    x=enrich(U[a==r]);matches=[int(t) for t in sorted(set(b)) if enrich(U[b==t])[0]==x[0]]
    if all(enrich(U[b==t])!=x for t in matches):
     cand={'first_reply':int(r),'only_possible_second_replies':matches,'first_n':sum(x[0]),'first_maximal_width1_count':len(x[1]),'second_counts':[len(enrich(U[b==t])[1]) for t in matches]};break
   pairs.append({'left':grp[i],'right':grp[j],'separated':sigs[i]!=sigs[j],'obstruction':cand})
 return {'width':width,'spellings':spellings,'multiplicity_vectors':n,'unlabeled_root_partitions':len(P),'histogram_signatures':len(D),'ambiguous_buckets':{j:k for j,k in collections.Counter(map(len,D.values())).items() if j>1},'pairs':pairs}
if __name__=='__main__':
 out=[go(w) for w in ([9] if len(sys.argv)==1 else map(int,sys.argv[1:]))];print(json.dumps(out,sort_keys=True,indent=2))
