from prep import *
from fractions import Fraction as F
O=read('inputs/frontier.json');p,C,b,u=follow(R,A,8,U,route);assert b==5 and p[:2]==[132,'246850381'];g=split(C,*p[:2]);z=deploy(p,C,b,u);ZA=deploy(R,A,8,U);T=sorted(g[2,2]);assert T==O['names']
def lexsign(d):return meas(d),digest(d)
ex={t:v for t,v in z.items()if t not in T};ext={t:v for t,v in ZA.items()if t not in T}
assert len(ex)==110 and len(ext)==7310 and min(ex.values())>=1 and min(ext.values())>=1
assert meas(ex)[0]==167 and meas(ext)[0]==22043
# Match all seventeen hard conditional upper entries from R72 public swap.log.
known={}
for l in Path('inputs/r72-swap.log').read_text().splitlines():
 i,f,s,v,upper,tree=l.split(' ',5)
 if (f,s)==('23','1'):known[int(i)]=int(v),int(upper),json.loads(tree)
for i,(r,c)in enumerate(sorted(g.items())):
 if r==(2,2):assert i==6;continue
 cap,relax,t=known[i];zz={x:z[x]for x in c};assert meas(zz)[0]==cap and min(zz.values())>=1
 # R72 supplies full paid certificate (arity bounds also at i=1: b=3 and at most one coin after paid;
 # at i=1 cheap already equals total mass, so this upper also closes it).
 assert max(cap,sum(map(wt,c)))==cap or len(c)==1
print('129 literal gate',p[:2],len(C),b,'fresh',sorted(set(range(1,10))-u),'17 other fixed conditional optima',lexsign(ex),'fixed A outside',lexsign(ext))
for row in O['points']:
 p0=F(row['p']);s=F(row['v']);print('floor',p0,'19',s,'129 unrestricted after fixed opener exact',167+s,'A frozen outside witness',22043+s)
print('max feasible floor fixed opener (arbitrary lotteries over after-opener trees):',O['maxmin']['v'],'no simultaneous strict win there')
