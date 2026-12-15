'use strict';
// Independent rational certificate for a singular qutrit PVM trap.
// Node >= 14. No packages, floating-point decisions, numerical optimization or randomness.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const A=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), N=x=>Q(-x[0],x[1]), S=(x,y)=>A(x,N(y)),
      M=(x,y)=>Q(x[0]*y[0],x[1]*y[1]), D=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),
      sq=x=>M(x,x), sum=l=>l.reduce(A,Q(0)), eq=(x,y)=>S(x,y)[0]===0n,
      lt=(x,y)=>S(x,y)[0]<0n, fmt=x=>x.join('/');
let checked=0;const check=(b,msg)=>{if(!b)throw Error(msg);checked++;};
const z=Q(0), one=Q(1), t=Q(6,25), half=Q(1,2), quarter=Q(1,4), e=Q(1,100);
const dot=(a,b)=>sum(a.map((x,i)=>M(x,b[i])));
const sigma=[[half,t,t],[t,quarter,z],[t,z,quarter]];
const trace=sum(sigma.map((r,i)=>r[i]));
const schur=S(half,M(Q(8),sq(t)));
check(eq(trace,one),'trace');check(eq(schur,Q(49,1250))&&lt(z,schur),'exact positive Schur pivot');
check(eq(S(one,M(Q(3),t)),Q(7,25)),'asymptotic margin');
const smallQ=S(quarter,M(Q(2),e));
check(lt(sq(Q(19,40)),smallQ),'square-root lower bound');
const deltaQ=A(M(M(Q(3),t),e),D(sq(e),Q(4)));
check(lt(deltaQ,Q(1,100)),'positive coordinate stays in q interval');
const h=s=>M(sq(s),A(one,s)), g=s=>A(s,D(sq(s),Q(2)));
check(lt(h(Q(19,20)),D(S(one,sq(e)),Q(51,100))),'lower score bound');
check(lt(Q(100,49),h(Q(21,20))),'upper score bound');
check(lt(g(Q(21,20)),Q(5,3))&&lt(Q(20,19),Q(2)),'envelope derivative bounds');
const lock=S(Q(19,20),A(M(M(Q(5,3),M(Q(2),t)),A(one,M(Q(3,2),e))),M(e,A(Q(2),Q(5,12)))));
check(eq(lock,Q(683,6000))&&lt(Q(1,10),lock),'explicit uniform radius constant');
// Independently choose rational w=(3e1+4e2)/5 and rational sine/cosine via t_param=1/200.
const s=Q(400,40001), c=Q(39999,40001), w1=Q(3,5), w2=Q(4,5);
const cols=[[c,N(M(s,w1)),N(M(s,w2))],[s,M(c,w1),M(c,w2)],[z,N(w2),w1]];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)check(eq(dot(cols[i],cols[j]),i===j?one:z),'orthogonality '+i+j);
const p=cols.map(x=>sq(x[0])), q=cols.map(x=>dot(x,sigma.map(r=>dot(r,x))));
check(eq(sum(p),one)&&eq(sum(q),one)&&q.every(x=>lt(z,x)),'normalized probabilities');
const value=(p,q,s)=>A(D(p,s),M(q,g(s)));
const cert=S(A(value(p[0],q[0],one),value(p[1],q[1],M(Q(2),s))),Q(7,4));
check(lt(cert,Q(-1,40000)),'strict rational escape');check(eq(p[2],z),'third cost zero');
console.log({checks:checked,schur:fmt(schur),lock:fmt(lock),gapUpper:fmt(cert),p:p.map(fmt),q:q.map(fmt)});
