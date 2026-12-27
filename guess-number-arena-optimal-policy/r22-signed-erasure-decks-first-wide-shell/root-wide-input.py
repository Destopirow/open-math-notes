import json,sys
h=json.load(open('hosts.json')); ix=json.load(open('index.json'))['records']
def data(k):return json.loads(''.join(open(f).read() for f,z in ix[k]['parts']))
def qprint(q):return ' '.join(map(str,q))
print(len(h))
for g in h:
 j=g['j']; b=data(f'boundary:{j}'); print(j,g['m'],*b['partitions'],b['shortWords'],b['responseCells'],b['splitActions'],b['lastCells'])
 print(*g['C']); print(b['neutral']['one'],''.join(b['neutral']['pos']))
 if j in (1255,9726,8399):
  t=data(f'ties:{j}'); d=data(f'{"two-anchor" if j==8399 else "deck"}:{j}')['cards']; s=data(f'squares:{j}'); n=data(f'native-cards:{j}')
  print(1,t['opt'],len(t['parts']),len(d),n['real'],n['slots'],n['actions'],n['reachableSw'],n['stats']['single']['requiresSwitch'],n['stats']['pair']['requiresSwitch'])
  for p in t['parts']:print(qprint(p['q']),len(p['cells']),*p['cells'])
  for c in d:
   z=c if j==8399 else [c[0],c[1],c[4],c[5]]
   print(*z[:3],qprint(z[3]))
  real=s['real']['rows']; print(len(real))
  for er,rows in real:
   print(er,len(rows))
   for k,q,c,y in rows:print(k,c,qprint(q))
 else: print(0)
# All seven named face catalogues: independently enumerate subsets of saturable singleton atoms using only complete literal partitions and true prices.
keys=[z.split(':',1)[1] for z in ix if z.startswith('ties:')]; print(len(keys))
for k in keys:
 g=next((x for x in h if str(x['j'])==k),None)
 if g is None:g=data('subinput:'+k)[0]
 t=data('ties:'+k); f=data('faces:'+k)
 print(k,len(g['C']),t['opt'],len(t['parts']),t['positiveTypedWords'],f['total'],len(f['rank']),*f['rank'])
 print(*g['C'])
 for p in t['parts']:print(qprint(p['q']),len(p['cells']),*p['cells'],sum(p['words']))
