from plan import *
rows=Path('cert/alias.log').read_text().splitlines();plans,samp=build();assert len(rows)==len(samp)
alts=defaultdict(list);avg=Counter();rem=defaultdict(set)
def ad(row):
 k,q=row.split(':');return int(k),q
for i,(c,parts,qs) in enumerate(samp):
 rr=rows[i].split();assert int(rr[0])==i;ds=list(map(ad,rr[1:]));avg[len(ds)]+=1;assert len({len(q)for k,q in ds})==len(ds)
 for k,q in ds:assert sorted(tuple(sorted(x))for x in split(c,k,q).values())==parts
 for k,q in ds:alts[c].append((k,q,parts))
 if len(c)<=20:rem[c].add(len(parts))
print('distinct inventories',sorted(avg.items()),'shapes',len(samp),'true boards',len(alts))
# original incumbent is included by width even when its spelling was exchanged
def solve_all(aa):
 seq={};name=[];acts=[]
 def idx(c):
  if c not in seq:seq[c]=len(name);name.append(c);acts.append([])
  return seq[c]
 for c,ls in aa.items():
  i=idx(c)
  for k,q,parts in ls:acts[i].append((k,q,tuple(idx(x)for x in parts)))
 root=idx(tuple(A));wtar=[[wt(t)for t in c]for c in name];mass=[sum(x)for x in wtar];wm=[max(x)for x in wtar];bad=-10000000
 @lru_cache(None)
 def dp(i,b,F,typ):
  g=(b+1)*wm[i]-mass[i];sg=max(0,g);n=len(name[i])
  if n==1:best=b*wm[i] if typ<1 or b>0 else bad
  elif typ==1 or (typ==0 and g>0):best=bad
  else:best=sg
  j=-1
  if n==1 or b<=0:return best,j
  for h,(k,q,part)in enumerate(acts[i]):
   bb=b-2+bool(F>>(len(q)-1)&1);f=F&~(1<<(len(q)-1))
   if bb<0:continue
   x=0
   for c in part:
    v=dp(c,bb,f,typ)[0]
    if v==bad:x=bad;break
    x+=v
   if x>best:best,j=x,h
  return best,j
 def tree(i,b,f,typ):
  v,h=dp(i,b,f,typ)
  if h==-1:return None
  k,q,part=acts[i][h];bb=b-2+bool(f>>(len(q)-1)&1);ff=f&~(1<<(len(q)-1));out=[]
  for c in part:
   sub=tree(c,bb,ff,typ)
   if sub is not None:out.append([name[c][0],sub])
  return [k,q,out]
 F=127
 for typ in (-1,0,1):
  val,_=dp(root,8,F,typ);t=tree(root,8,F,typ);z=deploy(t,A,8,U);v=meas(z);assert v[0]==val and min(z.values())>=typ
  Path('cert/A.'+str(typ)+'.json').write_text(json.dumps(t,separators=(',',':'))+'\n');print('root',typ,'score,pos,neg,zero',v,'sha',digest(z),flush=True)
 return dp,tree
if __name__=='__main__':solve_all(alts)
