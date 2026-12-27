import glob,json,gzip,base64,math
a={}; fr={}
for path in sorted(glob.glob('proofs-*.txt')):
 for l in open(path):
  x=l.split()
  if x[0].startswith('@'):
   k=int(x[0][1:]);v=fr.setdefault(k,[]);assert int(x[1])==len(v);v.append(x[2])
  else:
   k=int(x[0]);assert k not in a;a[k]=json.loads(gzip.decompress(base64.b64decode(x[1])))
for k,v in fr.items():
 assert k not in a;a[k]=json.loads(gzip.decompress(base64.b64decode(''.join(v))))
assert len(a)==2595
with open('root-term-r.in','w') as f,open('root-term-l.in','w') as g,open('root-term-yg.in','w') as h,open('root-term-ledger.tsv','w') as ledger:
 for k,(key,d) in sorted(a.items()):
  C=key.split(','); W=sum(math.factorial(9-len(t)) for t in C);q=d['upper'];assert len(C)<=32 and 0<=d['lower']<=q
  print(k,len(C),W,d['lower'],q,key,sep='\t',file=ledger)
  if q<W:
   print(k,len(C),0,W,q,*C,file=f);print(k,len(C),0,W,q,*C,file=g)
  print(k,len(C),q,q,*C,file=h)
