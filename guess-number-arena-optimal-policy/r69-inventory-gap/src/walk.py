from entry import *
from fractions import Fraction as F
T=(D/'inputs/names.txt').read_text().split()
S=split(T,130,'4046')[0,1]
def literal(P,T,b,U,a,h):
 if P is None:
  def w(t):return h if len(t)==7 else a
  assert T
  win=min(T,key=lambda t:(-w(t),t));ok=(b+1)*w(win)>sum(w(t) for t in T)
  return {t:(b if t==win else -1)if ok else 0 for t in T}
 k,q,cs=P;g=split(T,k,q);nb=b-1-(len(q) in U);assert nb>=0
 table={}
 for t,ch in cs:
  assert t in T
  v=reply(k,q,t);assert v not in table;table[v]=ch
 return {t:v for r,L in g.items()for t,v in literal(table.get(r),L,nb,U|{len(q)},a,h).items()}
def sample(line):
 a,h,l,u,js=line.split(maxsplit=4);a,h,l,u=map(int,(a,h,l,u));p=json.loads(js);z=literal(p,S,6,{4,7,8,9},a,h)
 x,y=(sum(v for t,v in z.items()if(len(t)==7)==flag)for flag in (False,True))
 assert a*x+h*y==l,(a,h,l,x,y)
 return F(h,a),x,y,l,u,sum(v<0 for v in z.values()),sum(v==0 for v in z.values()),p,z
if __name__=='__main__':
 for line in sys.stdin:
  t=sample(line);print(*t[:7])
