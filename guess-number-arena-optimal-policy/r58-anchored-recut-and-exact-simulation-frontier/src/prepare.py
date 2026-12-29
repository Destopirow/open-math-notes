from rules import *
d=Path(__file__).resolve().parents[1];out=Path(sys.argv[1]);out.mkdir(exist_ok=True)
allC=names()
def go(C,p,b,M,addr,side):
 if not p or len(C)<=12:return
 k,w,ch=p;h=collections.defaultdict(list);p2={obs(k,w,t):s for t,s in ch}
 v=evalp(C,b,M,p)[0]
 with open(out/(side+'.nodes'),'a') as f:print(addr,b,sum(1<<w for w in M),v,k,w,len(C),*sorted(C),file=f)
 for t in C:h[obs(k,w,t)].append(t)
 for i,(r,sub) in enumerate(sorted(h.items())):go(sub,p2.get(r),b-1-(len(w) in M),M|{len(w)},addr+'.'+str(i),side)
for side,w in [('A','80655437'),('B','80655431')]:
 (out/(side+'.nodes')).write_text('');go(sorted(t for t in allC if obs(132,w,t)==(1,2)),json.load(open(d/'inputs'/(side+'.best.json'))),8,{8,9},'r',side)
