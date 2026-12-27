from pathlib import Path
import json,subprocess,os,sys
P=Path(__file__).resolve().parent;R=P/'records';read=lambda p:json.loads(p.read_bytes());b=Path(os.environ.get('R25','guess-audit-relay5/r25'));(P/'firm-front.cpp').write_text((b/'fast6.cpp').read_text().split('struct Look{')[0]+(P/'firm-front.inc').read_text())
G={x['j']:x for n in ['hosts.json','hosts37.json']for x in read(P/n)};ids=sorted(int(f.stem.split('-')[-1])for f in R.glob('agenda-*.json'))
for j in ids:
 if '--only-closed'in sys.argv and not all((R/f'{k}-{j}.json').exists()for k in ['front','width']):continue
 if '--missing-only'in sys.argv and (R/f'firm-{j}.json').exists():continue
 g=G[j];z=read(R/f'agenda-{j}.json');Gates={}
 def add(s,v):Gates[s]=min(Gates.get(s,v),v)
 add(z['a']['s'],z['a']['a']['ub'])
 for s,_,e,*t in z['facts']:add(s,e['ub'])
 f=P/f'front-{j}.in';f.write_text(f"{len(g['C'])} {g['m']} {len(Gates)}\n"+' '.join(g['C'])+'\n'+''.join(f'{s} {v}\n' for s,v in Gates.items()))
 if '--inputs-only' in sys.argv:continue
 with (P/'logs'/f'firm-{j}.err').open('w')as err, f.open()as src:
  row=list(map(int,subprocess.check_output([str(P/'firm-front')],stdin=src,stderr=err).split()))
 n,m,ct,ng,*ub=row;assert (n,m,ng)==(len(g['C']),g['m'],len(Gates)) and ub[3:]==[z['cheap'],z['fixed']]
 assert [max(z['s0'],z['paid'],v)for v in ub[:2]]==[z['F'],z['hist']] and max(z['s0'],z['paid'],ub[2],ub[3])==z['booked']
 ff=R/f'front-{j}.json'
 if ff.exists():u=read(ff);assert (ct,ub)==(u['ct'],u['ub'])
 (R/f'firm-{j}.json').write_text(json.dumps(dict(j=j,n=n,width=m,rows=ct,gates=ng,ub=ub),separators=(',',':'))+'\n');print('FIRM',j,ct,ub,flush=True)
