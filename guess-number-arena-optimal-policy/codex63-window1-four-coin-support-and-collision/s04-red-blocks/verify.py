"""Run with parent S03 files in same directory."""
from ceilings import *
def count_paths(C):
 edge={t[j:j+2] for t in C for j in range(len(t)-1)}
 v=[1]*10
 poly=[1]+[0]*9
 for l in range(2,10):
  v=[sum(v[int(i)] for i in D if i+j in edge) for j in D]
  N=sum(v)
  poly=[sum(poly[d-l*a]*math.comb(N+a-1,a) for a in range(d//l+1)) for d in range(10)]
 return sum(poly)
def signed(C,b,M):
 t=max(C,key=weight)
 if price(C,b)>0:
  return [t,price(C,b),{u:(b if u==t else -1)*weight(u) for u in C}]
 return ['zero',0,{u:0 for u in C}]
def value(C,a):
 return sum(price(B,1) for B in group(C,a).values())
def witness(z,q,score):
 C=z['C'];j=z['j'];B=('R',q,0)
 assert debit(4,z['M'],B)==(2,1008)
 out={};branches=[]
 for y,S in sorted(group(C,B).items()):
  a=max(menu(),key=lambda a:value(S,a)) if len(S)>1 else None
  if not a or price(S,2)>=value(S,a):
   d,pts,e=signed(S,2,1008);out.update(e)
   branches.append([y,S,'submit',d,pts])
  else:
   b,m=debit(2,1008,a);assert b==1
   detail=[]
   for u,T in sorted(group(S,a).items()):
    d,pts,e=signed(T,b,m);out.update(e);detail.append([u,T,d,pts])
   branches.append([y,S,a,detail])
 assert sorted(out)==sorted(C) and sum(out.values())==score
 return dict(j=j,site=z['site'],prefix=z['transcript'],first=B,score=score,branches=branches,gains=out)
def run(lines):
 data={z['j']:z for z in A};result=[];seen=set()
 for line in lines:
  row=line.split();j,old,r,n,k,p,e,m,x,fail,v=map(int,row[:-1]);q=row[-1]
  z=data[j];assert j not in seen;seen.add(j)
  assert count_paths(z['C'])==n and (37 if j==1896 else z['old'])==old
  assert fail==0 and x<=v
  if q!='-':result.append(witness(z,q,v))
  else:assert x<old
 print(json.dumps(result,separators=(',',':')))
if __name__=='__main__':run(open('red.txt'))
