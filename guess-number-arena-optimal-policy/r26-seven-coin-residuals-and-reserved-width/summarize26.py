from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records';import json,collections
read=lambda f:json.loads((R/f).read_bytes())
u=read('union26.json');a=read('native-atlas.json');s=read('four-survey.json');pair=read('paired-openers.json');tax=read('taxed-upper.json');res=read('reserveF-133.json');gr=read('green-inventory.json');c=read('closed-class-ids.json');assert set(c)==set(u['exact4']);firm={int(f.stem.split('-')[1]):json.loads(f.read_bytes())for f in R.glob('firm-*.json')}
for v in read('active-four.json'):
 if v['exact']:assert v['j'] in firm
assert len(s)==len(a)==36 and sum(x['upper']-x['old']for x in a)==860
S=dict(pre=[15464681,21318993],pre4=[1200779,1261178],globalBracket=u['globalBracket'],fixed=u['fixed'],remaining=u['remaining'],gains=u['gains'],fixedUpperDrop=u['fixedUpperDrop'],coarseUpperExtra=u['coarseUpperExtra'],upperOnly=u['upperOnly'],edits=u['edits'],by4=u['by4'],exact4=c,conditional=pair['paired'],assumed39=[134,142],reserved=res['value'],taxBasic=tax['basicUpper'],taxRestricted=tax['physicalUpper'],reserveGap=res['value']-tax['physicalUpper'],completeSeams=pair['oppositeChecked'] and tax['oppositeChecked'],green=gr,allShell=dict(classes=31,nativeIDs=31,histories=36,oldGap=860),scope={str(n):{'classes':len(set(x['j']for x in a if x['n']==n)),'entries':sum(x['n']==n for x in a),'oldGap':sum(x['upper']-x['old']for x in a if x['n']==n),'closedEntries':sum(x['n']==n and x['j'] in c for x in a),'closedClasses':len(set(x['j']for x in a if x['n']==n and x['j'] in c))}for n in [36,37]},worlds=u['worlds'],mass=u['mass'],nodes=u['nodes'],covered=u['covered'],sums=u['signed'],subsumed=u['subsumed'],next8=[{k:x[k] for k in ['n','W','M','old','tracked']} for x in read('next-eight.json')])
(R/'summary.json').write_text(json.dumps(S,ensure_ascii=False,separators=(',',':'))+'\n')
print(S['globalBracket'],S['fixed'],S['remaining'],S['gains'],c,S['reserveGap'])
