"""Independent top paid-first cap, all masses 1/2, applied at balance six."""
import json
from pathlib import Path
D=Path('work')
def pp(id,spent,lower):
 T=[(t,int(h))for t,h in map(str.split,(D/(id+'.in')).read_text().splitlines())];n=len(T);m=sum(h for _,h in T);h=m-n
 if lower>4*m:return {'u':4*m,'mode':'balance'}
 def single(r):return m if r>=n else r-1+min(h,r-1)
 z=[]
 for ln in (D/(id+'.seed')).read_text().splitlines():
  w,k,_,rank,_,_,_,s,_=map(int,ln.split());v=[int(len({t[i:i+1]for t,_ in T})>1)for i in range(w)]
  gy=max((1+sum(v[:j]))*(1+sum(v[j:]))for j in range(1,w));yy=len({''.join(sorted(t))for t,_ in T});u=3*m+max(single(rank),s,single(gy),single(yy),single(w+1));z.append([w,yy,w+1,gy,rank,s,u])
 return {'u':max(3*m+spent,*[p[-1]for p in z]),'mode':'rank/seed','spentSingleton':spent,'long':z}
def readprice(p):
 lo,hi,cnt,tested,sg,tree=p.read_text().strip().split(' ',5)
 return int(lo),int(hi),int(sg),json.loads(tree)
def write(p,v):(D/p).write_text(json.dumps(v,separators=(',',':'))+'\n')
if __name__=='__main__':
 rows=[];ch=[]
 for r in [2,3,4]:
  k='t'+str(r);lo,hi,sg,p=readprice(D/(k+'.price'));u=pp(k,sg,lo);assert lo==hi and u['u']<=lo
  rep=(D/(k+'.in')).read_text().split()[0];rows.append([r,lo,hi,u]);ch.append([rep,p])
 write('special.json',dict(rows=rows,score=sum(r[1]for r in rows),tree=[138,'87041',ch]))
