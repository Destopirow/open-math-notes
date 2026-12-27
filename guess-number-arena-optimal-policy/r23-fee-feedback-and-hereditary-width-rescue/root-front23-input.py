import json
from pathlib import Path
ix=json.load(open('index.json'))['records']
def data(k):return json.loads(''.join(Path(f).read_text() for f,h in ix[k]['parts']))
G=json.load(open('hosts.json'));print(len(G))
for g in G:
 j=g['j'];a=data('agenda-'+str(j));b=data('bill-'+str(j));u=data('audit-'+str(j));w=data('width-'+str(j))
 print(j,g['m'],a['F'],a['hist'],a['booked'],a['paid'],a['s0'],a['cheap'],a['fixed'],*u['firsts'],u['slots'],len(b))
 print(*g['C'])
 for s,n,v,*_ in b:print(s,v)
