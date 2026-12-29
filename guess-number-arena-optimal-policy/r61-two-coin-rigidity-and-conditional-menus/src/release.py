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
for tag in ['B375_130_4861','B375_131_4860','B375_129_48615','B4_131_895264','B6_131_603257','B7_130_60845']:
 ad=json.load(open(d/'cert'/(tag+'.json')))['parent'];C,P,b,M=state('B',ad);p=json.load(open(d/'cert'/(tag+'.trained.json')));walk(C,p,b,M,tag,[])
print('release',len(O),max(x[3]for x in roles.values()),{s:[sum(t[4]for t in roles.values()if t[0]==s)+fixed[s],fixed[s],sum(t[0]==s for t in roles.values())]for s in fixed});(d/'inputs/release.jobs').write_text('\n'.join(O)+'\n');(d/'inputs/release.json').write_text(json.dumps({'roles':roles,'fixed':fixed},sort_keys=True,separators=(',',':'))+'\n')
