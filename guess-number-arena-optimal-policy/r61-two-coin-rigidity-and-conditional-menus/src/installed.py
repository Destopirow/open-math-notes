from setup import *
roles={};fixed=collections.defaultdict(int);O=[]
def walk(C,P,b,M,tag,path):
 W=sum(map(wt,C));old=evalp(C,b,M,P)[0]
 if b<=3:
  if old>=max(evalp(C,b,M,None)[0],(b-1)*W) or b<=1:fixed[tag]+=old;return
  k,q=P[:2]if P else [129,'00'];name=tag+':'+'.'.join(map(str,path))
  roles[name]=[tag,b,sorted(M),len(C),old,W];O.append(f'{name} {b} {sum(1<<w for w in M)} {old} {k} {q} {len(C)} '+' '.join(C));return
 if P is None:fixed[tag]+=old;return
 k,q,ch=P;g=grp(C,k,q);mp={obs(k,q,t):p for t,p in ch}
 for j,(y,T)in enumerate(g.items()):walk(T,mp.get(y),b-1-(len(q)in M),M|{len(q)},tag,path+[j])

for s in 'AB':
 P=json.load(open(d/'cert'/f'{s}.candidate.json'))
 C,_,b,M=state(s,[]);k,q,ch=P;h=grp(C,k,q);mp={obs(k,q,t):v for t,v in ch}
 for i in (4,6,7):
  y,z=list(h.items())[i];walk(z,mp.get(y),b-1-(len(q)in M),M|{len(q)},s+str(i),[])
print('installed release',len(O),max(x[3] for x in roles.values()),collections.Counter((a[1],max(set(range(1,10))-set(a[2])))for a in roles.values()),collections.Counter((a[0],len(set(range(1,10))-set(a[2]))) for a in roles.values()))
(d/'inputs/installed.jobs').write_text('\n'.join(O)+'\n');(d/'inputs/installed.json').write_text(json.dumps({'roles':roles,'fixed':fixed},sort_keys=True,separators=(',',':'))+'\n')
