import json
h=json.load(open('hosts.json')); ix=json.load(open('index.json'))['records']
def data(k):return json.loads(''.join(open(f).read() for f,z in ix[k]['parts']))
def qw(q):return ' '.join(map(str,q)) if q else '- - 0'
print(len(h))
for g in h:
 j=g['j']; f=data(f'fresh:{j}'); p=data(f'paid:{j}'); fr=data(f'front:{j}'); b=data(f'boundary:{j}'); n=data(f'native:{j}')
 x=fr['tests'][-1]; old=g['rr'][0]; print(j,g['m'],x['l'],x['u'],x['lo'],x['up'],fr['rawPaidLower'],p['upper'],old[3],old[6],old[7],max(old[8]),old[10],fr['rows'],fr['bins'],fr['slots'])
 print(*g['C']);print(b['neutral']['one'],''.join(b['neutral']['pos']))
 bank=[q for l in g['bank'] for q in l if len(q[1])==9]; print(len(bank))
 for q in bank:print(qw(q))
 facts=f.get('trace',[])+f['events']; print(len(facts))
 for s,t in facts:
  q=t.get('q') or t.get('prior'); explicit=int(bool(q));q=q or next((a[7] for a in f.get('donors',[]) if a[0]==s),None)
  print(s,t['ub'],explicit,qw(q))
 qs=p['bank']+[[z['bw'],z['best']] for z in p['mode'].values() if z.get('bw')]
 print(len(qs))
 for q,z in qs:print(z,qw(q))
