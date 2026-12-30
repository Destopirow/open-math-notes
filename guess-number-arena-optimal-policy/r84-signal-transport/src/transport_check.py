from board import *
def allq(w):
 for digits in itertools.product('0123456789',repeat=w):
  q=''.join(digits)
  for k in ([128]if w==1 else[129])+[137,138,139]:yield command(k,q)
def run():
 acts={w:list(allq(w))for w in [1,2]};assert sum(map(len,acts.values()))==440
 acts={w:{a:[lab(a,t)for t in C]for a in aa}for w,aa in acts.items()}
 groups={q:split('L '+q,range(129))for q in ['162','758']}
 coord=[[len(set(groups['162'][r,])&set(groups['758'][s,]))for s in (1,2,3)]for r in (1,2,3)];assert coord==[[14,19,14],[13,23,18],[4,8,16]]
 print('LCS intersection table',coord)
 sigs={};cc={}
 for q,b in [('162','758'),('758','162')]:
  target=[lab('L '+b,t)for t in C]
  for (label,),g in sorted(groups[q].items()):
   @lru_cache(None)
   def solves(sub,w):
    for a,signals in acts[w].items():
     d={};ok=True
     for i in sub:
      s=signals[i]
      if d.setdefault(s,target[i])!=target[i]:ok=False;break
     if ok:return a
    return None
   choices={};cnt=0;best=0
   for w,arr in acts.items():
    for a,signals in arr.items():
     dd=collections.defaultdict(list)
     for j in g:dd[signals[j]].append(j)
     early=set();post={};valid=True
     for l,x in dd.items():
      if len({target[i]for i in x})==1:early.update(x);post[l]=None
      else:
       v=solves(tuple(x),3-w)
       if v is None:valid=False;break
       post[l]=v
     if valid:
      assert len(early)<len(g);cnt+=1
      choices.setdefault(frozenset(early),(a,post))
   maxsets=sorted(s for s in choices if not any(s<t for t in choices));sigs[q,label]=sorted(len(s)for s in maxsets);cc[q,label]=cnt
   if q=='758'and label==3:assert len(set.union(set(),*maxsets))==34 and not(maxsets[0]&maxsets[1])
 assert sigs=={('162',1):[],('162',2):[],('162',3):[],('758',1):[0],('758',2):[0],('758',3):[8,26]}
 print('literal physical feasible narrow middles',sorted(cc.items()),'maximal early sets',sorted(sigs.items()))
 print('uniform mean extra cost: 2 vs 232/129; mass 138: 2 vs 125/69; 34-eligible floor r, reward 26-18*r up to 1/2')
if __name__=='__main__':run()
