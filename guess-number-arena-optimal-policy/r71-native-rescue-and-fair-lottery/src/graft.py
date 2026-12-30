from entry import *
from copy import deepcopy
A,T=entry();P=read('inputs/A.r70.json');D0=read('work/nodes.json');old=deploy(P,A,8,{8,9});assert meas(old)==[22060,7319,3,7]
def used(d):return {w for w in range(1,10)if not d['stock']&(1<<(w-1))}
def bind(p,route,rep):
 if not route:return deepcopy(rep)
 k,q,v=route[0];assert p[:2]==[k,q];v=tuple(v)if isinstance(v,list)else v
 for h in p[2]:
  if reply(k,q,h[0])==v:
   h[1]=bind(h[1],route[1:],rep);return p
 raise ValueError('path not represented')
menus=[]
for i,d in enumerate(D0):
 B=d['b'];U=used(d);N=d['names'];x=[('incumbent',d['old'],d['score'])]
 for line in Path('cert/r'+str(i)).read_text().splitlines():
  _,sl,lo,up,tr=line.split(' ',4);tr=json.loads(tr)
  if int(lo)<0:continue
  z=deploy(tr,N,B,U);assert meas(z)[0]==int(lo)
  if int(sl)>=0:assert all(p>=max(1,d['score'][t]-int(sl))for t,p in z.items())
  x.append((sl,tr,z))
 menus.append(x)
print('old',meas(old),digest(old))
for family,objective in [('native',lambda m:(m[0],m[1],-m[2])),('rescue',lambda m:(m[1],-m[2],m[0]))]:
 p=deepcopy(P);records=[];changed={}
 for i,(d,x) in enumerate(zip(D0,menus)):
  sl,tr,z=max(x,key=lambda e:objective(meas(e[2])));p=bind(p,d['path'],tr);records.append([i,sl,meas(z)]);changed.update(z)
 z=deploy(p,A,8,{8,9})
 assert all(z[t]==changed.get(t,old[t]) for t in A)
 print(family,meas(z),digest(z),records);Path(f'cert/A.{family}.json').write_text(json.dumps(p,separators=(',',':'))+'\n')
