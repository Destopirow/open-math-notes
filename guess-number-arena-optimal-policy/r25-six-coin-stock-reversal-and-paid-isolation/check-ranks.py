from pathlib import Path
import json,collections
P=Path(__file__).resolve().parent;R=P/'records'
read=lambda f:json.loads((R/f).read_bytes())
def twin(prefix,alt,n,ops,fields):
 rows=[];total=0;left=[];right=[]
 for op,cut in ops:
  s=op+'-'+str(cut)+'-'+str(n)+'.json';x=read(prefix+'-'+s);y=read(alt+'-'+s)
  if op=='R' and cut!='all':left.append(x);right.append(y)
  else:
   for k in fields:assert x[k]==y[k],(s,k)
  total+=x['raw'];rows.append([op,cut,x['raw'],x.get('maxd',x.get('rankHi',x.get('max'))),x.get('maxR',x.get('max')),x.get('kept')])
 if left:
  for k in fields:
   if k=='raw':assert sum(x[k] for x in left)==sum(x[k] for x in right)==10**9
   elif k in ['dist','hist']:
    def S(A):
     m=collections.Counter()
     for z in A:
      for i,v in enumerate(z[k]):
       if v:m[i]+=v
     return m
    assert S(left)==S(right),('R / all shared-centre slices',k)
   else:assert max(x[k] for x in left)==max(x[k] for x in right),k
 return total,rows
full=[('G',i) for i in range(1,9)]+[(o,'all') for o in ['L','R','Y']];physical=[('G',i) for i in range(1,9)]+[('R',i) for i in range(10)]
R27,paid27=twin('paid6slot15','paid6slot15alt',27,full,['raw','dist','kept','count','maxd','maxR','highHist','digest'])
J,slot=twin('slot45','slot45alt',9479,full,['raw','dist','kept','count','maxd','maxR','highHist','digest'])
R31,rank=twin('rankonly','rankonlyalt',31,physical,['raw','dist','max'])
R39,isol=twin('paidiso','paidisoalt',39,physical+[('L',0)],['raw','rankHi','hist','max'])
assert (R27,J,R31,R39)==(11*10**9,11*10**9,9*10**9,10*10**9)
assert max(x[4] for x in paid27)==9 and sum(x[5] for x in paid27)==2
assert max(x[3] for x in rank)==15 and max(x[4] for x in slot)==44
assert max(x[4] for x in isol)==9
h39={}
for op in 'LGR':
 X=collections.Counter()
 for q in R.glob('paidisoalt-'+op+'-*-39.json'):
  a=json.loads(q.read_bytes())
  for j,k in enumerate(a['hist']):
   if k:X[j]+=k
 h39[op]=dict(X)
assert sum(d.get(9,0) for d in h39.values())==24
qset=collections.Counter()
for qfile in R.glob('paidisoalt-*-39.json'):
 for e in json.loads(qfile.read_bytes())['keep']:qset[tuple(e['q'])]+=e['mult']
verify=collections.Counter()
for row in (P/'paid39-eligible.txt').read_text().splitlines():
 o,q,c,m=row.split();verify[(o,q,int(c))]+=int(m)
assert qset==verify and sum(qset.values())==24
s=(R/'paid-filter-39.txt').read_text().splitlines()[-1].split();assert s==['FILTER','24','122']
c16=[read('paid6slot11-'+o+'-'+str(c)+'-16.json') for o,c in full]
assert sum(v['raw'] for v in c16)==11*10**9 and sum(v['kept'] for v in c16)==6 and max(v['maxR'] for v in c16)==10
P45=read('portfolio45-9479.json');P46=read('portfolio46-9479.json')
assert (P45['N'],P46['N'])==(84,79)
assert {(tuple(x['q']),x['u']) for x in P46['classes']}=={(tuple(x['q']),x['u']) for x in P45['classes'] if x['u']>=46}
for threshold,expected in [(45,84),(46,79)]:
 literal=read('literal%d-9479.json'%threshold);assert literal['physical']==expected and sum(sum(g) for g in literal['rawModes'])==literal['individual']
padding={}
for n in [16,18,27,31,39]:
 S=(P/('six-%d.txt'%n)).read_text().splitlines()[1].split();Y=len(set(''.join(sorted(t)) for t in S));ex=[''.join(sorted(set('0123456789')-{t[i] for t in S if i<len(t)})) for i in range(9)]
 assert all(ex);padding[n]={'supportCount':Y,'greenColumnAbsences':ex,'totalWeight':sum(2 if len(t)==7 else 1 for t in S)}
out={'paid27':paid27,'paid27Raw':R27,'pairs31':rank,'pairs31Raw':R31,'slots36':slot,'slots36Raw':J,'isolation39':isol,'isolation39Raw':R39,'isolation39Histogram':h39,'paid16':[[v['op'],v['cs'],v['maxd'],v['maxR'],v['kept']] for v in c16],'padding':padding}
(R/'rank-summary.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('CROSS-SEAMS',R27,R31,J,R39,'support',[v['supportCount'] for v in padding.values()],'CASH-39',h39['R'][9])
