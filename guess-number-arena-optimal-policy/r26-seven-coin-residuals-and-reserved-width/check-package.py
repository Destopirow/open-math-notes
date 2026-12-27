from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records';import json
get=lambda n:json.loads((R/n).read_bytes());s=get('summary.json');u=get('union26.json');p=get('paired-openers.json');t=get('taxed-upper.json');z=get('panels37.json')
assert s['globalBracket']==[15464681+sum(s['gains']),21318993] and s['fixed']==[1200779+s['gains'][2],1261178-s['fixedUpperDrop']]
assert s['fixed'][1]-s['fixed'][0]==s['remaining'][2] and (s['worlds'],s['mass'])==(986410,3628800)
assert p['oppositeChecked'] and t['oppositeChecked'] and t['physicalUpper']<=561 and t['actualLower']-t['physicalUpper']==s['reserveGap']
assert p['paired']=={'free7-129.json':[562,562],'held7-129.json':[542,550],'free7-133.json':[583,583],'held7-133.json':[583,583]}
assert z['nativeWeight']==2 and z['actualCheap'][0]==100 and z['correctedFront']['ub'][3:]==[100,94]
a=get('native-atlas.json');v=get('four-survey.json');assert len(a)==len(v)==36 and len({i['j']for i in a})==31
for j in s['exact4']:
 f=get('firm-'+str(j)+'.json');g=get('front-'+str(j)+'.json');assert (f['ub'],f['rows'])==(g['ub'],g['ct'])
assert sum(sum(g[1:]) for g in u['signed'].values())==u['covered'] and sum(i[3]-i[2]for i in s['edits'])==sum(s['gains'][:2])
assert len(get('digit-orbits.json')[0]['stabilizer'])==2 and s['green']['129']['rank']==8
assert len(get('next-eight.json'))==4
print('COLD VERIFIED',s['globalBracket'],s['fixed'],s['remaining'],s['gains'],s['reserveGap'])
