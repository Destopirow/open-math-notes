/* Independent exact direct contractions, block repair and graph-factor checks. */
"use strict";
const ck=(b,m)=>{if(!b)throw Error(m)};const R=n=>Array.from({length:n},(_,i)=>i), bit=(x,i)=>x>>i&1;
const wt=x=>x?1+wt(x&(x-1)):0;
const Q=(a=0n,b=0n)=>[BigInt(a),BigInt(b)];
const add=(x,y)=>Q(x[0]+y[0],x[1]+y[1]), mul=(x,y)=>Q(x[0]*y[0]+2n*x[1]*y[1],x[0]*y[1]+x[1]*y[0]);
const neg=x=>Q(-x[0],-x[1]), eq=(x,y)=>x[0]===y[0]&&x[1]===y[1], sum=L=>L.reduce(add,Q()), prod=L=>L.reduce(mul,Q(1));
const U=[Q(1),Q()], imag=[Q(),Q(1)], mi=[Q(),Q(-1)], Minus=[Q(-1),Q()];
const a=Q(0,1), b=Q(2,-1), p=[a,b]; // doubled critical weights for n=4
const phase=x=>wt(x)===1?Minus:wt(x)!==2?U:[3,12].includes(x)?U:[5,10].includes(x)?imag:mi;
function contracted(i,xi,flip){
 const V=R(16).filter(x=>bit(x,i)===xi).map(x=>x^flip);
 return [0,1].map(k=>sum(V.map(z=>mul(phase(z)[k],prod(R(4).filter(j=>j!==i).map(j=>p[bit(z,j)]))))));
}
let zeros=0;
for(let F=0;F<16;F++)for(let i=0;i<4;i++)for(let xi=0;xi<2;xi++){
 ck(contracted(i,xi,F).every(z=>eq(z,Q())),"exact n4 scalar critical and flipped fiber");zeros++;
}
// Critical probability p0=sqrt(2)/2, p1=(2-sqrt(2))/2 -> q0=2/3, q1=1/3.
// Squared coefficients c± = C±/[9(A²+B²)(A²-B²)] with C± written using doubled P.
const A2=mul(a,a),B2=mul(b,b), den=mul(Q(9),mul(add(A2,neg(B2)),add(A2,B2)));
const Cp=mul(Q(4),add(mul(Q(4),A2),neg(B2))), Cm=mul(Q(4),add(A2,neg(mul(Q(4),B2))));
const cf=[Cp,Cm]; // c± numerator includes factor four from P scaling
for(let x=0;x<16;x++){
 const nsum=sum(R(16).map(F=>prod(R(4).map(j=>mul(cf[bit(F,j)],mul(p[bit(x^F,j)],p[bit(x^F,j)]))))));
 const rhs=prod(R(4).map(j=>mul(Q(bit(x,j)?4:16),mul(den,Q(1))))); // times 9^4 in numerator below
 ck(eq(mul(Q(9n**4n),nsum),rhs),"transport unit norms exactly");
}
// Elementary K_n factors cover each edge exactly once with identical per-vertex degree in each factor.
let factors=0;
for(let n=4;n<=30;n++){
 const seen=new Set(),use=(A,B,deg)=>{ck(A!==B,"loops");const k=[Math.min(A,B),Math.max(A,B)].join();ck(!seen.has(k),"repeat edge");seen.add(k);deg[A]++;deg[B]++;};
 if(n%2){for(let d=1;d<=(n-1)/2;d++){const deg=R(n).map(()=>0);for(let i=0;i<n;i++)use(i,(i+d)%n,deg);ck(deg.every(x=>x===2),"two-factor");factors++;}}
 else {const M=n-1;for(let r=0;r<M;r++){const deg=R(n).map(()=>0);use(M,r,deg);for(let d=1;d<=n/2-1;d++)use((r+d)%M,(r-d+M)%M,deg);ck(deg.every(x=>x===1),"one-factor");factors++;}}
 ck(seen.size===n*(n-1)/2,"edge cover");
}
// Signs after clearing denominators for F_n(b)-2. Upper/lower brackets checked at rational points.
function sn(n,x,d){
 const N=BigInt(n),X=BigInt(x),D=BigInt(d);
 return N*X*(D**(N-1n)+2n*(D-X)**(N-1n))-2n*D**N;
}
let bracket=0;
for(let n=4;n<=36;n++){ck(sn(n,1,n)<0&&sn(n,4,3*n)>0,"root bracket");bracket++;}
ck(sn(5,2,7)===2896n,"old n5 point strictly inside");
// Exact non-Schur two-qubit Kraus sample. Upward events after repair must not decrease.
const K1=[[3,0,0,-4],[0,3,-4,0],[0,4,3,0],[4,0,0,3]], K2=[[0,5,0,0],[5,0,0,0],[0,0,0,5],[0,0,5,0]];
const inC=x=>(bit(x,0)?4:3)*(bit(x,1)?4:3);
const each=[[K1,3],[K2,4]], old=[], repaired=[];
function encode(y,x){return (bit(y,0)*2+bit(x,0))+4*(bit(y,1)*2+bit(x,1));}
for(const [K,q] of each){
 const v=R(16).map(()=>0),B=new Map();
 for(let x=0;x<4;x++)for(let y=0;y<4;y++){
  const val=q*inC(x)*K[y][x];v[encode(y,x)]=val;
  const lab=R(2).map(i=>bit(x,i)===bit(y,i)?0:1+bit(x,i)).join();
  if(!B.has(lab))B.set(lab,R(16).map(()=>0));B.get(lab)[encode(x,x)]+=val;
 }
 old.push(v);repaired.push(...B.values());
}
const v=[5,0,0,12], el=(i,j,w)=>w?v[i]*v[j]:(i===j?169:0)-v[i]*v[j];
function prob(L,o){let n=0n;for(const a of L)for(let i=0;i<16;i++)for(let j=0;j<16;j++)n+=BigInt(a[i]*a[j]*el(i%4,j%4,bit(o,0))*el(i>>2,j>>2,bit(o,1)));return n;}
const before=R(4).map(o=>prob(old,o)),after=R(4).map(o=>prob(repaired,o));
let ups=0, strict=0;
for(let S=0;S<16;S++)if(R(4).every(i=>!bit(S,i)||R(4).every(j=>(i&j)!==i||bit(S,j)))){
 const d=R(4).filter(i=>bit(S,i)).reduce((n,i)=>n+after[i]-before[i],0n);ck(d>=0n,"upward repair");
 ups++;strict+=Number(d>0n);
}
ck(before.reduce((x,y)=>x+y,0n)===after.reduce((x,y)=>x+y,0n)&&strict>0,"same probability normalization and strict example");
console.log({criticalAndTransportFiberZeros:zeros,normChecks:16,completeGraphFactors:factors,exactBracketChecks:bracket,upwardEvents:ups,strictUpwardEvents:strict,before:before.map(String),after:after.map(String)});