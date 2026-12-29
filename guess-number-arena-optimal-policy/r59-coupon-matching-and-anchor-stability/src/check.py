from setup import *
import hashlib
from itertools import permutations
p=d/'work';c=d/'cert'
def J(folder,name):return json.load(open(folder/name))
def put(name,ob):(p/name).write_text(json.dumps(ob,ensure_ascii=False,sort_keys=True,separators=(',',':'))+'\n')
B,P,b,M=state('B',[4,1]);Z,P0,b0,M0=state('B',[]);assert (len(B),sum(map(wt,B)),b,M)==(231,235,6,{6,7,8,9}) and len(Z)==7329
old=grp(B,130,'6082');aa=list(old.values())[:3];tail=[t for t in B if not any(t in a for a in aa)]
assert [sum(map(wt,z)) for z in aa]==[52,57,55] and len(tail)==71 and all(wt(t)==1 for t in tail)
fam=J(p,'families.json');best=J(c,'best.json');seeds=J(c,'seeds.json');bounds=J(c,'ranges.json');env=J(c,'envelopes.json');r57=J(d/'inputs','r57-verified.json');r58=J(d/'inputs','r58-bounds.json')
k0,q0,ch0=P; groups0=grp(B,k0,q0); bank0={obs(k0,q0,t):x for t,x in ch0}; true_anchors=[evalp(A,5,M|{4},bank0.get(obs(k0,q0,A[0])))[0] for A in aa];assert true_anchors==[104,99,122] and all(A in groups0.values() for A in aa)
# The compressed RED sum is injective on genuine run partitions of widths <=9 (ones encode no RED content).
code=(0,0,1,5,12,20,26,28,9,16)
def parts(n,m):
 yield ()
 for j in range(m,n+1):
  for tail in parts(n-j,j):yield (j,)+tail
redruns=list(parts(9,2));assert len(redruns)==30==len({sum(code[x] for x in a) for a in redruns})
strongCap=sum(x['all_fresh_upper'] for x in r57.values());strongAnch=sum(x['score'] for x in J(d/'inputs','r57-cap.json')['branches'])
def splice(T,node,a,V):
 if not a:return V
 k,q,ch=node;lab,sub=list(grp(T,k,q).items())[a[0]];return [k,q,[[t,splice(sub,x,a[1:],V) if obs(k,q,t)==lab else x] for t,x in ch]]
def signature(N,k,q):
 z=collections.defaultdict(list)
 for t in N:z[obs(k,q,t)].append(t)
 return sorted(tuple(sorted(x)) for x in z.values())
for l,recs in fam.items():
 if not (l.startswith('B:') and 'anchor' not in l):continue
 _,i,q=l.split(':');k=int(i);S=grp(B,k,q);rows=[]
 for y,j,n,w in recs:
  H=S[tuple(y)];assert (len(H),sum(map(wt,H)))==(n,w); assert hashlib.sha256(','.join(H).encode()).hexdigest()[:12]==j[1:];v,z=best[j];seed=seeds[j].split(maxsplit=4);assert evalp(H,5,M|{5},json.loads(seed[4]))[0]==int(seed[3]);assert evalp(H,5,M|{5},z)[0]==v==bounds[j][2]
  if z:rows.append([H[0],z])
 plan=[k,q,rows];sub=evalp(B,b,M,plan);whole=evalp(Z,b0,M0,splice(Z,P0,[4,1],plan));assert sub==env[l]['parent'] and whole==env[l]['C12'] and whole[0]-sub[0]==21453
def R(S):j='j'+hashlib.sha256(','.join(S).encode()).hexdigest()[:12];return bounds[j][2],bounds[j][5]
u=grp(B,131,'60823');v=grp(B,131,'60824');assert signature(B,131,'60823')==signature(B,131,'6082')
ref=[]
for a,U in u.items():
 V=[s for s in v.values() if set(s)<=set(U)];assert sum(map(len,V))==len(U)
 if len(V)>1:
  orig=R(U);new=[(len(s),R(s)) for s in V];assert orig[0]==orig[1] and all(lo==hi for _,(lo,hi) in new)
  ref.append([len(U),*orig,[(n,lo) for n,(lo,hi) in new],sum(lo for n,(lo,hi) in new)-orig[0]])
assert sorted(r[-1] for r in ref)==[1,2,8]
N,_,_,_=state('B',[4,0]);assert signature(N,130,'4860')==signature(N,130,'48601')==signature(N,131,'48005')
# Scalar paid spectra are authenticated outputs of R57's all-width pair/profile code.
sha={row.split()[1]:row.split()[0] for row in (d/'inputs/r57-computations.sha256').read_text().splitlines()};price=[]
for i,a in enumerate(aa):
 s=r57['r.4.1.'+str(i)];W=sum(map(wt,a));gg=0
 for mode in 'GR':
  x=mode+str(i)+'.out';z=d/'inputs'/('r57-'+x);assert hashlib.sha256(z.read_bytes()).hexdigest()==sha[x]
  gg=max(gg,*[int(y[3]) for line in z.read_text().splitlines() if (y:=line.split()) and int(y[2])>=6])
 ar=s['LCS_directed_diameter']+1;h=W-len(a);cap=W+max(gg,ar-1+min(ar-1,h),1+min(1,h))
 j='j'+hashlib.sha256(','.join(a).encode()).hexdigest()[:12]; heads=(c/(j+'.pp')).read_text().splitlines()
 fresh=max(int(y[5]) for l in heads if (y:=l.split())[1]=='head');price.append([len(a),W,gg,cap,fresh]);assert cap<=fresh
assert [x[-1] for x in price]==[79,83,104]
weakAnchorUpper=sum(R(x)[1] for x in aa);delta=sum(max(0,val-R(x)[1]) for val,x in zip((104,99,122),aa))
weak36=next(R(t) for t in v.values() if len(t)==36);assert weak36==(79,79)
pricegrid=[env[f'B:{k}:{q}']['tail'] for k,q in [(130,'60823'),(131,'60823'),(130,'60824'),(131,'60824'),(132,'60825')]];assert pricegrid==[[185,185],[187,187],[194,194],[198,198],[154,166]];assert not all(any(set(s)<=set(t) for t in old.values()) for s in grp(B,130,'60824').values())
special=env['B:131:60824']['tail'];neutral=env['B:131:60823']['tail'];assert special==[198,198] and neutral==[187,187] and all(row['tail'][1]<198 for lab,row in env.items() if lab!='B:131:60824')
maxTail=max(x['tail'][1] for x in env.values());gap=198-maxTail+delta;assert delta>=5 and gap>=3
# Direct Hungarian-free assignment on a concrete non-anchored paid root; check the three names lost.
Q=[132,'608464'];data=grp(B,*Q);origlab=sorted(data); ar=max(4,len(origlab)); labels=list(range(ar));index={y:i for i,y in enumerate(origlab)};base=[{t for t in x} for x in aa];bad=[([sum(wt(t) for t in data[y] if t in a) for y in origlab]+[0]*(ar-len(origlab))) for a in base+[set(tail)]]
def miss(P):return 164-sum(bad[i][y]-bad[3][y] for i,y in enumerate(P))
ver=min((miss(abc),abc) for abc in permutations(labels,3));lost=[s for j,a in enumerate(aa) for s in a if index[obs(*Q,s)]!=ver[1][j]]+[s for s in tail if index[obs(*Q,s)] in ver[1]]
assert sum(map(wt,lost))==ver[0]==3 and 475+ar+5*ver[0]==498
# Prefix-cost certificate for initial fresh {1,2,3,4} vs {1,2,3,5}. Each initially fresh weak width
# goes first through the injection; subsequently raw. The pair of activation sets determines all future fee savings.
sw=15<<1;ss=sum(1<<i for i in [1,2,3,5]);start=(0,0);seen={start};stack=[start]
while stack:
 x,z=stack.pop()
 assert (x&sw).bit_count()<=(z&ss).bit_count()
 for i in range(1,10):
  j=5 if i==4 and not (x>>4&1) else i; new=(x|1<<i,z|1<<j)
  if new not in seen:seen.add(new);stack.append(new)
a=evalp(B,b,M,P)[0];assert (a,strongCap,strongAnch)==(523,368,325)
rep={'three_true_anchors':[list(map(len,aa)),[sum(map(wt,t)) for t in aa]],'max_parent_anchored':strongCap+198,'paid_anchor_rows_n_mass_GRsingleton_paidcap_freshcap':price,'paid_upper':sum(x[-1] for x in price)+239,'A':22030,'B':21976,'B_other':21453,'B_ceiling_anchored':21453+strongCap+198,'native_incumbent':a,'weak_anchor_upper':weakAnchorUpper,'matched_stock_advantage_lower':delta,'anchored_width5_gap_to_strong_c3_optimum_at_least':gap,'true_strong_anchor_witnesses':true_anchors,'verified_distinct_red_run_codes':len(redruns),'weak36_exact':weak36,'weak_tail_table_60823c2_c3_60824c2_c3_60825c4':pricegrid,'optimal_anchored_width5_tail':special,'neutral_weak_c3_tail':neutral,'equal_stock_value_of_information':ref,'coupon_prefix_states_reachable':len(seen),'worked_paid_repair':[Q,ar,ver[0],list(ver[1]),lost,498]}
put('proof.json',rep);print(json.dumps(rep,sort_keys=True))
