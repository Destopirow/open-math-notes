from rules import *
p=Path(sys.argv[1]);d=Path(__file__).resolve().parents[1]
N=names();old=json.load(open(d/'inputs/B.best.json'));new=json.load(open(p/'B.hull.json'));C=[t for t in N if obs(132,'80655431',t)==(1,2)]
def child(C,P,i):
 k,q,cc=P;g=collections.defaultdict(list)
 for t in C:g[obs(k,q,t)].append(t)
 y=sorted(g)[i];c=g[y];m={obs(k,q,t):z for t,z in cc};return c,m.get(y),str(y)
def route(P,i):
 z=P;g=C;b=8;M={8,9};reads=[]
 for a in [4,1,i]:
  k,q,_=z;b-=1+(len(q) in M);M=M|{len(q)};g,z,y=child(g,z,a);reads.append([k,q,y])
 return list(sorted(g)),z,b,M,reads
rows=[];U=json.load(open(d/'cert/verification.json'))
for i in range(3):
 g,p0,b,M,reads=route(old,i);h,p1,b1,M1,name=route(new,i);assert g==h and b==b1==5 and M==M1=={4,6,7,8,9}
 a='r.4.1.'+str(i);v=evalp(g,b,M,p1)[0];u=U[a]['all_fresh_upper'];rows.append({'address':a,'reads':name,'score':v,'upper':u,'possible_delta':u-v})
adds=sum(r['possible_delta'] for r in rows);A,B=[json.load(open(p/(s+'.stats.json')))['value'] for s in 'AB'];j={'branches':rows,'remaining_ceiling_gain':adds,'B_if_only_these_replaced_at_most':B+adds,'actual_A':A,'strictly_below_by':A-B-adds};assert j['strictly_below_by']>0;print(json.dumps(j,sort_keys=True))
