from board import *
from fractions import Fraction as F
d1,d2=[get('cert/joint-'+str(m)+'-score.json')['d']for m in (1,2)]
d3=get('cert/global84-2.json')['price']
ds=[{},d1,d2,d3];TILT=[]
for d in ds:
 k=math.lcm(*[F(x).denominator for x in d.values()])if d else 1;TILT.append([int(k*(w[i]+F(d.get(t,0))))for i,t in enumerate(C)])
def run():
 with open('work/request','w')as f:
  for j,u in enumerate(TILT):
   for m in ([2]if j in [0,3]else[0]):
    for opt in [0,1]:print(j,m,opt,*u,file=f)
 with open('work/probes','w')as f:
  for j,(a,b)in enumerate([(1,0),(0,1),(1,1),(2,1),(1,2)]):
   ww=[w[i]+1000*(a*(i==71)+b*(i==72)) for i in range(129)]
   for opt in [0,1]:print(j,0,opt,*ww,file=f)
if __name__=='__main__':run()
