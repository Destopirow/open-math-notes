#!/usr/bin/env python3
"""Independent symbolic reconstruction of the Lee size-three reductions.
Python 3 + SymPy; no inputs. Does not recalculate resultant or isolation.
"""
from fractions import Fraction as F
from sympy import Matrix, symbols, eye, diag, sqrt, cancel

def same(x, y=0):
    if cancel(x-y) != 0:
        raise ArithmeticError((x,y))

def matrix_same(A,B):
    for x in A-B:
        same(x)

b,c,z=symbols('b c z', real=True)
H=Matrix([[1-c,b],[b,c]])
C=H+diag(z-1,0)
D=C-H
P=diag(1,z)
E=diag(1,sqrt(z))
T=E.inv()*H*E.inv()
e=(1-z)*c
matrix_same(P*H+H*P+P*D-(1+z)*H,-e*eye(2))
matrix_same(E*C*E,z*T-e*eye(2))
same(T.trace(),1+e/z)
same(T.det(),H.det()/z)
same(C.det(),H.det()-e)
print('mixed stationarity, trace/determinant, congruence: verified')

t,w,y=symbols('t w y', positive=True)
h=1/(1+t**3)
l=t**3*h
k=(1+t**3)*(1-t)/(1-t**4)
D0=1+t*t+t**3
D1=1+t+t**3
zs=(t/D0,t*t/D1)
ys=[zz/(1+zz) for zz in zs]
same(y*(1-k-y)-h*l*k*k,-(y-ys[0])*(y-ys[1]))
cs=[(1+zz)*h*l*k/(1-zz) for zz in zs]
same(cs[0],l/(D0-t))
same(cs[1]-l,-t**4/((1+t)*(t**3-t*t+t+1)))
ez=(1+zs[0])*h*l*k
same(h*l-ez,h*l*t*t/D0)
u3=(1+ez/zs[0])/zs[0]
L_p3=h*((1-t**4)/(1-t**3))**3
same(u3,D0**2/(t*(1+t**3)))
same(u3*(1+zs[0])**3/L_p3,(1+t+t*t)**3/(t*D0))
same((1-zs[0])/u3,t*(1+t**3)*(D0-t)/D0**3)
print('p=4/3: quadratic factors, inadmissible root, positive determinant and singleton equations verified')

v=symbols('v',positive=True)
hl=1/v**2
e=(1+z)/(v*(v+1))
cs=e/(1-z)
trace=1+e/z
det=hl/z
M2=trace
M3=trace**2-det
L=v*v+v+1
T0=1+L*z
poly=cancel((e*M3-hl*M2)*z*z*v**3*(v+1)**3)
same(poly,L*L*z**3+(1-v-v**3)*z*z+(1-2*v)*z+1)
u4=hl*M2/e/z
same(u4,T0/((1+z)*v*v*z*z))
s=(1-z)/(w-1)
same((u4-s*s/w)*(1+z)*v*v*z*z*w*(w-1)**2,
     w*(w-1)**2*T0-(1-z)**2*(1+z)*v*v*z*z)
L_p4=(v+1)**4/(v*v*(v+2)**2)
same(((1+w)**4/w-u4*(1+z)**4/L_p4)*w*z*z*(v+1)**4,
     (1+w)**4*z*z*(v+1)**4-w*(1+z)**3*(v+2)**2*T0)
same(hl-e,(1-v*z)/(v*v*(v+1)))
same((cs*(1-cs)-hl)*(1-z)**2*v*v*(v+1)**2,
     v*(v+1)*(1-z*z)-(1+z)**2-(v+1)**2*(1-z)**2)
# Independent deliberately coarse rational enclosure for the surviving box.
vl,vu=F('12.71977'),F('12.71978')
zl,zu=F('.07194332'),F('.07194334')
cl=(1+zl)/(vu*(vu+1)*(1-zl))
cu=(1+zu)/(vl*(vl+1)*(1-zu))
assert 0<cl<cu<F(1,2)
assert cl*(1-cl)>1/vl**2
assert vu*zu<1
print('p=3/2: derived P,Q,R, cleared b^2, and winning-box positivity by direct determinants')
