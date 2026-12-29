from rules import *
d=Path(__file__).resolve().parents[1];jobs=[];roles={}
# Check compact additive red codes on every successful directed-edge mask, 1..9.
sc=[0,0,1,5,12,20,26,28,9,16]
for w in range(1,10):
 tab={}
 for z in range(1<<(w-1)):
  s=''.join(str(z>>j&1)for j in range(w-1));v=tuple(sorted(len(x)+1 for x in s.split('0')if x));key=sum(sc[i]for i in v);assert tab.setdefault(key,v)==v
for typ in ('installed','release'):
 records=json.load(open(d/'cert'/(typ+'.json')))
 for line in open(d/'inputs'/(typ+'.jobs')):
  ad,b,mask,old,k,q,n,*T=line.split();b,n=int(b),int(n);tag=ad.partition(':')[0]
  R=records[tag]['roles'][ad] if typ=='release' else records[ad[0]]['regions'][tag][-1][ad]
  low,up=R[-2:]
  if low==up:continue
  assert n==len(T) and b==3
  Y=len(set(''.join(sorted(t))for t in T));L=1+max(max(len(x),len(y))-obs(138,x,y) for x in T for y in T);h=sum(wt(t)==2 for t in T)
  u=lambda a:min(n+h,a+h-int(n>a));assert max(u(Y),u(L))<=low
  roles[ad]=[typ,n,h,Y,L,u(Y),u(L),low];jobs.append(' '.join([ad,str(b),mask,str(low),k,q,str(n),*T]))
(d/'inputs/gaps.jobs').write_text('\n'.join(jobs)+'\n');(d/'cert/gaps.json').write_text(json.dumps(roles,sort_keys=True,separators=(',',':'))+'\n')
