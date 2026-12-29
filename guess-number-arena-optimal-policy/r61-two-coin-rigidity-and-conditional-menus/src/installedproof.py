from setup import *
import hashlib
roles0=json.load(open(d/'inputs/installed.json'));roles=roles0['roles'];samples={}
for f in sorted((d/'work').glob('*.iend')):
 for line in open(f):
  ad,n,old,low,up,fr,pp,p=line.split(' ',7);samples[ad]=[*map(int,(n,old,low,up,fr,pp)),json.loads(p)]
assert set(samples)==set(roles);D=d/'cert'
def trace(C,b,M,P):
 if not P:
  g=min(C,key=lambda t:(-wt(t),t));s=(b+1)*wt(g)-sum(map(wt,C))
  return {t: ((b if t==g else -1) if s>0 else 0)for t in C}
 k,q,ch=P;h=grp(C,k,q);cs={obs(k,q,t):p for t,p in ch};return {t:v for y,Z in h.items()for t,v in trace(Z,b-1-(len(q)in M),M|{len(q)},cs.get(y)).items()}
def dump(name,obj):(D/name).write_text(json.dumps(obj,sort_keys=True,separators=(',',':'))+'\n')
book={}
for side in 'AB':
 C,inc,b,M=state(side,[]);P=json.load(open(D/f'{side}.candidate.json'));k,q,ch=P;mp={obs(k,q,t):v for t,v in ch};cc=[];res={}
 for i,(y,T)in enumerate(grp(C,k,q).items()):
  pp=mp.get(y);bb=b-1-(len(q)in M);mm=M|{len(q)}
  if i in (4,6,7):
   tag=side+str(i);receipt={};fixed=[0];
   def walk(T,b,M,p,path):
    old=evalp(T,b,M,p)[0];name=tag+':'+'.'.join(map(str,path));W=sum(map(wt,T))
    if name in samples:
     n,o,low,up,fr,paid,pol=samples[name];assert b in (2,3) and roles[name]==[tag,b,sorted(M),len(T),old,W] and n==len(T) and o==old and evalp(T,b,M,pol)[0]==low and low==max(fr,paid) and up==(low if b==2 else max(low,W)) and old<=up
     receipt[name]=[n,b,sorted(M),W,old,fr,paid,max(low,old),up]
     return max(low,old),up,pol if low>old else p
    if p is None or b<=3:
     if b<=3:assert b<=1 or old>=max(evalp(T,b,M,None)[0],(b-1)*W)
     fixed[0]+=old;return old,old,p
    k,q,ch=p;h=grp(T,k,q);mp={obs(k,q,t):v for t,v in ch};cc=[];lo=up=0
    for j,(r,Z)in enumerate(h.items()):
     l,u,pol=walk(Z,b-1-(len(q)in M),M|{len(q)},mp.get(r),path+[j]);lo+=l;up+=u
     if pol:cc.append([Z[0],pol])
    return lo,up,[k,q,cc]
   old=evalp(T,bb,mm,pp)[0];lo,up,pp=walk(T,bb,mm,pp,[]);assert lo==evalp(T,bb,mm,pp)[0] and fixed[0]==roles0['fixed'][tag]
   res[tag]=[old,lo,up,fixed[0],receipt];print(side,i,old,lo,up)
  if pp:cc.append([T[0],pp])
 pol=[k,q,cc];a=trace(C,b,M,inc);s=trace(C,b,M,pol);z=evalp(C,b,M,pol);assert sum(wt(t)*v for t,v in s.items())==z[0]
 def dig(x):return hashlib.sha256(''.join(f'{t} {wt(t)} {x[t]}\n'for t in sorted(x)).encode()).hexdigest()
 changed=[[t,wt(t),a[t],s[t]]for t in sorted(C)if a[t]!=s[t]];assert sum(w*(u-v)for t,w,v,u in changed)==z[0]-evalp(C,b,M,inc)[0]
 dump(f'{side}.final.json',pol);book[side]={'baseline':evalp(C,b,M,inc),'retuned':evalp(C,b,M,P),'final':z,'from_digest':dig(a),'to_digest':dig(s),'changed':changed,'regions':res};print(side,z,'changed',len(changed))
dump('installed.json',book)
