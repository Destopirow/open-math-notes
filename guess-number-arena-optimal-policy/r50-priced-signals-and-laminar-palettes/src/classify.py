from base import *
from classes import allparts,sig
from redprice import red,direct,rc,freq
from marginal import calc
from itertools import permutations
from pathlib import Path
from hashlib import sha256
K=21980; prices=[]; tables={}
def greenfile(p):
 rows=[list(map(int,s.split())) for s in Path(p).read_text().splitlines()]
 assert [(x[0],x[1]) for x in rows]==[(w,c) for w in range(1,8) for c in ([0] if w==1 else range(1,w))]
 return max(x[-1] for x in rows)
# verify global substring bounding boxes rather than relying on stated counts
for k in range(1,8):
 m=[Counter(),Counter()]
 for t,h,_ in S:
  for j in range(len(t)-k+1):m[h-1][t[j:j+k]]+=1
 assert tuple(max(x.values(),default=0) for x in m)==freq[k]
for p,q,D in ((19,43,10),(25,54,10)):
 C=greenfile(f'work/green-{p}.txt');classes={'G<=7':C}
 for w in range(1,10):
  Y=direct(w,7026,303,min(4,w+1),p,q,D)
  L=direct(w,7026,303,w+1,p,q,D);Rr=red(w,p,q,D)
  U=14*D if w<=7 else direct(w,7026,303,R[w],p,q,D)
  classes[str(w)]=[int(z) for z in (Y,L,Rr,U)];C=max(C,Y,L,Rr,U)
 prices.append((p,q,D,C));tables[str(p)]=classes
@lru_cache(None)
def cap(n,h):return min(ku(n+h,h),*((p*n+q*h+C)//D for p,q,D,C in prices))
summary={};survive=[];refined=[]; rows=[]
def group(T):return (sum(h==1 for _,h in T),sum(h==2 for _,h in T))
for ab,word,c8,c9,groups in allparts(S):
 k=len(ab);u=sum(cap(n,h) for n,h in groups);before=u
 if u>=K:
  survive.append([ab,word,c8,c9,u]);abc='abc'[:k];z=sig(abc,word);P=[''.join(v) for j in range(k+1) for v in permutations(ab,j)];dic=dict(zip(P,z));G=defaultdict(list)
  for t,w,_ in S:G[dic[''.join(x for x in t if x in ab)]].append((t,w))
  assert [list(group(T)) for _,T in sorted(G.items())]==groups
  a=[];details=[]
  for y,T in sorted(G.items()):
   n,h=group(T);z,by_width=calc(T);v=min(int(z),cap(n,h));detail={'marginal':[int(x) for x in by_width.values()]}
   if ab=='058':
    # All three digits are present; abc and cba reverse L1/L3, leave L2 invariant.
    lab=y if word=='aaaaaabc' else 4-y
    from redprice import Tlab
    assert set(T)=={(t,w) for t,w,_ in S if Tlab(t,'058')==lab}
    gr=greenfile('work/058-%d.txt'%lab);ng=[rc(T,w) for w in range(1,10)]
    v=min(v,max([gr]+ng+[max(0,7*(2 if h else 1)-n-2*h)]));detail.update(green=gr,other=ng)
   a.append(v);details.append(detail)
  u=min(u,sum(a));refined.append([ab,word,c8,c9,u,a,details])
 assert u<K,(ab,word,u)
 s=summary.setdefault(k,{'shapes':0,'width8':0,'width9':0,'upper':0,'witness':None})
 s['shapes']+=1;s['width8']+=c8;s['width9']+=c9
 if u>s['upper']:s.update(upper=u,witness=[ab,word,groups])
 rows.append([ab,word,c8,c9,before,u])
bd={str(j):min((p*7026+q*303+j*C)//D for p,q,D,C in prices) for j in range(1,6)}
ret={'two_prices':prices,'by_mode':tables,'arbitrary_signal_upper_by_size':bd,'support':summary,'total_spells':sum(x['width8']+x['width9'] for x in summary.values()),'initial_exceptions':survive,'refinement':refined,'all_4945_rows_digest':sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest()}
Path('work/exclusions.json').write_text(json.dumps(ret,separators=(',',':'))+'\n')
print(summary,bd,ret['total_spells'],len(survive))
