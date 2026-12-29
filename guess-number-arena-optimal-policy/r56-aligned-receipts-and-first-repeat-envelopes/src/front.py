from rules import *
out=Path(sys.argv[1]);out.mkdir(exist_ok=True);K=int(sys.argv[2]); side=sys.argv[3];only=sys.argv[4];pin=Path(__file__).resolve().parents[1]/'inputs';q,source=('80655431','B.json') if side=='B' else ('80655437','ideal.plan.json');P=json.load(open(pin/source));U=[t for t in names() if obs(132,q,t)==(1,2)];h=collections.Counter();f=open(out/f'{side}{only}.front','w');co=collections.Counter()
def go(C,b,M,p,head,addr):
 if len(C)<=K or p is None:
  score=evalp(C,b,M,p)[0]; W=sum(map(wt,C));cap=max(max(0,(b+1)*max(map(wt,C))-W),(b-1)*W);assert score<=cap
  co['nodes']+=1;co['names']+=len(C);co['mass']+=W;co['inc']+=score
  if (head==only or only=='all') and len(C)<=K and len(C)>1 and score<cap:
   print(addr,head,b,sum(1<<i for i in M),score,len(C),*sorted(C),file=f);h[max([w for w in range(1,10) if w not in M]+[0])]+=1
  return
 k,w,ch=p;G=collections.defaultdict(list);D={obs(k,w,t):z for t,z in ch}
 for t in C:G[obs(k,w,t)].append(t)
 for i,(y,c) in enumerate(sorted(G.items(),key=lambda z:z[0])):
  go(c,b-1-(len(w) in M),M|{len(w)},D.get(y),head if head else '%d%d'%y,addr+'.'+str(i))
go(U,8,{8,9},P,'','r');print(side,only,co,dict(h))
