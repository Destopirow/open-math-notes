"""Exact early-exit denominator and adversarial unions. Uses observed row completions, not target-wise mixed protocols."""
from entry import *
from itertools import product,combinations
from math import comb
def readrows(f):return [x.split() for x in (D/'work'/f).read_text().splitlines()]
def ci(x):return tuple(map(int,x))
def run():
 T=(D/'inputs/names.txt').read_text().split(); W=sum(map(wt,T));assert W==296
 goal={t:(reply(130,'4046',t),reply(131,'842452',t))for t in T}
 cand=[];raw=0;hist={}
 for w in range(1,7):
  F=readrows(f'joint{w}');assert int(F[0][3])==len(set(goal.values()));N=sum(int(a[2])for a in F[1:]);assert N==10**w*(max(w-1,1)+3);raw+=N
  cs=readrows(f'jcand{w}'); yes=sum(int(z[3])for z in F[1:] if int(z[1])>=33);assert yes==len(cs)
  cand.extend((int(k),q,int(p))for k,q,p,_ in cs);hist[w]=(N,yes)
 assert raw==8765440 and len(cand)==9
 z={}; pools={}; common={};plans={}
 for k,q,p in cand:
  R=split(T,k,q);s=readrows('jsec'+q);assert s[0]==['first',str(k),q,'tests','765440']
  rows=[a for a in s if a[0]=='row']; rare=defaultdict(set)
  for _,r,kk,qq in (a for a in s if a[0]=='rare'):rare[int(r)].add((int(kk),qq))
  menus=[(int(a[1]),int(a[2]),int(a[3]),a[4])for a in s if a[0]=='menu'];P=0;U=0;arm=[];rc={};picks={}
  def mask(k2,q2):
   return sum(1<<j for j,(_,L)in enumerate(sorted(R.items()))if len({goal[t]for t in L})>1 and all(len({goal[t]for t in cell})==1 for cell in split(L,k2,q2).values()))
  for m,n,k2,q2 in menus:assert n>0 and m==mask(k2,q2)
  for j,((y,L),a) in enumerate(zip(sorted(R.items()),rows,strict=True)):
   lab=10*y[0]+y[1]; size=len(L);mass=sum(map(wt,L));label=len({goal[t]for t in L});ar=int(a[5])
   assert ci(a[1:5])==(lab,size,mass,label)
   assert ar==sum(n for m,n,_,_ in menus if m>>j&1)
   if label==1:P+=mass;continue
   U|=1<<j
   if ar:
    k2,q2=int(a[7]),a[8];assert mask(k2,q2)>>j&1;picks[str(y)]=[k2,q2]
   if 0<ar<=64:
    assert len(rare[lab])==ar and all(mask(e,f)>>j&1 for e,f in rare[lab]);rc[lab]=rare[lab]
   arm.append(ar)
  assert P==p
  if all(arm):
   z[q]=p;pools[q]=rc;common[q]=sum(n for m,n,_,_ in menus if m==U);plans[q]=picks
  if q=='842652':
   A={word for word in rc[11]};B={word for word in rc[21]}
   assert len(A)==9 and len(B)==8 and not A&B
   assert all(mask(k2,q2)==31 for k2,q2 in A) and all(mask(k2,q2)==196 for k2,q2 in B) and U==223
 exact=[(q,sorted([len(x)for x in pools[q].values()])) for q in z]
 assert z=={'402452':33,'842452':33,'842652':51} and common=={'402452':0,'842452':7,'842652':0}
 # A certificate/upper of 32 means a losing reply with >32 compatible words cannot occur in an optimal cut.
 viable=list(z);bound=sum(min(map(len,pools[q].values()))for q in viable);assert bound==32
 unions=[]
 for rows in product(*[[r for r,v in pools[q].items()if len(v)<=bound]for q in viable]):
  H=set.union(*(pools[q][r] for r,q in zip(rows,viable)));unions.append((len(H),rows,sorted(H)))
 e,rs,deletion=min(unions);assert e==24 and sum(a==24 for a,_,_ in unions)==1
 out={'joint_labels':len(set(goal.values())),'raw':raw,'survivors':hist,'feasible':z,'menus_of_one':common,'min_union':e,'cut_rows':dict(zip(viable,rs)),'union':deletion,'rare_unions':[[a,rs]for a,rs,_ in sorted(unions)],'decoder_examples':plans,'minimum_robust_menus':[[f,2*(f+1),comb(9,f+1)*comb(8,f+1)]for f in range(8)]}
 (D/'work/cuts.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
 print('feasible',z,'one-word',common,'cut',e,'labels',len(set(goal.values())))
if __name__=='__main__':run()
