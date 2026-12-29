from prep import *
D=json.load(open(d/'work/trainstates.json'));J=json.load(open(d/'work/gaps.json'));K=json.load(open(d/'work/choices.json'))
paid=collections.defaultdict(dict)
for f in ('G','R'):
 for line in (d/'cert'/('paid.'+f)).read_text().splitlines():
  ad,mode,w,v,k,q,joins=line.split();paid[ad][mode,int(w)]=[int(v),int(k),q,int(joins)]
def signed(T,b,M,p):
 if p is None:
  g=min(T,key=lambda x:(-wt(x),x));a=(b+1)*wt(g)>sum(map(wt,T));return {t:(b if t==g else -1)if a else 0 for t in T}
 k,q,ch=p;z={obs(k,q,t):qq for t,qq in ch};return {t:v for y,S in grp(T,k,q).items()for t,v in signed(S,b-1-(len(q)in M),M|{len(q)},z.get(y)).items()}
def rec(T,b,M,p0,p):
 a=signed(T,b,M,p0);z=signed(T,b,M,p);v=evalp(T,b,M,p);o=evalp(T,b,M,p0);assert set(a)==set(z)==set(T)
 u=[[t,wt(t),a[t],z[t]] for t in sorted(T)if z[t]!=a[t]]
 assert sum(w*(y-x) for t,w,x,y in u)==v[0]-o[0] and sum(wt(t)*z[t] for t in T)==v[0]
 import hashlib
 dg=lambda s:hashlib.sha256(''.join(f'{t} {wt(t)} {s[t]}\n'for t in sorted(T)).encode()).hexdigest()
 return {'old':o,'new':v,'deltas':u,'old_ledger':dg(a),'ledger':dg(z)}
out={};plans={}
for tag,(k,q) in K.items():
 T,old,b,M=D[tag];M=set(M);ch=[];score=0;case={}
 for ad,(rep,v,u,p,S,Y,L,uy,ul) in J.items():
  if not ad.startswith(tag+':'):continue
  assert sum(map(wt,S))==0 or u>=v
  if u>v:
   assert max(uy,ul)<=v and set(paid[ad])=={(f,w)for f in ('G','R')for w in M}
   for (f,w),(vv,kk,qq,j)in sorted(paid[ad].items()):
    if vv>v:v=vv;p=[kk,qq,[]];assert evalp(S,3,M,p)[0]==v
  if p:ch.append([rep,p])
  score+=v;case[ad]=[len(S),sum(map(wt,S)),v]
 plug=[k,q,ch];assert evalp(T,5,M,plug)[0]==score
 plans[tag]=plug;wr(d/'cert'/(tag+'.closed.json'),plug);out[tag]=rec(T,5,M,old,plug);out[tag]['complete_after_prescribed_first']=case;print(tag,out[tag]['old'][0],score)
def graft(T,p,path,repl):
 if not path:return repl
 k,q,ch=p;h=grp(T,k,q);pos=path[0];y,S=list(h.items())[pos];cc={obs(k,q,t):v for t,v in ch};cc[y]=graft(S,cc.get(y),path[1:],repl);return [k,q,[[S[0],cc[y]]for y,S in h.items()if cc.get(y)]]
for side in 'AB':
 C=grp(names(),132,{'A':'80655437','B':'80655431'}[side])[1,2];p=json.load(open(d/f'inputs/{side}.deploy.json'));p0=p
 for tag in (side+'_401',side+'_404'):
  if out[tag]['new'][0]>out[tag]['old'][0]:p=graft(C,p,list(map(int,tag.split('_')[1])),plans[tag])
 out[side]=rec(C,8,{8,9},p0,p);wr(d/f'cert/{side}.deploy.json',p);print(side,out[side]['old'][:],out[side]['new'][:],len(out[side]['deltas']))
C,p,T,v=base();sp=json.load(open(d/'inputs/split.json'));s0=sp
for i in [1,4]:sp=graft(T,sp,[i],plans['split'+str(i)])
out['split']=rec(T,6,{6,7,8,9},s0,sp);wr(d/'cert/split.deploy.json',sp);print('B375 split',out['split']['old'],out['split']['new'])
wr(d/'cert/native.json',out)
