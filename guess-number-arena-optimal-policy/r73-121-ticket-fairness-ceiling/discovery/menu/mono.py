from monoprep import *
from functools import lru_cache
roots,specs=get_specs();univ=roots[0][0];rank={t:i for i,t in enumerate(univ)};H=sum(1<<i for i,t in enumerate(univ)if wt(t)==2);mass=lambda m:m.bit_count()+(m&H).bit_count()
mask=lambda c:sum(1<<rank[t]for t in c)
acts=[];classes=[];logs=Path('work/mono.log').read_text().splitlines();assert len(logs)==len(specs)
nref=0;raw=0
for ix,(c,parts,qs)in enumerate(specs):
 orig={t:j for j,g in enumerate(parts)for t in g};classes.append([mask(g)for g in parts]);seen=set();ar=[]
 for tok in logs[ix].split()[1:]:
  k,q=tok.split(':');k=int(k);sub=sorted([tuple(sorted(x))for x in split(c,k,q).values()]);rr=[]
  for g in sub:
   j=orig[g[0]];assert all(orig[t]==j for t in g);rr.append((j,mask(g)))
  ky=len(q),tuple(rr)
  if ky in seen:continue
  seen.add(ky);ar.append((k,q,rr));raw+=1;nref+=len(sub)>len(parts)
 acts.append(ar)
print('refinement menu',len(specs),raw,nref,flush=True)
B=[];maps={}
def index(p):
 c,s,child=p;key=(s,tuple(index(y)for y in child))
 if key not in maps:maps[key]=len(B);B.append(key)
 return maps[key]
ii=[index(x)for x in roots];bad=-10000000
@lru_cache(None)
def go(i,m,b,f,mode):
 n=m.bit_count();mx=1+bool(m&H);W=mass(m)
 if n==1:return (b*W if mode<1 or b>0 else bad),-1
 v=(b+1)*mx-W;best=max(0,v)if mode==-1 or (mode==0 and v<=0)else bad;choice=-1
 if not b:return best,choice
 s,child=B[i];assert s>=0
 for j,h in enumerate(classes[s]):
  if h&m==m:
   vv=go(child[j],m,b,f,mode)[0]
   if vv>best:best,choice=vv,-2-j
   break
 ub=max(v,(b-1)*W)
 for j,(k,q,rr) in enumerate(acts[s]):
  if best>=ub:break
  bi=1<<(len(q)-1);bb=b-2+bool(f&bi);ff=f&~bi
  if bb<0 or (mode==1 and bb==0):continue
  total=0;cuts=[];upper=0
  for u,r in rr:
   g=r&m
   if g:
    cuts.append((u,g));aa=mass(g)
    if g.bit_count()==1:upper+=bb*aa
    else:upper+=max((bb+1)*(1+bool(g&H))-aa,(bb-1)*aa,0)
  if len(cuts)<=1 or upper<=best:continue
  for u,g in cuts:
   x=go(child[u],g,bb,ff,mode)[0]
   if x==bad:total=bad;break
   total+=x
  if total>best:best,choice=total,j
 return best,choice
def render(i,m,b,f,mode):
 v,j=go(i,m,b,f,mode);s,kids=B[i]
 if j==-1:return None
 if j<-1:return render(kids[-2-j],m,b,f,mode)
 k,q,rr=acts[s][j];bi=1<<(len(q)-1);bb=b-2+bool(f&bi);ff=f&~bi;rows=[]
 for u,r in rr:
  g=r&m
  if g:
   t=render(kids[u],g,bb,ff,mode)
   if t is not None:rows.append([univ[(g&-g).bit_length()-1],t])
 return [k,q,rows]
ALL=mask(univ);mm={}
for mode in (-1,0,1):
 scores=[go(i,ALL,6,31,mode)[0]for i in ii];winner=ii[scores.index(max(scores))];p=render(winner,ALL,6,31,mode);s=deploy(p,univ,6,{6,7,8,9});assert meas(s)[0]==max(scores)and min(s.values())>=mode
 print('true375',mode,scores,meas(s),digest(s),p[:2],go.cache_info(),flush=True)
 Path(f'work/mono-{mode}.json').write_text(json.dumps(p,separators=(',',':'))+'\n')

