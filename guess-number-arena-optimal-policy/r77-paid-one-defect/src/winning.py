from replay import *
C=[r.split()[0]for r in Path('work/parent4').read_text().splitlines()[1:]]
def sig(k,q):
 d=split(C,k,q);return tuple(sorted(tuple(h)for h in d.values()))
q='246858301';x=sig(132,q);words=[]
for k in (132,133):
 for a in '0123456789':
  for b in '0123456789':
   q='24'+a+'8'+b+'8301';assert sig(k,q)==x;words.append((k,q))
assert len(set(words))==200
print('all 200 optima share one partition: BLUEPRINT GREEN 24a8b8301, a,b=0..9 independently, cut 4 or 5.')
p=read('cert/129.signed1.json');v=run(p,C,5,{4,6,7,8,9});g=split(C,132,'246858301')[2,3];o=meas({t:v[t]for t in g});assert (len(g),sum(map(wt,g)),o)==(18,20,[18,17,1,0])
print('exceptional reply (2,3) at representative: 18 names, mass 20, weighted optimum 18; other 111 strict score 163. Any lottery supported on paid optimal tickets has worst-name floor <=9/10 from this cell alone.')
