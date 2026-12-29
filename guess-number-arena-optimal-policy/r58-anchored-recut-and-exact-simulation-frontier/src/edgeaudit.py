from rules import *
p=Path(sys.argv[1]);side=sys.argv[2];rows={z[0]:z[7:] for x in (p/(side+'.parents')).read_text().splitlines() if (z:=x.split())};r=[]
for rec in json.load(open(p/(side+'.cross.json'))):
 T=set(rows[rec['address']]);k,q=rec['source'];labels={obs(k,q,t) for t in T};clique=rec['lcs_witness']
 assert len(set(''.join(sorted(t)) for t in T))<len(labels)
 assert all(t in T and list(obs(k,q,t))==v for t,v in clique);assert len(set(tuple(v) for t,v in clique))==len(clique)
 diam=max(max(len(t),len(s))-obs(138,t,s) for (t,_),(s,_) in itertools.combinations(clique,2));assert len(clique)>diam+1
 pairs=rec['pairs'];edge=[[0]*10 for i in range(10)]
 for i,(x,y) in enumerate(pairs):
  assert x in T and y in T and obs(k,q,x)!=obs(k,q,y)
  for a in range(10):
   for b in range(10):
    e=str(a)+str(b)
    if (e in x)!=(e in y):edge[a][b]|=1<<i
 states=[{0:i} for i in range(10)];levels=[]
 for j in range(8):
  new=[{} for i in range(10)]
  for b in range(10):
   nb=new[b]
   for a in range(10):
    E=edge[a][b]
    for m,val in states[a].items():nb.setdefault(m|E,10*val+b)
  states=new;levels.append(sum(map(len,new)))
 full=(1<<len(pairs))-1;tot={k:v for d in states for k,v in d.items()};assert full not in tot
 repair=[];mx=max(k.bit_count() for k in tot)
 for i in range(len(pairs)):
  x=full^(1<<i);assert x in tot;w=str(tot[x]).zfill(9);hit=0
  for a,b in zip(w,w[1:]):hit|=edge[int(a)][int(b)]
  assert hit==x;repair.append(w)
 r.append({'address':rec['address'],'old_labels':len(labels),'digit_sets':len(set(''.join(sorted(t)) for t in T)),'LCS_clique_diameter':diam,'counterexample_pairs':len(pairs),'reachable_states_by_edge_count':levels,'max_hit_pairs':mx,'minimality_witness_words_by_omitted_pair':repair})
print(json.dumps(r,sort_keys=True))
