from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda f:json.loads(f.read_bytes());import sys
book=read(R/'reserve-input.json');rows=[];tasks=[];both=True
for z in book:
 j=z['j'];C=z['C'];W=sum(map(weight,C));n=len(C);basic=4*W;paid=basic;detail={}
 if j in (3001,3002,3005):
  assert all(any(all(i>=len(t) or t[i]!=d for t in C) for d in D) for i in range(9))
  if not all((R/f'paidiso-{o}-{c}-{j}.json').is_file() for o in 'GR' for c in (range(1,9) if o=='G' else range(10))):continue
  for o in 'GR':
   L=[read(R/f'paidiso-{o}-{c}-{j}.json')for c in (range(1,9) if o=='G' else range(10))];assert sum(x['raw']for x in L)==(8 if o=='G' else 1)*10**9;detail[o]=max(x['max']for x in L)
   af=[R/f'paidisoalt-{o}-{c}-{j}.json'for c in (range(1,9) if o=='G' else range(10))];both=both and all(f.is_file() for f in af)
   if all(f.is_file()for f in af):
    AA=list(map(read,af));ag=lambda L:([sum((a['hist'][i]or 0) if i<len(a['hist']) else 0 for a in L)for i in range(max(len(a['hist']) for a in L))],max(a['rankHi']for a in L),max(a['max']for a in L),sum(a['raw']for a in L));assert ag(AA)==ag(L)
  detail['L']=9+min(9,W-n);detail['Y']=sum(weight(t)for t in C if sum(sorted(t)==sorted(v)for v in C)==1);paid=min(basic,3*W+max(detail.values()))
  tasks.append([j,max(paid,4*W-12),paid])
 f=R/f'tax-{j}.txt';upper0=int(f.read_text().split('totalCap ')[-1].split()[0]);up=upper0
 f=R/f'taxprice-{j}.txt'
 if f.is_file() and 'HORIZON' in f.read_text():
  last=f.read_text().splitlines()[-1];up=min(up,int(last.split('totalCap ')[1].split()[0]))
 rows.append(dict(j=j,n=n,W=W,basic=upper0,paidUpper=paid,detail=detail,upper=up))
if '--tasks'in sys.argv:
 assert len(tasks)==3
 for a in tasks:print(*a)
else:
 assert len(rows)==9 and sum(r['basic']for r in rows)==561
 out=dict(rows=rows,oppositeChecked=both,basicUpper=561,physicalUpper=sum(r['upper']for r in rows),actualLower=read(R/'reserveF-133.json')['value'])
 (R/'taxed-upper.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('WIDTH7-TAX',out['physicalUpper'],out['actualLower'],out['actualLower']-out['physicalUpper'])
