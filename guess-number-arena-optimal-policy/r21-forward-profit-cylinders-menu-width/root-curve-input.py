import glob,json,gzip,base64
def read(p):
 a={};fr={}
 for f in sorted(glob.glob(p+'-*.txt')):
  for l in open(f):
   x=l.split()
   if x[0].startswith('@'):
    k=int(x[0][1:]); v=fr.setdefault(k,[]);assert len(v)==int(x[1]);v.append(x[2])
   else:a[int(x[0])]=json.loads(gzip.decompress(base64.b64decode(x[1])))
 for k,v in fr.items():a[k]=json.loads(gzip.decompress(base64.b64decode(''.join(v))))
 return a
a=read('cylinders');c=read('curves');e=read('repeat-exempt')
with open('root-curve.in','w') as f:
 print(len(a),file=f)
 for k,x in a.items():
  y=c[k];z=e[k];assert y['breaks']==z['breaks']
  print(k,len(x['C']),x['m'],x['beta'],y['rawOpt'],y['top'],len(x['high']),len(y['breaks']),file=f)
  print(*x['C'],file=f)
  for q,v in x['high']:print(*q,v,file=f)
  for q in y['breaks']:print(*q,file=f)
