from rules import *
out=Path(sys.argv[1]); out.mkdir(exist_ok=True)
C=names()
for side,top,pin in [('A','80655437','ideal.plan.json'),('B','80655431','B.json')]:
 tree=json.load(open(Path(__file__).resolve().parents[1]/'inputs'/pin));U=[t for t in C if obs(132,top,t)==(1,2)]
 h=collections.defaultdict(list)
 for t in U:h[obs(tree[0],tree[1],t)].append(t)
 d={obs(tree[0],tree[1],t):p for t,p in tree[2]}
 for y,S in sorted(h.items()):
  idx={t:i for i,t in enumerate(sorted(S))};fo=open(out/f'{side}{y[0]}{y[1]}.txt','w');print(len(S),*sorted(S),file=fo)
  def visit(C,b,M,p):
   if not p or len(C)<2:return
   H=collections.defaultdict(list);k,q,ch=p;v=evalp(C,b,M,p)[0];print(b,sum(1<<i for i in M),v,k,q,len(C),*(idx[t] for t in sorted(C)),file=fo)
   for t in C:H[obs(k,q,t)].append(t)
   for t,a in ch:visit(H[obs(k,q,t)],b-1-(len(q) in M),M|{len(q)},a)
  visit(S,7,{7,8,9},d.get(y));fo.close()
