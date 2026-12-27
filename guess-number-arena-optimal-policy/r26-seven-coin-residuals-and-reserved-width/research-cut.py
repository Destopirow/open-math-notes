from pathlib import Path
import json
P=Path(__file__).resolve().parent;R=P/'records';ids=json.loads((R/'closed-class-ids.json').read_bytes());out={}
for f in sorted((P/'logs').glob('agenda-*.out')):
 j=int(f.stem.split('-')[1])
 if j in ids:continue
 marks=[]
 for l in f.read_text().splitlines():
  if l.startswith('PRICE '):
   z=l.split()
   if len(z)==9:marks.append(list(map(int,z[2:])))
 out[j]={'paidReceipt':(R/f'paid-{j}.json').is_file(),'completeAuthorAgenda':(R/f'agenda-{j}.json').is_file(),'loggedPurchases':marks,'status':'diagnostic only; recertify these subset prices before reuse'}
sib={f.name:{'windowDone':'WINDOW-END 'in f.read_text(),'containsCompleteNativeTree':f.read_text().endswith('END\n')}for f in R.glob('sibling-*.txt')}
res={j:dict(largeSearchComplete=(R/f'reserve-{j}.txt').exists()and bool((R/f'reserve-{j}.txt').stat().st_size),completeExtraTrees=[f.name for f in sorted(R.glob(f'reslive-{j}-*.txt')) if f.read_text().endswith('END\n')])for j in range(3001,3007)}
(R/'cut-status.json').write_text(json.dumps(dict(unfinished4=out,largerSix=sib,reserved=res),separators=(',',':'))+'\n')
