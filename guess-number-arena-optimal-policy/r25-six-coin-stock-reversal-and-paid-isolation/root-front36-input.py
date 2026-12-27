import json
from pathlib import Path
p=Path(__file__).resolve().parent
def data(k):return json.loads((p/'records'/(k+'.json')).read_text())
hs={g['j']:g for g in json.loads((p/'hosts.json').read_text())}
C=json.loads((p/'summary.json').read_text())['classes'];print(len(C))
for h in C:
 j=h['j'];g=hs[j];a=data('agenda-'+str(j));u=data('front-'+str(j));b=data('bills-'+str(j)) if j in (9245,9430,9479,9967) else []
 assert len(g['C'])==36
 print(j,g['m'],a['F'],a['hist'],a['booked'],a['paid'],a['s0'],a['cheap'],a['fixed'],*u['firsts'],u['slots'],len(b))
 print(*g['C'])
 for s,n,v,*_ in b:print(s,v)
