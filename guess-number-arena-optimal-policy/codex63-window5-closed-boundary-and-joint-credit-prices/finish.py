from join import *
from diameter import diameter
def open_cells(B,Z):
 A={}
 for j in [0,217,281,433,906,3960,4442,9216]:
  z=B[j];b,d,h=layers(z['T']);l=z['r'][1]
  for ii,q,oo,bb,ks in z['p']:
   V=0;parts=[]
   for k in ks:
    I=z['s'][k];E=tuple(t for t in I if t<h);_,ch,paid,*_=z['v'][k,ii]
    v=max(ch,min(paid,b*Z.get((j,I),(len(I),))[0]+d*Z.get((j,E),(len(E),))[0]))
    V+=v
    if v>ch and (d*len(E) or Z.get((j,I),(0,0))[0]!=Z.get((j,I),(0,0))[1]):parts.append(I)
   if V>l:
    for I in parts:A[j,I]=[z['T'][i]for i in I]
 return list(A.items())
def lists(L):
 return ''.join(' '.join(map(str,[i,0,j,','.join(map(str,I)),*([0]*12),*T]))+'\n' for i,((j,I),T) in enumerate(L))
def singletons(W):
 P={}
 def unit(T):
  a=min(10,len({frozenset(t)for t in T}));l=diameter(T);n=len(T)
  return max(k-(n>k) for k in (a,l))
 for i,(l,r,g) in enumerate(zip(open('cells.txt'),open('rcell.out'),open('gcell.out'),strict=True)):
  s=l.split();r=r.split();g=g.split();assert s[0]==r[0]==g[0]==str(i)
  T=s[16:];b,d,h=layers(T);j=int(s[2]);I=tuple(map(int,s[3].split(',')))
  a=act(T,1,'R.'+r[3])[0];c=act(T,1,g[3])[0]
  assert a==int(r[2]) and c==int(g[2])
  W[j,I].extend(['R.'+r[3],g[3]])
  assert int(r[4])==bags(T)
  assert int(g[4])==max(1,sum(len({t[i:i+1] for t in T})>1 for i in range(9))-1)*cost(T)
  P[j,I]=max(a,c,b*unit(T)+d*unit(T[:h]))
 return P
if __name__=='__main__':
 import sys
 B,Z=combined()
 if 'make' in sys.argv:
  A=open_cells(B,Z);print('cells, walks',len(A),sum(bags(T) for k,T in A));Path('cells.txt').write_text(lists(A))
 else:
  W=alternatives();P=singletons(W)
  D=quote(B,Z,{(j,I,i):p for (j,I),p in P.items()for i in range(3)})
  win,watch=solve(B,Z,W,True,P)
  Path('fresh.jsonl').write_text(''.join(dump(x) for x in win.values()))
  print('named fresh',len(win))
  for j in dict.fromkeys(j for j,I in P):print(j,D[j][0],D[j][3],win.get(j,{}).get('score'))
