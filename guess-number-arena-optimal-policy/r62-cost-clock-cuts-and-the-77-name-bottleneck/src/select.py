from prep import *
D=json.load(open(d/'work/trainstates.json'))
for tag in ('split1','split4','A_401','B_401','A_404','B_404'):
 T,orig,b,M=D[tag];out=set();roots=[]
 for line in (d/'cert'/(tag+'.fit')).read_text().splitlines():
  k,q,val,p=line.split(' ',3)
  if len(q) in M and [int(k),q]!=orig[:2]:roots.append((int(val),int(k),q,json.loads(p)))
 roots.sort(reverse=True);select=roots[:6];wr(d/'work'/(tag+'.selected'),select)
 (d/'work'/(tag+'.roots')).write_text(''.join(f'{k} {q}\n' for _,k,q,p in select))
