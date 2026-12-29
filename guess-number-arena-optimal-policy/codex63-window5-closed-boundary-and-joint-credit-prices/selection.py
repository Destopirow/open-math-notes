from priority import *
def select_more():
 B=load(); pri=set(map(int,open('priority.txt')))
 A=[w[0] for w in possible() if (w[3] or w[0] in pri) and w[4]*w[5]<=4]
 leaders=[9398,9176,9215]
 extra=[]
 for j,z in B.items():
  l=z['r'][1];red=z['r'][6];b,d,h=layers(z['T'])
  if j not in A and red>l and len(z['T'])<128 and d*h<=3:
   n=bags(z['T'])
   if n<20000000 or j in (9972,9683):extra.append((n,j))
 return {'leaders':leaders,'more':[j for j in A if j not in leaders],'small':[j for _,j in sorted(extra)]}
def files():
 lines={int(l.split()[0]):l for l in open('roots.txt')}
 for name,A in select_more().items():
  yield name,''.join(lines[j] for j in A)
if __name__=='__main__':
 for name,v in files():
  Path(name+'.txt').write_text(v)
  print(name,len(v.splitlines()))
