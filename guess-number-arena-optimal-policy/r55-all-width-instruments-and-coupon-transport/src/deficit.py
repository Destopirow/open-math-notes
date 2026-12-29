from rules import *
root=Path(__file__).resolve().parents[1]
def per(C,b,M,p,out):
 if p is None:
  t=min(C,key=lambda t:(-wt(t),t))
  v=(b+1)*wt(t)-sum(map(wt,C))
  for u in C:out[u]=((b if t==u else -1)*wt(u) if v>0 else 0)
  return
 k,q,ch=p;fee=1+(len(q) in M);assert b>=fee
 d={obs(k,q,t):P for t,P in ch};assert len(d)==len(ch)
 G=collections.defaultdict(list)
 for t in C:G[obs(k,q,t)].append(t)
 for y,S in G.items():per(S,b-fee,M|{len(q)},d.get(y),out)
C=names();A,B='80655437','80655431';AA=[t for t in C if obs(132,A,t)==(1,2)];BB=[t for t in C if obs(132,B,t)==(1,2)];P=json.loads((root/'inputs/ideal.plan.json').read_text());Q=json.loads(Path(sys.argv[1]).read_text());ad={};bd={};per(AA,8,{8,9},P,ad);per(BB,8,{8,9},Q,bd);assert sum(ad.values())==21989 and sum(bd.values())==21926
def pair(t):return t if len(t)==7 else t.translate(str.maketrans('17','71'))
assert set(map(pair,BB))==set(AA)
rows=collections.defaultdict(lambda:dict(long=[0]*5,short=[0]*5));global_=dict(long=[0]*5,short=[0]*5)
for t,b in bd.items():
 a=ad[pair(t)];r=str(obs(Q[0],Q[1],t));k='short' if len(t)==7 else 'long'
 for R in (rows[r][k],global_[k]):
  for j,x in enumerate((1,a,b,max(0,a-b),max(0,b-a))):R[j]+=x
for r in rows.values():
 r['net_B_minus_A']=sum(v[2]-v[1] for v in r.values())
out={'real_first_after_B12':Q[:2],'columns':['names','A_paired','B_real','A_surplus_positive_part','B_surplus_positive_part'],'strata_diagnostic_only':global_,'actual_B_first_receipts':rows}
Path(sys.argv[2]).write_text(json.dumps(out,sort_keys=True)+'\n')
print('signed diagnosis',global_,sorted((r['net_B_minus_A'],k) for k,r in rows.items())[:3])
