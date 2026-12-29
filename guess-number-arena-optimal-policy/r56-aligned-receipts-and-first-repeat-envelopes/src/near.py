from rules import *
d=Path(sys.argv[1]);o=Path(sys.argv[2]);o.mkdir(exist_ok=True);side=sys.argv[3];stage=sys.argv[4]
front={x.split()[0]:x.split() for x in open(d/(side+'all.front'))};rows={x.split('\t')[0]:x.rstrip().split('\t') for x in open(d/(side+'all.out'))}
def stop(C,b):return max(0,(b+1)*max(map(wt,C))-sum(map(wt,C)))
if stage=='emit':
 with open(o/(side+'.near-in'),'w') as f:
  for addr,k in rows.items():
   if k[1]!='11' or int(k[7])<=max(map(int,k[5:7])):continue
   head,bs,ms,_,n,*t=front[addr][1:];b=int(bs)
   for i,z in enumerate(t):
    ys=t[:i]+t[i+1:];W=sum(map(wt,ys))
    # Restrict attention to profitable widths in the final full posterior. Usually 9 to 1.
    print(addr+'#'+str(i),head,bs,ms,0,len(ys),*ys,file=f)
else:
 green=[x.split() for x in open(o/(side+'.near.g'))];red=[x.split() for x in open(o/(side+'.near.r'))];best={}
 for row in green+red:
  a,idx=row[0].rsplit('#',1);r=front[a];C=r[6:];b,M=map(int,r[2:4]);v=max(map(int,rows[a][5:7]));isg=len(row)==7 and row in green;k=int(row[4]) if isg else 139;q=row[5] if isg else row[4]
  if q=='-':continue
  h=collections.defaultdict(list)
  for t in C:h[obs(k,q,t)].append(t)
  assert len(h)>=len(C)-1;fee=1+((M>>len(q))&1);b2=b-fee;m=M|1<<len(q);ch=[];sc=0
  for y,g in h.items():
   v0=stop(g,b2)
   if len(g)>1:
    inc=v0;P=None
    for w in range(1,4):
     if (m>>w)&1 or b2<1:continue
     for w0 in itertools.product(D,repeat=w):
      s=''.join(w0)
      for z in [137,138,139]+list(range(128+(w>1),128+w)):
       if len({obs(z,s,t) for t in g})==len(g):
        y0=(b2-1)*sum(map(wt,g))
        if y0>inc:inc=y0;P=[z,s,[]]
        break
      if P:break
     if P:break
    if P:ch.append([min(g),P])
    v0=inc
   sc+=v0
  if sc>max(v,best.get(a,(v,None))[0]):best[a]=(sc,[k,q,ch]);assert sc<=int(rows[a][7])
 for a,(v,p) in best.items():rows[a][6]=str(v);rows[a][10]=json.dumps(p,separators=(',',':'))
 (o/(side+'all.out')).write_text(''.join('\t'.join(v)+'\n' for v in rows.values()));print(side,[(a,v[0]) for a,v in best.items()])
