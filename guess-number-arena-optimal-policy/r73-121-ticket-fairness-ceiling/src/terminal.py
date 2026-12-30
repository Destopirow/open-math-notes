from entry import *
from fractions import Fraction as F
import subprocess as sp
D=read('inputs/frontier.json');T=D['names'];masks=[tuple(map(int,l.split()))for l in Path('cert/terminal.face').read_text().splitlines()]
V=[[2*(t>>j&1)+(o>>j&1)for j in range(19)]for t,o in masks];m=len(V);assert m==24
# Probabilities scaled by 121: sum x=121, and every named payoff exactly 100.
M=[[F(1)]*m+[F(121)]]+[[F(v[j])for v in V]+[F(100)]for j in range(19)]
pivot=[];r=0
for col in range(m):
 k=next((k for k in range(r,len(M))if M[k][col]),None)
 if k is None:continue
 M[r],M[k]=M[k],M[r];z=M[r][col];M[r]=[x/z for x in M[r]]
 for k in range(len(M)):
  if k!=r and M[k][col]:
   z=M[k][col];M[k]=[a-z*b for a,b in zip(M[k],M[r])]
 pivot.append(col);r+=1
free=sorted(set(range(m))-set(pivot));assert len(pivot)==19 and len(free)==5 and all(not any(x)for x in M[r:])
A=[[F(0)]*6 for _ in range(m)]
for j,f in enumerate(free):A[f][j+1]=1
for k,j in enumerate(pivot):A[j]=[M[k][-1]]+[-M[k][f]for f in free]
assert all(F(x).denominator==1 for a in A for x in a)
# Verify chart identities symbolically, independently of elimination directions.
for i in range(6):
 assert sum(a[i]for a in A)==(121 if i==0 else 0)
 for j in range(19):assert sum(a[i]*v[j]for a,v in zip(A,V))==(100 if i==0 else 0)
Path('work/chart').write_text('\n'.join(' '.join(str(int(x))for x in z)for z in A)+'\n')
print('rank',r,'free profiles',free,'identically zero',[j for j,z in enumerate(A)if not any(z)])
P=sp.run(['work/vertices'],text=True,capture_output=True,check=True);print(P.stderr.strip());rows=[list(map(int,l.split()))for l in P.stdout.splitlines()]
best=1000;win=[];allind=Counter()
for a in rows:
 den,*x=a;assert den>0 and min(x)>=0 and sum(x)==121*den and all(sum(y*v[j]for y,v in zip(x,V))==100*den for j in range(19))
 n=sum(z>0 for z in x);allind[n]+=1
 if n<best:best=n;win=[]
 if n==best:win.append(a)
print('vertex support histogram',sorted(allind.items()),'minimum distinct physical profiles',best)
a=min(win,key=lambda a:(a[0],a));den,*x=a
print('minimum-support counts by profile',den,x)
# Closing the floor forces positive dual weighted average, hence every named coordinate 100/121.
assert min(map(F,D['maxmin']['d']))>0
point=D['points'][-1];tickets=[F(row[0])*121 for row in point['primal']]
assert all(z.denominator==1 for z in tickets) and sum(tickets)==121
print('least equally likely tickets',121,'exhibited profile support',len(tickets),'minimum-support vertex ticket denominator',math.lcm(*(F(y,121*den).denominator for y in x)))
trees=[l.split(' ',2)for l in Path('work/terminal-trees').read_text().splitlines()]
assert len(trees)==m
for (s,t,tree),(aa,bb),vv in zip(trees,masks,V):
 assert (int(s),int(t))==(aa,bb);pay=deploy(json.loads(tree),T,3,{4,6,7,8,9});assert [pay[z] for z in T]==vv and min(vv)>=0
mix=[(F(y,121*den),json.loads(row[2]))for y,row in zip(x,trees)if y>0]
assert len(mix)==best and sum(z for z,_ in mix)==1
Path('cert/min-support.json').write_text(json.dumps([[str(a),t]for a,t in mix],separators=(',',':'))+'\n')
print('all terminal profiles physically replayed',len(trees),'minimum-support mixture certified',len(mix))

