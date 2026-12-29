from setup import *
def compile(p):
 if not p:return None
 k,q,ch=p;return k,q,{obs(k,q,t):compile(v) for t,v in ch}
def fit(T,p,b,M,contract=False):
 if p is None or b<1:return evalp(T,b,M,None)[0],None
 k,q,ch=p;fee=1+(len(q)in M)
 if b<fee:return evalp(T,b,M,None)[0],None
 h=grp(T,k,q)
 if contract and len(h)==1:
  y=next(iter(h));return fit(T,ch.get(y),b,M,True)
 z=0;cc=[]
 for y,V in h.items():
  v,P=fit(V,ch.get(y),b-fee,M|{len(q)},contract);z+=v
  if P:cc.append([V[0],P])
 r=[k,q,cc]
 if contract:
  v=evalp(T,b,M,None)[0]
  if v>z:return v,None
 return z,r
jobs=[];tags={}
def job(name,T,b,M,P):
 k,q=P[:2]if P else [129,'00'];v=evalp(T,b,M,P)[0];jobs.append(f'{name} {b} {sum(1<<w for w in M)} {v} {k} {q} {len(T)} '+' '.join(T));tags[name]=[b,sorted(M),v,T]
for tag,side,ad,probes in [('B375','B',[4,0],[(130,'4861'),(131,'4860'),(129,'48615')]),('B4','B',[4],[(131,'895264')]),('B6','B',[6],[(131,'603257')]),('B7','B',[7],[(130,'60845')])]:
 T,old,b,M=state(side,ad);k,q,ch=compile(old)
 for k1,q1 in probes:
  name=tag+'_'+str(k1)+'_'+q1; h=grp(T,k1,q1);r=b-1-(len(q1)in M);M2=M|{len(q1)}
  score=0;cc=[];frozen=0;sel=[]
  for i,(g,Z) in enumerate(h.items()):
   donors=[None,*ch.values()];xx=[fit(Z,p,r,M2,False)for p in donors];v,P=max(xx,key=lambda x:x[0]);frozen+=v;sel.append([g,xx.index((v,P)),v])
   xx=[fit(Z,p,r,M2,True)for p in [*donors,compile(old)]];v,P=max(xx,key=lambda x:x[0])
   if tag!='B375':
    alt=json.load(open(d/'cert'/f'{tag}.alt.json'));assert alt[:2]==[k1,q1];subs={obs(k1,q1,t):s for t,s in alt[2]};pa=subs.get(g);va=evalp(Z,r,M2,pa)[0]
    if va>v:v,P=va,pa
   score+=v
   if P:cc.append([Z[0],P])
   job(name+'-'+str(i),Z,r,M2,P)
  op=[k1,q1,cc];assert evalp(T,b,M,op)[0]==score
  (d/'cert'/(name+'.json')).write_text(json.dumps({'parent':ad,'early':score,'frozen':frozen,'selection':sel,'policy':op},separators=(',',':'))+'\n');print(name,score,frozen,flush=True)
(d/'inputs/physical.jobs').write_text('\n'.join(jobs)+'\n');(d/'inputs/physical.roles.json').write_text(json.dumps(tags,separators=(',',':'))+'\n')
