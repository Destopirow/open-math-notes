from setup import *
def serial(P):
 a=[]
 def go(p):
  if p is None:return -1
  k,q,ch=p; kids=[[t,go(v)]for t,v in ch];i=len(a);a.append([k,q,kids]);return i
 z=go(P);return a,z
for side in 'BA':
 C,root,b,M=state(side,[]);h=grp(C,*root[:2]);g={obs(*root[:2],t):v for t,v in root[2]}
 for i in [4,6,7]:
  y,T=list(h.items())[i];P=g[y];a,r=serial(P); out=f'{len(T)} 7 896 {len(a)} {r}\n'+' '.join(T)+'\n'+''.join(f'{k} {q} {len(ch)} '+ ' '.join(f'{t} {j}'for t,j in ch)+'\n' for k,q,ch in a);(d/'inputs'/f'{side}{i}.tree').write_text(out)

C,P,b,M=state('B',[4,0]);a,r=serial(P)
out=f'{len(C)} {b} {sum(1<<w for w in M)} {len(a)} {r}\n'+' '.join(C)+'\n'+''.join(f'{k} {q} {len(ch)} '+ ' '.join(f'{t} {j}'for t,j in ch)+'\n' for k,q,ch in a)
(d/'inputs/B375.tree').write_text(out)
