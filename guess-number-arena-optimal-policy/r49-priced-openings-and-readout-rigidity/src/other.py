import json,collections,math,itertools
S=[(t,int(w),int(y)) for t,w,y in map(str.split,open('work/world.txt'))];L=sorted({y for t,w,y in S});edges=[set(zip(t,t[1:])) for t,w,y in S];pairs=json.load(open('cert/red-pair-packing.json'));used=collections.Counter();freq=collections.Counter();tot=0
for i,j,z in pairs:
 assert isinstance(z,int) and z>0 and i!=j and S[i][2]!=S[j][2];used[i]+=z;used[j]+=z;tot+=z
 for e in edges[i]^edges[j]:freq[e]+=z
assert all(used[i]<=w*1000 for i,(t,w,y) in enumerate(S))
def bins(feature):
 g=collections.defaultdict(collections.Counter)
 for t,w,y in S:g[feature(t)][y]+=w
 return g
def loss(g,r):return sum(sum(c.values())-sum(sorted(c.values(),reverse=True)[:r]) for c in g.values())
red=[max(0,(tot-sum(sorted(freq.values(),reverse=True)[:k])+999)//1000) for k in range(20)]
common=set.intersection(*(set(t) for t,w,y in S));anc=set('0468');assert anc<=common
g=bins(lambda t:''.join(c for c in t if c in anc));lcs=loss(g,6);assert len(g)==24 and lcs==864
yg=bins(lambda t:''.join(sorted(t)));yellow=loss(yg,1)
def sym(x):return x.translate(str.maketrans('12','21'))
D={t:(w,y) for t,w,y in S};assert all(sym(t) in D and D[sym(t)][0]==w for t,w,y in S)
q='8016513';joint=bins(lambda t:D[sym(t)][1]);J={str(k):dict(sorted(v.items())) for k,v in sorted(joint.items())}
assert all(v.get(j,0)==joint[j].get(i,0) for i,v in joint.items() for j in L)
res=dict(red_pair_count=len(pairs),pair_weight_thousandths=tot,top_eight_edge_loads=sorted(freq.values(),reverse=True)[:8],red_lower_by_feature_budget=red,anchors='0468',anchor_groups=len(g),lcs_label_error_at_least=lcs,yellow_label_error_at_least=yellow,label_masses=[sum(v.values()) for k,v in sorted(joint.items())],swapped_error=loss(joint,1),swapped_joint=J,fixed_under_swap=sum(sym(t)==t for t,w,y in S))
print(json.dumps({k:v for k,v in res.items() if k!='swapped_joint'}));json.dump(res,open('work/other.json','w'),sort_keys=True,separators=(',',':'))
