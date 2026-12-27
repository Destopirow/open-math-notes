from pathlib import Path
import json,subprocess,math
P=Path(__file__).resolve().parent;R=P/'records';read=lambda p:json.loads(p.read_bytes());G={x['j']:x for f in ['hosts.json','hosts37.json']for x in read(P/f)};out=[]
for j in [1599,1821,4689,5762,6145]:
 g=G[j];r=g['rr'][0];C=g['C'];mf=R/f'paid-{j}.json';p=read(mf)['r']['v']if mf.exists()else None;oldPaid=max(r[8]);paid=min(oldPaid,p)if p is not None else oldPaid;stop=max(0,5*max(math.factorial(9-len(t))for t in C)-sum(math.factorial(9-len(t)) for t in C));I=f"{len(C)} {g['m']} 0\n"+' '.join(C)+'\n'
 with (P/'logs'/f'bare-{j}.err').open('w')as err:
  a=list(map(int,subprocess.check_output([str(P/'firm-front')],input=I.encode(),stderr=err).split()))
 assert a[3]==0 and a[4]==read(R/f'quick-{j}.json')['upperFreshOnly'];fresh=min(r[7],a[4]);u=min(r[6],max(stop,paid,fresh));assert r[3]<=u
 out.append(dict(j=j,n=len(C),ct=g['ct'],r19Global=r[6],r19Fresh=r[7],r19PaidModes=r[8],measuredPaid=p,bareFresh=a[4],freshRows=a[2],stop=stop,upper=u))
(R/'root-bare-four-proofs.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('COARSE',[(x['j'],x['r19Global'],x['upper'])for x in out])
