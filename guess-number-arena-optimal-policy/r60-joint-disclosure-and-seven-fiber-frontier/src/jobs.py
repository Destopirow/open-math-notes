from setup import *
import hashlib
p=d/'work'
def write(f,s): (p/f).write_text(s)
def key(T):
 return 'n'+str(len(T))+'-'+hashlib.sha256(('\n'.join(T)+'\n').encode()).hexdigest()[:6]
def job(T):
 j=key(T)
 write(j+'.job',f"{j} 5 992 0 129 00 {len(T)} "+' '.join(T)+'\n')
 return j
C,raw,b,M=state('B',[4,0]); assert (len(C),b,M)==(375,6,{6,7,8,9})
old=grp(C,130,'4860');new=grp(C,131,'48205')
F={}; J={}
for name,k,q in [('neutral',130,'48601'),('mixed',131,'48205'),('other',131,'48405')]:
 h=grp(C,k,q); F[name]=[[y,job(t),len(t),sum(map(wt,t))] for y,t in h.items()]
for yo,ts in old.items():
 for yn,tt in new.items():
  a=sorted(set(ts)&set(tt))
  if a:J[str([yo,yn])]=job(a)
assert [sorted(v) for v in old.values()]==list(grp(C,130,'48601').values())
write('roles.json',json.dumps({'roots':F,'join':J},sort_keys=True)+'\n')
write('parent.txt','\n'.join(C)+'\n'); print(F,J)
