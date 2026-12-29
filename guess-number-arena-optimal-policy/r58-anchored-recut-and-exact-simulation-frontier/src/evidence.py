from rules import *
p=Path(sys.argv[1]);root=Path(__file__).resolve().parents[1];rec={}
parents={r[0]:r for row in (p/'B.parents').read_text().splitlines() if (r:=row.split())}
def read(f):return (p/f).read_text().splitlines()
for ad,row in parents.items():
 _,b,M,base,k,q,n,*C=row;n=int(n);W=sum(map(wt,C));l={t:obs(int(k),q,t) for t in C}
 def inspect(k,q):
  h=collections.defaultdict(list)
  for t in C:h[obs(k,q,t)].append(t)
  matrix=[collections.Counter({y:sum(wt(t) for t in x if l[t]==y) for y in {l[t] for t in x}}) for x in h.values()]
  return sum(sum(a.values()) for a in matrix if len(a)>1),sum(sum(a.values())-max(a.values()) for a in matrix),tuple(sorted(tuple(sorted(x)) for x in h.values()))
 census=[z.split() for z in read('B.census') if z.split()[0]==ad];assert len(census)==20
 tariff=[]
 for w in range(1,6):
  rows=[z for z in census if int(z[1])==w];rank=[];errs=[]
  for z in rows:
   _,_,typ,raw,classes,eq,fine,coarse,inc,*_=z;assert int(raw)==10**w*(max(1,w-1) if typ=='0' else 1)
   assert int(classes)==sum(map(int,[eq,fine,coarse,inc])) and int(fine)==0
   if int(z[15])>=0:rank.append((int(z[15]),int(z[16]),z[17]));assert inspect(int(z[16]),z[17])[0]==int(z[15])
   if int(z[18])>=0:errs.append((int(z[18]),int(z[19]),z[20]));assert inspect(int(z[19]),z[20])[1]==int(z[18])
   if int(eq):assert inspect(int(z[21]),z[22])[:2]==(0,0)
  rb,kw,ww=min(rank);er,ke,we=min(errs);tariff.append({'w':w,'ambiguous_mass':rb,'one_read_MAP_error':er,'exact_recovery_mass_coins':W+rb,'amb_witness':[kw,ww],'err_witness':[ke,we]})
 # Equal-action recovery option at both 4 and 5, decoder for every refinement.
 for w in (4,5):assert sum(int(z[5]) for z in census if int(z[1])==w)==1
 ii=read('B.indgreen');gg=read('B.green');assert len(ii)==len(gg)==74 and all(a.split()[:5]==b.split()[:5] for a,b in zip(ii,gg,strict=True))
 offers=[z.split() for z in read('B.greenoffers') if z.split()[0]==ad];un={}
 for _,kk,w,kind,ar in offers:
  lost,err,h=inspect(int(kk),w);assert not lost and len(h)==int(ar);assert (len(h)==len(set(l.values())))==(kind=='EQ')
  if len(w)>5:un[h]=kind
 c=json.loads((p/'B.fiber-index.json').read_text());pr={z[0]:int(z[3]) for z in [l.split() for l in read('B.prices')]};P={}
 for a,k,w,ty,g in c:
  if a==ad:
   key=tuple(g);val=sum(pr[x] for x in g)
   if key not in P:P[key]=[w,ty,val]
 assert len(P)==len(un) and max(x[2] for x in P.values())<int(base)
 rec[ad]={'baseline':int(base),'names':n,'mass':W,'parent_query':[int(row[4]),q],'original_labels':len(set(l.values())),'tariffs':tariff,'paid_refinement_caps':list(P.values()),'strict_paid_unlabelled_classes':sum(x=='FINE' for x in un.values()),'all_paid_refinements_upper':max(x[2] for x in P.values())}
# Recost all sixteen open classes and restricted tails on both real partitions.
T=parents['r.4.1'][7:];updates=json.load(open(p/'updates.json'));bpaid=json.load(open(root/'inputs/accepted.json'))['B_recut_tails'];tailinfo={}
def routed(treefile):
 P=json.load(open(treefile));rows={r[0]:r[7:] for z in read('B.nodes') if (r:=z.split())};C=rows['r']
 for index in (4,1):
  k,q,ch=P;g=collections.defaultdict(list)
  for t in C:g[obs(k,q,t)].append(t)
  y,C=sorted(g.items())[index];P={obs(k,q,t):p for t,p in ch}[y]
 return C,P
oldC,oldP=routed(root/'inputs/B.best.json');newC,newP=routed(p/'B.hull.json');assert set(oldC)==set(T)==set(newC)
for mode in ('o','n'):
 tree=oldP if mode=='o' else newP;k,q,ch=tree;h=collections.defaultdict(list)
 for t in T:h[obs(k,q,t)].append(t)
 keys={obs(k,q,t):p for t,p in ch}
 for i,(y,C) in enumerate(sorted(h.items())[3:]):
  j=mode+str(i);expected=read(j+'.in')[0].split();assert sorted(C)==sorted(expected[7:]);assert evalp(C,5,{4,6,7,8,9},keys.get(y))[0]==int(expected[3])
for j,(n,low,y) in json.loads((p/'jobs.json').read_text()).items():
 C=read(j+'.in')[0].split()[7:];assert len(C)==n and all(wt(t)==1 for t in C)
 if j.endswith('4'):
  assert n==3 and low==12;tailinfo[j]=[n,low,low,[],[]];continue
 F=read(j+'.fr');hh=read(j+'.tight') if j in ('n1','o0') else read(j+'.upper');assert len(F)==len(hh)
 for r,s in zip(F,hh):
  k,q,v,*g=r.split();h=collections.defaultdict(int)
  for i,t in enumerate(C):h[obs(int(k),q,t)]|=1<<i
  assert sorted(h.values())==list(map(int,g)) and s.split()[:2]==[k,q]
 for m in 'GR':
  for r in read(j+'.'+m):
   _,_,w,v,k,q,_=r.split();a=collections.Counter(obs(int(k),q,t) for t in C);assert sum(c==1 for c in a.values())==int(v)
 solo=max(int(z.split()[3]) for m in 'GR' for z in read(j+'.'+m) if len(z.split()[5]) in [4,6,7,8,9])
 diam=max(max(len(s),len(t))-obs(138,s,t) for s in C for t in C)
 L=n if n<=diam+1 else diam
 paid=2*n+max(solo,L);upper=max([paid,low]+[int(x.split()[-1]) for x in hh]);assert upper==low
 if j.startswith('n'):assert evalp(C,5,{4,6,7,8,9},bpaid[str(3+int(j[1:]))][1])[0]==low
 tailinfo[j]=[n,low,upper,[solo,L,paid],hh]
assert [z.split()[:2] for z in read('B.anchors')]==[['130','6082'],['131','6082']]
A=json.load(open(root/'inputs/r57-address-cap.json'));s=sum(x['upper'] for x in A['branches']);e0=sum(x[2] for j,x in tailinfo.items() if j[0]=='o');e1=sum(x[2] for j,x in tailinfo.items() if j[0]=='n')
A0=updates['A']['new'][0];B0=updates['B']['new'][0];ceil=s+max(e0,e1);parent=updates['B']['parents']['r.4.1'][1][0];relative=B0-parent+ceil
assert (s,e0,e1,ceil,parent,relative,A0-relative)==(368,196,198,566,523,22019,11)
rec['tail_certificates']=tailinfo;rec['anchor_class']={'anchor_upper_sum':s,'old_tail_exact':e0,'new_tail_exact':e1,'maximum_parent_upper':ceil,'B_outside_parent':B0-parent,'B_ceiling_in_class':relative,'A_minus_conditional_B_ceiling':A0-relative}
print(json.dumps(rec,sort_keys=True))
