#!/usr/bin/env python3
"""Build independent root checker inputs from frozen inert data."""
import glob,gzip,base64,json,collections,math
from pathlib import Path
p=collections.defaultdict(dict)
for f in sorted(glob.glob('host-*.txt')):
 for l in open(f):
  _,j,k,n,v=l.split()
  assert len(p[j].get(k,''))==int(n)
  p[j][k]=p[j].get(k,'')+v
for fn,ids in [('root-hosts.in',('4292','309')),('root-hosts-extra.in',('4634','693','1981','2323','10072'))]:
 with open(fn,'w') as f:
  for j in ids:
   h=p[j]; d=lambda a:json.loads(gzip.decompress(base64.b64decode(h[a])))
   m=d('meta');raw=base64.b64decode(d('roots'))
   print(j,len(m['C']),len(raw)//5,file=f);print(*m['C'],file=f)
   for i in range(0,len(raw),5):
    v=int.from_bytes(raw[i:i+5],'little')
    print('YLRG'[(v//10**9)%4],f'{v%10**9:09}',v//(4*10**9),file=f)
with open('root-term-r.in','w') as f,open('root-term-l.in','w') as g,open('root-term-yg.in','w') as h:
 for name in sorted(glob.glob('terminal-*.txt')):
  for l in open(name):
   i,b=l.split();key,refs,d=json.loads(gzip.decompress(base64.b64decode(b)));C=key.split(',')
   w=sum(math.factorial(9-len(t)) for t in C)
   if d['u'][2]<w:print(i,len(C),0,w,d['u'][2],*C,file=f)
   if d['u'][1]<w:print(i,len(C),0,w,d['u'][1],*C,file=g)
   print(i,len(C),d['u'][0],d['u'][3],*C,file=h)
