import json
from pathlib import Path
p=Path(__file__).resolve().parent
def data(k):return json.loads((p/'records'/(k+'.json')).read_text())
G=json.loads((p/'hosts.json').read_text());print(len(G))
for g in G:
 j=g['j'];a=data('agenda-'+str(j));b=data('bills-'+str(j));u=data('front-'+str(j))
 print(j,g['m'],a['F'],a['hist'],a['booked'],a['paid'],a['s0'],a['cheap'],a['fixed'],*u['firsts'],u['slots'],len(b))
 print(*g['C'])
 for s,n,v,*_ in b:print(s,v)
