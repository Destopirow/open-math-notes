from setup import *
import hashlib
f=json.load(open(d/'inputs/release.json'));roles=f['roles'];samples={}
for fn in sorted((d/'work').glob('*.end')):
 for line in open(fn):
  ad,n,old,low,up,fresh,paid,pol=line.split(' ',7)
  samples[ad]=[*map(int,(n,old,low,up,fresh,paid)),json.loads(pol)]
assert set(samples)==set(roles);out={}
def trace(T,b,M,P):
 if P is None:
  u=min(T,key=lambda x:(-wt(x),x));v=(b+1)*wt(u)-sum(map(wt,T))
  return [(t,wt(t),(b if t==u else -1) if v>0 else 0)for t in T]
 k,q,ch=P;g=grp(T,k,q);mp={obs(k,q,t):p for t,p in ch}
 return [el for y,Z in g.items() for el in trace(Z,b-1-(len(q)in M),M|{len(q)},mp.get(y))]
for tag,constant in f['fixed'].items():
 addr=json.load(open(d/'cert'/(tag+'.json')))['parent'];T,_,b,M=state('B',addr);p=json.load(open(d/'cert'/(tag+'.trained.json')));rg={};fixed=[0]
 def run(C,p,b,M,path):
  old=evalp(C,b,M,p)[0];name=tag+':'+'.'.join(map(str,path))
  if b<=3:
   W=sum(map(wt,C))
   if name in samples:
    n,o,lo,up,fr,paid,q=samples[name]
    assert len(C)==n and o==old and roles[name]==[tag,b,sorted(M),n,old,W]
    assert evalp(C,b,M,q)[0]==lo and lo==max(fr,paid) and up==(lo if b==2 else max(lo,W)) and up>=max(lo,old)
    lower=max(lo,old);rg[name]=[n,b,sorted(M),W,old,fr,paid,lower,up]
    return lower,up,(q if lo>old else p)
   assert b<=1 or old>=max(evalp(C,b,M,None)[0],(b-1)*W)
  if p is None or b<=3:
   fixed[0]+=old;return old,old,p
  k,q,ch=p;g=grp(C,k,q);mp={obs(k,q,t):v for t,v in ch};l=u=0;c=[]
  for j,(y,Z)in enumerate(g.items()):
   lv,uv,s=run(Z,mp.get(y),b-1-(len(q)in M),M|{len(q)},path+[j]);l+=lv;u+=uv
   if s:c.append([Z[0],s])
  return l,u,[k,q,c]
 lo,up,P=run(T,p,b,M,[]);before=evalp(T,b,M,p)[0];after=evalp(T,b,M,P);assert after[0]==lo and fixed[0]==constant
 rows=sorted(trace(T,b,M,P));assert sum(w*v for t,w,v in rows)==lo
 h=hashlib.sha256(''.join(f'{t} {w} {v}\n' for t,w,v in rows).encode()).hexdigest()
 accounted=[lo,up,sum(x[-1]!=x[-2]for x in rg.values()),max(x[-1]-x[-2]for x in rg.values())]
 print(tag,'n',len(T),'before',before,'after',accounted,'fixed',constant)
 out[tag]={'fixed':constant,'before':before,'released':after,'upper':up,'ledger':h,'roles':rg}
 (d/'cert'/(tag+'.released.json')).write_text(json.dumps(P,separators=(',',':'))+'\n')
(d/'cert/release.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
