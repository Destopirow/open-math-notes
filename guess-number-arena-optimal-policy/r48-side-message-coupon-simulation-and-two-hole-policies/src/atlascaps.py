from pathlib import Path
import json
D=Path('work')
# First paid query at b=6 leaves only 4; nonsingleton b=4 is worth at most 3 times its mass (weights 1 or 2).
# Thus paid <= 3m + max singleton mass. Physical length<=9 red: <=30 profiles; Y,L and green separately below.
def ranked(n,m,r):return m if n<=r else min(m,r-1+min(m-n,r-1))
def caps(g):
 n=g['n'];m=g['m'];i=g['id']
 if n==1:return (6*m,6*m,0)
 capfile=D/(i+'.cap'); brute=4*m+ranked(n,m,16);
 if capfile.exists() and capfile.stat().st_size:brute=min(brute,int(capfile.read_text().splitlines()[-1].split()[1]))
 fn=D/(i+'.local'); T=[line.split()[0] for line in (D/(i+'.in')).read_text().splitlines()]
 if n>63:
  # all fresh lengths <=6. Green at most 16 possible answers, red <=11, yellow and LCS <=7.
  return (0,brute,4*m)
 if not fn.exists()or not fn.stat().st_size:return(0,brute,4*m)
 lo,hi,_,_,spent,_=fn.read_text().split(' ',5);lo=int(lo);hi=int(hi);spent=int(spent)
 yy=len(set(''.join(sorted(t))for t in T));r=0
 for w in [7,8,9]:
  v=[int(len({t[j:j+1] for t in T})>1)for j in range(w)]
  gy=max((1+sum(v[:j]))*(1+sum(v[j:]))for j in range(1,w))
  # no generic cap smaller than r_red=30 at w9 without the seed scan
  r=max(r,yy,w+1,gy,{7:15,8:22,9:30}[w])
 pu=3*m+max(spent,ranked(n,m,r))
 seed=D/(i+'.seed')
 if seed.exists() and seed.stat().st_size:
  extra=0
  for line in seed.read_text().splitlines():
   w,k,_,rank,_,_,_,sg,_=map(int,line.split())
   v=[int(len({t[j:j+1] for t in T})>1)for j in range(w)]
   gy=max((1+sum(v[:j]))*(1+sum(v[j:]))for j in range(1,w));extra=max(extra,sg,ranked(n,m,max(rank,gy,yy,w+1)))
  pu=3*m+max(spent,extra)
 return lo,min(brute,max(hi,pu)),pu
def measure():
 p=json.load(open(D/'atlas-groups.json'))
 a=[]
 for x in p:
  gs=[caps(g)for g in x['groups']];a.append(dict(y=x['y'],q=x['q'],heads=x['heads'],lo=sum(v[0]for v in gs),hi=sum(v[1]for v in gs),width=sum(v[1]-v[0]for v in gs),gaps=[(g['n'],g['m'],g['id'],z)for g,z in zip(x['groups'],gs)if z[0]!=z[1]]))
 return a
if __name__=='__main__':
 a=measure()
 for y in [22,12]:
  arr=[x for x in a if x['y']==y];lo=max(x['lo']for x in arr);print(y,'BEST',lo,'maxupper',max(x['hi']for x in arr),'top uppers:')
  for x in sorted(arr,key=lambda x:-x['hi'])[:10]:print(x['q'],x['lo'],x['hi'],x['gaps'][:3])
