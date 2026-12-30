from prep import *
Z=read('inputs/A.all-positive.json');base,C,b,u=follow(Z,A,8,U,route[:2]);assert len(C)==375 and b==6 and u=={6,7,8,9}
orig=deploy(Z,A,8,U);v0=deploy(base,C,b,u);assert meas(v0)==[678,375,0,0]
trees=[base,read('inputs/first375.json'),read('inputs/positive375.json')]
vv=[]
for i,(q,want) in enumerate(zip(trees,[678,686,697])):
 assert q[:2]==[130,'04645'];v=deploy(q,C,b,u);assert meas(v)==[want,375,0,0];vv.append(v)
 tree=bind(deepcopy(Z),route[:2],q);a=deploy(tree,A,8,U);assert all(a[t]==v.get(t,orig[t])for t in A) and min(a.values())==1
 print('stage',i,'375',meas(v),digest(v),'A',meas(a),digest(a),'unchanged exterior',len(A)-len(C))
 if i==2:Path('cert/A.guaranteed.json').write_text(json.dumps(tree,separators=(',',':'))+'\n')
for r,cell in sorted(split(C,130,'04645').items()):
 print('response',r,'names',len(cell),'sums',*(sum(wt(t)*v[t]for t in cell) for v in vv))
for a,l in zip(vv,vv[1:]):print('individual change counts',sorted(Counter(l[t]-a[t]for t in C).items()))
assert meas(deploy(N,A,8,U))==[22063,7325,1,3] and meas(deploy(R,A,8,U))==[22062,7326,0,3]
print('native/no-loss/guaranteed kept separate',22063,22062,21975,'no-loss comparison',22062-21975)
