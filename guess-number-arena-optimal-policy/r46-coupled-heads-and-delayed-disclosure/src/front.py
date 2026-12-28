from pair import *
x=[Price(y)for y in ys];dbs=[];cards=[];Aopt=[131,152]
def cell(z,y,k):
 if k not in z.val:z.get(k)
 return z.val[k]
def pr(j,w,k):
 return cell(x[j],ys[j],(w,k))
def U(j,w,k):
 return min(Aopt[j],x[j].val.get((w,k),(0,caps[j][w,k]))[1])
def pareto(d):
 return sorted((k for k in d if not any(a!=k and a[0]>=k[0]and a[1]>=k[1]for a in d)),reverse=True)
def dominates(points,v):return any(a[0]>=v[0]and a[1]>=v[1]for a in points)
front={};seeds=[r for r in phys if r[0]==5 and r[3:]==(87041,1)]
assert len(seeds)==1
def note(r,v):
 global front
 if not dominates(front,v):
  front[v]=r;front={k:front[k]for k in pareto(front)}
for w,i,j,q,m in seeds:note(seeds[0],(pr(0,w,i)[0],pr(1,w,j)[0]))
assert (127,152)in front
a0=sorted(set((w,i)for w,i,j,q,m in phys if U(0,w,i)>127))
for k in a0:pr(0,*k)
r0=[r for r in phys if U(0,*r[:2])>127];print('A priced',len(a0),'pairs',len(r0),flush=True);r0.sort(key=lambda r:(U(0,r[0],r[1]),U(1,r[0],r[2])),reverse=True)
for r in r0:
 w,i,j,q,m=r;u=U(0,w,i),U(1,w,j)
 if dominates(front,u):continue
 a=pr(0,w,i);b=pr(1,w,j);note(r,(a[0],b[0]))
print('front',front,flush=True);gaps=[]
for r in phys:
 w,i,j,q,m=r;u=U(0,w,i),U(1,w,j)
 if not dominates(front,u):gaps.append((r,u))
print('gaps',len(gaps),gaps[:12],flush=True)
# All classes that may support a frontier vector: reprice endpoints, including equal-coordinate ties.
points=sorted(front,reverse=True);classes={pt:[]for pt in points};other=[]
for r in phys:
 w,i,j,q,m=r;u=U(0,w,i),U(1,w,j)
 if not any(u[0]>=p[0]and u[1]>=p[1] for p in points):continue
 a=pr(0,w,i);b=pr(1,w,j);l=a[0],b[0];u=U(0,w,i),U(1,w,j)
 for p in points:
  if l==p:classes[p].append(r)
  elif u[0]>=p[0]and u[1]>=p[1]:other.append([r,l,u,p])
print('ties',{p:len(v)for p,v in classes.items()},'unknown',len(other),other[:6],flush=True)
report={'native':Aopt,'initial':[127,152],'Aclasses':len(a0),'potentialPairs':len(r0),'front':[[list(p),front[p],classes[p]]for p in points],'gaps':gaps,'unknownties':other,'distinctPairs':len(phys)}
(D/'front.json').write_text(json.dumps(report,separators=(',',':'))+'\n')
for z in x:
 z.s.stdin.close();assert z.s.wait()==0;(D/f'front{z.y}.json').write_text(json.dumps([[*k,*v]for k,v in sorted(z.val.items())],separators=(',',':'))+'\n')
