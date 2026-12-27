from pathlib import Path
import json,math
P=Path(__file__).resolve().parent;R=P/'records';read=lambda p:json.loads(p.read_bytes());G={x['j']:x for f in ['hosts.json','hosts37.json']for x in read(P/f)};initial={x['j']:x for x in read(R/'bare-four-proofs.json')};out=[]
for j,g in G.items():
 new=R/f'paid-{j}.json';r=g['rr'][0]
 if j not in initial and not new.exists():continue
 C=g['C'];w=[math.factorial(9-len(t))for t in C];stop=max(0,5*max(w)-sum(w));z=initial.get(j,{});fresh=min(r[7],z.get('bareFresh',r[7]));paid=max(r[8]);p=None
 if new.exists():
  a=read(new)['r'];p=a['v'];assert a['check']['raw']==11*10**9;paid=min(paid,p)
 u=min(r[6],max(stop,paid,fresh));assert u>=r[3]
 if j in initial or u<r[6]:out.append(dict(j=j,n=len(C),ct=g['ct'],r19Global=r[6],r19Fresh=r[7],r19PaidModes=r[8],measuredPaid=p,bareFresh=z.get('bareFresh'),freshRows=z.get('freshRows'),stop=stop,upper=u))
(R/'coarse-four-uppers.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('CATEGORICAL',[(z['j'],z['upper'])for z in out])
