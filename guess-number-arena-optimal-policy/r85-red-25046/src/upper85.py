from outer85 import *
from contextlib import redirect_stdout
import io
def run(m,discover):
 fr=Front(m);cr=Credit(fr);opf=f'cert/global85-{m}.json'
 if discover:
  dd=get(f'cert/outer-{m}.json')['d'];db={'price':dd,'cheap':{}}
 else:
  db=get(opf);dd=db['price']
 d=[F(dd.get(t,0))for t in C];assert min(d)>=0
 k=math.lcm(*[p.denominator for p in d]);u=[int((w[i]+v)*k)for i,v in enumerate(d)]
 scores={q:F(s)+sum(p*(x-1)for p,x in zip(d,v))for q,v,s in fr.oracle(d,onlypaid=True)}
 for q in sorted(fr.cheap):
  if q in ('G 040 1','G 140 1','G 14020 1','G 02080 2','L 162','L 758','R 25046','R 50462'):continue
  a=Model(m,only=q,price=u,prior=(fr,cr))
  with redirect_stdout(io.StringIO()):
   if discover:od,s=a.solve(False);db['cheap'][q]={k:v for k,v in od.items()if k in ('y','lam')}
   else:s=a.verify(db['cheap'][q])
  scores[q]=F(s,k)-sum(d)
 if discover:save(opf,db)
 best=max(scores.values());print('mode',m,'fixed price rootwise exact checked upper',best,'bindings',[q for q,v in scores.items()if v==best],'classes',len(scores),flush=True)
 for q,v in sorted(scores.items(),key=lambda v:-v[1])[:10]:print(q, str(v)if len(str(v))<100 else str(float(v))+' (rational)',flush=True)
 return best
if __name__=='__main__':run(int(sys.argv[1]),len(sys.argv)<3)
