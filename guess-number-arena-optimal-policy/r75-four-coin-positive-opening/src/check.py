from input import *
A,_=entry();base=read('work/A.rescue.new.json');_,C,b,u=follow(base,A,8,{8,9},route);assert len(C)==129
seen=Counter()
for w,k,q,a,s in map(str.split,Path('work/aliases.tsv').read_text().splitlines()):
 p=read('work/opt129-'+a+'-'+s+'.json');old=deploy(p,C,b,u);p[:2]=[int(k),q];v=deploy(p,C,b,u);assert v==old and min(v.values())>=1;seen[int(w),meas(v)[0]]+=1
assert dict(seen)=={(2,174):1,(2,165):1,(3,170):10,(3,159):10,(3,160):1}
print('all 23 literal viable roots, width/weighted-optimum/multiplicity',sorted(seen.items()))
baseline=deploy(base,A,8,{8,9});top=deploy(read('work/A.positive.new.json'),A,8,{8,9})
assert sum(top[t]==baseline[t]for t in A if t not in set(C))==7200
for m,vec in [('native',[22070,7325,1,3]),('rescue',[22069,7326,0,3]),('guaranteed',[22003,7329,0,0]),('positive',[22057,7329,0,0])]:
 z=deploy(read('work/A.'+m+'.new.json'),A,8,{8,9});assert meas(z)==vec;print(m,meas(z),digest(z))
print('7200 results exterior to the installed 129 equal the no-loss base individually')
