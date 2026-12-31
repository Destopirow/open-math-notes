import json,itertools,math,sys,functools
from pathlib import Path as P
from collections import defaultdict,Counter
sys.path.insert(0,'prior86/src')
from importlib.util import spec_from_file_location,module_from_spec
sp=spec_from_file_location('board',P('prior86/src/site.py'));z=module_from_spec(sp);sp.loader.exec_module(z)
G=z.makeboard();H=z.split('G 4860 2',G)[(0,1)];rf='R 25046'
E=[(H[i],H[j]) for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
sig=lambda t:(z.lab('G 4860 2',t),z.lab(rf,t) if t in H else ())
def pure(xs):return len(set(map(sig,xs)))==1 and not any(a in xs and b in xs for a,b in E)
def decode(xs,tr):
 if tr is None:assert len(xs)==1;return ['S '+xs[0]]
 if tr[0]=='guess':return ['S '+tr[1]]
 k,q,tt=tr;cmd=z.act(k,q);ds=z.split(cmd,xs);ch={z.lab(cmd,t):sub for t,sub in tt}
 return [cmd,[[list(l),decode(g,ch.get(l))]for l,g in sorted(ds.items())]]
def walk(xs,tr,b,used):
 if len(tr)==1:
  assert pure(xs) and tr[0].startswith('S ') and tr[0][2:] in xs
  return {t:(0,b if tr[0][2:]==t else -1)for t in xs}
 q,sub=tr;dd={tuple(l):s for l,s in sub};d=z.split(q,xs);assert len(dd)==len(sub) and dd.keys()==d.keys()
 width=len(q.split()[1]);f=1+(width in used);assert b>=f;charge=f*(not pure(xs))
 return {t:(c+charge,v)for l,g in d.items()for t,(c,v)in walk(g,dd[l],b-f,used|{width}).items()}
def metrics(m):return sum(z.w(t)*c for t,(c,v)in m.items()),sum(v>0 for t,(c,v) in m.items()),sum(z.w(t)*v for t,(c,v)in m.items())
if __name__=='__main__':
 for f in sorted(P('p75/cert').glob('*.json')):
  p=decode(H,json.loads(f.read_text()));print(f.name,metrics(walk(H,p,5,{4,6,7,8,9})),[metrics(walk(g,dict((tuple(l),s) for l,s in p[1])[i],4,{4,6,7,8,9,len(p[0].split()[1])})) for i,g in z.split(p[0],H).items()])
