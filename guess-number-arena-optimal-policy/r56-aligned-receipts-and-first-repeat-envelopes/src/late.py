from rules import *
d=Path(sys.argv[1]);out=Path(sys.argv[2]);s=sys.argv[3];stage=sys.argv[4]
F={x.split()[0]:x.split() for x in open(d/(s+'all.front'))};R={x.split('\t')[0]:x.rstrip().split('\t') for x in open(d/(s+'all.out'))}
if stage=='emit':
 with open(out/(s+'.late-in'),'w') as o:
  for addr,a in R.items():
   if a[1]=='11' and int(a[7])>max(map(int,a[5:7])):
    x=F[addr][:];x[4]=str(max(map(int,a[5:7])));print(*x,file=o)
else:
 cuts={}
 for ln in open(out/(s+'.late')):
  addr,old,rep,k,q,card=ln.split();a=R[addr];C=F[addr][6:];b,m=map(int,F[addr][2:4]);W=sum(map(wt,C));rep=int(rep);best=max(map(int,a[5:7]));assert int(old)==best
  assert m==1008 and b==4 and len(C)>=11;cuts[addr]=(b-2)*W-rep
  if q!='-':
   k=int(k);g=collections.defaultdict(list)
   for t in C:g[obs(k,q,t)].append(t)
   ch=[];val=0
   for y,c in g.items():
    si=evalp(c,b-2,{4,5,6,7,8,9},None)[0];P=None;ideal=(b-3)*sum(map(wt,c))
    if si<ideal:
     for w in (1,2,3):
      for x in itertools.product(D,repeat=w):
       z=''.join(x)
       for j in [137,138,139]+list(range(128+(w>1),128+w)):
        if len({obs(j,z,t) for t in c})==len(c):P=[j,z,[]];si=ideal;break
       if P:break
      if P:break
    if P:ch.append([min(c),P])
    val+=si
   assert val==evalp(C,b,{4,5,6,7,8,9},[k,q,ch])[0] and val<=rep
   if val>best:a[6]=str(val);a[10]=json.dumps([k,q,ch],separators=(',',':'))
 if stage=='cuts':
  src={x.split()[0]:[int(y) for y in x.split()[1:]] for x in open(out/(s+'.cuts'))}
  for k,v in cuts.items():src.setdefault(k,[0,0])[0]=v
  with open(out/(s+'.latecuts'),'w') as o:
   for k,v in src.items():print(k,*v,file=o)
 else:
  up={a.split()[0]:int(a.split()[1]) for a in open(out/(s+'.lateup'))}
  for k,a in R.items():v=up[k];assert max(map(int,a[5:7]))<=v<=int(a[7]);a[7]=str(v)
  (out/(s+'all.out')).write_text(''.join('\t'.join(x)+'\n' for x in R.values()))
