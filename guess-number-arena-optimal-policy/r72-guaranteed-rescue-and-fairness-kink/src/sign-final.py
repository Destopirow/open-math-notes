from refineprep import *
from fractions import Fraction as Fr
old,p0,c,b,u,ss=batch();p=deepcopy(p0);Z=deploy(R,A,8,U);z0=deploy(p,c,b,u);changed={};imps=[]
for l in Path('cert/refine.log').read_text().splitlines():
 i,oldv,newv,t=l.split(' ',3);i,oldv,newv=map(int,(i,oldv,newv));t=json.loads(t);pp,C,B,uu,path=ss[i];before=deploy(pp,C,B,uu);assert meas(before)[0]==oldv and min(before.values())>=1
 if oldv>=newv:continue
 after=deploy(t,C,B,uu);assert min(after.values())>=1 and meas(after)[0]==newv and not(set(after)&set(changed));changed.update(after);imps.append((i,oldv,newv));p=bind(p,path,t)
new=deploy(p,c,b,u);assert all(new[x]==changed.get(x,z0[x]) for x in c)
tr=bind(deepcopy(R),route[:-1],p);zz=deploy(tr,A,8,U);assert min(zz.values())>=1 and all(zz[t]==new.get(t,Z[t])for t in A);assert len(zz)==7329
print('start root',p[:2],'initial',old,'repairs',imps,'local',meas(new),digest(new),'original rescue outside',len(A)-len(c))
print('R72 guaranteed',meas(zz),digest(zz),'R71 native',meas(deploy(N,A,8,U)),'R71 rescue',meas(Z))
Path('cert/A.all-positive.json').write_text(json.dumps(tr,separators=(',',':'))+'\n')
def profiles(file):
 d=[]
 for l in Path(file).read_text().splitlines():
  a,o,t=l.split(' ',2);a=int(a);o=int(o);d.append(([2*(a>>j&1)+(o>>j&1)for j in range(19)],t))
 return d
late=sorted(split(follow(N,A,8,U,route)[1],132,'246850381')[(2,2)])
U0={4,6,7,8,9}
for n,path,design in [(1,'work/profiles','cert/face.json'),(2,'work/prof-1_1','cert/kink.json')]:
 L=profiles(path);O=json.loads(Path(design).read_text());P=Fr(O['p']);price={'046258317'} if n==1 else {'046258317','026857314','046758312','126857340'};cap=19 if n==1 else 21;dual={t:Fr(x)for t,x in O['dual'].items()};mx=-100
 assert sum(dual.values())==1 and all(x>=0 or t in price for t,x in dual.items())
 for g,t in L:
  v=deploy(json.loads(t),late,3,U0);assert [v[x]for x in late]==g and min(g)>=0 and meas(v)[0]+sum(v[x]for x in price)==cap
  mx=max(mx,sum(dual.get(t,0)*v[t]for t in late))
 assert mx==P;E={x:Fr(0)for x in late};sw=0
 for e in O['primal']:
  slot=e.get('pure-index',e.get('index'));g,t=L[slot];assert json.loads(t)==e['tree'] and g==e['payoffs'];w=Fr(e['weight']);assert w>0;sw+=w
  for x,v in zip(late,g):E[x]+=w*v
 assert sw==1 and min(E.values())==P and all(E[x]==P for x in price);score=sum(wt(x)*E[x]for x in late);assert score==cap-len(price)*P
 print('face',n,'pure',len(L),'cap',cap,'priced names',len(price),'endpoint',P,'score',score,'whole fixed exterior',22043+score,'mixture',len(O['primal']))
