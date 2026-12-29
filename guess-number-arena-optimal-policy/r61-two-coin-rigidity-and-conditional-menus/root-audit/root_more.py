from root_check import *
from subprocess import run
def leaf(t,b,M,p,trail=()):
 if p is None or b<1+(len(p[1]) in M):return (trail,b)
 k,q,ch=p;y=obs(k,q,t);mp={obs(k,q,u):c for u,c in ch}
 return leaf(t,b-1-(len(q) in M),M|{len(q)},mp.get(y),trail+(y,))
def H(S,b):return max(0,(b+1)*max(map(w,S))-sum(map(w,S)))
T,p,b,M,L=panels['B375'];g,mp=mapping(T,p)
donors=[None]+[x for x in mp.values() if x is not None]
old={t:i for i,S in enumerate(g.values()) for t in S}; nold=Counter(old.values())
with open('root_atlas.in','w') as f:
 print(len(T),len(donors),file=f)
 for t in T:print(t,w(t),old[t],int(nold[old[t]]==129),file=f)
 for d in donors:
  keys={}; vals=[]
  for t in T:
   key,bb=leaf(t,b-1,M|{4},d);i=keys.setdefault((key,bb),len(keys));vals.append((i,bb))
  print(len(keys),file=f);print(' '.join(f'{i} {bb}' for i,bb in vals),file=f)
# reconstruct all 17 paid roles with actual candidate tree, not receipt-generated jobs
def walk(T,p,b,M,idx):
 for i in idx:
  g,mp=mapping(T,p);y=sorted(g)[i];b-=1+(len(p[1]) in M);M=M|{len(p[1])};T,p=g[y],mp.get(y)
 return T,p,b,M
gaps=J('cert/gaps.json');paid=J('cert/paid.json')
for addr,receipt in gaps.items():
 tag,ix=addr.split(':');ix=list(map(int,ix.split('.')))
 if receipt[0]=='installed':
  C,p,b,M=walk(parents[tag[0]],J('cert/'+tag[0]+'.candidate.json'),8,{8,9},[int(tag[1])]+ix)
 else:
  C,p0,b,M=state('B',J('cert/'+tag+'.json')['parent']);C,p,b,M=walk(C,J('cert/'+tag+'.trained.json'),b,M,ix)
 assert b==3; n=len(C);h=sum(w(t)==2 for t in C)
 Y=len({frozenset(t) for t in C});L=1+max(max(len(t),len(u))-obs(138,t,u) for t in C for u in C)
 cap=lambda a:min(n+h,a+h-int(n>a))
 assert [n,h,Y,L,cap(Y),cap(L)]==receipt[1:7] and max(cap(Y),cap(L))<=receipt[-1]
 a,z,q,_=paid[addr]
 if q:
  k,word,_=q;assert len(word) in M
  v=sum(H(S,1) for S in grp(C,k,word).values())
  assert v==z
  print('paid witness',addr,word,a,z)
 # exact independent RED and GREEN joins at width 4 (or smallest relevant width); all raw queries
 for wid in sorted(M):
  if wid>4:continue
  for mode,modes in [('G',list(range(129,128+wid)) if wid>1 else [128]),('R',[139])]:
   best=max(sum(H(S,1) for S in grp(C,k,''.join(word)).values()) for word in product(D,repeat=wid) for k in modes)
   result=next(x for x in paid[addr][3] if x[0]==mode and x[1]==wid)
   assert best<=result[2]
 print('paid capacity and literal low widths',addr,n,Y,L,flush=True)
 # independent check additive cross-join on each exact named role, many literal words; no author encoding
 for wid in sorted(M):
  if wid<2:continue
  import random
  rng=random.Random(61+wid)
  for _ in range(100):
   word=''.join(rng.choices(D,k=wid));cut=wid//2
   for t in C:
    bits=[word[j:j+2] in t for j in range(wid-1)]
    a,b=bits[:cut-1],bits[cut:]
    edge=bits[cut-1]
    def runs(bits):return [len(x) for x in ''.join('1' if x else '0' for x in bits).split('0') if x]
    ra,rb=runs(a),runs(b)
    if edge:
     u=len(''.join('1' if x else '0' for x in a).rsplit('0',1)[-1]);v=len(''.join('1' if x else '0' for x in b).split('0',1)[0])
     if u:ra.remove(u)
     if v:rb.remove(v)
     ra.append(u+1+v)
    sig=tuple(sum(max(0,r+2-j) for r in ra+rb) for j in range(wid,1,-1))
    assert sig==obs(139,word,t)
print('PASS 17 paid-role capacity, 3 literal new witnesses and RED cross-edge identities',flush=True)
