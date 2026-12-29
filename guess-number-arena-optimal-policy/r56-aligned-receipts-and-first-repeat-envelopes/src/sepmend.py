from rules import *
d=Path(sys.argv[1]);raw=Path(sys.argv[2]);out=Path(sys.argv[3]);out.mkdir(exist_ok=True);phase=sys.argv[4]
if phase=='extract':
 for side in 'AB':
  f={x.split()[0]:x.split() for x in open(d/(side+'all.front'))}
  with open(out/(side+'.sep-in'),'w') as o:
   for line in open(d/(side+'all.out')):
    a=line.split('\t');ref,lo,hi=map(int,a[5:8]);v=max(ref,lo);addr=a[0]
    if hi>v:
     x=f[addr][:];x[4]=str(v);print(*x,file=o)
else:
 for side in 'AB':
  fr={x.split()[0]:x.split() for x in open(out/(side+'.sep-in'))}
  green={x.split()[0]:x.split() for x in open(out/(side+'.sep'))};red={x.split()[0]:x.split() for x in open(out/(side+'.red'))};assert set(fr)==set(green)==set(red)
  h={x.split()[0]:int(x.split()[1]) for x in open(out/(side+'.up'))} if phase=='write' else {}
  with open(out/(side+('.cuts' if phase=='cuts' else 'all.out')),'w') as o:
   for ln in open(d/(side+'all.out')):
    a=ln.rstrip().split('\t');z=a[0];ref,lo,hi=map(int,a[5:8]);best=max(ref,lo);cr=cf=0
    if z in fr:
     _,_,bs,ms,inc,n,*t=fr[z];b,M=int(bs),int(ms);W=sum(map(wt,t));assert int(inc)==best
     for sc,k,q in [(int(green[z][3]),int(green[z][4]),green[z][5]),(int(red[z][3]),139,red[z][4])]:
      if sc<=best:continue
      assert sc==(b-1-((M>>len(q))&1))*W and len({obs(k,q,s) for s in t})==len(t);best=lo=sc;a[10]=json.dumps([k,q,[]],separators=(',',':'))
     if len(t)>=10:
      assert all(all(x in s for x in '034568') for s in t)
      # We ran BOTH separator tests on all widths where the physical cost could beat incumbent (one-digit G/RED trivial).
      cr=2 if best<(b-2)*W else 0;cf=2 if best<(b-1)*W else 0
    if phase=='cuts':
     if cr or cf:print(z,cr,cf,file=o)
    else:
     u=h[z];assert best<=u<=hi,(z,best,u,hi);a[6]=str(lo);a[7]=str(u);print('\t'.join(a),file=o)
