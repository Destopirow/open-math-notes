from board import *
def queries():
 for m in (1,2):
  for name,d in [('r79',get(f'inputs/r79-prices-{m}.json')),('r80',get(f'cert/dual-{m}.json')['price'])]:
   u=[w[i]+F(d.get(t,0))for i,t in enumerate(C)];sc=math.lcm(*(a.denominator for a in u))
   yield m,name,sc,[int(a*sc)for a in u]
if __name__=='__main__':
 for k,(m,name,sc,u)in enumerate(queries()):print(k,m,1,*u)
