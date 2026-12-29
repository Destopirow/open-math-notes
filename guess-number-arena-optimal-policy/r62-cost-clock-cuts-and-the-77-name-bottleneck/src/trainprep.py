from prep import *
D=json.load(open(d/'work/states.json')); DD={}
for side in 'AB':
 C0=grp(names(),132,{'A':'80655437','B':'80655431'}[side])[1,2]; P=json.load(open(d/f'inputs/{side}.deploy.json'))
 for path in ((4,0,1),(4,0,4),(4,0,0),(3,4,1),(3,4,2)):
  T,p,b,M=C0,P,8,{8,9}
  for i in path:
   w=len(p[1]);T,p=kid(T,p,i);b-=1+(w in M);M=M|{w}
  tag=side+'_'+''.join(map(str,path));DD[tag]=[T,p,b,sorted(M)]
DD.update({t:v for t,v in D.items()if t.startswith('split')});wr(d/'work/trainstates.json',DD)
def walk(p):
 if not p:return
 k,q,ch=p;yield k,q
 for t,v in ch:yield from walk(v)
for tag,(T,p,b,M) in DD.items():
 (d/'work'/(tag+'.txt')).write_text(f'{len(T)} {b} {sum(1<<k for k in M)}\n'+' '.join(T)+'\n');(d/'work'/(tag+'.bank')).write_text(''.join(f'{k} {q}\n' for k,q in dict.fromkeys(walk(p))))
