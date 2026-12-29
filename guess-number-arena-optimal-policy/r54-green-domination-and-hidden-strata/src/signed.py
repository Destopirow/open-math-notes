"""Independent literal strategy interpreter. No bank, native.cjs, or author label tables."""
import sys,itertools,math,csv,json,collections
from pathlib import Path
D='0123456789'
def obs(k,q,t):
 assert q and len(q)<=9 and all(d in D for d in q)
 if k==137:return sum(d in t for d in q)
 if k==138:
  v=[0]*(len(t)+1)
  for d in q:
   v0=v.copy()
   for j,x in enumerate(t,1):v[j]=max(v0[j],v[j-1],v0[j-1]+(d==x))
  return v[-1]
 if k==139:return tuple(sum(q[i:i+j] in t for i in range(len(q)-j+1)) for j in range(len(q),1,-1))
 c=k-128;assert (len(q)==1 and c==0) or 1<=c<len(q)
 h=[x==y for x,y in zip(q,t)];return (sum(h[:c]),sum(h[c:]))
def wt(t):return math.factorial(9-len(t))
def evalp(C,b,stock,P):
 assert C and b>=0
 if P is None:
  guess=min(C,key=lambda t:(-wt(t),t)); s=sum((b if t==guess else -1)*wt(t) for t in C)
  if s>0:return [s,1,len(C)-1,0]
  # To safely predict for zero: read ten single-digit membership tests (exhausts <=8 coins);
  # every unordered pair of marked digits is compared using width-two LCS. Each hidden word
  # is injective so sorting by the inferred strict order reproduces it; no free skip action.
  return [0,0,0,len(C)]
 k,q,children=P; h=collections.defaultdict(list)
 for t in C:h[obs(k,q,t)].append(t)
 plan={}
 for t,p in children:
  key=obs(k,q,t);assert t in h[key] and key not in plan;plan[key]=p
 return list(map(sum,zip(*(evalp(v,b-1-(len(q) in stock),stock|{len(q)},plan.get(y)) for y,v in h.items()))))
def names():
 cnt=tot=0;C=[]
 for l in range(10):
  for letters in itertools.combinations(D.replace(str(l),''),l):
   n=math.factorial(l);tot+=n*math.factorial(9-l);cnt+=n
   if sum(x in letters for x in '000344568')!=9:continue
   C+=map(''.join,itertools.permutations(letters))
 assert (cnt,tot,len(C),sum(map(wt,C)))==(986410,3628800,378000,393120)
 return C
def norm(s):
 # Extend partial renaming to a full permutation independently in S and {1,2}.
 p={'7':'7','9':'9'}
 for group in ('034568','12'):
  ds=list(dict.fromkeys(d for d in s+group if d in group));p.update(zip(ds,group))
 return p
def rep(t,p):return ''.join(p.get(d,d) for d in t)
C=names();rows=list(csv.DictReader(open(sys.argv[1]),delimiter='\t'));result={}
for s,path in [('80655437',sys.argv[2]),('80655431',sys.argv[3])]:
 p=norm(s);q=rep(s,p);back=dict((v,k) for k,v in p.items());assert rep(q,back)==s
 bins=collections.defaultdict(list)
 for t in C:bins[obs(132,s,t)].append(t)
 rr={};tot=[0]*4;choices={};original=json.loads(Path(path).read_text());small=0
 for row in rows:
  if row['q']!=q:continue
  y=tuple(map(int,row['reply']));B=bins[y];assert [sum(len(t)==l for t in B) for l in (9,7)]==[int(row['long']),int(row['short'])];m=row['mode'];a=rep(row['third'],back)
  follow=None if m=='hold' else [{'G':128 if len(a)==1 else 129,'Y':137,'R':139,'L':138}[m],a,[]]
  z=evalp(B,8,{8,9},follow);assert z[0]==int(row['width12']);small+=z[0];val=evalp(B,8,{8,9},original) if y==(1,2) else z
  choices[row['reply']]=['tree'] if y==(1,2) else ['hold'] if follow is None else [m,a];rr[row['reply']]=val
  tot=[a+b for a,b in zip(tot,val)]
 assert len(rr)==len(bins)==24 and sum(tot[1:])==378000 and small==364
 result[s]={'literal_C12':rr['12'],'composite_Y9':tot,'width12_Y9':small,'choices':choices,'per_reply':rr}
print({q:(r['literal_C12'],r['composite_Y9']) for q,r in result.items()})
Path(sys.argv[4]).write_text(json.dumps(result,sort_keys=True)+'\n')
