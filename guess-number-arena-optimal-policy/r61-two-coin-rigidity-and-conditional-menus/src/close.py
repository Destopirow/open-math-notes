from setup import *
import hashlib
D=d/'cert'; W=d/'work';gaps=json.load(open(D/'gaps.json'))
allrows=collections.defaultdict(dict);rawjobs={}
for line in open(d/'inputs/gaps.jobs'):
 ad,b,m,v,k,q,n,*T=line.split();rawjobs[ad]=[int(m),T]
for f in list(W.glob('gap-*.G'))+list(W.glob('gap-*.R')):
 for line in open(f):
  ad,km,w,v,k,q,joins=line.split();w,v,k,joins=map(int,(w,v,k,joins));assert not (km,w)in allrows[ad]
  allrows[ad][km,w]=[v,k,q,joins]
sol={}
for ad,role in gaps.items():
 m,T=rawjobs[ad];old=role[-1];rows=allrows[ad];assert set(rows)=={(mode,w)for mode in 'GR'for w in range(1,10) if m>>w&1}
 best=old;pol=None
 for (mode,w),(v,k,q,j) in sorted(rows.items()):
  if k!=-1:
   assert m>>len(q)&1 and evalp(T,3,{i for i in range(1,10)if m>>i&1},[k,q,[]])[0]==v
  if v>best:best=v;pol=[k,q,[]]
 sol[ad]=[old,best,pol,[[mode,w,*a]for (mode,w),a in sorted(rows.items())]]
def save(name,x):(D/name).write_text(json.dumps(x,sort_keys=True,separators=(',',':'))+'\n')
save('paid.json',sol)
def replace(tag,T,b,M,p,path):
 ad=tag+':'+'.'.join(map(str,path))
 if ad in sol:
  old,best,pol,_=sol[ad];assert evalp(T,b,M,p)[0]==old;return pol if pol else p
 if p is None or b<=3:return p
 k,q,ch=p;mp={obs(k,q,t):v for t,v in ch};z=[]
 for i,(y,S) in enumerate(grp(T,k,q).items()):
  nxt=replace(tag,S,b-1-(len(q)in M),M|{len(q)},mp.get(y),path+[i])
  if nxt:z.append([S[0],nxt])
 return [k,q,z]
def signed(T,b,M,p):
 if not p:
  g=min(T,key=lambda t:(-wt(t),t));ok=(b+1)*wt(g)>sum(map(wt,T))
  return {t:(b if t==g else -1)if ok else 0 for t in T}
 k,q,ch=p;h=grp(T,k,q);mp={obs(k,q,t):v for t,v in ch};return {t:r for y,S in h.items()for t,r in signed(S,b-1-(len(q)in M),M|{len(q)},mp.get(y)).items()}
def dig(T,s):return hashlib.sha256(''.join(f'{t} {wt(t)} {s[t]}\n'for t in sorted(T)).encode()).hexdigest()
def receipt(T,b,M,old,p):
 v=evalp(T,b,M,p);a=signed(T,b,M,old);s=signed(T,b,M,p);o=evalp(T,b,M,old)
 ch=[[t,wt(t),a[t],s[t]]for t in sorted(T)if a[t]!=s[t]];assert sum(wt(t)*s[t]for t in T)==v[0] and sum(w*(y-x)for t,w,x,y in ch)==v[0]-o[0]
 return {'before':o,'native':v,'old_ledger':dig(T,a),'ledger':dig(T,s),'changed':ch}
book={};ri=json.load(open(D/'release.json'));ii=json.load(open(D/'installed.json'))
for tag,R in ri.items():
 ad=json.load(open(D/(tag+'.json')))['parent'];T,p,b,M=state('B',ad);source=json.load(open(D/(tag+'.released.json')));f=replace(tag,T,b,M,source,[]);v=receipt(T,b,M,p,f);delta=sum(x[1]-x[0]for a,x in sol.items()if a.startswith(tag+':'));assert v['native'][0]==R['released'][0]+delta
 v['fixed_above_three_optimum']=v['native'][0];book[tag]=v;save(tag+'.closed.json',f);print(tag,v['native'])
for side in 'AB':
 T,p,b,M=state(side,[]);source=json.load(open(D/f'{side}.final.json'));k,q,ch=source;h=grp(T,k,q);mp={obs(k,q,t):v for t,v in ch};z=[];reg={}
 for i,(y,S)in enumerate(h.items()):
  nex=mp.get(y);bb=b-1-(len(q)in M);mm=M|{len(q)}
  if i in (4,6,7):
   tag=side+str(i);nex=replace(tag,S,bb,mm,nex,[]);tr=ii[side]['regions'][tag];delta=sum(x[1]-x[0]for a,x in sol.items()if a.startswith(tag+':'));v=evalp(S,bb,mm,nex)[0];assert v==tr[1]+delta;reg[tag]=v
   if i==4:
    k2,q2,c2=nex;g2=grp(S,k2,q2);mp2={obs(k2,q2,t):t2 for t,t2 in c2}
    for j,(r,C)in enumerate(g2.items()):
     if j<=1:reg[tag+'.'+str(j)]=evalp(C,bb-1-(len(q2)in mm),mm|{len(q2)},mp2.get(r))[0]
  if nex:z.append([S[0],nex])
 f=[k,q,z];v=receipt(T,b,M,p,f);v['whole_region_scores']=reg;book[side]=v;save(side+'.deploy.json',f);print(side,v['native'],reg,len(v['changed']))
save('closed.json',book)
