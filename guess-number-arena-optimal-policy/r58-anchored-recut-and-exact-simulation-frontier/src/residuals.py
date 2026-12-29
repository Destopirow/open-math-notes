from rules import *
p=Path(sys.argv[1]);mode=sys.argv[2];allj=['o0','n1']
if mode=='init':
 with (p/'residuals.in').open('w') as f:
  for j in allj:
   T=(p/(j+'.in')).read_text().split()[7:];masks={int(y) for z in (p/(j+'.fr')).read_text().splitlines() for y in z.split()[3:]};masks={v for v in masks if v.bit_count()>=7}
   for m in sorted(masks):
    X=[t for i,t in enumerate(T) if m>>i&1];print(j+'-'+str(m),4,0,0,128,'0',len(X),*X,file=f)
else:
 data={}
 for m in 'GR':
  for row in (p/('residuals.'+m)).read_text().splitlines():
   id,_,w,v,k,q,_=row.split();data[id]=max(data.get(id,0),int(v))
 for j in allj:
  with (p/(j+'.actcap')).open('w') as f:
   for row in (p/'residuals.in').read_text().splitlines():
    id,_,_,_,_,_,n,*T=row.split();name,m=id.split('-')
    if name!=j:continue
    ar=1+max(max(len(s),len(t))-obs(138,s,t) for s in T for t in T);L=len(T) if len(T)<=ar else ar-1;print(m,max(data[id],L),file=f)
