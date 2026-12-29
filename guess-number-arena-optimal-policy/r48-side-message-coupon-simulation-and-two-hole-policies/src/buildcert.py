from spec_select import *
spec=json.load(open('spec.json'));data={}
for i,ops in spec['atlas'].items():
 d={};data[i]=d
 for k in ops:
  suffix={'seed':'.seed','large':'.cap','local':'.local'}[k];a=(D/(i+suffix)).read_text().splitlines();d[k]=list(map(int,a[0].split(' ',5)[:5])) if k=='local'else a
tab=[]
for r in G:
 upper=sum(calc(g,data.get(g['id'],{}))for g in r['groups']);target={12:601,22:583}[r['y']];chosen=r['q']==spec['winners'][str(r['y'])]
 assert upper<target or (chosen and upper==target),(r['q'],upper)
 tab.append({'y':r['y'],'q':r['q'],'spellings':r['heads'],'upper':upper})
(D/'facets.json').write_text(C(data));(D/'atlas-prices.json').write_text(C(tab))
