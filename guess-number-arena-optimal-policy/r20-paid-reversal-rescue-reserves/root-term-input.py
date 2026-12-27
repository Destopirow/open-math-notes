import glob,json,gzip,base64,math
i=0
with open('root-term-r.in','w') as f,open('root-term-l.in','w') as g,open('root-term-yg.in','w') as h,open('root-term-ledger.tsv','w') as a:
 for name in ['priority-fees','face-fees','a-fees','b0-fees','b1-fees']:
  for path in sorted(glob.glob(name+'-*.txt')):
   for l in open(path):
    k,b=l.split(); key,refs,d=json.loads(gzip.decompress(base64.b64decode(b)));C=key.split(','); w=sum(math.factorial(9-len(t)) for t in C);assert len(C)<=32
    print(i,name,k,len(C),w,*d['u'],sep='\t',file=a)
    if d['u'][2]<w:print(i,len(C),0,w,d['u'][2],*C,file=f)
    if d['u'][1]<w:print(i,len(C),0,w,d['u'][1],*C,file=g)
    print(i,len(C),d['u'][0],d['u'][3],*C,file=h);i+=1
assert i==888
