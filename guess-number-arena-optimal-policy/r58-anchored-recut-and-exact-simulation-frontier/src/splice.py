from rules import *
import hashlib
d=Path(__file__).resolve().parents[1];w=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(exist_ok=True)
a=json.load(open(d/'inputs/accepted.json'));tail={int(i):x for i,x in a['B_recut_tails'].items()}
Y=names();report={}
bns=next(row.split()[7:] for row in (w/'B.parents').read_text().splitlines() if row.startswith('r.4.1 '));bg=collections.defaultdict(list)
for t in bns:bg[obs(131,'6082',t)].append(t)
def tr(P,S):
 if not P:return
 k,q,ch=P;return [k,q.translate(S),[[t.translate(S),tr(p,S)] for t,p in ch]]
for s,qg in [('A','80655437'),('B','80655431')]:
 C=[t for t in Y if obs(132,qg,t)==(1,2)];P=json.load(open(d/'inputs'/(s+'.best.json')));post={};splits={}
 def walk(C,p,b,M,ad):
  if not p:return None
  k,q,ch=p;h=collections.defaultdict(list)
  for t in C:h[obs(k,q,t)].append(t)
  S={obs(k,q,t):z for t,z in ch};new=None
  if ad=='r.4.0':
   new=a['B375'][1] if s=='B' else p
  if ad=='r.4.1':
   assert k==130 and q==('6081' if s=='A' else '6082');g=collections.defaultdict(list)
   for t in C:g[obs(131,q,t)].append(t)
   new=[131,q,[]];tot=[]
   for j,(y,ts) in enumerate(sorted(g.items())):
    if j<3:
     assert sorted(ts)==sorted(h[y]);z=S.get(y)
    else:
     phi=str.maketrans('127','712' if s=='A' else '127');rb=dict(sorted(bg.items()))[y]
     assert all(len(t)==9 for t in ts) and set(ts)=={t.translate(phi) for t in rb}
     v,src=tail[j];z=tr(src,phi);assert evalp(ts,5,{4,6,7,8,9},z)[0]==v
    vals=evalp(ts,5,{4,6,7,8,9},z);tot.append([list(y),len(ts),vals]); 
    if z:new[2].append([min(ts),z])
   splits[ad]=tot
  if new:
   before=evalp(C,b,M,p);after=evalp(C,b,M,new);assert after[0]>=before[0];post[ad]=[before,after];return new
  children=[]
  for j,(y,g) in enumerate(sorted(h.items())):
   z=walk(g,S.get(y),b-1-(len(q) in M),M|{len(q)},ad+'.'+str(j))
   if z:children.append([min(g),z])
  return [k,q,children]
 A=walk(C,P,8,{8,9},'r');old=evalp(C,8,{8,9},P);new=evalp(C,8,{8,9},A);assert new[0]-old[0]==sum(y[0]-x[0] for x,y in post.values());(out/(s+'.hull.json')).write_text(json.dumps(A,separators=(',',':'))+'\n');report[s]={'old':old,'new':new,'parents':post,'recut':splits['r.4.1']};print(s,old,new,post)
(out/'updates.json').write_text(json.dumps(report,sort_keys=True)+'\n')
