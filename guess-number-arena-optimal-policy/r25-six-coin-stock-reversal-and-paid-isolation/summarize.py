from pathlib import Path
import json,os
P=Path(__file__).resolve().parent;R=P/'records'
J=lambda n:json.loads((R/n).read_bytes());H=json.loads((P/'hosts.json').read_bytes())
part=os.environ.get('PARTIAL')=='1';u=J('union-early.json' if part else 'union.json');native=J('partial-actual-four.json' if part else 'actual-four.json')
allids={v['j'] for v in native};classes=[];oldsum=sum(t['old'] for t in native);new=sum(t['v'] for t in native);up=sum(t['upper'] for t in native);win=[x for x in native if x['old']<x['v']];provenance={}
for g in H:
 j=g['j']
 if j not in allids:continue
 assert sum(x['j']==j for x in native)==g['ct']
 a=J('agenda-%d.json'%j);f=J('front-%d.json'%j);w=J('width-%d.json'%j);p=J('paid-%d.json'%j);bl=R/('bills-%d.json'%j)
 assert p['r']['v']==a['paid'] and a['F']>=max(a['paid'],a['booked'],a['hist']) and all(len(x)==36 for x in [g['C']])
 sz=int(w['subsetCount']);assert sz==2**36 and int(w['last'])==2**35 and int(w['fullMask'])==2**36-1
 classes.append(dict(j=j,ct=g['ct'],width=g['m'],F=a['F'],paid=a['paid'],prebook=a['booked'],hist=a['hist'],physical=sum(x['named'] for x in w['out']),raw=sum(x['raw'] for x in w['out']),bills=len(a['facts'])+1,uncapped=len(J(bl.name)) if bl.exists() else None,oldRows=[[x[0],x[3],x[6]] for x in g['rr']]))
assert u['gain4']==new-oldsum and u['upperDrop4']==up-new
ids={x['id'] for x in native};assert len(H)==31 and sum(g['ct'] for g in H)==51 and sum(len(g['rr']) for g in H)==32
if not part:assert (len(native),len(allids),len(ids),up-oldsum)==(51,31,32,1295)
closed=set(allids);remainingRows=[]
for g in H:
 if g['j'] in closed:continue
 for rr in g['rr']:
  o=next(a for a in g['orig'] if a[0]==rr[0]);remainingRows.append([g['j'],rr[0],o[1][3],g['m'],rr[3],rr[6],g['C']])
remainingRows.sort(key=lambda x:(-(x[5]-x[4])*x[2],x[0]))
(R/'open36.json').write_text(json.dumps(remainingRows,separators=(',',':'))+'\n')
assert all(g['j'] in closed for g in H if g['ct']>1 or g['m']>3)
M=sum(x['ct'] for x in classes);bound=u['fixed'];out=dict(form='author-produced ledger; independent review in accompanying audit',partial=part,completeShellClasses=len(allids),completeShellOriginalIDs=len(ids),completeShellHistories=M,completeShellWeightedOldGap=up-oldsum,census=dict(classes=31,originalIDs=32,histories=51,oldGap=1295),inheritedGlobal=[15464660,21318993],inheritedFixed=[1200766,1262055],globalBracket=u['globalBracket'],fixed=bound,remaining=[1300-M,695-len(allids),bound[1]-bound[0]],six=u['R6'],gain6=u['gain6'],gain4=u['gain4'],upperDrop4=u['upperDrop4'],nativeStrict4=u['strict4'],strict4=len(win),old4sum=oldsum,new4sum=new,upper4sum=up,classes=classes,union=u)
(R/'summary.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
T='| J | actual histories | fresh long width | exact | paid first | prebook | histogram | literal fresh rows | independent bills / total |\n|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n'
for a in classes:T+='| {j} | {ct} | {width} | {F} | {paid} | {prebook} | {hist} | {physical} | {x} / {bills} |\n'.format(**a,x=a['uncapped'] if a['uncapped'] is not None else '—')
s='''# Four-coin, actual 36-name shell

The inherited census is 31 classes, 32 original IDs, 51 incoming histories, old conditional gap 1,295. The ledger in this freeze closes **%d classes / %d original IDs / %d actual histories** (%s). Mapped candidates are the original typed strings on the physical stock. We do not infer any of these prices from J9480. Reproduction first reconstructs all 51 arrivals, then limits claims to the rows in the table. Native targets at old cut %d, now %d, old conditional ceiling %d: Δlower=%d, Δupper=−%d. Strictly improved native histories: %d. Their signed [value,correct,wrong,zero-recovered] total: %s. Fixed remaining frontier: %d histories, %d classes, gap %d.

%s

Every row has fresh literal-vs-compressed named multiplicities and typed-word counts separately by width and mode/cut; whole-host paid-first value; exact adaptively priced answer-cell Bellman closure (all primary bills); per-history native signed policy; and an independent fresh frontend. Uncapped opposite-seam bill checks are listed only when actually completed. A dash does not claim an uncapped second implementation there. Root should reproduce or augment the remaining second-pass scans before any public result. Column “histogram” means a tariff allowed to react to the paid-gate mass profile, not to arbitrary original target identities. These restricted choices compare policies; they do not create extra arena rewards.

In particular, J9479 is the six incoming actual realizations of native17015. They have six distinct digit maps; all eighteen (three portfolios × six histories) are explicitly tested. Targets above bit 31 are retained in every integer-mask equality and the highest physical mask bit is 2^35. See PORTFOLIO.md and the archived raw rows.
'''%(len(allids),len(ids),M,'partial, not a full 36-name shell' if part else 'complete census',oldsum,new,up,new-oldsum,up-new,len(win),u['strict4'],*out['remaining'],T)
(P/'SIZE-36.md').write_text(s)
print('SUMMARY',out['globalBracket'],out['fixed'],out['remaining'],M,len(allids),out['gain4'],out['upperDrop4'])
