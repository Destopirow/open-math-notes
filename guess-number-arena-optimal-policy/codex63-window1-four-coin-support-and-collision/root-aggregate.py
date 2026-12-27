from pathlib import Path
import runpy,json,re
from itertools import permutations
from collections import defaultdict
P=Path(__file__).parent
L=runpy.run_path(str(P/'root-literal.py'))
prior=L['prior'];atlas={z['j']:z for z in prior[26]['native-atlas']}
reply=L['reply'];fee=L['fee'];weight=L['w']
hosts={h['j']:h for f in ['hosts.json','hosts37.json'] for h in json.loads((P/'s01-uniform-support'/f).read_text())}
ids1=[5754,7507,930,7907]
ids2=[z['j'] for z in L['cases']]
assert len(ids1)==4 and len(ids2)==21 and not set(ids1)&set(ids2)
ids=ids1+ids2
tree={};census=defaultdict(list)
for j in ids:
    z=atlas[j];h=hosts[j]
    assert h['ct']==len(h['orig'])==1
    oid,(oid2,pi,_,mul),M,C,sec,offset=h['orig'][0]
    assert oid==oid2==z['id'] and mul==1 and M==z['M']==1008
    assert sorted(''.join(pi[int(d)] for d in t) for t in h['C'])==sorted(C)==sorted(z['C'])
    assert sorted(''.join(z['pi'][int(d)] for d in t) for t in h['C'])==sorted(z['C'])
    u=tree;b=10;m=set()
    for kind,s,c,y in z['transcript']:
        a=(kind,s,c);assert u.setdefault('a',a)==a
        b,m=fee(b,m,a)
        u=u.setdefault(tuple(y),{})
    assert not u and b==4 and m==set(range(4,10))
    u['j']=j
N=W=0
for k in range(10):
    for x in permutations(''.join(str(i) for i in range(10) if i!=k),k):
        t=''.join(x);N+=1;W+=weight(t);u=tree
        while u and 'a' in u:u=u.get(reply(t,u['a']))
        if u:census[u['j']].append(t)
assert (N,W)==(986410,3628800)
for j in ids:assert sorted(census[j])==sorted(atlas[j]['C'])
assert sum(map(len,census.values()))==len(set(sum(census.values(),[])))
# Confirm the entire 25-site union and update predecessor's fixed-b4 cap ledger, not global upper.
target={j:set(census[j]) for j in ids}
for i,files in L['checks'].items():
    for f in files:
        U=set(t for z in prior[i][f] for t in z['C'])
        overlaps={j:len(C&U) for j,C in target.items() if C&U}
        assert overlaps==({1896:37} if f=='active-four' else {})
        print('FIXED_COVER',i,f,overlaps)
base=prior[26]['union26'];joint=prior[28]['joint']
assert base['fixed']==joint['fixed']==[1200812,1260884] and base['remaining']==[1256,676,60072]
assert base['upperOnly']==[[1599,2646,64,51],[1821,3011,59,41],[6145,11629,77,51]]
oldcap={j:atlas[j]['upper'] for j in ids}
for j,idx,before,after in base['upperOnly']:
    if j in oldcap:assert oldcap[j]==before;oldcap[j]=after
z=next(v for v in prior[26]['active-four'] if v['j']==1896)
assert z['capAfter']==oldcap[1896]==62
# First four true named cases: recomputed no-other-paid/fresh upper; red relaxed maximum, L bound, G exact maximum.
front=(P/'s01-uniform-support/front.new').read_text().splitlines()
reds={int(line.split()[0]):int(line.split()[2]) for line in (P/'s01-uniform-support/red.new').read_text().splitlines()}
import ast
new={}
for i in range(0,len(front),2):
    a=front[i].split(' ',2);j=int(a[0]);r=a[2];end=r.index(']]')+2
    fr=ast.literal_eval(r[:end]);diam,rmax,l,face=map(int,r[end:].split())
    g=ast.literal_eval(front[i+1].split(' ',2)[2])
    assert len(fr)==3 and len(g)==8
    new[j]=max(max(row[3] for row in fr),rmax,l,reds[j],max(x[0] for x in g),4)
assert new=={5754:40,7507:38,930:41,7907:41}
# Remaining 21: authenticated S03/S04 paid ceilings (not necessarily attained) and S05 fresh roofs.
paid={}
for line in (P/'s03-weighted-paid/limits.new').read_text().splitlines()[1:]:
    j,old,r,s,d,y1,y2,l=map(int,line.split());paid[j]=max(y2,l)
for line in (P/'s03-weighted-paid/green.new').read_text().splitlines():
    f=line.split();j=int(f[0]);paid[j]=max(paid[j],int(f[6]))
for line in (P/'s04-red-blocks/red.new').read_text().splitlines():
    f=line.split();j=int(f[0]);paid[j]=max(paid[j],int(f[-2]))
fresh=defaultdict(list)
for line in (P/'s05-fresh-collision/front.new').read_text().splitlines():
    f=line.split();fresh[int(f[0])].append(int(f[8]))
for j in ids2:
    assert len(fresh[j])==3
    new[j]=max(paid[j],*fresh[j])
# All fresh representatives except the three listed are bounded by the incumbent; exact surviving roots from S06/S07.
new[1600]=41;new[7797]=77;new[4056]=40
assert set(new)==set(ids)
gains={930:1,3988:1,4002:1,4056:2}
before={j:atlas[j]['old']+(j==1896) for j in ids}
after={j:before[j]+gains.get(j,0) for j in ids}
for j in ids:
    assert before[j]<=after[j]<=new[j]<=oldcap[j]
    print('FIXED_SITE',j,len(census[j]),before[j],after[j],oldcap[j],new[j],oldcap[j]-new[j])
closed=[j for j in ids if new[j]==after[j]]
assert set(closed)=={1600,7797,4056}
drop=sum(oldcap[j]-new[j] for j in ids)
assert sum(oldcap[j] for j in ids1)==204 and sum(new[j] for j in ids1)==160
assert sum(oldcap[j] for j in ids2)==1465 and sum(new[j] for j in ids2)==1092
assert drop==417
lo=joint['fixed'][0]+sum(gains.values());hi=joint['fixed'][1]-drop
assert (lo,hi,hi-lo)==(1200817,1260467,59650)
summary={'predecessor':'8a903aa5a9d0e2c357420b1c9eb76f40ea031e8b','worlds':N,'mass':W,'sites':len(ids),'names':sum(map(len,census.values())),'rows':[[j,len(census[j]),before[j],after[j],oldcap[j],new[j]] for j in ids],'closed':closed,'fixed':[lo,hi],'remaining':[1256-len(closed),676-len(closed),hi-lo],'globalBracket':[15464913,21318993],'delta':[5,-drop]}
(P/'ROOT-FIXED-AGGREGATE.json').write_text(json.dumps(summary,indent=2)+'\n')
print('ROOT_FIXED_AGGREGATE',json.dumps(summary),flush=True)
