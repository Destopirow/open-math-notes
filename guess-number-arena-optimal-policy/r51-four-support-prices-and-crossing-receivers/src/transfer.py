from conditional import *
from initial4 import init_cap as make_cap
init_cap=lru_cache(maxsize=1)(make_cap)
_cache={}
from time import perf_counter
def transfer(pa,stem=""):
 U0=init_cap();d0=json.load(open('cert/blocks'+stem+'.json'));D=d0['D'];red=json.load(open('cert/red'+stem+'.json'));A0=[line.split() for line in open('work/forms4.txt')];idx=dict(json.load(open('work/keep.json')))[pa];E=np.array([list(map(int,A0[i][0])) for i in idx],dtype=np.int32);Nrep=len(E);nc=np.array([list(map(int,A0[i][1:3])) for i in idx],dtype=np.int64)
 if not len(idx):return None
 per=Path('work/per4.txt').read_text().splitlines();K={p:[] for p in per};mapa=dict(zip(pa,'0123'))
 for t,h,_ in S:K[''.join(mapa[d] for d in t if d in mapa)].append((t,h))
 present=[i for i,p in enumerate(per) if K[p]];E=E[:,present];parts=[K[per[i]] for i in present]
 def prodmax(Q,B): # all integer operands nonnegative; in these dimensions every product and partial sum <2^53
  assert B.min()>=0 and np.max(B)<=10**10 and B.shape[0]<=65 and Q.max()<=1 and Q.min()>=0
  return np.rint((Q@B.astype(np.float64)).max(axis=1)).astype(np.int64)
 if not pa in _cache:_cache.clear();_cache[pa]=({},{},{})
 H,RF,rcache=_cache[pa]
 for st,k in sorted(set((sum(kk[:j]),k) for w in range(1,8) for c in (range(1,w) if w>1 else [0]) for kk in [[min(4,c-i) for i in range(0,c,4)]+[min(4,w-i) for i in range(c,w,4)]] for j,k in enumerate(kk))):
  if (st,k) in H:continue
  H[st,k]=np.array([hist(T,st,k).T for T in parts],dtype=np.int16)
 for l in range(2,6):
  for h in range(2):
   if (l,h) in RF:continue
   cs=[Counter(t[i:i+l] for t,z in T if z==h+1 for i in range(len(t)-l+1)) for T in parts];words=sorted(set().union(*[set(c) for c in cs]));RF[l,h]=np.array([[ci[k] for k in words] for ci in cs],dtype=np.int16)
 cellbounds=[];tot=np.zeros(Nrep,dtype=np.int64)
 for y in range(5):
  Q=np.asarray(E==y,dtype=np.float64); ns=np.array([Q@np.array([sum(h==z for t,h in T) for T in parts]) for z in (1,2)],dtype=np.int64);ub0=U0[ns[0],ns[1]]
  if y==0 or not Q.any():tot+=ub0;cellbounds.append(ub0);continue
  mx=np.zeros(Nrep,dtype=np.int64)
  if y not in rcache:rcache[y]={(l,h):prodmax(Q,RF[l,h]) for l,h in RF}
  F=rcache[y]
  for w in range(1,10):
   b,fs=forms(w);raw=lambda r:np.minimum.reduce([(r*a+x*ns[0]+yy*ns[1])//d for a,x,yy,d in fs]); allm=raw(R[w])
   if w>=8:mx=np.maximum(mx,allm);continue
   rpl=red[f'{y}-{w}'];p=[rpl[:5],rpl[5:]]
   full={tuple(sum(all((m>>v)&1 for v in range(i,i+l-1)) for i in range(w-l+1)) for l in range(2,w+1)) for m in range(1<<(w-1))}
   fixed=0
   for l in full:
    g=[1,*(l+(0,0,0,0))[:4]];fixed+=max([0]+[A(d,768|1<<w)*(D*(h+1)*(b-d)-sum(x*a for x,a in zip(p[h],g))) for h in range(2) for d in range(b)])
   aggregate=sum(p[h][0]*ns[h]+sum(p[h][l-1]*F[l,h]*max(0,w-l+1) for l in range(2,6)) for h in range(2))
   this=np.maximum(raw(w+1),(aggregate+fixed)//D)
   for c in (range(1,w) if w>1 else [0]):
    L=[min(4,c-i) for i in range(0,c,4)];kk=L+[min(4,w-i) for i in range(c,w,4)];pp=d0['prices'][f'{y}-{w}-{c}'];agg=0
    for j,(k,px) in enumerate(zip(kk,pp)):
     blk=np.einsum('ahn,h->an',H[sum(kk[:j]),k],np.array(px,np.int64))
     agg=agg+prodmax(Q,blk)
    pay=defaultdict(int)
    for vv in product(*(range(k+1) for k in kk)):
     r=sum(vv[:len(L)]),sum(vv[len(L):]);p0=[sum(px[h*(k+1)+i] for k,px,i in zip(kk,pp,vv)) for h in range(2)]
     pay[r]=max(pay[r],*(A(d,768|1<<w)*(D*(h+1)*(b-d)-p0[h]) for h in range(2) for d in range(b)))
    this=np.maximum(this,(agg+sum(pay.values()))//D)
   mx=np.maximum(mx,np.minimum(allm,this))
  # A naive stop can earn at most 12; at tiny cells use U0.
  v=np.minimum(ub0,np.maximum(12,mx));tot+=v;cellbounds.append(v)
 np.save(f'work/ub-{pa}{stem}.npy',cellbounds);ok=tot<21980; vals=[int(a) for a in nc[ok].sum(axis=0)];result={'alphabet':pa,'enter':Nrep,'extra':int(ok.sum()),'extra_spelling_by_width':vals,'still':int((~ok).sum()),'lo_hi_bounds':[int(tot.min()),int(tot.max())],'remaining_indices':np.array(idx)[~ok].tolist()};return result
if __name__=='__main__':
 import sys
 for pa in sys.argv[1:]:
  pa,_,stem=pa.partition(':');t=perf_counter();z=transfer(pa,stem)
  if z:
   Path(f'work/transfer-{pa}{stem}.json').write_text(json.dumps(z,separators=(',',':'))+'\n');print({x:v for x,v in z.items() if x!='remaining_indices'},perf_counter()-t,flush=True)
