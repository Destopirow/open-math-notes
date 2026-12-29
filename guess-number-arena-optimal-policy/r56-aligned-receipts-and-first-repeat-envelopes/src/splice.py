from rules import *
d=Path(__file__).resolve().parents[1]
def correct(C,b):
 W=sum(map(wt,C));return max(0,(b+1)*max(map(wt,C))-W)
out=Path(sys.argv[1]);out.mkdir(exist_ok=True); K=int(sys.argv[2]); f=Path(sys.argv[3])
for side,top,base in [('A','80655437','ideal.plan.json'),('B','80655431','B.json')]:
 U=sorted(t for t in names() if obs(132,top,t)==(1,2));orig=json.load(open(d/'inputs'/base));T={}
 for ln in (f/(side+'all.out')).read_text().splitlines():
  addr,hd,n,b,M,v,l,u,states,edges,tree=ln.split('\t');T[addr]=(int(v),int(l),int(u),json.loads(tree))
 seen=set();stats=collections.defaultdict(collections.Counter)
 def split(C,b,M,p,hd,addr):
  stat=stats[hd] if hd else None
  if len(C)<=K or p is None:
   v=evalp(C,b,M,p)[0];W=sum(map(wt,C));cap=max(correct(C,b),(b-1)*W)
   assert v<=cap
   if addr in T:
    seen.add(addr);old,l,u,t=T[addr];assert old==v and evalp(C,b,M,t)[0]==l and max(v,l)<=u<=cap
    if l>v:p=t
   else:
    assert len(C)>K or v==cap
    l=u=v
   stat['addresses']+=1;stat['names']+=len(C);stat['mass']+=W;stat['source']+=v;stat['lo']+=max(v,l);stat['hi']+=u;stat['fixed_large_stop']+=int(len(C)>K)
   return p
  k,w,ch=p;G=collections.defaultdict(list);D={obs(k,w,t):z for t,z in ch}
  for t in C:G[obs(k,w,t)].append(t)
  K2=[]
  for i,(y,c) in enumerate(sorted(G.items())):
   s=split(c,b-1-(len(w) in M),M|{len(w)},D.get(y),hd if hd else '%d%d'%y,addr+'.'+str(i))
   if s is not None:K2.append([min(c),s])
  return [k,w,K2]
 plan=split(U,8,{8,9},orig,'','r');assert seen==set(T);g=evalp(U,8,{8,9},plan);assert g[0]==sum(s['lo'] for s in stats.values())
 (out/(side+'.plan.json')).write_text(json.dumps(plan,separators=(',',':'))+'\n');(out/(side+'.envelope.json')).write_text(json.dumps(dict(stats),sort_keys=True)+'\n')
 print(side,g,'11:',stats['11'])
